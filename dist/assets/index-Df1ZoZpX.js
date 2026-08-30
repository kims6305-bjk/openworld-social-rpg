(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ga="160",Di={ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$h=0,xl=1,qh=2,gu=1,Yh=2,Ln=3,ti=0,Ze=1,be=2,Zn=0,ur=1,fr=2,Ml=3,yl=4,jh=5,mi=100,Zh=101,Kh=102,Sl=103,El=104,Jh=200,Qh=201,td=202,ed=203,xa=204,Ma=205,nd=206,id=207,rd=208,sd=209,od=210,ad=211,ld=212,cd=213,ud=214,hd=0,dd=1,fd=2,Qs=3,pd=4,md=5,gd=6,_d=7,_u=0,vd=1,xd=2,Kn=0,Md=1,yd=2,Sd=3,Ed=4,wd=5,bd=6,vu=300,pr=301,mr=302,ya=303,Sa=304,po=306,Yr=1e3,pn=1001,Ea=1002,Ne=1003,wl=1004,To=1005,on=1006,Td=1007,jr=1008,Jn=1009,Ad=1010,Cd=1011,Va=1012,xu=1013,Yn=1014,jn=1015,Zr=1016,Mu=1017,yu=1018,vi=1020,Rd=1021,mn=1023,Pd=1024,Ld=1025,xi=1026,gr=1027,Dd=1028,Su=1029,Id=1030,Eu=1031,wu=1033,Ao=33776,Co=33777,Ro=33778,Po=33779,bl=35840,Tl=35841,Al=35842,Cl=35843,bu=36196,Rl=37492,Pl=37496,Ll=37808,Dl=37809,Il=37810,Fl=37811,Ul=37812,Nl=37813,Ol=37814,Bl=37815,zl=37816,kl=37817,Hl=37818,Gl=37819,Vl=37820,Wl=37821,Lo=36492,Xl=36494,$l=36495,Fd=36283,ql=36284,Yl=36285,jl=36286,Tu=3e3,Mi=3001,Ud=3200,Nd=3201,Wa=0,Od=1,ln="",Se="srgb",Bn="srgb-linear",Xa="display-p3",mo="display-p3-linear",to="linear",ce="srgb",eo="rec709",no="p3",Fi=7680,Zl=519,Bd=512,zd=513,kd=514,Au=515,Hd=516,Gd=517,Vd=518,Wd=519,wa=35044,Kl="300 es",ba=1035,Un=2e3,io=2001;class Ai{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xs=Math.PI/180,Ta=180/Math.PI;function Nn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function Xd(i,t){return(i%t+t)%t}function Do(i,t,e){return(1-e)*i+e*t}function Jl(i){return(i&i-1)===0&&i!==0}function Aa(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const $d={DEG2RAD:Xs};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,r,s,a,o,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],p=n[2],m=n[5],g=n[8],v=r[0],f=r[3],h=r[6],x=r[1],_=r[4],M=r[7],L=r[2],T=r[5],A=r[8];return s[0]=a*v+o*x+l*L,s[3]=a*f+o*_+l*T,s[6]=a*h+o*M+l*A,s[1]=c*v+u*x+d*L,s[4]=c*f+u*_+d*T,s[7]=c*h+u*M+d*A,s[2]=p*v+m*x+g*L,s[5]=p*f+m*_+g*T,s[8]=p*h+m*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,p=o*l-u*s,m=c*s-a*l,g=e*d+n*p+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(r*c-u*n)*v,t[2]=(o*n-r*a)*v,t[3]=p*v,t[4]=(u*e-r*l)*v,t[5]=(r*s-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Io.makeScale(t,e)),this}rotate(t){return this.premultiply(Io.makeRotation(-t)),this}translate(t,e){return this.premultiply(Io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Io=new qt;function Cu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qd(){const i=ro("canvas");return i.style.display="block",i}const Ql={};function Hr(i){i in Ql||(Ql[i]=!0,console.warn(i))}const tc=new qt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ec=new qt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),us={[Bn]:{transfer:to,primaries:eo,toReference:i=>i,fromReference:i=>i},[Se]:{transfer:ce,primaries:eo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[mo]:{transfer:to,primaries:no,toReference:i=>i.applyMatrix3(ec),fromReference:i=>i.applyMatrix3(tc)},[Xa]:{transfer:ce,primaries:no,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ec),fromReference:i=>i.applyMatrix3(tc).convertLinearToSRGB()}},Yd=new Set([Bn,mo]),se={enabled:!0,_workingColorSpace:Bn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Yd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=us[t].toReference,r=us[e].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return us[i].primaries},getTransfer:function(i){return i===ln?to:us[i].transfer}};function hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ui;class Ru{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ui===void 0&&(Ui=ro("canvas")),Ui.width=t.width,Ui.height=t.height;const n=Ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ro("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=hr(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hr(e[n]/255)*255):e[n]=hr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jd=0;class Pu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Nn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Uo(r[a].image)):s.push(Uo(r[a]))}else s=Uo(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ru.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zd=0;class Ke extends Ai{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=pn,r=pn,s=on,a=jr,o=mn,l=Jn,c=Ke.DEFAULT_ANISOTROPY,u=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Nn(),this.name="",this.source=new Pu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Mi?Se:ln),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yr:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yr:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Se?Mi:Tu}set encoding(t){Hr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Mi?Se:ln}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=vu;Ke.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,r=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],u=l[4],d=l[8],p=l[1],m=l[5],g=l[9],v=l[2],f=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+v)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,M=(m+1)/2,L=(h+1)/2,T=(u+p)/4,A=(d+v)/4,N=(g+f)/4;return _>M&&_>L?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=T/n,s=A/n):M>L?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=T/r,s=N/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=A/s,r=N/s),this.set(n,r,s,e),this}let x=Math.sqrt((f-g)*(f-g)+(d-v)*(d-v)+(p-u)*(p-u));return Math.abs(x)<.001&&(x=1),this.x=(f-g)/x,this.y=(d-v)/x,this.z=(p-u)/x,this.w=Math.acos((c+m+h-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kd extends Ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const r={width:t,height:e,depth:1};n.encoding!==void 0&&(Hr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Mi?Se:ln),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ke(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Pu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Si extends Kd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Lu extends Ke{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jd extends Ke{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ei{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3];const p=s[a+0],m=s[a+1],g=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==p||c!==m||u!==g){let f=1-o;const h=l*p+c*m+u*g+d*v,x=h>=0?1:-1,_=1-h*h;if(_>Number.EPSILON){const L=Math.sqrt(_),T=Math.atan2(L,h*x);f=Math.sin(f*T)/L,o=Math.sin(o*T)/L}const M=o*x;if(l=l*f+p*M,c=c*f+m*M,u=u*f+g*M,d=d*f+v*M,f===1-o){const L=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=L,c*=L,u*=L,d*=L}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a],p=s[a+1],m=s[a+2],g=s[a+3];return t[e]=o*g+u*d+l*m-c*p,t[e+1]=l*g+u*p+c*d-o*m,t[e+2]=c*g+u*m+o*p-l*d,t[e+3]=u*g-o*d-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),d=o(s/2),p=l(n/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=p*u*d+c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d-p*m*g;break;case"YXZ":this._x=p*u*d+c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d+p*m*g;break;case"ZXY":this._x=p*u*d-c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d-p*m*g;break;case"ZYX":this._x=p*u*d-c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d+p*m*g;break;case"YZX":this._x=p*u*d+c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d-p*m*g;break;case"XZY":this._x=p*u*d-c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],p=n+o+d;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=r*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(e*Math.cos(r),n*Math.sin(s),n*Math.cos(s),e*Math.sin(r))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),u=2*(o*e-s*r),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return No.copy(this).projectOnVector(t),this.sub(No)}reflect(t){return this.sub(No.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const No=new P,nc=new Ei;class is{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(s,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hs.copy(n.boundingBox)),hs.applyMatrix4(t.matrixWorld),this.union(hs)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),ds.subVectors(this.max,Pr),Ni.subVectors(t.a,Pr),Oi.subVectors(t.b,Pr),Bi.subVectors(t.c,Pr),kn.subVectors(Oi,Ni),Hn.subVectors(Bi,Oi),li.subVectors(Ni,Bi);let e=[0,-kn.z,kn.y,0,-Hn.z,Hn.y,0,-li.z,li.y,kn.z,0,-kn.x,Hn.z,0,-Hn.x,li.z,0,-li.x,-kn.y,kn.x,0,-Hn.y,Hn.x,0,-li.y,li.x,0];return!Oo(e,Ni,Oi,Bi,ds)||(e=[1,0,0,0,1,0,0,0,1],!Oo(e,Ni,Oi,Bi,ds))?!1:(fs.crossVectors(kn,Hn),e=[fs.x,fs.y,fs.z],Oo(e,Ni,Oi,Bi,ds))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new P,new P,new P,new P,new P,new P,new P,new P],hn=new P,hs=new is,Ni=new P,Oi=new P,Bi=new P,kn=new P,Hn=new P,li=new P,Pr=new P,ds=new P,fs=new P,ci=new P;function Oo(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ci.fromArray(i,s);const o=r.x*Math.abs(ci.x)+r.y*Math.abs(ci.y)+r.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),u=n.dot(ci);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Qd=new is,Lr=new P,Bo=new P;class $a{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);const e=Lr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Lr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Bo)),this.expandByPoint(Lr.copy(t.center).sub(Bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new P,zo=new P,ps=new P,Gn=new P,ko=new P,ms=new P,Ho=new P;class qa{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){zo.copy(t).add(e).multiplyScalar(.5),ps.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(zo);const s=t.distanceTo(e)*.5,a=-this.direction.dot(ps),o=Gn.dot(this.direction),l=-Gn.dot(ps),c=Gn.lengthSq(),u=Math.abs(1-a*a);let d,p,m,g;if(u>0)if(d=a*l-o,p=a*o-l,g=s*u,d>=0)if(p>=-g)if(p<=g){const v=1/u;d*=v,p*=v,m=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p=-s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-a*s+o)),p=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-s,-l),s),m=p*(p+2*l)+c):(d=Math.max(0,-(a*s+o)),p=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+p*(p+2*l)+c);else p=a>0?-s:s,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(zo).addScaledVector(ps,p),m}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const n=Tn.dot(this.direction),r=Tn.dot(Tn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),u>=0?(s=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(s=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,r,s){ko.subVectors(e,t),ms.subVectors(n,t),Ho.crossVectors(ko,ms);let a=this.direction.dot(Ho),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gn.subVectors(this.origin,t);const l=o*this.direction.dot(ms.crossVectors(Gn,ms));if(l<0)return null;const c=o*this.direction.dot(ko.cross(Gn));if(c<0||l+c>a)return null;const u=-o*Gn.dot(Ho);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,n,r,s,a,o,l,c,u,d,p,m,g,v,f){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,u,d,p,m,g,v,f)}set(t,e,n,r,s,a,o,l,c,u,d,p,m,g,v,f){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=p,h[3]=m,h[7]=g,h[11]=v,h[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/zi.setFromMatrixColumn(t,0).length(),s=1/zi.setFromMatrixColumn(t,1).length(),a=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const p=a*u,m=a*d,g=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){const p=l*u,m=l*d,g=c*u,v=c*d;e[0]=p+v*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-g,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){const p=l*u,m=l*d,g=c*u,v=c*d;e[0]=p-v*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*u,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const p=a*u,m=a*d,g=o*u,v=o*d;e[0]=l*u,e[4]=g*c-m,e[8]=p*c+v,e[1]=l*d,e[5]=v*c+p,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=v-p*d,e[8]=g*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*d+g,e[10]=p-v*d}else if(t.order==="XZY"){const p=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=p*d+v,e[5]=a*u,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*u,e[10]=v*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tf,t,ef)}lookAt(t,e,n){const r=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Vn.crossVectors(n,Qe),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Vn.crossVectors(n,Qe)),Vn.normalize(),gs.crossVectors(Qe,Vn),r[0]=Vn.x,r[4]=gs.x,r[8]=Qe.x,r[1]=Vn.y,r[5]=gs.y,r[9]=Qe.y,r[2]=Vn.z,r[6]=gs.z,r[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],p=n[9],m=n[13],g=n[2],v=n[6],f=n[10],h=n[14],x=n[3],_=n[7],M=n[11],L=n[15],T=r[0],A=r[4],N=r[8],y=r[12],b=r[1],z=r[5],$=r[9],st=r[13],I=r[2],B=r[6],X=r[10],j=r[14],Y=r[3],q=r[7],K=r[11],it=r[15];return s[0]=a*T+o*b+l*I+c*Y,s[4]=a*A+o*z+l*B+c*q,s[8]=a*N+o*$+l*X+c*K,s[12]=a*y+o*st+l*j+c*it,s[1]=u*T+d*b+p*I+m*Y,s[5]=u*A+d*z+p*B+m*q,s[9]=u*N+d*$+p*X+m*K,s[13]=u*y+d*st+p*j+m*it,s[2]=g*T+v*b+f*I+h*Y,s[6]=g*A+v*z+f*B+h*q,s[10]=g*N+v*$+f*X+h*K,s[14]=g*y+v*st+f*j+h*it,s[3]=x*T+_*b+M*I+L*Y,s[7]=x*A+_*z+M*B+L*q,s[11]=x*N+_*$+M*X+L*K,s[15]=x*y+_*st+M*j+L*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],p=t[10],m=t[14],g=t[3],v=t[7],f=t[11],h=t[15];return g*(+s*l*d-r*c*d-s*o*p+n*c*p+r*o*m-n*l*m)+v*(+e*l*m-e*c*p+s*a*p-r*a*m+r*c*u-s*l*u)+f*(+e*c*d-e*o*m-s*a*d+n*a*m+s*o*u-n*c*u)+h*(-r*o*u-e*l*d+e*o*p+r*a*d-n*a*p+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],p=t[10],m=t[11],g=t[12],v=t[13],f=t[14],h=t[15],x=d*f*c-v*p*c+v*l*m-o*f*m-d*l*h+o*p*h,_=g*p*c-u*f*c-g*l*m+a*f*m+u*l*h-a*p*h,M=u*v*c-g*d*c+g*o*m-a*v*m-u*o*h+a*d*h,L=g*d*l-u*v*l-g*o*p+a*v*p+u*o*f-a*d*f,T=e*x+n*_+r*M+s*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=x*A,t[1]=(v*p*s-d*f*s-v*r*m+n*f*m+d*r*h-n*p*h)*A,t[2]=(o*f*s-v*l*s+v*r*c-n*f*c-o*r*h+n*l*h)*A,t[3]=(d*l*s-o*p*s-d*r*c+n*p*c+o*r*m-n*l*m)*A,t[4]=_*A,t[5]=(u*f*s-g*p*s+g*r*m-e*f*m-u*r*h+e*p*h)*A,t[6]=(g*l*s-a*f*s-g*r*c+e*f*c+a*r*h-e*l*h)*A,t[7]=(a*p*s-u*l*s+u*r*c-e*p*c-a*r*m+e*l*m)*A,t[8]=M*A,t[9]=(g*d*s-u*v*s-g*n*m+e*v*m+u*n*h-e*d*h)*A,t[10]=(a*v*s-g*o*s+g*n*c-e*v*c-a*n*h+e*o*h)*A,t[11]=(u*o*s-a*d*s-u*n*c+e*d*c+a*n*m-e*o*m)*A,t[12]=L*A,t[13]=(u*v*r-g*d*r+g*n*p-e*v*p-u*n*f+e*d*f)*A,t[14]=(g*o*r-a*v*r-g*n*l+e*v*l+a*n*f-e*o*f)*A,t[15]=(a*d*r-u*o*r+u*n*l-e*d*l-a*n*p+e*o*p)*A,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,d=o+o,p=s*c,m=s*u,g=s*d,v=a*u,f=a*d,h=o*d,x=l*c,_=l*u,M=l*d,L=n.x,T=n.y,A=n.z;return r[0]=(1-(v+h))*L,r[1]=(m+M)*L,r[2]=(g-_)*L,r[3]=0,r[4]=(m-M)*T,r[5]=(1-(p+h))*T,r[6]=(f+x)*T,r[7]=0,r[8]=(g+_)*A,r[9]=(f-x)*A,r[10]=(1-(p+v))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=zi.set(r[0],r[1],r[2]).length();const a=zi.set(r[4],r[5],r[6]).length(),o=zi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],dn.copy(this);const c=1/s,u=1/a,d=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=u,dn.elements[5]*=u,dn.elements[6]*=u,dn.elements[8]*=d,dn.elements[9]*=d,dn.elements[10]*=d,e.setFromRotationMatrix(dn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=Un){const l=this.elements,c=2*s/(e-t),u=2*s/(n-r),d=(e+t)/(e-t),p=(n+r)/(n-r);let m,g;if(o===Un)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===io)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Un){const l=this.elements,c=1/(e-t),u=1/(n-r),d=1/(a-s),p=(e+t)*c,m=(n+r)*u;let g,v;if(o===Un)g=(a+s)*d,v=-2*d;else if(o===io)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zi=new P,dn=new ve,tf=new P(0,0,0),ef=new P(1,1,1),Vn=new P,gs=new P,Qe=new P,ic=new ve,rc=new Ei;class go{constructor(t=0,e=0,n=0,r=go.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],p=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ic.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ic,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}go.DEFAULT_ORDER="XYZ";class Ya{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nf=0;const sc=new P,ki=new Ei,An=new ve,_s=new P,Dr=new P,rf=new P,sf=new Ei,oc=new P(1,0,0),ac=new P(0,1,0),lc=new P(0,0,1),of={type:"added"},af={type:"removed"};class Oe extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new P,e=new go,n=new Ei,r=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ve},normalMatrix:{value:new qt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(oc,t)}rotateY(t){return this.rotateOnAxis(ac,t)}rotateZ(t){return this.rotateOnAxis(lc,t)}translateOnAxis(t,e){return sc.copy(t).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oc,t)}translateY(t){return this.translateOnAxis(ac,t)}translateZ(t){return this.translateOnAxis(lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_s.copy(t):_s.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Dr,_s,this.up):An.lookAt(_s,Dr,this.up),this.quaternion.setFromRotationMatrix(An),r&&(An.extractRotation(r.matrixWorld),ki.setFromRotationMatrix(An),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(of)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(af)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++){const s=e[n];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++){const o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),p=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Oe.DEFAULT_UP=new P(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new P,Cn=new P,Go=new P,Rn=new P,Hi=new P,Gi=new P,cc=new P,Vo=new P,Wo=new P,Xo=new P;let vs=!1;class an{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),fn.subVectors(t,e),r.cross(fn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){fn.subVectors(r,e),Cn.subVectors(n,e),Go.subVectors(t,e);const a=fn.dot(fn),o=fn.dot(Cn),l=fn.dot(Go),c=Cn.dot(Cn),u=Cn.dot(Go),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const p=1/d,m=(c*l-o*u)*p,g=(a*u-o*l)*p;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getUV(t,e,n,r,s,a,o,l){return vs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),vs=!0),this.getInterpolation(t,e,n,r,s,a,o,l)}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Rn.x),l.addScaledVector(a,Rn.y),l.addScaledVector(o,Rn.z),l)}static isFrontFacing(t,e,n,r){return fn.subVectors(n,e),Cn.subVectors(t,e),fn.cross(Cn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),fn.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,r,s){return vs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),vs=!0),an.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}getInterpolation(t,e,n,r,s){return an.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;Hi.subVectors(r,n),Gi.subVectors(s,n),Vo.subVectors(t,n);const l=Hi.dot(Vo),c=Gi.dot(Vo);if(l<=0&&c<=0)return e.copy(n);Wo.subVectors(t,r);const u=Hi.dot(Wo),d=Gi.dot(Wo);if(u>=0&&d<=u)return e.copy(r);const p=l*d-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Hi,a);Xo.subVectors(t,s);const m=Hi.dot(Xo),g=Gi.dot(Xo);if(g>=0&&m<=g)return e.copy(s);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Gi,o);const f=u*g-m*d;if(f<=0&&d-u>=0&&m-g>=0)return cc.subVectors(s,r),o=(d-u)/(d-u+(m-g)),e.copy(r).addScaledVector(cc,o);const h=1/(f+v+p);return a=v*h,o=p*h,e.copy(n).addScaledVector(Hi,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},xs={h:0,s:0,l:0};function $o(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=se.workingColorSpace){if(t=Xd(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=$o(a,s,t+1/3),this.g=$o(a,s,t),this.b=$o(a,s,t-1/3)}return se.toWorkingColorSpace(this,r),this}setStyle(t,e=Se){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=Du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}copyLinearToSRGB(t){return this.r=Fo(t.r),this.g=Fo(t.g),this.b=Fo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return se.fromWorkingColorSpace(He.copy(this),t),Math.round(Ie(He.r*255,0,255))*65536+Math.round(Ie(He.g*255,0,255))*256+Math.round(Ie(He.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(He.copy(this),e);const n=He.r,r=He.g,s=He.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Se){se.fromWorkingColorSpace(He.copy(this),t);const e=He.r,n=He.g,r=He.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(xs);const n=Do(Wn.h,xs.h,e),r=Do(Wn.s,xs.s,e),s=Do(Wn.l,xs.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new Yt;Yt.NAMES=Du;let lf=0;class Ci extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=ur,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=Ma,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ae extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new P,Ms=new rt;class cn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ms.fromBufferAttribute(this,e),Ms.applyMatrix3(t),this.setXY(e,Ms.x,Ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),r=oe(r,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wa&&(t.usage=this.usage),t}}class Iu extends cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Fu extends cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends cn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cf=0;const sn=new ve,qo=new Oe,Vi=new P,tn=new is,Ir=new is,De=new P;class Be extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cu(t)?Fu:Iu)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return qo.lookAt(t),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){const e=[];for(let n=0,r=t.length;n<r;n++){const s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ne(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $a);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(tn.min,Ir.min),tn.expandByPoint(De),De.addVectors(tn.max,Ir.max),tn.expandByPoint(De)):(tn.expandByPoint(Ir.min),tn.expandByPoint(Ir.max))}tn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)De.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(De));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)De.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(t,c),De.add(Vi)),r=Math.max(r,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,r=e.position.array,s=e.normal.array,a=e.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let b=0;b<o;b++)c[b]=new P,u[b]=new P;const d=new P,p=new P,m=new P,g=new rt,v=new rt,f=new rt,h=new P,x=new P;function _(b,z,$){d.fromArray(r,b*3),p.fromArray(r,z*3),m.fromArray(r,$*3),g.fromArray(a,b*2),v.fromArray(a,z*2),f.fromArray(a,$*2),p.sub(d),m.sub(d),v.sub(g),f.sub(g);const st=1/(v.x*f.y-f.x*v.y);isFinite(st)&&(h.copy(p).multiplyScalar(f.y).addScaledVector(m,-v.y).multiplyScalar(st),x.copy(m).multiplyScalar(v.x).addScaledVector(p,-f.x).multiplyScalar(st),c[b].add(h),c[z].add(h),c[$].add(h),u[b].add(x),u[z].add(x),u[$].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let b=0,z=M.length;b<z;++b){const $=M[b],st=$.start,I=$.count;for(let B=st,X=st+I;B<X;B+=3)_(n[B+0],n[B+1],n[B+2])}const L=new P,T=new P,A=new P,N=new P;function y(b){A.fromArray(s,b*3),N.copy(A);const z=c[b];L.copy(z),L.sub(A.multiplyScalar(A.dot(z))).normalize(),T.crossVectors(N,z);const st=T.dot(u[b])<0?-1:1;l[b*4]=L.x,l[b*4+1]=L.y,l[b*4+2]=L.z,l[b*4+3]=st}for(let b=0,z=M.length;b<z;++b){const $=M[b],st=$.start,I=$.count;for(let B=st,X=st+I;B<X;B+=3)y(n[B+0]),y(n[B+1]),y(n[B+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const r=new P,s=new P,a=new P,o=new P,l=new P,c=new P,u=new P,d=new P;if(t)for(let p=0,m=t.count;p<m;p+=3){const g=t.getX(p+0),v=t.getX(p+1),f=t.getX(p+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,f),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,d=o.normalized,p=new c.constructor(l.length*u);let m=0,g=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*u;for(let h=0;h<u;h++)p[g++]=c[m++]}return new cn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const p=c[u],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){const m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],d=s[c];for(let p=0,m=d.length;p<m;p++)u.push(d[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uc=new ve,ui=new qa,ys=new $a,hc=new P,Wi=new P,Xi=new P,$i=new P,Yo=new P,Ss=new P,Es=new rt,ws=new rt,bs=new rt,dc=new P,fc=new P,pc=new P,Ts=new P,As=new P;class F extends Oe{constructor(t=new Be,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Ss.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(Yo.fromBufferAttribute(d,t),a?Ss.addScaledVector(Yo,u):Ss.addScaledVector(Yo.sub(e),u))}e.add(Ss)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(s),ui.copy(t.ray).recast(t.near),!(ys.containsPoint(ui.origin)===!1&&(ui.intersectSphere(ys,hc)===null||ui.origin.distanceToSquared(hc)>(t.far-t.near)**2))&&(uc.copy(s).invert(),ui.copy(t.ray).applyMatrix4(uc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,p=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const f=p[g],h=a[f.materialIndex],x=Math.max(f.start,m.start),_=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let M=x,L=_;M<L;M+=3){const T=o.getX(M),A=o.getX(M+1),N=o.getX(M+2);r=Cs(this,h,t,n,c,u,d,T,A,N),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let f=g,h=v;f<h;f+=3){const x=o.getX(f),_=o.getX(f+1),M=o.getX(f+2);r=Cs(this,a,t,n,c,u,d,x,_,M),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const f=p[g],h=a[f.materialIndex],x=Math.max(f.start,m.start),_=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let M=x,L=_;M<L;M+=3){const T=M,A=M+1,N=M+2;r=Cs(this,h,t,n,c,u,d,T,A,N),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let f=g,h=v;f<h;f+=3){const x=f,_=f+1,M=f+2;r=Cs(this,a,t,n,c,u,d,x,_,M),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}}}function uf(i,t,e,n,r,s,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===ti,o),l===null)return null;As.copy(o),As.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(As);return c<e.near||c>e.far?null:{distance:c,point:As.clone(),object:i}}function Cs(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Wi),i.getVertexPosition(l,Xi),i.getVertexPosition(c,$i);const u=uf(i,t,e,n,Wi,Xi,$i,Ts);if(u){r&&(Es.fromBufferAttribute(r,o),ws.fromBufferAttribute(r,l),bs.fromBufferAttribute(r,c),u.uv=an.getInterpolation(Ts,Wi,Xi,$i,Es,ws,bs,new rt)),s&&(Es.fromBufferAttribute(s,o),ws.fromBufferAttribute(s,l),bs.fromBufferAttribute(s,c),u.uv1=an.getInterpolation(Ts,Wi,Xi,$i,Es,ws,bs,new rt),u.uv2=u.uv1),a&&(dc.fromBufferAttribute(a,o),fc.fromBufferAttribute(a,l),pc.fromBufferAttribute(a,c),u.normal=an.getInterpolation(Ts,Wi,Xi,$i,dc,fc,pc,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};an.getNormal(Wi,Xi,$i,d.normal),u.face=d}return u}class pt extends Be{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let p=0,m=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(d,2));function g(v,f,h,x,_,M,L,T,A,N,y){const b=M/A,z=L/N,$=M/2,st=L/2,I=T/2,B=A+1,X=N+1;let j=0,Y=0;const q=new P;for(let K=0;K<X;K++){const it=K*z-st;for(let mt=0;mt<B;mt++){const W=mt*b-$;q[v]=W*x,q[f]=it*_,q[h]=I,c.push(q.x,q.y,q.z),q[v]=0,q[f]=0,q[h]=T>0?1:-1,u.push(q.x,q.y,q.z),d.push(mt/A),d.push(1-K/N),j+=1}}for(let K=0;K<N;K++)for(let it=0;it<A;it++){const mt=p+it+B*K,W=p+it+B*(K+1),Z=p+(it+1)+B*(K+1),ft=p+(it+1)+B*K;l.push(mt,W,ft),l.push(W,Z,ft),Y+=6}o.addGroup(m,Y,y),m+=Y,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _r(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=_r(i[e]);for(const r in n)t[r]=n[r]}return t}function hf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uu(i){return i.getRenderTarget()===null?i.outputColorSpace:se.workingColorSpace}const df={clone:_r,merge:$e};var ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wi extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Nu extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Un}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class en extends Nu{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qi=-90,Yi=1;class mf extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new en(qi,Yi,t,e);r.layers=this.layers,this.add(r);const s=new en(qi,Yi,t,e);s.layers=this.layers,this.add(s);const a=new en(qi,Yi,t,e);a.layers=this.layers,this.add(a);const o=new en(qi,Yi,t,e);o.layers=this.layers,this.add(o);const l=new en(qi,Yi,t,e);l.layers=this.layers,this.add(l);const c=new en(qi,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===io)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(d,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ou extends Ke{constructor(t,e,n,r,s,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:pr,super(t,e,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gf extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];e.encoding!==void 0&&(Hr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Mi?Se:ln),this.texture=new Ou(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pt(5,5,5),s=new wi({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Zn});s.uniforms.tEquirect.value=e;const a=new F(r,s),o=e.minFilter;return e.minFilter===jr&&(e.minFilter=on),new mf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}const jo=new P,_f=new P,vf=new qt;class $n{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=jo.subVectors(n,e).cross(_f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(jo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vf.getNormalMatrix(t),r=this.coplanarPoint(jo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hi=new $a,Rs=new P;class ja{constructor(t=new $n,e=new $n,n=new $n,r=new $n,s=new $n,a=new $n){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un){const n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],d=r[6],p=r[7],m=r[8],g=r[9],v=r[10],f=r[11],h=r[12],x=r[13],_=r[14],M=r[15];if(n[0].setComponents(l-s,p-c,f-m,M-h).normalize(),n[1].setComponents(l+s,p+c,f+m,M+h).normalize(),n[2].setComponents(l+a,p+u,f+g,M+x).normalize(),n[3].setComponents(l-a,p-u,f-g,M-x).normalize(),n[4].setComponents(l-o,p-d,f-v,M-_).normalize(),e===Un)n[5].setComponents(l+o,p+d,f+v,M+_).normalize();else if(e===io)n[5].setComponents(o,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){return hi.center.set(0,0,0),hi.radius=.7071067811865476,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Rs.x=r.normal.x>0?t.max.x:t.min.x,Rs.y=r.normal.y>0?t.max.y:t.min.y,Rs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Bu(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function xf(i,t){const e=t.isWebGL2,n=new WeakMap;function r(c,u){const d=c.array,p=c.usage,m=d.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,d,p),c.onUploadCallback();let v;if(d instanceof Float32Array)v=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=i.SHORT;else if(d instanceof Uint32Array)v=i.UNSIGNED_INT;else if(d instanceof Int32Array)v=i.INT;else if(d instanceof Int8Array)v=i.BYTE;else if(d instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function s(c,u,d){const p=u.array,m=u._updateRange,g=u.updateRanges;if(i.bindBuffer(d,c),m.count===-1&&g.length===0&&i.bufferSubData(d,0,p),g.length!==0){for(let v=0,f=g.length;v<f;v++){const h=g[v];e?i.bufferSubData(d,h.start*p.BYTES_PER_ELEMENT,p,h.start,h.count):i.bufferSubData(d,h.start*p.BYTES_PER_ELEMENT,p.subarray(h.start,h.start+h.count))}u.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(d,m.offset*p.BYTES_PER_ELEMENT,p,m.offset,m.count):i.bufferSubData(d,m.offset*p.BYTES_PER_ELEMENT,p.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const p=n.get(c);(!p||p.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);if(d===void 0)n.set(c,r(c,u));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,c,u),d.version=c.version}}return{get:a,remove:o,update:l}}class ri extends Be{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,d=t/o,p=e/l,m=[],g=[],v=[],f=[];for(let h=0;h<u;h++){const x=h*p-a;for(let _=0;_<c;_++){const M=_*d-s;g.push(M,-x,0),v.push(0,0,1),f.push(_/o),f.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<o;x++){const _=x+c*h,M=x+c*(h+1),L=x+1+c*(h+1),T=x+1+c*h;m.push(_,M,T),m.push(M,L,T)}this.setIndex(m),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.width,t.height,t.widthSegments,t.heightSegments)}}var Mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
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
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cf=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Vf=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Wf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kf=`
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
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Jf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ap=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,fp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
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
#endif`,xp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Mp=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Tp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Up=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pm=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mm=`uniform sampler2D t2D;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Am=`#define DISTANCE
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
}`,Cm=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Im=`#include <common>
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
}`,Fm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,zm=`#define NORMAL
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
}`,km=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hm=`#define PHONG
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
}`,Gm=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Vm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Xm=`#define TOON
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
}`,$m=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,jm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Zm=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Jm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Vt={alphahash_fragment:Mf,alphahash_pars_fragment:yf,alphamap_fragment:Sf,alphamap_pars_fragment:Ef,alphatest_fragment:wf,alphatest_pars_fragment:bf,aomap_fragment:Tf,aomap_pars_fragment:Af,batching_pars_vertex:Cf,batching_vertex:Rf,begin_vertex:Pf,beginnormal_vertex:Lf,bsdfs:Df,iridescence_fragment:If,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Bf,color_fragment:zf,color_pars_fragment:kf,color_pars_vertex:Hf,color_vertex:Gf,common:Vf,cube_uv_reflection_fragment:Wf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:$f,displacementmap_vertex:qf,emissivemap_fragment:Yf,emissivemap_pars_fragment:jf,colorspace_fragment:Zf,colorspace_pars_fragment:Kf,envmap_fragment:Jf,envmap_common_pars_fragment:Qf,envmap_pars_fragment:tp,envmap_pars_vertex:ep,envmap_physical_pars_fragment:fp,envmap_vertex:np,fog_vertex:ip,fog_pars_vertex:rp,fog_fragment:sp,fog_pars_fragment:op,gradientmap_pars_fragment:ap,lightmap_fragment:lp,lightmap_pars_fragment:cp,lights_lambert_fragment:up,lights_lambert_pars_fragment:hp,lights_pars_begin:dp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:_p,lights_physical_fragment:vp,lights_physical_pars_fragment:xp,lights_fragment_begin:Mp,lights_fragment_maps:yp,lights_fragment_end:Sp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:Tp,map_fragment:Ap,map_pars_fragment:Cp,map_particle_fragment:Rp,map_particle_pars_fragment:Pp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphcolor_vertex:Ip,morphnormal_vertex:Fp,morphtarget_pars_vertex:Up,morphtarget_vertex:Np,normal_fragment_begin:Op,normal_fragment_maps:Bp,normal_pars_fragment:zp,normal_pars_vertex:kp,normal_vertex:Hp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:$p,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:jp,project_vertex:Zp,dithering_fragment:Kp,dithering_pars_fragment:Jp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:tm,shadowmap_pars_fragment:em,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:rm,skinbase_vertex:sm,skinning_pars_vertex:om,skinning_vertex:am,skinnormal_vertex:lm,specularmap_fragment:cm,specularmap_pars_fragment:um,tonemapping_fragment:hm,tonemapping_pars_fragment:dm,transmission_fragment:fm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:_m,worldpos_vertex:vm,background_vert:xm,background_frag:Mm,backgroundCube_vert:ym,backgroundCube_frag:Sm,cube_vert:Em,cube_frag:wm,depth_vert:bm,depth_frag:Tm,distanceRGBA_vert:Am,distanceRGBA_frag:Cm,equirect_vert:Rm,equirect_frag:Pm,linedashed_vert:Lm,linedashed_frag:Dm,meshbasic_vert:Im,meshbasic_frag:Fm,meshlambert_vert:Um,meshlambert_frag:Nm,meshmatcap_vert:Om,meshmatcap_frag:Bm,meshnormal_vert:zm,meshnormal_frag:km,meshphong_vert:Hm,meshphong_frag:Gm,meshphysical_vert:Vm,meshphysical_frag:Wm,meshtoon_vert:Xm,meshtoon_frag:$m,points_vert:qm,points_frag:Ym,shadow_vert:jm,shadow_frag:Zm,sprite_vert:Km,sprite_frag:Jm},lt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},xn={basic:{uniforms:$e([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:$e([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:$e([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:$e([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:$e([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:$e([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:$e([lt.points,lt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:$e([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:$e([lt.common,lt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:$e([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:$e([lt.sprite,lt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:$e([lt.common,lt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:$e([lt.lights,lt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};xn.physical={uniforms:$e([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Ps={r:0,b:0,g:0};function Qm(i,t,e,n,r,s,a){const o=new Yt(0);let l=s===!0?0:1,c,u,d=null,p=0,m=null;function g(f,h){let x=!1,_=h.isScene===!0?h.background:null;_&&_.isTexture&&(_=(h.backgroundBlurriness>0?e:t).get(_)),_===null?v(o,l):_&&_.isColor&&(v(_,1),x=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===po)?(u===void 0&&(u=new F(new pt(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:_r(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,u.material.toneMapped=se.getTransfer(_.colorSpace)!==ce,(d!==_||p!==_.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=_,p=_.version,m=i.toneMapping),u.layers.enableAll(),f.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new F(new ri(2,2),new wi({name:"BackgroundMaterial",uniforms:_r(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,c.material.toneMapped=se.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||p!==_.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,p=_.version,m=i.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}function v(f,h){f.getRGB(Ps,Uu(i)),n.buffers.color.setClear(Ps.r,Ps.g,Ps.b,h,a)}return{getClearColor:function(){return o},setClearColor:function(f,h=1){o.set(f),l=h,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,v(o,l)},render:g}}function t0(i,t,e,n){const r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},l=f(null);let c=l,u=!1;function d(I,B,X,j,Y){let q=!1;if(a){const K=v(j,X,B);c!==K&&(c=K,m(c.object)),q=h(I,j,X,Y),q&&x(I,j,X,Y)}else{const K=B.wireframe===!0;(c.geometry!==j.id||c.program!==X.id||c.wireframe!==K)&&(c.geometry=j.id,c.program=X.id,c.wireframe=K,q=!0)}Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(q||u)&&(u=!1,N(I,B,X,j),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function p(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function m(I){return n.isWebGL2?i.bindVertexArray(I):s.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):s.deleteVertexArrayOES(I)}function v(I,B,X){const j=X.wireframe===!0;let Y=o[I.id];Y===void 0&&(Y={},o[I.id]=Y);let q=Y[B.id];q===void 0&&(q={},Y[B.id]=q);let K=q[j];return K===void 0&&(K=f(p()),q[j]=K),K}function f(I){const B=[],X=[],j=[];for(let Y=0;Y<r;Y++)B[Y]=0,X[Y]=0,j[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:j,object:I,attributes:{},index:null}}function h(I,B,X,j){const Y=c.attributes,q=B.attributes;let K=0;const it=X.getAttributes();for(const mt in it)if(it[mt].location>=0){const Z=Y[mt];let ft=q[mt];if(ft===void 0&&(mt==="instanceMatrix"&&I.instanceMatrix&&(ft=I.instanceMatrix),mt==="instanceColor"&&I.instanceColor&&(ft=I.instanceColor)),Z===void 0||Z.attribute!==ft||ft&&Z.data!==ft.data)return!0;K++}return c.attributesNum!==K||c.index!==j}function x(I,B,X,j){const Y={},q=B.attributes;let K=0;const it=X.getAttributes();for(const mt in it)if(it[mt].location>=0){let Z=q[mt];Z===void 0&&(mt==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),mt==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));const ft={};ft.attribute=Z,Z&&Z.data&&(ft.data=Z.data),Y[mt]=ft,K++}c.attributes=Y,c.attributesNum=K,c.index=j}function _(){const I=c.newAttributes;for(let B=0,X=I.length;B<X;B++)I[B]=0}function M(I){L(I,0)}function L(I,B){const X=c.newAttributes,j=c.enabledAttributes,Y=c.attributeDivisors;X[I]=1,j[I]===0&&(i.enableVertexAttribArray(I),j[I]=1),Y[I]!==B&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,B),Y[I]=B)}function T(){const I=c.newAttributes,B=c.enabledAttributes;for(let X=0,j=B.length;X<j;X++)B[X]!==I[X]&&(i.disableVertexAttribArray(X),B[X]=0)}function A(I,B,X,j,Y,q,K){K===!0?i.vertexAttribIPointer(I,B,X,Y,q):i.vertexAttribPointer(I,B,X,j,Y,q)}function N(I,B,X,j){if(n.isWebGL2===!1&&(I.isInstancedMesh||j.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();const Y=j.attributes,q=X.getAttributes(),K=B.defaultAttributeValues;for(const it in q){const mt=q[it];if(mt.location>=0){let W=Y[it];if(W===void 0&&(it==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),it==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){const Z=W.normalized,ft=W.itemSize,wt=e.get(W);if(wt===void 0)continue;const St=wt.buffer,Ot=wt.type,Bt=wt.bytesPerElement,Pt=n.isWebGL2===!0&&(Ot===i.INT||Ot===i.UNSIGNED_INT||W.gpuType===xu);if(W.isInterleavedBufferAttribute){const Zt=W.data,k=Zt.stride,Ue=W.offset;if(Zt.isInstancedInterleavedBuffer){for(let At=0;At<mt.locationSize;At++)L(mt.location+At,Zt.meshPerAttribute);I.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Zt.meshPerAttribute*Zt.count)}else for(let At=0;At<mt.locationSize;At++)M(mt.location+At);i.bindBuffer(i.ARRAY_BUFFER,St);for(let At=0;At<mt.locationSize;At++)A(mt.location+At,ft/mt.locationSize,Ot,Z,k*Bt,(Ue+ft/mt.locationSize*At)*Bt,Pt)}else{if(W.isInstancedBufferAttribute){for(let Zt=0;Zt<mt.locationSize;Zt++)L(mt.location+Zt,W.meshPerAttribute);I.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Zt=0;Zt<mt.locationSize;Zt++)M(mt.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,St);for(let Zt=0;Zt<mt.locationSize;Zt++)A(mt.location+Zt,ft/mt.locationSize,Ot,Z,ft*Bt,ft/mt.locationSize*Zt*Bt,Pt)}}else if(K!==void 0){const Z=K[it];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(mt.location,Z);break;case 3:i.vertexAttrib3fv(mt.location,Z);break;case 4:i.vertexAttrib4fv(mt.location,Z);break;default:i.vertexAttrib1fv(mt.location,Z)}}}}T()}function y(){$();for(const I in o){const B=o[I];for(const X in B){const j=B[X];for(const Y in j)g(j[Y].object),delete j[Y];delete B[X]}delete o[I]}}function b(I){if(o[I.id]===void 0)return;const B=o[I.id];for(const X in B){const j=B[X];for(const Y in j)g(j[Y].object),delete j[Y];delete B[X]}delete o[I.id]}function z(I){for(const B in o){const X=o[B];if(X[I.id]===void 0)continue;const j=X[I.id];for(const Y in j)g(j[Y].object),delete j[Y];delete X[I.id]}}function $(){st(),u=!0,c!==l&&(c=l,m(c.object))}function st(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:$,resetDefaultState:st,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:z,initAttributes:_,enableAttribute:M,disableUnusedAttributes:T}}function e0(i,t,e,n){const r=n.isWebGL2;let s;function a(u){s=u}function o(u,d){i.drawArrays(s,u,d),e.update(d,s,1)}function l(u,d,p){if(p===0)return;let m,g;if(r)m=i,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](s,u,d,p),e.update(d,s,p)}function c(u,d,p){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<p;g++)this.render(u[g],d[g]);else{m.multiDrawArraysWEBGL(s,u,0,d,0,p);let g=0;for(let v=0;v<p;v++)g+=d[v];e.update(g,s,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function n0(i,t,e){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),f=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),h=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=p>0,M=a||t.has("OES_texture_float"),L=_&&M,T=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:f,maxVaryings:h,maxFragmentUniforms:x,vertexTextures:_,floatFragmentTextures:M,floatVertexTextures:L,maxSamples:T}}function i0(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new $n,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const m=d.length!==0||p||n!==0||r;return r=p,n=d.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,m){const g=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,h=i.get(d);if(!r||g===null||g.length===0||s&&!f)s?u(null):c();else{const x=s?0:n,_=x*4;let M=h.clippingState||null;l.value=M,M=u(g,p,_,m);for(let L=0;L!==_;++L)M[L]=e[L];h.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,p,m,g){const v=d!==null?d.length:0;let f=null;if(v!==0){if(f=l.value,g!==!0||f===null){const h=m+v*4,x=p.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<h)&&(f=new Float32Array(h));for(let _=0,M=m;_!==v;++_,M+=4)a.copy(d[_]).applyMatrix4(x,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function r0(i){let t=new WeakMap;function e(a,o){return o===ya?a.mapping=pr:o===Sa&&(a.mapping=mr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ya||o===Sa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new gf(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class zu extends Nu{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const rr=4,mc=[.125,.215,.35,.446,.526,.582],gi=20,Zo=new zu,gc=new Yt;let Ko=null,Jo=0,Qo=0;const pi=(1+Math.sqrt(5))/2,ji=1/pi,_c=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,pi,ji),new P(0,pi,-ji),new P(ji,0,pi),new P(-ji,0,pi),new P(pi,ji,0),new P(-pi,ji,0)];class vc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){Ko=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ko,Jo,Qo),t.scissorTest=!1,Ls(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ko=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Zr,format:mn,colorSpace:Bn,depthBuffer:!1},r=xc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s0(s)),this._blurMaterial=o0(s,t,e)}return r}_compileMaterial(t){const e=new F(this._lodPlanes[0],t);this._renderer.compile(e,Zo)}_sceneToCubeUV(t,e,n,r){const o=new en(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(gc),u.toneMapping=Kn,u.autoClear=!1;const m=new Ae({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new F(new pt,m);let v=!1;const f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,v=!0):(m.color.copy(gc),v=!0);for(let h=0;h<6;h++){const x=h%3;x===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):x===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));const _=this._cubeSize;Ls(r,x*_,h>2?_:0,_,_),u.setRenderTarget(r),v&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===pr||t.mapping===mr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new F(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Ls(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Zo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_c[(r-1)%_c.length];this._blur(t,r-1,r,s,a)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new F(this._lodPlanes[r],c),p=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*gi-1),v=s/g,f=isFinite(s)?1+Math.floor(u*v):gi;f>gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${gi}`);const h=[];let x=0;for(let A=0;A<gi;++A){const N=A/v,y=Math.exp(-N*N/2);h.push(y),A===0?x+=y:A<f&&(x+=2*y)}for(let A=0;A<h.length;A++)h[A]=h[A]/x;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=h,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-n;const M=this._sizeLods[r],L=3*M*(r>_-rr?r-_+rr:0),T=4*(this._cubeSize-M);Ls(e,L,T,3*M,2*M),l.setRenderTarget(e),l.render(d,Zo)}}function s0(i){const t=[],e=[],n=[];let r=i;const s=i-rr+1+mc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-rr?l=mc[a-i+rr-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,d=1+c,p=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,v=3,f=2,h=1,x=new Float32Array(v*g*m),_=new Float32Array(f*g*m),M=new Float32Array(h*g*m);for(let T=0;T<m;T++){const A=T%3*2/3-1,N=T>2?0:-1,y=[A,N,0,A+2/3,N,0,A+2/3,N+1,0,A,N,0,A+2/3,N+1,0,A,N+1,0];x.set(y,v*g*T),_.set(p,f*g*T);const b=[T,T,T,T,T,T];M.set(b,h*g*T)}const L=new Be;L.setAttribute("position",new cn(x,v)),L.setAttribute("uv",new cn(_,f)),L.setAttribute("faceIndex",new cn(M,h)),t.push(L),r>rr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xc(i,t,e){const n=new Si(i,t,e);return n.texture.mapping=po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ls(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function o0(i,t,e){const n=new Float32Array(gi),r=new P(0,1,0);return new wi({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Za(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Mc(){return new wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function yc(){return new wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Za(){return`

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
	`}function a0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ya||l===Sa,u=l===pr||l===mr;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new vc(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{const d=o.image;if(c&&d&&d.height>0||u&&d&&r(d)){e===null&&(e=new vc(i));const p=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,p),o.addEventListener("dispose",s),p.texture}else return null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function l0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const r=e(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function c0(i,t,e,n){const r={},s=new WeakMap;function a(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);for(const g in p.morphAttributes){const v=p.morphAttributes[g];for(let f=0,h=v.length;f<h;f++)t.remove(v[f])}p.removeEventListener("dispose",a),delete r[p.id];const m=s.get(p);m&&(t.remove(m),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,e.memory.geometries++),p}function l(d){const p=d.attributes;for(const g in p)t.update(p[g],i.ARRAY_BUFFER);const m=d.morphAttributes;for(const g in m){const v=m[g];for(let f=0,h=v.length;f<h;f++)t.update(v[f],i.ARRAY_BUFFER)}}function c(d){const p=[],m=d.index,g=d.attributes.position;let v=0;if(m!==null){const x=m.array;v=m.version;for(let _=0,M=x.length;_<M;_+=3){const L=x[_+0],T=x[_+1],A=x[_+2];p.push(L,T,T,A,A,L)}}else if(g!==void 0){const x=g.array;v=g.version;for(let _=0,M=x.length/3-1;_<M;_+=3){const L=_+0,T=_+1,A=_+2;p.push(L,T,T,A,A,L)}}else return;const f=new(Cu(p)?Fu:Iu)(p,1);f.version=v;const h=s.get(d);h&&t.remove(h),s.set(d,f)}function u(d){const p=s.get(d);if(p){const m=d.index;m!==null&&p.version<m.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function u0(i,t,e,n){const r=n.isWebGL2;let s;function a(m){s=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function u(m,g){i.drawElements(s,g,o,m*l),e.update(g,s,1)}function d(m,g,v){if(v===0)return;let f,h;if(r)f=i,h="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),h="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[h](s,g,o,m*l,v),e.update(g,s,v)}function p(m,g,v){if(v===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let h=0;h<v;h++)this.render(m[h]/l,g[h]);else{f.multiDrawElementsWEBGL(s,g,0,o,m,0,v);let h=0;for(let x=0;x<v;x++)h+=g[x];e.update(h,s,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=p}function h0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function d0(i,t){return i[0]-t[0]}function f0(i,t){return Math.abs(t[1])-Math.abs(i[1])}function p0(i,t,e){const n={},r=new Float32Array(8),s=new WeakMap,a=new ue,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,d){const p=c.morphTargetInfluences;if(t.isWebGL2===!0){const m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=m!==void 0?m.length:0;let v=s.get(u);if(v===void 0||v.count!==g){let I=function(){$.dispose(),s.delete(u),u.removeEventListener("dispose",I)};v!==void 0&&v.texture.dispose();const x=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,L=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],A=u.morphAttributes.color||[];let N=0;x===!0&&(N=1),_===!0&&(N=2),M===!0&&(N=3);let y=u.attributes.position.count*N,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const z=new Float32Array(y*b*4*g),$=new Lu(z,y,b,g);$.type=jn,$.needsUpdate=!0;const st=N*4;for(let B=0;B<g;B++){const X=L[B],j=T[B],Y=A[B],q=y*b*4*B;for(let K=0;K<X.count;K++){const it=K*st;x===!0&&(a.fromBufferAttribute(X,K),z[q+it+0]=a.x,z[q+it+1]=a.y,z[q+it+2]=a.z,z[q+it+3]=0),_===!0&&(a.fromBufferAttribute(j,K),z[q+it+4]=a.x,z[q+it+5]=a.y,z[q+it+6]=a.z,z[q+it+7]=0),M===!0&&(a.fromBufferAttribute(Y,K),z[q+it+8]=a.x,z[q+it+9]=a.y,z[q+it+10]=a.z,z[q+it+11]=Y.itemSize===4?a.w:1)}}v={count:g,texture:$,size:new rt(y,b)},s.set(u,v),u.addEventListener("dispose",I)}let f=0;for(let x=0;x<p.length;x++)f+=p[x];const h=u.morphTargetsRelative?1:1-f;d.getUniforms().setValue(i,"morphTargetBaseInfluence",h),d.getUniforms().setValue(i,"morphTargetInfluences",p),d.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{const m=p===void 0?0:p.length;let g=n[u.id];if(g===void 0||g.length!==m){g=[];for(let _=0;_<m;_++)g[_]=[_,0];n[u.id]=g}for(let _=0;_<m;_++){const M=g[_];M[0]=_,M[1]=p[_]}g.sort(f0);for(let _=0;_<8;_++)_<m&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(d0);const v=u.morphAttributes.position,f=u.morphAttributes.normal;let h=0;for(let _=0;_<8;_++){const M=o[_],L=M[0],T=M[1];L!==Number.MAX_SAFE_INTEGER&&T?(v&&u.getAttribute("morphTarget"+_)!==v[L]&&u.setAttribute("morphTarget"+_,v[L]),f&&u.getAttribute("morphNormal"+_)!==f[L]&&u.setAttribute("morphNormal"+_,f[L]),r[_]=T,h+=T):(v&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),f&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),r[_]=0)}const x=u.morphTargetsRelative?1:1-h;d.getUniforms().setValue(i,"morphTargetBaseInfluence",x),d.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:l}}function m0(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}class ku extends Ke{constructor(t,e,n,r,s,a,o,l,c,u){if(u=u!==void 0?u:xi,u!==xi&&u!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===xi&&(n=Yn),n===void 0&&u===gr&&(n=vi),super(null,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ne,this.minFilter=l!==void 0?l:Ne,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Hu=new Ke,Gu=new ku(1,1);Gu.compareFunction=Au;const Vu=new Lu,Wu=new Jd,Xu=new Ou,Sc=[],Ec=[],wc=new Float32Array(16),bc=new Float32Array(9),Tc=new Float32Array(4);function Sr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Sc[r];if(s===void 0&&(s=new Float32Array(r),Sc[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _o(i,t){let e=Ec[t];e===void 0&&(e=new Int32Array(t),Ec[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function g0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function v0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function x0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function M0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;Tc.set(n),i.uniformMatrix2fv(this.addr,!1,Tc),Pe(e,n)}}function y0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;bc.set(n),i.uniformMatrix3fv(this.addr,!1,bc),Pe(e,n)}}function S0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;wc.set(n),i.uniformMatrix4fv(this.addr,!1,wc),Pe(e,n)}}function E0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function w0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function b0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function T0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function A0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function R0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function P0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function L0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);const s=this.type===i.SAMPLER_2D_SHADOW?Gu:Hu;e.setTexture2D(t||s,r)}function D0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Wu,r)}function I0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Xu,r)}function F0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Vu,r)}function U0(i){switch(i){case 5126:return g0;case 35664:return _0;case 35665:return v0;case 35666:return x0;case 35674:return M0;case 35675:return y0;case 35676:return S0;case 5124:case 35670:return E0;case 35667:case 35671:return w0;case 35668:case 35672:return b0;case 35669:case 35673:return T0;case 5125:return A0;case 36294:return C0;case 36295:return R0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return F0}}function N0(i,t){i.uniform1fv(this.addr,t)}function O0(i,t){const e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function B0(i,t){const e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function z0(i,t){const e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function k0(i,t){const e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function H0(i,t){const e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function G0(i,t){const e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function V0(i,t){i.uniform1iv(this.addr,t)}function W0(i,t){i.uniform2iv(this.addr,t)}function X0(i,t){i.uniform3iv(this.addr,t)}function $0(i,t){i.uniform4iv(this.addr,t)}function q0(i,t){i.uniform1uiv(this.addr,t)}function Y0(i,t){i.uniform2uiv(this.addr,t)}function j0(i,t){i.uniform3uiv(this.addr,t)}function Z0(i,t){i.uniform4uiv(this.addr,t)}function K0(i,t,e){const n=this.cache,r=t.length,s=_o(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Pe(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Hu,s[a])}function J0(i,t,e){const n=this.cache,r=t.length,s=_o(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Pe(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Wu,s[a])}function Q0(i,t,e){const n=this.cache,r=t.length,s=_o(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Pe(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Xu,s[a])}function tg(i,t,e){const n=this.cache,r=t.length,s=_o(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Pe(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Vu,s[a])}function eg(i){switch(i){case 5126:return N0;case 35664:return O0;case 35665:return B0;case 35666:return z0;case 35674:return k0;case 35675:return H0;case 35676:return G0;case 5124:case 35670:return V0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return $0;case 5125:return q0;case 36294:return Y0;case 36295:return j0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return tg}}class ng{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=U0(e.type)}}class ig{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eg(e.type)}}class rg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const ta=/(\w+)(\])?(\[|\.)?/g;function Ac(i,t){i.seq.push(t),i.map[t.id]=t}function sg(i,t,e){const n=i.name,r=n.length;for(ta.lastIndex=0;;){const s=ta.exec(n),a=ta.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Ac(e,c===void 0?new ng(o,i,t):new ig(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new rg(o),Ac(e,d)),e=d}}}class $s{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);sg(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function Cc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const og=37297;let ag=0;function lg(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function cg(i){const t=se.getPrimaries(se.workingColorSpace),e=se.getPrimaries(i);let n;switch(t===e?n="":t===no&&e===eo?n="LinearDisplayP3ToLinearSRGB":t===eo&&e===no&&(n="LinearSRGBToLinearDisplayP3"),i){case Bn:case mo:return[n,"LinearTransferOETF"];case Se:case Xa:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Rc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+lg(i.getShaderSource(t),a)}else return r}function ug(i,t){const e=cg(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function hg(i,t){let e;switch(t){case Md:e="Linear";break;case yd:e="Reinhard";break;case Sd:e="OptimizedCineon";break;case Ed:e="ACESFilmic";break;case bd:e="AgX";break;case wd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function dg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(sr).join(`
`)}function fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(sr).join(`
`)}function pg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function sr(i){return i!==""}function Pc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ca(i){return i.replace(gg,vg)}const _g=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function vg(i,t){let e=Vt[t];if(e===void 0){const n=_g.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ca(e)}const xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(i){return i.replace(xg,Mg)}function Mg(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ic(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function Sg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Eg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:t="ENVMAP_MODE_REFRACTION";break}return t}function wg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _u:t="ENVMAP_BLENDING_MULTIPLY";break;case vd:t="ENVMAP_BLENDING_MIX";break;case xd:t="ENVMAP_BLENDING_ADD";break}return t}function bg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Tg(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=yg(e),c=Sg(e),u=Eg(e),d=wg(e),p=bg(e),m=e.isWebGL2?"":dg(e),g=fg(e),v=pg(s),f=r.createProgram();let h,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(sr).join(`
`),h.length>0&&(h+=`
`),x=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(sr).join(`
`),x.length>0&&(x+=`
`)):(h=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),x=[m,Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,ug("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),a=Ca(a),a=Pc(a,e),a=Lc(a,e),o=Ca(o),o=Pc(o,e),o=Lc(o,e),a=Dc(a),o=Dc(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const M=_+h+a,L=_+x+o,T=Cc(r,r.VERTEX_SHADER,M),A=Cc(r,r.FRAGMENT_SHADER,L);r.attachShader(f,T),r.attachShader(f,A),e.index0AttributeName!==void 0?r.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(f,0,"position"),r.linkProgram(f);function N($){if(i.debug.checkShaderErrors){const st=r.getProgramInfoLog(f).trim(),I=r.getShaderInfoLog(T).trim(),B=r.getShaderInfoLog(A).trim();let X=!0,j=!0;if(r.getProgramParameter(f,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,f,T,A);else{const Y=Rc(r,T,"vertex"),q=Rc(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(f,r.VALIDATE_STATUS)+`

Program Info Log: `+st+`
`+Y+`
`+q)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(I===""||B==="")&&(j=!1);j&&($.diagnostics={runnable:X,programLog:st,vertexShader:{log:I,prefix:h},fragmentShader:{log:B,prefix:x}})}r.deleteShader(T),r.deleteShader(A),y=new $s(r,f),b=mg(r,f)}let y;this.getUniforms=function(){return y===void 0&&N(this),y};let b;this.getAttributes=function(){return b===void 0&&N(this),b};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(f,og)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ag++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=T,this.fragmentShader=A,this}let Ag=0;class Cg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Rg(t),e.set(t,n)),n}}class Rg{constructor(t){this.id=Ag++,this.code=t,this.usedTimes=0}}function Pg(i,t,e,n,r,s,a){const o=new Ya,l=new Cg,c=[],u=r.isWebGL2,d=r.logarithmicDepthBuffer,p=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return y===0?"uv":`uv${y}`}function f(y,b,z,$,st){const I=$.fog,B=st.geometry,X=y.isMeshStandardMaterial?$.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||X),Y=j&&j.mapping===po?j.image.height:null,q=g[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,it=K!==void 0?K.length:0;let mt=0;B.morphAttributes.position!==void 0&&(mt=1),B.morphAttributes.normal!==void 0&&(mt=2),B.morphAttributes.color!==void 0&&(mt=3);let W,Z,ft,wt;if(q){const xe=xn[q];W=xe.vertexShader,Z=xe.fragmentShader}else W=y.vertexShader,Z=y.fragmentShader,l.update(y),ft=l.getVertexShaderID(y),wt=l.getFragmentShaderID(y);const St=i.getRenderTarget(),Ot=st.isInstancedMesh===!0,Bt=st.isBatchedMesh===!0,Pt=!!y.map,Zt=!!y.matcap,k=!!j,Ue=!!y.aoMap,At=!!y.lightMap,It=!!y.bumpMap,Mt=!!y.normalMap,le=!!y.displacementMap,kt=!!y.emissiveMap,w=!!y.metalnessMap,S=!!y.roughnessMap,O=y.anisotropy>0,et=y.clearcoat>0,Q=y.iridescence>0,nt=y.sheen>0,yt=y.transmission>0,ht=O&&!!y.anisotropyMap,xt=et&&!!y.clearcoatMap,Rt=et&&!!y.clearcoatNormalMap,Ht=et&&!!y.clearcoatRoughnessMap,J=Q&&!!y.iridescenceMap,re=Q&&!!y.iridescenceThicknessMap,Wt=nt&&!!y.sheenColorMap,Ft=nt&&!!y.sheenRoughnessMap,Tt=!!y.specularMap,gt=!!y.specularColorMap,R=!!y.specularIntensityMap,ot=yt&&!!y.transmissionMap,Et=yt&&!!y.thicknessMap,vt=!!y.gradientMap,tt=!!y.alphaMap,D=y.alphaTest>0,at=!!y.alphaHash,ct=!!y.extensions,Lt=!!B.attributes.uv1,Ct=!!B.attributes.uv2,Kt=!!B.attributes.uv3;let Jt=Kn;return y.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(Jt=i.toneMapping),{isWebGL2:u,shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:W,fragmentShader:Z,defines:y.defines,customVertexShaderID:ft,customFragmentShaderID:wt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Bt,instancing:Ot,instancingColor:Ot&&st.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:St===null?i.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Bn,map:Pt,matcap:Zt,envMap:k,envMapMode:k&&j.mapping,envMapCubeUVHeight:Y,aoMap:Ue,lightMap:At,bumpMap:It,normalMap:Mt,displacementMap:p&&le,emissiveMap:kt,normalMapObjectSpace:Mt&&y.normalMapType===Od,normalMapTangentSpace:Mt&&y.normalMapType===Wa,metalnessMap:w,roughnessMap:S,anisotropy:O,anisotropyMap:ht,clearcoat:et,clearcoatMap:xt,clearcoatNormalMap:Rt,clearcoatRoughnessMap:Ht,iridescence:Q,iridescenceMap:J,iridescenceThicknessMap:re,sheen:nt,sheenColorMap:Wt,sheenRoughnessMap:Ft,specularMap:Tt,specularColorMap:gt,specularIntensityMap:R,transmission:yt,transmissionMap:ot,thicknessMap:Et,gradientMap:vt,opaque:y.transparent===!1&&y.blending===ur,alphaMap:tt,alphaTest:D,alphaHash:at,combine:y.combine,mapUv:Pt&&v(y.map.channel),aoMapUv:Ue&&v(y.aoMap.channel),lightMapUv:At&&v(y.lightMap.channel),bumpMapUv:It&&v(y.bumpMap.channel),normalMapUv:Mt&&v(y.normalMap.channel),displacementMapUv:le&&v(y.displacementMap.channel),emissiveMapUv:kt&&v(y.emissiveMap.channel),metalnessMapUv:w&&v(y.metalnessMap.channel),roughnessMapUv:S&&v(y.roughnessMap.channel),anisotropyMapUv:ht&&v(y.anisotropyMap.channel),clearcoatMapUv:xt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ht&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&v(y.sheenRoughnessMap.channel),specularMapUv:Tt&&v(y.specularMap.channel),specularColorMapUv:gt&&v(y.specularColorMap.channel),specularIntensityMapUv:R&&v(y.specularIntensityMap.channel),transmissionMapUv:ot&&v(y.transmissionMap.channel),thicknessMapUv:Et&&v(y.thicknessMap.channel),alphaMapUv:tt&&v(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Mt||O),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:Lt,vertexUv2s:Ct,vertexUv3s:Kt,pointsUvs:st.isPoints===!0&&!!B.attributes.uv&&(Pt||tt),fog:!!I,useFog:y.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:st.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:mt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Pt&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===ce,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===be,flipSided:y.side===Ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ct&&y.extensions.derivatives===!0,extensionFragDepth:ct&&y.extensions.fragDepth===!0,extensionDrawBuffers:ct&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ct&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ct&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function h(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const z in y.defines)b.push(z),b.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(x(b,y),_(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function x(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function _(y,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function M(y){const b=g[y.type];let z;if(b){const $=xn[b];z=df.clone($.uniforms)}else z=y.uniforms;return z}function L(y,b){let z;for(let $=0,st=c.length;$<st;$++){const I=c[$];if(I.cacheKey===b){z=I,++z.usedTimes;break}}return z===void 0&&(z=new Tg(i,b,y,s),c.push(z)),z}function T(y){if(--y.usedTimes===0){const b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),y.destroy()}}function A(y){l.remove(y)}function N(){l.dispose()}return{getParameters:f,getProgramCacheKey:h,getUniforms:M,acquireProgram:L,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:N}}function Lg(){let i=new WeakMap;function t(s){let a=i.get(s);return a===void 0&&(a={},i.set(s,a)),a}function e(s){i.delete(s)}function n(s,a,o){i.get(s)[a]=o}function r(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:r}}function Dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uc(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(d,p,m,g,v,f){let h=i[t];return h===void 0?(h={id:d.id,object:d,geometry:p,material:m,groupOrder:g,renderOrder:d.renderOrder,z:v,group:f},i[t]=h):(h.id=d.id,h.object=d,h.geometry=p,h.material=m,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=v,h.group=f),t++,h}function o(d,p,m,g,v,f){const h=a(d,p,m,g,v,f);m.transmission>0?n.push(h):m.transparent===!0?r.push(h):e.push(h)}function l(d,p,m,g,v,f){const h=a(d,p,m,g,v,f);m.transmission>0?n.unshift(h):m.transparent===!0?r.unshift(h):e.unshift(h)}function c(d,p){e.length>1&&e.sort(d||Dg),n.length>1&&n.sort(p||Fc),r.length>1&&r.sort(p||Fc)}function u(){for(let d=t,p=i.length;d<p;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Ig(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new Uc,i.set(n,[a])):r>=s.length?(a=new Uc,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Yt};break;case"SpotLight":e={position:new P,direction:new P,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Ug(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ng=0;function Og(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bg(i,t){const e=new Fg,n=Ug(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new P);const s=new P,a=new ve,o=new ve;function l(u,d){let p=0,m=0,g=0;for(let $=0;$<9;$++)r.probe[$].set(0,0,0);let v=0,f=0,h=0,x=0,_=0,M=0,L=0,T=0,A=0,N=0,y=0;u.sort(Og);const b=d===!0?Math.PI:1;for(let $=0,st=u.length;$<st;$++){const I=u[$],B=I.color,X=I.intensity,j=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)p+=B.r*X*b,m+=B.g*X*b,g+=B.b*X*b;else if(I.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(I.sh.coefficients[q],X);y++}else if(I.isDirectionalLight){const q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity*b),I.castShadow){const K=I.shadow,it=n.get(I);it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,r.directionalShadow[v]=it,r.directionalShadowMap[v]=Y,r.directionalShadowMatrix[v]=I.shadow.matrix,M++}r.directional[v]=q,v++}else if(I.isSpotLight){const q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(B).multiplyScalar(X*b),q.distance=j,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,r.spot[h]=q;const K=I.shadow;if(I.map&&(r.spotLightMap[A]=I.map,A++,K.updateMatrices(I),I.castShadow&&N++),r.spotLightMatrix[h]=K.matrix,I.castShadow){const it=n.get(I);it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,r.spotShadow[h]=it,r.spotShadowMap[h]=Y,T++}h++}else if(I.isRectAreaLight){const q=e.get(I);q.color.copy(B).multiplyScalar(X),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),r.rectArea[x]=q,x++}else if(I.isPointLight){const q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity*b),q.distance=I.distance,q.decay=I.decay,I.castShadow){const K=I.shadow,it=n.get(I);it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,it.shadowCameraNear=K.camera.near,it.shadowCameraFar=K.camera.far,r.pointShadow[f]=it,r.pointShadowMap[f]=Y,r.pointShadowMatrix[f]=I.shadow.matrix,L++}r.point[f]=q,f++}else if(I.isHemisphereLight){const q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(X*b),q.groundColor.copy(I.groundColor).multiplyScalar(X*b),r.hemi[_]=q,_++}}x>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=lt.LTC_FLOAT_1,r.rectAreaLTC2=lt.LTC_FLOAT_2):(r.rectAreaLTC1=lt.LTC_HALF_1,r.rectAreaLTC2=lt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=lt.LTC_FLOAT_1,r.rectAreaLTC2=lt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=lt.LTC_HALF_1,r.rectAreaLTC2=lt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=p,r.ambient[1]=m,r.ambient[2]=g;const z=r.hash;(z.directionalLength!==v||z.pointLength!==f||z.spotLength!==h||z.rectAreaLength!==x||z.hemiLength!==_||z.numDirectionalShadows!==M||z.numPointShadows!==L||z.numSpotShadows!==T||z.numSpotMaps!==A||z.numLightProbes!==y)&&(r.directional.length=v,r.spot.length=h,r.rectArea.length=x,r.point.length=f,r.hemi.length=_,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=T+A-N,r.spotLightMap.length=A,r.numSpotLightShadowsWithMaps=N,r.numLightProbes=y,z.directionalLength=v,z.pointLength=f,z.spotLength=h,z.rectAreaLength=x,z.hemiLength=_,z.numDirectionalShadows=M,z.numPointShadows=L,z.numSpotShadows=T,z.numSpotMaps=A,z.numLightProbes=y,r.version=Ng++)}function c(u,d){let p=0,m=0,g=0,v=0,f=0;const h=d.matrixWorldInverse;for(let x=0,_=u.length;x<_;x++){const M=u[x];if(M.isDirectionalLight){const L=r.directional[p];L.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(h),p++}else if(M.isSpotLight){const L=r.spot[g];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(h),L.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(h),g++}else if(M.isRectAreaLight){const L=r.rectArea[v];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(h),o.identity(),a.copy(M.matrixWorld),a.premultiply(h),o.extractRotation(a),L.halfWidth.set(M.width*.5,0,0),L.halfHeight.set(0,M.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const L=r.point[m];L.position.setFromMatrixPosition(M.matrixWorld),L.position.applyMatrix4(h),m++}else if(M.isHemisphereLight){const L=r.hemi[f];L.direction.setFromMatrixPosition(M.matrixWorld),L.direction.transformDirection(h),f++}}}return{setup:l,setupView:c,state:r}}function Nc(i,t){const e=new Bg(i,t),n=[],r=[];function s(){n.length=0,r.length=0}function a(d){n.push(d)}function o(d){r.push(d)}function l(d){e.setup(n,d)}function c(d){e.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zg(i,t){let e=new WeakMap;function n(s,a=0){const o=e.get(s);let l;return o===void 0?(l=new Nc(i,t),e.set(s,[l])):a>=o.length?(l=new Nc(i,t),o.push(l)):l=o[a],l}function r(){e=new WeakMap}return{get:n,dispose:r}}class kg extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hg extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vg=`uniform sampler2D shadow_pass;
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
}`;function Wg(i,t,e){let n=new ja;const r=new rt,s=new rt,a=new ue,o=new kg({depthPacking:Nd}),l=new Hg,c={},u=e.maxTextureSize,d={[ti]:Ze,[Ze]:ti,[be]:be},p=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Gg,fragmentShader:Vg}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const g=new Be;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new F(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gu;let h=this.type;this.render=function(T,A,N){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;const y=i.getRenderTarget(),b=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Zn),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const st=h!==Ln&&this.type===Ln,I=h===Ln&&this.type!==Ln;for(let B=0,X=T.length;B<X;B++){const j=T[B],Y=j.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const q=Y.getFrameExtents();if(r.multiply(q),s.copy(Y.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/q.x),r.x=s.x*q.x,Y.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/q.y),r.y=s.y*q.y,Y.mapSize.y=s.y)),Y.map===null||st===!0||I===!0){const it=this.type!==Ln?{minFilter:Ne,magFilter:Ne}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Si(r.x,r.y,it),Y.map.texture.name=j.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const K=Y.getViewportCount();for(let it=0;it<K;it++){const mt=Y.getViewport(it);a.set(s.x*mt.x,s.y*mt.y,s.x*mt.z,s.y*mt.w),$.viewport(a),Y.updateMatrices(j,it),n=Y.getFrustum(),M(A,N,Y.camera,j,this.type)}Y.isPointLightShadow!==!0&&this.type===Ln&&x(Y,N),Y.needsUpdate=!1}h=this.type,f.needsUpdate=!1,i.setRenderTarget(y,b,z)};function x(T,A){const N=t.update(v);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Si(r.x,r.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,N,p,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,N,m,v,null)}function _(T,A,N,y){let b=null;const z=N.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(z!==void 0)b=z;else if(b=N.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const $=b.uuid,st=A.uuid;let I=c[$];I===void 0&&(I={},c[$]=I);let B=I[st];B===void 0&&(B=b.clone(),I[st]=B,A.addEventListener("dispose",L)),b=B}if(b.visible=A.visible,b.wireframe=A.wireframe,y===Ln?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const $=i.properties.get(b);$.light=N}return b}function M(T,A,N,y,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Ln)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,T.matrixWorld);const st=t.update(T),I=T.material;if(Array.isArray(I)){const B=st.groups;for(let X=0,j=B.length;X<j;X++){const Y=B[X],q=I[Y.materialIndex];if(q&&q.visible){const K=_(T,q,y,b);T.onBeforeShadow(i,T,A,N,st,K,Y),i.renderBufferDirect(N,null,st,K,T,Y),T.onAfterShadow(i,T,A,N,st,K,Y)}}}else if(I.visible){const B=_(T,I,y,b);T.onBeforeShadow(i,T,A,N,st,B,null),i.renderBufferDirect(N,null,st,B,T,null),T.onAfterShadow(i,T,A,N,st,B,null)}}const $=T.children;for(let st=0,I=$.length;st<I;st++)M($[st],A,N,y,b)}function L(T){T.target.removeEventListener("dispose",L);for(const N in c){const y=c[N],b=T.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}function Xg(i,t,e){const n=e.isWebGL2;function r(){let D=!1;const at=new ue;let ct=null;const Lt=new ue(0,0,0,0);return{setMask:function(Ct){ct!==Ct&&!D&&(i.colorMask(Ct,Ct,Ct,Ct),ct=Ct)},setLocked:function(Ct){D=Ct},setClear:function(Ct,Kt,Jt,ge,xe){xe===!0&&(Ct*=ge,Kt*=ge,Jt*=ge),at.set(Ct,Kt,Jt,ge),Lt.equals(at)===!1&&(i.clearColor(Ct,Kt,Jt,ge),Lt.copy(at))},reset:function(){D=!1,ct=null,Lt.set(-1,0,0,0)}}}function s(){let D=!1,at=null,ct=null,Lt=null;return{setTest:function(Ct){Ct?Bt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(Ct){at!==Ct&&!D&&(i.depthMask(Ct),at=Ct)},setFunc:function(Ct){if(ct!==Ct){switch(Ct){case hd:i.depthFunc(i.NEVER);break;case dd:i.depthFunc(i.ALWAYS);break;case fd:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case pd:i.depthFunc(i.EQUAL);break;case md:i.depthFunc(i.GEQUAL);break;case gd:i.depthFunc(i.GREATER);break;case _d:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Ct}},setLocked:function(Ct){D=Ct},setClear:function(Ct){Lt!==Ct&&(i.clearDepth(Ct),Lt=Ct)},reset:function(){D=!1,at=null,ct=null,Lt=null}}}function a(){let D=!1,at=null,ct=null,Lt=null,Ct=null,Kt=null,Jt=null,ge=null,xe=null;return{setTest:function(ie){D||(ie?Bt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(ie){at!==ie&&!D&&(i.stencilMask(ie),at=ie)},setFunc:function(ie,Ee,_n){(ct!==ie||Lt!==Ee||Ct!==_n)&&(i.stencilFunc(ie,Ee,_n),ct=ie,Lt=Ee,Ct=_n)},setOp:function(ie,Ee,_n){(Kt!==ie||Jt!==Ee||ge!==_n)&&(i.stencilOp(ie,Ee,_n),Kt=ie,Jt=Ee,ge=_n)},setLocked:function(ie){D=ie},setClear:function(ie){xe!==ie&&(i.clearStencil(ie),xe=ie)},reset:function(){D=!1,at=null,ct=null,Lt=null,Ct=null,Kt=null,Jt=null,ge=null,xe=null}}}const o=new r,l=new s,c=new a,u=new WeakMap,d=new WeakMap;let p={},m={},g=new WeakMap,v=[],f=null,h=!1,x=null,_=null,M=null,L=null,T=null,A=null,N=null,y=new Yt(0,0,0),b=0,z=!1,$=null,st=null,I=null,B=null,X=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,q=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(K)[1]),Y=q>=1):K.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Y=q>=2);let it=null,mt={};const W=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),ft=new ue().fromArray(W),wt=new ue().fromArray(Z);function St(D,at,ct,Lt){const Ct=new Uint8Array(4),Kt=i.createTexture();i.bindTexture(D,Kt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<ct;Jt++)n&&(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)?i.texImage3D(at,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(at+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Kt}const Ot={};Ot[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ot[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Bt(i.DEPTH_TEST),l.setFunc(Qs),kt(!1),w(xl),Bt(i.CULL_FACE),Mt(Zn);function Bt(D){p[D]!==!0&&(i.enable(D),p[D]=!0)}function Pt(D){p[D]!==!1&&(i.disable(D),p[D]=!1)}function Zt(D,at){return m[D]!==at?(i.bindFramebuffer(D,at),m[D]=at,n&&(D===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=at),D===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=at)),!0):!1}function k(D,at){let ct=v,Lt=!1;if(D)if(ct=g.get(at),ct===void 0&&(ct=[],g.set(at,ct)),D.isWebGLMultipleRenderTargets){const Ct=D.texture;if(ct.length!==Ct.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Kt=0,Jt=Ct.length;Kt<Jt;Kt++)ct[Kt]=i.COLOR_ATTACHMENT0+Kt;ct.length=Ct.length,Lt=!0}}else ct[0]!==i.COLOR_ATTACHMENT0&&(ct[0]=i.COLOR_ATTACHMENT0,Lt=!0);else ct[0]!==i.BACK&&(ct[0]=i.BACK,Lt=!0);Lt&&(e.isWebGL2?i.drawBuffers(ct):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ct))}function Ue(D){return f!==D?(i.useProgram(D),f=D,!0):!1}const At={[mi]:i.FUNC_ADD,[Zh]:i.FUNC_SUBTRACT,[Kh]:i.FUNC_REVERSE_SUBTRACT};if(n)At[Sl]=i.MIN,At[El]=i.MAX;else{const D=t.get("EXT_blend_minmax");D!==null&&(At[Sl]=D.MIN_EXT,At[El]=D.MAX_EXT)}const It={[Jh]:i.ZERO,[Qh]:i.ONE,[td]:i.SRC_COLOR,[xa]:i.SRC_ALPHA,[od]:i.SRC_ALPHA_SATURATE,[rd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[ed]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[sd]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[ad]:i.CONSTANT_COLOR,[ld]:i.ONE_MINUS_CONSTANT_COLOR,[cd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(D,at,ct,Lt,Ct,Kt,Jt,ge,xe,ie){if(D===Zn){h===!0&&(Pt(i.BLEND),h=!1);return}if(h===!1&&(Bt(i.BLEND),h=!0),D!==jh){if(D!==x||ie!==z){if((_!==mi||T!==mi)&&(i.blendEquation(i.FUNC_ADD),_=mi,T=mi),ie)switch(D){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fr:i.blendFunc(i.ONE,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,L=null,A=null,N=null,y.set(0,0,0),b=0,x=D,z=ie}return}Ct=Ct||at,Kt=Kt||ct,Jt=Jt||Lt,(at!==_||Ct!==T)&&(i.blendEquationSeparate(At[at],At[Ct]),_=at,T=Ct),(ct!==M||Lt!==L||Kt!==A||Jt!==N)&&(i.blendFuncSeparate(It[ct],It[Lt],It[Kt],It[Jt]),M=ct,L=Lt,A=Kt,N=Jt),(ge.equals(y)===!1||xe!==b)&&(i.blendColor(ge.r,ge.g,ge.b,xe),y.copy(ge),b=xe),x=D,z=!1}function le(D,at){D.side===be?Pt(i.CULL_FACE):Bt(i.CULL_FACE);let ct=D.side===Ze;at&&(ct=!ct),kt(ct),D.blending===ur&&D.transparent===!1?Mt(Zn):Mt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);const Lt=D.stencilWrite;c.setTest(Lt),Lt&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),O(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Bt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(D){$!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),$=D)}function w(D){D!==$h?(Bt(i.CULL_FACE),D!==st&&(D===xl?i.cullFace(i.BACK):D===qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),st=D}function S(D){D!==I&&(Y&&i.lineWidth(D),I=D)}function O(D,at,ct){D?(Bt(i.POLYGON_OFFSET_FILL),(B!==at||X!==ct)&&(i.polygonOffset(at,ct),B=at,X=ct)):Pt(i.POLYGON_OFFSET_FILL)}function et(D){D?Bt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function Q(D){D===void 0&&(D=i.TEXTURE0+j-1),it!==D&&(i.activeTexture(D),it=D)}function nt(D,at,ct){ct===void 0&&(it===null?ct=i.TEXTURE0+j-1:ct=it);let Lt=mt[ct];Lt===void 0&&(Lt={type:void 0,texture:void 0},mt[ct]=Lt),(Lt.type!==D||Lt.texture!==at)&&(it!==ct&&(i.activeTexture(ct),it=ct),i.bindTexture(D,at||Ot[D]),Lt.type=D,Lt.texture=at)}function yt(){const D=mt[it];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ht(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Wt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ft(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function R(D){ft.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ft.copy(D))}function ot(D){wt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),wt.copy(D))}function Et(D,at){let ct=d.get(at);ct===void 0&&(ct=new WeakMap,d.set(at,ct));let Lt=ct.get(D);Lt===void 0&&(Lt=i.getUniformBlockIndex(at,D.name),ct.set(D,Lt))}function vt(D,at){const Lt=d.get(at).get(D);u.get(at)!==Lt&&(i.uniformBlockBinding(at,Lt,D.__bindingPointIndex),u.set(at,Lt))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},it=null,mt={},m={},g=new WeakMap,v=[],f=null,h=!1,x=null,_=null,M=null,L=null,T=null,A=null,N=null,y=new Yt(0,0,0),b=0,z=!1,$=null,st=null,I=null,B=null,X=null,ft.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Bt,disable:Pt,bindFramebuffer:Zt,drawBuffers:k,useProgram:Ue,setBlending:Mt,setMaterial:le,setFlipSided:kt,setCullFace:w,setLineWidth:S,setPolygonOffset:O,setScissorTest:et,activeTexture:Q,bindTexture:nt,unbindTexture:yt,compressedTexImage2D:ht,compressedTexImage3D:xt,texImage2D:Tt,texImage3D:gt,updateUBOMapping:Et,uniformBlockBinding:vt,texStorage2D:Wt,texStorage3D:Ft,texSubImage2D:Rt,texSubImage3D:Ht,compressedTexSubImage2D:J,compressedTexSubImage3D:re,scissor:R,viewport:ot,reset:tt}}function $g(i,t,e,n,r,s,a){const o=r.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap;let d;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,S){return m?new OffscreenCanvas(w,S):ro("canvas")}function v(w,S,O,et){let Q=1;if((w.width>et||w.height>et)&&(Q=et/Math.max(w.width,w.height)),Q<1||S===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){const nt=S?Aa:Math.floor,yt=nt(Q*w.width),ht=nt(Q*w.height);d===void 0&&(d=g(yt,ht));const xt=O?g(yt,ht):d;return xt.width=yt,xt.height=ht,xt.getContext("2d").drawImage(w,0,0,yt,ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+yt+"x"+ht+")."),xt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function f(w){return Jl(w.width)&&Jl(w.height)}function h(w){return o?!1:w.wrapS!==pn||w.wrapT!==pn||w.minFilter!==Ne&&w.minFilter!==on}function x(w,S){return w.generateMipmaps&&S&&w.minFilter!==Ne&&w.minFilter!==on}function _(w){i.generateMipmap(w)}function M(w,S,O,et,Q=!1){if(o===!1)return S;if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let nt=S;if(S===i.RED&&(O===i.FLOAT&&(nt=i.R32F),O===i.HALF_FLOAT&&(nt=i.R16F),O===i.UNSIGNED_BYTE&&(nt=i.R8)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(nt=i.R8UI),O===i.UNSIGNED_SHORT&&(nt=i.R16UI),O===i.UNSIGNED_INT&&(nt=i.R32UI),O===i.BYTE&&(nt=i.R8I),O===i.SHORT&&(nt=i.R16I),O===i.INT&&(nt=i.R32I)),S===i.RG&&(O===i.FLOAT&&(nt=i.RG32F),O===i.HALF_FLOAT&&(nt=i.RG16F),O===i.UNSIGNED_BYTE&&(nt=i.RG8)),S===i.RGBA){const yt=Q?to:se.getTransfer(et);O===i.FLOAT&&(nt=i.RGBA32F),O===i.HALF_FLOAT&&(nt=i.RGBA16F),O===i.UNSIGNED_BYTE&&(nt=yt===ce?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function L(w,S,O){return x(w,O)===!0||w.isFramebufferTexture&&w.minFilter!==Ne&&w.minFilter!==on?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function T(w){return w===Ne||w===wl||w===To?i.NEAREST:i.LINEAR}function A(w){const S=w.target;S.removeEventListener("dispose",A),y(S),S.isVideoTexture&&u.delete(S)}function N(w){const S=w.target;S.removeEventListener("dispose",N),z(S)}function y(w){const S=n.get(w);if(S.__webglInit===void 0)return;const O=w.source,et=p.get(O);if(et){const Q=et[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(w),Object.keys(et).length===0&&p.delete(O)}n.remove(w)}function b(w){const S=n.get(w);i.deleteTexture(S.__webglTexture);const O=w.source,et=p.get(O);delete et[S.__cacheKey],a.memory.textures--}function z(w){const S=w.texture,O=n.get(w),et=n.get(S);if(et.__webglTexture!==void 0&&(i.deleteTexture(et.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(O.__webglFramebuffer[Q]))for(let nt=0;nt<O.__webglFramebuffer[Q].length;nt++)i.deleteFramebuffer(O.__webglFramebuffer[Q][nt]);else i.deleteFramebuffer(O.__webglFramebuffer[Q]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[Q])}else{if(Array.isArray(O.__webglFramebuffer))for(let Q=0;Q<O.__webglFramebuffer.length;Q++)i.deleteFramebuffer(O.__webglFramebuffer[Q]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let Q=0;Q<O.__webglColorRenderbuffer.length;Q++)O.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[Q]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let Q=0,nt=S.length;Q<nt;Q++){const yt=n.get(S[Q]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(S[Q])}n.remove(S),n.remove(w)}let $=0;function st(){$=0}function I(){const w=$;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),$+=1,w}function B(w){const S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function X(w,S){const O=n.get(w);if(w.isVideoTexture&&le(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){const et=w.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ft(O,w,S);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function j(w,S){const O=n.get(w);if(w.version>0&&O.__version!==w.version){ft(O,w,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function Y(w,S){const O=n.get(w);if(w.version>0&&O.__version!==w.version){ft(O,w,S);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function q(w,S){const O=n.get(w);if(w.version>0&&O.__version!==w.version){wt(O,w,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}const K={[Yr]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},it={[Ne]:i.NEAREST,[wl]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Td]:i.LINEAR_MIPMAP_NEAREST,[jr]:i.LINEAR_MIPMAP_LINEAR},mt={[Bd]:i.NEVER,[Wd]:i.ALWAYS,[zd]:i.LESS,[Au]:i.LEQUAL,[kd]:i.EQUAL,[Vd]:i.GEQUAL,[Hd]:i.GREATER,[Gd]:i.NOTEQUAL};function W(w,S,O){if(O?(i.texParameteri(w,i.TEXTURE_WRAP_S,K[S.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,K[S.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,K[S.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,it[S.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,it[S.minFilter])):(i.texParameteri(w,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(w,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(S.wrapS!==pn||S.wrapT!==pn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(w,i.TEXTURE_MAG_FILTER,T(S.magFilter)),i.texParameteri(w,i.TEXTURE_MIN_FILTER,T(S.minFilter)),S.minFilter!==Ne&&S.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,mt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const et=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===Ne||S.minFilter!==To&&S.minFilter!==jr||S.type===jn&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===Zr&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(i.texParameterf(w,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function Z(w,S){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",A));const et=S.source;let Q=p.get(et);Q===void 0&&(Q={},p.set(et,Q));const nt=B(S);if(nt!==w.__cacheKey){Q[nt]===void 0&&(Q[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[nt].usedTimes++;const yt=Q[w.__cacheKey];yt!==void 0&&(Q[w.__cacheKey].usedTimes--,yt.usedTimes===0&&b(S)),w.__cacheKey=nt,w.__webglTexture=Q[nt].texture}return O}function ft(w,S,O){let et=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=i.TEXTURE_3D);const Q=Z(w,S),nt=S.source;e.bindTexture(et,w.__webglTexture,i.TEXTURE0+O);const yt=n.get(nt);if(nt.version!==yt.__version||Q===!0){e.activeTexture(i.TEXTURE0+O);const ht=se.getPrimaries(se.workingColorSpace),xt=S.colorSpace===ln?null:se.getPrimaries(S.colorSpace),Rt=S.colorSpace===ln||ht===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Ht=h(S)&&f(S.image)===!1;let J=v(S.image,Ht,!1,r.maxTextureSize);J=kt(S,J);const re=f(J)||o,Wt=s.convert(S.format,S.colorSpace);let Ft=s.convert(S.type),Tt=M(S.internalFormat,Wt,Ft,S.colorSpace,S.isVideoTexture);W(et,S,re);let gt;const R=S.mipmaps,ot=o&&S.isVideoTexture!==!0&&Tt!==bu,Et=yt.__version===void 0||Q===!0,vt=L(S,J,re);if(S.isDepthTexture)Tt=i.DEPTH_COMPONENT,o?S.type===jn?Tt=i.DEPTH_COMPONENT32F:S.type===Yn?Tt=i.DEPTH_COMPONENT24:S.type===vi?Tt=i.DEPTH24_STENCIL8:Tt=i.DEPTH_COMPONENT16:S.type===jn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===xi&&Tt===i.DEPTH_COMPONENT&&S.type!==Va&&S.type!==Yn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Yn,Ft=s.convert(S.type)),S.format===gr&&Tt===i.DEPTH_COMPONENT&&(Tt=i.DEPTH_STENCIL,S.type!==vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=vi,Ft=s.convert(S.type))),Et&&(ot?e.texStorage2D(i.TEXTURE_2D,1,Tt,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,Tt,J.width,J.height,0,Wt,Ft,null));else if(S.isDataTexture)if(R.length>0&&re){ot&&Et&&e.texStorage2D(i.TEXTURE_2D,vt,Tt,R[0].width,R[0].height);for(let tt=0,D=R.length;tt<D;tt++)gt=R[tt],ot?e.texSubImage2D(i.TEXTURE_2D,tt,0,0,gt.width,gt.height,Wt,Ft,gt.data):e.texImage2D(i.TEXTURE_2D,tt,Tt,gt.width,gt.height,0,Wt,Ft,gt.data);S.generateMipmaps=!1}else ot?(Et&&e.texStorage2D(i.TEXTURE_2D,vt,Tt,J.width,J.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,J.width,J.height,Wt,Ft,J.data)):e.texImage2D(i.TEXTURE_2D,0,Tt,J.width,J.height,0,Wt,Ft,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ot&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Tt,R[0].width,R[0].height,J.depth);for(let tt=0,D=R.length;tt<D;tt++)gt=R[tt],S.format!==mn?Wt!==null?ot?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,gt.width,gt.height,J.depth,Wt,gt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Tt,gt.width,gt.height,J.depth,0,gt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,gt.width,gt.height,J.depth,Wt,Ft,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Tt,gt.width,gt.height,J.depth,0,Wt,Ft,gt.data)}else{ot&&Et&&e.texStorage2D(i.TEXTURE_2D,vt,Tt,R[0].width,R[0].height);for(let tt=0,D=R.length;tt<D;tt++)gt=R[tt],S.format!==mn?Wt!==null?ot?e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,gt.width,gt.height,Wt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Tt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?e.texSubImage2D(i.TEXTURE_2D,tt,0,0,gt.width,gt.height,Wt,Ft,gt.data):e.texImage2D(i.TEXTURE_2D,tt,Tt,gt.width,gt.height,0,Wt,Ft,gt.data)}else if(S.isDataArrayTexture)ot?(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Tt,J.width,J.height,J.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,Wt,Ft,J.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,J.width,J.height,J.depth,0,Wt,Ft,J.data);else if(S.isData3DTexture)ot?(Et&&e.texStorage3D(i.TEXTURE_3D,vt,Tt,J.width,J.height,J.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,Wt,Ft,J.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,J.width,J.height,J.depth,0,Wt,Ft,J.data);else if(S.isFramebufferTexture){if(Et)if(ot)e.texStorage2D(i.TEXTURE_2D,vt,Tt,J.width,J.height);else{let tt=J.width,D=J.height;for(let at=0;at<vt;at++)e.texImage2D(i.TEXTURE_2D,at,Tt,tt,D,0,Wt,Ft,null),tt>>=1,D>>=1}}else if(R.length>0&&re){ot&&Et&&e.texStorage2D(i.TEXTURE_2D,vt,Tt,R[0].width,R[0].height);for(let tt=0,D=R.length;tt<D;tt++)gt=R[tt],ot?e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Wt,Ft,gt):e.texImage2D(i.TEXTURE_2D,tt,Tt,Wt,Ft,gt);S.generateMipmaps=!1}else ot?(Et&&e.texStorage2D(i.TEXTURE_2D,vt,Tt,J.width,J.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Wt,Ft,J)):e.texImage2D(i.TEXTURE_2D,0,Tt,Wt,Ft,J);x(S,re)&&_(et),yt.__version=nt.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function wt(w,S,O){if(S.image.length!==6)return;const et=Z(w,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+O);const nt=n.get(Q);if(Q.version!==nt.__version||et===!0){e.activeTexture(i.TEXTURE0+O);const yt=se.getPrimaries(se.workingColorSpace),ht=S.colorSpace===ln?null:se.getPrimaries(S.colorSpace),xt=S.colorSpace===ln||yt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Rt=S.isCompressedTexture||S.image[0].isCompressedTexture,Ht=S.image[0]&&S.image[0].isDataTexture,J=[];for(let tt=0;tt<6;tt++)!Rt&&!Ht?J[tt]=v(S.image[tt],!1,!0,r.maxCubemapSize):J[tt]=Ht?S.image[tt].image:S.image[tt],J[tt]=kt(S,J[tt]);const re=J[0],Wt=f(re)||o,Ft=s.convert(S.format,S.colorSpace),Tt=s.convert(S.type),gt=M(S.internalFormat,Ft,Tt,S.colorSpace),R=o&&S.isVideoTexture!==!0,ot=nt.__version===void 0||et===!0;let Et=L(S,re,Wt);W(i.TEXTURE_CUBE_MAP,S,Wt);let vt;if(Rt){R&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,gt,re.width,re.height);for(let tt=0;tt<6;tt++){vt=J[tt].mipmaps;for(let D=0;D<vt.length;D++){const at=vt[D];S.format!==mn?Ft!==null?R?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D,0,0,at.width,at.height,Ft,at.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D,gt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D,0,0,at.width,at.height,Ft,Tt,at.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D,gt,at.width,at.height,0,Ft,Tt,at.data)}}}else{vt=S.mipmaps,R&&ot&&(vt.length>0&&Et++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,gt,J[0].width,J[0].height));for(let tt=0;tt<6;tt++)if(Ht){R?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,J[tt].width,J[tt].height,Ft,Tt,J[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,gt,J[tt].width,J[tt].height,0,Ft,Tt,J[tt].data);for(let D=0;D<vt.length;D++){const ct=vt[D].image[tt].image;R?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D+1,0,0,ct.width,ct.height,Ft,Tt,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D+1,gt,ct.width,ct.height,0,Ft,Tt,ct.data)}}else{R?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ft,Tt,J[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,gt,Ft,Tt,J[tt]);for(let D=0;D<vt.length;D++){const at=vt[D];R?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D+1,0,0,Ft,Tt,at.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,D+1,gt,Ft,Tt,at.image[tt])}}}x(S,Wt)&&_(i.TEXTURE_CUBE_MAP),nt.__version=Q.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function St(w,S,O,et,Q,nt){const yt=s.convert(O.format,O.colorSpace),ht=s.convert(O.type),xt=M(O.internalFormat,yt,ht,O.colorSpace);if(!n.get(S).__hasExternalTextures){const Ht=Math.max(1,S.width>>nt),J=Math.max(1,S.height>>nt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,nt,xt,Ht,J,S.depth,0,yt,ht,null):e.texImage2D(Q,nt,xt,Ht,J,0,yt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Mt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,n.get(O).__webglTexture,0,It(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,n.get(O).__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(w,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,w),S.depthBuffer&&!S.stencilBuffer){let et=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(O||Mt(S)){const Q=S.depthTexture;Q&&Q.isDepthTexture&&(Q.type===jn?et=i.DEPTH_COMPONENT32F:Q.type===Yn&&(et=i.DEPTH_COMPONENT24));const nt=It(S);Mt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,et,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,et,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,et,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,w)}else if(S.depthBuffer&&S.stencilBuffer){const et=It(S);O&&Mt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,i.DEPTH24_STENCIL8,S.width,S.height):Mt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,w)}else{const et=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let Q=0;Q<et.length;Q++){const nt=et[Q],yt=s.convert(nt.format,nt.colorSpace),ht=s.convert(nt.type),xt=M(nt.internalFormat,yt,ht,nt.colorSpace),Rt=It(S);O&&Mt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,xt,S.width,S.height):Mt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,xt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);const et=n.get(S.depthTexture).__webglTexture,Q=It(S);if(S.depthTexture.format===xi)Mt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(S.depthTexture.format===gr)Mt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Pt(w){const S=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Bt(S.__webglFramebuffer,w)}else if(O){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]=i.createRenderbuffer(),Ot(S.__webglDepthbuffer[et],w,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),Ot(S.__webglDepthbuffer,w,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(w,S,O){const et=n.get(w);S!==void 0&&St(et.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Pt(w)}function k(w){const S=w.texture,O=n.get(w),et=n.get(S);w.addEventListener("dispose",N),w.isWebGLMultipleRenderTargets!==!0&&(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=S.version,a.memory.textures++);const Q=w.isWebGLCubeRenderTarget===!0,nt=w.isWebGLMultipleRenderTargets===!0,yt=f(w)||o;if(Q){O.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(o&&S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[ht]=[];for(let xt=0;xt<S.mipmaps.length;xt++)O.__webglFramebuffer[ht][xt]=i.createFramebuffer()}else O.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)O.__webglFramebuffer[ht]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(nt)if(r.drawBuffers){const ht=w.texture;for(let xt=0,Rt=ht.length;xt<Rt;xt++){const Ht=n.get(ht[xt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&Mt(w)===!1){const ht=nt?S:[S];O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let xt=0;xt<ht.length;xt++){const Rt=ht[xt];O.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[xt]);const Ht=s.convert(Rt.format,Rt.colorSpace),J=s.convert(Rt.type),re=M(Rt.internalFormat,Ht,J,Rt.colorSpace,w.isXRRenderTarget===!0),Wt=It(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,re,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,O.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(O.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),W(i.TEXTURE_CUBE_MAP,S,yt);for(let ht=0;ht<6;ht++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)St(O.__webglFramebuffer[ht][xt],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt);else St(O.__webglFramebuffer[ht],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);x(S,yt)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){const ht=w.texture;for(let xt=0,Rt=ht.length;xt<Rt;xt++){const Ht=ht[xt],J=n.get(Ht);e.bindTexture(i.TEXTURE_2D,J.__webglTexture),W(i.TEXTURE_2D,Ht,yt),St(O.__webglFramebuffer,w,Ht,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),x(Ht,yt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?ht=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ht,et.__webglTexture),W(ht,S,yt),o&&S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)St(O.__webglFramebuffer[xt],w,S,i.COLOR_ATTACHMENT0,ht,xt);else St(O.__webglFramebuffer,w,S,i.COLOR_ATTACHMENT0,ht,0);x(S,yt)&&_(ht),e.unbindTexture()}w.depthBuffer&&Pt(w)}function Ue(w){const S=f(w)||o,O=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let et=0,Q=O.length;et<Q;et++){const nt=O[et];if(x(nt,S)){const yt=w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ht=n.get(nt).__webglTexture;e.bindTexture(yt,ht),_(yt),e.unbindTexture()}}}function At(w){if(o&&w.samples>0&&Mt(w)===!1){const S=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],O=w.width,et=w.height;let Q=i.COLOR_BUFFER_BIT;const nt=[],yt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(w),xt=w.isWebGLMultipleRenderTargets===!0;if(xt)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){nt.push(i.COLOR_ATTACHMENT0+Rt),w.depthBuffer&&nt.push(yt);const Ht=ht.__ignoreDepthValues!==void 0?ht.__ignoreDepthValues:!1;if(Ht===!1&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),xt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[Rt]),Ht===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[yt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[yt])),xt){const J=n.get(S[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,O,et,0,0,O,et,Q,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[Rt]);const Ht=n.get(S[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}}function It(w){return Math.min(r.maxSamples,w.samples)}function Mt(w){const S=n.get(w);return o&&w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function le(w){const S=a.render.frame;u.get(w)!==S&&(u.set(w,S),w.update())}function kt(w,S){const O=w.colorSpace,et=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===ba||O!==Bn&&O!==ln&&(se.getTransfer(O)===ce?o===!1?t.has("EXT_sRGB")===!0&&et===mn?(w.format=ba,w.minFilter=on,w.generateMipmaps=!1):S=Ru.sRGBToLinear(S):(et!==mn||Q!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}this.allocateTextureUnit=I,this.resetTextureUnits=st,this.setTexture2D=X,this.setTexture2DArray=j,this.setTexture3D=Y,this.setTextureCube=q,this.rebindTextures=Zt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Mt}function qg(i,t,e){const n=e.isWebGL2;function r(s,a=ln){let o;const l=se.getTransfer(a);if(s===Jn)return i.UNSIGNED_BYTE;if(s===Mu)return i.UNSIGNED_SHORT_4_4_4_4;if(s===yu)return i.UNSIGNED_SHORT_5_5_5_1;if(s===Ad)return i.BYTE;if(s===Cd)return i.SHORT;if(s===Va)return i.UNSIGNED_SHORT;if(s===xu)return i.INT;if(s===Yn)return i.UNSIGNED_INT;if(s===jn)return i.FLOAT;if(s===Zr)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===Rd)return i.ALPHA;if(s===mn)return i.RGBA;if(s===Pd)return i.LUMINANCE;if(s===Ld)return i.LUMINANCE_ALPHA;if(s===xi)return i.DEPTH_COMPONENT;if(s===gr)return i.DEPTH_STENCIL;if(s===ba)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===Dd)return i.RED;if(s===Su)return i.RED_INTEGER;if(s===Id)return i.RG;if(s===Eu)return i.RG_INTEGER;if(s===wu)return i.RGBA_INTEGER;if(s===Ao||s===Co||s===Ro||s===Po)if(l===ce)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===Ao)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Co)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ro)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===Ao)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Co)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ro)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Po)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===bl||s===Tl||s===Al||s===Cl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===bl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Tl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Al)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Cl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===bu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Rl||s===Pl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(s===Rl)return l===ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===Pl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Ll||s===Dl||s===Il||s===Fl||s===Ul||s===Nl||s===Ol||s===Bl||s===zl||s===kl||s===Hl||s===Gl||s===Vl||s===Wl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(s===Ll)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Dl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Il)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Fl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Ul)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Nl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ol)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Bl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===zl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===kl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Hl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Gl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Vl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Wl)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Lo||s===Xl||s===$l)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(s===Lo)return l===ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Xl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===$l)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Fd||s===ql||s===Yl||s===jl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(s===Lo)return o.COMPRESSED_RED_RGTC1_EXT;if(s===ql)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Yl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===jl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===vi?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}class Yg extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class he extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jg={type:"move"};class ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const f=e.getJointPose(v,n),h=this._getHandJoint(c,v);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Zg extends Ai{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,p=null,m=null,g=null;const v=e.getContextAttributes();let f=null,h=null;const x=[],_=[],M=new rt;let L=null;const T=new en;T.layers.enable(1),T.viewport=new ue;const A=new en;A.layers.enable(2),A.viewport=new ue;const N=[T,A],y=new Yg;y.layers.enable(1),y.layers.enable(2);let b=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=x[W];return Z===void 0&&(Z=new ea,x[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=x[W];return Z===void 0&&(Z=new ea,x[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=x[W];return Z===void 0&&(Z=new ea,x[W]=Z),Z.getHandSpace()};function $(W){const Z=_.indexOf(W.inputSource);if(Z===-1)return;const ft=x[Z];ft!==void 0&&(ft.update(W.inputSource,W.frame,c||a),ft.dispatchEvent({type:W.type,data:W.inputSource}))}function st(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",st),r.removeEventListener("inputsourceschange",I);for(let W=0;W<x.length;W++){const Z=_[W];Z!==null&&(_[W]=null,x[W].disconnect(Z))}b=null,z=null,t.setRenderTarget(f),m=null,p=null,d=null,r=null,h=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(f=t.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",st),r.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(M),r.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const Z={antialias:r.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,Z),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),h=new Si(m.framebufferWidth,m.framebufferHeight,{format:mn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let Z=null,ft=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=v.stencil?gr:xi,ft=v.stencil?vi:Yn);const St={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:s};d=new XRWebGLBinding(r,e),p=d.createProjectionLayer(St),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),h=new Si(p.textureWidth,p.textureHeight,{format:mn,type:Jn,depthTexture:new ku(p.textureWidth,p.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});const Ot=t.properties.get(h);Ot.__ignoreDepthValues=p.ignoreDepthValues}h.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),mt.setContext(r),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function I(W){for(let Z=0;Z<W.removed.length;Z++){const ft=W.removed[Z],wt=_.indexOf(ft);wt>=0&&(_[wt]=null,x[wt].disconnect(ft))}for(let Z=0;Z<W.added.length;Z++){const ft=W.added[Z];let wt=_.indexOf(ft);if(wt===-1){for(let Ot=0;Ot<x.length;Ot++)if(Ot>=_.length){_.push(ft),wt=Ot;break}else if(_[Ot]===null){_[Ot]=ft,wt=Ot;break}if(wt===-1)break}const St=x[wt];St&&St.connect(ft)}}const B=new P,X=new P;function j(W,Z,ft){B.setFromMatrixPosition(Z.matrixWorld),X.setFromMatrixPosition(ft.matrixWorld);const wt=B.distanceTo(X),St=Z.projectionMatrix.elements,Ot=ft.projectionMatrix.elements,Bt=St[14]/(St[10]-1),Pt=St[14]/(St[10]+1),Zt=(St[9]+1)/St[5],k=(St[9]-1)/St[5],Ue=(St[8]-1)/St[0],At=(Ot[8]+1)/Ot[0],It=Bt*Ue,Mt=Bt*At,le=wt/(-Ue+At),kt=le*-Ue;Z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(kt),W.translateZ(le),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();const w=Bt+le,S=Pt+le,O=It-kt,et=Mt+(wt-kt),Q=Zt*Pt/S*w,nt=k*Pt/S*w;W.projectionMatrix.makePerspective(O,et,Q,nt,w,S),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function Y(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;y.near=A.near=T.near=W.near,y.far=A.far=T.far=W.far,(b!==y.near||z!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,z=y.far);const Z=W.parent,ft=y.cameras;Y(y,Z);for(let wt=0;wt<ft.length;wt++)Y(ft[wt],Z);ft.length===2?j(y,T,A):y.projectionMatrix.copy(T.projectionMatrix),q(W,y,Z)};function q(W,Z,ft){ft===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(ft.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ta*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)};let K=null;function it(W,Z){if(u=Z.getViewerPose(c||a),g=Z,u!==null){const ft=u.views;m!==null&&(t.setRenderTargetFramebuffer(h,m.framebuffer),t.setRenderTarget(h));let wt=!1;ft.length!==y.cameras.length&&(y.cameras.length=0,wt=!0);for(let St=0;St<ft.length;St++){const Ot=ft[St];let Bt=null;if(m!==null)Bt=m.getViewport(Ot);else{const Zt=d.getViewSubImage(p,Ot);Bt=Zt.viewport,St===0&&(t.setRenderTargetTextures(h,Zt.colorTexture,p.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(h))}let Pt=N[St];Pt===void 0&&(Pt=new en,Pt.layers.enable(St),Pt.viewport=new ue,N[St]=Pt),Pt.matrix.fromArray(Ot.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Ot.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),St===0&&(y.matrix.copy(Pt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),wt===!0&&y.cameras.push(Pt)}}for(let ft=0;ft<x.length;ft++){const wt=_[ft],St=x[ft];wt!==null&&St!==void 0&&St.update(wt,Z,c||a)}K&&K(W,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const mt=new Bu;mt.setAnimationLoop(it),this.setAnimationLoop=function(W){K=W},this.dispose=function(){}}}function Kg(i,t){function e(f,h){f.matrixAutoUpdate===!0&&f.updateMatrix(),h.value.copy(f.matrix)}function n(f,h){h.color.getRGB(f.fogColor.value,Uu(i)),h.isFog?(f.fogNear.value=h.near,f.fogFar.value=h.far):h.isFogExp2&&(f.fogDensity.value=h.density)}function r(f,h,x,_,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(f,h):h.isMeshToonMaterial?(s(f,h),d(f,h)):h.isMeshPhongMaterial?(s(f,h),u(f,h)):h.isMeshStandardMaterial?(s(f,h),p(f,h),h.isMeshPhysicalMaterial&&m(f,h,M)):h.isMeshMatcapMaterial?(s(f,h),g(f,h)):h.isMeshDepthMaterial?s(f,h):h.isMeshDistanceMaterial?(s(f,h),v(f,h)):h.isMeshNormalMaterial?s(f,h):h.isLineBasicMaterial?(a(f,h),h.isLineDashedMaterial&&o(f,h)):h.isPointsMaterial?l(f,h,x,_):h.isSpriteMaterial?c(f,h):h.isShadowMaterial?(f.color.value.copy(h.color),f.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(f,h){f.opacity.value=h.opacity,h.color&&f.diffuse.value.copy(h.color),h.emissive&&f.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.bumpMap&&(f.bumpMap.value=h.bumpMap,e(h.bumpMap,f.bumpMapTransform),f.bumpScale.value=h.bumpScale,h.side===Ze&&(f.bumpScale.value*=-1)),h.normalMap&&(f.normalMap.value=h.normalMap,e(h.normalMap,f.normalMapTransform),f.normalScale.value.copy(h.normalScale),h.side===Ze&&f.normalScale.value.negate()),h.displacementMap&&(f.displacementMap.value=h.displacementMap,e(h.displacementMap,f.displacementMapTransform),f.displacementScale.value=h.displacementScale,f.displacementBias.value=h.displacementBias),h.emissiveMap&&(f.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,f.emissiveMapTransform)),h.specularMap&&(f.specularMap.value=h.specularMap,e(h.specularMap,f.specularMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest);const x=t.get(h).envMap;if(x&&(f.envMap.value=x,f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=h.reflectivity,f.ior.value=h.ior,f.refractionRatio.value=h.refractionRatio),h.lightMap){f.lightMap.value=h.lightMap;const _=i._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=h.lightMapIntensity*_,e(h.lightMap,f.lightMapTransform)}h.aoMap&&(f.aoMap.value=h.aoMap,f.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,f.aoMapTransform))}function a(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform))}function o(f,h){f.dashSize.value=h.dashSize,f.totalSize.value=h.dashSize+h.gapSize,f.scale.value=h.scale}function l(f,h,x,_){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.size.value=h.size*x,f.scale.value=_*.5,h.map&&(f.map.value=h.map,e(h.map,f.uvTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function c(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.rotation.value=h.rotation,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function u(f,h){f.specular.value.copy(h.specular),f.shininess.value=Math.max(h.shininess,1e-4)}function d(f,h){h.gradientMap&&(f.gradientMap.value=h.gradientMap)}function p(f,h){f.metalness.value=h.metalness,h.metalnessMap&&(f.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,f.metalnessMapTransform)),f.roughness.value=h.roughness,h.roughnessMap&&(f.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,f.roughnessMapTransform)),t.get(h).envMap&&(f.envMapIntensity.value=h.envMapIntensity)}function m(f,h,x){f.ior.value=h.ior,h.sheen>0&&(f.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),f.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(f.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,f.sheenColorMapTransform)),h.sheenRoughnessMap&&(f.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,f.sheenRoughnessMapTransform))),h.clearcoat>0&&(f.clearcoat.value=h.clearcoat,f.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(f.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,f.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(f.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ze&&f.clearcoatNormalScale.value.negate())),h.iridescence>0&&(f.iridescence.value=h.iridescence,f.iridescenceIOR.value=h.iridescenceIOR,f.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(f.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,f.iridescenceMapTransform)),h.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),h.transmission>0&&(f.transmission.value=h.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(f.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,f.transmissionMapTransform)),f.thickness.value=h.thickness,h.thicknessMap&&(f.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=h.attenuationDistance,f.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(f.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(f.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=h.specularIntensity,f.specularColor.value.copy(h.specularColor),h.specularColorMap&&(f.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,f.specularColorMapTransform)),h.specularIntensityMap&&(f.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,h){h.matcap&&(f.matcap.value=h.matcap)}function v(f,h){const x=t.get(h).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Jg(i,t,e,n){let r={},s={},a=[];const o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,_){const M=_.program;n.uniformBlockBinding(x,M)}function c(x,_){let M=r[x.id];M===void 0&&(g(x),M=u(x),r[x.id]=M,x.addEventListener("dispose",f));const L=_.program;n.updateUBOMapping(x,L);const T=t.render.frame;s[x.id]!==T&&(p(x),s[x.id]=T)}function u(x){const _=d();x.__bindingPointIndex=_;const M=i.createBuffer(),L=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,L,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){const _=r[x.id],M=x.uniforms,L=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,A=M.length;T<A;T++){const N=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,b=N.length;y<b;y++){const z=N[y];if(m(z,T,y,L)===!0){const $=z.__offset,st=Array.isArray(z.value)?z.value:[z.value];let I=0;for(let B=0;B<st.length;B++){const X=st[B],j=v(X);typeof X=="number"||typeof X=="boolean"?(z.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,$+I,z.__data)):X.isMatrix3?(z.__data[0]=X.elements[0],z.__data[1]=X.elements[1],z.__data[2]=X.elements[2],z.__data[3]=0,z.__data[4]=X.elements[3],z.__data[5]=X.elements[4],z.__data[6]=X.elements[5],z.__data[7]=0,z.__data[8]=X.elements[6],z.__data[9]=X.elements[7],z.__data[10]=X.elements[8],z.__data[11]=0):(X.toArray(z.__data,I),I+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(x,_,M,L){const T=x.value,A=_+"_"+M;if(L[A]===void 0)return typeof T=="number"||typeof T=="boolean"?L[A]=T:L[A]=T.clone(),!0;{const N=L[A];if(typeof T=="number"||typeof T=="boolean"){if(N!==T)return L[A]=T,!0}else if(N.equals(T)===!1)return N.copy(T),!0}return!1}function g(x){const _=x.uniforms;let M=0;const L=16;for(let A=0,N=_.length;A<N;A++){const y=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,z=y.length;b<z;b++){const $=y[b],st=Array.isArray($.value)?$.value:[$.value];for(let I=0,B=st.length;I<B;I++){const X=st[I],j=v(X),Y=M%L;Y!==0&&L-Y<j.boundary&&(M+=L-Y),$.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=M,M+=j.storage}}}const T=M%L;return T>0&&(M+=L-T),x.__size=M,x.__cache={},this}function v(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function f(x){const _=x.target;_.removeEventListener("dispose",f);const M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function h(){for(const x in r)i.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:l,update:c,dispose:h}}class $u{constructor(t={}){const{canvas:e=qd(),context:n=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=a;const m=new Uint32Array(4),g=new Int32Array(4);let v=null,f=null;const h=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this._useLegacyLights=!1,this.toneMapping=Kn,this.toneMappingExposure=1;const _=this;let M=!1,L=0,T=0,A=null,N=-1,y=null;const b=new ue,z=new ue;let $=null;const st=new Yt(0);let I=0,B=e.width,X=e.height,j=1,Y=null,q=null;const K=new ue(0,0,B,X),it=new ue(0,0,B,X);let mt=!1;const W=new ja;let Z=!1,ft=!1,wt=null;const St=new ve,Ot=new rt,Bt=new P,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Zt(){return A===null?j:1}let k=n;function Ue(E,U){for(let G=0;G<E.length;G++){const V=E[G],H=e.getContext(V,U);if(H!==null)return H}return null}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ga}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",D,!1),e.addEventListener("webglcontextcreationerror",at,!1),k===null){const U=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&U.shift(),k=Ue(U,E),k===null)throw Ue(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let At,It,Mt,le,kt,w,S,O,et,Q,nt,yt,ht,xt,Rt,Ht,J,re,Wt,Ft,Tt,gt,R,ot;function Et(){At=new l0(k),It=new n0(k,At,t),At.init(It),gt=new qg(k,At,It),Mt=new Xg(k,At,It),le=new h0(k),kt=new Lg,w=new $g(k,At,Mt,kt,It,gt,le),S=new r0(_),O=new a0(_),et=new xf(k,It),R=new t0(k,At,et,It),Q=new c0(k,et,le,R),nt=new m0(k,Q,et,le),Wt=new p0(k,It,w),Ht=new i0(kt),yt=new Pg(_,S,O,At,It,R,Ht),ht=new Kg(_,kt),xt=new Ig,Rt=new zg(At,It),re=new Qm(_,S,O,Mt,nt,p,l),J=new Wg(_,nt,It),ot=new Jg(k,le,It,Mt),Ft=new e0(k,At,le,It),Tt=new u0(k,At,le,It),le.programs=yt.programs,_.capabilities=It,_.extensions=At,_.properties=kt,_.renderLists=xt,_.shadowMap=J,_.state=Mt,_.info=le}Et();const vt=new Zg(_,k);this.xr=vt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=At.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=At.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(E){E!==void 0&&(j=E,this.setSize(B,X,!1))},this.getSize=function(E){return E.set(B,X)},this.setSize=function(E,U,G=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,X=U,e.width=Math.floor(E*j),e.height=Math.floor(U*j),G===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(B*j,X*j).floor()},this.setDrawingBufferSize=function(E,U,G){B=E,X=U,j=G,e.width=Math.floor(E*G),e.height=Math.floor(U*G),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(b)},this.getViewport=function(E){return E.copy(K)},this.setViewport=function(E,U,G,V){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,U,G,V),Mt.viewport(b.copy(K).multiplyScalar(j).floor())},this.getScissor=function(E){return E.copy(it)},this.setScissor=function(E,U,G,V){E.isVector4?it.set(E.x,E.y,E.z,E.w):it.set(E,U,G,V),Mt.scissor(z.copy(it).multiplyScalar(j).floor())},this.getScissorTest=function(){return mt},this.setScissorTest=function(E){Mt.setScissorTest(mt=E)},this.setOpaqueSort=function(E){Y=E},this.setTransparentSort=function(E){q=E},this.getClearColor=function(E){return E.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(E=!0,U=!0,G=!0){let V=0;if(E){let H=!1;if(A!==null){const _t=A.texture.format;H=_t===wu||_t===Eu||_t===Su}if(H){const _t=A.texture.type,bt=_t===Jn||_t===Yn||_t===Va||_t===vi||_t===Mu||_t===yu,Dt=re.getClearColor(),Ut=re.getClearAlpha(),Xt=Dt.r,zt=Dt.g,Gt=Dt.b;bt?(m[0]=Xt,m[1]=zt,m[2]=Gt,m[3]=Ut,k.clearBufferuiv(k.COLOR,0,m)):(g[0]=Xt,g[1]=zt,g[2]=Gt,g[3]=Ut,k.clearBufferiv(k.COLOR,0,g))}else V|=k.COLOR_BUFFER_BIT}U&&(V|=k.DEPTH_BUFFER_BIT),G&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",D,!1),e.removeEventListener("webglcontextcreationerror",at,!1),xt.dispose(),Rt.dispose(),kt.dispose(),S.dispose(),O.dispose(),nt.dispose(),R.dispose(),ot.dispose(),yt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",xe),vt.removeEventListener("sessionend",ie),wt&&(wt.dispose(),wt=null),Ee.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const E=le.autoReset,U=J.enabled,G=J.autoUpdate,V=J.needsUpdate,H=J.type;Et(),le.autoReset=E,J.enabled=U,J.autoUpdate=G,J.needsUpdate=V,J.type=H}function at(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ct(E){const U=E.target;U.removeEventListener("dispose",ct),Lt(U)}function Lt(E){Ct(E),kt.remove(E)}function Ct(E){const U=kt.get(E).programs;U!==void 0&&(U.forEach(function(G){yt.releaseProgram(G)}),E.isShaderMaterial&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,G,V,H,_t){U===null&&(U=Pt);const bt=H.isMesh&&H.matrixWorld.determinant()<0,Dt=Gh(E,U,G,V,H);Mt.setMaterial(V,bt);let Ut=G.index,Xt=1;if(V.wireframe===!0){if(Ut=Q.getWireframeAttribute(G),Ut===void 0)return;Xt=2}const zt=G.drawRange,Gt=G.attributes.position;let Me=zt.start*Xt,Je=(zt.start+zt.count)*Xt;_t!==null&&(Me=Math.max(Me,_t.start*Xt),Je=Math.min(Je,(_t.start+_t.count)*Xt)),Ut!==null?(Me=Math.max(Me,0),Je=Math.min(Je,Ut.count)):Gt!=null&&(Me=Math.max(Me,0),Je=Math.min(Je,Gt.count));const Le=Je-Me;if(Le<0||Le===1/0)return;R.setup(H,V,Dt,G,Ut);let wn,de=Ft;if(Ut!==null&&(wn=et.get(Ut),de=Tt,de.setIndex(wn)),H.isMesh)V.wireframe===!0?(Mt.setLineWidth(V.wireframeLinewidth*Zt()),de.setMode(k.LINES)):de.setMode(k.TRIANGLES);else if(H.isLine){let $t=V.linewidth;$t===void 0&&($t=1),Mt.setLineWidth($t*Zt()),H.isLineSegments?de.setMode(k.LINES):H.isLineLoop?de.setMode(k.LINE_LOOP):de.setMode(k.LINE_STRIP)}else H.isPoints?de.setMode(k.POINTS):H.isSprite&&de.setMode(k.TRIANGLES);if(H.isBatchedMesh)de.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)de.renderInstances(Me,Le,H.count);else if(G.isInstancedBufferGeometry){const $t=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,So=Math.min(G.instanceCount,$t);de.renderInstances(Me,Le,So)}else de.render(Me,Le)};function Kt(E,U,G){E.transparent===!0&&E.side===be&&E.forceSinglePass===!1?(E.side=Ze,E.needsUpdate=!0,cs(E,U,G),E.side=ti,E.needsUpdate=!0,cs(E,U,G),E.side=be):cs(E,U,G)}this.compile=function(E,U,G=null){G===null&&(G=E),f=Rt.get(G),f.init(),x.push(f),G.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),E!==G&&E.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights(_._useLegacyLights);const V=new Set;return E.traverse(function(H){const _t=H.material;if(_t)if(Array.isArray(_t))for(let bt=0;bt<_t.length;bt++){const Dt=_t[bt];Kt(Dt,G,H),V.add(Dt)}else Kt(_t,G,H),V.add(_t)}),x.pop(),f=null,V},this.compileAsync=function(E,U,G=null){const V=this.compile(E,U,G);return new Promise(H=>{function _t(){if(V.forEach(function(bt){kt.get(bt).currentProgram.isReady()&&V.delete(bt)}),V.size===0){H(E);return}setTimeout(_t,10)}At.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Jt=null;function ge(E){Jt&&Jt(E)}function xe(){Ee.stop()}function ie(){Ee.start()}const Ee=new Bu;Ee.setAnimationLoop(ge),typeof self<"u"&&Ee.setContext(self),this.setAnimationLoop=function(E){Jt=E,vt.setAnimationLoop(E),E===null?Ee.stop():Ee.start()},vt.addEventListener("sessionstart",xe),vt.addEventListener("sessionend",ie),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(U),U=vt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,U,A),f=Rt.get(E,x.length),f.init(),x.push(f),St.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),W.setFromProjectionMatrix(St),ft=this.localClippingEnabled,Z=Ht.init(this.clippingPlanes,ft),v=xt.get(E,h.length),v.init(),h.push(v),_n(E,U,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(Y,q),this.info.render.frame++,Z===!0&&Ht.beginShadows();const G=f.state.shadowsArray;if(J.render(G,E,U),Z===!0&&Ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),re.render(v,E),f.setupLights(_._useLegacyLights),U.isArrayCamera){const V=U.cameras;for(let H=0,_t=V.length;H<_t;H++){const bt=V[H];fl(v,E,bt,bt.viewport)}}else fl(v,E,U);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(_,E,U),R.resetDefaultState(),N=-1,y=null,x.pop(),x.length>0?f=x[x.length-1]:f=null,h.pop(),h.length>0?v=h[h.length-1]:v=null};function _n(E,U,G,V){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||W.intersectsSprite(E)){V&&Bt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(St);const bt=nt.update(E),Dt=E.material;Dt.visible&&v.push(E,bt,Dt,G,Bt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||W.intersectsObject(E))){const bt=nt.update(E),Dt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Bt.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Bt.copy(bt.boundingSphere.center)),Bt.applyMatrix4(E.matrixWorld).applyMatrix4(St)),Array.isArray(Dt)){const Ut=bt.groups;for(let Xt=0,zt=Ut.length;Xt<zt;Xt++){const Gt=Ut[Xt],Me=Dt[Gt.materialIndex];Me&&Me.visible&&v.push(E,bt,Me,G,Bt.z,Gt)}}else Dt.visible&&v.push(E,bt,Dt,G,Bt.z,null)}}const _t=E.children;for(let bt=0,Dt=_t.length;bt<Dt;bt++)_n(_t[bt],U,G,V)}function fl(E,U,G,V){const H=E.opaque,_t=E.transmissive,bt=E.transparent;f.setupLightsView(G),Z===!0&&Ht.setGlobalState(_.clippingPlanes,G),_t.length>0&&Hh(H,_t,U,G),V&&Mt.viewport(b.copy(V)),H.length>0&&ls(H,U,G),_t.length>0&&ls(_t,U,G),bt.length>0&&ls(bt,U,G),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Hh(E,U,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;const _t=It.isWebGL2;wt===null&&(wt=new Si(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")?Zr:Jn,minFilter:jr,samples:_t?4:0})),_.getDrawingBufferSize(Ot),_t?wt.setSize(Ot.x,Ot.y):wt.setSize(Aa(Ot.x),Aa(Ot.y));const bt=_.getRenderTarget();_.setRenderTarget(wt),_.getClearColor(st),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear();const Dt=_.toneMapping;_.toneMapping=Kn,ls(E,G,V),w.updateMultisampleRenderTarget(wt),w.updateRenderTargetMipmap(wt);let Ut=!1;for(let Xt=0,zt=U.length;Xt<zt;Xt++){const Gt=U[Xt],Me=Gt.object,Je=Gt.geometry,Le=Gt.material,wn=Gt.group;if(Le.side===be&&Me.layers.test(V.layers)){const de=Le.side;Le.side=Ze,Le.needsUpdate=!0,pl(Me,G,V,Je,Le,wn),Le.side=de,Le.needsUpdate=!0,Ut=!0}}Ut===!0&&(w.updateMultisampleRenderTarget(wt),w.updateRenderTargetMipmap(wt)),_.setRenderTarget(bt),_.setClearColor(st,I),_.toneMapping=Dt}function ls(E,U,G){const V=U.isScene===!0?U.overrideMaterial:null;for(let H=0,_t=E.length;H<_t;H++){const bt=E[H],Dt=bt.object,Ut=bt.geometry,Xt=V===null?bt.material:V,zt=bt.group;Dt.layers.test(G.layers)&&pl(Dt,U,G,Ut,Xt,zt)}}function pl(E,U,G,V,H,_t){E.onBeforeRender(_,U,G,V,H,_t),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(_,U,G,V,E,_t),H.transparent===!0&&H.side===be&&H.forceSinglePass===!1?(H.side=Ze,H.needsUpdate=!0,_.renderBufferDirect(G,U,V,H,E,_t),H.side=ti,H.needsUpdate=!0,_.renderBufferDirect(G,U,V,H,E,_t),H.side=be):_.renderBufferDirect(G,U,V,H,E,_t),E.onAfterRender(_,U,G,V,H,_t)}function cs(E,U,G){U.isScene!==!0&&(U=Pt);const V=kt.get(E),H=f.state.lights,_t=f.state.shadowsArray,bt=H.state.version,Dt=yt.getParameters(E,H.state,_t,U,G),Ut=yt.getProgramCacheKey(Dt);let Xt=V.programs;V.environment=E.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(E.isMeshStandardMaterial?O:S).get(E.envMap||V.environment),Xt===void 0&&(E.addEventListener("dispose",ct),Xt=new Map,V.programs=Xt);let zt=Xt.get(Ut);if(zt!==void 0){if(V.currentProgram===zt&&V.lightsStateVersion===bt)return gl(E,Dt),zt}else Dt.uniforms=yt.getUniforms(E),E.onBuild(G,Dt,_),E.onBeforeCompile(Dt,_),zt=yt.acquireProgram(Dt,Ut),Xt.set(Ut,zt),V.uniforms=Dt.uniforms;const Gt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Gt.clippingPlanes=Ht.uniform),gl(E,Dt),V.needsLights=Wh(E),V.lightsStateVersion=bt,V.needsLights&&(Gt.ambientLightColor.value=H.state.ambient,Gt.lightProbe.value=H.state.probe,Gt.directionalLights.value=H.state.directional,Gt.directionalLightShadows.value=H.state.directionalShadow,Gt.spotLights.value=H.state.spot,Gt.spotLightShadows.value=H.state.spotShadow,Gt.rectAreaLights.value=H.state.rectArea,Gt.ltc_1.value=H.state.rectAreaLTC1,Gt.ltc_2.value=H.state.rectAreaLTC2,Gt.pointLights.value=H.state.point,Gt.pointLightShadows.value=H.state.pointShadow,Gt.hemisphereLights.value=H.state.hemi,Gt.directionalShadowMap.value=H.state.directionalShadowMap,Gt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Gt.spotShadowMap.value=H.state.spotShadowMap,Gt.spotLightMatrix.value=H.state.spotLightMatrix,Gt.spotLightMap.value=H.state.spotLightMap,Gt.pointShadowMap.value=H.state.pointShadowMap,Gt.pointShadowMatrix.value=H.state.pointShadowMatrix),V.currentProgram=zt,V.uniformsList=null,zt}function ml(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=$s.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function gl(E,U){const G=kt.get(E);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function Gh(E,U,G,V,H){U.isScene!==!0&&(U=Pt),w.resetTextureUnits();const _t=U.fog,bt=V.isMeshStandardMaterial?U.environment:null,Dt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bn,Ut=(V.isMeshStandardMaterial?O:S).get(V.envMap||bt),Xt=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,zt=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Gt=!!G.morphAttributes.position,Me=!!G.morphAttributes.normal,Je=!!G.morphAttributes.color;let Le=Kn;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=_.toneMapping);const wn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=wn!==void 0?wn.length:0,$t=kt.get(V),So=f.state.lights;if(Z===!0&&(ft===!0||E!==y)){const rn=E===y&&V.id===N;Ht.setState(V,E,rn)}let _e=!1;V.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==So.state.version||$t.outputColorSpace!==Dt||H.isBatchedMesh&&$t.batching===!1||!H.isBatchedMesh&&$t.batching===!0||H.isInstancedMesh&&$t.instancing===!1||!H.isInstancedMesh&&$t.instancing===!0||H.isSkinnedMesh&&$t.skinning===!1||!H.isSkinnedMesh&&$t.skinning===!0||H.isInstancedMesh&&$t.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&$t.instancingColor===!1&&H.instanceColor!==null||$t.envMap!==Ut||V.fog===!0&&$t.fog!==_t||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Ht.numPlanes||$t.numIntersection!==Ht.numIntersection)||$t.vertexAlphas!==Xt||$t.vertexTangents!==zt||$t.morphTargets!==Gt||$t.morphNormals!==Me||$t.morphColors!==Je||$t.toneMapping!==Le||It.isWebGL2===!0&&$t.morphTargetsCount!==de)&&(_e=!0):(_e=!0,$t.__version=V.version);let oi=$t.currentProgram;_e===!0&&(oi=cs(V,U,H));let _l=!1,Rr=!1,Eo=!1;const ze=oi.getUniforms(),ai=$t.uniforms;if(Mt.useProgram(oi.program)&&(_l=!0,Rr=!0,Eo=!0),V.id!==N&&(N=V.id,Rr=!0),_l||y!==E){ze.setValue(k,"projectionMatrix",E.projectionMatrix),ze.setValue(k,"viewMatrix",E.matrixWorldInverse);const rn=ze.map.cameraPosition;rn!==void 0&&rn.setValue(k,Bt.setFromMatrixPosition(E.matrixWorld)),It.logarithmicDepthBuffer&&ze.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ze.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Rr=!0,Eo=!0)}if(H.isSkinnedMesh){ze.setOptional(k,H,"bindMatrix"),ze.setOptional(k,H,"bindMatrixInverse");const rn=H.skeleton;rn&&(It.floatVertexTextures?(rn.boneTexture===null&&rn.computeBoneTexture(),ze.setValue(k,"boneTexture",rn.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}H.isBatchedMesh&&(ze.setOptional(k,H,"batchingTexture"),ze.setValue(k,"batchingTexture",H._matricesTexture,w));const wo=G.morphAttributes;if((wo.position!==void 0||wo.normal!==void 0||wo.color!==void 0&&It.isWebGL2===!0)&&Wt.update(H,G,oi),(Rr||$t.receiveShadow!==H.receiveShadow)&&($t.receiveShadow=H.receiveShadow,ze.setValue(k,"receiveShadow",H.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ai.envMap.value=Ut,ai.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),Rr&&(ze.setValue(k,"toneMappingExposure",_.toneMappingExposure),$t.needsLights&&Vh(ai,Eo),_t&&V.fog===!0&&ht.refreshFogUniforms(ai,_t),ht.refreshMaterialUniforms(ai,V,j,X,wt),$s.upload(k,ml($t),ai,w)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&($s.upload(k,ml($t),ai,w),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ze.setValue(k,"center",H.center),ze.setValue(k,"modelViewMatrix",H.modelViewMatrix),ze.setValue(k,"normalMatrix",H.normalMatrix),ze.setValue(k,"modelMatrix",H.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const rn=V.uniformsGroups;for(let bo=0,Xh=rn.length;bo<Xh;bo++)if(It.isWebGL2){const vl=rn[bo];ot.update(vl,oi),ot.bind(vl,oi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return oi}function Vh(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Wh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,U,G){kt.get(E.texture).__webglTexture=U,kt.get(E.depthTexture).__webglTexture=G;const V=kt.get(E);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,U){const G=kt.get(E);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,G=0){A=E,L=U,T=G;let V=!0,H=null,_t=!1,bt=!1;if(E){const Ut=kt.get(E);Ut.__useDefaultFramebuffer!==void 0?(Mt.bindFramebuffer(k.FRAMEBUFFER,null),V=!1):Ut.__webglFramebuffer===void 0?w.setupRenderTarget(E):Ut.__hasExternalTextures&&w.rebindTextures(E,kt.get(E.texture).__webglTexture,kt.get(E.depthTexture).__webglTexture);const Xt=E.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(bt=!0);const zt=kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[U])?H=zt[U][G]:H=zt[U],_t=!0):It.isWebGL2&&E.samples>0&&w.useMultisampledRTT(E)===!1?H=kt.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?H=zt[G]:H=zt,b.copy(E.viewport),z.copy(E.scissor),$=E.scissorTest}else b.copy(K).multiplyScalar(j).floor(),z.copy(it).multiplyScalar(j).floor(),$=mt;if(Mt.bindFramebuffer(k.FRAMEBUFFER,H)&&It.drawBuffers&&V&&Mt.drawBuffers(E,H),Mt.viewport(b),Mt.scissor(z),Mt.setScissorTest($),_t){const Ut=kt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ut.__webglTexture,G)}else if(bt){const Ut=kt.get(E.texture),Xt=U||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ut.__webglTexture,G||0,Xt)}N=-1},this.readRenderTargetPixels=function(E,U,G,V,H,_t,bt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(Dt=Dt[bt]),Dt){Mt.bindFramebuffer(k.FRAMEBUFFER,Dt);try{const Ut=E.texture,Xt=Ut.format,zt=Ut.type;if(Xt!==mn&&gt.convert(Xt)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Gt=zt===Zr&&(At.has("EXT_color_buffer_half_float")||It.isWebGL2&&At.has("EXT_color_buffer_float"));if(zt!==Jn&&gt.convert(zt)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(zt===jn&&(It.isWebGL2||At.has("OES_texture_float")||At.has("WEBGL_color_buffer_float")))&&!Gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-V&&G>=0&&G<=E.height-H&&k.readPixels(U,G,V,H,gt.convert(Xt),gt.convert(zt),_t)}finally{const Ut=A!==null?kt.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(k.FRAMEBUFFER,Ut)}}},this.copyFramebufferToTexture=function(E,U,G=0){const V=Math.pow(2,-G),H=Math.floor(U.image.width*V),_t=Math.floor(U.image.height*V);w.setTexture2D(U,0),k.copyTexSubImage2D(k.TEXTURE_2D,G,0,0,E.x,E.y,H,_t),Mt.unbindTexture()},this.copyTextureToTexture=function(E,U,G,V=0){const H=U.image.width,_t=U.image.height,bt=gt.convert(G.format),Dt=gt.convert(G.type);w.setTexture2D(G,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment),U.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,V,E.x,E.y,H,_t,bt,Dt,U.image.data):U.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,V,E.x,E.y,U.mipmaps[0].width,U.mipmaps[0].height,bt,U.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,V,E.x,E.y,bt,Dt,U.image),V===0&&G.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),Mt.unbindTexture()},this.copyTextureToTexture3D=function(E,U,G,V,H=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const _t=E.max.x-E.min.x+1,bt=E.max.y-E.min.y+1,Dt=E.max.z-E.min.z+1,Ut=gt.convert(V.format),Xt=gt.convert(V.type);let zt;if(V.isData3DTexture)w.setTexture3D(V,0),zt=k.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)w.setTexture2DArray(V,0),zt=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);const Gt=k.getParameter(k.UNPACK_ROW_LENGTH),Me=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Je=k.getParameter(k.UNPACK_SKIP_PIXELS),Le=k.getParameter(k.UNPACK_SKIP_ROWS),wn=k.getParameter(k.UNPACK_SKIP_IMAGES),de=G.isCompressedTexture?G.mipmaps[H]:G.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,de.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,de.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,E.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,E.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,E.min.z),G.isDataTexture||G.isData3DTexture?k.texSubImage3D(zt,H,U.x,U.y,U.z,_t,bt,Dt,Ut,Xt,de.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(zt,H,U.x,U.y,U.z,_t,bt,Dt,Ut,de.data)):k.texSubImage3D(zt,H,U.x,U.y,U.z,_t,bt,Dt,Ut,Xt,de),k.pixelStorei(k.UNPACK_ROW_LENGTH,Gt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Me),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Je),k.pixelStorei(k.UNPACK_SKIP_ROWS,Le),k.pixelStorei(k.UNPACK_SKIP_IMAGES,wn),H===0&&V.generateMipmaps&&k.generateMipmap(zt),Mt.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),Mt.unbindTexture()},this.resetState=function(){L=0,T=0,A=null,Mt.reset(),R.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Xa?"display-p3":"srgb",e.unpackColorSpace=se.workingColorSpace===mo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Se?Mi:Tu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Mi?Se:Bn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class Qg extends $u{}Qg.prototype.isWebGL1Renderer=!0;class Ka{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new Ka(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class t_ extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class e_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new P;class so{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),r=oe(r,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new so(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class qu extends Ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zi;const Fr=new P,Ki=new P,Ji=new P,Qi=new rt,Ur=new rt,Yu=new ve,Ds=new P,Nr=new P,Is=new P,Oc=new rt,na=new rt,Bc=new rt;class n_ extends Oe{constructor(t=new qu){if(super(),this.isSprite=!0,this.type="Sprite",Zi===void 0){Zi=new Be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new e_(e,5);Zi.setIndex([0,1,2,0,2,3]),Zi.setAttribute("position",new so(n,3,0,!1)),Zi.setAttribute("uv",new so(n,2,3,!1))}this.geometry=Zi,this.material=t,this.center=new rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),Yu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ji.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-Ji.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;Fs(Ds.set(-.5,-.5,0),Ji,a,Ki,r,s),Fs(Nr.set(.5,-.5,0),Ji,a,Ki,r,s),Fs(Is.set(.5,.5,0),Ji,a,Ki,r,s),Oc.set(0,0),na.set(1,0),Bc.set(1,1);let o=t.ray.intersectTriangle(Ds,Nr,Is,!1,Fr);if(o===null&&(Fs(Nr.set(-.5,.5,0),Ji,a,Ki,r,s),na.set(0,1),o=t.ray.intersectTriangle(Ds,Is,Nr,!1,Fr),o===null))return;const l=t.ray.origin.distanceTo(Fr);l<t.near||l>t.far||e.push({distance:l,point:Fr.clone(),uv:an.getInterpolation(Fr,Ds,Nr,Is,Oc,na,Bc,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Fs(i,t,e,n,r,s){Qi.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Ur.x=s*Qi.x-r*Qi.y,Ur.y=r*Qi.x+s*Qi.y):Ur.copy(Qi),i.copy(t),i.x+=Ur.x,i.y+=Ur.y,i.applyMatrix4(Yu)}class Er extends Ke{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let r=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const u=n[r],p=n[r+1]-u,m=(a-u)/p;return(r+m)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new rt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,r=[],s=[],a=[],o=new P,l=new ve;for(let m=0;m<=t;m++){const g=m/t;r[m]=this.getTangentAt(g,new P)}s[0]=new P,a[0]=new P;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ie(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(r[m],s[m])}if(e===!0){let m=Math.acos(Ie(s[0].dot(s[t]),-1,1));m/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(m=-m);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ja extends yn{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){const n=e||new rt,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*u-m*d+this.aX,c=p*d+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class i_ extends Ja{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Qa(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let p=(a-s)/c-(o-s)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+d)+(l-o)/d;p*=u,m*=u,r(a,o,p,m)},calc:function(s){const a=s*s,o=a*s;return i+t*s+e*a+n*o}}}const Us=new P,ia=new Qa,ra=new Qa,sa=new Qa;class ju extends yn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new P){const n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Us.subVectors(r[0],r[1]).add(r[0]),c=Us);const d=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Us.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Us),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(u),m);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),ia.initNonuniformCatmullRom(c.x,d.x,p.x,u.x,g,v,f),ra.initNonuniformCatmullRom(c.y,d.y,p.y,u.y,g,v,f),sa.initNonuniformCatmullRom(c.z,d.z,p.z,u.z,g,v,f)}else this.curveType==="catmullrom"&&(ia.initCatmullRom(c.x,d.x,p.x,u.x,this.tension),ra.initCatmullRom(c.y,d.y,p.y,u.y,this.tension),sa.initCatmullRom(c.z,d.z,p.z,u.z,this.tension));return n.set(ia.calc(l),ra.calc(l),sa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new P().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zc(i,t,e,n,r){const s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function r_(i,t){const e=1-i;return e*e*t}function s_(i,t){return 2*(1-i)*i*t}function o_(i,t){return i*i*t}function Gr(i,t,e,n){return r_(i,t)+s_(i,e)+o_(i,n)}function a_(i,t){const e=1-i;return e*e*e*t}function l_(i,t){const e=1-i;return 3*e*e*i*t}function c_(i,t){return 3*(1-i)*i*i*t}function u_(i,t){return i*i*i*t}function Vr(i,t,e,n,r){return a_(i,t)+l_(i,e)+c_(i,n)+u_(i,r)}class Zu extends yn{constructor(t=new rt,e=new rt,n=new rt,r=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new rt){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,r.x,s.x,a.x,o.x),Vr(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class h_ extends yn{constructor(t=new P,e=new P,n=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new P){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,r.x,s.x,a.x,o.x),Vr(t,r.y,s.y,a.y,o.y),Vr(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ku extends yn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class d_ extends yn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ju extends yn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Gr(t,r.x,s.x,a.x),Gr(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends yn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Gr(t,r.x,s.x,a.x),Gr(t,r.y,s.y,a.y),Gr(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class th extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(zc(o,l.x,c.x,u.x,d.x),zc(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new rt().fromArray(r))}return this}}var Ra=Object.freeze({__proto__:null,ArcCurve:i_,CatmullRomCurve3:ju,CubicBezierCurve:Zu,CubicBezierCurve3:h_,EllipseCurve:Ja,LineCurve:Ku,LineCurve3:d_,QuadraticBezierCurve:Ju,QuadraticBezierCurve3:Qu,SplineCurve:th});class f_ extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ra[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new Ra[r.type]().fromJSON(r))}return this}}class Pa extends f_{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ku(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new Ju(this.currentPoint.clone(),new rt(t,e),new rt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){const o=new Zu(this.currentPoint.clone(),new rt(t,e),new rt(n,r),new rt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new th(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){const c=new Ja(t,e,n,r,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class tl extends Be{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Ie(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/e,d=new P,p=new rt,m=new P,g=new P,v=new P;let f=0,h=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:f=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,m.x=h*1,m.y=-f,m.z=h*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:f=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,m.x=h*1,m.y=-f,m.z=h*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(g)}for(let x=0;x<=e;x++){const _=n+x*u*r,M=Math.sin(_),L=Math.cos(_);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*M,d.y=t[T].y,d.z=t[T].x*L,a.push(d.x,d.y,d.z),p.x=x/e,p.y=T/(t.length-1),o.push(p.x,p.y);const A=l[3*T+0]*M,N=l[3*T+1],y=l[3*T+0]*L;c.push(A,N,y)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){const M=_+x*t.length,L=M,T=M+t.length,A=M+t.length+1,N=M+1;s.push(L,T,N),s.push(A,N,T)}this.setIndex(s),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.points,t.segments,t.phiStart,t.phiLength)}}class oo extends tl{constructor(t=1,e=1,n=4,r=8){const s=new Pa;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:r}}static fromJSON(t){return new oo(t.radius,t.length,t.capSegments,t.radialSegments)}}class Sn extends Be{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new P,u=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const m=n+d/e*r;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[p]/t+1)/2,u.y=(a[p+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class jt extends Be{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],p=[],m=[];let g=0;const v=[],f=n/2;let h=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(p,3)),this.setAttribute("uv",new ne(m,2));function x(){const M=new P,L=new P;let T=0;const A=(e-t)/n;for(let N=0;N<=s;N++){const y=[],b=N/s,z=b*(e-t)+t;for(let $=0;$<=r;$++){const st=$/r,I=st*l+o,B=Math.sin(I),X=Math.cos(I);L.x=z*B,L.y=-b*n+f,L.z=z*X,d.push(L.x,L.y,L.z),M.set(B,A,X).normalize(),p.push(M.x,M.y,M.z),m.push(st,1-b),y.push(g++)}v.push(y)}for(let N=0;N<r;N++)for(let y=0;y<s;y++){const b=v[y][N],z=v[y+1][N],$=v[y+1][N+1],st=v[y][N+1];u.push(b,z,st),u.push(z,$,st),T+=6}c.addGroup(h,T,0),h+=T}function _(M){const L=g,T=new rt,A=new P;let N=0;const y=M===!0?t:e,b=M===!0?1:-1;for(let $=1;$<=r;$++)d.push(0,f*b,0),p.push(0,b,0),m.push(.5,.5),g++;const z=g;for(let $=0;$<=r;$++){const I=$/r*l+o,B=Math.cos(I),X=Math.sin(I);A.x=y*X,A.y=f*b,A.z=y*B,d.push(A.x,A.y,A.z),p.push(0,b,0),T.x=B*.5+.5,T.y=X*.5*b+.5,m.push(T.x,T.y),g++}for(let $=0;$<r;$++){const st=L+$,I=z+$;M===!0?u.push(I,I+1,st):u.push(I+1,I,st),N+=3}c.addGroup(h,N,M===!0?1:2),h+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class si extends jt{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new si(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rs extends Be{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(s.slice(),3)),this.setAttribute("uv",new ne(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const _=new P,M=new P,L=new P;for(let T=0;T<e.length;T+=3)m(e[T+0],_),m(e[T+1],M),m(e[T+2],L),l(_,M,L,x)}function l(x,_,M,L){const T=L+1,A=[];for(let N=0;N<=T;N++){A[N]=[];const y=x.clone().lerp(M,N/T),b=_.clone().lerp(M,N/T),z=T-N;for(let $=0;$<=z;$++)$===0&&N===T?A[N][$]=y:A[N][$]=y.clone().lerp(b,$/z)}for(let N=0;N<T;N++)for(let y=0;y<2*(T-N)-1;y++){const b=Math.floor(y/2);y%2===0?(p(A[N][b+1]),p(A[N+1][b]),p(A[N][b])):(p(A[N][b+1]),p(A[N+1][b+1]),p(A[N+1][b]))}}function c(x){const _=new P;for(let M=0;M<s.length;M+=3)_.x=s[M+0],_.y=s[M+1],_.z=s[M+2],_.normalize().multiplyScalar(x),s[M+0]=_.x,s[M+1]=_.y,s[M+2]=_.z}function u(){const x=new P;for(let _=0;_<s.length;_+=3){x.x=s[_+0],x.y=s[_+1],x.z=s[_+2];const M=f(x)/2/Math.PI+.5,L=h(x)/Math.PI+.5;a.push(M,1-L)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){const _=a[x+0],M=a[x+2],L=a[x+4],T=Math.max(_,M,L),A=Math.min(_,M,L);T>.9&&A<.1&&(_<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),L<.2&&(a[x+4]+=1))}}function p(x){s.push(x.x,x.y,x.z)}function m(x,_){const M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function g(){const x=new P,_=new P,M=new P,L=new P,T=new rt,A=new rt,N=new rt;for(let y=0,b=0;y<s.length;y+=9,b+=6){x.set(s[y+0],s[y+1],s[y+2]),_.set(s[y+3],s[y+4],s[y+5]),M.set(s[y+6],s[y+7],s[y+8]),T.set(a[b+0],a[b+1]),A.set(a[b+2],a[b+3]),N.set(a[b+4],a[b+5]),L.copy(x).add(_).add(M).divideScalar(3);const z=f(L);v(T,b+0,x,z),v(A,b+2,_,z),v(N,b+4,M,z)}}function v(x,_,M,L){L<0&&x.x===1&&(a[_]=x.x-1),M.x===0&&M.z===0&&(a[_]=L/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.vertices,t.indices,t.radius,t.details)}}class el extends rs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new el(t.radius,t.detail)}}class eh extends Pa{constructor(t){super(t),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new Pa().fromJSON(r))}return this}}const p_={triangulate:function(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=nh(i,0,r,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,u,d,p,m;if(n&&(s=x_(i,t,s,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let g=e;g<r;g+=e)d=i[g],p=i[g+1],d<o&&(o=d),p<l&&(l=p),d>c&&(c=d),p>u&&(u=p);m=Math.max(c-o,u-l),m=m!==0?32767/m:0}return Kr(s,a,e,o,l,m,0),a}};function nh(i,t,e,n,r){let s,a;if(r===P_(i,t,e,n)>0)for(s=t;s<e;s+=n)a=kc(s,i[s],i[s+1],a);else for(s=e-n;s>=t;s-=n)a=kc(s,i[s],i[s+1],a);return a&&vo(a,a.next)&&(Qr(a),a=a.next),a}function bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vo(e,e.next)||pe(e.prev,e,e.next)===0)){if(Qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(i,t,e,n,r,s,a){if(!i)return;!a&&s&&w_(i,n,r,s);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?g_(i,n,r,s):m_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Qr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=__(bi(i),t,e),Kr(i,t,e,n,r,s,2)):a===2&&v_(i,t,e,n,r,s):Kr(bi(i),t,e,n,r,s,1);break}}}function m_(i){const t=i.prev,e=i,n=i.next;if(pe(t,e,n)>=0)return!1;const r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=r<s?r<a?r:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,p=r>s?r>a?r:a:s>a?s:a,m=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=d&&g.y<=m&&or(r,o,s,l,a,c,g.x,g.y)&&pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function g_(i,t,e,n){const r=i.prev,s=i,a=i.next;if(pe(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,d=s.y,p=a.y,m=o<l?o<c?o:c:l<c?l:c,g=u<d?u<p?u:p:d<p?d:p,v=o>l?o>c?o:c:l>c?l:c,f=u>d?u>p?u:p:d>p?d:p,h=La(m,g,t,e,n),x=La(v,f,t,e,n);let _=i.prevZ,M=i.nextZ;for(;_&&_.z>=h&&M&&M.z<=x;){if(_.x>=m&&_.x<=v&&_.y>=g&&_.y<=f&&_!==r&&_!==a&&or(o,u,l,d,c,p,_.x,_.y)&&pe(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=m&&M.x<=v&&M.y>=g&&M.y<=f&&M!==r&&M!==a&&or(o,u,l,d,c,p,M.x,M.y)&&pe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=h;){if(_.x>=m&&_.x<=v&&_.y>=g&&_.y<=f&&_!==r&&_!==a&&or(o,u,l,d,c,p,_.x,_.y)&&pe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=m&&M.x<=v&&M.y>=g&&M.y<=f&&M!==r&&M!==a&&or(o,u,l,d,c,p,M.x,M.y)&&pe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function __(i,t,e){let n=i;do{const r=n.prev,s=n.next.next;!vo(r,s)&&ih(r,n,n.next,s)&&Jr(r,s)&&Jr(s,r)&&(t.push(r.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Qr(n),Qr(n.next),n=i=s),n=n.next}while(n!==i);return bi(n)}function v_(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&A_(a,o)){let l=rh(a,o);a=bi(a,a.next),l=bi(l,l.next),Kr(a,t,e,n,r,s,0),Kr(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function x_(i,t,e,n){const r=[];let s,a,o,l,c;for(s=0,a=t.length;s<a;s++)o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=nh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),r.push(T_(c));for(r.sort(M_),s=0;s<r.length;s++)e=y_(r[s],e);return e}function M_(i,t){return i.x-t.x}function y_(i,t){const e=S_(i,t);if(!e)return t;const n=rh(e,i);return bi(n,n.next),bi(e,e.next)}function S_(i,t){let e=t,n=-1/0,r;const s=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=s&&p>n&&(n=p,r=e.x<e.next.x?e:e.next,p===s))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,c=r.y;let u=1/0,d;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&or(a<c?s:n,a,l,c,a<c?n:s,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(s-e.x),Jr(e,i)&&(d<u||d===u&&(e.x>r.x||e.x===r.x&&E_(r,e)))&&(r=e,u=d)),e=e.next;while(e!==o);return r}function E_(i,t){return pe(i.prev,i,t.prev)<0&&pe(t.next,i,i.next)<0}function w_(i,t,e,n){let r=i;do r.z===0&&(r.z=La(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,b_(r)}function b_(i){let t,e,n,r,s,a,o,l,c=1;do{for(e=i,i=null,s=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(r=e,e=e.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;e=n}s.nextZ=null,c*=2}while(a>1);return i}function La(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function T_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function or(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function A_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!C_(i,t)&&(Jr(i,t)&&Jr(t,i)&&R_(i,t)&&(pe(i.prev,i,t.prev)||pe(i,t.prev,t))||vo(i,t)&&pe(i.prev,i,i.next)>0&&pe(t.prev,t,t.next)>0)}function pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vo(i,t){return i.x===t.x&&i.y===t.y}function ih(i,t,e,n){const r=Os(pe(i,t,e)),s=Os(pe(i,t,n)),a=Os(pe(e,n,i)),o=Os(pe(e,n,t));return!!(r!==s&&a!==o||r===0&&Ns(i,e,t)||s===0&&Ns(i,n,t)||a===0&&Ns(e,i,n)||o===0&&Ns(e,t,n))}function Ns(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Os(i){return i>0?1:i<0?-1:0}function C_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ih(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jr(i,t){return pe(i.prev,i,i.next)<0?pe(i,t,i.next)>=0&&pe(i,i.prev,t)>=0:pe(i,t,i.prev)<0||pe(i,i.next,t)<0}function R_(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rh(i,t){const e=new Da(i.i,i.x,i.y),n=new Da(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function kc(i,t,e,n){const r=new Da(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Da(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function P_(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class Wr{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return Wr.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];Hc(t),Gc(n,t);let a=t.length;e.forEach(Hc);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,Gc(n,e[l]);const o=p_.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Hc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class xo extends rs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xo(t.radius,t.detail)}}class Mo extends rs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Mo(t.radius,t.detail)}}class ss extends Be{constructor(t=.5,e=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let d=t;const p=(e-t)/r,m=new P,g=new rt;for(let v=0;v<=r;v++){for(let f=0;f<=n;f++){const h=s+f/n*a;m.x=d*Math.cos(h),m.y=d*Math.sin(h),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,u.push(g.x,g.y)}d+=p}for(let v=0;v<r;v++){const f=v*(n+1);for(let h=0;h<n;h++){const x=h+f,_=x,M=x+n+1,L=x+n+2,T=x+1;o.push(_,M,T),o.push(M,L,T)}}this.setIndex(o),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class nl extends Be{constructor(t=new eh([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],r=[],s=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(s,3)),this.setAttribute("uv",new ne(a,2));function c(u){const d=r.length/3,p=u.extractPoints(e);let m=p.shape;const g=p.holes;Wr.isClockWise(m)===!1&&(m=m.reverse());for(let f=0,h=g.length;f<h;f++){const x=g[f];Wr.isClockWise(x)===!0&&(g[f]=x.reverse())}const v=Wr.triangulateShape(m,g);for(let f=0,h=g.length;f<h;f++){const x=g[f];m=m.concat(x)}for(let f=0,h=m.length;f<h;f++){const x=m[f];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let f=0,h=v.length;f<h;f++){const x=v[f],_=x[0]+d,M=x[1]+d,L=x[2]+d;n.push(_,M,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return L_(e,t)}static fromJSON(t,e){const n=[];for(let r=0,s=t.shapes.length;r<s;r++){const a=e[t.shapes[r]];n.push(a)}return new nl(n,t.curveSegments)}}function L_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}class Qt extends Be{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new P,p=new P,m=[],g=[],v=[],f=[];for(let h=0;h<=n;h++){const x=[],_=h/n;let M=0;h===0&&a===0?M=.5/e:h===n&&l===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){const T=L/e;d.x=-t*Math.cos(r+T*s)*Math.sin(a+_*o),d.y=t*Math.cos(a+_*o),d.z=t*Math.sin(r+T*s)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),f.push(T+M,1-_),x.push(c++)}u.push(x)}for(let h=0;h<n;h++)for(let x=0;x<e;x++){const _=u[h][x+1],M=u[h][x],L=u[h+1][x],T=u[h+1][x+1];(h!==0||a>0)&&m.push(_,M,T),(h!==n-1||l<Math.PI)&&m.push(M,L,T)}this.setIndex(m),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vr extends Be{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],c=[],u=new P,d=new P,p=new P;for(let m=0;m<=n;m++)for(let g=0;g<=r;g++){const v=g/r*s,f=m/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(v),d.y=(t+e*Math.cos(f))*Math.sin(v),d.z=e*Math.sin(f),o.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(d,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/r),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=r;g++){const v=(r+1)*m+g-1,f=(r+1)*(m-1)+g-1,h=(r+1)*(m-1)+g,x=(r+1)*m+g;a.push(v,f,x),a.push(f,h,x)}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class il extends Be{constructor(t=new Qu(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new P,l=new P,c=new rt;let u=new P;const d=[],p=[],m=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(p,3)),this.setAttribute("uv",new ne(m,2));function v(){for(let _=0;_<e;_++)f(_);f(s===!1?e:0),x(),h()}function f(_){u=t.getPointAt(_/e,u);const M=a.normals[_],L=a.binormals[_];for(let T=0;T<=r;T++){const A=T/r*Math.PI*2,N=Math.sin(A),y=-Math.cos(A);l.x=y*M.x+N*L.x,l.y=y*M.y+N*L.y,l.z=y*M.z+N*L.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function h(){for(let _=1;_<=e;_++)for(let M=1;M<=r;M++){const L=(r+1)*(_-1)+(M-1),T=(r+1)*_+(M-1),A=(r+1)*_+M,N=(r+1)*(_-1)+M;g.push(L,T,N),g.push(T,A,N)}}function x(){for(let _=0;_<=e;_++)for(let M=0;M<=r;M++)c.x=_/e,c.y=M/r,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new il(new Ra[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class fe extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class D_ extends Ci{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Yt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class rl extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}const oa=new ve,Vc=new P,Wc=new P;class sh{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Vc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vc),Wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wc),e.updateMatrixWorld(),oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Xc=new ve,Or=new P,aa=new P;class I_ extends sh{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Or.setFromMatrixPosition(t.matrixWorld),n.position.copy(Or),aa.copy(n.position),aa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(aa),n.updateMatrixWorld(),r.makeTranslation(-Or.x,-Or.y,-Or.z),Xc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc)}}class F_ extends rl{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new I_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class U_ extends sh{constructor(){super(new zu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class N_ extends rl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new U_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class O_ extends rl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class B_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$c(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=$c();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function $c(){return(typeof performance>"u"?Date:performance).now()}class z_{constructor(t,e,n=0,r=1/0){this.ray=new qa(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Ia(t,this,n,e),n.sort(qc),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Ia(t[r],this,n,e);return n.sort(qc),n}}function qc(i,t){return i.distance-t.distance}function Ia(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){const r=i.children;for(let s=0,a=r.length;s<a;s++)Ia(r[s],t,e,!0)}}class Yc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);const jc={type:"change"},la={type:"start"},Zc={type:"end"},Bs=new qa,Kc=new $n,k_=Math.cos(70*$d.DEG2RAD);class H_ extends Ai{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Di.ROTATE,MIDDLE:Di.DOLLY,RIGHT:Di.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(R){R.addEventListener("keydown",Rt),this._domElementKeyEvents=R},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Rt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(jc),n.update(),s=r.NONE},this.update=function(){const R=new P,ot=new Ei().setFromUnitVectors(t.up,new P(0,1,0)),Et=ot.clone().invert(),vt=new P,tt=new Ei,D=new P,at=2*Math.PI;return function(Lt=null){const Ct=n.object.position;R.copy(Ct).sub(n.target),R.applyQuaternion(ot),o.setFromVector3(R),n.autoRotate&&s===r.NONE&&$(b(Lt)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Kt=n.minAzimuthAngle,Jt=n.maxAzimuthAngle;isFinite(Kt)&&isFinite(Jt)&&(Kt<-Math.PI?Kt+=at:Kt>Math.PI&&(Kt-=at),Jt<-Math.PI?Jt+=at:Jt>Math.PI&&(Jt-=at),Kt<=Jt?o.theta=Math.max(Kt,Math.min(Jt,o.theta)):o.theta=o.theta>(Kt+Jt)/2?Math.max(Kt,o.theta):Math.min(Jt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&T||n.object.isOrthographicCamera?o.radius=K(o.radius):o.radius=K(o.radius*c),R.setFromSpherical(o),R.applyQuaternion(Et),Ct.copy(n.target).add(R),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),u.set(0,0,0));let ge=!1;if(n.zoomToCursor&&T){let xe=null;if(n.object.isPerspectiveCamera){const ie=R.length();xe=K(ie*c);const Ee=ie-xe;n.object.position.addScaledVector(M,Ee),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){const ie=new P(L.x,L.y,0);ie.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),ge=!0;const Ee=new P(L.x,L.y,0);Ee.unproject(n.object),n.object.position.sub(Ee).add(ie),n.object.updateMatrixWorld(),xe=R.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;xe!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(xe).add(n.object.position):(Bs.origin.copy(n.object.position),Bs.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Bs.direction))<k_?t.lookAt(n.target):(Kc.setFromNormalAndCoplanarPoint(n.object.up,n.target),Bs.intersectPlane(Kc,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),ge=!0);return c=1,T=!1,ge||vt.distanceToSquared(n.object.position)>a||8*(1-tt.dot(n.object.quaternion))>a||D.distanceToSquared(n.target)>0?(n.dispatchEvent(jc),vt.copy(n.object.position),tt.copy(n.object.quaternion),D.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",re),n.domElement.removeEventListener("pointerdown",w),n.domElement.removeEventListener("pointercancel",O),n.domElement.removeEventListener("wheel",nt),n.domElement.removeEventListener("pointermove",S),n.domElement.removeEventListener("pointerup",O),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Rt),n._domElementKeyEvents=null)};const n=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=r.NONE;const a=1e-6,o=new Yc,l=new Yc;let c=1;const u=new P,d=new rt,p=new rt,m=new rt,g=new rt,v=new rt,f=new rt,h=new rt,x=new rt,_=new rt,M=new P,L=new rt;let T=!1;const A=[],N={};let y=!1;function b(R){return R!==null?2*Math.PI/60*n.autoRotateSpeed*R:2*Math.PI/60/60*n.autoRotateSpeed}function z(R){const ot=Math.abs(R*.01);return Math.pow(.95,n.zoomSpeed*ot)}function $(R){l.theta-=R}function st(R){l.phi-=R}const I=function(){const R=new P;return function(Et,vt){R.setFromMatrixColumn(vt,0),R.multiplyScalar(-Et),u.add(R)}}(),B=function(){const R=new P;return function(Et,vt){n.screenSpacePanning===!0?R.setFromMatrixColumn(vt,1):(R.setFromMatrixColumn(vt,0),R.crossVectors(n.object.up,R)),R.multiplyScalar(Et),u.add(R)}}(),X=function(){const R=new P;return function(Et,vt){const tt=n.domElement;if(n.object.isPerspectiveCamera){const D=n.object.position;R.copy(D).sub(n.target);let at=R.length();at*=Math.tan(n.object.fov/2*Math.PI/180),I(2*Et*at/tt.clientHeight,n.object.matrix),B(2*vt*at/tt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(I(Et*(n.object.right-n.object.left)/n.object.zoom/tt.clientWidth,n.object.matrix),B(vt*(n.object.top-n.object.bottom)/n.object.zoom/tt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function j(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Y(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function q(R,ot){if(!n.zoomToCursor)return;T=!0;const Et=n.domElement.getBoundingClientRect(),vt=R-Et.left,tt=ot-Et.top,D=Et.width,at=Et.height;L.x=vt/D*2-1,L.y=-(tt/at)*2+1,M.set(L.x,L.y,1).unproject(n.object).sub(n.object.position).normalize()}function K(R){return Math.max(n.minDistance,Math.min(n.maxDistance,R))}function it(R){d.set(R.clientX,R.clientY)}function mt(R){q(R.clientX,R.clientX),h.set(R.clientX,R.clientY)}function W(R){g.set(R.clientX,R.clientY)}function Z(R){p.set(R.clientX,R.clientY),m.subVectors(p,d).multiplyScalar(n.rotateSpeed);const ot=n.domElement;$(2*Math.PI*m.x/ot.clientHeight),st(2*Math.PI*m.y/ot.clientHeight),d.copy(p),n.update()}function ft(R){x.set(R.clientX,R.clientY),_.subVectors(x,h),_.y>0?j(z(_.y)):_.y<0&&Y(z(_.y)),h.copy(x),n.update()}function wt(R){v.set(R.clientX,R.clientY),f.subVectors(v,g).multiplyScalar(n.panSpeed),X(f.x,f.y),g.copy(v),n.update()}function St(R){q(R.clientX,R.clientY),R.deltaY<0?Y(z(R.deltaY)):R.deltaY>0&&j(z(R.deltaY)),n.update()}function Ot(R){let ot=!1;switch(R.code){case n.keys.UP:R.ctrlKey||R.metaKey||R.shiftKey?st(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):X(0,n.keyPanSpeed),ot=!0;break;case n.keys.BOTTOM:R.ctrlKey||R.metaKey||R.shiftKey?st(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):X(0,-n.keyPanSpeed),ot=!0;break;case n.keys.LEFT:R.ctrlKey||R.metaKey||R.shiftKey?$(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):X(n.keyPanSpeed,0),ot=!0;break;case n.keys.RIGHT:R.ctrlKey||R.metaKey||R.shiftKey?$(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):X(-n.keyPanSpeed,0),ot=!0;break}ot&&(R.preventDefault(),n.update())}function Bt(R){if(A.length===1)d.set(R.pageX,R.pageY);else{const ot=gt(R),Et=.5*(R.pageX+ot.x),vt=.5*(R.pageY+ot.y);d.set(Et,vt)}}function Pt(R){if(A.length===1)g.set(R.pageX,R.pageY);else{const ot=gt(R),Et=.5*(R.pageX+ot.x),vt=.5*(R.pageY+ot.y);g.set(Et,vt)}}function Zt(R){const ot=gt(R),Et=R.pageX-ot.x,vt=R.pageY-ot.y,tt=Math.sqrt(Et*Et+vt*vt);h.set(0,tt)}function k(R){n.enableZoom&&Zt(R),n.enablePan&&Pt(R)}function Ue(R){n.enableZoom&&Zt(R),n.enableRotate&&Bt(R)}function At(R){if(A.length==1)p.set(R.pageX,R.pageY);else{const Et=gt(R),vt=.5*(R.pageX+Et.x),tt=.5*(R.pageY+Et.y);p.set(vt,tt)}m.subVectors(p,d).multiplyScalar(n.rotateSpeed);const ot=n.domElement;$(2*Math.PI*m.x/ot.clientHeight),st(2*Math.PI*m.y/ot.clientHeight),d.copy(p)}function It(R){if(A.length===1)v.set(R.pageX,R.pageY);else{const ot=gt(R),Et=.5*(R.pageX+ot.x),vt=.5*(R.pageY+ot.y);v.set(Et,vt)}f.subVectors(v,g).multiplyScalar(n.panSpeed),X(f.x,f.y),g.copy(v)}function Mt(R){const ot=gt(R),Et=R.pageX-ot.x,vt=R.pageY-ot.y,tt=Math.sqrt(Et*Et+vt*vt);x.set(0,tt),_.set(0,Math.pow(x.y/h.y,n.zoomSpeed)),j(_.y),h.copy(x);const D=(R.pageX+ot.x)*.5,at=(R.pageY+ot.y)*.5;q(D,at)}function le(R){n.enableZoom&&Mt(R),n.enablePan&&It(R)}function kt(R){n.enableZoom&&Mt(R),n.enableRotate&&At(R)}function w(R){n.enabled!==!1&&(A.length===0&&(n.domElement.setPointerCapture(R.pointerId),n.domElement.addEventListener("pointermove",S),n.domElement.addEventListener("pointerup",O)),Wt(R),R.pointerType==="touch"?Ht(R):et(R))}function S(R){n.enabled!==!1&&(R.pointerType==="touch"?J(R):Q(R))}function O(R){Ft(R),A.length===0&&(n.domElement.releasePointerCapture(R.pointerId),n.domElement.removeEventListener("pointermove",S),n.domElement.removeEventListener("pointerup",O)),n.dispatchEvent(Zc),s=r.NONE}function et(R){let ot;switch(R.button){case 0:ot=n.mouseButtons.LEFT;break;case 1:ot=n.mouseButtons.MIDDLE;break;case 2:ot=n.mouseButtons.RIGHT;break;default:ot=-1}switch(ot){case Di.DOLLY:if(n.enableZoom===!1)return;mt(R),s=r.DOLLY;break;case Di.ROTATE:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enablePan===!1)return;W(R),s=r.PAN}else{if(n.enableRotate===!1)return;it(R),s=r.ROTATE}break;case Di.PAN:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enableRotate===!1)return;it(R),s=r.ROTATE}else{if(n.enablePan===!1)return;W(R),s=r.PAN}break;default:s=r.NONE}s!==r.NONE&&n.dispatchEvent(la)}function Q(R){switch(s){case r.ROTATE:if(n.enableRotate===!1)return;Z(R);break;case r.DOLLY:if(n.enableZoom===!1)return;ft(R);break;case r.PAN:if(n.enablePan===!1)return;wt(R);break}}function nt(R){n.enabled===!1||n.enableZoom===!1||s!==r.NONE||(R.preventDefault(),n.dispatchEvent(la),St(yt(R)),n.dispatchEvent(Zc))}function yt(R){const ot=R.deltaMode,Et={clientX:R.clientX,clientY:R.clientY,deltaY:R.deltaY};switch(ot){case 1:Et.deltaY*=16;break;case 2:Et.deltaY*=100;break}return R.ctrlKey&&!y&&(Et.deltaY*=10),Et}function ht(R){R.key==="Control"&&(y=!0,document.addEventListener("keyup",xt,{passive:!0,capture:!0}))}function xt(R){R.key==="Control"&&(y=!1,document.removeEventListener("keyup",xt,{passive:!0,capture:!0}))}function Rt(R){n.enabled===!1||n.enablePan===!1||Ot(R)}function Ht(R){switch(Tt(R),A.length){case 1:switch(n.touches.ONE){case Ii.ROTATE:if(n.enableRotate===!1)return;Bt(R),s=r.TOUCH_ROTATE;break;case Ii.PAN:if(n.enablePan===!1)return;Pt(R),s=r.TOUCH_PAN;break;default:s=r.NONE}break;case 2:switch(n.touches.TWO){case Ii.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;k(R),s=r.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Ue(R),s=r.TOUCH_DOLLY_ROTATE;break;default:s=r.NONE}break;default:s=r.NONE}s!==r.NONE&&n.dispatchEvent(la)}function J(R){switch(Tt(R),s){case r.TOUCH_ROTATE:if(n.enableRotate===!1)return;At(R),n.update();break;case r.TOUCH_PAN:if(n.enablePan===!1)return;It(R),n.update();break;case r.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;le(R),n.update();break;case r.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;kt(R),n.update();break;default:s=r.NONE}}function re(R){n.enabled!==!1&&R.preventDefault()}function Wt(R){A.push(R.pointerId)}function Ft(R){delete N[R.pointerId];for(let ot=0;ot<A.length;ot++)if(A[ot]==R.pointerId){A.splice(ot,1);return}}function Tt(R){let ot=N[R.pointerId];ot===void 0&&(ot=new rt,N[R.pointerId]=ot),ot.set(R.pageX,R.pageY)}function gt(R){const ot=R.pointerId===A[0]?A[1]:A[0];return N[ot]}n.domElement.addEventListener("contextmenu",re),n.domElement.addEventListener("pointerdown",w),n.domElement.addEventListener("pointercancel",O),n.domElement.addEventListener("wheel",nt,{passive:!1}),document.addEventListener("keydown",ht,{passive:!0,capture:!0}),this.update()}}let ao,qs,er,nr;function G_(){return ao}function V_(){return qs}function W_(){return er}function X_(){return nr}async function $_({width:i=window.innerWidth,height:t=window.innerHeight,fov:e=55,bgColor:n=0}={}){ao=new t_,ao.background=new Yt(n),qs=new en(e,i/t,.1,1200),qs.position.set(0,60,120);const r=document.getElementById("app");er=new $u({canvas:r,antialias:!0}),er.setSize(i,t),er.setPixelRatio(Math.min(window.devicePixelRatio,2)),er.shadowMap.enabled=!0,nr=new H_(qs,er.domElement),nr.enableDamping=!0,nr.dampingFactor=.08,nr.maxPolarAngle=Math.PI/2.05,nr.target.set(0,0,0)}function q_(i){ao.add(i)}const Fe=720,Jc=40,ts=200,_i={spring:{center:{x:-360,z:-360}},summer:{center:{x:360,z:-360}},autumn:{center:{x:-360,z:360}},winter:{center:{x:360,z:360}}};function Fa(i,t,e){return Math.max(t,Math.min(e,i))}const xr={x:_i.summer.center.x,z:_i.summer.center.z-ts*.62},lo=ts*.55;function zs(i,t){let e=i*374761393+t*668265263|0;return e=(e^e>>>13)*1274126177,e=(e^e>>>16)>>>0,e/4294967295}function Y_(i,t){const e=Math.floor(i),n=Math.floor(t),r=i-e,s=t-n,a=m=>m*m*m*(m*(m*6-15)+10),o=a(r),l=a(s),c=zs(e,n),u=zs(e+1,n),d=zs(e,n+1),p=zs(e+1,n+1);return c+(u-c)*o+(d+(p-d)*o-(c+(u-c)*o))*l}function j_(i,t){let e=0,n=.5,r=1,s=0;for(let a=0;a<2;a++)e+=Y_(i*r,t*r)*n,s+=n,n*=.5,r*=2;return e/s}function Ys(i,t,e){const n=Fa((e-i)/(t-i),0,1);return n*n*(3-2*n)}const Qc=.008,Z_=50;function oh(i,t){const e=Math.hypot(i,t),n=Ys(Jc,Jc+Z_,e);if(n<=0)return 0;const r=_i.winter.center,s=Math.hypot(i-r.x,t-r.z),o=4+(1-Ys(0,ts*1.4,s))*18;let c=(j_(i*Qc,t*Qc)-.5)*2*o*n;const u=Math.hypot(i-xr.x,t-xr.z),d=1-Ys(lo,lo+20,u);return c*=1-d,c<0&&(c*=.35),c}const Ve=192;let Xn=new Float32Array((Ve+1)*(Ve+1));const Mr=Fe*2;function K_(){for(let i=0;i<=Ve;i++){const t=i/Ve*Mr-Fe;for(let e=0;e<=Ve;e++){const n=e/Ve*Mr-Fe;Xn[i*(Ve+1)+e]=oh(n,t)}}}function ah(i,t){if(!Xn.length)return oh(i,t);const e=Fa((i+Fe)/Mr*Ve,0,Ve),n=Fa((t+Fe)/Mr*Ve,0,Ve),r=Math.min(Math.floor(e),Ve-1),s=Math.min(Math.floor(n),Ve-1),a=e-r,o=n-s,l=Ve+1,c=Xn[s*l+r]+(Xn[s*l+r+1]-Xn[s*l+r])*a,u=Xn[(s+1)*l+r]+(Xn[(s+1)*l+r+1]-Xn[(s+1)*l+r])*a;return c+(u-c)*o}function Ye(i,t){return ah(i,t)}function J_(i){const t=i.attributes.position;for(let e=0;e<t.count;e++){const n=t.getX(e),r=t.getY(e);t.setZ(e,ah(n,-r))}t.needsUpdate=!0,i.computeVertexNormals()}let Br=null;function Q_(){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");e.fillStyle="#5c9a4a",e.fillRect(0,0,512,512);const n=()=>(Math.random()*4294967296>>>0)/4294967296;for(let s=0;s<260;s++){const a=n()*512,o=n()*512,l=6+n()*22;e.fillStyle=n()>.5?"rgba(140,196,96,0.35)":"rgba(60,110,50,0.30)",e.beginPath(),e.ellipse(a,o,l,l*(.5+n()),n()*Math.PI,0,Math.PI*2),e.fill()}const r=new Er(t);return r.colorSpace=Se,r.wrapS=r.wrapT=Yr,r.repeat.set(18,18),r}function tv(){const i=document.createElement("canvas");i.width=4,i.height=1;const t=i.getContext("2d");t.fillStyle="#3a5c30",t.fillRect(0,0,1,1),t.fillStyle="#5c9a4a",t.fillRect(1,0,1,1),t.fillStyle="#8fd66a",t.fillRect(2,0,1,1),t.fillStyle="#b8e6a0",t.fillRect(3,0,1,1);const e=new Er(i);return e.minFilter=Ne,e.magFilter=Ne,e}function ev(i,t){let e=1,n=1,r=1;const s=[{c:_i.spring.center,col:[1.02,.94,1.02]},{c:_i.summer.center,col:[.88,1.05,.82]},{c:_i.autumn.center,col:[1.18,.88,.58]},{c:_i.winter.center,col:[1.25,1.28,1.38]}];for(const{c:a,col:o}of s){const l=Math.hypot(i-a.x,t-a.z),c=1-Ys(ts*.25,ts*1.05,l);e+=o[0]*c,n+=o[1]*c,r+=o[2]*c}return[e,n,r]}function nv(){K_();const i=new ri(Mr,Mr,Ve,Ve);J_(i);const t=i.attributes.position,e=new Float32Array(t.count*3);for(let r=0;r<t.count;r++){const[s,a,o]=ev(t.getX(r),-t.getY(r));e[r*3]=Math.min(1.6,s),e[r*3+1]=Math.min(1.6,a),e[r*3+2]=Math.min(1.6,o)}i.setAttribute("color",new cn(e,3));const n=new D_({map:Q_(),gradientMap:tv(),vertexColors:!0});Br=new F(i,n),Br.rotation.x=-Math.PI/2,Br.receiveShadow=!0,Br.name="__ground__",q_(Br)}function iv(){nv()}const We={warrior:{key:"warrior",name:"전사",color:15022389,css:"#E53935",emblem:"⚔️",desc:"힘이 근원인 근접 전투의 달인",base:{str:8,dex:4,int:2},growth:{str:2,dex:1,int:.5},mainStat:"str",spell:!1,weapon:"sword",skills:[{name:"단련",lv:5,mp:5,cd:20,type:"buff",atkPct:15,dur:8,color:16755601},{name:"강타",lv:10,mp:5,cd:2,type:"melee",power:1.8,arc:Math.PI*.7,color:11583173},{name:"방패 치기",lv:15,mp:8,cd:3,type:"melee",power:1.4,arc:Math.PI*.6,taunt:!0,color:9479342},{name:"휩쓸기",lv:20,mp:10,cd:4,type:"melee",power:1.4,arc:Math.PI*1.5,color:16747109},{name:"돌진 충격",lv:25,mp:12,cd:6,type:"melee",power:2,arc:Math.PI*.4,color:16740419},{name:"도발의 함성",lv:30,mp:12,cd:8,type:"nova",power:1.2,radius:7,taunt:!0,color:15022389},{name:"철벽",lv:35,mp:18,cd:25,type:"buff",dmgRed:25,dur:10,color:11583173},{name:"전사의 분노",lv:40,mp:20,cd:30,type:"buff",atkPct:35,dur:12,color:12986408},{name:"항쟁의 외침",lv:45,mp:22,cd:9,type:"nova",power:1.6,radius:6,taunt:!0,color:15684432},{name:"대지 파괴",lv:50,mp:25,cd:10,type:"nova",power:2.2,radius:8,color:7951688},{name:"피의 검",lv:55,mp:28,cd:35,type:"buff",atkPct:25,regen:4,dur:10,color:12000284},{name:"투창",lv:60,mp:15,cd:5,type:"projectile",power:2,pierce:!0,speed:45,color:13621468},{name:"압도",lv:65,mp:35,cd:12,type:"nova",power:2.6,radius:9,taunt:!0,color:14172949},{name:"전투 함성",lv:70,mp:25,cd:40,type:"buff",atkPct:20,healPct:30,dur:12,color:16766287},{name:"파열참",lv:75,mp:40,cd:8,type:"projectile",power:2.6,pierce:!0,speed:48,blast:3,color:16732754},{name:"회전 베기",lv:80,mp:35,cd:12,type:"melee",power:2.6,arc:Math.PI*2,color:5227511},{name:"군주의 위압",lv:85,mp:45,cd:18,type:"nova",power:3,radius:10,taunt:!0,color:9109504},{name:"불굴의 의지",lv:90,mp:40,cd:60,type:"buff",dmgRed:50,dur:15,color:16777215},{name:"최후의 반격",lv:95,mp:55,cd:50,type:"buff",atkPct:60,dmgRed:30,dur:12,color:16739904},{name:"살육의 일격",lv:100,mp:60,cd:45,type:"nova",power:5,radius:12,color:9109504}]},rogue:{key:"rogue",name:"도적",color:9315498,css:"#8E24AA",emblem:"🗡️",desc:"민첩으로 목을 노리는 그림자",base:{str:4,dex:8,int:3},growth:{str:1,dex:2,int:.5},mainStat:"dex",spell:!1,weapon:"dagger",skills:[{name:"민첩 단련",lv:5,mp:5,cd:20,type:"buff",speedPct:20,dur:10,color:11771355},{name:"독침 찌르기",lv:10,mp:5,cd:2,type:"melee",power:1.6,arc:Math.PI*.5,color:6732650},{name:"발겁",lv:15,mp:8,cd:3,type:"melee",power:1.3,arc:Math.PI*.5,color:9795021},{name:"그림자 단검",lv:20,mp:8,cd:2,type:"projectile",power:1.5,speed:50,color:9315498},{name:"독 바르기",lv:25,mp:12,cd:22,type:"buff",atkPct:20,dur:10,color:8172354},{name:"연속 베기",lv:30,mp:12,cd:5,type:"melee",power:1.2,hits:3,arc:Math.PI*.8,color:6174129},{name:"그늘 걸음",lv:35,mp:15,cd:22,type:"buff",speedPct:25,cdPct:20,dur:8,color:4545124},{name:"질풍 걸음",lv:40,mp:15,cd:25,type:"buff",speedPct:30,cdPct:30,dur:10,color:2541274},{name:"수리검 난사",lv:45,mp:20,cd:7,type:"projectile",power:1,count:3,spread:.35,speed:52,color:8280002},{name:"맹독 살포",lv:50,mp:20,cd:9,type:"nova",power:1.8,radius:6,color:10275941},{name:"급소 찌르기",lv:55,mp:22,cd:8,type:"melee",power:3,arc:Math.PI*.3,color:3218322},{name:"암살의 기습",lv:60,mp:18,cd:8,type:"melee",power:3.2,arc:Math.PI*.35,color:4854924},{name:"함정 설치",lv:65,mp:25,cd:10,type:"nova",power:1.8,radius:5,color:6953882},{name:"그림자 은신",lv:70,mp:25,cd:40,type:"buff",dmgRed:40,speedPct:20,dur:12,color:6381921},{name:"섬광탄",lv:75,mp:28,cd:9,type:"nova",power:1.5,radius:6,color:16772696},{name:"연속 투척",lv:80,mp:30,cd:10,type:"projectile",power:.9,count:5,spread:.5,speed:48,color:9795021},{name:"무형검",lv:85,mp:40,cd:9,type:"projectile",power:3,pierce:!0,speed:55,color:11766015},{name:"달빛 베기",lv:90,mp:40,cd:12,type:"melee",power:2.8,arc:Math.PI*2,color:14737632},{name:"암흑연살",lv:95,mp:55,cd:14,type:"nova",power:3.8,radius:8,color:3218322},{name:"그림자 처형",lv:100,mp:60,cd:40,type:"nova",power:4.8,radius:10,color:4849778}]},mage:{key:"mage",name:"마법사",color:2001125,css:"#1E88E5",emblem:"🔮",desc:"지식이 곧 무기, 원소의 지배자",base:{str:2,dex:4,int:9},growth:{str:.5,dex:1,int:2},mainStat:"int",spell:!0,weapon:"staff",skills:[{name:"마력 감지",lv:5,mp:5,cd:20,type:"buff",atkPct:12,dur:10,color:8565247},{name:"마법 화살",lv:10,mp:4,cd:1.5,type:"projectile",power:1.7,speed:42,color:5227511},{name:"화염 작렬",lv:15,mp:8,cd:2.5,type:"projectile",power:1.5,speed:44,color:16747109},{name:"파이어볼",lv:20,mp:10,cd:3,type:"projectile",power:2,speed:38,blast:3,color:16740419},{name:"서리 감옥",lv:25,mp:14,cd:5,type:"nova",power:1.7,radius:4,color:11789820},{name:"얼음 참격",lv:30,mp:12,cd:4,type:"projectile",power:1.8,speed:44,pierce:!0,color:8508666},{name:"전하 축적",lv:35,mp:18,cd:25,type:"buff",atkPct:20,dur:10,color:16773494},{name:"마나 방어막",lv:40,mp:20,cd:35,type:"buff",dmgRed:40,dur:12,color:3754411},{name:"화염 폭풍",lv:45,mp:24,cd:8,type:"nova",power:2.4,radius:8,color:16740419},{name:"번개 호출",lv:50,mp:22,cd:7,type:"nova",power:2.4,radius:5,color:16771899},{name:"절대영도",lv:55,mp:30,cd:10,type:"nova",power:2.8,radius:10,color:4244735},{name:"얼음 폭풍",lv:60,mp:28,cd:9,type:"nova",power:2.2,radius:7,color:5227511},{name:"뇌신의 화살",lv:65,mp:32,cd:6,type:"projectile",power:2.8,speed:55,pierce:!0,color:16777099},{name:"유성 낙하",lv:70,mp:40,cd:15,type:"nova",power:3.5,radius:9,color:16732754},{name:"중력 붕괴",lv:75,mp:45,cd:12,type:"nova",power:3.4,radius:11,color:8146431},{name:"연쇄 번개",lv:80,mp:35,cd:8,type:"projectile",power:1.1,count:4,spread:.4,speed:55,color:16766784},{name:"시간 왜곡",lv:85,mp:45,cd:45,type:"buff",cdPct:40,dmgRed:20,dur:10,color:8445674},{name:"아케인 폭풍",lv:90,mp:45,cd:10,type:"melee",power:3,arc:Math.PI*2,spell:!0,color:11766015},{name:"오더 스톰",lv:95,mp:60,cd:14,type:"nova",power:4.5,radius:12,color:5467646},{name:"메테오 스트라이크",lv:100,mp:80,cd:40,type:"nova",power:5.2,radius:14,color:16739904}]},priest:{key:"priest",name:"성직자",color:16361509,css:"#F9A825",emblem:"✨",desc:"빛으로 싸우고 치유하는 신의 대리인",base:{str:5,dex:3,int:8},growth:{str:1,dex:.5,int:1.5},mainStat:"int",spell:!0,weapon:"staff",skills:[{name:"가호",lv:5,mp:6,cd:20,type:"buff",regen:3,dur:15,color:16774557},{name:"성광 타격",lv:10,mp:5,cd:2,type:"projectile",power:1.6,speed:40,color:16766287},{name:"성수 세례",lv:15,mp:9,cd:2.5,type:"projectile",power:1.5,speed:42,color:11789820},{name:"치유의 빛",lv:20,mp:12,cd:6,type:"heal",healPct:25,color:16774557},{name:"치유의 손길",lv:25,mp:10,cd:4,type:"heal",healPct:15,color:15134364},{name:"신성한 원",lv:30,mp:15,cd:6,type:"nova",power:1.8,radius:5,healPct:10,color:16772275},{name:"성인의 유대",lv:35,mp:18,cd:28,type:"buff",atkPct:15,regen:4,dur:12,color:16766287},{name:"축복",lv:40,mp:18,cd:30,type:"buff",atkPct:25,regen:3,dur:15,color:16761095},{name:"심판의 망치",lv:45,mp:22,cd:7,type:"melee",power:2.6,arc:Math.PI*.6,color:16763432},{name:"성수 폭발",lv:50,mp:24,cd:9,type:"nova",power:2.3,radius:7,color:11789820},{name:"은총의 원",lv:55,mp:26,cd:8,type:"nova",power:2.2,radius:6,healPct:12,color:16775393},{name:"정화의 불꽃",lv:60,mp:20,cd:5,type:"projectile",power:2.1,speed:43,pierce:!0,color:16772696},{name:"빛의 사슬",lv:65,mp:28,cd:8,type:"projectile",power:1.2,count:3,spread:.35,speed:48,color:16773494},{name:"대기도",lv:70,mp:35,cd:25,type:"heal",healPct:60,color:8445674},{name:"천국의 문",lv:75,mp:45,cd:12,type:"nova",power:3.2,radius:10,color:16777215},{name:"천벌",lv:80,mp:40,cd:12,type:"nova",power:3.2,radius:9,color:16448250},{name:"순교자의 의지",lv:85,mp:45,cd:50,type:"buff",dmgRed:45,regen:6,dur:12,color:16757504},{name:"수호의 성역",lv:90,mp:45,cd:45,type:"buff",dmgRed:50,regen:5,dur:15,color:16761095},{name:"대천사의 강림",lv:95,mp:65,cd:30,type:"nova",power:4.6,radius:12,healPct:30,color:16772275},{name:"심판의 날",lv:100,mp:80,cd:40,type:"nova",power:5,radius:13,color:16777215}]},merchant:{key:"merchant",name:"상인",color:3050327,css:"#2E8B57",emblem:"💰",desc:"판매로 성장하는 금융의 실무자 — 판매마다 경험치!",base:{str:4,dex:5,int:6},growth:{str:1,dex:1,int:1.2},mainStat:"int",spell:!0,weapon:"pouch",perks:{buyDiscount:.2,sellBonus:.5,sellXp:.8,killXpMult:.5},skills:[{name:"호객 행위",lv:5,mp:4,cd:2,type:"nova",power:1.2,radius:4,color:10868391},{name:"동전 던지기",lv:10,mp:4,cd:1.8,type:"projectile",power:1.6,speed:46,color:16766287},{name:"장사 수완",lv:15,mp:10,cd:25,type:"buff",atkPct:15,cdPct:20,dur:12,color:8505220},{name:"값 싸게 던지기",lv:20,mp:12,cd:5,type:"projectile",power:.9,count:3,spread:.4,speed:48,color:16758605},{name:"계약 이행",lv:25,mp:14,cd:4,type:"melee",power:1.8,arc:Math.PI*.6,color:6732650},{name:"품절 선전",lv:30,mp:14,cd:22,type:"buff",speedPct:25,dur:10,color:5093036},{name:"폭풍 마케팅",lv:35,mp:20,cd:8,type:"nova",power:2,radius:6,color:6732650},{name:"후원 계약",lv:40,mp:20,cd:30,type:"buff",atkPct:20,regen:4,dur:15,color:16766287},{name:"부메랑 계약서",lv:45,mp:22,cd:6,type:"projectile",power:2.2,speed:44,pierce:!0,color:15134364},{name:"물량 공세",lv:50,mp:26,cd:9,type:"projectile",power:.8,count:5,spread:.5,speed:50,color:16764032},{name:"적자 처리",lv:55,mp:26,cd:9,type:"nova",power:2.6,radius:8,color:15702682},{name:"황금 단련",lv:60,mp:28,cd:30,type:"buff",atkPct:30,dur:12,color:16766720},{name:"명품 투척",lv:65,mp:34,cd:7,type:"projectile",power:3.5,speed:50,blast:3,color:16766720},{name:"독점 계약",lv:70,mp:36,cd:10,type:"nova",power:3,radius:9,taunt:!0,color:3706428},{name:"제왕의 탁자",lv:75,mp:35,cd:22,type:"heal",healPct:40,color:12968357},{name:"특매 전선",lv:80,mp:40,cd:8,type:"projectile",power:3.2,speed:52,pierce:!0,color:16769154},{name:"시세 조작",lv:85,mp:45,cd:40,type:"buff",atkPct:45,cdPct:30,dur:12,color:16757504},{name:"파산 선언",lv:90,mp:50,cd:12,type:"nova",power:4.2,radius:11,color:13840175},{name:"블랙 프라이데이",lv:95,mp:60,cd:14,type:"nova",power:4.8,radius:12,color:1793568},{name:"월드 와이드 셀즈",lv:100,mp:80,cd:40,type:"nova",power:5.5,radius:14,healPct:20,color:16766720}]}};function Ua(i){return i<25?{gold:30+i*6,item:"슬라임 젤",count:3}:i<35?{gold:30+i*6,item:"박쥐 날개",count:4}:i<45?{gold:30+i*6,item:"늑대 이빨",count:4}:i<65?{gold:30+i*6,item:"고블린 귀",count:5}:i<85?{gold:30+i*6,item:"오크 손톱",count:6}:{gold:30+i*6,item:"골렘 결정",count:2}}function yo(i,t,e){return(We[i]?.skills||[]).filter(n=>n.lv<=t&&!e.includes(n.name))}const tu=100;function co(i){return Math.pow(2,i-1)}function rv(i,t){const e=We[i],n=t-1;return{str:Math.round((e.base.str+e.growth.str*n)*10)/10,dex:Math.round((e.base.dex+e.growth.dex*n)*10)/10,int:Math.round((e.base.int+e.growth.int*n)*10)/10}}function sv(i){const t={str:0,dex:0,int:0,hp:0,mp:0,speedPct:0};for(const e of Object.keys(i||{})){const n=i[e];if(n&&!(typeof n.dur=="number"&&n.dur<=0))for(const[r,s]of Object.entries(n.bonus||{}))r in t?t[r]+=s:t[r]=s}return t}function ov(i,t,e){const n=We[i],r=rv(i,t),s=sv(e),a=r.str+s.str,o=r.dex+s.dex,l=r.int+s.int;return{...r,str:a,dex:o,int:l,maxHp:Math.round(60+a*6+s.hp),maxMp:Math.round(40+l*4+s.mp),atk:10+a*1.5+(s.atk||0),spellPower:10+l*1.5+(s.atk||0),critPct:Math.min(40,o*.4),cdMult:Math.max(.6,1-o*.006),speedMult:1+Math.min(.4,o*.003)+(s.speedPct||0)/100,mainAtk:n.spell?10+l*1.5:10+a*1.5}}const av=[{key:"common",name:"일반",color:12566463,css:"#BFBFBF",mult:1,maxDur:40,value:40},{key:"magic",name:"매직",color:5020648,css:"#4C9BE8",mult:1.3,maxDur:60,value:100},{key:"rare",name:"레어",color:16769356,css:"#FFE14C",mult:1.6,maxDur:90,value:220},{key:"unique",name:"유니크",color:13131007,css:"#C85CFF",mult:2,maxDur:130,value:460},{key:"legend",name:"레전드",color:16747546,css:"#FF8C1A",mult:2.5,maxDur:180,value:900}],lv={head:"머리",chest:"가슴",arms:"팔",legs:"다리",belt:"허리띠",accessory:"악세사리"},lh={head:{name:"투구",bonus:{str:2}},chest:{name:"갑옷",bonus:{str:1,hp:12}},arms:{name:"장갑",bonus:{dex:2}},legs:{name:"각반",bonus:{dex:1,hp:4}},belt:{name:"허리띠",bonus:{hp:6}},accessory:{name:"인장",bonus:{int:2}}},cv=(i,t)=>{const e={};for(const[n,r]of Object.entries(i))e[n]=Math.max(1,Math.round(r*t));return e};function ar(i,t){const e=av[Math.max(0,Math.min(4,t))],n=lh[i];return{id:`${i}_r${t+1}`,name:`${e.name} ${n.name}`,slot:i,rarity:t+1,rarityName:e.name,css:e.css,color:e.color,bonus:cv(n.bonus,e.mult),maxDur:e.maxDur,dur:e.maxDur,value:e.value,sell:Math.round(e.value/2)}}const sl={};for(let i=0;i<5;i++)for(const t of Object.keys(lh)){const e=ar(t,i);sl[e.id]=e}const Ti=sl,uv=Object.values(sl),eu={hp:{id:"potion_hp",name:"HP 물약",price:40,sell:15,usable:"hp",desc:"HP 50% 즉시 회복"},mp:{id:"potion_mp",name:"MP 물약",price:40,sell:15,usable:"mp",desc:"MP 50% 즉시 회복"}},hv={jelly:{id:"jelly",name:"슬라임 젤",sell:20,misc:!0}};function dv(i){if(!i.bonus)return"";const t={str:"힘",dex:"민",int:"지",hp:"HP",mp:"MP",speedPct:"이속%",atk:"공격"};return Object.entries(i.bonus).map(([e,n])=>`${t[e]||e}+${n}`).join(" ")}function fv(i){const t=i.reduce((n,[,r])=>n+r,0);let e=Math.random()*t;for(const[n,r]of i)if(e-=r,e<=0)return n;return 0}const js={thorvald:{name:"토르발드의 대장간",stock:()=>[ar("head",0),ar("arms",0),ar("legs",1),ar("chest",1)],repair:!0},marta:{name:"마르타의 물약상점",stock:()=>[{...eu.hp},{...eu.mp}],repair:!1}},ch={slime:{key:"slime",name:"슬라임",shape:"slime",level:1,hp:2,xp:1,contact:1,speed:1.2,aggroRange:0,color:58998,scale:1,sight:0,gold:[5,10],equipDrop:.15,rarityW:[[0,80],[1,20]],jelly:.5,mat:{name:"슬라임 젤",chance:.4},zones:[{x:-110,z:110,r:60},{x:110,z:160,r:60},{x:40,z:-140,r:60}],counts:[5,4,4]},wolf:{key:"wolf",name:"늑대",shape:"wolf",level:3,hp:3,xp:2,contact:2,speed:3.5,aggroRange:0,color:12531212,scale:1,sight:14,gold:[15,25],equipDrop:.15,rarityW:[[0,80],[1,20]],mat:{name:"늑대 이빨",chance:.6},zones:[{x:150,z:30,r:55},{x:260,z:90,r:55}],counts:[5,4]},bat:{key:"bat",name:"박쥐",shape:"bat",level:5,hp:2,xp:4,contact:1,speed:5,aggroRange:0,color:6111287,scale:1,sight:12,flying:!0,gold:[10,20],equipDrop:.15,rarityW:[[0,70],[1,30]],mat:{name:"박쥐 날개",chance:.6},zones:[{x:-60,z:210,r:80},{x:60,z:230,r:80}],counts:[6,5]},goblin:{key:"goblin",name:"고블린",shape:"goblin",level:8,hp:8,xp:16,contact:3,speed:2.2,aggroRange:0,color:8172354,scale:1,sight:12,gold:[30,50],equipDrop:.35,rarityW:[[0,40],[1,40],[2,20]],mat:{name:"고블린 귀",chance:.6},zones:[{x:-290,z:0,r:65},{x:-180,z:-120,r:65}],counts:[6,5]},orc:{key:"orc",name:"오크 전사",shape:"orc",level:15,hp:16,xp:64,contact:5,speed:1.6,aggroRange:0,color:3369246,scale:1.4,sight:10,gold:[60,100],equipDrop:.35,rarityW:[[0,40],[1,40],[2,20]],mat:{name:"오크 손톱",chance:.6},zones:[{x:0,z:-290,r:70},{x:-150,z:-260,r:70}],counts:[5,4]},golem:{key:"golem",name:"돌 골렘",shape:"golem",level:30,hp:40,xp:256,contact:8,speed:.8,aggroRange:0,color:7901340,scale:2,sight:8,gold:[200,400],equipDrop:.6,rarityW:[[1,35],[2,40],[3,20],[4,5]],mat:{name:"골렘 결정",chance:.5},zones:[{x:290,z:290,r:55},{x:180,z:340,r:55}],counts:[3,2]}},uh=[];for(const i of Object.values(ch))i.zones.forEach((t,e)=>{const n=i.counts[e]||3;for(let r=0;r<n;r++)uh.push({type:i.key,zone:t,index:r,count:n})});const pv=[{id:"village_slime",npc:"marta",type:"kill",target:"slime",title:"마을 의뢰: 슬라임 퇴치",goal:3,rewardGold:100,rewardItem:null,intro:"남쪽에 슬라임이 넘쳐서 밭을 망치고 있어요. 3마리만 잡아주시면 젤은 제가 사겠습니다!",outro:"덕분에 밭이 살았어요. 이건 값진 보수예요!"},{id:"west_wolf",npc:"lorenzo",type:"kill",target:"wolf",title:"동쪽 늑대 소굴",goal:3,rewardGold:200,rewardItem:"head_r3",intro:"동쪽 상인길 늑대들이 장작 마차를 덮쳤어. 3마리만 정리하자! 좋은 투구가 하나 있어.",outro:"역시 형! 투구 받고 다음엔 같이 나가자."},{id:"bat_cave",npc:"lorenzo",type:"kill",target:"bat",title:"박쥐 소굴 정리",goal:4,rewardGold:300,rewardItem:"accessory_r2",intro:"남쪽 숲 박쥐들이 여관 지붕을 갉아먹네. 4마리만 잡아줘. 견본 반지가 하나 있어.",outro:"고생했어! 이 반지, 은행 창고에서 나온 물건이야."},{id:"jelly_collect",npc:"marta",type:"collect",target:"슬라임 젤",title:"젤 수집 의뢰",goal:3,rewardGold:150,rewardItem:null,intro:"신선한 슬라임 젤 3개만 모아다 주세요! 회복 물약 재료라서요.",outro:"오, 젤이 반짝반짝하네요! 약속의 보수예요."},{id:"potion_lab",npc:"marta",type:"collect",target:"고블린 귀",title:"고급 물약 실험",goal:3,rewardGold:350,rewardItem:"belt_r3",intro:"새 물약 실험에 고블린 귀가 필요해요. 3개만... 미안해요, 이상한 재료죠? 대신 좋은 허리띠 드릴게요!",outro:"완성됐어요! 이 허리띠, 제 손으로 가죽 매듭까지 했어요."},{id:"ledger_wings",npc:"ugo",type:"collect",target:"박쥐 날개",title:"장부의 증거",goal:3,rewardGold:250,rewardItem:null,intro:"은행 지점 간 서신이 박쥐에게 털렸습니다. 날개 3개를 가져오면 손실 보고서를 덮을 수 있어요.",outro:"훌륭합니다. 장부는 기억하죠 — 당신에게 은혜 하나 짚어두겠습니다."}],mv=[],gv=[{id:"m1",chapter:1,npc:"giovanni",type:"kill",target:"slime",goal:3,title:"1장. 은행가의 아들",intro:"코시모, 남쪽 밭길에 슬라임들이 쏟아져 상인들이 짐을 버리고 도망친다네. 메디치 은행의 이름을 걸고 길을 열어다오.",outro:"잘했다. 보았나? 사람들이 다시 길을 다닌다 — 이것이 은행의 힘이다.",rewardGold:100,rewardItem:null,nextHint:"팔라초로 돌아가 아버지에게 보고하세요"},{id:"m2",chapter:2,npc:"giovanni",type:"kill",target:"wolf",goal:3,title:"2장. 알비치의 그림자",intro:"동쪽 상인길에 늑대가 갑자기 나타났는데... 우고의 첩보로는 리날도 데리 알비치가 밀어 넣은 놈들이라네. 근거를 없애다오.",outro:"알비치는 뒤를 묻을 것이다. 조심하라, 아들. 피렌체에는 우리 가문이 필요하다.",rewardGold:200,rewardItem:"head_t2",nextHint:"대성당 공사장의 브루넬레스키를 찾아가세요"},{id:"m3",chapter:3,npc:"brunelleschi",type:"kill",target:"goblin",goal:5,title:"3장. 대성당의 철",intro:"코시모여! 철이 없으면 돔도 없어. 서쪽 철광산이 고블린들에게 점령당했다네. 다섯 마리만 쳐내다오 — 그러면 피렌체의 하늘을 바꿔보이겠어.",outro:"이 철로 산소 벨라의 돔을 올리겠어. 후세는 당신의 이름을 기억할 거야, 코시모.",rewardGold:300,rewardItem:"chest_t2",nextHint:"브루넬레스키에게 돌아가세요 — 아직 돌이 부족합니다"},{id:"m4",chapter:4,npc:"brunelleschi",type:"kill",target:"golem",goal:1,title:"4장. 겨울의 돌",intro:"마지막이다. 대리석 채석장이 설산의 돌 골렘에게 잠겼어. 그놈 하나만 부수면 — 피렌체의 하늘은 우리 거야.",outro:"하하! 봤나, 그 돔의 반짝임을! 이 도시의 하늘을 바꾼 건 당신이오, 코시모.",rewardGold:500,rewardItem:"accessory_r4",nextHint:"광장의 루크레치아를 찾아가세요"},{id:"m5",chapter:5,npc:"lucrezia",type:"level",target:10,goal:10,title:"5장. 피렌체의 아침",intro:"당신은 이제 은행가의 아들이 아니라, 이 도시의 얼굴이에요. 스스로를 단련해서 10레벨에 이르러 보세요. 그 모습을 보여주신다면... 피렌체의 아침이 밝을 거예요.",outro:"피렌체의 아침이 밝았어요, 코시모. 당신이 이 도시의 주인입니다 — 그리고 저의 전부예요.",rewardGold:1e3,rewardItem:"legs_r5",nextHint:null}];class _v{constructor(t){this.quests=pv.map(e=>({...e,count:0,state:mv.includes(e.id)?"active":"offered"})),this.onUpdate=t||(()=>{})}quest(t){return this.quests.find(e=>e.id===t)}accept(t){const e=this.quest(t);return e&&e.state==="offered"?(e.state="active",this.onUpdate(),e):null}turnIn(t){const e=this.quest(t);return e&&e.state==="completed"?(e.state="done",this.onUpdate(),e):null}_markReportable(){const t=[];return this.quests.forEach(e=>{e.state==="active"&&e.count>=e.goal&&(e.state="completed",t.push(e))}),t.length&&this.onUpdate(),t}addKill(t){return this.quests.forEach(e=>{e.state==="active"&&e.type==="kill"&&e.target===t&&(e.count=Math.min(e.goal,e.count+1))}),this._markReportable()}updateCollect(t){return this.quests.forEach(e=>{e.state==="active"&&e.type==="collect"&&(e.count=Math.min(e.goal,t[e.target]||0))}),this._markReportable()}checkLevel(t){return this.quests.forEach(e=>{e.state==="active"&&e.type==="level"&&(e.count=Math.min(e.goal,t))}),this._markReportable()}getActiveText(){const t=this.quests.filter(e=>e.state==="active"||e.state==="completed");return t.length?t.map(e=>`${e.title} (${e.count}/${e.goal})${e.state==="completed"?" 보고!":""}`).join(" · "):"수락한 의뢰가 없습니다 — NPC에게 말을 걸어보세요"}render(){return this.quests.filter(e=>e.state!=="offered"&&e.state!=="done").map(e=>{let n="",r="";return e.state==="completed"&&(n=' style="border-color:#FFD54F;color:#FFE082;"',r=' <span style="color:#FFD54F;">▶ 보고!</span>'),`<div class="slot clickable" data-qid="${e.id}"${n}>${e.title} (${e.count}/${e.goal})${r}</div>`}).join("")||'<div class="slot" style="color:#666;">아직 수락한 의뢰 없음 — NPC에게 E키 대화</div>'}}let vn=null,di=null,Dn=null,fi=null,zr=!1;const je={},vv=[{urls:"stun:stun.l.google.com:19302"}];let ye={};function xv(i={}){ye=i;const t=document.getElementById("participants");function e(f,h,x,_,M=!0){const L=document.createElement("div");L.className="pwrap";const T=document.createElement("video");T.srcObject=h,T.autoplay=!0,T.playsInline=!0,T.muted=M,L.appendChild(T);const A=document.createElement("div");return A.className="pid",A.textContent=x||f.slice(0,4),L.appendChild(A),(_||t).appendChild(L),n(L),r(L),{wrap:L,video:T}}function n(f){let h,x,_,M,L=!1;f.addEventListener("mousedown",T=>{T.target.tagName!=="VIDEO"&&(L=!0,h=T.clientX,x=T.clientY,_=f.offsetLeft,M=f.offsetTop,f.style.cursor="grabbing",T.preventDefault())}),window.addEventListener("mousemove",T=>{L&&(f.style.left=_+T.clientX-h+"px",f.style.top=M+T.clientY-x+"px",f.style.right="auto",f.style.bottom="auto")}),window.addEventListener("mouseup",()=>{L&&(L=!1,f.style.cursor="grab")})}function r(f){const h=document.createElement("div");h.className="resize",f.appendChild(h);let x,_,M,L,T=!1;h.addEventListener("mousedown",A=>{T=!0,x=A.clientX,_=A.clientY,M=f.offsetWidth,L=f.offsetHeight,A.preventDefault(),A.stopPropagation()}),window.addEventListener("mousemove",A=>{T&&(f.style.width=Math.max(120,M+A.clientX-x)+"px",f.style.height=Math.max(80,L+A.clientY-_)+"px")}),window.addEventListener("mouseup",()=>{T=!1})}function s(){fi||!di||!Dn||(fi=e(di,Dn,"나"))}const a=location.protocol==="https:"?"wss:":"ws:",o=location.port==="5173"||location.port==="4173"?`${location.hostname}:8080`:location.host;vn=new WebSocket(`${a}//${o}/ws`),vn.onopen=()=>vn.send(JSON.stringify({type:"join"})),vn.onmessage=async f=>{let h;try{h=JSON.parse(f.data)}catch{return}if(h.type==="full")te("서버 정원(30명)이 가득 찼습니다. 잠시 후 다시 시도하세요."),ye.onFull&&ye.onFull();else if(h.type==="welcome"){di=h.id;const x=(h.videoPeers||[]).length;te(`접속 완료 — 내 ID ${di.slice(0,4)} | 월드 ${h.peers.length}명 | 회의 중 ${x}명`),(h.peers||[]).forEach(_=>ye.onPeerJoin&&ye.onPeerJoin(_.id,_.cls,_.lv,_.g,_.name)),ye.onReady&&ye.onReady(di)}else if(h.type==="join")te(`${h.id.slice(0,4)}님이 입장했습니다.`),ye.onPeerJoin&&ye.onPeerJoin(h.id,h.cls,h.lv,h.g,h.name);else if(h.type==="meta")ye.onPeerMeta&&ye.onPeerMeta(h.id,h.cls,h.lv,h.g,h.name);else if(h.type==="leave")te(`${h.id.slice(0,4)}님이 퇴장했습니다.`),ca(h.id),ye.onPeerLeave&&ye.onPeerLeave(h.id);else if(h.type==="chat")g(h.name||h.id,h.text);else if(h.type==="pos")ye.onPeerMove&&ye.onPeerMove(h.id,h.x,h.z,h.ry);else if(h.type==="fx")ye.onPeerFx&&ye.onPeerFx(h.id,h.skill,h.x,h.z,h.dirX,h.dirZ);else if(h.type==="video_member")h.in?(te(`${h.id.slice(0,4)}님이 회의에 참가했습니다.`),ye.onVideoMemberJoin&&ye.onVideoMemberJoin(h.id),zr&&await wv(h.id)):(te(`${h.id.slice(0,4)}님이 회의를 나갔습니다.`),ca(h.id),ye.onVideoMemberLeave&&ye.onVideoMemberLeave(h.id));else if(h.from&&h.from!==di){const x=je[h.from];if(!x)return;if(h.type==="offer"){await x.pc.setRemoteDescription(h.sdp);const _=await x.pc.createAnswer();await x.pc.setLocalDescription(_),On({type:"answer",sdp:x.pc.localDescription,to:h.from})}else if(h.type==="answer")x.pc.signalingState!=="stable"&&await x.pc.setRemoteDescription(h.sdp).catch(()=>{});else if(h.type==="ice"&&h.candidate)try{await x.pc.addIceCandidate(h.candidate)}catch{}}};const l=document.getElementById("meetingBtn");l&&l.addEventListener("click",async()=>{if(zr)c();else{try{Dn=await navigator.mediaDevices.getUserMedia({video:!0,audio:!0})}catch{te("카메라/마이크를 사용할 수 없습니다. 권한을 확인하세요.");return}zr=!0,On({type:"video_join"}),s(),l.textContent="회의 나가기",te("회의 룸에 참가했습니다. (화상·마이크·화면공유 활성)")}});function c(){zr=!1,On({type:"video_leave"}),Dn&&(Dn.getTracks().forEach(h=>h.stop()),Dn=null),fi&&(fi.wrap.parentNode&&fi.wrap.parentNode.removeChild(fi.wrap),fi=null),Object.keys(je).forEach(h=>ca(h));const f=document.getElementById("meetingBtn");f&&(f.textContent="회의 참가"),te("회의 룸에서 나왔습니다.")}const u=document.getElementById("shareBtn");u&&u.addEventListener("click",async()=>{if(!zr){te("화면공유는 회의 참가 중에만 가능합니다.");return}try{const f=await navigator.mediaDevices.getDisplayMedia({video:!0}),h=document.getElementById("screenShareArea");h&&(h.innerHTML="");const x=e(di,f,"화면공유",h);for(const _ of Object.keys(je))f.getTracks().forEach(M=>{try{je[_].pc.addTrack(M,f)}catch{}});f.getTracks()[0].onended=()=>{x.wrap.parentNode&&x.wrap.parentNode.removeChild(x.wrap),h&&(h.innerHTML="")}}catch{}});const d=document.getElementById("chatbox"),p=document.getElementById("chatInput"),m=document.getElementById("chatSend");function g(f,h){const x=document.createElement("div");x.className="msg player",x.textContent=`[${f}] ${h}`,d.insertBefore(x,d.lastElementChild),d.scrollTop=d.scrollHeight}function v(){const f=p.value.trim();!f||!vn||vn.readyState!==1||(vn.send(JSON.stringify({type:"chat",text:f})),g(hh||"나",f),p.value="")}m.addEventListener("click",v),p.addEventListener("keydown",f=>{f.key==="Enter"&&v()})}function te(i){const t=document.getElementById("chatbox"),e=document.createElement("div");e.className="msg system",e.textContent=`* ${i}`,t.insertBefore(e,t.lastElementChild),t.scrollTop=t.scrollHeight}function On(i){vn&&vn.readyState===1&&vn.send(JSON.stringify(i))}function Mv(i,t,e){On({type:"pos",x:i,z:t,ry:e})}let hh="";function dh(i){hh=i,On({type:"meta",name:i})}function ol(i,t,e){On({type:"meta",cls:i,lv:t,g:e})}function yv(i,t,e,n,r){On({type:"fx",skill:i,x:t,z:e,dirX:n,dirZ:r})}function Sv(i){if(je[i])return je[i];const t=new RTCPeerConnection({iceServers:vv});return je[i]={pc:t,boxes:[]},t.onicecandidate=e=>{e.candidate&&On({type:"ice",candidate:e.candidate,to:i})},t.ontrack=e=>{const n=document.getElementById("participants"),r=Ev(n,i,e.streams[0]);je[i].boxes.push(r)},Dn&&Dn.getTracks().forEach(e=>t.addTrack(e,Dn)),je[i]}function Ev(i,t,e){const n=document.createElement("div");n.className="pwrap";const r=document.createElement("video");r.srcObject=e,r.autoplay=!0,r.playsInline=!0,r.muted=!1,n.appendChild(r);const s=document.createElement("div");return s.className="pid",s.textContent=t.slice(0,4),n.appendChild(s),i.appendChild(n),{wrap:n,video:r}}async function wv(i){const t=Sv(i),e=await t.pc.createOffer();await t.pc.setLocalDescription(e),On({type:"offer",sdp:t.pc.localDescription,to:i})}function ca(i){je[i]&&((je[i].boxes||[]).forEach(t=>{t.wrap&&t.wrap.parentNode&&t.wrap.parentNode.removeChild(t.wrap),t.video&&t.video.srcObject&&(t.video.srcObject.getTracks().forEach(e=>e.stop()),t.video.srcObject=null)}),je[i].pc&&je[i].pc.close(),delete je[i])}function wr(i,t,e=1){const n=document.createElement("canvas");n.width=n.height=i;const r=n.getContext("2d");t(r,i);const s=new Er(n);return s.colorSpace=Se,s.wrapS=s.wrapT=Yr,s.repeat.set(e,e),s}function br(){return wr(256,(i,t)=>{i.fillStyle="#8a8a86",i.fillRect(0,0,t,t);const e=4,n=t/e;for(let r=0;r<e;r++){const s=r%2*n;for(let a=-n;a<t;a+=n*1.6){const o=120+Math.random()*40;i.fillStyle=`rgb(${o},${o-4},${o-10})`,i.fillRect(a+s+3,r*n+3,n*1.6-6,n-6)}}i.strokeStyle="rgba(60,58,54,0.9)",i.lineWidth=3;for(let r=0;r<=e;r++)i.beginPath(),i.moveTo(0,r*n),i.lineTo(t,r*n),i.stroke()},2)}function bv(){return wr(256,(i,t)=>{i.fillStyle="#e8dcc2",i.fillRect(0,0,t,t);for(let r=0;r<260;r++)i.fillStyle=`rgba(190,170,130,${Math.random()*.25})`,i.beginPath(),i.arc(Math.random()*t,Math.random()*t,2+Math.random()*7,0,7),i.fill();const e="#5d4037";i.fillStyle=e;const n=14;[0,t-n].forEach(r=>{i.fillRect(r,0,n,t),i.fillRect(0,r,t,n)}),i.fillRect(0,t*.5-n/2,t,n),i.fillRect(0,t*.25-n/4,t,n/2),i.fillRect(0,t*.75-n/4,t,n/2),i.strokeStyle=e,i.lineWidth=10,i.beginPath(),i.moveTo(20,t*.52),i.lineTo(t-20,t-20),i.stroke(),i.beginPath(),i.moveTo(t-20,t*.52),i.lineTo(20,t-20),i.stroke()})}function fh(){return wr(256,(i,t)=>{i.fillStyle="#b89050",i.fillRect(0,0,t,t);for(let e=0;e<t;e+=8)i.fillStyle=`rgba(${140+Math.random()*60},${100+Math.random()*40},${40+Math.random()*30},0.7)`,i.fillRect(0,e,t,5),i.fillStyle="rgba(90,65,25,0.35)",i.fillRect(0,e+6,t,2);for(let e=0;e<130;e++){i.strokeStyle=`rgba(${180+Math.random()*60},${150+Math.random()*50},80,0.5)`,i.beginPath();const n=Math.random()*t,r=Math.random()*t;i.moveTo(n,r),i.lineTo(n+6,r+2),i.stroke()}},2)}function es(){return wr(256,(i,t)=>{i.fillStyle="#7a3b2e",i.fillRect(0,0,t,t);const e=32,n=26;for(let r=0;r<t;r+=n)for(let s=-e;s<t;s+=e){const a=r/n%2?e/2:0,o=i.createLinearGradient(s,r,s,r+n);o.addColorStop(0,"#9c5040"),o.addColorStop(1,"#5e2c22"),i.fillStyle=o,i.beginPath(),i.arc(s+a+e/2,r+n,e/2,Math.PI,0),i.fill()}},2)}function un(){return wr(128,(i,t)=>{i.fillStyle="#6d4c33",i.fillRect(0,0,t,t);for(let e=0;e<t;e+=16)i.fillStyle=`rgba(${90+Math.random()*40},${60+Math.random()*25},${35+Math.random()*15},0.8)`,i.fillRect(e+1,0,14,t),i.strokeStyle="rgba(40,25,12,0.5)",i.beginPath(),i.moveTo(e,0),i.lineTo(e,t),i.stroke()},2)}function Tv(i){return wr(128,(t,e)=>{t.fillStyle="#8a6a45",t.fillRect(0,0,e,e),t.strokeStyle="#4e342e",t.lineWidth=10,t.strokeRect(5,5,e-10,e-10),t.font="64px serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,e/2,e/2+4)})}function ph(i){const t=new Ae({color:2365970}),e=i.material.color.getHex();for(const s of[-.17,.17]){const a=new F(new Qt(.055,8,8),t);a.position.set(s,.06,.44),i.add(a)}const n=new F(new si(.05,.14,6),new fe({color:e,roughness:.7}));n.position.set(0,-.04,.5),n.rotation.x=Math.PI/2,i.add(n);const r=new F(new pt(.14,.03,.04),t);r.position.set(0,-.17,.44),i.add(r)}function Av(i,t){const e=t.color,n=new fe({color:e,roughness:.45,metalness:.35}),r=[];if(i==="head"){const s=new F(new Qt(.56,12,10,0,Math.PI*2,0,Math.PI*.55),n);s.position.y=3.02,s.castShadow=!0,r.push(s);const a=new F(new vr(.5,.06,8,16),n);a.rotation.x=Math.PI/2,a.position.y=2.98,r.push(a);const o=new F(new si(.1,.35,6),n);o.position.y=3.5,r.push(o)}else if(i==="chest"){const s=new F(new pt(1.14,1.5,.76),n);s.position.y=2,s.castShadow=!0,r.push(s);const a=new F(new vr(.4,.07,8,14),n);a.rotation.x=Math.PI/2,a.position.y=2.72,r.push(a)}else if(i==="arms")for(const s of[-.7,.7]){const a=new F(new jt(.26,.3,.85,8),n);a.position.set(s,2,0),a.castShadow=!0,r.push(a)}else if(i==="legs")for(const s of[-.3,.3]){const a=new F(new pt(.34,1,.34),n);a.position.set(s,.72,0),a.castShadow=!0,r.push(a)}else if(i==="belt"){const s=new F(new pt(.42,.34,.2),n);s.position.set(.25,1.5,.36),s.castShadow=!0,r.push(s)}else if(i==="accessory"){const s=new F(new Mo(.2),new fe({color:e,emissive:e,emissiveIntensity:.9,roughness:.2,metalness:.5}));s.position.y=3.95,r.push(s)}return r}function Cv(i,t,e="#FFD54F"){const n=new he,r=ut({map:un()}),s=new F(new jt(.09,.12,2.6,6),r);s.position.y=1.3,s.castShadow=!0,n.add(s);const a=document.createElement("canvas");a.width=512,a.height=64+t.length*52;const o=a.getContext("2d");o.fillStyle="#4e342e",o.fillRect(0,0,a.width,a.height),o.strokeStyle="#8a6a45",o.lineWidth=8,o.strokeRect(6,6,a.width-12,a.height-12),o.textAlign="left",o.font='bold 40px "Segoe UI", sans-serif',o.fillStyle=e,o.fillText(i,28,58),o.font='34px "Segoe UI", sans-serif',o.fillStyle="#efe2c8",t.forEach((u,d)=>o.fillText(u,28,112+d*52));const l=new Er(a);l.colorSpace=Se;const c=new F(new pt(2.4,a.height/200,.08),[r,r,r,r,new fe({map:l,roughness:.85}),r]);return c.position.y=2.5,c.castShadow=!0,n.add(c),n}const ut=i=>new fe(i);function Rv({w:i=6,d:t=5,wallH:e=3,roof:n="thatch",wallColor:r="#e8dcc2",emblem:s=null,stone:a=!1}){const o=new he,l=br(),c=new F(new pt(i+.8,1,t+.8),ut({map:l,roughness:.95}));c.position.y=.5,c.castShadow=!0,c.receiveShadow=!0,o.add(c);const u=ut(a?{map:l,roughness:.95}:{map:bv(),color:new Yt(r),roughness:.85}),d=new F(new pt(i,e,t),u);d.position.y=1+e/2,d.castShadow=!0,d.receiveShadow=!0,o.add(d);const p=new eh;p.moveTo(-i/2,0),p.lineTo(i/2,0),p.lineTo(0,1.8),p.closePath();const m=new nl(p),g=ut({color:a?10132116:15260866,roughness:.9}),v=new F(m,g);v.position.set(0,1+e,-t/2+.02),o.add(v);const f=new F(m,g);f.position.set(0,1+e,t/2-.02),f.rotation.y=Math.PI,o.add(f);const h=Math.hypot(i/2+.5,1.8)+.3,x=ut({map:n==="tile"?es():fh(),roughness:.95});for(const N of[-1,1]){const y=new F(new pt(h,.14,t+.9),x);y.position.set(N*(i/4+.12),1+e+.9,0),y.rotation.z=-N*Math.atan2(1.8,i/2+.5),y.castShadow=!0,o.add(y)}const _=new F(new jt(.12,.12,t+.9,6),ut({color:5125166}));_.rotation.x=Math.PI/2,_.position.set(0,1+e+1.82,0),o.add(_);const M=new F(new pt(.7,1.6,.7),ut({map:l}));M.position.set(i/4,1+e+1.7,-t/4),M.castShadow=!0,o.add(M);const L=new F(new pt(1.1,2,.1),ut({map:un(),roughness:.9}));L.position.set(0,2,t/2+.06),o.add(L);const T=new F(new jt(.55,.55,.1,12,1,!1,0,Math.PI),ut({color:5125166}));T.rotation.x=Math.PI/2,T.rotation.y=Math.PI/2,T.position.set(0,3,t/2+.06),o.add(T);const A=ut({color:2503224,emissive:16758605,emissiveIntensity:.25,roughness:.3});for(const N of[-i/3,i/3]){const y=new F(new pt(.8,.8,.1),A);y.position.set(N,2.6,t/2+.06),o.add(y);const b=new F(new pt(1,1,.08),ut({map:un()}));b.position.set(N,2.6,t/2+.03),o.add(b)}if(s){const N=new F(new jt(.06,.06,2.2,6),ut({map:un()}));N.position.set(i/2+.7,2.6,t/2+.5),o.add(N);const y=new F(new pt(.9,.9,.06),ut({map:Tv(s)}));y.position.set(i/2+.7,3.3,t/2+.5),o.add(y)}return o}function Pv(){const i=new he,t=br(),e=new F(new pt(5,4.5,7),ut({map:t}));e.position.y=1+2.25,e.castShadow=!0,i.add(e);const n=Math.hypot(5/2+.3,2.2);for(const u of[-1,1]){const d=new F(new pt(n,.15,7.8),ut({map:es()}));d.position.set(u*1.25,1+4.5+1.1,0),d.rotation.z=-u*Math.atan2(2.2,2.5),d.castShadow=!0,i.add(d)}const r=new F(new pt(2.2,7,2.2),ut({map:t}));r.position.set(0,1+3.5,-3.2),r.castShadow=!0,i.add(r);const s=new F(new si(1.7,2.6,4),ut({map:es()}));s.position.set(0,8+1.3,-3.2),s.rotation.y=Math.PI/4,s.castShadow=!0,i.add(s);const a=new F(new pt(.14,1,.14),ut({color:16766287,metalness:.6}));a.position.set(0,11,-3.2),i.add(a);const o=new F(new pt(.6,.14,.14),ut({color:16766287,metalness:.6}));o.position.set(0,8+3.1,-3.2),i.add(o);const l=ut({color:6056896,emissive:7964363,emissiveIntensity:.5,roughness:.2}),c=new F(new Sn(.8,16),l);c.position.set(0,3.6,3.53),i.add(c);for(const u of[-1.6,1.6]){const d=new F(new pt(.7,1.6,.1),l);d.position.set(u,2.6,3.53),i.add(d)}return i}function Lv(){const i=new he,t=br(),e=new F(new jt(1.2,1.3,1,12,1,!0),ut({map:t,side:be}));e.position.y=.5,i.add(e);const n=new F(new Sn(1.1,16),ut({color:1994664,roughness:.1,metalness:.3}));n.rotation.x=-Math.PI/2,n.position.y=.7,i.add(n);for(const a of[-1,1]){const o=new F(new jt(.09,.09,2.4,6),ut({map:un()}));o.position.set(a*1,1.7,0),i.add(o)}const r=Math.hypot(1.4,.7);for(const a of[-1,1]){const o=new F(new pt(r,.1,2.4),ut({map:fh()}));o.position.set(a*.7,3.05,0),o.rotation.z=-a*Math.atan2(.7,1.4),i.add(o)}const s=new F(new jt(.06,.06,2,6),ut({map:un()}));return s.rotation.x=Math.PI/2,s.position.y=2.4,i.add(s),i}const mh=[];function Dv(){const i=new he,t=new F(new jt(.08,.11,2.6,6),ut({map:un()}));t.position.y=1.3,t.castShadow=!0,i.add(t);const e=new F(new Qt(.22,8,8),new Ae({color:16757504}));e.position.y=2.75,i.add(e);const n=new F_(16750592,8,16);return n.position.y=2.9,i.add(n),mh.push({light:n,flame:e,seed:Math.random()*10}),i}function Iv(){const i=new he,t=new F(new jt(.09,.12,5.2,6),ut({map:un()}));t.position.y=2.6,t.castShadow=!0,i.add(t);const e=new F(new ri(1.1,2),ut({color:12000284,side:be,roughness:.8}));e.position.set(.57,4.1,0),i.add(e);const n=new F(new Sn(.3,16),ut({color:16766287,side:be}));return n.position.set(.58,4.35,.01),i.add(n),i.userData.cloth=e,i}function Fv(){const i=new he,t=ut({map:un()});for(const e of[-.9,.9]){const n=new F(new pt(.16,1.1,.16),t);n.position.set(e,.55,0),n.castShadow=!0,i.add(n)}for(const e of[.45,.85]){const n=new F(new pt(2,.1,.08),t);n.position.set(0,e,0),n.castShadow=!0,i.add(n)}return i}function Uv(i){const t=new he,e=ut({color:6111287,roughness:.95}),n=2.2+Math.random()*1.2,r=new F(new jt(.22,.42,n,6),e);if(r.position.y=n/2,r.castShadow=!0,t.add(r),i==="pine"){const s=ut({color:3038516,roughness:.9});for(let a=0;a<3;a++){const o=new F(new si(1.7-a*.42,1.6,8),s);o.position.y=n+.4+a*1,o.castShadow=!0,t.add(o)}}else{const s=ut({color:3046706,roughness:.9});for(let a=0;a<3;a++){const o=new F(new Qt(1.1+Math.random()*.6,8,6),s);o.position.set((Math.random()-.5)*1.4,n+.7+(Math.random()-.3),(Math.random()-.5)*1.4),o.castShadow=!0,t.add(o)}}return t}function Nv(){const i=.5+Math.random()*1.2,t=new F(new el(i,0),ut({color:9276809,roughness:1}));return t.rotation.set(Math.random(),Math.random(),Math.random()),t.castShadow=!0,t}function gh(i){const t=new he,e=i.gender==="f",n=new F(e?new jt(.4,.78,1.9,10):new jt(.42,.55,1.7,8),ut({color:i.color,roughness:.85}));n.position.y=e?1:.95,n.castShadow=!0,t.add(n);const r=new jt(.08,.1,.85,6),s=new F(r,ut({color:i.color,roughness:.85}));s.position.set(e?-.45:-.5,1.25,0),s.rotation.z=.18,s.castShadow=!0,t.add(s);const a=new F(r,ut({color:i.color,roughness:.85}));if(a.position.set(e?.45:.5,1.25,0),a.rotation.z=-.18,a.castShadow=!0,t.add(a),t.userData.arms=[s,a],!e){const d=new F(new vr(.5,.06,6,12),ut({color:4073251}));d.rotation.x=Math.PI/2,d.position.y=.65,t.add(d)}const o=new F(new Qt(.42,10,10),ut({color:16764032}));if(o.position.y=2.25,o.castShadow=!0,t.add(o),ph(o),e){const d=new F(new pt(.62,1.05,.24),ut({color:5125166}));d.position.set(0,1.95,-.28),t.add(d)}const l=new F(new jt(.55,.55,.07,10),ut({color:i.hat}));l.position.y=2.62,t.add(l);const c=new F(new jt(.32,.36,.35,10),ut({color:i.hat}));c.position.y=2.8,t.add(c);const u=new F(new Sn(.14,12),ut({color:16766287,side:be}));return u.position.set(0,1.3,e?.62:.53),t.add(u),t}function Ov(){const i=new he,t=br(),e=new F(new pt(12,5,8),ut({map:t}));e.position.y=1+2.5,e.castShadow=!0,i.add(e);const n=new F(new pt(11,3,7.2),ut({map:t}));n.position.y=6+1.5,n.castShadow=!0,i.add(n);const r=new F(new pt(5,.5,2.2),ut({map:t}));r.position.set(0,.5,4.6),i.add(r);const s=new F(new jt(1.2,1.2,.3,16,1,!1,0,Math.PI),ut({color:3812642}));s.rotation.x=Math.PI/2,s.rotation.y=Math.PI/2,s.position.set(0,2.2,4.05),i.add(s);const a=new F(new pt(2,2.2,.15),ut({map:un()}));a.position.set(0,1.9,4),i.add(a);const o=ut({color:3622735,roughness:.3,metalness:.1});for(const m of[-3.2,0,3.2]){const g=new F(new pt(.8,1.2,.12),o);g.position.set(m-.25,7.2,3.65),i.add(g);const v=new F(new pt(.8,1.2,.12),o);v.position.set(m+.25,7.2,3.65),i.add(v);const f=new F(new pt(1.4,.15,.25),ut({map:t}));f.position.set(m,6.5,3.7),i.add(f)}const l=new F(new pt(12.6,.35,8.6),ut({color:12560250}));l.position.y=1+5.05,i.add(l);const c=new F(new pt(11.6,.3,7.8),ut({color:12560250}));c.position.y=1+8.05,i.add(c);for(let m=-5.2;m<=5.2;m+=1.3){const g=new F(new pt(.15,.7,.15),ut({color:12560250}));g.position.set(m,9.6,3.4),i.add(g)}const u=new F(new pt(11.4,.12,.12),ut({color:12560250}));u.position.set(0,9.95,3.4),i.add(u);const d=new F(new Sn(.6,3),ut({color:13938487,side:be}));d.rotation.y=0,d.position.set(0,4.4,4.06),i.add(d);const p=new fe({color:12000284});for(let m=0;m<5;m++){const g=new F(new Qt(.09,8,8),p);g.position.set(-.18+m%3*.18,4.25+Math.floor(m/3)*.18,4.1),i.add(g)}return i}function Bv(){const i=new he,t=br(),e=ut({color:11038810,roughness:.9}),n=new F(new pt(10,6,14),ut({map:t}));n.position.y=4,n.castShadow=!0,i.add(n);for(const c of[-4.2,4.2]){const u=new F(new pt(1.6,8,1.6),ut({map:t}));u.position.set(c,5,-6.4),u.castShadow=!0,i.add(u);const d=new F(new si(1.2,1.6,4),ut({map:es()}));d.position.set(c,1+8.8,-6.4),d.rotation.y=Math.PI/4,i.add(d)}const r=new F(new jt(4.2,4.2,2.4,8),ut({map:t}));r.position.y=7+1.2,r.castShadow=!0,i.add(r);const s=new F(new Qt(4,14,8,0,Math.PI*2,0,Math.PI*.5),e);s.scale.y=1.25,s.position.y=1+8.2,s.castShadow=!0,i.add(s);const a=new F(new jt(.6,.8,1.4,8),ut({color:15262420}));a.position.y=1+8.2+4.6,i.add(a);const o=new F(new Qt(.4,10,10),ut({color:13938487,metalness:.8,roughness:.25}));o.position.y=1+8.2+5.7,i.add(o);const l=ut({map:un()});for(const[c,u]of[[6.5,2],[6.5,-2]]){const d=new F(new pt(.18,7,.18),l);d.position.set(c,3.5,u),i.add(d);const p=new F(new pt(.9,.1,4.6),l);p.position.set(c,5.2,0),i.add(p)}return i}function zv(){const i=new he,t=ut({color:15592160,roughness:.55}),e=new F(new pt(14,1.2,10),t);e.position.y=.6,e.receiveShadow=!0,i.add(e);const n=new F(new pt(12,.4,8),ut({color:14275781,roughness:.7}));n.position.y=1.4,i.add(n);for(let l=0;l<6;l++){const c=-5+l%3*5,u=l<3?-3:3,d=new F(new jt(.45,.5,6,12),t);d.position.set(c,1.6+3,u),d.castShadow=!0,i.add(d);const p=new F(new pt(1.2,.3,1.2),t);p.position.set(c,7.75,u),i.add(p)}const r=new F(new pt(13.5,.6,9.5),t);r.position.y=8.2,r.castShadow=!0,i.add(r);const s=new F(new jt(.01,6.9,2.2,3),t);s.rotation.y=Math.PI/2,s.rotation.z=-Math.PI/2,s.position.set(0,9.6,0),s.scale.set(1,1,1.36),i.add(s);const a=new F(new pt(1.6,1.2,1.6),t);a.position.y=2.2,i.add(a);const o=new F(new xo(.5,1),new fe({color:11766015,emissive:8146431,emissiveIntensity:1.2,roughness:.2}));return o.position.y=3.4,i.add(o),i.userData.orb=o,i}function kv(){const i=new he,t=ut({color:10132114,roughness:.9}),e=new F(new pt(1.6,1,1.6),t);e.position.y=.5,i.add(e);const n=new F(new jt(.32,.42,1.6,8),t);n.position.y=1.8,i.add(n);const r=new F(new Qt(.3,8,8),t);r.position.y=2.85,i.add(r);const s=new F(new jt(.1,.12,1.1,6),t);return s.position.set(.35,2.1,.2),s.rotation.z=-.8,i.add(s),i}function nu(i="#B71C1C"){const t=new he,e=ut({map:un()}),n=new F(new pt(2.6,.14,1.4),e);n.position.y=1,n.castShadow=!0,t.add(n);for(const[u,d]of[[-1.1,-.5],[1.1,-.5],[-1.1,.5],[1.1,.5]]){const p=new F(new pt(.12,1,.12),e);p.position.set(u,.5,d),t.add(p)}const r=document.createElement("canvas");r.width=128,r.height=64;const s=r.getContext("2d");for(let u=0;u<128;u+=16)s.fillStyle=u%32?"#f2e6d0":i,s.fillRect(u,0,16,64);const a=new Er(r);a.colorSpace=Se;const o=new F(new ri(3,1.8),ut({map:a,side:be,roughness:.9}));o.position.set(0,2.15,-.2),o.rotation.x=-Math.PI/2.6,t.add(o);for(const u of[-1.35,1.35]){const d=new F(new jt(.05,.05,2.3,6),e);d.position.set(u,1.15,-.7),t.add(d)}const l=ut({color:13467442,roughness:.6});for(let u=0;u<3;u++){const d=new F(new jt(.12,.15,.3,8),l);d.position.set(-.6+u*.55,1.22,.2),t.add(d)}const c=new F(new pt(.7,.7,.7),e);return c.position.set(1.6,.35,.6),c.castShadow=!0,t.add(c),t}function Hv(){const i=new he,t=new F(new jt(.32,.24,.4,8),ut({map:es()}));t.position.y=.2,i.add(t);const e=new F(new Qt(.28,8,6),ut({color:3046706,roughness:.9}));e.position.y=.55,i.add(e);const n=[15277667,16761095,10233776,16007990];for(let r=0;r<4;r++){const s=new F(new Qt(.06,6,6),ut({color:n[r%4]})),a=Math.random()*Math.PI*2;s.position.set(Math.cos(a)*.2,.68+Math.random()*.12,Math.sin(a)*.2),i.add(s)}return i}function Gv(i,t="m"){return gh({color:i,hat:4073251,gender:t})}function Vv(i,t){const e=(h,x,_)=>{const M=Rv(h);M.position.set(x,t(x,_),_),M.rotation.y=h.rotY||0,i.add(M)};e({w:6.5,d:5,emblem:"🔨",roof:"thatch"},-24,-20),e({w:5,d:4.5,emblem:"🧪",roof:"tile",wallColor:"#dde8d0"},8,-26);const n=Pv();n.position.set(-8,t(-8,-26),-26),i.add(n);const r=Ov();r.position.set(0,t(0,-38),-38),i.add(r);const s=Bv();s.position.set(30,t(30,-24),-24),s.rotation.y=-.5,i.add(s);const a=zv();a.position.set(-30,t(-30,8),8),a.rotation.y=Math.PI/2,i.add(a);const o=a.userData.orb,l=kv();l.position.set(-5,t(-5,10),10),i.add(l),e({w:4.5,d:4,roof:"tile",wallColor:"#e5dcc8"},-24,2),e({w:4.5,d:4,roof:"thatch"},24,0);const c=nu("#B71C1C");c.position.set(12,t(12,5),5),c.rotation.y=-2.2,i.add(c);const u=nu("#1565C0");u.position.set(-13,t(-13,8),8),u.rotation.y=2,i.add(u);for(const[h,x]of[[3.5,9],[-3.5,9],[9,-3],[-9,-3],[0,14],[6,12]]){const _=Hv();_.position.set(h,t(h,x),x),i.add(_)}const d=[{x:4.5,z:50,rot:0,title:"남쪽 밭길 →",lines:["슬라임  Lv.1","박쥐  Lv.5 (숲)"],accent:"#FFD54F"},{x:50,z:4.5,rot:-Math.PI/2,title:"동쪽 상인길 →",lines:["늑대  Lv.3"],accent:"#EF9A9A"},{x:-50,z:4.5,rot:Math.PI/2,title:"← 서쪽 철광산",lines:["고블린  Lv.8"],accent:"#A5D6A7"},{x:4.5,z:-50,rot:Math.PI,title:"북쪽 가을숲 →",lines:["오크  Lv.15","설산 골렘  Lv.30"],accent:"#90CAF9"}];for(const h of d){const x=Cv(h.title,h.lines,h.accent);x.position.set(h.x,t(h.x,h.z),h.z),x.rotation.y=h.rot,i.add(x)}const p=Lv();p.position.set(0,t(0,0),0),i.add(p);for(const[h,x]of[[-13,-13],[13,-13],[-13,13],[13,13]]){const _=Dv();_.position.set(h,t(h,x),x),i.add(_)}for(const[h,x]of[[2.8,22],[-2.8,-22]]){const _=Iv();_.position.set(h,t(h,x),x),i.add(_)}const m=new F(new Sn(32,48),ut({map:br(),roughness:.95}));m.rotation.x=-Math.PI/2,m.position.set(0,.07,0),m.receiveShadow=!0,i.add(m),e({w:7.5,d:6,emblem:"🍺",roof:"thatch",wallColor:"#e0cda8"},-16,12),e({w:5.5,d:4.5,emblem:"🍞",roof:"tile",wallColor:"#e8e0c0"},16,12),e({w:4.5,d:4,roof:"thatch"},-20,10),e({w:4.5,d:4,roof:"tile"},20,14),e({w:5,d:4,roof:"thatch",wallColor:"#dcd4c2"},-18,-8);const g=58;for(let h=0;h<Math.PI*2;h+=Math.PI/34){const x=Math.cos(h)*g,_=Math.sin(h)*g;if(Math.abs(x)<5||Math.abs(_)<5)continue;const M=Fv();M.position.set(x,t(x,_),_),M.rotation.y=-h,i.add(M)}for(let h=0;h<70;h++){const x=(Math.random()-.5)*640,_=(Math.random()-.5)*640;if(Math.hypot(x,_)<34||Math.abs(x)<7||Math.abs(_)<7)continue;const M=Uv(Math.random()<.4?"pine":"oak");M.position.set(x,t(x,_),_),i.add(M)}for(let h=0;h<26;h++){const x=(Math.random()-.5)*700,_=(Math.random()-.5)*700;if(Math.hypot(x,_)<46)continue;const M=Nv();M.position.set(x,t(x,_)+.2,_),i.add(M)}const f=[{color:8215180,gender:"f",x:-6,z:6},{color:4878476,gender:"m",x:7,z:8},{color:9206346,gender:"f",x:10,z:2},{color:5925456,gender:"m",x:-9,z:3},{color:9198154,gender:"m",x:2,z:11}].map(h=>{const x=Gv(h.color,h.gender);return x.position.set(h.x,t(h.x,h.z),h.z),i.add(x),{group:x,home:{x:h.x,z:h.z},target:{x:h.x,z:h.z},timer:1+Math.random()*3,speed:.7}});return{torchLights:mh,villagers:f,templeOrb:o}}const _h=[{id:"giovanni",name:"조반니 디 비치 데 메디치",role:"메디치 은행장 · 아버지",color:8076078,hat:4073251,emblem:"🏦",pos:{x:2.5,z:-28},greeting:"코시모, 왔는가. 메디치의 이름은 돈보다 무겁다 — 그걸 잊지 말게.",lines:["은행은 상인의 짐을 대신 지는 일이다. 우리는 도시의 등이 되어야 하지.","알비치 가문은 우리를 경계한다. 그들의 눈을 늘 의심하게."]},{id:"brunelleschi",name:"필리포 브루넬레스키",role:"대성당 건축가",color:4876940,hat:3622735,emblem:"⛪",pos:{x:26,z:-14.5},greeting:"코시모! 산소 벨라를 올릴 돔이 내 머릿속에 있는데, 철과 돌이 없어.",lines:["돌은 거짓말을 하지 않아. 무게는 반드시 흙으로 내려오지.","내 돔이 완성되면 피렌체의 하늘이 바뀔 거야."]},{id:"lucrezia",name:"루크레치아 토르나부오니",role:"코시모의 아내",gender:"f",color:10242667,hat:6953802,emblem:"🌹",pos:{x:5.5,z:6},greeting:"당신 얼굴에 피로가 가득해요, 코시모. 잠깐이라도 쉬세요.",lines:["도시 사람들은 당신을 보고 있어요. 은행장의 아들이 아니라, 코시모를.","메디치의 여자도 물러서지 않는답니다."]},{id:"lorenzo",name:"로렌조 데 메디치",role:"코시모의 동생",color:9202220,hat:6111287,emblem:"⚔️",pos:{x:3.5,z:21},greeting:"형! 사냥은 각오가 돼야지. 필드의 짐승들은 은행장을 안 알아봐!",lines:["동쪽 상인길에 늑대 냄새가 진해. 검은 갈 준비나 해.","형이 팔라초를 보면 난 검을 보는 게 더 편해."]},{id:"ugo",name:"우고",role:"은행 지배인",color:5130821,hat:2503224,emblem:"📜",pos:{x:-4.5,z:-28},greeting:"장부는 정직합니다, 도미노. 사람이 정직하지 않을 뿐이지요.",lines:["오늘도 플로린이 흘러갑니다. 동쪽 상인길이 열려야 장부가 살아요.","리날도 데리 알비치... 그의 미소를 조심하세요."]},{id:"giannoti",name:"신전 사제 지아노티",role:"스킬의 신전",gender:"m",color:6174129,hat:3218322,emblem:"📖",pos:{x:-26.5,z:8},greeting:"스킬은 저녁 식사와 같지 — 값과 재료가 있어야 차려지네.",lines:["슬라임의 젤, 늑대의 이빨... 자연이 주는 것엔 다 이유가 있네.","레벨이 오르면 몸이 새 힘을 기억하지. 내가 그 문을 열어주네."]},{id:"rinaldo",name:"리날도 데리 알비치",role:"알비치 가문",color:6040106,hat:1776411,emblem:"🐍",pos:{x:-8,z:2},greeting:"메디치의 후계자로군. 돈이 곧 명예라는 아버지의 가르침, 잘도 따라하더군.",lines:["피렌체는 공화국이다. 한 가문의 주머니가 아닌.","곧 보게 될걸. 이 도시의 진짜 주인이 누구인지."]},{id:"thorvald",name:"대장장이 토르발드",role:"대장간",gender:"m",color:9259567,hat:4073251,emblem:"🔨",pos:{x:-20.5,z:-16},greeting:"쇠는 거짓말을 하지 않지. 무엇이든 고쳐주지 — 값만 있다 말이다.",lines:["이 대장간은 내 아버지가 세웠지. 쇠는 대가로 말한다.","녹슨 장비를 그대로 쓰면 몬스터한테만 미움받는다. 수리나 하게."]},{id:"marta",name:"물약상인 마르타",role:"물약상점",gender:"f",color:5996347,hat:3046706,emblem:"🧪",pos:{x:8,z:-21.5},greeting:"어서 오세요! 슬라임 젤이면 뭐든 만들어드려요.",lines:["젤은 신선할수록 좋아요. 뭉개진 건 골라서 주세요!","시장에 물약이 비었어요. 슬라임들이 남쪽 밭을 떠돌고 있대요."]}],Tr=Object.fromEntries(_h.map(i=>[i.id,i]));await $_({fov:60,bgColor:8900331});const ee=G_(),zn=V_(),uo=W_(),ei=X_();zn.position.set(10,6,16);ei.enableDamping=!0;ei.target.set(0,0,0);ei.maxDistance=40;ei.minDistance=8;ei.maxPolarAngle=Math.PI/2.1;ei.enablePan=!1;ee.fog=new Ka(8900331,120,560);ee.add(new O_(16777215,.7));const En=new N_(16774373,2.5);En.position.set(60,100,40);En.castShadow=!0;En.shadow.mapSize.set(2048,2048);En.shadow.camera.near=1;En.shadow.camera.far=300;En.shadow.camera.left=-240;En.shadow.camera.right=240;En.shadow.camera.top=240;En.shadow.camera.bottom=-240;ee.add(En);const vh=new F(new Qt(5,16,16),new Ae({color:16771899}));vh.position.set(80,90,-60);ee.add(vh);const Wv=new fe({color:16777215,roughness:1});for(let i=0;i<8;i++){const t=new he;for(let e=0;e<5;e++){const n=new F(new Qt(2+Math.random()*2,8,8),Wv);n.position.set(e*2.5-5,Math.random()*1.5,Math.random()*2),t.add(n)}t.position.set((Math.random()-.5)*240,35+Math.random()*20,(Math.random()-.5)*240),ee.add(t)}iv();const al=new fe({color:4342338,roughness:.95});function ll(i,t=.1){const e=i.attributes.position;for(let n=0;n<e.count;n++)e.setZ(n,Ye(e.getX(n),-e.getY(n))+t);e.needsUpdate=!0,i.computeVertexNormals()}const xh=new ri(Fe*2,6,240,1);ll(xh);const Mh=new F(xh,al);Mh.rotation.x=-Math.PI/2;ee.add(Mh);const yh=new ri(6,Fe*2,1,240);ll(yh);const Sh=new F(yh,al);Sh.rotation.x=-Math.PI/2;ee.add(Sh);const Eh=new ss(13,19,48,6);ll(Eh);const wh=new F(Eh,al);wh.rotation.x=-Math.PI/2;ee.add(wh);const cl=new F(new Sn(lo,40),new fe({color:4367861,transparent:!0,opacity:.8,roughness:.15}));cl.rotation.x=-Math.PI/2;cl.position.set(xr.x,-.1,xr.z);ee.add(cl);function Na(i,t="m"){const e=new he,n=M=>new fe({color:M}),r=t==="f",s=new F(new pt(r?.85:1,1.4,r?.52:.6),n(i));s.position.y=2,s.castShadow=!0,e.add(s);const a=new F(new Qt(.5,10,10),n(16764032));a.position.y=3,a.castShadow=!0,e.add(a);const o=new F(new Qt(r?.58:.55,12,8,0,Math.PI*2,0,Math.PI*(r?.62:.55)),n(4073251));if(o.position.y=r?3.08:3.1,o.rotation.x=-.1,e.add(o),r){const M=new F(new pt(.72,1.15,.26),n(5125166));M.position.set(0,2.5,-.32),e.add(M)}const l=new oo(r?.19:.22,.8,4,8),c=r?.58:.7,u=new F(l,n(i));u.position.set(-c,2,0),e.add(u);const d=new F(l,n(i));d.position.set(c,2,0),e.add(d);const p=new oo(.25,.9,4,8),m=new F(p,n(4342338));m.position.set(-.3,.7,0),e.add(m);const g=new F(p,n(4342338));g.position.set(.3,.7,0),e.add(g);const v=n(r?5913178:2829099),f=new F(new pt(.3,.14,.46),v);f.position.set(-.3,.07,.08),e.add(f);const h=new F(new pt(.3,.14,.46),v);if(h.position.set(.3,.07,.08),e.add(h),r){const M=new F(new jt(.4,.82,1.35,10),n(i));M.position.y=1.25,M.castShadow=!0,e.add(M)}const x=new F(new vr(.62,.09,8,16),n(4073251));x.rotation.x=Math.PI/2,x.position.y=r?1.75:1.55,x.visible=!1,e.add(x);const _=new F(new Mo(.16),new fe({color:16766287,emissive:16766287,emissiveIntensity:.8}));return _.position.y=3.8,_.visible=!1,e.add(_),{group:e,torso:s,head:a,hair:o,leftArm:u,rightArm:d,leftLeg:m,rightLeg:g,belt:x,charm:_}}function Xv(i,t){const e=(n,r)=>{n.material.color.setHex(r)};e(i.torso,i.baseColor),e(i.leftArm,i.baseColor),e(i.rightArm,i.baseColor),e(i.head,16764032),e(i.hair,4073251),e(i.leftLeg,4342338),e(i.rightLeg,4342338),i.belt.visible=!1,i.charm.visible=!1,i.baseColor,i.baseColor;for(const[n,r]of Object.entries(t||{}))r&&(n==="head"?(e(i.head,r.color),e(i.hair,r.color)):n==="chest"?(e(i.torso,r.color),e(i.leftArm,r.color),e(i.rightArm,r.color)):n==="arms"?(e(i.leftArm,r.color),e(i.rightArm,r.color)):n==="legs"?(e(i.leftLeg,r.color),e(i.rightLeg,r.color)):n==="belt"?(i.belt.visible=!0,i.belt.material.color.setHex(r.color)):n==="accessory"&&(i.charm.visible=!0,i.charm.material.color.setHex(r.color)))}function $v(i){const t=new he,e=(n,r=.6)=>new fe({color:n,metalness:r,roughness:.35});if(i==="sword"){const n=new F(new pt(.13,1.5,.13),e(12964827,.85));n.position.y=.75,t.add(n);const r=new F(new pt(.4,.08,.18),e(9071173,.4));r.position.y=.02,t.add(r),t.position.set(.9,2.2,.4)}else if(i==="dagger"){const n=new F(new pt(.1,.55,.1),e(11771355,.85));n.position.y=.28,t.add(n),t.position.set(.75,2.1,.45);const r=new F(new pt(.1,.55,.1),e(11771355,.85));r.position.set(-.75,2.1,.45),r.rotation.y=.4,t.add(r)}else if(i==="staff"){const n=new F(new jt(.05,.07,2.4,8),e(6111287,.1));n.position.y=.9,t.add(n);const r=new F(new xo(.2,1),new fe({color:8146431,emissive:8146431,emissiveIntensity:1.4,roughness:.15}));r.position.y=2.25,t.add(r),t.userData.orb=r,t.position.set(.85,1.1,.35)}else if(i==="pouch"){const n=new F(new Qt(.28,8,8),e(9071173,.1));n.position.set(.62,1.5,.3),n.scale.y=1.15,t.add(n);const r=new F(new jt(.12,.12,.03,10),e(16766720,.9));r.rotation.x=Math.PI/2,r.position.set(.62,1.85,.3),t.add(r),t.position.set(0,0,0)}return t}function iu(i,t){const e=document.createElement("canvas");e.width=256,e.height=64;const n=e.getContext("2d");n.fillStyle="rgba(0,0,0,0.55)",n.roundRect?(n.beginPath(),n.roundRect(28,8,200,44,10),n.fill()):n.fillRect(28,8,200,44),n.font='bold 26px "Segoe UI", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle=We[t]?.css||"#FFD54F",n.fillText(String(i).slice(0,10),128,31);const r=new Er(e),s=new n_(new qu({map:r,transparent:!0,depthTest:!1}));return s.scale.set(2.6,.65,1),s.position.y=4.7,s}const ae=[];function qv(i){return i.children[0]}function Yv(i){const t=new he,e=new fe({color:i.color,roughness:.6});if(i.shape==="slime"){const n=new F(new Qt(1.8,16,12),e);n.scale.y=.75,n.castShadow=!0,t.add(n);const r=new Qt(.25,8,8),s=new Ae({color:0}),a=new F(r,s);a.position.set(-.6,.35,1.4),t.add(a);const o=new F(r,s);o.position.set(.6,.35,1.4),t.add(o)}else if(i.shape==="wolf"){const n=new F(new pt(3.5,1.5,1.3),e);n.position.y=.8,n.castShadow=!0,t.add(n);const r=new F(new pt(1.2,1.2,1.4),new fe({color:14172949}));r.position.set(1.9,1.2,0),t.add(r);const s=new F(new pt(.65,.65,.65),new fe({color:16764092}));s.position.set(2.5,1.1,0),t.add(s);const a=new F(new jt(.15,.28,1.4,6),new fe({color:14172949}));a.position.set(-1.7,1,0),a.rotation.z=Math.PI/3,t.add(a)}else if(i.shape==="bat"){const n=new F(new Qt(.7,10,10),e);n.castShadow=!0,t.add(n);const r=new pt(1.8,.1,.7),s=new F(r,e);s.position.set(-1.1,.2,0),t.add(s);const a=new F(r,e);a.position.set(1.1,.2,0),t.add(a);const o=new Ae({color:16732754}),l=new F(new Qt(.1,6,6),o);l.position.set(-.25,.15,.6),t.add(l);const c=new F(new Qt(.1,6,6),o);c.position.set(.25,.15,.6),t.add(c),t.userData.wings=[s,a]}else if(i.shape==="goblin"){const n=new F(new jt(.55,.75,1.8,8),e);n.position.y=1.2,n.castShadow=!0,t.add(n);const r=new F(new Qt(.55,10,10),e);r.position.y=2.6,t.add(r);const s=new si(.15,.7,6),a=new F(s,e);a.position.set(-.7,2.75,0),a.rotation.z=Math.PI/2.2,t.add(a);const o=new F(s,e);o.position.set(.7,2.75,0),o.rotation.z=-Math.PI/2.2,t.add(o);const l=new F(new jt(.12,.28,1.4,6),new fe({color:7162945}));l.position.set(.9,1.4,.2),l.rotation.z=-.4,t.add(l)}else if(i.shape==="orc"){const n=new F(new pt(1.8,2.2,1.2),e);n.position.y=1.6,n.castShadow=!0,t.add(n);const r=new F(new Qt(.7,10,10),e);r.position.y=3.3,t.add(r);const s=new Qt(.55,8,8),a=new F(s,new fe({color:5125166}));a.position.set(-1.15,2.6,0),t.add(a);const o=new F(s,new fe({color:5125166}));o.position.set(1.15,2.6,0),t.add(o);const l=new F(new pt(.15,2.4,.15),new fe({color:6111287}));l.position.set(1.3,1.6,.3),t.add(l);const c=new F(new pt(.9,.7,.12),new fe({color:10395294}));c.position.set(1.65,2.5,.3),t.add(c)}else if(i.shape==="golem"){const n=new F(new pt(2.6,3.2,1.8),e);n.position.y=2.2,n.castShadow=!0,t.add(n);const r=new F(new pt(1.4,1.2,1.4),e);r.position.y=4.4,t.add(r);const s=new pt(.8,2.6,.8),a=new F(s,e);a.position.set(-1.8,2.2,0),t.add(a);const o=new F(s,e);o.position.set(1.8,2.2,0),t.add(o);const l=new Ae({color:58879}),c=new F(new Qt(.12,6,6),l);c.position.set(-.35,4.5,.72),t.add(c);const u=new F(new Qt(.12,6,6),l);u.position.set(.35,4.5,.72),t.add(u)}return t.userData.bodyMesh=qv(t),t}function bh(i,t,e){const n=ch[i],r=Yv(n);return r.scale.setScalar(n.scale),r.userData.def=n,r.userData.type=i,r.userData.hp=n.hp,r.userData.maxHp=n.hp,r.userData.aggro=!1,r.userData.speed=n.speed,r.userData.spawnX=t,r.userData.spawnZ=e,r.userData.hitFlashUntil=0,r.position.set(t,0,e),ee.add(r),ae.push(r),r}uh.forEach((i,t)=>{const e=t*2.399%(Math.PI*2),n=(i.index+.5)/i.count*i.zone.r,r=i.zone.x+Math.cos(e)*n,s=i.zone.z+Math.sin(e)*n;bh(i.type,r,s)});const ks=Vv(ee,Ye),Oa=_h.map(i=>{const t=gh(i);return t.position.set(i.pos.x,Ye(i.pos.x,i.pos.z),i.pos.z),t.rotation.y=Math.atan2(-i.pos.x,20-i.pos.z),ee.add(t),{def:i,group:t}}),qn=new F(new ss(1.6,2,32),new Ae({color:16733491,transparent:!0,opacity:.85,side:be}));qn.rotation.x=-Math.PI/2;qn.visible=!1;ee.add(qn);const C={cls:null,gender:"m",name:"",lv:1,xp:0,hp:1,mp:1,gold:0,bag:new Array(24).fill(null),bagPage:0,equipped:{head:null,chest:null,arms:null,legs:null,belt:null,accessory:null},buffs:[],lastCombatAt:0,dead:!1,invulnUntil:0,learned:[],bindings:new Array(24).fill(null),skillPage:0};function Te(){return ov(C.cls,C.lv,C.equipped)}function ni(i,t){const e=Date.now();let n=0;return C.buffs.forEach(r=>{r.until>e&&i in r&&(n+=i==="dmgRed"?r.dmgRed:r[i])}),n}function Xr(){return Te().mainAtk*(1+ni("atkPct")/100)}function jv(){return Math.min(80,ni("dmgRed"))}const Zv=document.getElementById("hud"),Kv=document.getElementById("debug"),ua=document.getElementById("toast"),Jv=document.getElementById("hpFill"),Qv=document.getElementById("mpFill"),tx=document.getElementById("xpFill"),ru=document.getElementById("charLabel"),ha=document.getElementById("statLine"),su=document.getElementById("equipSlots"),da=document.getElementById("bagSlots"),ex=document.getElementById("goldSlot"),ou=document.getElementById("questSlots"),Zs=document.getElementById("skillbar"),nx=document.getElementById("minimapCanvas"),Ge=nx.getContext("2d");let au=null;function me(i){ua.textContent=i,ua.style.display="block",clearTimeout(au),au=setTimeout(()=>{ua.style.display="none"},2200)}const Mn=new _v,ho=gv.map(i=>({...i,count:0,state:"offered"}));let yi=0;function Ri(){return yi<ho.length?ho[yi]:null}function ix(){const i=Ri();i&&i.state==="offered"&&(i.state="active",te(`📜 메인 스토리 시작 — ${i.title}`),Ce(),me(`⭐ ${i.title}`))}function rx(i){const t=Ri();!t||t.state!=="active"||t.type!=="kill"||t.target!==i||(t.count=Math.min(t.goal,t.count+1),t.count>=t.goal?Th(t):Ce())}function sx(i){const t=Ri();!t||t.state!=="active"||t.type!=="level"||(t.count=Math.min(t.goal,i),t.count>=t.goal?Th(t):Ce())}function Th(i){i.state="completed",me(`⭐ ${i.title} — 목표 달성!`),te(`⭐ ${i.title} 목표 달성! ${Tr[i.npc].name}에게 보고하세요 (사이드바 메인 스토리 클릭 → 진행 방법)`),Ce()}function ox(){const i=ho[yi];if(!i||i.state!=="completed")return null;i.state="done",Ah(i),yi+=1;const t=Ri();if(t){const e=Tr[t.npc];te(`다음 챕터 해금: ${t.title} — ${e.name}에게 가세요`)}else te("🎉 모든 메인 스토리 완료! 피렌체의 아침이 밝았습니다.");return Ce(),i}function Ah(i){C.gold+=i.rewardGold;let t="";if(i.rewardItem){const e=C.bag.indexOf(null);e>=0?(C.bag[e]={...Ti[i.rewardItem]},t=` + ${Ti[i.rewardItem].name}`):C.gold+=100}te(`보상 수령: +${i.rewardGold}G${t}`),Ce()}function Ch(i){i.length&&(Ce(),i.forEach(t=>me(`📜 ${t.title} — 보고 가능!`)),te(`의뢰 목표 달성! 의뢰인에게 E키 대화로 보고하세요 (${i.map(t=>t.title).join(", ")})`))}function ax(){return new Promise(i=>{let t="m";const e=document.getElementById("classCards"),n=e.parentElement,r=document.createElement("div");r.id="genderBar",r.innerHTML=`
      <button class="genderBtn selected" data-g="m">♂ 남성</button>
      <button class="genderBtn" data-g="f">♀ 여성</button>`;const s=document.createElement("div");s.innerHTML='<input id="nickInput" maxlength="10" placeholder="닉네임 입력 (기본: 코시모)" style="width:300px;padding:10px 14px;background:rgba(255,255,255,.08);border:2px solid #444;border-radius:8px;color:#fff;font:14px monospace;outline:none;text-align:center;margin-bottom:14px;" />',n.insertBefore(r,e),n.insertBefore(s,r),r.querySelectorAll(".genderBtn").forEach(o=>{o.addEventListener("click",()=>{t=o.dataset.g,r.querySelectorAll(".genderBtn").forEach(l=>l.classList.toggle("selected",l===o))})}),e.innerHTML="";const a={warrior:"⚔️",rogue:"🗡️",mage:"🔮",priest:"✨",merchant:"💰"};for(const o of Object.values(We)){const l=document.createElement("div");l.className="ccard",l.style.borderColor=o.css,l.innerHTML=`
        <div class="emblem" style="background:${o.css}33;">${a[o.key]}</div>
        <h2 style="color:${o.css};">${o.name}</h2>
        <div class="stats">힘 ${o.base.str} · 민 ${o.base.dex} · 지 ${o.base.int}</div>
        <div class="desc">${o.desc}</div>`,l.addEventListener("click",()=>{const c=(document.getElementById("nickInput")?.value||"").trim().slice(0,10)||"코시모";i({cls:o.key,gender:t,name:c})}),e.appendChild(l)}})}function lu(i){const t={str:"힘",dex:"민",int:"지",hp:"HP",mp:"MP",speedPct:"이속"};return Object.entries(i.bonus).map(([e,n])=>`${t[e]||e}+${n}`).join(" ")}function Ce(){const i=Te();ru.textContent=`${C.name||"이름없음"} · ${We[C.cls].name} · Lv.${C.lv} ${C.gender==="f"?"♀":"♂"}`,ru.style.color=We[C.cls].css;const t=(l,c)=>Math.abs(c-l)>.01?` <span style="color:#66BB6A;">(${c>l?"+":""}${Math.round((c-l)*10)/10})</span>`:"";ha.innerHTML=`힘 ${Math.round(i.str)}${t(i.str,i.str)} · 민 ${Math.round(i.dex)} · 지 ${Math.round(i.int)}<br>공격력 ${Math.round(Xr())} · 치명타 ${Math.round(i.critPct)}% <span style="color:#888;">(클릭: 상세)</span>`,ha.style.cursor="pointer",ha.onclick=Mx,su.innerHTML=Object.entries(lv).map(([l,c])=>{const u=C.equipped[l];if(!u)return`<div class="slot clickable" data-eq="${l}" style="color:#666;">${c}: —</div>`;const d=u.dur<=0;return`<div class="slot clickable" data-eq="${l}" style="border-color:${u.css};"><span style="color:${u.css};">${u.name}</span> <span style="color:#FFD54F;">${lu(u)}</span><br><span style="font-size:10px;color:${d?"#ff5252":"#9e9e9e"};">${d?"✖ 파손 — 수리 필요":`내구도 ${u.dur}/${u.maxDur}`}</span></div>`}).join("");const e=C.bag.filter(Boolean).length,n=Math.max(0,Math.ceil(Math.max(e,1)/8)-1);C.bagPage=Math.min(C.bagPage,n);const r=C.bagPage,s=(l,c)=>`<span class="clickable" data-bagpage="${l}" style="color:${c==="‹"&&r===0?"#555":"#FFD54F"};cursor:pointer;">${c}</span>`;da.innerHTML=`<div style="text-align:right;font-size:10px;color:#888;">${e}/24 ${r>0||e>(r+1)*8?s("prev","‹")+" "+(r+1)+" "+s("next","›"):""}</div>`+C.bag.slice(r*8,r*8+8).map((l,c)=>{const u=r*8+c;if(!l)return`<div class="slot" style="color:#555;">${c+1}. (빈 칸)</div>`;if(l.usable)return`<div class="slot clickable" data-bag="${u}" style="color:#8ecfff;">🧪 ${l.name} <span style="color:#666;">(클릭: 사용)</span></div>`;if(l.misc)return`<div class="slot clickable" data-bag="${u}" style="color:#d8cdb8;">📦 ${l.name} <span style="color:#888;">판매 ${l.sell}G</span></div>`;const d=l.dur<=0;return`<div class="slot clickable" data-bag="${u}" style="color:#eee;"><span style="color:${l.css};">${l.name}</span> <span style="color:#FFD54F;">${lu(l)}</span><br><span style="font-size:10px;color:${d?"#ff5252":"#9e9e9e"};">${d?"✖ 파손":`내구도 ${l.dur}/${l.maxDur}`} · 판매 ${l.sell}G</span></div>`}).join(""),ex.textContent=`소지금: ${C.gold}G`,ou.innerHTML=Mn.render();const a=document.getElementById("mainQuestSlot"),o=Ri();a&&(a.innerHTML=o?`<div class="slot" style="border-color:#FFD54F;">⭐ ${o.title}<br><span style="color:#bbb;font-size:11px;">${o.state==="offered"?`→ ${((Tr[o.npc]||{}).name||"").split(" ")[0]} 찾기 (클릭: 진행방법)`:o.state==="completed"?'<span style="color:#FFD54F;">✔ 보고 가능! (클릭)</span>':`진행 ${o.count}/${o.goal} (클릭: 상세)`}</span></div>`:'<div class="slot" style="color:#66BB6A;">메인 스토리 완료 ✓ (클릭: 전체 보기)</div>',a.style.cursor="pointer",a.onclick=Sx),ou.querySelectorAll("[data-qid]").forEach(l=>l.addEventListener("click",()=>{const c=Mn.quest(l.dataset.qid);c&&yx(c)})),su.querySelectorAll("[data-eq]").forEach(l=>l.addEventListener("click",()=>wx(l.dataset.eq))),da.querySelectorAll("[data-bag]").forEach(l=>l.addEventListener("click",()=>Uh(+l.dataset.bag))),da.querySelectorAll("[data-bagpage]").forEach(l=>l.addEventListener("click",()=>{C.bagPage+=l.dataset.bagpage==="next"?1:-1,Ce()}))}const fa={};function lx(i){if(fa[i])return fa[i];const t=document.createElement("canvas");t.width=t.height=48;const e=t.getContext("2d"),n=i==="hp"?"#e53935":"#42a5f5",r="rgba(220,230,235,0.85)";e.fillStyle=r,e.fillRect(20,4,8,9),e.beginPath(),e.moveTo(19,12),e.lineTo(29,12),e.lineTo(29,20),e.quadraticCurveTo(39,30,37,40),e.quadraticCurveTo(24,46,11,40),e.quadraticCurveTo(9,30,19,20),e.closePath(),e.fill(),e.fillStyle=n,e.beginPath(),e.moveTo(13.5,33),e.lineTo(34.5,33),e.lineTo(36.6,40),e.quadraticCurveTo(24,46,11.4,40),e.closePath(),e.fill(),e.fillStyle="rgba(255,255,255,0.85)",e.fillRect(22,6,4,2),e.beginPath(),e.ellipse(18,37,3,1.6,-.4,0,Math.PI*2),e.fill();const s=t.toDataURL();return fa[i]=s,s}const pa=new Map;function cx(i){const t=i.name;return/번개|뇌신|전하|연쇄|시간/.test(t)?"lightning":/화염|파이어|유성|불꽃|정화/.test(t)?"fire":/얼음|서리|절대|빙/.test(t)?"ice":/독|맹독/.test(t)?"poison":/그림자|암흑|암살|은신|무형/.test(t)?"shadow":/성|천국|천벌|축복|치유|가호|대기도|순교|수호|심판|빛/.test(t)?"holy":/동전|황금|금|물량|블랙|셀즈|특매|부메랑|계약|적자|시세|파산|호객|품절|후원|값/.test(t)?"gold":/분노|살육|압도|도발|피의|전투|최후|불굴/.test(t)?"blood":"arcane"}const cu={lightning:"#9FE8FF",fire:"#FF7043",ice:"#81D4FA",poison:"#9CCC65",shadow:"#7E57C2",holy:"#FFE28A",gold:"#FFD700",blood:"#EF5350",arcane:"#B388FF"};function ux(i,t,e,n,r){if(i.save(),i.strokeStyle=cu[t],i.fillStyle=cu[t],i.lineWidth=2.6,i.lineCap="round",t==="lightning")i.beginPath(),i.moveTo(e+r*.3,n-r),i.lineTo(e-r*.35,n+r*.1),i.lineTo(e+r*.1,n+r*.1),i.lineTo(e-r*.3,n+r),i.stroke();else if(t==="fire")i.beginPath(),i.moveTo(e,n-r),i.quadraticCurveTo(e+r,n,e,n+r*.9),i.quadraticCurveTo(e-r,n,e,n-r),i.fill();else if(t==="ice")for(let s=0;s<3;s++){const a=s*Math.PI/3;i.beginPath(),i.moveTo(e-Math.cos(a)*r,n-Math.sin(a)*r),i.lineTo(e+Math.cos(a)*r,n+Math.sin(a)*r),i.stroke()}else if(t==="poison")for(const[s,a]of[[-r*.5,0],[r*.5,-r*.3],[0,r*.5]])i.beginPath(),i.arc(e+s,n+a,r*.3,0,Math.PI*2),i.fill();else if(t==="shadow")i.beginPath(),i.arc(e,n,r,Math.PI*.25,Math.PI*1.25),i.fill();else if(t==="holy")for(let s=0;s<8;s++){const a=s*Math.PI/4;i.beginPath(),i.moveTo(e+Math.cos(a)*r*.35,n+Math.sin(a)*r*.35),i.lineTo(e+Math.cos(a)*r,n+Math.sin(a)*r),i.stroke()}else t==="gold"?(i.beginPath(),i.arc(e,n,r*.8,0,Math.PI*2),i.stroke(),i.font="bold "+r+"px serif",i.textAlign="center",i.textBaseline="middle",i.fillText("₩",e,n+1)):t==="blood"?(i.beginPath(),i.arc(e,n,r*.7,0,Math.PI*2),i.fill(),i.fillStyle="#2a1010",i.beginPath(),i.arc(e-r*.2,n-r*.2,r*.22,0,Math.PI*2),i.fill()):(i.beginPath(),i.arc(e,n,r*.85,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(e,n,r*.4,0,Math.PI*2),i.fill());i.restore()}function Rh(i){if(pa.has(i.name))return pa.get(i.name);const t=document.createElement("canvas");t.width=t.height=48;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,48);n.addColorStop(0,"#2b2118"),n.addColorStop(1,"#15100a"),e.fillStyle=n,e.fillRect(0,0,48,48);const r=i.type,s="#"+new Yt(i.color).getHexString();e.strokeStyle=s,e.fillStyle=s,e.lineWidth=3,e.lineCap="round";const a=24,o=24;if(r==="melee"){const c=i.hits||1;for(let u=0;u<c;u++){e.globalAlpha=1-u*.28;const d=(u-(c-1)/2)*7;e.beginPath(),e.moveTo(8+d,40-Math.abs(d)),e.lineTo(40+d,8+Math.abs(d)),e.stroke()}e.globalAlpha=1}else if(r==="projectile"){const c=i.count||1;for(let u=0;u<c;u++){const d=o+(u-(c-1)/2)*(c>2?11:13);e.beginPath(),e.arc(30,d,c>3?4.5:6,0,Math.PI*2),e.fill(),i.pierce&&(e.beginPath(),e.moveTo(12,d),e.lineTo(22,d),e.stroke())}i.blast&&(e.globalAlpha=.5,e.beginPath(),e.arc(30,o,11,0,Math.PI*2),e.stroke(),e.globalAlpha=1)}else if(r==="nova"){const c=i.radius||5;e.beginPath(),e.arc(a,o,5,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(a,o,10+c,0,Math.PI*2),e.stroke(),c>=9&&(e.beginPath(),e.arc(a,o,18+c*.6,0,Math.PI*2),e.stroke())}else r==="buff"?(e.beginPath(),e.moveTo(24,6),e.lineTo(37,22),e.lineTo(30,22),e.lineTo(30,40),e.lineTo(18,40),e.lineTo(18,22),e.lineTo(11,22),e.closePath(),e.fill()):r==="heal"&&(e.fillRect(20,8,8,32),e.fillRect(8,20,32,8));ux(e,cx(i),37,11,6.5);const l=t.toDataURL();return pa.set(i.name,l),l}function hx(i){return`background-image:url(${Rh(i)});background-size:cover;`}function ul(i){const t=C.bindings[i];return t&&C.learned.find(e=>e.name===t)||null}const Ba=new Map,Ks=["1","2","3","4","5","6","7","8","9","0"];function Pi(){const i=C.learned,t=Math.max(1,Math.ceil((i.length||1)/8));C.skillPage=Math.min(C.skillPage,t-1);const e=C.skillPage*8;C.bag.find(r=>r&&r.usable==="hp"),C.bag.find(r=>r&&r.usable==="mp");const n=r=>C.bag.filter(s=>s&&s.usable===r).length;Zs.innerHTML=`<div class="pageTag" id="pageTag">[C] ${C.skillPage+1}/${t}p</div>`+Array.from({length:8},(r,s)=>{const a=ul(e+s);if(a)return`<div class="skill hasIcon" data-skill="${s}" title="${a.name} (Lv.${a.lv})" style="${hx(a)}">
          <span class="k">${Ks[s]}</span>
          <div class="nm iconed">${a.name}</div>
          <span class="mp">${a.mp}</span>
          <div class="cd"></div>
        </div>`;const o=yo(C.cls,C.lv,i.map(c=>c.name)),l=s===0&&o.length?'<div class="nm" style="color:#B388FF;">신전↗</div>':'<div class="nm" style="color:#555;">·</div>';return`<div class="skill locked" data-skill="${s}" title="신전에서 스킬을 배우거나, K 스킬북에서 드래그하세요"><span class="k">${Ks[s]}</span>${l}<div class="cd"></div></div>`}).join("")+'<div class="skill sep"></div>'+[["9","hp","HP 물약"],["0","mp","MP 물약"]].map(([r,s,a])=>{const o=n(s);return`<div class="skill potion hasIcon" data-potion="${s}" title="${a} — 클릭/단축키 사용" style="background-image:url(${lx(s)});background-size:cover;">
        <span class="k">${r}</span>
        <div class="nm iconed">${a}</div>
        <span class="mp">×${o}</span>
        <div class="cd"></div>
      </div>`}).join(""),Zs.querySelectorAll("[data-skill]").forEach(r=>{const s=+r.dataset.skill;r.addEventListener("click",()=>zh(s)),r.addEventListener("dragover",a=>a.preventDefault()),r.addEventListener("drop",a=>{a.preventDefault();const o=a.dataTransfer.getData("text/plain");o&&C.learned.find(l=>l.name===o)&&(C.bindings[e+s]=o,Pi(),me(`단축키 ${Ks[s]} → ${o}`))})}),Zs.querySelectorAll("[data-potion]").forEach(r=>r.addEventListener("click",()=>Ha(r.dataset.potion)))}function dx(){const i=Date.now();Zs.querySelectorAll("[data-skill]").forEach(t=>{const e=ul(C.skillPage*8+ +t.dataset.skill);if(!e)return;const n=t.querySelector(".cd"),s=((Ba.get(e.name)||0)-i)/1e3;s>0?(n.style.display="block",n.textContent=s>=1?Math.ceil(s):s.toFixed(1),t.classList.remove("ready")):(n.style.display="none",t.classList.add("ready"))})}function fx(i,t){let e=t;for(let n=0;n<C.bag.length&&e>0;n++){const r=C.bag[n];r&&r.misc&&r.name===i&&(C.bag[n]=null,e--)}}function Li(){const i=Te();Jv.style.width=`${Math.max(0,Math.min(100,C.hp/i.maxHp*100))}%`,Qv.style.width=`${Math.max(0,Math.min(100,C.mp/i.maxMp*100))}%`;const t=co(C.lv);tx.style.width=`${Math.min(100,C.xp/t*100)}%`}const nn=[];function gn(i,t,e,n,r,s=.45){const a=new ss(.4,.8,32),o=new F(a,new Ae({color:n,transparent:!0,opacity:.9,side:be}));o.rotation.x=-Math.PI/2,o.position.set(i,t+.1,e),ee.add(o),nn.push({mesh:o,born:performance.now(),dur:s*1e3,kind:"ring",radius:r})}function px(i,t,e){const n=[];for(let l=0;l<=9;l++){const c=l/9,u=i.clone().lerp(t,c);l>0&&l<9&&(u.x+=(Math.random()-.5)*1.7,u.y+=(Math.random()-.5)*.9,u.z+=(Math.random()-.5)*1.7),n.push(u)}const s=new ju(n),a=(l,c,u)=>{const d=new il(s,40,l,5,!1),p=new F(d,new Ae({color:c,transparent:!0,opacity:u,blending:fr,depthWrite:!1}));return ee.add(p),nn.push({mesh:p,born:performance.now(),dur:240,kind:"fade"}),p};a(.05,10479871,.95),a(.13,e,.55);const o=new F(new Qt(.7,10,10),new Ae({color:14086911,transparent:!0,opacity:.9,blending:fr,depthWrite:!1}));o.position.copy(t),ee.add(o),nn.push({mesh:o,born:performance.now(),dur:220,kind:"trail"}),gn(t.x,t.y-2.2,t.z,10479871,2.2,.3)}function mx(i){const t=new F(new jt(.55,1.05,16,14,1,!0),new Ae({color:16769674,transparent:!0,opacity:.75,blending:fr,depthWrite:!1,side:be}));t.position.set(i.x,i.y+7,i.z),ee.add(t),nn.push({mesh:t,born:performance.now(),dur:420,kind:"fade"});const e=new F(new jt(.22,.4,16,10,1,!0),new Ae({color:16777215,transparent:!0,opacity:.9,blending:fr,depthWrite:!1,side:be}));e.position.set(i.x,i.y+7,i.z),ee.add(e),nn.push({mesh:e,born:performance.now(),dur:320,kind:"fade"}),gn(i.x,i.y,i.z,16769674,3.2,.45),gn(i.x,i.y,i.z,16777215,1.8,.35);for(let n=0;n<6;n++){const r=new F(new Qt(.08,6,6),new Ae({color:16774064,transparent:!0,opacity:.95}));r.position.set(i.x+(Math.random()-.5)*1.6,i.y+.3,i.z+(Math.random()-.5)*1.6),ee.add(r),nn.push({mesh:r,born:performance.now()+Math.random()*200,dur:650,kind:"spark"})}}function Ph(i,t,e,n,r,s){const a=new Sn(4.6,24,-r/2+Math.PI/2,r),o=new F(a,new Ae({color:s,transparent:!0,opacity:.55,side:be}));o.rotation.x=-Math.PI/2,o.rotation.z=0,o.position.set(i,t+.25,e),o.rotation.z=-n+Math.PI/2,ee.add(o),nn.push({mesh:o,born:performance.now(),dur:280,kind:"fade"})}function gx(){const i=performance.now();for(let t=nn.length-1;t>=0;t--){const e=nn[t],n=(i-e.born)/e.dur;if(n>=1){ee.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose(),nn.splice(t,1);continue}if(e.kind==="ring"){const r=.5+n*e.radius;e.mesh.scale.setScalar(r),e.mesh.material.opacity=.9*(1-n)}else e.kind==="proj"?(e.mesh.position.x+=(e.vx||0)*.016,e.mesh.position.z+=(e.vz||0)*.016,e.mesh.material.opacity=1-n*.6):e.kind==="trail"?(e.mesh.scale.setScalar(1-n*.8),e.mesh.material.opacity=.55*(1-n)):e.kind==="spark"?(e.mesh.position.y+=2.4*.016,e.mesh.material.opacity=.95*(1-n)):e.mesh.material.opacity=.55*(1-n)}}const $r=[];function Lh(i,t,e,n){const r=new F(new Qt(.3,8,8),new Ae({color:n.color}));r.position.copy(i),ee.add(r),$r.push({mesh:r,life:2.5,hitSet:new Set,vx:t*n.speed,vz:e*n.speed,speed:n.speed,dmg:n.dmg,pierce:!!n.pierce,blast:n.blast||0,homing:n.homing||null})}function Qn(i,t){const e=Te(),n=Math.random()*100<e.critPct,r=Math.max(1,Math.round(t*(n?1.5:1)));i.userData.hp-=r,i.userData.aggro=!0,C.lastCombatAt=Date.now();const s=i.userData.bodyMesh;return s&&s.material.color.setHex(16777215),i.userData.hitFlashUntil=performance.now()+150,i.userData.hp<=0&&_x(i),{dmg:r,crit:n}}function _x(i){const t=i.userData.def;ee.remove(i),ae.splice(ae.indexOf(i),1),hl(C.cls==="merchant"?Math.max(1,Math.round(t.xp*.5)):t.xp);const e=Math.floor(t.gold[0]+Math.random()*(t.gold[1]-t.gold[0]));C.gold+=e;const n=[];if(t.jelly&&Math.random()<t.jelly&&n.push({...hv.jelly}),t.mat&&Math.random()<t.mat.chance&&n.push({name:t.mat.name,misc:!0,sell:15}),t.equipDrop&&Math.random()<t.equipDrop){const s=["head","chest","arms","legs","belt","accessory"];n.push(ar(s[Math.floor(Math.random()*s.length)],fv(t.rarityW)))}for(const s of n){const a=C.bag.indexOf(null);a>=0?C.bag[a]=s:C.gold+=20}n.length?te(`획득: ${n.map(s=>s.name).join(", ")} (+${e}G)`):e>0&&me(`+${e}G`),C.inspect===i&&(C.inspect=null),rx(i.userData.type);const r=[...Mn.addKill(i.userData.type),...Mn.updateCollect(Js())];Ch(r),Ce(),setTimeout(()=>bh(i.userData.type,i.userData.spawnX,i.userData.spawnZ),15e3)}function Js(){const i={};return C.bag.forEach(t=>{t&&t.misc&&(i[t.name]=(i[t.name]||0)+1)}),i}const ns=document.getElementById("questModal"),vx=document.getElementById("qmTitle"),lr=document.getElementById("qmBody");function os(i,t){vx.textContent=i,lr.innerHTML=t,ns.style.display="flex"}function as(){ns.style.display="none",lr.innerHTML=""}document.getElementById("qmClose").addEventListener("click",as);ns.addEventListener("click",i=>{i.target===ns&&as()});function Dh(i,t,e,n,r,s=!1,a=null){const o=e;if(i.type==="melee"){const l=i.hits||1,c=Math.atan2(r.x,r.z);for(let u=0;u<l;u++)setTimeout(()=>Ph(t,o,n,c+(l>1?(u-(l-1)/2)*.5:0),i.arc||Math.PI*.7,i.color),u*110)}else if(i.type==="projectile"){const l=i.count||1,c=Math.atan2(r.x,r.z),u=o+3.2;for(let d=0;d<l;d++){const p=l===1?0:(d-(l-1)/2)*(i.spread||0),m=c+p;let g=t+Math.sin(m)*12,v=n+Math.cos(m)*12,f=u-2.5;!s&&a&&(g=a.position.x,v=a.position.z,f=a.position.y+1.2);const h=Math.hypot(g-t,v-n),x=Math.max(250,h/(i.speed||42)*1e3),_=new F(new Qt(.38,10,10),new Ae({color:i.color,transparent:!0}));_.position.set(t,u,n),ee.add(_),nn.push({mesh:_,born:performance.now(),dur:x,kind:"proj",vx:Math.sin(m)*(i.speed||42),vz:Math.cos(m)*(i.speed||42),endRing:!!i.blast,endColor:i.color,endPos:[g,f,v]})}}else if(i.type==="nova")gn(t,o,n,i.color,i.radius||5,.75),gn(t,o,n,16777215,(i.radius||5)*.55,.5);else if(i.type==="buff"){gn(t,o,n,i.color,3,.85);for(let l=0;l<5;l++){const c=new F(new Qt(.09,6,6),new Ae({color:i.color,transparent:!0,opacity:.95}));c.position.set(t+(Math.random()-.5)*1.4,o+.5,n+(Math.random()-.5)*1.4),ee.add(c),nn.push({mesh:c,born:performance.now()+Math.random()*250,dur:700,kind:"spark"})}}else i.type==="heal"&&gn(t,o,n,i.color,3,.85)}function xx(i){const t=Oh(),e=Nt.group.position.y,n=C.inspect&&ae.includes(C.inspect)?C.inspect:null;let r=dt.x+t.x*7,s=dt.z+t.z*7,a=Ye(r,s),o=null;n&&(o=n,r=n.position.x,s=n.position.z,a=Ye(r,s)),Dh(i,dt.x,e,dt.z,t,!0,o),i.type==="projectile"&&!o&&setTimeout(()=>gn(r,a,s,i.color,i.blast?i.blast+1:2,.5),400),me(`🔮 미리보기: ${i.name}${o?" → "+n.userData.def.name:""}`)}function Mx(){const i=Te(),t={str:0,dex:0,int:0,hp:0,mp:0,atk:0,speedPct:0},e=[];for(const r of Object.values(C.equipped))if(r&&!(typeof r.dur=="number"&&r.dur<=0)){for(const[s,a]of Object.entries(r.bonus||{}))s in t&&(t[s]+=a);e.push(`<span style="color:${r.css};">${r.name}</span>`)}const n=(r,s,a)=>`<div style="display:flex;justify-content:space-between;border-bottom:1px solid #3a2f20;padding:4px 0;"><span>${r}</span><span style="color:#FFE082;">${s}</span></div>`;os("📊 스탯 상세 — 공식과 현재값",`
    <div class="dqReward" style="margin-bottom:8px;">장비 기여: ${e.join(" · ")||"없음"} <span style="color:#9e9e9e;">(파손 장비 제외)</span></div>
    <h4 style="color:#FFD54F;margin:8px 0 2px;">힘 STR — 근접 전투</h4>
    ${n("근접 공격력",`10 + 힘×1.5 = 10 + ${Math.round(i.str*1.5)}`)}
    ${n("최대 HP",`60 + 힘×6 + 장비${t.hp?`(${t.hp})`:""} = ${i.maxHp}`)}
    <h4 style="color:#FFD54F;margin:12px 0 2px;">민 DEX — 속도와 치명타</h4>
    ${n("치명타 확률","민×0.4% (최대 40%)",`${i.critPct.toFixed(1)}% (치명타 시 ×1.5)`)}
    ${n("공격 쿨다운 감소","민×0.6% (최대 40%)")}
    ${n("이동속도",`민×0.3%${t.speedPct?` + 장비 ${t.speedPct}%`:""}`)}
    <h4 style="color:#FFD54F;margin:12px 0 2px;">지 INT — 주문 마법</h4>
    ${n("주문 공격력",`10 + 지×1.5 = 10 + ${Math.round(i.int*1.5)}`)}
    ${n("최대 MP",`40 + 지×4 + 장비${t.mp?`(${t.mp})`:""} = ${i.maxMp}`)}
    <h4 style="color:#FFD54F;margin:12px 0 2px;">파생 요약</h4>
    ${n("기본 공격(주스탯)",`${We[C.cls].spell?"주문력":"공격력"} 기준`,`${Math.round(i.mainAtk)}${ni("atkPct")?` ×버프${ni("atkPct")}%`:""}`)}
    ${n("현재 HP/MP",`HP ${Math.round(C.hp)}/${i.maxHp} · MP ${Math.round(C.mp)}/${i.maxMp}`)}
    <div style="color:#9e9e9e;margin-top:8px;font-size:11px;">치명타는 모든 공격에 적용되며 피격 시 데미지 ×1.5. 쿨다운 감소는 기본 공격과 스킬 모두 적용.</div>`)}function Ih(i){const t=js[i];if(!t)return;const e=C.cls==="merchant";let n="";const r=t.stock().map((c,u)=>{const d=Math.max(1,Math.round(c.price*(e?.8:1))),p=C.gold>=d;return`<div class="shopRow"><span><span style="color:${c.css||"#ddd"};">${c.name}</span> <span style="color:#9e9e9e;font-size:11px;">${c.desc||dv(c)}</span></span><span><b style="color:#FFE082;">${d}G</b> <button class="dlgBtn sm" data-buy="${u}" ${p?"":'disabled style="opacity:.4;cursor:default;"'}>구매</button></span></div>`}).join(""),s=c=>Object.values(C.equipped).some(u=>u===c),a=C.bag.map((c,u)=>{if(!c||s(c))return"";const d=Math.max(1,Math.round((c.sell??Math.round((c.value||0)/2))*(e?1.5:1)));return`<div class="shopRow"><span><span style="color:${c.css||"#d8cdb8"};">${c.name}</span> ${c.slot?`<span style="color:#9e9e9e;font-size:11px;">내구도 ${c.dur}/${c.maxDur}</span>`:""}</span><span>${d}G <button class="dlgBtn sm" data-sell="${u}">판매</button></span></div>`}).join("");e&&(n='<div style="color:#81C784;font-size:11px;margin-bottom:6px;">💰 상인 혜택: 구매 20% 할인 · 판매 +50% · 판매 시 경험치 획득!</div>');let o="";if(t.repair){const c=[...Object.values(C.equipped).filter(Boolean),...C.bag.filter(p=>p&&p.slot)];let u=0;o=`<h4 style="color:#FFD54F;margin:12px 0 4px;">🔧 장비 수리 — 2G/포인트</h4>${c.map((p,m)=>{const g=p.maxDur-p.dur;if(g<=0)return"";const v=g*2;u+=v;const f=(p.slot||"x")+"_"+m;return`<div class="shopRow"><span><span style="color:${p.css};">${p.name}</span> <span style="color:${p.dur===0?"#ff5252":"#9e9e9e"};font-size:11px;">${p.dur}/${p.maxDur}</span></span><span>${v}G <button class="dlgBtn sm" data-repair-key="${f}">수리</button></span></div>`}).join("")||'<div style="color:#66BB6A;">모든 장비가 정상입니다.</div>'}
      ${u>0?`<div style="text-align:right;margin-top:6px;"><button class="dlgBtn" data-repair-all="1">전체 수리 (${u}G)</button></div>`:""}`}os(`🏪 ${t.name} — 소지금 ${C.gold}G`,`
    ${n}
    <h4 style="color:#FFD54F;margin:0 0 4px;">🛒 구매</h4>${r}
    <h4 style="color:#FFD54F;margin:12px 0 4px;">💰 판매</h4>${a||'<div style="color:#666;">팔 수 있는 물건이 없습니다</div>'}
    ${o}`);const l=()=>{as(),Ih(i),Ce(),Pi()};lr.querySelectorAll("[data-buy]").forEach(c=>c.addEventListener("click",()=>{const u=t.stock()[+c.dataset.buy],d=Math.max(1,Math.round(u.price*(C.cls==="merchant"?.8:1)));if(C.gold<d){me("골드가 부족합니다");return}const p=C.bag.indexOf(null);if(p<0){me("가방이 가득 찼습니다");return}C.gold-=d,C.bag[p]={...u},te(`구매: ${u.name} (−${d}G)`),l()})),lr.querySelectorAll("[data-sell]").forEach(c=>c.addEventListener("click",()=>{const u=+c.dataset.sell,d=C.bag[u];if(!d||s(d))return;const p=Math.max(1,Math.round((d.sell??Math.round((d.value||0)/2))*(C.cls==="merchant"?1.5:1)));C.bag[u]=null,C.gold+=p,te(`판매: ${d.name} (+${p}G)`),C.cls==="merchant"&&hl(Math.max(1,Math.round(p*.8))),l()})),lr.querySelectorAll("[data-repair-key]").forEach(c=>c.addEventListener("click",()=>{const u=c.dataset.repairKey,d=[...Object.values(C.equipped).filter(Boolean),...C.bag.filter(v=>v&&v.slot)],p=+u.split("_")[1],m=d[p];if(!m)return;const g=(m.maxDur-m.dur)*2;if(C.gold<g){me("골드가 부족합니다");return}C.gold-=g,m.dur=m.maxDur,te(`수리 완료: ${m.name} (${g}G)`),fo(),l()})),lr.querySelectorAll("[data-repair-all]").forEach(c=>c.addEventListener("click",()=>{const u=[...Object.values(C.equipped).filter(Boolean),...C.bag.filter(p=>p&&p.slot)];let d=0;if(u.forEach(p=>{const m=p.maxDur-p.dur;m>0&&(d+=m*2,p.dur=p.maxDur)}),!(d<=0)){if(C.gold<d){me("골드가 부족합니다");return}C.gold-=d,te(`전체 수리 완료 (${d}G)`),fo(),l()}}))}function uu(i){os("✔ 퀘스트 완료 — "+i.title,`
    <p style="color:#d8cdb8;">"${i.outro}"</p>
    <div class="dqReward">보수: <b style="color:#FFE082;">${i.rewardGold}G</b>${i.rewardItem?` + <b style="color:#FFE082;">${Ti[i.rewardItem].name}</b>`:""}</div>
    <div style="text-align:center;margin-top:12px;"><button class="dlgBtn" id="qmRewardBtn">보상 받기</button></div>`),document.getElementById("qmRewardBtn").addEventListener("click",()=>{Ah(i),as(),Ce()})}function yx(i){const t=Tr[i.npc],e=i.type==="kill"?`${i.target} ${i.goal}마리 사냥`:i.type==="collect"?`${i.target} ${i.goal}개 수집`:`레벨 ${i.goal} 달성`,n=i.state==="offered"?"미수락 (NPC에게 수락)":i.state==="active"?`진행 중 (${i.count}/${i.goal})`:i.state==="completed"?'<span style="color:#FFD54F;">완료 가능 — 의뢰인에게 보고!</span>':'<span style="color:#66BB6A;">완료</span>';os(`📜 ${i.title}`,`
    <p style="color:#d8cdb8;">"${i.intro}"</p>
    <div class="dqReward">의뢰인: ${t.name} (${t.role})</div>
    <div class="dqReward">목표: ${e} · 현재: ${i.count}/${i.goal}</div>
    <div class="dqReward">보수: ${i.rewardGold}G${i.rewardItem?` + ${Ti[i.rewardItem].name}`:""}</div>
    <div class="dqReward">상태: ${n}</div>
    ${i.state==="completed"?`<div style="color:#FFD54F;margin-top:8px;">→ ${t.name}에게 E키로 대화하고 [퀘스트 완료]를 누르면 보상을 받습니다.</div>`:""}
    ${i.state==="active"?'<div style="color:#bbb;margin-top:8px;">→ 목표 달성 후 의뢰인에게 보고하면 완료됩니다.</div>':""}`)}function Sx(){const i=Ri(),t=ho.map((n,r)=>{const s=n.state==="done"?"✔":r===yi?"▶":"·",a=n.state==="done"?"완료":n.state==="completed"?"보고 가능!":r===yi?n.state==="active"?`진행 ${n.count}/${n.goal}`:"수락 필요":"잠김";return`<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #3a2f20;color:${n.state==="done"?"#66BB6A":r===yi?"#FFE082":"#777"};"><span>${s} ${n.title}</span><span>${a}</span></div>`}).join("");let e;if(i){const n=Tr[i.npc];e=`<div class="dlgCard main">
      <div class="dqTitle">⭐ 현재 챕터: ${i.title}</div>
      <div class="dqIntro">"${i.state==="offered"?i.intro:"의뢰를 진행 중입니다."}"</div>
      <div class="dqReward">의뢰인: ${n.name} (${n.role}) · 위치: 마을 ${i.npc==="giovanni"||i.npc==="ugo"?"북쪽 팔라초":i.npc==="brunelleschi"?"동쪽 대성당 공사장":i.npc==="lucrezia"?"중앙 광장":"각 건물 앞"}</div>
      <div class="dqReward">목표: ${i.type==="level"?`레벨 ${i.goal} 달성`:`${i.target} ${i.goal} 마리`} (${i.count}/${i.goal}) · 보수: ${i.rewardGold}G${i.rewardItem?` + ${Ti[i.rewardItem].name}`:""}</div>
      ${i.state==="completed"?'<div style="color:#FFD54F;margin-top:6px;">✔ 목표 달성! 의뢰인에게 보고하면 다음 챕터가 열립니다.</div>':""}
    </div>`}else e='<div class="dlgCard done"><div class="dqTitle">✔ 모든 챕터 완료</div><div class="dqIntro">피렌체의 아침이 밝았습니다.</div></div>';os("⭐ 메인 스토리 — 피렌체의 아침",`
    ${e}
    <h4 style="color:#FFD54F;margin:14px 0 4px;">챕터 목록</h4>${t}
    <div style="background:rgba(255,213,79,.07);border:1px solid #5a4a30;border-radius:8px;padding:10px 12px;margin-top:12px;color:#d8cdb8;">
      <b style="color:#FFD54F;">진행 방법</b><br>
      ① 사이드바 상단의 의뢰인 이름 확인 → 그에게 가서 <b>E키 대화</b><br>
      ② ⭐ 스토리 카드에서 <b>수락</b> → ③ 목표 달성 (사냥 / 수집 / 레벨)<br>
      ④ 다시 의뢰인에게 가서 <b>[보고하기]</b> → 보상 수령 & 다음 챕터 해금<br>
      <span style="color:#9e9e9e;">한 챕터가 끝나야 다음 챕터가 열립니다. 사이드 의뢰는 자유롭게 병행 가능.</span>
    </div>`)}function hl(i){if(!(C.lv>=tu)){for(C.xp+=i;C.lv<tu&&C.xp>=co(C.lv);){C.xp-=co(C.lv),C.lv+=1;const t=Te();C.hp=t.maxHp,C.mp=t.maxMp,gn(dt.x,Nt.group.position.y,dt.z,16766287,5,.7),me(`LEVEL UP!  Lv.${C.lv}`);const e=yo(C.cls,C.lv,C.learned.map(r=>r.name));e.length&&te(`✨ 스킬 배움 가능: ${e.map(r=>r.name).join(", ")} — 서쪽 신전(지아노티)에서 재료와 함께 배우세요`),ol(C.cls,C.lv,C.gender);const n=Mn.checkLevel(C.lv);Ch(n),sx(C.lv)}Ce(),Pi(),Li()}}function Fh(){const i=Te();C.hp=Math.min(C.hp,i.maxHp),C.mp=Math.min(C.mp,i.maxMp)}function fo(){Xv(Nt,C.equipped),Ex()}function Ex(){if(!Nt||!Nt.gearLayer)return;const i=Nt.gearLayer;i.clear();for(const[t,e]of Object.entries(C.equipped))if(e)for(const n of Av(t,e))i.add(n)}function Uh(i){const t=C.bag[i];if(!t)return;if(t.usable){const n=Te();if(t.usable==="hp"){if(C.hp>=n.maxHp){te("HP가 이미 가득합니다.");return}C.hp=Math.min(n.maxHp,C.hp+n.maxHp*.5),me(`HP 물약 사용 — +${Math.round(n.maxHp*.5)}`)}else if(t.usable==="mp"){if(C.mp>=n.maxMp){te("MP가 이미 가득합니다.");return}C.mp=Math.min(n.maxMp,C.mp+n.maxMp*.5),me(`MP 물약 사용 — +${Math.round(n.maxMp*.5)}`)}C.bag[i]=null,Ce(),Li();return}if(t.misc){te(`${t.name} — 상점에서 판매하거나 의뢰에 쓰입니다.`);return}const e=C.equipped[t.slot];C.equipped[t.slot]=t,C.bag[i]=e||null,Fh(),fo(),Ce()}function wx(i){const t=C.equipped[i];if(!t)return;const e=C.bag.indexOf(null);if(e<0){te("가방이 가득 찼습니다.");return}C.bag[e]=t,C.equipped[i]=null,Fh(),fo(),Ce()}const In=new Map;function Hs(i){return We[i]&&We[i].color||5025616}function bx(i,t,e){let n=(t-i)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),i+n*e}const Nh=new Map;for(const i of Object.values(We))i.skills.forEach(t=>Nh.set(t.name,t));xv({onPeerJoin(i,t,e,n,r){if(In.has(i))return;const s=Na(Hs(t),n==="f"?"f":"m");s.baseColor=Hs(t);const a=iu(r||i.slice(0,4),t);s.group.add(a),s.group.position.set((Math.random()-.5)*20,0,(Math.random()-.5)*20),ee.add(s.group),In.set(i,{...s,label:a,name:r||i.slice(0,4),cls:t||null,gender:n==="f"?"f":"m",lv:e||1,tx:s.group.position.x,tz:s.group.position.z,ry:0})},onPeerMove(i,t,e,n){const r=In.get(i);r&&(r.tx=Math.max(-Fe,Math.min(Fe,t)),r.tz=Math.max(-Fe,Math.min(Fe,e)),r.ry=n)},onPeerMeta(i,t,e,n,r){const s=In.get(i);if(!s)return;const a=t&&t!==s.cls||n&&n!==s.gender,o=s.group.position.clone();if(a){ee.remove(s.group),s.cls=t||s.cls,s.gender=n==="f"||n==="m"?n:s.gender;const l=Na(Hs(s.cls),s.gender);l.baseColor=Hs(s.cls),l.group.position.copy(o),s.label&&l.group.add(s.label),ee.add(l.group),Object.assign(s,l,{group:l.group})}r&&r!==s.name&&(s.name=r,s.label&&(s.group.remove(s.label),s.label=iu(r,s.cls),s.group.add(s.label))),s.lv=e},onPeerLeave(i){const t=In.get(i);t&&(ee.remove(t.group),In.delete(i))},onPeerFx(i,t,e,n){const r=Nh.get(t),s=r?r.color:16766287,a=r&&r.radius?r.radius:4;gn(e,Ye(e,n),n,s,a,.45)},onFull(){me("서버 정원 초과 (30/30)")}});const cr={},ma=document.getElementById("chatInput");function qr(){const i=document.activeElement;return!!i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA")}let ii=!1,Gs=null;const za=document.getElementById("dialogueBox"),Tx=document.getElementById("dlgName"),Ax=document.getElementById("dlgText"),Pn=document.getElementById("dlgQuest"),ga=document.getElementById("interactPrompt");function dl(){return qr()||ii}function ir(i){ii=!0,Tx.textContent=`${i.emblem} ${i.name} — ${i.role}`;const t=document.getElementById("dlgPortrait");if(t&&(t.style.display="block",t.onerror=()=>{t.style.display="none"},t.src=`/portraits/${i.id}.png`),Ax.textContent=`${i.greeting} "${i.lines[Math.floor(Math.random()*i.lines.length)]}"`,i.id==="giannoti"){const o=C.learned.map(u=>u.name);yo(C.cls,C.lv,o);const l=Js(),c=We[C.cls].skills.map(u=>{const d=Ua(u.lv),p=l[d.item]||0,m=C.gold>=d.gold&&p>=d.count;let g,v="";return o.includes(u.name)?(g='<span style="color:#66BB6A;">✔ 습득</span>',v=`<button class="dlgBtn sm" data-preview="${u.name}">모션 보기</button>`):u.lv>C.lv?g=`<span style="color:#666;">잠김 Lv.${u.lv}</span> <span style="color:#888;font-size:10px;">준비물: ${d.item}×${d.count} + ${d.gold}G</span>`:(g=`<span style="color:${m?"#FFD54F":"#ef9a9a"};">배움 가능 (${p}/${d.count}·${d.gold}G)</span>`,v=`<button class="dlgBtn sm" data-learn="${u.name}" ${m?"":'disabled style="opacity:.4;"'}>배우기</button>
               <button class="dlgBtn sm" data-preview="${u.name}">모션 보기</button>`),`<div class="shopRow"><span><b style="color:#FFD54F;">${u.name}</b> <span style="color:#9e9e9e;font-size:11px;">Lv.${u.lv} · ${u.type}</span></span><span>${g} ${v}</span></div>`}).join("");Pn.innerHTML=`<div class="dlgCard main"><div class="dqTitle">📖 스킬의 신전</div>
      <div class="dqIntro">"${i.greeting}" 스킬은 레벨이 닿아야 배울 수 있고, 재료+골드가 필요하네. [모션 보기]를 누르면 직접 보여주지.</div></div>
      <div class="dlgCard"><div class="dqTitle">${We[C.cls].name} 스킬 로드맵 (${C.learned.length}/20)</div></div>${c}`,Pn.querySelectorAll("[data-learn]").forEach(u=>u.addEventListener("click",()=>{const d=u.dataset.learn,p=We[C.cls].skills.find(f=>f.name===d),m=Ua(p.lv),g=Js()[m.item]||0;if(C.gold<m.gold||g<m.count){me("재료/골드가 부족합니다");return}C.gold-=m.gold,fx(m.item,m.count),C.learned.push(p);const v=C.bindings.findIndex(f=>!f);v>=0&&(C.bindings[v]=p.name),te(`✨ 스킬 습득: [${p.name}] — K 스킬북에서 드래그해 단축키에 배치하세요`),Pi(),Ce(),ir(i)})),Pn.querySelectorAll("[data-preview]").forEach(u=>u.addEventListener("click",()=>{const d=We[C.cls].skills.find(p=>p.name===u.dataset.preview);d&&xx(d)})),za.style.display="block";return}let e="";const n=Ri();if(n)if(n.npc===i.id)if(n.state==="offered"){const o=`${n.rewardGold}G${n.rewardItem?` + ${Ti[n.rewardItem].name}`:""}`;e=`<div class="dlgCard main">
          <div class="dqTitle">⭐ 메인 스토리 — ${n.title}</div>
          <div class="dqIntro">"${n.intro}"</div>
          <div class="dqReward">보수: ${o} · 목표: ${n.type==="level"?`레벨 ${n.goal} 달성`:`${n.target} ${n.goal}마리`}</div>
          <button class="dlgBtn" data-main-accept="1">수락</button>
        </div>`}else n.state==="active"?e=`<div class="dlgCard"><div class="dqTitle">⭐ ${n.title} <span style="color:#FFD54F;">(${n.count}/${n.goal})</span></div><div class="dqIntro">아직이군. 목표를 채우고 돌아오게.</div></div>`:n.state==="completed"&&(e=`<div class="dlgCard main">
          <div class="dqTitle">⭐ ${n.title} — 보고를 기다린다</div>
          <button class="dlgBtn" data-main-turnin="1">보고하기 (완료)</button>
        </div>`);else n.state==="offered"&&(e=`<div class="dlgCard"><div class="dqTitle">⭐ 메인 스토리</div><div class="dqIntro">"${Tr[n.npc].name}를 찾아가 보세요. 중요한 이야기가 있다고 하던데."</div></div>`);const s=Mn.quests.filter(o=>o.npc===i.id).map(o=>{if(o.state==="offered"){const l=`${o.rewardGold}G${o.rewardItem?` + ${Ti[o.rewardItem].name}`:""}`;return`<div class="dlgCard">
        <div class="dqTitle">📜 ${o.title}</div>
        <div class="dqIntro">"${o.intro}"</div>
        <div class="dqReward">보수: ${l} · 목표: ${o.type==="level"?`레벨 ${o.goal}`:`${o.target} ${o.goal}개`}</div>
        <button class="dlgBtn" data-accept="${o.id}">의뢰 수락</button>
      </div>`}else{if(o.state==="active")return`<div class="dlgCard"><div class="dqTitle">⏳ ${o.title} <span style="color:#FFD54F;">(${o.count}/${o.goal})</span></div></div>`;if(o.state==="completed")return`<div class="dlgCard">
        <div class="dqTitle">✔ ${o.title} — 완료 가능</div>
        <div class="dqIntro">"다 해오셨네요! 보수를 받아가세요."</div>
        <button class="dlgBtn" data-turnin="${o.id}">퀘스트 완료</button>
      </div>`;if(o.state==="done")return`<div class="dlgCard done"><div class="dqTitle">✔ ${o.title}</div><div class="dqIntro">"${o.outro}"</div></div>`}return""}).join(""),a=js[i.id]?`<div class="dlgCard"><button class="dlgBtn" data-shop="1">🏪 ${js[i.id].name} — 물건 사고팔기${js[i.id].repair?" · 수리":""}</button></div>`:"";Pn.innerHTML=e+s+a,Pn.querySelectorAll("[data-shop]").forEach(o=>{o.addEventListener("click",()=>Ih(i.id))}),Pn.querySelectorAll("[data-accept]").forEach(o=>{o.addEventListener("click",()=>{const l=Mn.accept(o.dataset.accept);l&&(Mn.updateCollect(Js()),te(`의뢰 수락: ${l.title} — 퀘스트 추적 시작`),Ce(),me(`📜 ${l.title}`)),ir(i)})}),Pn.querySelectorAll("[data-turnin]").forEach(o=>{o.addEventListener("click",()=>{const l=Mn.turnIn(o.dataset.turnin);l&&uu(l),ir(i)})}),Pn.querySelectorAll("[data-main-accept]").forEach(o=>{o.addEventListener("click",()=>{ix(),ir(i)})}),Pn.querySelectorAll("[data-main-turnin]").forEach(o=>{o.addEventListener("click",()=>{const l=ox();l&&uu(l),ir(i)})}),za.style.display="block"}function ka(){ii=!1,za.style.display="none"}const yr=document.getElementById("skillbookPanel");document.getElementById("sbClose").addEventListener("click",()=>yr.style.display="none");function Cx(){if(yr.style.display==="block"){yr.style.display="none";return}Rx()}function Rx(){const i=document.getElementById("sbGrid"),t=C.learned.map(s=>s.name),e=C.learned.map(s=>{const a=C.bindings.findIndex(l=>l===s.name),o=a>=0?`단축키 ${Ks[a%8]} (${Math.floor(a/8)+1}p)`:"미배치";return`<div class="sbSkill" draggable="true" data-sb="${s.name}" title="드래그해서 단축키 칸에 놓기">
      <img src="${Rh(s)}" alt="" />
      <div><b style="color:${s.css||"#FFD54F"};">${s.name}</b><br><span style="color:#9e9e9e;font-size:11px;">Lv.${s.lv} · MP ${s.mp} · ${s.type}</span></div>
      <span class="slotNo">${o}</span>
    </div>`}).join(""),r=yo(C.cls,C.lv,t).map(s=>{const a=Ua(s.lv);return`<div style="color:#B388FF;font-size:11px;">✨ 배움 가능: ${s.name} (Lv.${s.lv}) — ${a.item}×${a.count} + ${a.gold}G</div>`}).join("");i.innerHTML=e||`<div style="color:#666;">배운 스킬이 없습니다 — 서쪽 신전에서 배우세요</div><div style="margin-top:8px;">${r}</div>`,i.querySelectorAll("[data-sb]").forEach(s=>{s.addEventListener("dragstart",a=>a.dataTransfer.setData("text/plain",s.dataset.sb))}),yr.style.display="block"}document.getElementById("dlgClose").addEventListener("click",ka);window.addEventListener("keydown",i=>{if(i.code==="Escape"){if(ns.style.display==="flex"){as();return}if(yr.style.display==="block"){yr.style.display="none";return}if(ii){ka();return}}if(i.code==="Tab"){i.preventDefault(),document.activeElement===ma?ma.blur():ma.focus();return}if(i.code==="KeyC"&&!qr()&&C.cls&&C.learned.length>8){C.skillPage=(C.skillPage+1)%Math.max(1,Math.ceil(C.learned.length/8)),Pi(),me(`스킬 페이지 ${C.skillPage+1}`);return}if(i.code==="KeyK"&&!qr()&&C.cls){Cx();return}if(i.code==="KeyE"&&!qr()&&C.cls){if(ii)ka();else{let t=null;for(const e of Oa)if(Math.hypot(e.group.position.x-dt.x,e.group.position.z-dt.z)<3.6){t=e.def;break}t&&ir(t)}return}if(!dl()){if(cr[i.code]=!0,i.code==="Digit9"){Ha("hp");return}if(i.code==="Digit0"){Ha("mp");return}/^Digit[1-8]$/.test(i.code)&&zh(+i.code.slice(5)-1)}});window.addEventListener("keyup",i=>{cr[i.code]=!1});function Ha(i){if(!C.cls||C.dead)return;const t=C.bag.findIndex(e=>e&&e.usable===i);if(t<0){me(i==="hp"?"HP 물약이 없습니다 (물약상점 구매)":"MP 물약이 없습니다");return}Uh(t)}const dt={x:0,z:0,speed:11};let Nt=null,dr=null,hu=0,du=new P(0,0,-1);function Oh(){const i=new P(0,0,-1).applyQuaternion(zn.quaternion);return i.y=0,i.normalize(),i}function Bh(){return du=Oh(),du}window.addEventListener("keydown",i=>{i.code!=="Space"||dl()||!C.cls||(i.preventDefault(),Lx())});const Px={warrior:{kind:"melee",range:3.8,arc:Math.PI*.55,power:1,cd:600,color:14737632},rogue:{kind:"melee",range:3.3,arc:Math.PI*.38,power:.85,cd:430,color:13538264},mage:{kind:"lightning",range:14,power:.95,cd:700,color:10479871},priest:{kind:"holy",range:11,power:.9,cd:700,color:16769674},merchant:{kind:"projectile",speed:46,power:.85,cd:650,color:16766287}};function Lx(){const i=performance.now(),t=Te(),e=Px[C.cls],n=e.cd*t.cdMult*(1-ni("cdPct")/100);if(i<hu)return;hu=i+n,qe.t=1;const r=Bh(),s=Nt.group.position.y;if(e.kind==="melee"){Ph(dt.x,s,dt.z,Math.atan2(r.x,r.z),e.arc,e.color);for(const a of ae.slice()){const o=a.position.x-dt.x,l=a.position.z-dt.z;if(Math.hypot(o,l)>e.range+(a.userData.def.scale-1)*1.5)continue;let d=(Math.atan2(o,l)-Math.atan2(r.x,r.z))%(Math.PI*2);d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2),Math.abs(d)<=e.arc/2&&Qn(a,Xr()*e.power)}}else if(e.kind==="lightning"){let a=new P(dt.x+r.x*e.range,s+1.1,dt.z+r.z*e.range),o=C.inspect&&ae.includes(C.inspect)&&Math.hypot(C.inspect.position.x-dt.x,C.inspect.position.z-dt.z)<=e.range+2?C.inspect:null,l=o?0:1/0;for(const u of ae){const d=u.position.x-dt.x,p=u.position.z-dt.z,m=Math.hypot(d,p);if(m>e.range)continue;let v=(Math.atan2(d,p)-Math.atan2(r.x,r.z))%(Math.PI*2);v>Math.PI&&(v-=Math.PI*2),v<-Math.PI&&(v+=Math.PI*2),!(Math.abs(v)>.32)&&m<l&&(l=m,o=u)}o&&a.set(o.position.x,o.position.y+1,o.position.z);const c=new P(dt.x+r.x*.6,s+3.4,dt.z+r.z*.6);px(c,a,e.color);for(const u of ae.slice())Math.hypot(u.position.x-a.x,u.position.z-a.z)<2.4&&Qn(u,t.mainAtk*e.power)}else if(e.kind==="holy"){let a=new P(dt.x+r.x*e.range,s+.1,dt.z+r.z*e.range),o=C.inspect&&ae.includes(C.inspect)&&Math.hypot(C.inspect.position.x-dt.x,C.inspect.position.z-dt.z)<=e.range+2?C.inspect:null,l=o?0:1/0;for(const c of ae){const u=c.position.x-dt.x,d=c.position.z-dt.z,p=Math.hypot(u,d);if(p>e.range+1)continue;let g=(Math.atan2(u,d)-Math.atan2(r.x,r.z))%(Math.PI*2);g>Math.PI&&(g-=Math.PI*2),g<-Math.PI&&(g+=Math.PI*2),!(Math.abs(g)>.4)&&p<l&&(l=p,o=c)}o&&a.set(o.position.x,Ye(o.position.x,o.position.z),o.position.z),mx(a);for(const c of ae.slice())Math.hypot(c.position.x-a.x,c.position.z-a.z)<2.6&&Qn(c,t.mainAtk*e.power)}else Lh(new P(dt.x,s+3.2,dt.z),r.x,r.z,{speed:e.speed,dmg:t.mainAtk*e.power,color:e.color});C.lastCombatAt=Date.now()}function zh(i){if(!C.cls||C.dead)return;const t=ul(C.skillPage*8+i);if(!t)return;const e=Date.now(),n=Te(),r=t.cd*1e3*n.cdMult*(1-ni("cdPct")/100);if((Ba.get(t.name)||0)>e)return;if(C.mp<t.mp){me("MP가 부족합니다");return}C.mp-=t.mp,Ba.set(t.name,e+r),C.lastCombatAt=Date.now(),qe.t=1;const s=Bh(),a=Nt.group.position.y;yv(t.name,dt.x,dt.z,s.x,s.z);const o=C.inspect&&ae.includes(C.inspect)?C.inspect:null;if(t.type!=="projectile"&&Dh(t,dt.x,a,dt.z,s,!1,o),t.type==="melee"){let l=Math.atan2(s.x,s.z);o&&(l=Math.atan2(o.position.x-dt.x,o.position.z-dt.z),Nt.group.rotation.y=l);const c=t.hits||1,u=5.5+(o?1.5:0);for(const d of ae.slice()){const p=d.position.x-dt.x,m=d.position.z-dt.z;if(Math.hypot(p,m)>u)continue;if(o&&d===o){Qn(d,Xr()*t.power*c);continue}let f=(Math.atan2(p,m)-l)%(Math.PI*2);f>Math.PI&&(f-=Math.PI*2),f<-Math.PI&&(f+=Math.PI*2),(t.arc>=Math.PI*1.9||Math.abs(f)<=t.arc/2)&&Qn(d,Xr()*t.power*c)}}else if(t.type==="projectile")for(let l=0;l<(t.count||1);l++)setTimeout(()=>{if(C.dead)return;const c=new P(dt.x,Nt.group.position.y+3.2,dt.z),u=Te();Lh(c,s.x,s.z,{speed:t.speed||42,dmg:u.spellPower*t.power,pierce:t.pierce,blast:t.blast,color:t.color,homing:o,count:t.count})},l*90);else if(t.type==="nova")for(const l of ae.slice())Math.hypot(l.position.x-dt.x,l.position.z-dt.z)<=t.radius+1.5&&(Qn(l,n.spell?n.spellPower*t.power:Xr()*t.power),t.taunt&&(l.userData.aggro=!0));else if(t.type==="buff"){if(C.buffs.push({...t,until:Date.now()+t.dur*1e3}),t.healPct){const l=Te();C.hp=Math.min(l.maxHp,C.hp+l.maxHp*t.healPct/100)}me(`${t.name} 발동!`)}else if(t.type==="heal"){const l=Te();C.hp=Math.min(l.maxHp,C.hp+l.maxHp*t.healPct/100),me(`HP 회복 +${Math.round(l.maxHp*t.healPct/100)}`)}Li()}function Dx(i){if(C.dead||performance.now()<C.invulnUntil)return;const t=Math.max(1,Math.round(i*(1-jv()/100)));C.hp-=t,C.lastCombatAt=Date.now();const e=[];for(const n of Object.values(C.equipped))!n||typeof n.dur!="number"||n.dur<=0||(n.dur-=1,n.dur===0&&e.push(n.name));e.length&&(te(`⚠ 장비 파손: ${e.join(", ")} — 보너스가 사라졌습니다! 대장간(토르발드)에서 수리하세요`),C.hp=Math.min(C.hp,Te().maxHp),Ce()),C.hp<=0&&(C.dead=!0,C.hp=0,te("쓰러졌습니다... 마을에서 부활합니다."),setTimeout(()=>{const n=Te();C.dead=!1,C.hp=n.maxHp,C.mp=n.maxMp,dt.x=0,dt.z=0,C.invulnUntil=performance.now()+2500,te("마을에서 부활했습니다. (3초 무적)")},2e3)),Li()}function Vs(i){return 80+i/Fe*70}function Ws(i){return 80+i/Fe*70}function Ix(){Ge.fillStyle="#000",Ge.fillRect(0,0,160,160),Ge.fillStyle="#4CAF50",Ge.fillRect(10,10,140,140),Ge.fillStyle="#42A5F5",Ge.beginPath(),Ge.arc(Vs(xr.x),Ws(xr.z),lo/Fe*70,0,Math.PI*2),Ge.fill(),Ge.fillStyle="#26C6DA",In.forEach(i=>Ge.fillRect(Vs(i.group.position.x)-1,Ws(i.group.position.z)-1,3,3)),Ge.fillStyle="#F44336",ae.forEach(i=>Ge.fillRect(Vs(i.position.x)-1,Ws(i.position.z)-1,3,3)),Ge.fillStyle="#FFEB3B",Ge.beginPath(),Ge.arc(Vs(dt.x),Ws(dt.z),4,0,Math.PI*2),Ge.fill()}const Ar=await ax();C.cls=Ar.cls;C.gender=Ar.gender;C.name=Ar.name;const Cr=We[Ar.cls];Nt=Na(Cr.color,Ar.gender);dh(C.name);Nt.baseColor=Cr.color;ph(Nt.head);Nt.gearLayer=new he;Nt.group.add(Nt.gearLayer);ee.add(Nt.group);dr=$v(Cr.weapon);Nt.group.add(dr);Nt.staffOrb=Cr.weapon==="staff"?dr.userData.orb:null;const kh=Te();C.hp=kh.maxHp;C.mp=kh.maxMp;document.getElementById("classSelect").style.display="none";te(`피렌체, 1429년 — 당신은 코시모 디 조반니 데 메디치. (${Cr.name}의 길)`);te("⭐ 팔라초 메디치의 조반니(아버지)에게 말을 걸어 메인 스토리를 시작하세요 — 우측 ⭐ 메인 스토리 클릭하면 진행 방법이 나옵니다");ol(C.cls,C.lv,C.gender);dh(C.name);Ce();Pi();Li();me(`${Cr.name} · ${Ar.gender==="f"?"여성":"남성"} 선택!`);window.addEventListener("resize",()=>{zn.aspect=window.innerWidth/window.innerHeight,zn.updateProjectionMatrix(),uo.setSize(window.innerWidth,window.innerHeight)});C.inspect=null;const tr=document.getElementById("mobPlate"),Fx=document.getElementById("mobName"),Ux=document.getElementById("mobLv"),Nx=document.getElementById("mobHpFill");uo.domElement.addEventListener("pointerdown",i=>{if(qr()||ii||i.target.closest("#sidebar")||i.target.closest("#chatbox")||i.target.closest("#skillbookPanel"))return;const t=uo.domElement.getBoundingClientRect(),e=new rt((i.clientX-t.left)/t.width*2-1,-((i.clientY-t.top)/t.height)*2+1),n=new z_;n.setFromCamera(e,zn);const r=n.intersectObjects(ae,!0);if(r.length){let s=r[0].object;for(;s.parent&&!ae.includes(s);)s=s.parent;if(ae.includes(s)){C.inspect=s,te(`${s.userData.def.name} Lv.${s.userData.def.level} — HP ${s.userData.hp}/${s.userData.maxHp}`);return}}C.inspect=null});function Ox(){const i=C.inspect;if(!i||!ae.includes(i)){tr.style.display==="block"&&(tr.style.display="none"),i&&!ae.includes(i)&&(C.inspect=null);return}const t=i.position.clone();if(t.y+=3.4*(i.userData.def.scale||1),t.project(zn),t.z>1){tr.style.display="none";return}tr.style.display="block",tr.style.left=(t.x*.5+.5)*window.innerWidth+"px",tr.style.top=(-t.y*.5+.5)*window.innerHeight+"px",Fx.textContent=`${i.userData.def.name}`,Ux.textContent=`Lv.${i.userData.def.level} · HP ${i.userData.hp}/${i.userData.maxHp}`,Nx.style.width=`${Math.max(0,i.userData.hp/i.userData.maxHp*100)}%`}const Bx=new B_,kr={t:0},qe={t:0};let _a=0,va=0,fu=C.cls,pu=C.lv,mu=C.gender;(function i(){requestAnimationFrame(i);const t=Math.min(Bx.getDelta(),.1);ei.update();const e=dt.speed*Te().speedMult*(1+ni("speedPct")/100)*t;let n=0,r=0;!dl()&&!C.dead&&(cr.KeyW&&(r+=1),cr.KeyS&&(r-=1),cr.KeyA&&(n-=1),cr.KeyD&&(n+=1));const s=n!==0||r!==0;if(s){const g=new P;zn.getWorldDirection(g),g.y=0,g.normalize();const v=new P().crossVectors(g,new P(0,1,0)).normalize(),f=v.x*n+g.x*r,h=v.z*n+g.z*r,x=Math.hypot(f,h);x>0&&(dt.x+=f/x*e,dt.z+=h/x*e),Nt.group.rotation.y=Math.atan2(f,h),kr.t+=t*10}else kr.t*=.9;qe.t=Math.max(0,qe.t-t*8),dt.x=Math.max(-Fe+10,Math.min(Fe-10,dt.x)),dt.z=Math.max(-Fe+10,Math.min(Fe-10,dt.z)),Nt.group.position.x=dt.x,Nt.group.position.z=dt.z,Nt.group.position.y=Ye(dt.x,dt.z);const a=Math.sin(kr.t)*.5;Nt.leftArm.rotation.x=a,Nt.rightArm.rotation.x=-a,Nt.leftLeg.rotation.x=-a,Nt.rightLeg.rotation.x=a;const o=C.cls==="warrior"||C.cls==="rogue";qe.t=Math.max(0,qe.t-t*(o?3.2:8));const l=qe.t*Math.PI*(o?1.4:.5);if(dr&&(dr.rotation.x=Math.PI*.1+l+Math.sin(kr.t)*.4,dr.rotation.z=o?-l*1.15:0),Nt.rightArm.rotation.x=-a-l*(o?1:.5),Nt.leftArm.rotation.x=a+(o?l*.3:0),qe.t>0?C.cls==="mage"?(Nt.rightArm.rotation.x=-2.2*qe.t,Nt.leftArm.rotation.x=a*.5,Nt.group.rotation.z=Math.sin(qe.t*Math.PI)*.06):C.cls==="priest"?(Nt.rightArm.rotation.x=-1.8*qe.t,Nt.leftArm.rotation.x=-1.8*qe.t):C.cls==="merchant"&&(Nt.rightArm.rotation.x=-.7*qe.t,Nt.rightArm.rotation.z=-.6*Math.sin(qe.t*Math.PI)):Nt.group.rotation.z=0,Nt.staffOrb){const g=qe.t>0?1:.45+Math.sin(Date.now()*.004)*.15;Nt.staffOrb.material.emissiveIntensity=.8+g*1.6,Nt.staffOrb.scale.setScalar(.9+g*.35)}s?Nt.torso.position.y=2+Math.abs(Math.sin(kr.t))*.08:Nt.torso.position.y=2+Math.sin(Date.now()*.002)*.03;const c=C.inspect;if(c&&ae.includes(c)){qn.visible=!0;const g=Ye(c.position.x,c.position.z);qn.position.set(c.position.x,g+.15,c.position.z),qn.rotation.z+=t*1.5,qn.scale.setScalar(.8+(c.userData.def.scale||1)*.5+Math.sin(Date.now()*.006)*.08)}else qn.visible=!1;if(Gs=null,!ii){for(const g of Oa)if(Math.hypot(g.group.position.x-dt.x,g.group.position.z-dt.z)<3.4){Gs=g.def;break}}if(Gs&&!ii?(ga.textContent=`[E] ${Gs.name} 와 대화`,ga.style.display="block"):ga.style.display="none",ks.torchLights)for(const g of ks.torchLights){const v=Math.sin(Date.now()*.012+g.seed*7)*.5+Math.sin(Date.now()*.03+g.seed)*.3;g.light.intensity=7+v*2.5,g.flame.scale.setScalar(.9+v*.18)}for(const g of Oa)if(Math.hypot(g.group.position.x-dt.x,g.group.position.z-dt.z)<60&&g.group.userData.arms){const f=Math.sin(Date.now()*.002+g.def.pos.x)*.12;g.group.userData.arms[0].rotation.x=f,g.group.userData.arms[1].rotation.x=-f}if(ks.villagers)for(const g of ks.villagers){const v=g.target.x-g.group.position.x,f=g.target.z-g.group.position.z,h=Math.hypot(v,f);if(h>.3?(g.group.position.x+=v/h*g.speed*t,g.group.position.z+=f/h*g.speed*t,g.group.rotation.y=Math.atan2(v,f)):(g.timer-=t,g.timer<=0&&(g.target={x:g.home.x+(Math.random()-.5)*9,z:g.home.z+(Math.random()-.5)*9},g.timer=2+Math.random()*4)),g.group.position.y=Ye(g.group.position.x,g.group.position.z),g.group.userData.arms){const x=Math.sin(Date.now()*.004+g.home.x)*.2;g.group.userData.arms[0].rotation.x=x,g.group.userData.arms[1].rotation.x=-x}}va+=t;const u=va>=.8;u&&(va=0);const d=performance.now();ae.forEach(g=>{const v=Math.hypot(g.position.x-dt.x,g.position.z-dt.z),f=g.userData;if(!f.aggro&&f.def.sight>0&&v<f.def.sight&&(f.aggro=!0),f.aggro&&v>4){const x=dt.x-g.position.x,_=dt.z-g.position.z,M=Math.hypot(x,_)||1;g.position.x+=x/M*f.speed*t,g.position.z+=_/M*f.speed*t,g.rotation.y=Math.atan2(x,_)}else if(f.aggro&&v<=4){const x=g.position.x-dt.x,_=g.position.z-dt.z,M=Math.hypot(x,_)||1;g.position.x+=x/M*f.speed*t*.4,g.position.z+=_/M*f.speed*t*.4,u&&!C.dead&&Dx(f.def.contact)}const h=Ye(g.position.x,g.position.z);f.type==="slime"?(g.position.y=h+Math.abs(Math.sin(Date.now()*.003+g.position.x))*.5,f.bodyMesh&&(f.bodyMesh.scale.y=.7+Math.sin(Date.now()*.004+g.position.z)*.15)):f.type==="bat"?(g.position.y=h+2.2+Math.sin(Date.now()*.004+g.position.x)*.4,f.wings&&(f.wings[0].rotation.z=Math.sin(Date.now()*.02)*.6,f.wings[1].rotation.z=-Math.sin(Date.now()*.02)*.6)):g.position.y=h,f.hitFlashUntil&&d>f.hitFlashUntil&&f.bodyMesh&&(f.bodyMesh.material.color.setHex(f.def.color),f.hitFlashUntil=0)});for(let g=$r.length-1;g>=0;g--){const v=$r[g];if(v.homing&&ae.includes(v.homing)){const f=v.homing.position.x-v.mesh.position.x,h=v.homing.position.z-v.mesh.position.z,x=Math.hypot(f,h)||1,_=f/x*v.speed,M=h/x*v.speed,L=Math.min(1,t*14);v.vx+=(_-v.vx)*L,v.vz+=(M-v.vz)*L}if(v.mesh.position.x+=v.vx*t,v.mesh.position.z+=v.vz*t,v.life-=t,v.trail=(v.trail||0)-t,v.trail<=0){v.trail=.045;const f=new F(new Qt(.16,6,6),new Ae({color:v.mesh.material.color.getHex(),transparent:!0,opacity:.55}));f.position.copy(v.mesh.position),ee.add(f),nn.push({mesh:f,born:performance.now(),dur:300,kind:"trail"})}for(const f of ae)if(!v.hitSet.has(f)&&Math.hypot(v.mesh.position.x-f.position.x,v.mesh.position.z-f.position.z)<2.6*(f.userData.def.scale||1)){v.hitSet.add(f);const{dmg:h,crit:x}=Qn(f,v.dmg);if(v.blast){gn(f.position.x,Ye(f.position.x,f.position.z),f.position.z,v.mesh.material.color.getHex(),v.blast,.4);for(const _ of ae.slice())_===f||v.hitSet.has(_)||Math.hypot(_.position.x-f.position.x,_.position.z-f.position.z)<=v.blast&&Qn(_,v.dmg*.6)}if(x&&me(`치명타! ${h}`),!v.pierce){v.life=0;break}}v.life<=0&&(ee.remove(v.mesh),$r.splice(g,1))}In.forEach(g=>{const v=Math.min(1,t*10);g.group.position.x+=(g.tx-g.group.position.x)*v,g.group.position.z+=(g.tz-g.group.position.z)*v,g.group.position.y=Ye(g.group.position.x,g.group.position.z),g.group.rotation.y=bx(g.group.rotation.y,g.ry,v);const f=Math.sin(Date.now()*.01)*.3;g.leftArm.rotation.x=f,g.rightArm.rotation.x=-f}),_a-=t,_a<=0&&(_a=.1,Mv(dt.x,dt.z,Nt.group.rotation.y),(fu!==C.cls||pu!==C.lv||mu!==C.gender)&&(fu=C.cls,pu=C.lv,mu=C.gender,ol(C.cls,C.lv,C.gender)));const p=Date.now();if(C.buffs=C.buffs.filter(g=>g.until>p),p-C.lastCombatAt>3e3&&!C.dead){const g=Te();C.hp<g.maxHp&&(C.hp=Math.min(g.maxHp,C.hp+2*t+ni("regen")*t)),C.mp<g.maxMp&&(C.mp=Math.min(g.maxMp,C.mp+3*t))}ei.target.set(dt.x,Nt.group.position.y+2,dt.z),Zv.textContent=`위치: (${dt.x.toFixed(0)}, ${dt.z.toFixed(0)}) | 몬스터: ${ae.length} | XP ${C.xp}/${co(C.lv)} | WASD 이동 · Space 공격 · 1~0 스킬`,Kv.textContent=`HP ${Math.max(0,Math.round(C.hp))}/${Te().maxHp} · MP ${Math.round(C.mp)}/${Te().maxMp} | FPS ${(1/Math.max(t,.001)).toFixed(0)}`,Li(),dx(),Ox(),gx(),Ix(),uo.render(ee,zn)})();window.__game={player:C,playerState:dt,playerParts:Nt,monsters:ae,remotes:In,quest:Mn,scene:ee,camera:zn,projectiles:$r,getTerrainHeight:Ye,gainXp:hl,itemsDb:uv,renderSidebar:Ce,renderStatusBars:Li,renderSkillbar:Pi};
