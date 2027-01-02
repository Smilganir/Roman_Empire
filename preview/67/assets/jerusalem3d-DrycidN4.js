import{m as fc}from"./index-Wde3o1Ib.js";const Na="170",pc=0,no=1,mc=2,Fa=1,Sl=2,_n=3,Fn=0,He=1,vn=2,In=0,Ei=1,io=2,ro=3,so=4,gc=5,qn=100,xc=101,_c=102,vc=103,Mc=104,yc=200,Sc=201,Ec=202,bc=203,Gs=204,ks=205,Tc=206,wc=207,Ac=208,Rc=209,Cc=210,Pc=211,Lc=212,Dc=213,Ic=214,Ws=0,Xs=1,qs=2,wi=3,Ys=4,Zs=5,Ks=6,Js=7,El=0,Uc=1,Nc=2,Un=0,Fc=1,Oc=2,Bc=3,bl=4,zc=5,Hc=6,Vc=7,Tl=300,Ai=301,Ri=302,Kr=303,js=304,es=306,ir=1e3,Zn=1001,Qs=1002,We=1003,Gc=1004,fr=1005,cn=1006,as=1007,Kn=1008,En=1009,wl=1010,Al=1011,rr=1012,Oa=1013,Jn=1014,un=1015,cr=1016,Ba=1017,za=1018,Ci=1020,Rl=35902,Cl=1021,Pl=1022,nn=1023,Ll=1024,Dl=1025,bi=1026,Pi=1027,Ha=1028,Va=1029,Il=1030,Ga=1031,ka=1033,kr=33776,Wr=33777,Xr=33778,qr=33779,$s=35840,ta=35841,ea=35842,na=35843,ia=36196,ra=37492,sa=37496,aa=37808,oa=37809,la=37810,ca=37811,ua=37812,ha=37813,da=37814,fa=37815,pa=37816,ma=37817,ga=37818,xa=37819,_a=37820,va=37821,Yr=36492,Ma=36494,ya=36495,Ul=36283,Sa=36284,Ea=36285,ba=36286,kc=3200,Wc=3201,Nl=0,Xc=1,Dn="",ze="srgb",Di="srgb-linear",ns="linear",ve="srgb",ei=7680,ao=519,qc=512,Yc=513,Zc=514,Fl=515,Kc=516,Jc=517,jc=518,Qc=519,Ta=35044,oo="300 es",Mn=2e3,Jr=2001;class Ii{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],os=Math.PI/180,wa=180/Math.PI;function yn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function $c(i,t){return(i%t+t)%t}function ls(i,t,e){return(1-e)*i+e*t}function ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Et{constructor(t=0,e=0){Et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ie{constructor(t,e,n,r,s,a,o,l,c){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],S=r[0],m=r[3],f=r[6],A=r[1],E=r[4],y=r[7],k=r[2],L=r[5],I=r[8];return s[0]=a*S+o*A+l*k,s[3]=a*m+o*E+l*L,s[6]=a*f+o*y+l*I,s[1]=c*S+u*A+d*k,s[4]=c*m+u*E+d*L,s[7]=c*f+u*y+d*I,s[2]=h*S+p*A+g*k,s[5]=h*m+p*E+g*L,s[8]=h*f+p*y+g*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*s,p=c*s-a*l,g=e*d+n*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/g;return t[0]=d*S,t[1]=(r*c-u*n)*S,t[2]=(o*n-r*a)*S,t[3]=h*S,t[4]=(u*e-r*l)*S,t[5]=(r*s-o*e)*S,t[6]=p*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*s)*S,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(cs.makeScale(t,e)),this}rotate(t){return this.premultiply(cs.makeRotation(-t)),this}translate(t,e){return this.premultiply(cs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const cs=new ie;function Ol(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tu(){const i=jr("canvas");return i.style.display="block",i}const lo={};function ji(i){i in lo||(lo[i]=!0,console.warn(i))}function eu(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function nu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function iu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const he={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(i.r=Sn(i.r),i.g=Sn(i.g),i.b=Sn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(i.r=Ti(i.r),i.g=Ti(i.g),i.b=Ti(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Dn?ns:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Sn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ti(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const co=[.64,.33,.3,.6,.15,.06],uo=[.2126,.7152,.0722],ho=[.3127,.329],fo=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),po=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[Di]:{primaries:co,whitePoint:ho,transfer:ns,toXYZ:fo,fromXYZ:po,luminanceCoefficients:uo,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:co,whitePoint:ho,transfer:ve,toXYZ:fo,fromXYZ:po,luminanceCoefficients:uo,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});let ni;class ru{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ni===void 0&&(ni=jr("canvas")),ni.width=t.width,ni.height=t.height;const n=ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Sn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Sn(e[n]/255)*255):e[n]=Sn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let su=0;class Bl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(us(r[a].image)):s.push(us(r[a]))}else s=us(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function us(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ru.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let au=0;class Ue extends Ii{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=Zn,r=Zn,s=cn,a=Kn,o=nn,l=En,c=Ue.DEFAULT_ANISOTROPY,u=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=yn(),this.name="",this.source=new Bl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ir:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Qs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ir:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Qs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=Tl;Ue.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,r=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],S=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,y=(p+1)/2,k=(f+1)/2,L=(u+h)/4,I=(d+S)/4,U=(g+m)/4;return E>y&&E>k?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=L/n,s=I/n):y>k?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=L/r,s=U/r):k<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(k),n=I/s,r=U/s),this.set(n,r,s,e),this}let A=Math.sqrt((m-g)*(m-g)+(d-S)*(d-S)+(h-u)*(h-u));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(d-S)/A,this.z=(h-u)/A,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ou extends Ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ue(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Bl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends ou{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class zl extends Ue{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=We,this.minFilter=We,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lu extends Ue{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=We,this.minFilter=We,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ur{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3];const h=s[a+0],p=s[a+1],g=s[a+2],S=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=p,t[e+2]=g,t[e+3]=S;return}if(d!==S||l!==h||c!==p||u!==g){let m=1-o;const f=l*h+c*p+u*g+d*S,A=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){const k=Math.sqrt(E),L=Math.atan2(k,f*A);m=Math.sin(m*L)/k,o=Math.sin(o*L)/k}const y=o*A;if(l=l*m+h*y,c=c*m+p*y,u=u*m+g*y,d=d*m+S*y,m===1-o){const k=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=k,c*=k,u*=k,d*=k}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return t[e]=o*g+u*d+l*p-c*h,t[e+1]=l*g+u*h+c*d-o*p,t[e+2]=c*g+u*p+o*h-l*d,t[e+3]=u*g-o*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),d=o(s/2),h=l(n/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),u=2*(o*e-s*r),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hs.copy(this).projectOnVector(t),this.sub(hs)}reflect(t){return this.sub(hs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hs=new B,mo=new ur;class $n{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,je):je.fromBufferAttribute(s,a),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zi),mr.subVectors(this.max,zi),ii.subVectors(t.a,zi),ri.subVectors(t.b,zi),si.subVectors(t.c,zi),wn.subVectors(ri,ii),An.subVectors(si,ri),Bn.subVectors(ii,si);let e=[0,-wn.z,wn.y,0,-An.z,An.y,0,-Bn.z,Bn.y,wn.z,0,-wn.x,An.z,0,-An.x,Bn.z,0,-Bn.x,-wn.y,wn.x,0,-An.y,An.x,0,-Bn.y,Bn.x,0];return!ds(e,ii,ri,si,mr)||(e=[1,0,0,0,1,0,0,0,1],!ds(e,ii,ri,si,mr))?!1:(gr.crossVectors(wn,An),e=[gr.x,gr.y,gr.z],ds(e,ii,ri,si,mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fn=[new B,new B,new B,new B,new B,new B,new B,new B],je=new B,pr=new $n,ii=new B,ri=new B,si=new B,wn=new B,An=new B,Bn=new B,zi=new B,mr=new B,gr=new B,zn=new B;function ds(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){zn.fromArray(i,s);const o=r.x*Math.abs(zn.x)+r.y*Math.abs(zn.y)+r.z*Math.abs(zn.z),l=t.dot(zn),c=e.dot(zn),u=n.dot(zn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const cu=new $n,Hi=new B,fs=new B;class hr{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):cu.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hi.subVectors(t,this.center);const e=Hi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Hi,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hi.copy(t.center).add(fs)),this.expandByPoint(Hi.copy(t.center).sub(fs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pn=new B,ps=new B,xr=new B,Rn=new B,ms=new B,_r=new B,gs=new B;class uu{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ps.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),Rn.copy(this.origin).sub(ps);const s=t.distanceTo(e)*.5,a=-this.direction.dot(xr),o=Rn.dot(this.direction),l=-Rn.dot(xr),c=Rn.lengthSq(),u=Math.abs(1-a*a);let d,h,p,g;if(u>0)if(d=a*l-o,h=a*o-l,g=s*u,d>=0)if(h>=-g)if(h<=g){const S=1/u;d*=S,h*=S,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ps).addScaledVector(xr,h),p}intersectSphere(t,e){pn.subVectors(t.center,this.origin);const n=pn.dot(this.direction),r=pn.dot(pn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,r=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,r=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,n,r,s){ms.subVectors(e,t),_r.subVectors(n,t),gs.crossVectors(ms,_r);let a=this.direction.dot(gs),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rn.subVectors(this.origin,t);const l=o*this.direction.dot(_r.crossVectors(Rn,_r));if(l<0)return null;const c=o*this.direction.dot(ms.cross(Rn));if(c<0||l+c>a)return null;const u=-o*Rn.dot(gs);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,n,r,s,a,o,l,c,u,d,h,p,g,S,m){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,u,d,h,p,g,S,m)}set(t,e,n,r,s,a,o,l,c,u,d,h,p,g,S,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=S,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/ai.setFromMatrixColumn(t,0).length(),s=1/ai.setFromMatrixColumn(t,1).length(),a=1/ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const h=a*u,p=a*d,g=o*u,S=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=h-S*c,e[9]=-o*l,e[2]=S-h*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*u,p=l*d,g=c*u,S=c*d;e[0]=h+S*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-g,e[6]=S+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*u,p=l*d,g=c*u,S=c*d;e[0]=h-S*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*u,e[9]=S-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*u,p=a*d,g=o*u,S=o*d;e[0]=l*u,e[4]=g*c-p,e[8]=h*c+S,e[1]=l*d,e[5]=S*c+h,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,p=a*c,g=o*l,S=o*c;e[0]=l*u,e[4]=S-h*d,e[8]=g*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*d+g,e[10]=h-S*d}else if(t.order==="XZY"){const h=a*l,p=a*c,g=o*l,S=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+S,e[5]=a*u,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*u,e[10]=S*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hu,t,du)}lookAt(t,e,n){const r=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Cn.crossVectors(n,Ge),Cn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Cn.crossVectors(n,Ge)),Cn.normalize(),vr.crossVectors(Ge,Cn),r[0]=Cn.x,r[4]=vr.x,r[8]=Ge.x,r[1]=Cn.y,r[5]=vr.y,r[9]=Ge.y,r[2]=Cn.z,r[6]=vr.z,r[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],S=n[6],m=n[10],f=n[14],A=n[3],E=n[7],y=n[11],k=n[15],L=r[0],I=r[4],U=r[8],b=r[12],M=r[1],D=r[5],$=r[9],V=r[13],tt=r[2],ot=r[6],Q=r[10],j=r[14],Y=r[3],wt=r[7],Ut=r[11],Lt=r[15];return s[0]=a*L+o*M+l*tt+c*Y,s[4]=a*I+o*D+l*ot+c*wt,s[8]=a*U+o*$+l*Q+c*Ut,s[12]=a*b+o*V+l*j+c*Lt,s[1]=u*L+d*M+h*tt+p*Y,s[5]=u*I+d*D+h*ot+p*wt,s[9]=u*U+d*$+h*Q+p*Ut,s[13]=u*b+d*V+h*j+p*Lt,s[2]=g*L+S*M+m*tt+f*Y,s[6]=g*I+S*D+m*ot+f*wt,s[10]=g*U+S*$+m*Q+f*Ut,s[14]=g*b+S*V+m*j+f*Lt,s[3]=A*L+E*M+y*tt+k*Y,s[7]=A*I+E*D+y*ot+k*wt,s[11]=A*U+E*$+y*Q+k*Ut,s[15]=A*b+E*V+y*j+k*Lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],p=t[14],g=t[3],S=t[7],m=t[11],f=t[15];return g*(+s*l*d-r*c*d-s*o*h+n*c*h+r*o*p-n*l*p)+S*(+e*l*p-e*c*h+s*a*h-r*a*p+r*c*u-s*l*u)+m*(+e*c*d-e*o*p-s*a*d+n*a*p+s*o*u-n*c*u)+f*(-r*o*u-e*l*d+e*o*h+r*a*d-n*a*h+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],p=t[11],g=t[12],S=t[13],m=t[14],f=t[15],A=d*m*c-S*h*c+S*l*p-o*m*p-d*l*f+o*h*f,E=g*h*c-u*m*c-g*l*p+a*m*p+u*l*f-a*h*f,y=u*S*c-g*d*c+g*o*p-a*S*p-u*o*f+a*d*f,k=g*d*l-u*S*l-g*o*h+a*S*h+u*o*m-a*d*m,L=e*A+n*E+r*y+s*k;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/L;return t[0]=A*I,t[1]=(S*h*s-d*m*s-S*r*p+n*m*p+d*r*f-n*h*f)*I,t[2]=(o*m*s-S*l*s+S*r*c-n*m*c-o*r*f+n*l*f)*I,t[3]=(d*l*s-o*h*s-d*r*c+n*h*c+o*r*p-n*l*p)*I,t[4]=E*I,t[5]=(u*m*s-g*h*s+g*r*p-e*m*p-u*r*f+e*h*f)*I,t[6]=(g*l*s-a*m*s-g*r*c+e*m*c+a*r*f-e*l*f)*I,t[7]=(a*h*s-u*l*s+u*r*c-e*h*c-a*r*p+e*l*p)*I,t[8]=y*I,t[9]=(g*d*s-u*S*s-g*n*p+e*S*p+u*n*f-e*d*f)*I,t[10]=(a*S*s-g*o*s+g*n*c-e*S*c-a*n*f+e*o*f)*I,t[11]=(u*o*s-a*d*s-u*n*c+e*d*c+a*n*p-e*o*p)*I,t[12]=k*I,t[13]=(u*S*r-g*d*r+g*n*h-e*S*h-u*n*m+e*d*m)*I,t[14]=(g*o*r-a*S*r-g*n*l+e*S*l+a*n*m-e*o*m)*I,t[15]=(a*d*r-u*o*r+u*n*l-e*d*l-a*n*h+e*o*h)*I,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,d=o+o,h=s*c,p=s*u,g=s*d,S=a*u,m=a*d,f=o*d,A=l*c,E=l*u,y=l*d,k=n.x,L=n.y,I=n.z;return r[0]=(1-(S+f))*k,r[1]=(p+y)*k,r[2]=(g-E)*k,r[3]=0,r[4]=(p-y)*L,r[5]=(1-(h+f))*L,r[6]=(m+A)*L,r[7]=0,r[8]=(g+E)*I,r[9]=(m-A)*I,r[10]=(1-(h+S))*I,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=ai.set(r[0],r[1],r[2]).length();const a=ai.set(r[4],r[5],r[6]).length(),o=ai.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Qe.copy(this);const c=1/s,u=1/a,d=1/o;return Qe.elements[0]*=c,Qe.elements[1]*=c,Qe.elements[2]*=c,Qe.elements[4]*=u,Qe.elements[5]*=u,Qe.elements[6]*=u,Qe.elements[8]*=d,Qe.elements[9]*=d,Qe.elements[10]*=d,e.setFromRotationMatrix(Qe),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=Mn){const l=this.elements,c=2*s/(e-t),u=2*s/(n-r),d=(e+t)/(e-t),h=(n+r)/(n-r);let p,g;if(o===Mn)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Jr)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Mn){const l=this.elements,c=1/(e-t),u=1/(n-r),d=1/(a-s),h=(e+t)*c,p=(n+r)*u;let g,S;if(o===Mn)g=(a+s)*d,S=-2*d;else if(o===Jr)g=s*d,S=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=S,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ai=new B,Qe=new de,hu=new B(0,0,0),du=new B(1,1,1),Cn=new B,vr=new B,Ge=new B,go=new de,xo=new ur;class rn{constructor(t=0,e=0,n=0,r=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return go.makeRotationFromQuaternion(t),this.setFromRotationMatrix(go,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xo.setFromEuler(this),this.setFromQuaternion(xo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class Hl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let fu=0;const _o=new B,oi=new ur,mn=new de,Mr=new B,Vi=new B,pu=new B,mu=new ur,vo=new B(1,0,0),Mo=new B(0,1,0),yo=new B(0,0,1),So={type:"added"},gu={type:"removed"},li={type:"childadded",child:null},xs={type:"childremoved",child:null};class we extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new B,e=new rn,n=new ur,r=new B(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new de},normalMatrix:{value:new ie}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oi.setFromAxisAngle(t,e),this.quaternion.multiply(oi),this}rotateOnWorldAxis(t,e){return oi.setFromAxisAngle(t,e),this.quaternion.premultiply(oi),this}rotateX(t){return this.rotateOnAxis(vo,t)}rotateY(t){return this.rotateOnAxis(Mo,t)}rotateZ(t){return this.rotateOnAxis(yo,t)}translateOnAxis(t,e){return _o.copy(t).applyQuaternion(this.quaternion),this.position.add(_o.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vo,t)}translateY(t){return this.translateOnAxis(Mo,t)}translateZ(t){return this.translateOnAxis(yo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mr.copy(t):Mr.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(Vi,Mr,this.up):mn.lookAt(Mr,Vi,this.up),this.quaternion.setFromRotationMatrix(mn),r&&(mn.extractRotation(r.matrixWorld),oi.setFromRotationMatrix(mn),this.quaternion.premultiply(oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(So),li.child=t,this.dispatchEvent(li),li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gu),xs.child=t,this.dispatchEvent(xs),xs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(So),li.child=t,this.dispatchEvent(li),li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,t,pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}we.DEFAULT_UP=new B(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $e=new B,gn=new B,_s=new B,xn=new B,ci=new B,ui=new B,Eo=new B,vs=new B,Ms=new B,ys=new B,Ss=new Ee,Es=new Ee,bs=new Ee;class Ze{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),$e.subVectors(t,e),r.cross($e);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){$e.subVectors(r,e),gn.subVectors(n,e),_s.subVectors(t,e);const a=$e.dot($e),o=$e.dot(gn),l=$e.dot(_s),c=gn.dot(gn),u=gn.dot(_s),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,p=(c*l-o*u)*h,g=(a*u-o*l)*h;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xn.x),l.addScaledVector(a,xn.y),l.addScaledVector(o,xn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Ss.setScalar(0),Es.setScalar(0),bs.setScalar(0),Ss.fromBufferAttribute(t,e),Es.fromBufferAttribute(t,n),bs.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ss,s.x),a.addScaledVector(Es,s.y),a.addScaledVector(bs,s.z),a}static isFrontFacing(t,e,n,r){return $e.subVectors(n,e),gn.subVectors(t,e),$e.cross(gn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $e.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),$e.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ze.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ze.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Ze.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Ze.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ze.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;ci.subVectors(r,n),ui.subVectors(s,n),vs.subVectors(t,n);const l=ci.dot(vs),c=ui.dot(vs);if(l<=0&&c<=0)return e.copy(n);Ms.subVectors(t,r);const u=ci.dot(Ms),d=ui.dot(Ms);if(u>=0&&d<=u)return e.copy(r);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(ci,a);ys.subVectors(t,s);const p=ci.dot(ys),g=ui.dot(ys);if(g>=0&&p<=g)return e.copy(s);const S=p*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ui,o);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Eo.subVectors(s,r),o=(d-u)/(d-u+(p-g)),e.copy(r).addScaledVector(Eo,o);const f=1/(m+S+h);return a=S*f,o=h*f,e.copy(n).addScaledVector(ci,a).addScaledVector(ui,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Ts(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class le{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=he.workingColorSpace){if(t=$c(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Ts(a,s,t+1/3),this.g=Ts(a,s,t),this.b=Ts(a,s,t-1/3)}return he.toWorkingColorSpace(this,r),this}setStyle(t,e=ze){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Vl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sn(t.r),this.g=Sn(t.g),this.b=Sn(t.b),this}copyLinearToSRGB(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return he.fromWorkingColorSpace(De.copy(this),t),Math.round(Ie(De.r*255,0,255))*65536+Math.round(Ie(De.g*255,0,255))*256+Math.round(Ie(De.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(De.copy(this),e);const n=De.r,r=De.g,s=De.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=ze){he.fromWorkingColorSpace(De.copy(this),t);const e=De.r,n=De.g,r=De.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(yr);const n=ls(Pn.h,yr.h,e),r=ls(Pn.s,yr.s,e),s=ls(Pn.l,yr.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new le;le.NAMES=Vl;let xu=0;class Ui extends Ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=yn(),this.name="",this.blending=Ei,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gs,this.blendDst=ks,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ao,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ei,this.stencilZFail=ei,this.stencilZPass=ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gs&&(n.blendSrc=this.blendSrc),this.blendDst!==ks&&(n.blendDst=this.blendDst),this.blendEquation!==qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ao&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Gl extends Ui{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new B,Sr=new Et;class Oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ta,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ta&&(t.usage=this.usage),t}}class kl extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Wl extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Pe extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let _u=0;const Ye=new de,ws=new we,hi=new B,ke=new $n,Gi=new $n,Ce=new B;class Xe extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ol(t)?Wl:kl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ie().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return ws.lookAt(t),ws.updateMatrix(),this.applyMatrix4(ws.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hi).negate(),this.translate(hi.x,hi.y,hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{for(let n=0,r=e.count;n<r;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];ke.setFromBufferAttribute(s),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Gi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(ke.min,Gi.min),ke.expandByPoint(Ce),Ce.addVectors(ke.max,Gi.max),ke.expandByPoint(Ce)):(ke.expandByPoint(Gi.min),ke.expandByPoint(Gi.max))}ke.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Ce.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ce));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ce.fromBufferAttribute(o,c),l&&(hi.fromBufferAttribute(t,c),Ce.add(hi)),r=Math.max(r,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new B,l[U]=new B;const c=new B,u=new B,d=new B,h=new Et,p=new Et,g=new Et,S=new B,m=new B;function f(U,b,M){c.fromBufferAttribute(n,U),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),h.fromBufferAttribute(s,U),p.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),u.sub(c),d.sub(c),p.sub(h),g.sub(h);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(S.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(D),o[U].add(S),o[b].add(S),o[M].add(S),l[U].add(m),l[b].add(m),l[M].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let U=0,b=A.length;U<b;++U){const M=A[U],D=M.start,$=M.count;for(let V=D,tt=D+$;V<tt;V+=3)f(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const E=new B,y=new B,k=new B,L=new B;function I(U){k.fromBufferAttribute(r,U),L.copy(k);const b=o[U];E.copy(b),E.sub(k.multiplyScalar(k.dot(b))).normalize(),y.crossVectors(L,b);const D=y.dot(l[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,D)}for(let U=0,b=A.length;U<b;++U){const M=A[U],D=M.start,$=M.count;for(let V=D,tt=D+$;V<tt;V+=3)I(t.getX(V+0)),I(t.getX(V+1)),I(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const r=new B,s=new B,a=new B,o=new B,l=new B,c=new B,u=new B,d=new B;if(t)for(let h=0,p=t.count;h<p;h+=3){const g=t.getX(h+0),S=t.getX(h+1),m=t.getX(h+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,S),a.fromBufferAttribute(e,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let p=0,g=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*u;for(let f=0;f<u;f++)h[g++]=c[p++]}return new Oe(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bo=new de,Hn=new uu,Er=new hr,To=new B,br=new B,Tr=new B,wr=new B,As=new B,Ar=new B,wo=new B,Rr=new B;class Ke extends we{constructor(t=new Xe,e=new Gl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Ar.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(As.fromBufferAttribute(d,t),a?Ar.addScaledVector(As,u):Ar.addScaledVector(As.sub(e),u))}e.add(Ar)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(s),Hn.copy(t.ray).recast(t.near),!(Er.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(Er,To)===null||Hn.origin.distanceToSquared(To)>(t.far-t.near)**2))&&(bo.copy(s).invert(),Hn.copy(t.ray).applyMatrix4(bo),!(n.boundingBox!==null&&Hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hn)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=h.length;g<S;g++){const m=h[g],f=a[m.materialIndex],A=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,k=E;y<k;y+=3){const L=o.getX(y),I=o.getX(y+1),U=o.getX(y+2);r=Cr(this,f,t,n,c,u,d,L,I,U),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=g,f=S;m<f;m+=3){const A=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);r=Cr(this,a,t,n,c,u,d,A,E,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=h.length;g<S;g++){const m=h[g],f=a[m.materialIndex],A=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,k=E;y<k;y+=3){const L=y,I=y+1,U=y+2;r=Cr(this,f,t,n,c,u,d,L,I,U),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=g,f=S;m<f;m+=3){const A=m,E=m+1,y=m+2;r=Cr(this,a,t,n,c,u,d,A,E,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function vu(i,t,e,n,r,s,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Fn,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Rr);return c<e.near||c>e.far?null:{distance:c,point:Rr.clone(),object:i}}function Cr(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,br),i.getVertexPosition(l,Tr),i.getVertexPosition(c,wr);const u=vu(i,t,e,n,br,Tr,wr,wo);if(u){const d=new B;Ze.getBarycoord(wo,br,Tr,wr,d),r&&(u.uv=Ze.getInterpolatedAttribute(r,o,l,c,d,new Et)),s&&(u.uv1=Ze.getInterpolatedAttribute(s,o,l,c,d,new Et)),a&&(u.normal=Ze.getInterpolatedAttribute(a,o,l,c,d,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new B,materialIndex:0};Ze.getNormal(br,Tr,wr,h.normal),u.face=h,u.barycoord=d}return u}class Ni extends Xe{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(d,2));function g(S,m,f,A,E,y,k,L,I,U,b){const M=y/I,D=k/U,$=y/2,V=k/2,tt=L/2,ot=I+1,Q=U+1;let j=0,Y=0;const wt=new B;for(let Ut=0;Ut<Q;Ut++){const Lt=Ut*D-V;for(let Gt=0;Gt<ot;Gt++){const ue=Gt*M-$;wt[S]=ue*A,wt[m]=Lt*E,wt[f]=tt,c.push(wt.x,wt.y,wt.z),wt[S]=0,wt[m]=0,wt[f]=L>0?1:-1,u.push(wt.x,wt.y,wt.z),d.push(Gt/I),d.push(1-Ut/U),j+=1}}for(let Ut=0;Ut<U;Ut++)for(let Lt=0;Lt<I;Lt++){const Gt=h+Lt+ot*Ut,ue=h+Lt+ot*(Ut+1),it=h+(Lt+1)+ot*(Ut+1),vt=h+(Lt+1)+ot*Ut;l.push(Gt,ue,vt),l.push(ue,it,vt),Y+=6}o.addGroup(p,Y,b),p+=Y,h+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Li(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Fe(i){const t={};for(let e=0;e<i.length;e++){const n=Li(i[e]);for(const r in n)t[r]=n[r]}return t}function Mu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const yu={clone:Li,merge:Fe};var Su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends Ui{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Su,this.fragmentShader=Eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Li(t.uniforms),this.uniformsGroups=Mu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wa extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ln=new B,Ao=new Et,Ro=new Et;class en extends Wa{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(os*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,Ao,Ro),e.subVectors(Ro,Ao)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(os*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const di=-90,fi=1;class bu extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new en(di,fi,t,e);r.layers=this.layers,this.add(r);const s=new en(di,fi,t,e);s.layers=this.layers,this.add(s);const a=new en(di,fi,t,e);a.layers=this.layers,this.add(a);const o=new en(di,fi,t,e);o.layers=this.layers,this.add(o);const l=new en(di,fi,t,e);l.layers=this.layers,this.add(l);const c=new en(di,fi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ql extends Ue{constructor(t,e,n,r,s,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ai,super(t,e,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tu extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ql(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ni(5,5,5),s=new On({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:In});s.uniforms.tEquirect.value=e;const a=new Ke(r,s),o=e.minFilter;return e.minFilter===Kn&&(e.minFilter=cn),new bu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}const Rs=new B,wu=new B,Au=new ie;class Wn{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Rs.subVectors(n,e).cross(wu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Rs),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Au.getNormalMatrix(t),r=this.coplanarPoint(Rs).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vn=new hr,Pr=new B;class Xa{constructor(t=new Wn,e=new Wn,n=new Wn,r=new Wn,s=new Wn,a=new Wn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn){const n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],d=r[6],h=r[7],p=r[8],g=r[9],S=r[10],m=r[11],f=r[12],A=r[13],E=r[14],y=r[15];if(n[0].setComponents(l-s,h-c,m-p,y-f).normalize(),n[1].setComponents(l+s,h+c,m+p,y+f).normalize(),n[2].setComponents(l+a,h+u,m+g,y+A).normalize(),n[3].setComponents(l-a,h-u,m-g,y-A).normalize(),n[4].setComponents(l-o,h-d,m-S,y-E).normalize(),e===Mn)n[5].setComponents(l+o,h+d,m+S,y+E).normalize();else if(e===Jr)n[5].setComponents(o,d,S,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(t){return Vn.center.set(0,0,0),Vn.radius=.7071067811865476,Vn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Pr.x=r.normal.x>0?t.max.x:t.min.x,Pr.y=r.normal.y>0?t.max.y:t.min.y,Pr.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Yl(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Ru(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){const g=d[h],S=d[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++h,d[h]=S)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){const S=d[p];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class dr extends Xe{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,d=t/o,h=e/l,p=[],g=[],S=[],m=[];for(let f=0;f<u;f++){const A=f*h-a;for(let E=0;E<c;E++){const y=E*d-s;g.push(y,-A,0),S.push(0,0,1),m.push(E/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let A=0;A<o;A++){const E=A+c*f,y=A+c*(f+1),k=A+1+c*(f+1),L=A+1+c*f;p.push(E,y,L),p.push(y,k,L)}this.setIndex(p),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(S,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.width,t.height,t.widthSegments,t.heightSegments)}}var Cu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pu=`#ifdef USE_ALPHAHASH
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
#endif`,Lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Du=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nu=`#ifdef USE_AOMAP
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
#endif`,Fu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ou=`#ifdef USE_BATCHING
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
#endif`,Bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gu=`#ifdef USE_IRIDESCENCE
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
#endif`,ku=`#ifdef USE_BUMPMAP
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
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qu=`#define PI 3.141592653589793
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
} // validated`,$u=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,th=`vec3 transformedNormal = objectNormal;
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
#endif`,eh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ih=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sh="gl_FragColor = linearToOutputTexel( gl_FragColor );",ah=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oh=`#ifdef USE_ENVMAP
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
#endif`,lh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ch=`#ifdef USE_ENVMAP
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
#endif`,uh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hh=`#ifdef USE_ENVMAP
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
#endif`,dh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ph=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gh=`#ifdef USE_GRADIENTMAP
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
}`,xh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_h=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mh=`uniform bool receiveShadow;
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
#endif`,yh=`#ifdef USE_ENVMAP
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
#endif`,Sh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Th=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wh=`PhysicalMaterial material;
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
#endif`,Ah=`struct PhysicalMaterial {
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
}`,Rh=`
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
#endif`,Ch=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ph=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ih=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bh=`#if defined( USE_POINTS_UV )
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
#endif`,zh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wh=`#ifdef USE_MORPHTARGETS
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
#endif`,Xh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jh=`#ifdef USE_NORMALMAP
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
#endif`,Qh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$h=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,td=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ed=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,id=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ad=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ld=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ud=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fd=`float getShadowMask() {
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
}`,pd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,md=`#ifdef USE_SKINNING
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
#endif`,gd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xd=`#ifdef USE_SKINNING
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
#endif`,_d=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Md=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sd=`#ifdef USE_TRANSMISSION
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
#endif`,Ed=`#ifdef USE_TRANSMISSION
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
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Td=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ad=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cd=`uniform sampler2D t2D;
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
}`,Pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ld=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Id=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ud=`#include <common>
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
}`,Nd=`#if DEPTH_PACKING == 3200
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
}`,Fd=`#define DISTANCE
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
}`,Od=`#define DISTANCE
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
}`,Bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hd=`uniform float scale;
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
}`,Vd=`uniform vec3 diffuse;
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
}`,Gd=`#include <common>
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
}`,kd=`uniform vec3 diffuse;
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
}`,Wd=`#define LAMBERT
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
}`,Xd=`#define LAMBERT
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
}`,qd=`#define MATCAP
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
}`,Yd=`#define MATCAP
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
}`,Zd=`#define NORMAL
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
}`,Kd=`#define NORMAL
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
}`,Jd=`#define PHONG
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
}`,jd=`#define PHONG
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
}`,Qd=`#define STANDARD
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
}`,$d=`#define STANDARD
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
}`,tf=`#define TOON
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
}`,ef=`#define TOON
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
}`,nf=`uniform float size;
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
}`,rf=`uniform vec3 diffuse;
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
}`,sf=`#include <common>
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
}`,af=`uniform vec3 color;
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
}`,of=`uniform float rotation;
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
}`,lf=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Cu,alphahash_pars_fragment:Pu,alphamap_fragment:Lu,alphamap_pars_fragment:Du,alphatest_fragment:Iu,alphatest_pars_fragment:Uu,aomap_fragment:Nu,aomap_pars_fragment:Fu,batching_pars_vertex:Ou,batching_vertex:Bu,begin_vertex:zu,beginnormal_vertex:Hu,bsdfs:Vu,iridescence_fragment:Gu,bumpmap_pars_fragment:ku,clipping_planes_fragment:Wu,clipping_planes_pars_fragment:Xu,clipping_planes_pars_vertex:qu,clipping_planes_vertex:Yu,color_fragment:Zu,color_pars_fragment:Ku,color_pars_vertex:Ju,color_vertex:ju,common:Qu,cube_uv_reflection_fragment:$u,defaultnormal_vertex:th,displacementmap_pars_vertex:eh,displacementmap_vertex:nh,emissivemap_fragment:ih,emissivemap_pars_fragment:rh,colorspace_fragment:sh,colorspace_pars_fragment:ah,envmap_fragment:oh,envmap_common_pars_fragment:lh,envmap_pars_fragment:ch,envmap_pars_vertex:uh,envmap_physical_pars_fragment:yh,envmap_vertex:hh,fog_vertex:dh,fog_pars_vertex:fh,fog_fragment:ph,fog_pars_fragment:mh,gradientmap_pars_fragment:gh,lightmap_pars_fragment:xh,lights_lambert_fragment:_h,lights_lambert_pars_fragment:vh,lights_pars_begin:Mh,lights_toon_fragment:Sh,lights_toon_pars_fragment:Eh,lights_phong_fragment:bh,lights_phong_pars_fragment:Th,lights_physical_fragment:wh,lights_physical_pars_fragment:Ah,lights_fragment_begin:Rh,lights_fragment_maps:Ch,lights_fragment_end:Ph,logdepthbuf_fragment:Lh,logdepthbuf_pars_fragment:Dh,logdepthbuf_pars_vertex:Ih,logdepthbuf_vertex:Uh,map_fragment:Nh,map_pars_fragment:Fh,map_particle_fragment:Oh,map_particle_pars_fragment:Bh,metalnessmap_fragment:zh,metalnessmap_pars_fragment:Hh,morphinstance_vertex:Vh,morphcolor_vertex:Gh,morphnormal_vertex:kh,morphtarget_pars_vertex:Wh,morphtarget_vertex:Xh,normal_fragment_begin:qh,normal_fragment_maps:Yh,normal_pars_fragment:Zh,normal_pars_vertex:Kh,normal_vertex:Jh,normalmap_pars_fragment:jh,clearcoat_normal_fragment_begin:Qh,clearcoat_normal_fragment_maps:$h,clearcoat_pars_fragment:td,iridescence_pars_fragment:ed,opaque_fragment:nd,packing:id,premultiplied_alpha_fragment:rd,project_vertex:sd,dithering_fragment:ad,dithering_pars_fragment:od,roughnessmap_fragment:ld,roughnessmap_pars_fragment:cd,shadowmap_pars_fragment:ud,shadowmap_pars_vertex:hd,shadowmap_vertex:dd,shadowmask_pars_fragment:fd,skinbase_vertex:pd,skinning_pars_vertex:md,skinning_vertex:gd,skinnormal_vertex:xd,specularmap_fragment:_d,specularmap_pars_fragment:vd,tonemapping_fragment:Md,tonemapping_pars_fragment:yd,transmission_fragment:Sd,transmission_pars_fragment:Ed,uv_pars_fragment:bd,uv_pars_vertex:Td,uv_vertex:wd,worldpos_vertex:Ad,background_vert:Rd,background_frag:Cd,backgroundCube_vert:Pd,backgroundCube_frag:Ld,cube_vert:Dd,cube_frag:Id,depth_vert:Ud,depth_frag:Nd,distanceRGBA_vert:Fd,distanceRGBA_frag:Od,equirect_vert:Bd,equirect_frag:zd,linedashed_vert:Hd,linedashed_frag:Vd,meshbasic_vert:Gd,meshbasic_frag:kd,meshlambert_vert:Wd,meshlambert_frag:Xd,meshmatcap_vert:qd,meshmatcap_frag:Yd,meshnormal_vert:Zd,meshnormal_frag:Kd,meshphong_vert:Jd,meshphong_frag:jd,meshphysical_vert:Qd,meshphysical_frag:$d,meshtoon_vert:tf,meshtoon_frag:ef,points_vert:nf,points_frag:rf,shadow_vert:sf,shadow_frag:af,sprite_vert:of,sprite_frag:lf},It={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},on={basic:{uniforms:Fe([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Fe([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new le(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Fe([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Fe([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Fe([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new le(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Fe([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Fe([It.points,It.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Fe([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Fe([It.common,It.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Fe([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Fe([It.sprite,It.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:Fe([It.common,It.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:Fe([It.lights,It.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};on.physical={uniforms:Fe([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Lr={r:0,b:0,g:0},Gn=new rn,cf=new de;function uf(i,t,e,n,r,s,a){const o=new le(0);let l=s===!0?0:1,c,u,d=null,h=0,p=null;function g(A){let E=A.isScene===!0?A.background:null;return E&&E.isTexture&&(E=(A.backgroundBlurriness>0?e:t).get(E)),E}function S(A){let E=!1;const y=g(A);y===null?f(o,l):y&&y.isColor&&(f(y,1),E=!0);const k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,a):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,E){const y=g(E);y&&(y.isCubeTexture||y.mapping===es)?(u===void 0&&(u=new Ke(new Ni(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Li(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(k,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Gn.copy(E.backgroundRotation),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cf.makeRotationFromEuler(Gn)),u.material.toneMapped=he.getTransfer(y.colorSpace)!==ve,(d!==y||h!==y.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=y,h=y.version,p=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ke(new dr(2,2),new On({name:"BackgroundMaterial",uniforms:Li(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=he.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||h!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,h=y.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function f(A,E){A.getRGB(Lr,Xl(i)),n.buffers.color.setClear(Lr.r,Lr.g,Lr.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),l=E,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,f(o,l)},render:S,addToRenderList:m}}function hf(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,a=!1;function o(M,D,$,V,tt){let ot=!1;const Q=d(V,$,D);s!==Q&&(s=Q,c(s.object)),ot=p(M,V,$,tt),ot&&g(M,V,$,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(ot||a)&&(a=!1,y(M,D,$,V),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function d(M,D,$){const V=$.wireframe===!0;let tt=n[M.id];tt===void 0&&(tt={},n[M.id]=tt);let ot=tt[D.id];ot===void 0&&(ot={},tt[D.id]=ot);let Q=ot[V];return Q===void 0&&(Q=h(l()),ot[V]=Q),Q}function h(M){const D=[],$=[],V=[];for(let tt=0;tt<e;tt++)D[tt]=0,$[tt]=0,V[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:$,attributeDivisors:V,object:M,attributes:{},index:null}}function p(M,D,$,V){const tt=s.attributes,ot=D.attributes;let Q=0;const j=$.getAttributes();for(const Y in j)if(j[Y].location>=0){const Ut=tt[Y];let Lt=ot[Y];if(Lt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Lt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Lt=M.instanceColor)),Ut===void 0||Ut.attribute!==Lt||Lt&&Ut.data!==Lt.data)return!0;Q++}return s.attributesNum!==Q||s.index!==V}function g(M,D,$,V){const tt={},ot=D.attributes;let Q=0;const j=$.getAttributes();for(const Y in j)if(j[Y].location>=0){let Ut=ot[Y];Ut===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Ut=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Ut=M.instanceColor));const Lt={};Lt.attribute=Ut,Ut&&Ut.data&&(Lt.data=Ut.data),tt[Y]=Lt,Q++}s.attributes=tt,s.attributesNum=Q,s.index=V}function S(){const M=s.newAttributes;for(let D=0,$=M.length;D<$;D++)M[D]=0}function m(M){f(M,0)}function f(M,D){const $=s.newAttributes,V=s.enabledAttributes,tt=s.attributeDivisors;$[M]=1,V[M]===0&&(i.enableVertexAttribArray(M),V[M]=1),tt[M]!==D&&(i.vertexAttribDivisor(M,D),tt[M]=D)}function A(){const M=s.newAttributes,D=s.enabledAttributes;for(let $=0,V=D.length;$<V;$++)D[$]!==M[$]&&(i.disableVertexAttribArray($),D[$]=0)}function E(M,D,$,V,tt,ot,Q){Q===!0?i.vertexAttribIPointer(M,D,$,tt,ot):i.vertexAttribPointer(M,D,$,V,tt,ot)}function y(M,D,$,V){S();const tt=V.attributes,ot=$.getAttributes(),Q=D.defaultAttributeValues;for(const j in ot){const Y=ot[j];if(Y.location>=0){let wt=tt[j];if(wt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),wt!==void 0){const Ut=wt.normalized,Lt=wt.itemSize,Gt=t.get(wt);if(Gt===void 0)continue;const ue=Gt.buffer,it=Gt.type,vt=Gt.bytesPerElement,Xt=it===i.INT||it===i.UNSIGNED_INT||wt.gpuType===Oa;if(wt.isInterleavedBufferAttribute){const bt=wt.data,Yt=bt.stride,Nt=wt.offset;if(bt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<Y.locationSize;Ot++)f(Y.location+Ot,bt.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Ot=0;Ot<Y.locationSize;Ot++)m(Y.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Ot=0;Ot<Y.locationSize;Ot++)E(Y.location+Ot,Lt/Y.locationSize,it,Ut,Yt*vt,(Nt+Lt/Y.locationSize*Ot)*vt,Xt)}else{if(wt.isInstancedBufferAttribute){for(let bt=0;bt<Y.locationSize;bt++)f(Y.location+bt,wt.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let bt=0;bt<Y.locationSize;bt++)m(Y.location+bt);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let bt=0;bt<Y.locationSize;bt++)E(Y.location+bt,Lt/Y.locationSize,it,Ut,Lt*vt,Lt/Y.locationSize*bt*vt,Xt)}}else if(Q!==void 0){const Ut=Q[j];if(Ut!==void 0)switch(Ut.length){case 2:i.vertexAttrib2fv(Y.location,Ut);break;case 3:i.vertexAttrib3fv(Y.location,Ut);break;case 4:i.vertexAttrib4fv(Y.location,Ut);break;default:i.vertexAttrib1fv(Y.location,Ut)}}}}A()}function k(){U();for(const M in n){const D=n[M];for(const $ in D){const V=D[$];for(const tt in V)u(V[tt].object),delete V[tt];delete D[$]}delete n[M]}}function L(M){if(n[M.id]===void 0)return;const D=n[M.id];for(const $ in D){const V=D[$];for(const tt in V)u(V[tt].object),delete V[tt];delete D[$]}delete n[M.id]}function I(M){for(const D in n){const $=n[D];if($[M.id]===void 0)continue;const V=$[M.id];for(const tt in V)u(V[tt].object),delete V[tt];delete $[M.id]}}function U(){b(),a=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:U,resetDefaultState:b,dispose:k,releaseStatesOfGeometry:L,releaseStatesOfProgram:I,initAttributes:S,enableAttribute:m,disableUnusedAttributes:A}}function df(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function o(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];e.update(p,n,1)}function l(c,u,d,h){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let S=0;S<d;S++)g+=u[S]*h[S];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ff(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(I){return!(I!==nn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){const U=I===cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==En&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==un&&!U)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=g>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:k,maxSamples:L}}function pf(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new Wn,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||n!==0||r;return r=h,n=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const A=s?0:n,E=A*4;let y=f.clippingState||null;l.value=y,y=u(g,h,E,p);for(let k=0;k!==E;++k)y[k]=e[k];f.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,p,g){const S=d!==null?d.length:0;let m=null;if(S!==0){if(m=l.value,g!==!0||m===null){const f=p+S*4,A=h.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,y=p;E!==S;++E,y+=4)a.copy(d[E]).applyMatrix4(A,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}function mf(i){let t=new WeakMap;function e(a,o){return o===Kr?a.mapping=Ai:o===js&&(a.mapping=Ri),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Kr||o===js)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Tu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Zl extends Wa{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const yi=4,Co=[.125,.215,.35,.446,.526,.582],Yn=20,Cs=new Zl,Po=new le;let Ps=null,Ls=0,Ds=0,Is=!1;const Xn=(1+Math.sqrt(5))/2,pi=1/Xn,Lo=[new B(-Xn,pi,0),new B(Xn,pi,0),new B(-pi,0,Xn),new B(pi,0,Xn),new B(0,Xn,-pi),new B(0,Xn,pi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class Aa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){Ps=this._renderer.getRenderTarget(),Ls=this._renderer.getActiveCubeFace(),Ds=this._renderer.getActiveMipmapLevel(),Is=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Io(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ps,Ls,Ds),this._renderer.xr.enabled=Is,t.scissorTest=!1,Dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===Ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ps=this._renderer.getRenderTarget(),Ls=this._renderer.getActiveCubeFace(),Ds=this._renderer.getActiveMipmapLevel(),Is=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:cr,format:nn,colorSpace:Di,depthBuffer:!1},r=Do(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Do(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gf(s)),this._blurMaterial=xf(s,t,e)}return r}_compileMaterial(t){const e=new Ke(this._lodPlanes[0],t);this._renderer.compile(e,Cs)}_sceneToCubeUV(t,e,n,r){const o=new en(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Po),u.toneMapping=Un,u.autoClear=!1;const p=new Gl({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new Ke(new Ni,p);let S=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,S=!0):(p.color.copy(Po),S=!0);for(let f=0;f<6;f++){const A=f%3;A===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):A===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const E=this._cubeSize;Dr(r,A*E,f>2?E:0,E,E),u.setRenderTarget(r),S&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Ai||t.mapping===Ri;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Io());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ke(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Dr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Cs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Lo[(r-s-1)%Lo.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ke(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Yn-1),S=s/g,m=isFinite(s)?1+Math.floor(u*S):Yn;m>Yn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yn}`);const f=[];let A=0;for(let I=0;I<Yn;++I){const U=I/S,b=Math.exp(-U*U/2);f.push(b),I===0?A+=b:I<m&&(A+=2*b)}for(let I=0;I<f.length;I++)f[I]=f[I]/A;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:E}=this;h.dTheta.value=g,h.mipInt.value=E-n;const y=this._sizeLods[r],k=3*y*(r>E-yi?r-E+yi:0),L=4*(this._cubeSize-y);Dr(e,k,L,3*y,2*y),l.setRenderTarget(e),l.render(d,Cs)}}function gf(i){const t=[],e=[],n=[];let r=i;const s=i-yi+1+Co.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-yi?l=Co[a-i+yi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,S=3,m=2,f=1,A=new Float32Array(S*g*p),E=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let L=0;L<p;L++){const I=L%3*2/3-1,U=L>2?0:-1,b=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];A.set(b,S*g*L),E.set(h,m*g*L);const M=[L,L,L,L,L,L];y.set(M,f*g*L)}const k=new Xe;k.setAttribute("position",new Oe(A,S)),k.setAttribute("uv",new Oe(E,m)),k.setAttribute("faceIndex",new Oe(y,f)),t.push(k),r>yi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Do(i,t,e){const n=new jn(i,t,e);return n.texture.mapping=es,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function xf(i,t,e){const n=new Float32Array(Yn),r=new B(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Yn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:qa(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Io(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qa(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Uo(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function qa(){return`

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
	`}function _f(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Kr||l===js,u=l===Ai||l===Ri;if(c||u){let d=t.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new Aa(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(e===null&&(e=new Aa(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function vf(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&ji("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Mf(i,t,e,n){const r={},s=new WeakMap;function a(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const S=h.morphAttributes[g];for(let m=0,f=S.length;m<f;m++)t.remove(S[m])}h.removeEventListener("dispose",a),delete r[h.id];const p=s.get(h);p&&(t.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,e.memory.geometries++),h}function l(d){const h=d.attributes;for(const g in h)t.update(h[g],i.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const S=p[g];for(let m=0,f=S.length;m<f;m++)t.update(S[m],i.ARRAY_BUFFER)}}function c(d){const h=[],p=d.index,g=d.attributes.position;let S=0;if(p!==null){const A=p.array;S=p.version;for(let E=0,y=A.length;E<y;E+=3){const k=A[E+0],L=A[E+1],I=A[E+2];h.push(k,L,L,I,I,k)}}else if(g!==void 0){const A=g.array;S=g.version;for(let E=0,y=A.length/3-1;E<y;E+=3){const k=E+0,L=E+1,I=E+2;h.push(k,L,L,I,I,k)}}else return;const m=new(Ol(h)?Wl:kl)(h,1);m.version=S;const f=s.get(d);f&&t.remove(f),s.set(d,m)}function u(d){const h=s.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function yf(i,t,e){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,p){i.drawElements(n,p,s,h*a),e.update(p,n,1)}function c(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,h*a,g),e.update(p,n,g))}function u(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(h,p,g,S){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/a,p[f],S[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,S,0,g);let f=0;for(let A=0;A<g;A++)f+=p[A]*S[A];e.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Sf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Ef(i,t,e){const n=new WeakMap,r=new Ee;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let b=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let E=0;p===!0&&(E=1),g===!0&&(E=2),S===!0&&(E=3);let y=o.attributes.position.count*E,k=1;y>t.maxTextureSize&&(k=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const L=new Float32Array(y*k*4*d),I=new zl(L,y,k,d);I.type=un,I.needsUpdate=!0;const U=E*4;for(let M=0;M<d;M++){const D=m[M],$=f[M],V=A[M],tt=y*k*4*M;for(let ot=0;ot<D.count;ot++){const Q=ot*U;p===!0&&(r.fromBufferAttribute(D,ot),L[tt+Q+0]=r.x,L[tt+Q+1]=r.y,L[tt+Q+2]=r.z,L[tt+Q+3]=0),g===!0&&(r.fromBufferAttribute($,ot),L[tt+Q+4]=r.x,L[tt+Q+5]=r.y,L[tt+Q+6]=r.z,L[tt+Q+7]=0),S===!0&&(r.fromBufferAttribute(V,ot),L[tt+Q+8]=r.x,L[tt+Q+9]=r.y,L[tt+Q+10]=r.z,L[tt+Q+11]=V.itemSize===4?r.w:1)}}h={count:d,texture:I,size:new Et(y,k)},n.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function bf(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}class Kl extends Ue{constructor(t,e,n,r,s,a,o,l,c,u=bi){if(u!==bi&&u!==Pi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===bi&&(n=Jn),n===void 0&&u===Pi&&(n=Ci),super(null,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:We,this.minFilter=l!==void 0?l:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Jl=new Ue,No=new Kl(1,1),jl=new zl,Ql=new lu,$l=new ql,Fo=[],Oo=[],Bo=new Float32Array(16),zo=new Float32Array(9),Ho=new Float32Array(4);function Fi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Fo[r];if(s===void 0&&(s=new Float32Array(r),Fo[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function is(i,t){let e=Oo[t];e===void 0&&(e=new Int32Array(t),Oo[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Af(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Rf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Cf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Ho.set(n),i.uniformMatrix2fv(this.addr,!1,Ho),Re(e,n)}}function Pf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;zo.set(n),i.uniformMatrix3fv(this.addr,!1,zo),Re(e,n)}}function Lf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Bo.set(n),i.uniformMatrix4fv(this.addr,!1,Bo),Re(e,n)}}function Df(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function If(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Uf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function Nf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Ff(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Of(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Bf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function zf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function Hf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(No.compareFunction=Fl,s=No):s=Jl,e.setTexture2D(t||s,r)}function Vf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Ql,r)}function Gf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||$l,r)}function kf(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||jl,r)}function Wf(i){switch(i){case 5126:return Tf;case 35664:return wf;case 35665:return Af;case 35666:return Rf;case 35674:return Cf;case 35675:return Pf;case 35676:return Lf;case 5124:case 35670:return Df;case 35667:case 35671:return If;case 35668:case 35672:return Uf;case 35669:case 35673:return Nf;case 5125:return Ff;case 36294:return Of;case 36295:return Bf;case 36296:return zf;case 35678:case 36198:case 36298:case 36306:case 35682:return Hf;case 35679:case 36299:case 36307:return Vf;case 35680:case 36300:case 36308:case 36293:return Gf;case 36289:case 36303:case 36311:case 36292:return kf}}function Xf(i,t){i.uniform1fv(this.addr,t)}function qf(i,t){const e=Fi(t,this.size,2);i.uniform2fv(this.addr,e)}function Yf(i,t){const e=Fi(t,this.size,3);i.uniform3fv(this.addr,e)}function Zf(i,t){const e=Fi(t,this.size,4);i.uniform4fv(this.addr,e)}function Kf(i,t){const e=Fi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jf(i,t){const e=Fi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jf(i,t){const e=Fi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qf(i,t){i.uniform1iv(this.addr,t)}function $f(i,t){i.uniform2iv(this.addr,t)}function tp(i,t){i.uniform3iv(this.addr,t)}function ep(i,t){i.uniform4iv(this.addr,t)}function np(i,t){i.uniform1uiv(this.addr,t)}function ip(i,t){i.uniform2uiv(this.addr,t)}function rp(i,t){i.uniform3uiv(this.addr,t)}function sp(i,t){i.uniform4uiv(this.addr,t)}function ap(i,t,e){const n=this.cache,r=t.length,s=is(e,r);Ae(n,s)||(i.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Jl,s[a])}function op(i,t,e){const n=this.cache,r=t.length,s=is(e,r);Ae(n,s)||(i.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Ql,s[a])}function lp(i,t,e){const n=this.cache,r=t.length,s=is(e,r);Ae(n,s)||(i.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||$l,s[a])}function cp(i,t,e){const n=this.cache,r=t.length,s=is(e,r);Ae(n,s)||(i.uniform1iv(this.addr,s),Re(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||jl,s[a])}function up(i){switch(i){case 5126:return Xf;case 35664:return qf;case 35665:return Yf;case 35666:return Zf;case 35674:return Kf;case 35675:return Jf;case 35676:return jf;case 5124:case 35670:return Qf;case 35667:case 35671:return $f;case 35668:case 35672:return tp;case 35669:case 35673:return ep;case 5125:return np;case 36294:return ip;case 36295:return rp;case 36296:return sp;case 35678:case 36198:case 36298:case 36306:case 35682:return ap;case 35679:case 36299:case 36307:return op;case 35680:case 36300:case 36308:case 36293:return lp;case 36289:case 36303:case 36311:case 36292:return cp}}class hp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wf(e.type)}}class dp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=up(e.type)}}class fp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const Us=/(\w+)(\])?(\[|\.)?/g;function Vo(i,t){i.seq.push(t),i.map[t.id]=t}function pp(i,t,e){const n=i.name,r=n.length;for(Us.lastIndex=0;;){const s=Us.exec(n),a=Us.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Vo(e,c===void 0?new hp(o,i,t):new dp(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new fp(o),Vo(e,d)),e=d}}}class Zr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);pp(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function Go(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const mp=37297;let gp=0;function xp(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ko=new ie;function _p(i){he._getMatrix(ko,he.workingColorSpace,i);const t=`mat3( ${ko.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case ns:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wo(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+xp(i.getShaderSource(t),a)}else return r}function vp(i,t){const e=_p(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mp(i,t){let e;switch(t){case Fc:e="Linear";break;case Oc:e="Reinhard";break;case Bc:e="Cineon";break;case bl:e="ACESFilmic";break;case Hc:e="AgX";break;case Vc:e="Neutral";break;case zc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ir=new B;function yp(){he.getLuminanceCoefficients(Ir);const i=Ir.x.toFixed(4),t=Ir.y.toFixed(4),e=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qi).join(`
`)}function Ep(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Qi(i){return i!==""}function Xo(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qo(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Tp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(i){return i.replace(Tp,Ap)}const wp=new Map;function Ap(i,t){let e=re[t];if(e===void 0){const n=wp.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ra(e)}const Rp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yo(i){return i.replace(Rp,Cp)}function Cp(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zo(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Pp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_n&&(t="SHADOWMAP_TYPE_VSM"),t}function Lp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ai:case Ri:t="ENVMAP_TYPE_CUBE";break;case es:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dp(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ri&&(t="ENVMAP_MODE_REFRACTION"),t}function Ip(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case El:t="ENVMAP_BLENDING_MULTIPLY";break;case Uc:t="ENVMAP_BLENDING_MIX";break;case Nc:t="ENVMAP_BLENDING_ADD";break}return t}function Up(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Np(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Pp(e),c=Lp(e),u=Dp(e),d=Ip(e),h=Up(e),p=Sp(e),g=Ep(s),S=r.createProgram();let m,f,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qi).join(`
`),f.length>0&&(f+=`
`)):(m=[Zo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qi).join(`
`),f=[Zo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?re.tonemapping_pars_fragment:"",e.toneMapping!==Un?Mp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,vp("linearToOutputTexel",e.outputColorSpace),yp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qi).join(`
`)),a=Ra(a),a=Xo(a,e),a=qo(a,e),o=Ra(o),o=Xo(o,e),o=qo(o,e),a=Yo(a),o=Yo(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===oo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const E=A+m+a,y=A+f+o,k=Go(r,r.VERTEX_SHADER,E),L=Go(r,r.FRAGMENT_SHADER,y);r.attachShader(S,k),r.attachShader(S,L),e.index0AttributeName!==void 0?r.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function I(D){if(i.debug.checkShaderErrors){const $=r.getProgramInfoLog(S).trim(),V=r.getShaderInfoLog(k).trim(),tt=r.getShaderInfoLog(L).trim();let ot=!0,Q=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,S,k,L);else{const j=Wo(r,k,"vertex"),Y=Wo(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+$+`
`+j+`
`+Y)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(V===""||tt==="")&&(Q=!1);Q&&(D.diagnostics={runnable:ot,programLog:$,vertexShader:{log:V,prefix:m},fragmentShader:{log:tt,prefix:f}})}r.deleteShader(k),r.deleteShader(L),U=new Zr(r,S),b=bp(r,S)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(S,mp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gp++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=k,this.fragmentShader=L,this}let Fp=0;class Op{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Bp(t),e.set(t,n)),n}}class Bp{constructor(t){this.id=Fp++,this.code=t,this.usedTimes=0}}function zp(i,t,e,n,r,s,a){const o=new Hl,l=new Op,c=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,D,$,V){const tt=$.fog,ot=V.geometry,Q=b.isMeshStandardMaterial?$.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||Q),Y=j&&j.mapping===es?j.image.height:null,wt=g[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const Ut=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Lt=Ut!==void 0?Ut.length:0;let Gt=0;ot.morphAttributes.position!==void 0&&(Gt=1),ot.morphAttributes.normal!==void 0&&(Gt=2),ot.morphAttributes.color!==void 0&&(Gt=3);let ue,it,vt,Xt;if(wt){const H=on[wt];ue=H.vertexShader,it=H.fragmentShader}else ue=b.vertexShader,it=b.fragmentShader,l.update(b),vt=l.getVertexShaderID(b),Xt=l.getFragmentShaderID(b);const bt=i.getRenderTarget(),Yt=i.state.buffers.depth.getReversed(),Nt=V.isInstancedMesh===!0,Ot=V.isBatchedMesh===!0,ce=!!b.map,ct=!!b.matcap,yt=!!j,R=!!b.aoMap,kt=!!b.lightMap,W=!!b.bumpMap,Ft=!!b.normalMap,Tt=!!b.displacementMap,Kt=!!b.emissiveMap,mt=!!b.metalnessMap,T=!!b.roughnessMap,_=b.anisotropy>0,Z=b.clearcoat>0,st=b.dispersion>0,ft=b.iridescence>0,rt=b.sheen>0,Ct=b.transmission>0,Pt=_&&!!b.anisotropyMap,Bt=Z&&!!b.clearcoatMap,ne=Z&&!!b.clearcoatNormalMap,Mt=Z&&!!b.clearcoatRoughnessMap,zt=ft&&!!b.iridescenceMap,Jt=ft&&!!b.iridescenceThicknessMap,Qt=rt&&!!b.sheenColorMap,Vt=rt&&!!b.sheenRoughnessMap,se=!!b.specularMap,ee=!!b.specularColorMap,_e=!!b.specularIntensityMap,z=Ct&&!!b.transmissionMap,Dt=Ct&&!!b.thicknessMap,nt=!!b.gradientMap,ht=!!b.alphaMap,C=b.alphaTest>0,x=!!b.alphaHash,w=!!b.extensions;let P=Un;b.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(P=i.toneMapping);const F={shaderID:wt,shaderType:b.type,shaderName:b.name,vertexShader:ue,fragmentShader:it,defines:b.defines,customVertexShaderID:vt,customFragmentShaderID:Xt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&V._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&V.instanceColor!==null,instancingMorph:Nt&&V.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Di,alphaToCoverage:!!b.alphaToCoverage,map:ce,matcap:ct,envMap:yt,envMapMode:yt&&j.mapping,envMapCubeUVHeight:Y,aoMap:R,lightMap:kt,bumpMap:W,normalMap:Ft,displacementMap:h&&Tt,emissiveMap:Kt,normalMapObjectSpace:Ft&&b.normalMapType===Xc,normalMapTangentSpace:Ft&&b.normalMapType===Nl,metalnessMap:mt,roughnessMap:T,anisotropy:_,anisotropyMap:Pt,clearcoat:Z,clearcoatMap:Bt,clearcoatNormalMap:ne,clearcoatRoughnessMap:Mt,dispersion:st,iridescence:ft,iridescenceMap:zt,iridescenceThicknessMap:Jt,sheen:rt,sheenColorMap:Qt,sheenRoughnessMap:Vt,specularMap:se,specularColorMap:ee,specularIntensityMap:_e,transmission:Ct,transmissionMap:z,thicknessMap:Dt,gradientMap:nt,opaque:b.transparent===!1&&b.blending===Ei&&b.alphaToCoverage===!1,alphaMap:ht,alphaTest:C,alphaHash:x,combine:b.combine,mapUv:ce&&S(b.map.channel),aoMapUv:R&&S(b.aoMap.channel),lightMapUv:kt&&S(b.lightMap.channel),bumpMapUv:W&&S(b.bumpMap.channel),normalMapUv:Ft&&S(b.normalMap.channel),displacementMapUv:Tt&&S(b.displacementMap.channel),emissiveMapUv:Kt&&S(b.emissiveMap.channel),metalnessMapUv:mt&&S(b.metalnessMap.channel),roughnessMapUv:T&&S(b.roughnessMap.channel),anisotropyMapUv:Pt&&S(b.anisotropyMap.channel),clearcoatMapUv:Bt&&S(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&S(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&S(b.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&S(b.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&S(b.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&S(b.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&S(b.sheenRoughnessMap.channel),specularMapUv:se&&S(b.specularMap.channel),specularColorMapUv:ee&&S(b.specularColorMap.channel),specularIntensityMapUv:_e&&S(b.specularIntensityMap.channel),transmissionMapUv:z&&S(b.transmissionMap.channel),thicknessMapUv:Dt&&S(b.thicknessMap.channel),alphaMapUv:ht&&S(b.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(Ft||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!ot.attributes.uv&&(ce||ht),fog:!!tt,useFog:b.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Yt,skinning:V.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:Gt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:P,decodeVideoTexture:ce&&b.map.isVideoTexture===!0&&he.getTransfer(b.map.colorSpace)===ve,decodeVideoTextureEmissive:Kt&&b.emissiveMap.isVideoTexture===!0&&he.getTransfer(b.emissiveMap.colorSpace)===ve,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===vn,flipSided:b.side===He,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:w&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(w&&b.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F}function f(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)M.push(D),M.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(A(M,b),E(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function A(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function E(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const M=g[b.type];let D;if(M){const $=on[M];D=yu.clone($.uniforms)}else D=b.uniforms;return D}function k(b,M){let D;for(let $=0,V=u.length;$<V;$++){const tt=u[$];if(tt.cacheKey===M){D=tt,++D.usedTimes;break}}return D===void 0&&(D=new Np(i,M,b,s),u.push(D)),D}function L(b){if(--b.usedTimes===0){const M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function I(b){l.remove(b)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:k,releaseProgram:L,releaseShaderCache:I,programs:u,dispose:U}}function Hp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Vp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ko(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jo(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(d,h,p,g,S,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:S,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=S,f.group=m),t++,f}function o(d,h,p,g,S,m){const f=a(d,h,p,g,S,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):e.push(f)}function l(d,h,p,g,S,m){const f=a(d,h,p,g,S,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):e.unshift(f)}function c(d,h){e.length>1&&e.sort(d||Vp),n.length>1&&n.sort(h||Ko),r.length>1&&r.sort(h||Ko)}function u(){for(let d=t,h=i.length;d<h;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Gp(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new Jo,i.set(n,[a])):r>=s.length?(a=new Jo,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function kp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new le};break;case"SpotLight":e={position:new B,direction:new B,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Wp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Xp=0;function qp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yp(i){const t=new kp,e=Wp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const r=new B,s=new de,a=new de;function o(c){let u=0,d=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,S=0,m=0,f=0,A=0,E=0,y=0,k=0,L=0,I=0;c.sort(qp);for(let b=0,M=c.length;b<M;b++){const D=c[b],$=D.color,V=D.intensity,tt=D.distance,ot=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=$.r*V,d+=$.g*V,h+=$.b*V;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(D.sh.coefficients[Q],V);I++}else if(D.isDirectionalLight){const Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const j=D.shadow,Y=e.get(D);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=ot,n.directionalShadowMatrix[p]=D.shadow.matrix,A++}n.directional[p]=Q,p++}else if(D.isSpotLight){const Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy($).multiplyScalar(V),Q.distance=tt,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[S]=Q;const j=D.shadow;if(D.map&&(n.spotLightMap[k]=D.map,k++,j.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[S]=j.matrix,D.castShadow){const Y=e.get(D);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,n.spotShadow[S]=Y,n.spotShadowMap[S]=ot,y++}S++}else if(D.isRectAreaLight){const Q=t.get(D);Q.color.copy($).multiplyScalar(V),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=Q,m++}else if(D.isPointLight){const Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){const j=D.shadow,Y=e.get(D);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,Y.shadowCameraNear=j.camera.near,Y.shadowCameraFar=j.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=ot,n.pointShadowMatrix[g]=D.shadow.matrix,E++}n.point[g]=Q,g++}else if(D.isHemisphereLight){const Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(V),Q.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[f]=Q,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const U=n.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==S||U.rectAreaLength!==m||U.hemiLength!==f||U.numDirectionalShadows!==A||U.numPointShadows!==E||U.numSpotShadows!==y||U.numSpotMaps!==k||U.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=S,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+k-L,n.spotLightMap.length=k,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=I,U.directionalLength=p,U.pointLength=g,U.spotLength=S,U.rectAreaLength=m,U.hemiLength=f,U.numDirectionalShadows=A,U.numPointShadows=E,U.numSpotShadows=y,U.numSpotMaps=k,U.numLightProbes=I,n.version=Xp++)}function l(c,u){let d=0,h=0,p=0,g=0,S=0;const m=u.matrixWorldInverse;for(let f=0,A=c.length;f<A;f++){const E=c[f];if(E.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(E.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(E.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const y=n.point[h];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),h++}else if(E.isHemisphereLight){const y=n.hemi[S];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),S++}}}return{setup:o,setupView:l,state:n}}function jo(i){const t=new Yp(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Zp(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new jo(i),t.set(r,[o])):s>=a.length?(o=new jo(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Kp extends Ui{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jp extends Ui{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const jp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qp=`uniform sampler2D shadow_pass;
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
}`;function $p(i,t,e){let n=new Xa;const r=new Et,s=new Et,a=new Ee,o=new Kp({depthPacking:Wc}),l=new Jp,c={},u=e.maxTextureSize,d={[Fn]:He,[He]:Fn,[vn]:vn},h=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:jp,fragmentShader:Qp}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Xe;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Ke(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let f=this.type;this.render=function(L,I,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),$=i.state;$.setBlending(In),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const V=f!==_n&&this.type===_n,tt=f===_n&&this.type!==_n;for(let ot=0,Q=L.length;ot<Q;ot++){const j=L[ot],Y=j.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const wt=Y.getFrameExtents();if(r.multiply(wt),s.copy(Y.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/wt.x),r.x=s.x*wt.x,Y.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/wt.y),r.y=s.y*wt.y,Y.mapSize.y=s.y)),Y.map===null||V===!0||tt===!0){const Lt=this.type!==_n?{minFilter:We,magFilter:We}:{};Y.map!==null&&Y.map.dispose(),Y.map=new jn(r.x,r.y,Lt),Y.map.texture.name=j.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const Ut=Y.getViewportCount();for(let Lt=0;Lt<Ut;Lt++){const Gt=Y.getViewport(Lt);a.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),$.viewport(a),Y.updateMatrices(j,Lt),n=Y.getFrustum(),y(I,U,Y.camera,j,this.type)}Y.isPointLightShadow!==!0&&this.type===_n&&A(Y,U),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,D)};function A(L,I){const U=t.update(S);h.defines.VSM_SAMPLES!==L.blurSamples&&(h.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new jn(r.x,r.y)),h.uniforms.shadow_pass.value=L.map.texture,h.uniforms.resolution.value=L.mapSize,h.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(I,null,U,h,S,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(I,null,U,p,S,null)}function E(L,I,U,b){let M=null;const D=U.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(D!==void 0)M=D;else if(M=U.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const $=M.uuid,V=I.uuid;let tt=c[$];tt===void 0&&(tt={},c[$]=tt);let ot=tt[V];ot===void 0&&(ot=M.clone(),tt[V]=ot,I.addEventListener("dispose",k)),M=ot}if(M.visible=I.visible,M.wireframe=I.wireframe,b===_n?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:d[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const $=i.properties.get(M);$.light=U}return M}function y(L,I,U,b,M){if(L.visible===!1)return;if(L.layers.test(I.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===_n)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,L.matrixWorld);const V=t.update(L),tt=L.material;if(Array.isArray(tt)){const ot=V.groups;for(let Q=0,j=ot.length;Q<j;Q++){const Y=ot[Q],wt=tt[Y.materialIndex];if(wt&&wt.visible){const Ut=E(L,wt,b,M);L.onBeforeShadow(i,L,I,U,V,Ut,Y),i.renderBufferDirect(U,null,V,Ut,L,Y),L.onAfterShadow(i,L,I,U,V,Ut,Y)}}}else if(tt.visible){const ot=E(L,tt,b,M);L.onBeforeShadow(i,L,I,U,V,ot,null),i.renderBufferDirect(U,null,V,ot,L,null),L.onAfterShadow(i,L,I,U,V,ot,null)}}const $=L.children;for(let V=0,tt=$.length;V<tt;V++)y($[V],I,U,b,M)}function k(L){L.target.removeEventListener("dispose",k);for(const U in c){const b=c[U],M=L.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const tm={[Ws]:Xs,[qs]:Ks,[Ys]:Js,[wi]:Zs,[Xs]:Ws,[Ks]:qs,[Js]:Ys,[Zs]:wi};function em(i,t){function e(){let z=!1;const Dt=new Ee;let nt=null;const ht=new Ee(0,0,0,0);return{setMask:function(C){nt!==C&&!z&&(i.colorMask(C,C,C,C),nt=C)},setLocked:function(C){z=C},setClear:function(C,x,w,P,F){F===!0&&(C*=P,x*=P,w*=P),Dt.set(C,x,w,P),ht.equals(Dt)===!1&&(i.clearColor(C,x,w,P),ht.copy(Dt))},reset:function(){z=!1,nt=null,ht.set(-1,0,0,0)}}}function n(){let z=!1,Dt=!1,nt=null,ht=null,C=null;return{setReversed:function(x){if(Dt!==x){const w=t.get("EXT_clip_control");Dt?w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT):w.clipControlEXT(w.LOWER_LEFT_EXT,w.NEGATIVE_ONE_TO_ONE_EXT);const P=C;C=null,this.setClear(P)}Dt=x},getReversed:function(){return Dt},setTest:function(x){x?bt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(x){nt!==x&&!z&&(i.depthMask(x),nt=x)},setFunc:function(x){if(Dt&&(x=tm[x]),ht!==x){switch(x){case Ws:i.depthFunc(i.NEVER);break;case Xs:i.depthFunc(i.ALWAYS);break;case qs:i.depthFunc(i.LESS);break;case wi:i.depthFunc(i.LEQUAL);break;case Ys:i.depthFunc(i.EQUAL);break;case Zs:i.depthFunc(i.GEQUAL);break;case Ks:i.depthFunc(i.GREATER);break;case Js:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=x}},setLocked:function(x){z=x},setClear:function(x){C!==x&&(Dt&&(x=1-x),i.clearDepth(x),C=x)},reset:function(){z=!1,nt=null,ht=null,C=null,Dt=!1}}}function r(){let z=!1,Dt=null,nt=null,ht=null,C=null,x=null,w=null,P=null,F=null;return{setTest:function(H){z||(H?bt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(H){Dt!==H&&!z&&(i.stencilMask(H),Dt=H)},setFunc:function(H,X,et){(nt!==H||ht!==X||C!==et)&&(i.stencilFunc(H,X,et),nt=H,ht=X,C=et)},setOp:function(H,X,et){(x!==H||w!==X||P!==et)&&(i.stencilOp(H,X,et),x=H,w=X,P=et)},setLocked:function(H){z=H},setClear:function(H){F!==H&&(i.clearStencil(H),F=H)},reset:function(){z=!1,Dt=null,nt=null,ht=null,C=null,x=null,w=null,P=null,F=null}}}const s=new e,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,p=[],g=null,S=!1,m=null,f=null,A=null,E=null,y=null,k=null,L=null,I=new le(0,0,0),U=0,b=!1,M=null,D=null,$=null,V=null,tt=null;const ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,j=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Q=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Q=j>=2);let wt=null,Ut={};const Lt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),ue=new Ee().fromArray(Lt),it=new Ee().fromArray(Gt);function vt(z,Dt,nt,ht){const C=new Uint8Array(4),x=i.createTexture();i.bindTexture(z,x),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let w=0;w<nt;w++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Dt,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,C):i.texImage2D(Dt+w,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,C);return x}const Xt={};Xt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(wi),W(!1),Ft(no),bt(i.CULL_FACE),R(In);function bt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function Yt(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Nt(z,Dt){return d[z]!==Dt?(i.bindFramebuffer(z,Dt),d[z]=Dt,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Dt),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Dt),!0):!1}function Ot(z,Dt){let nt=p,ht=!1;if(z){nt=h.get(Dt),nt===void 0&&(nt=[],h.set(Dt,nt));const C=z.textures;if(nt.length!==C.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let x=0,w=C.length;x<w;x++)nt[x]=i.COLOR_ATTACHMENT0+x;nt.length=C.length,ht=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,ht=!0);ht&&i.drawBuffers(nt)}function ce(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const ct={[qn]:i.FUNC_ADD,[xc]:i.FUNC_SUBTRACT,[_c]:i.FUNC_REVERSE_SUBTRACT};ct[vc]=i.MIN,ct[Mc]=i.MAX;const yt={[yc]:i.ZERO,[Sc]:i.ONE,[Ec]:i.SRC_COLOR,[Gs]:i.SRC_ALPHA,[Cc]:i.SRC_ALPHA_SATURATE,[Ac]:i.DST_COLOR,[Tc]:i.DST_ALPHA,[bc]:i.ONE_MINUS_SRC_COLOR,[ks]:i.ONE_MINUS_SRC_ALPHA,[Rc]:i.ONE_MINUS_DST_COLOR,[wc]:i.ONE_MINUS_DST_ALPHA,[Pc]:i.CONSTANT_COLOR,[Lc]:i.ONE_MINUS_CONSTANT_COLOR,[Dc]:i.CONSTANT_ALPHA,[Ic]:i.ONE_MINUS_CONSTANT_ALPHA};function R(z,Dt,nt,ht,C,x,w,P,F,H){if(z===In){S===!0&&(Yt(i.BLEND),S=!1);return}if(S===!1&&(bt(i.BLEND),S=!0),z!==gc){if(z!==m||H!==b){if((f!==qn||y!==qn)&&(i.blendEquation(i.FUNC_ADD),f=qn,y=qn),H)switch(z){case Ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.ONE,i.ONE);break;case ro:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case so:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ro:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case so:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}A=null,E=null,k=null,L=null,I.set(0,0,0),U=0,m=z,b=H}return}C=C||Dt,x=x||nt,w=w||ht,(Dt!==f||C!==y)&&(i.blendEquationSeparate(ct[Dt],ct[C]),f=Dt,y=C),(nt!==A||ht!==E||x!==k||w!==L)&&(i.blendFuncSeparate(yt[nt],yt[ht],yt[x],yt[w]),A=nt,E=ht,k=x,L=w),(P.equals(I)===!1||F!==U)&&(i.blendColor(P.r,P.g,P.b,F),I.copy(P),U=F),m=z,b=!1}function kt(z,Dt){z.side===vn?Yt(i.CULL_FACE):bt(i.CULL_FACE);let nt=z.side===He;Dt&&(nt=!nt),W(nt),z.blending===Ei&&z.transparent===!1?R(In):R(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);const ht=z.stencilWrite;o.setTest(ht),ht&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Kt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function Ft(z){z!==pc?(bt(i.CULL_FACE),z!==D&&(z===no?i.cullFace(i.BACK):z===mc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),D=z}function Tt(z){z!==$&&(Q&&i.lineWidth(z),$=z)}function Kt(z,Dt,nt){z?(bt(i.POLYGON_OFFSET_FILL),(V!==Dt||tt!==nt)&&(i.polygonOffset(Dt,nt),V=Dt,tt=nt)):Yt(i.POLYGON_OFFSET_FILL)}function mt(z){z?bt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function T(z){z===void 0&&(z=i.TEXTURE0+ot-1),wt!==z&&(i.activeTexture(z),wt=z)}function _(z,Dt,nt){nt===void 0&&(wt===null?nt=i.TEXTURE0+ot-1:nt=wt);let ht=Ut[nt];ht===void 0&&(ht={type:void 0,texture:void 0},Ut[nt]=ht),(ht.type!==z||ht.texture!==Dt)&&(wt!==nt&&(i.activeTexture(nt),wt=nt),i.bindTexture(z,Dt||Xt[z]),ht.type=z,ht.texture=Dt)}function Z(){const z=Ut[wt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Jt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Qt(z){ue.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ue.copy(z))}function Vt(z){it.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),it.copy(z))}function se(z,Dt){let nt=c.get(Dt);nt===void 0&&(nt=new WeakMap,c.set(Dt,nt));let ht=nt.get(z);ht===void 0&&(ht=i.getUniformBlockIndex(Dt,z.name),nt.set(z,ht))}function ee(z,Dt){const ht=c.get(Dt).get(z);l.get(Dt)!==ht&&(i.uniformBlockBinding(Dt,ht,z.__bindingPointIndex),l.set(Dt,ht))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},wt=null,Ut={},d={},h=new WeakMap,p=[],g=null,S=!1,m=null,f=null,A=null,E=null,y=null,k=null,L=null,I=new le(0,0,0),U=0,b=!1,M=null,D=null,$=null,V=null,tt=null,ue.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:bt,disable:Yt,bindFramebuffer:Nt,drawBuffers:Ot,useProgram:ce,setBlending:R,setMaterial:kt,setFlipSided:W,setCullFace:Ft,setLineWidth:Tt,setPolygonOffset:Kt,setScissorTest:mt,activeTexture:T,bindTexture:_,unbindTexture:Z,compressedTexImage2D:st,compressedTexImage3D:ft,texImage2D:zt,texImage3D:Jt,updateUBOMapping:se,uniformBlockBinding:ee,texStorage2D:ne,texStorage3D:Mt,texSubImage2D:rt,texSubImage3D:Ct,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Bt,scissor:Qt,viewport:Vt,reset:_e}}function Qo(i,t,e,n){const r=nm(n);switch(e){case Cl:return i*t;case Ll:return i*t;case Dl:return i*t*2;case Ha:return i*t/r.components*r.byteLength;case Va:return i*t/r.components*r.byteLength;case Il:return i*t*2/r.components*r.byteLength;case Ga:return i*t*2/r.components*r.byteLength;case Pl:return i*t*3/r.components*r.byteLength;case nn:return i*t*4/r.components*r.byteLength;case ka:return i*t*4/r.components*r.byteLength;case kr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ta:case na:return Math.max(i,16)*Math.max(t,8)/4;case $s:case ea:return Math.max(i,8)*Math.max(t,8)/2;case ia:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yr:case Ma:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ul:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nm(i){switch(i){case En:case wl:return{byteLength:1,components:1};case rr:case Al:case cr:return{byteLength:2,components:1};case Ba:case za:return{byteLength:2,components:4};case Jn:case Oa:case un:return{byteLength:4,components:1};case Rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function im(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,u=new WeakMap;let d;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return p?new OffscreenCanvas(T,_):jr("canvas")}function S(T,_,Z){let st=1;const ft=mt(T);if((ft.width>Z||ft.height>Z)&&(st=Z/Math.max(ft.width,ft.height)),st<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const rt=Math.floor(st*ft.width),Ct=Math.floor(st*ft.height);d===void 0&&(d=g(rt,Ct));const Pt=_?g(rt,Ct):d;return Pt.width=rt,Pt.height=Ct,Pt.getContext("2d").drawImage(T,0,0,rt,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+rt+"x"+Ct+")."),Pt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,_,Z,st,ft=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let rt=_;if(_===i.RED&&(Z===i.FLOAT&&(rt=i.R32F),Z===i.HALF_FLOAT&&(rt=i.R16F),Z===i.UNSIGNED_BYTE&&(rt=i.R8)),_===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.R8UI),Z===i.UNSIGNED_SHORT&&(rt=i.R16UI),Z===i.UNSIGNED_INT&&(rt=i.R32UI),Z===i.BYTE&&(rt=i.R8I),Z===i.SHORT&&(rt=i.R16I),Z===i.INT&&(rt=i.R32I)),_===i.RG&&(Z===i.FLOAT&&(rt=i.RG32F),Z===i.HALF_FLOAT&&(rt=i.RG16F),Z===i.UNSIGNED_BYTE&&(rt=i.RG8)),_===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Z===i.UNSIGNED_INT&&(rt=i.RG32UI),Z===i.BYTE&&(rt=i.RG8I),Z===i.SHORT&&(rt=i.RG16I),Z===i.INT&&(rt=i.RG32I)),_===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Z===i.UNSIGNED_INT&&(rt=i.RGB32UI),Z===i.BYTE&&(rt=i.RGB8I),Z===i.SHORT&&(rt=i.RGB16I),Z===i.INT&&(rt=i.RGB32I)),_===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Z===i.BYTE&&(rt=i.RGBA8I),Z===i.SHORT&&(rt=i.RGBA16I),Z===i.INT&&(rt=i.RGBA32I)),_===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),_===i.RGBA){const Ct=ft?ns:he.getTransfer(st);Z===i.FLOAT&&(rt=i.RGBA32F),Z===i.HALF_FLOAT&&(rt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(rt=Ct===ve?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(T,_){let Z;return T?_===null||_===Jn||_===Ci?Z=i.DEPTH24_STENCIL8:_===un?Z=i.DEPTH32F_STENCIL8:_===rr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Jn||_===Ci?Z=i.DEPTH_COMPONENT24:_===un?Z=i.DEPTH_COMPONENT32F:_===rr&&(Z=i.DEPTH_COMPONENT16),Z}function k(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==We&&T.minFilter!==cn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function L(T){const _=T.target;_.removeEventListener("dispose",L),U(_),_.isVideoTexture&&u.delete(_)}function I(T){const _=T.target;_.removeEventListener("dispose",I),M(_)}function U(T){const _=n.get(T);if(_.__webglInit===void 0)return;const Z=T.source,st=h.get(Z);if(st){const ft=st[_.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&b(T),Object.keys(st).length===0&&h.delete(Z)}n.remove(T)}function b(T){const _=n.get(T);i.deleteTexture(_.__webglTexture);const Z=T.source,st=h.get(Z);delete st[_.__cacheKey],a.memory.textures--}function M(T){const _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(_.__webglFramebuffer[st]))for(let ft=0;ft<_.__webglFramebuffer[st].length;ft++)i.deleteFramebuffer(_.__webglFramebuffer[st][ft]);else i.deleteFramebuffer(_.__webglFramebuffer[st]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[st])}else{if(Array.isArray(_.__webglFramebuffer))for(let st=0;st<_.__webglFramebuffer.length;st++)i.deleteFramebuffer(_.__webglFramebuffer[st]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let st=0;st<_.__webglColorRenderbuffer.length;st++)_.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[st]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const Z=T.textures;for(let st=0,ft=Z.length;st<ft;st++){const rt=n.get(Z[st]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),a.memory.textures--),n.remove(Z[st])}n.remove(T)}let D=0;function $(){D=0}function V(){const T=D;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),D+=1,T}function tt(T){const _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function ot(T,_){const Z=n.get(T);if(T.isVideoTexture&&Tt(T),T.isRenderTargetTexture===!1&&T.version>0&&Z.__version!==T.version){const st=T.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(Z,T,_);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+_)}function Q(T,_){const Z=n.get(T);if(T.version>0&&Z.__version!==T.version){it(Z,T,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+_)}function j(T,_){const Z=n.get(T);if(T.version>0&&Z.__version!==T.version){it(Z,T,_);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+_)}function Y(T,_){const Z=n.get(T);if(T.version>0&&Z.__version!==T.version){vt(Z,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+_)}const wt={[ir]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Qs]:i.MIRRORED_REPEAT},Ut={[We]:i.NEAREST,[Gc]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[as]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},Lt={[qc]:i.NEVER,[Qc]:i.ALWAYS,[Yc]:i.LESS,[Fl]:i.LEQUAL,[Zc]:i.EQUAL,[jc]:i.GEQUAL,[Kc]:i.GREATER,[Jc]:i.NOTEQUAL};function Gt(T,_){if(_.type===un&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===cn||_.magFilter===as||_.magFilter===fr||_.magFilter===Kn||_.minFilter===cn||_.minFilter===as||_.minFilter===fr||_.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,wt[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,wt[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,wt[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ut[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ut[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Lt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===We||_.minFilter!==fr&&_.minFilter!==Kn||_.type===un&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ue(T,_){let Z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",L));const st=_.source;let ft=h.get(st);ft===void 0&&(ft={},h.set(st,ft));const rt=tt(_);if(rt!==T.__cacheKey){ft[rt]===void 0&&(ft[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ft[rt].usedTimes++;const Ct=ft[T.__cacheKey];Ct!==void 0&&(ft[T.__cacheKey].usedTimes--,Ct.usedTimes===0&&b(_)),T.__cacheKey=rt,T.__webglTexture=ft[rt].texture}return Z}function it(T,_,Z){let st=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(st=i.TEXTURE_3D);const ft=ue(T,_),rt=_.source;e.bindTexture(st,T.__webglTexture,i.TEXTURE0+Z);const Ct=n.get(rt);if(rt.version!==Ct.__version||ft===!0){e.activeTexture(i.TEXTURE0+Z);const Pt=he.getPrimaries(he.workingColorSpace),Bt=_.colorSpace===Dn?null:he.getPrimaries(_.colorSpace),ne=_.colorSpace===Dn||Pt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Mt=S(_.image,!1,r.maxTextureSize);Mt=Kt(_,Mt);const zt=s.convert(_.format,_.colorSpace),Jt=s.convert(_.type);let Qt=E(_.internalFormat,zt,Jt,_.colorSpace,_.isVideoTexture);Gt(st,_);let Vt;const se=_.mipmaps,ee=_.isVideoTexture!==!0,_e=Ct.__version===void 0||ft===!0,z=rt.dataReady,Dt=k(_,Mt);if(_.isDepthTexture)Qt=y(_.format===Pi,_.type),_e&&(ee?e.texStorage2D(i.TEXTURE_2D,1,Qt,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,Qt,Mt.width,Mt.height,0,zt,Jt,null));else if(_.isDataTexture)if(se.length>0){ee&&_e&&e.texStorage2D(i.TEXTURE_2D,Dt,Qt,se[0].width,se[0].height);for(let nt=0,ht=se.length;nt<ht;nt++)Vt=se[nt],ee?z&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Vt.width,Vt.height,zt,Jt,Vt.data):e.texImage2D(i.TEXTURE_2D,nt,Qt,Vt.width,Vt.height,0,zt,Jt,Vt.data);_.generateMipmaps=!1}else ee?(_e&&e.texStorage2D(i.TEXTURE_2D,Dt,Qt,Mt.width,Mt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt.width,Mt.height,zt,Jt,Mt.data)):e.texImage2D(i.TEXTURE_2D,0,Qt,Mt.width,Mt.height,0,zt,Jt,Mt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ee&&_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Qt,se[0].width,se[0].height,Mt.depth);for(let nt=0,ht=se.length;nt<ht;nt++)if(Vt=se[nt],_.format!==nn)if(zt!==null)if(ee){if(z)if(_.layerUpdates.size>0){const C=Qo(Vt.width,Vt.height,_.format,_.type);for(const x of _.layerUpdates){const w=Vt.data.subarray(x*C/Vt.data.BYTES_PER_ELEMENT,(x+1)*C/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,x,Vt.width,Vt.height,1,zt,w)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Vt.width,Vt.height,Mt.depth,zt,Vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Qt,Vt.width,Vt.height,Mt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Vt.width,Vt.height,Mt.depth,zt,Jt,Vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Qt,Vt.width,Vt.height,Mt.depth,0,zt,Jt,Vt.data)}else{ee&&_e&&e.texStorage2D(i.TEXTURE_2D,Dt,Qt,se[0].width,se[0].height);for(let nt=0,ht=se.length;nt<ht;nt++)Vt=se[nt],_.format!==nn?zt!==null?ee?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Vt.width,Vt.height,zt,Vt.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Qt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?z&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Vt.width,Vt.height,zt,Jt,Vt.data):e.texImage2D(i.TEXTURE_2D,nt,Qt,Vt.width,Vt.height,0,zt,Jt,Vt.data)}else if(_.isDataArrayTexture)if(ee){if(_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Qt,Mt.width,Mt.height,Mt.depth),z)if(_.layerUpdates.size>0){const nt=Qo(Mt.width,Mt.height,_.format,_.type);for(const ht of _.layerUpdates){const C=Mt.data.subarray(ht*nt/Mt.data.BYTES_PER_ELEMENT,(ht+1)*nt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,Mt.width,Mt.height,1,zt,Jt,C)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,zt,Jt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Qt,Mt.width,Mt.height,Mt.depth,0,zt,Jt,Mt.data);else if(_.isData3DTexture)ee?(_e&&e.texStorage3D(i.TEXTURE_3D,Dt,Qt,Mt.width,Mt.height,Mt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,zt,Jt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,Qt,Mt.width,Mt.height,Mt.depth,0,zt,Jt,Mt.data);else if(_.isFramebufferTexture){if(_e)if(ee)e.texStorage2D(i.TEXTURE_2D,Dt,Qt,Mt.width,Mt.height);else{let nt=Mt.width,ht=Mt.height;for(let C=0;C<Dt;C++)e.texImage2D(i.TEXTURE_2D,C,Qt,nt,ht,0,zt,Jt,null),nt>>=1,ht>>=1}}else if(se.length>0){if(ee&&_e){const nt=mt(se[0]);e.texStorage2D(i.TEXTURE_2D,Dt,Qt,nt.width,nt.height)}for(let nt=0,ht=se.length;nt<ht;nt++)Vt=se[nt],ee?z&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,zt,Jt,Vt):e.texImage2D(i.TEXTURE_2D,nt,Qt,zt,Jt,Vt);_.generateMipmaps=!1}else if(ee){if(_e){const nt=mt(Mt);e.texStorage2D(i.TEXTURE_2D,Dt,Qt,nt.width,nt.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,Jt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,Qt,zt,Jt,Mt);m(_)&&f(st),Ct.__version=rt.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function vt(T,_,Z){if(_.image.length!==6)return;const st=ue(T,_),ft=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Z);const rt=n.get(ft);if(ft.version!==rt.__version||st===!0){e.activeTexture(i.TEXTURE0+Z);const Ct=he.getPrimaries(he.workingColorSpace),Pt=_.colorSpace===Dn?null:he.getPrimaries(_.colorSpace),Bt=_.colorSpace===Dn||Ct===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const ne=_.isCompressedTexture||_.image[0].isCompressedTexture,Mt=_.image[0]&&_.image[0].isDataTexture,zt=[];for(let ht=0;ht<6;ht++)!ne&&!Mt?zt[ht]=S(_.image[ht],!0,r.maxCubemapSize):zt[ht]=Mt?_.image[ht].image:_.image[ht],zt[ht]=Kt(_,zt[ht]);const Jt=zt[0],Qt=s.convert(_.format,_.colorSpace),Vt=s.convert(_.type),se=E(_.internalFormat,Qt,Vt,_.colorSpace),ee=_.isVideoTexture!==!0,_e=rt.__version===void 0||st===!0,z=ft.dataReady;let Dt=k(_,Jt);Gt(i.TEXTURE_CUBE_MAP,_);let nt;if(ne){ee&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,se,Jt.width,Jt.height);for(let ht=0;ht<6;ht++){nt=zt[ht].mipmaps;for(let C=0;C<nt.length;C++){const x=nt[C];_.format!==nn?Qt!==null?ee?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,C,0,0,x.width,x.height,Qt,x.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,C,se,x.width,x.height,0,x.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,C,0,0,x.width,x.height,Qt,Vt,x.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,C,se,x.width,x.height,0,Qt,Vt,x.data)}}}else{if(nt=_.mipmaps,ee&&_e){nt.length>0&&Dt++;const ht=mt(zt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,se,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(Mt){ee?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,zt[ht].width,zt[ht].height,Qt,Vt,zt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,se,zt[ht].width,zt[ht].height,0,Qt,Vt,zt[ht].data);for(let C=0;C<nt.length;C++){const w=nt[C].image[ht].image;ee?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,C+1,0,0,w.width,w.height,Qt,Vt,w.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,C+1,se,w.width,w.height,0,Qt,Vt,w.data)}}else{ee?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Qt,Vt,zt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,se,Qt,Vt,zt[ht]);for(let C=0;C<nt.length;C++){const x=nt[C];ee?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,C+1,0,0,Qt,Vt,x.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,C+1,se,Qt,Vt,x.image[ht])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),rt.__version=ft.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Xt(T,_,Z,st,ft,rt){const Ct=s.convert(Z.format,Z.colorSpace),Pt=s.convert(Z.type),Bt=E(Z.internalFormat,Ct,Pt,Z.colorSpace),ne=n.get(_),Mt=n.get(Z);if(Mt.__renderTarget=_,!ne.__hasExternalTextures){const zt=Math.max(1,_.width>>rt),Jt=Math.max(1,_.height>>rt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,rt,Bt,zt,Jt,_.depth,0,Ct,Pt,null):e.texImage2D(ft,rt,Bt,zt,Jt,0,Ct,Pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Ft(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ft,Mt.__webglTexture,0,W(_)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ft,Mt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(T,_,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){const st=_.depthTexture,ft=st&&st.isDepthTexture?st.type:null,rt=y(_.stencilBuffer,ft),Ct=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=W(_);Ft(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,rt,_.width,_.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,rt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,rt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,T)}else{const st=_.textures;for(let ft=0;ft<st.length;ft++){const rt=st[ft],Ct=s.convert(rt.format,rt.colorSpace),Pt=s.convert(rt.type),Bt=E(rt.internalFormat,Ct,Pt,rt.colorSpace),ne=W(_);Z&&Ft(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Bt,_.width,_.height):Ft(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,Bt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(_.depthTexture);st.__renderTarget=_,(!st.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),ot(_.depthTexture,0);const ft=st.__webglTexture,rt=W(_);if(_.depthTexture.format===bi)Ft(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(_.depthTexture.format===Pi)Ft(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Nt(T){const _=n.get(T),Z=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){const st=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),st){const ft=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,st.removeEventListener("dispose",ft)};st.addEventListener("dispose",ft),_.__depthDisposeCallback=ft}_.__boundDepthTexture=st}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Yt(_.__webglFramebuffer,T)}else if(Z){_.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[st]),_.__webglDepthbuffer[st]===void 0)_.__webglDepthbuffer[st]=i.createRenderbuffer(),bt(_.__webglDepthbuffer[st],T,!1);else{const ft=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=_.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),bt(_.__webglDepthbuffer,T,!1);else{const st=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(T,_,Z){const st=n.get(T);_!==void 0&&Xt(st.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Nt(T)}function ce(T){const _=T.texture,Z=n.get(T),st=n.get(_);T.addEventListener("dispose",I);const ft=T.textures,rt=T.isWebGLCubeRenderTarget===!0,Ct=ft.length>1;if(Ct||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=_.version,a.memory.textures++),rt){Z.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(_.mipmaps&&_.mipmaps.length>0){Z.__webglFramebuffer[Pt]=[];for(let Bt=0;Bt<_.mipmaps.length;Bt++)Z.__webglFramebuffer[Pt][Bt]=i.createFramebuffer()}else Z.__webglFramebuffer[Pt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Pt=0;Pt<_.mipmaps.length;Pt++)Z.__webglFramebuffer[Pt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let Pt=0,Bt=ft.length;Pt<Bt;Pt++){const ne=n.get(ft[Pt]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Ft(T)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Pt=0;Pt<ft.length;Pt++){const Bt=ft[Pt];Z.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Pt]);const ne=s.convert(Bt.format,Bt.colorSpace),Mt=s.convert(Bt.type),zt=E(Bt.internalFormat,ne,Mt,Bt.colorSpace,T.isXRRenderTarget===!0),Jt=W(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,zt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(Z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,_);for(let Pt=0;Pt<6;Pt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Bt=0;Bt<_.mipmaps.length;Bt++)Xt(Z.__webglFramebuffer[Pt][Bt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Bt);else Xt(Z.__webglFramebuffer[Pt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);m(_)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let Pt=0,Bt=ft.length;Pt<Bt;Pt++){const ne=ft[Pt],Mt=n.get(ne);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture),Gt(i.TEXTURE_2D,ne),Xt(Z.__webglFramebuffer,T,ne,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,0),m(ne)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let Pt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Pt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,st.__webglTexture),Gt(Pt,_),_.mipmaps&&_.mipmaps.length>0)for(let Bt=0;Bt<_.mipmaps.length;Bt++)Xt(Z.__webglFramebuffer[Bt],T,_,i.COLOR_ATTACHMENT0,Pt,Bt);else Xt(Z.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,Pt,0);m(_)&&f(Pt),e.unbindTexture()}T.depthBuffer&&Nt(T)}function ct(T){const _=T.textures;for(let Z=0,st=_.length;Z<st;Z++){const ft=_[Z];if(m(ft)){const rt=A(T),Ct=n.get(ft).__webglTexture;e.bindTexture(rt,Ct),f(rt),e.unbindTexture()}}}const yt=[],R=[];function kt(T){if(T.samples>0){if(Ft(T)===!1){const _=T.textures,Z=T.width,st=T.height;let ft=i.COLOR_BUFFER_BIT;const rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(T),Pt=_.length>1;if(Pt)for(let Bt=0;Bt<_.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Bt=0;Bt<_.length;Bt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),Pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Bt]);const ne=n.get(_[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,Z,st,0,0,Z,st,ft,i.NEAREST),l===!0&&(yt.length=0,R.length=0,yt.push(i.COLOR_ATTACHMENT0+Bt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(yt.push(rt),R.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let Bt=0;Bt<_.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Bt]);const ne=n.get(_[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function W(T){return Math.min(r.maxSamples,T.samples)}function Ft(T){const _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Tt(T){const _=a.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}function Kt(T,_){const Z=T.colorSpace,st=T.format,ft=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||Z!==Di&&Z!==Dn&&(he.getTransfer(Z)===ve?(st!==nn||ft!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),_}function mt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=$,this.setTexture2D=ot,this.setTexture2DArray=Q,this.setTexture3D=j,this.setTextureCube=Y,this.rebindTextures=Ot,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=Ft}function rm(i,t){function e(n,r=Dn){let s;const a=he.getTransfer(r);if(n===En)return i.UNSIGNED_BYTE;if(n===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return i.BYTE;if(n===Al)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===Oa)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===cr)return i.HALF_FLOAT;if(n===Cl)return i.ALPHA;if(n===Pl)return i.RGB;if(n===nn)return i.RGBA;if(n===Ll)return i.LUMINANCE;if(n===Dl)return i.LUMINANCE_ALPHA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Ha)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Il)return i.RG;if(n===Ga)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===kr||n===Wr||n===Xr||n===qr)if(a===ve)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===kr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===kr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$s||n===ta||n===ea||n===na)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$s)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ta)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ea)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===na)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ia||n===ra||n===sa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ia||n===ra)return a===ve?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===sa)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===aa||n===oa||n===la||n===ca||n===ua||n===ha||n===da||n===fa||n===pa||n===ma||n===ga||n===xa||n===_a||n===va)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===aa)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oa)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===la)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ca)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ua)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===da)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fa)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pa)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ma)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ga)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===va)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yr||n===Ma||n===ya)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Yr)return a===ve?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ma)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ya)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===Sa||n===Ea||n===ba)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Yr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Sa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ci?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class sm extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class $i extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const am={type:"move"};class Ns{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const S of t.hand.values()){const m=e.getJointPose(S,n),f=this._getHandJoint(c,S);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(am)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new $i;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const om=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lm=`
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

}`;class cm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Ue,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new On({vertexShader:om,fragmentShader:lm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new dr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class um extends Ii{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null;const S=new cm,m=e.getContextAttributes();let f=null,A=null;const E=[],y=[],k=new Et;let L=null;const I=new en;I.viewport=new Ee;const U=new en;U.viewport=new Ee;const b=[I,U],M=new sm;let D=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let vt=E[it];return vt===void 0&&(vt=new Ns,E[it]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(it){let vt=E[it];return vt===void 0&&(vt=new Ns,E[it]=vt),vt.getGripSpace()},this.getHand=function(it){let vt=E[it];return vt===void 0&&(vt=new Ns,E[it]=vt),vt.getHandSpace()};function V(it){const vt=y.indexOf(it.inputSource);if(vt===-1)return;const Xt=E[vt];Xt!==void 0&&(Xt.update(it.inputSource,it.frame,c||a),Xt.dispatchEvent({type:it.type,data:it.inputSource}))}function tt(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",tt),r.removeEventListener("inputsourceschange",ot);for(let it=0;it<E.length;it++){const vt=y[it];vt!==null&&(y[it]=null,E[it].disconnect(vt))}D=null,$=null,S.reset(),t.setRenderTarget(f),p=null,h=null,d=null,r=null,A=null,ue.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){s=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(it){if(r=it,r!==null){if(f=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",tt),r.addEventListener("inputsourceschange",ot),m.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(k),r.renderState.layers===void 0){const vt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,vt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new jn(p.framebufferWidth,p.framebufferHeight,{format:nn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let vt=null,Xt=null,bt=null;m.depth&&(bt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=m.stencil?Pi:bi,Xt=m.stencil?Ci:Jn);const Yt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};d=new XRWebGLBinding(r,e),h=d.createProjectionLayer(Yt),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),A=new jn(h.textureWidth,h.textureHeight,{format:nn,type:En,depthTexture:new Kl(h.textureWidth,h.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ot(it){for(let vt=0;vt<it.removed.length;vt++){const Xt=it.removed[vt],bt=y.indexOf(Xt);bt>=0&&(y[bt]=null,E[bt].disconnect(Xt))}for(let vt=0;vt<it.added.length;vt++){const Xt=it.added[vt];let bt=y.indexOf(Xt);if(bt===-1){for(let Nt=0;Nt<E.length;Nt++)if(Nt>=y.length){y.push(Xt),bt=Nt;break}else if(y[Nt]===null){y[Nt]=Xt,bt=Nt;break}if(bt===-1)break}const Yt=E[bt];Yt&&Yt.connect(Xt)}}const Q=new B,j=new B;function Y(it,vt,Xt){Q.setFromMatrixPosition(vt.matrixWorld),j.setFromMatrixPosition(Xt.matrixWorld);const bt=Q.distanceTo(j),Yt=vt.projectionMatrix.elements,Nt=Xt.projectionMatrix.elements,Ot=Yt[14]/(Yt[10]-1),ce=Yt[14]/(Yt[10]+1),ct=(Yt[9]+1)/Yt[5],yt=(Yt[9]-1)/Yt[5],R=(Yt[8]-1)/Yt[0],kt=(Nt[8]+1)/Nt[0],W=Ot*R,Ft=Ot*kt,Tt=bt/(-R+kt),Kt=Tt*-R;if(vt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Kt),it.translateZ(Tt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Yt[10]===-1)it.projectionMatrix.copy(vt.projectionMatrix),it.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{const mt=Ot+Tt,T=ce+Tt,_=W-Kt,Z=Ft+(bt-Kt),st=ct*ce/T*mt,ft=yt*ce/T*mt;it.projectionMatrix.makePerspective(_,Z,st,ft,mt,T),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function wt(it,vt){vt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(vt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(r===null)return;let vt=it.near,Xt=it.far;S.texture!==null&&(S.depthNear>0&&(vt=S.depthNear),S.depthFar>0&&(Xt=S.depthFar)),M.near=U.near=I.near=vt,M.far=U.far=I.far=Xt,(D!==M.near||$!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,$=M.far),I.layers.mask=it.layers.mask|2,U.layers.mask=it.layers.mask|4,M.layers.mask=I.layers.mask|U.layers.mask;const bt=it.parent,Yt=M.cameras;wt(M,bt);for(let Nt=0;Nt<Yt.length;Nt++)wt(Yt[Nt],bt);Yt.length===2?Y(M,I,U):M.projectionMatrix.copy(I.projectionMatrix),Ut(it,M,bt)};function Ut(it,vt,Xt){Xt===null?it.matrix.copy(vt.matrixWorld):(it.matrix.copy(Xt.matrixWorld),it.matrix.invert(),it.matrix.multiply(vt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(vt.projectionMatrix),it.projectionMatrixInverse.copy(vt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=wa*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(it){l=it,h!==null&&(h.fixedFoveation=it),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=it)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(M)};let Lt=null;function Gt(it,vt){if(u=vt.getViewerPose(c||a),g=vt,u!==null){const Xt=u.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let bt=!1;Xt.length!==M.cameras.length&&(M.cameras.length=0,bt=!0);for(let Nt=0;Nt<Xt.length;Nt++){const Ot=Xt[Nt];let ce=null;if(p!==null)ce=p.getViewport(Ot);else{const yt=d.getViewSubImage(h,Ot);ce=yt.viewport,Nt===0&&(t.setRenderTargetTextures(A,yt.colorTexture,h.ignoreDepthValues?void 0:yt.depthStencilTexture),t.setRenderTarget(A))}let ct=b[Nt];ct===void 0&&(ct=new en,ct.layers.enable(Nt),ct.viewport=new Ee,b[Nt]=ct),ct.matrix.fromArray(Ot.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Ot.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ce.x,ce.y,ce.width,ce.height),Nt===0&&(M.matrix.copy(ct.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),bt===!0&&M.cameras.push(ct)}const Yt=r.enabledFeatures;if(Yt&&Yt.includes("depth-sensing")){const Nt=d.getDepthInformation(Xt[0]);Nt&&Nt.isValid&&Nt.texture&&S.init(t,Nt,r.renderState)}}for(let Xt=0;Xt<E.length;Xt++){const bt=y[Xt],Yt=E[Xt];bt!==null&&Yt!==void 0&&Yt.update(bt,vt,c||a)}Lt&&Lt(it,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}const ue=new Yl;ue.setAnimationLoop(Gt),this.setAnimationLoop=function(it){Lt=it},this.dispose=function(){}}}const kn=new rn,hm=new de;function dm(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Xl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,A,E,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),S(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,A,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===He&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===He&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const A=t.get(f),E=A.envMap,y=A.envMapRotation;E&&(m.envMap.value=E,kn.copy(y),kn.x*=-1,kn.y*=-1,kn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),m.envMapRotation.value.setFromMatrix4(hm.makeRotationFromEuler(kn)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,A,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=E*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===He&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function S(m,f){const A=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function fm(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,E){const y=E.program;n.uniformBlockBinding(A,y)}function c(A,E){let y=r[A.id];y===void 0&&(g(A),y=u(A),r[A.id]=y,A.addEventListener("dispose",m));const k=E.program;n.updateUBOMapping(A,k);const L=t.render.frame;s[A.id]!==L&&(h(A),s[A.id]=L)}function u(A){const E=d();A.__bindingPointIndex=E;const y=i.createBuffer(),k=A.__size,L=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,k,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function d(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){const E=r[A.id],y=A.uniforms,k=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let L=0,I=y.length;L<I;L++){const U=Array.isArray(y[L])?y[L]:[y[L]];for(let b=0,M=U.length;b<M;b++){const D=U[b];if(p(D,L,b,k)===!0){const $=D.__offset,V=Array.isArray(D.value)?D.value:[D.value];let tt=0;for(let ot=0;ot<V.length;ot++){const Q=V[ot],j=S(Q);typeof Q=="number"||typeof Q=="boolean"?(D.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,$+tt,D.__data)):Q.isMatrix3?(D.__data[0]=Q.elements[0],D.__data[1]=Q.elements[1],D.__data[2]=Q.elements[2],D.__data[3]=0,D.__data[4]=Q.elements[3],D.__data[5]=Q.elements[4],D.__data[6]=Q.elements[5],D.__data[7]=0,D.__data[8]=Q.elements[6],D.__data[9]=Q.elements[7],D.__data[10]=Q.elements[8],D.__data[11]=0):(Q.toArray(D.__data,tt),tt+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,E,y,k){const L=A.value,I=E+"_"+y;if(k[I]===void 0)return typeof L=="number"||typeof L=="boolean"?k[I]=L:k[I]=L.clone(),!0;{const U=k[I];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return k[I]=L,!0}else if(U.equals(L)===!1)return U.copy(L),!0}return!1}function g(A){const E=A.uniforms;let y=0;const k=16;for(let I=0,U=E.length;I<U;I++){const b=Array.isArray(E[I])?E[I]:[E[I]];for(let M=0,D=b.length;M<D;M++){const $=b[M],V=Array.isArray($.value)?$.value:[$.value];for(let tt=0,ot=V.length;tt<ot;tt++){const Q=V[tt],j=S(Q),Y=y%k,wt=Y%j.boundary,Ut=Y+wt;y+=wt,Ut!==0&&k-Ut<j.storage&&(y+=k-Ut),$.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=y,y+=j.storage}}}const L=y%k;return L>0&&(y+=k-L),A.__size=y,A.__cache={},this}function S(A){const E={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(E.boundary=4,E.storage=4):A.isVector2?(E.boundary=8,E.storage=8):A.isVector3||A.isColor?(E.boundary=16,E.storage=12):A.isVector4?(E.boundary=16,E.storage=16):A.isMatrix3?(E.boundary=48,E.storage=48):A.isMatrix4?(E.boundary=64,E.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),E}function m(A){const E=A.target;E.removeEventListener("dispose",m);const y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function f(){for(const A in r)i.deleteBuffer(r[A]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}class pm{constructor(t={}){const{canvas:e=tu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),S=new Int32Array(4);let m=null,f=null;const A=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=Un,this.toneMappingExposure=1;const y=this;let k=!1,L=0,I=0,U=null,b=-1,M=null;const D=new Ee,$=new Ee;let V=null;const tt=new le(0);let ot=0,Q=e.width,j=e.height,Y=1,wt=null,Ut=null;const Lt=new Ee(0,0,Q,j),Gt=new Ee(0,0,Q,j);let ue=!1;const it=new Xa;let vt=!1,Xt=!1;const bt=new de,Yt=new de,Nt=new B,Ot=new Ee,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function yt(){return U===null?Y:1}let R=n;function kt(v,N){return e.getContext(v,N)}try{const v={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Na}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",C,!1),e.addEventListener("webglcontextcreationerror",x,!1),R===null){const N="webgl2";if(R=kt(N,v),R===null)throw kt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let W,Ft,Tt,Kt,mt,T,_,Z,st,ft,rt,Ct,Pt,Bt,ne,Mt,zt,Jt,Qt,Vt,se,ee,_e,z;function Dt(){W=new vf(R),W.init(),ee=new rm(R,W),Ft=new ff(R,W,t,ee),Tt=new em(R,W),Ft.reverseDepthBuffer&&h&&Tt.buffers.depth.setReversed(!0),Kt=new Sf(R),mt=new Hp,T=new im(R,W,Tt,mt,Ft,ee,Kt),_=new mf(y),Z=new _f(y),st=new Ru(R),_e=new hf(R,st),ft=new Mf(R,st,Kt,_e),rt=new bf(R,ft,st,Kt),Qt=new Ef(R,Ft,T),Mt=new pf(mt),Ct=new zp(y,_,Z,W,Ft,_e,Mt),Pt=new dm(y,mt),Bt=new Gp,ne=new Zp(W),Jt=new uf(y,_,Z,Tt,rt,p,l),zt=new $p(y,rt,Ft),z=new fm(R,Kt,Ft,Tt),Vt=new df(R,W,Kt),se=new yf(R,W,Kt),Kt.programs=Ct.programs,y.capabilities=Ft,y.extensions=W,y.properties=mt,y.renderLists=Bt,y.shadowMap=zt,y.state=Tt,y.info=Kt}Dt();const nt=new um(y,R);this.xr=nt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const v=W.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=W.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(v){v!==void 0&&(Y=v,this.setSize(Q,j,!1))},this.getSize=function(v){return v.set(Q,j)},this.setSize=function(v,N,G=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=v,j=N,e.width=Math.floor(v*Y),e.height=Math.floor(N*Y),G===!0&&(e.style.width=v+"px",e.style.height=N+"px"),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(Q*Y,j*Y).floor()},this.setDrawingBufferSize=function(v,N,G){Q=v,j=N,Y=G,e.width=Math.floor(v*G),e.height=Math.floor(N*G),this.setViewport(0,0,v,N)},this.getCurrentViewport=function(v){return v.copy(D)},this.getViewport=function(v){return v.copy(Lt)},this.setViewport=function(v,N,G,q){v.isVector4?Lt.set(v.x,v.y,v.z,v.w):Lt.set(v,N,G,q),Tt.viewport(D.copy(Lt).multiplyScalar(Y).round())},this.getScissor=function(v){return v.copy(Gt)},this.setScissor=function(v,N,G,q){v.isVector4?Gt.set(v.x,v.y,v.z,v.w):Gt.set(v,N,G,q),Tt.scissor($.copy(Gt).multiplyScalar(Y).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(v){Tt.setScissorTest(ue=v)},this.setOpaqueSort=function(v){wt=v},this.setTransparentSort=function(v){Ut=v},this.getClearColor=function(v){return v.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(v=!0,N=!0,G=!0){let q=0;if(v){let O=!1;if(U!==null){const dt=U.texture.format;O=dt===ka||dt===Ga||dt===Va}if(O){const dt=U.texture.type,At=dt===En||dt===Jn||dt===rr||dt===Ci||dt===Ba||dt===za,Wt=Jt.getClearColor(),qt=Jt.getClearAlpha(),$t=Wt.r,te=Wt.g,Ht=Wt.b;At?(g[0]=$t,g[1]=te,g[2]=Ht,g[3]=qt,R.clearBufferuiv(R.COLOR,0,g)):(S[0]=$t,S[1]=te,S[2]=Ht,S[3]=qt,R.clearBufferiv(R.COLOR,0,S))}else q|=R.COLOR_BUFFER_BIT}N&&(q|=R.DEPTH_BUFFER_BIT),G&&(q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",C,!1),e.removeEventListener("webglcontextcreationerror",x,!1),Bt.dispose(),ne.dispose(),mt.dispose(),_.dispose(),Z.dispose(),rt.dispose(),_e.dispose(),z.dispose(),Ct.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",J),nt.removeEventListener("sessionend",_t),xt.stop()};function ht(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function C(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const v=Kt.autoReset,N=zt.enabled,G=zt.autoUpdate,q=zt.needsUpdate,O=zt.type;Dt(),Kt.autoReset=v,zt.enabled=N,zt.autoUpdate=G,zt.needsUpdate=q,zt.type=O}function x(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function w(v){const N=v.target;N.removeEventListener("dispose",w),P(N)}function P(v){F(v),mt.remove(v)}function F(v){const N=mt.get(v).programs;N!==void 0&&(N.forEach(function(G){Ct.releaseProgram(G)}),v.isShaderMaterial&&Ct.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,G,q,O,dt){N===null&&(N=ce);const At=O.isMesh&&O.matrixWorld.determinant()<0,Wt=jt(v,N,G,q,O);Tt.setMaterial(q,At);let qt=G.index,$t=1;if(q.wireframe===!0){if(qt=ft.getWireframeAttribute(G),qt===void 0)return;$t=2}const te=G.drawRange,Ht=G.attributes.position;let ae=te.start*$t,pe=(te.start+te.count)*$t;dt!==null&&(ae=Math.max(ae,dt.start*$t),pe=Math.min(pe,(dt.start+dt.count)*$t)),qt!==null?(ae=Math.max(ae,0),pe=Math.min(pe,qt.count)):Ht!=null&&(ae=Math.max(ae,0),pe=Math.min(pe,Ht.count));const me=pe-ae;if(me<0||me===1/0)return;_e.setup(O,q,Wt,G,qt);let Be,ge=Vt;if(qt!==null&&(Be=st.get(qt),ge=se,ge.setIndex(Be)),O.isMesh)q.wireframe===!0?(Tt.setLineWidth(q.wireframeLinewidth*yt()),ge.setMode(R.LINES)):ge.setMode(R.TRIANGLES);else if(O.isLine){let Zt=q.linewidth;Zt===void 0&&(Zt=1),Tt.setLineWidth(Zt*yt()),O.isLineSegments?ge.setMode(R.LINES):O.isLineLoop?ge.setMode(R.LINE_LOOP):ge.setMode(R.LINE_STRIP)}else O.isPoints?ge.setMode(R.POINTS):O.isSprite&&ge.setMode(R.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ge.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))ge.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Zt=O._multiDrawStarts,dn=O._multiDrawCounts,xe=O._multiDrawCount,Je=qt?st.get(qt).bytesPerElement:1,ti=mt.get(q).currentProgram.getUniforms();for(let Ve=0;Ve<xe;Ve++)ti.setValue(R,"_gl_DrawID",Ve),ge.render(Zt[Ve]/Je,dn[Ve])}else if(O.isInstancedMesh)ge.renderInstances(ae,me,O.count);else if(G.isInstancedBufferGeometry){const Zt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,dn=Math.min(G.instanceCount,Zt);ge.renderInstances(ae,me,dn)}else ge.render(ae,me)};function H(v,N,G){v.transparent===!0&&v.side===vn&&v.forceSinglePass===!1?(v.side=He,v.needsUpdate=!0,ut(v,N,G),v.side=Fn,v.needsUpdate=!0,ut(v,N,G),v.side=vn):ut(v,N,G)}this.compile=function(v,N,G=null){G===null&&(G=v),f=ne.get(G),f.init(N),E.push(f),G.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),v!==G&&v.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const q=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const dt=O.material;if(dt)if(Array.isArray(dt))for(let At=0;At<dt.length;At++){const Wt=dt[At];H(Wt,G,O),q.add(Wt)}else H(dt,G,O),q.add(dt)}),E.pop(),f=null,q},this.compileAsync=function(v,N,G=null){const q=this.compile(v,N,G);return new Promise(O=>{function dt(){if(q.forEach(function(At){mt.get(At).currentProgram.isReady()&&q.delete(At)}),q.size===0){O(v);return}setTimeout(dt,10)}W.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let X=null;function et(v){X&&X(v)}function J(){xt.stop()}function _t(){xt.start()}const xt=new Yl;xt.setAnimationLoop(et),typeof self<"u"&&xt.setContext(self),this.setAnimationLoop=function(v){X=v,nt.setAnimationLoop(v),v===null?xt.stop():xt.start()},nt.addEventListener("sessionstart",J),nt.addEventListener("sessionend",_t),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,N,U),f=ne.get(v,E.length),f.init(N),E.push(f),Yt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),it.setFromProjectionMatrix(Yt),Xt=this.localClippingEnabled,vt=Mt.init(this.clippingPlanes,Xt),m=Bt.get(v,A.length),m.init(),A.push(m),nt.enabled===!0&&nt.isPresenting===!0){const dt=y.xr.getDepthSensingMesh();dt!==null&&gt(dt,N,-1/0,y.sortObjects)}gt(v,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(wt,Ut),ct=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ct&&Jt.addToRenderList(m,v),this.info.render.frame++,vt===!0&&Mt.beginShadows();const G=f.state.shadowsArray;zt.render(G,v,N),vt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,O=m.transmissive;if(f.setupLights(),N.isArrayCamera){const dt=N.cameras;if(O.length>0)for(let At=0,Wt=dt.length;At<Wt;At++){const qt=dt[At];St(q,O,v,qt)}ct&&Jt.render(v);for(let At=0,Wt=dt.length;At<Wt;At++){const qt=dt[At];lt(m,v,qt,qt.viewport)}}else O.length>0&&St(q,O,v,N),ct&&Jt.render(v),lt(m,v,N);U!==null&&(T.updateMultisampleRenderTarget(U),T.updateRenderTargetMipmap(U)),v.isScene===!0&&v.onAfterRender(y,v,N),_e.resetDefaultState(),b=-1,M=null,E.pop(),E.length>0?(f=E[E.length-1],vt===!0&&Mt.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function gt(v,N,G,q){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||it.intersectsSprite(v)){q&&Ot.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Yt);const At=rt.update(v),Wt=v.material;Wt.visible&&m.push(v,At,Wt,G,Ot.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||it.intersectsObject(v))){const At=rt.update(v),Wt=v.material;if(q&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ot.copy(v.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ot.copy(At.boundingSphere.center)),Ot.applyMatrix4(v.matrixWorld).applyMatrix4(Yt)),Array.isArray(Wt)){const qt=At.groups;for(let $t=0,te=qt.length;$t<te;$t++){const Ht=qt[$t],ae=Wt[Ht.materialIndex];ae&&ae.visible&&m.push(v,At,ae,G,Ot.z,Ht)}}else Wt.visible&&m.push(v,At,Wt,G,Ot.z,null)}}const dt=v.children;for(let At=0,Wt=dt.length;At<Wt;At++)gt(dt[At],N,G,q)}function lt(v,N,G,q){const O=v.opaque,dt=v.transmissive,At=v.transparent;f.setupLightsView(G),vt===!0&&Mt.setGlobalState(y.clippingPlanes,G),q&&Tt.viewport(D.copy(q)),O.length>0&&K(O,N,G),dt.length>0&&K(dt,N,G),At.length>0&&K(At,N,G),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function St(v,N,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new jn(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?cr:En,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const dt=f.state.transmissionRenderTarget[q.id],At=q.viewport||D;dt.setSize(At.z,At.w);const Wt=y.getRenderTarget();y.setRenderTarget(dt),y.getClearColor(tt),ot=y.getClearAlpha(),ot<1&&y.setClearColor(16777215,.5),y.clear(),ct&&Jt.render(G);const qt=y.toneMapping;y.toneMapping=Un;const $t=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),vt===!0&&Mt.setGlobalState(y.clippingPlanes,q),K(v,G,q),T.updateMultisampleRenderTarget(dt),T.updateRenderTargetMipmap(dt),W.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ht=0,ae=N.length;Ht<ae;Ht++){const pe=N[Ht],me=pe.object,Be=pe.geometry,ge=pe.material,Zt=pe.group;if(ge.side===vn&&me.layers.test(q.layers)){const dn=ge.side;ge.side=He,ge.needsUpdate=!0,at(me,G,q,Be,ge,Zt),ge.side=dn,ge.needsUpdate=!0,te=!0}}te===!0&&(T.updateMultisampleRenderTarget(dt),T.updateRenderTargetMipmap(dt))}y.setRenderTarget(Wt),y.setClearColor(tt,ot),$t!==void 0&&(q.viewport=$t),y.toneMapping=qt}function K(v,N,G){const q=N.isScene===!0?N.overrideMaterial:null;for(let O=0,dt=v.length;O<dt;O++){const At=v[O],Wt=At.object,qt=At.geometry,$t=q===null?At.material:q,te=At.group;Wt.layers.test(G.layers)&&at(Wt,N,G,qt,$t,te)}}function at(v,N,G,q,O,dt){v.onBeforeRender(y,N,G,q,O,dt),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(y,N,G,q,v,dt),O.transparent===!0&&O.side===vn&&O.forceSinglePass===!1?(O.side=He,O.needsUpdate=!0,y.renderBufferDirect(G,N,q,O,v,dt),O.side=Fn,O.needsUpdate=!0,y.renderBufferDirect(G,N,q,O,v,dt),O.side=vn):y.renderBufferDirect(G,N,q,O,v,dt),v.onAfterRender(y,N,G,q,O,dt)}function ut(v,N,G){N.isScene!==!0&&(N=ce);const q=mt.get(v),O=f.state.lights,dt=f.state.shadowsArray,At=O.state.version,Wt=Ct.getParameters(v,O.state,dt,N,G),qt=Ct.getProgramCacheKey(Wt);let $t=q.programs;q.environment=v.isMeshStandardMaterial?N.environment:null,q.fog=N.fog,q.envMap=(v.isMeshStandardMaterial?Z:_).get(v.envMap||q.environment),q.envMapRotation=q.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,$t===void 0&&(v.addEventListener("dispose",w),$t=new Map,q.programs=$t);let te=$t.get(qt);if(te!==void 0){if(q.currentProgram===te&&q.lightsStateVersion===At)return pt(v,Wt),te}else Wt.uniforms=Ct.getUniforms(v),v.onBeforeCompile(Wt,y),te=Ct.acquireProgram(Wt,qt),$t.set(qt,te),q.uniforms=Wt.uniforms;const Ht=q.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ht.clippingPlanes=Mt.uniform),pt(v,Wt),q.needsLights=fe(v),q.lightsStateVersion=At,q.needsLights&&(Ht.ambientLightColor.value=O.state.ambient,Ht.lightProbe.value=O.state.probe,Ht.directionalLights.value=O.state.directional,Ht.directionalLightShadows.value=O.state.directionalShadow,Ht.spotLights.value=O.state.spot,Ht.spotLightShadows.value=O.state.spotShadow,Ht.rectAreaLights.value=O.state.rectArea,Ht.ltc_1.value=O.state.rectAreaLTC1,Ht.ltc_2.value=O.state.rectAreaLTC2,Ht.pointLights.value=O.state.point,Ht.pointLightShadows.value=O.state.pointShadow,Ht.hemisphereLights.value=O.state.hemi,Ht.directionalShadowMap.value=O.state.directionalShadowMap,Ht.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ht.spotShadowMap.value=O.state.spotShadowMap,Ht.spotLightMatrix.value=O.state.spotLightMatrix,Ht.spotLightMap.value=O.state.spotLightMap,Ht.pointShadowMap.value=O.state.pointShadowMap,Ht.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=te,q.uniformsList=null,te}function Rt(v){if(v.uniformsList===null){const N=v.currentProgram.getUniforms();v.uniformsList=Zr.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function pt(v,N){const G=mt.get(v);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function jt(v,N,G,q,O){N.isScene!==!0&&(N=ce),T.resetTextureUnits();const dt=N.fog,At=q.isMeshStandardMaterial?N.environment:null,Wt=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Di,qt=(q.isMeshStandardMaterial?Z:_).get(q.envMap||At),$t=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,te=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ht=!!G.morphAttributes.position,ae=!!G.morphAttributes.normal,pe=!!G.morphAttributes.color;let me=Un;q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(me=y.toneMapping);const Be=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ge=Be!==void 0?Be.length:0,Zt=mt.get(q),dn=f.state.lights;if(vt===!0&&(Xt===!0||v!==M)){const qe=v===M&&q.id===b;Mt.setState(q,v,qe)}let xe=!1;q.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==dn.state.version||Zt.outputColorSpace!==Wt||O.isBatchedMesh&&Zt.batching===!1||!O.isBatchedMesh&&Zt.batching===!0||O.isBatchedMesh&&Zt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Zt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Zt.instancing===!1||!O.isInstancedMesh&&Zt.instancing===!0||O.isSkinnedMesh&&Zt.skinning===!1||!O.isSkinnedMesh&&Zt.skinning===!0||O.isInstancedMesh&&Zt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Zt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Zt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Zt.instancingMorph===!1&&O.morphTexture!==null||Zt.envMap!==qt||q.fog===!0&&Zt.fog!==dt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Mt.numPlanes||Zt.numIntersection!==Mt.numIntersection)||Zt.vertexAlphas!==$t||Zt.vertexTangents!==te||Zt.morphTargets!==Ht||Zt.morphNormals!==ae||Zt.morphColors!==pe||Zt.toneMapping!==me||Zt.morphTargetsCount!==ge)&&(xe=!0):(xe=!0,Zt.__version=q.version);let Je=Zt.currentProgram;xe===!0&&(Je=ut(q,N,O));let ti=!1,Ve=!1,Oi=!1;const ye=Je.getUniforms(),sn=Zt.uniforms;if(Tt.useProgram(Je.program)&&(ti=!0,Ve=!0,Oi=!0),q.id!==b&&(b=q.id,Ve=!0),ti||M!==v){Tt.buffers.depth.getReversed()?(bt.copy(v.projectionMatrix),nu(bt),iu(bt),ye.setValue(R,"projectionMatrix",bt)):ye.setValue(R,"projectionMatrix",v.projectionMatrix),ye.setValue(R,"viewMatrix",v.matrixWorldInverse);const bn=ye.map.cameraPosition;bn!==void 0&&bn.setValue(R,Nt.setFromMatrixPosition(v.matrixWorld)),Ft.logarithmicDepthBuffer&&ye.setValue(R,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ye.setValue(R,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,Ve=!0,Oi=!0)}if(O.isSkinnedMesh){ye.setOptional(R,O,"bindMatrix"),ye.setOptional(R,O,"bindMatrixInverse");const qe=O.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),ye.setValue(R,"boneTexture",qe.boneTexture,T))}O.isBatchedMesh&&(ye.setOptional(R,O,"batchingTexture"),ye.setValue(R,"batchingTexture",O._matricesTexture,T),ye.setOptional(R,O,"batchingIdTexture"),ye.setValue(R,"batchingIdTexture",O._indirectTexture,T),ye.setOptional(R,O,"batchingColorTexture"),O._colorsTexture!==null&&ye.setValue(R,"batchingColorTexture",O._colorsTexture,T));const Bi=G.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&Qt.update(O,G,Je),(Ve||Zt.receiveShadow!==O.receiveShadow)&&(Zt.receiveShadow=O.receiveShadow,ye.setValue(R,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(sn.envMap.value=qt,sn.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&N.environment!==null&&(sn.envMapIntensity.value=N.environmentIntensity),Ve&&(ye.setValue(R,"toneMappingExposure",y.toneMappingExposure),Zt.needsLights&&oe(sn,Oi),dt&&q.fog===!0&&Pt.refreshFogUniforms(sn,dt),Pt.refreshMaterialUniforms(sn,q,Y,j,f.state.transmissionRenderTarget[v.id]),Zr.upload(R,Rt(Zt),sn,T)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Zr.upload(R,Rt(Zt),sn,T),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ye.setValue(R,"center",O.center),ye.setValue(R,"modelViewMatrix",O.modelViewMatrix),ye.setValue(R,"normalMatrix",O.normalMatrix),ye.setValue(R,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const qe=q.uniformsGroups;for(let bn=0,Tn=qe.length;bn<Tn;bn++){const eo=qe[bn];z.update(eo,Je),z.bind(eo,Je)}}return Je}function oe(v,N){v.ambientLightColor.needsUpdate=N,v.lightProbe.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function fe(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(v,N,G){mt.get(v.texture).__webglTexture=N,mt.get(v.depthTexture).__webglTexture=G;const q=mt.get(v);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=G===void 0,q.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,N){const G=mt.get(v);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(v,N=0,G=0){U=v,L=N,I=G;let q=!0,O=null,dt=!1,At=!1;if(v){const qt=mt.get(v);if(qt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(R.FRAMEBUFFER,null),q=!1;else if(qt.__webglFramebuffer===void 0)T.setupRenderTarget(v);else if(qt.__hasExternalTextures)T.rebindTextures(v,mt.get(v.texture).__webglTexture,mt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Ht=v.depthTexture;if(qt.__boundDepthTexture!==Ht){if(Ht!==null&&mt.has(Ht)&&(v.width!==Ht.image.width||v.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(v)}}const $t=v.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(At=!0);const te=mt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(te[N])?O=te[N][G]:O=te[N],dt=!0):v.samples>0&&T.useMultisampledRTT(v)===!1?O=mt.get(v).__webglMultisampledFramebuffer:Array.isArray(te)?O=te[G]:O=te,D.copy(v.viewport),$.copy(v.scissor),V=v.scissorTest}else D.copy(Lt).multiplyScalar(Y).floor(),$.copy(Gt).multiplyScalar(Y).floor(),V=ue;if(Tt.bindFramebuffer(R.FRAMEBUFFER,O)&&q&&Tt.drawBuffers(v,O),Tt.viewport(D),Tt.scissor($),Tt.setScissorTest(V),dt){const qt=mt.get(v.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,qt.__webglTexture,G)}else if(At){const qt=mt.get(v.texture),$t=N||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,qt.__webglTexture,G||0,$t)}b=-1},this.readRenderTargetPixels=function(v,N,G,q,O,dt,At){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=mt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&At!==void 0&&(Wt=Wt[At]),Wt){Tt.bindFramebuffer(R.FRAMEBUFFER,Wt);try{const qt=v.texture,$t=qt.format,te=qt.type;if(!Ft.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-q&&G>=0&&G<=v.height-O&&R.readPixels(N,G,q,O,ee.convert($t),ee.convert(te),dt)}finally{const qt=U!==null?mt.get(U).__webglFramebuffer:null;Tt.bindFramebuffer(R.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(v,N,G,q,O,dt,At){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=mt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&At!==void 0&&(Wt=Wt[At]),Wt){const qt=v.texture,$t=qt.format,te=qt.type;if(!Ft.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=v.width-q&&G>=0&&G<=v.height-O){Tt.bindFramebuffer(R.FRAMEBUFFER,Wt);const Ht=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ht),R.bufferData(R.PIXEL_PACK_BUFFER,dt.byteLength,R.STREAM_READ),R.readPixels(N,G,q,O,ee.convert($t),ee.convert(te),0);const ae=U!==null?mt.get(U).__webglFramebuffer:null;Tt.bindFramebuffer(R.FRAMEBUFFER,ae);const pe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await eu(R,pe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ht),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,dt),R.deleteBuffer(Ht),R.deleteSync(pe),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,N=null,G=0){v.isTexture!==!0&&(ji("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,v=arguments[1]);const q=Math.pow(2,-G),O=Math.floor(v.image.width*q),dt=Math.floor(v.image.height*q),At=N!==null?N.x:0,Wt=N!==null?N.y:0;T.setTexture2D(v,0),R.copyTexSubImage2D(R.TEXTURE_2D,G,0,0,At,Wt,O,dt),Tt.unbindTexture()},this.copyTextureToTexture=function(v,N,G=null,q=null,O=0){v.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,v=arguments[1],N=arguments[2],O=arguments[3]||0,G=null);let dt,At,Wt,qt,$t,te,Ht,ae,pe;const me=v.isCompressedTexture?v.mipmaps[O]:v.image;G!==null?(dt=G.max.x-G.min.x,At=G.max.y-G.min.y,Wt=G.isBox3?G.max.z-G.min.z:1,qt=G.min.x,$t=G.min.y,te=G.isBox3?G.min.z:0):(dt=me.width,At=me.height,Wt=me.depth||1,qt=0,$t=0,te=0),q!==null?(Ht=q.x,ae=q.y,pe=q.z):(Ht=0,ae=0,pe=0);const Be=ee.convert(N.format),ge=ee.convert(N.type);let Zt;N.isData3DTexture?(T.setTexture3D(N,0),Zt=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),Zt=R.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),Zt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);const dn=R.getParameter(R.UNPACK_ROW_LENGTH),xe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Je=R.getParameter(R.UNPACK_SKIP_PIXELS),ti=R.getParameter(R.UNPACK_SKIP_ROWS),Ve=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,me.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,me.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,qt),R.pixelStorei(R.UNPACK_SKIP_ROWS,$t),R.pixelStorei(R.UNPACK_SKIP_IMAGES,te);const Oi=v.isDataArrayTexture||v.isData3DTexture,ye=N.isDataArrayTexture||N.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){const sn=mt.get(v),Bi=mt.get(N),qe=mt.get(sn.__renderTarget),bn=mt.get(Bi.__renderTarget);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,qe.__webglFramebuffer),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,bn.__webglFramebuffer);for(let Tn=0;Tn<Wt;Tn++)Oi&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,mt.get(v).__webglTexture,O,te+Tn),v.isDepthTexture?(ye&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,mt.get(N).__webglTexture,O,pe+Tn),R.blitFramebuffer(qt,$t,dt,At,Ht,ae,dt,At,R.DEPTH_BUFFER_BIT,R.NEAREST)):ye?R.copyTexSubImage3D(Zt,O,Ht,ae,pe+Tn,qt,$t,dt,At):R.copyTexSubImage2D(Zt,O,Ht,ae,pe+Tn,qt,$t,dt,At);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ye?v.isDataTexture||v.isData3DTexture?R.texSubImage3D(Zt,O,Ht,ae,pe,dt,At,Wt,Be,ge,me.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(Zt,O,Ht,ae,pe,dt,At,Wt,Be,me.data):R.texSubImage3D(Zt,O,Ht,ae,pe,dt,At,Wt,Be,ge,me):v.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,O,Ht,ae,dt,At,Be,ge,me.data):v.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,O,Ht,ae,me.width,me.height,Be,me.data):R.texSubImage2D(R.TEXTURE_2D,O,Ht,ae,dt,At,Be,ge,me);R.pixelStorei(R.UNPACK_ROW_LENGTH,dn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,xe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Je),R.pixelStorei(R.UNPACK_SKIP_ROWS,ti),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ve),O===0&&N.generateMipmaps&&R.generateMipmap(Zt),Tt.unbindTexture()},this.copyTextureToTexture3D=function(v,N,G=null,q=null,O=0){return v.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,q=arguments[1]||null,v=arguments[2],N=arguments[3],O=arguments[4]||0),ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,N,G,q,O)},this.initRenderTarget=function(v){mt.get(v).__webglFramebuffer===void 0&&T.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?T.setTextureCube(v,0):v.isData3DTexture?T.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?T.setTexture2DArray(v,0):T.setTexture2D(v,0),Tt.unbindTexture()},this.resetState=function(){L=0,I=0,U=null,Tt.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}class mm extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class gm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ta,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ne=new B;class Qr{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class tc extends Ui{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let mi;const ki=new B,gi=new B,xi=new B,_i=new Et,Wi=new Et,ec=new de,Ur=new B,Xi=new B,Nr=new B,$o=new Et,Fs=new Et,tl=new Et;class xm extends we{constructor(t=new tc){if(super(),this.isSprite=!0,this.type="Sprite",mi===void 0){mi=new Xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gm(e,5);mi.setIndex([0,1,2,0,2,3]),mi.setAttribute("position",new Qr(n,3,0,!1)),mi.setAttribute("uv",new Qr(n,2,3,!1))}this.geometry=mi,this.material=t,this.center=new Et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gi.setFromMatrixScale(this.matrixWorld),ec.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gi.multiplyScalar(-xi.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;Fr(Ur.set(-.5,-.5,0),xi,a,gi,r,s),Fr(Xi.set(.5,-.5,0),xi,a,gi,r,s),Fr(Nr.set(.5,.5,0),xi,a,gi,r,s),$o.set(0,0),Fs.set(1,0),tl.set(1,1);let o=t.ray.intersectTriangle(Ur,Xi,Nr,!1,ki);if(o===null&&(Fr(Xi.set(-.5,.5,0),xi,a,gi,r,s),Fs.set(0,1),o=t.ray.intersectTriangle(Ur,Nr,Xi,!1,ki),o===null))return;const l=t.ray.origin.distanceTo(ki);l<t.near||l>t.far||e.push({distance:l,point:ki.clone(),uv:Ze.getInterpolation(ki,Ur,Xi,Nr,$o,Fs,tl,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Fr(i,t,e,n,r,s){_i.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Wi.x=s*_i.x-r*_i.y,Wi.y=r*_i.x+s*_i.y):Wi.copy(_i),i.copy(t),i.x+=Wi.x,i.y+=Wi.y,i.applyMatrix4(ec)}class _m extends Ue{constructor(t=null,e=1,n=1,r,s,a,o,l,c=We,u=We,d,h){super(null,a,o,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class el extends Oe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vi=new de,nl=new de,Or=[],il=new $n,vm=new de,qi=new Ke,Yi=new hr;class Mm extends Ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new el(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,vm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vi),il.copy(t.boundingBox).applyMatrix4(vi),this.boundingBox.union(il)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vi),Yi.copy(t.boundingSphere).applyMatrix4(vi),this.boundingSphere.union(Yi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(qi.geometry=this.geometry,qi.material=this.material,qi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yi.copy(this.boundingSphere),Yi.applyMatrix4(n),t.ray.intersectsSphere(Yi)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,vi),nl.multiplyMatrices(n,vi),qi.matrixWorld=nl,qi.raycast(t,Or);for(let a=0,o=Or.length;a<o;a++){const l=Or[a];l.instanceId=s,l.object=this,e.push(l)}Or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new el(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _m(new Float32Array(r*this.count),r,this.count,Ha,un));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class nc extends Ue{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let r=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const u=n[r],h=n[r+1]-u,p=(a-u)/h;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Et:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new B,r=[],s=[],a=[],o=new B,l=new de;for(let p=0;p<=t;p++){const g=p/t;r[p]=this.getTangentAt(g,new B)}s[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ie(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(Ie(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ya extends hn{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*d+this.aX,c=h*d+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ym extends Ya{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Za(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,p*=u,r(a,o,h,p)},calc:function(s){const a=s*s,o=a*s;return i+t*s+e*a+n*o}}}const Br=new B,Os=new Za,Bs=new Za,zs=new Za;class Sm extends hn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new B){const n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Br.subVectors(r[0],r[1]).add(r[0]),c=Br);const d=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Br.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Br),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),S=Math.pow(d.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),Os.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,S,m),Bs.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,S,m),zs.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,S,m)}else this.curveType==="catmullrom"&&(Os.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Bs.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),zs.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Os.calc(l),Bs.calc(l),zs.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new B().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function rl(i,t,e,n,r){const s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function Em(i,t){const e=1-i;return e*e*t}function bm(i,t){return 2*(1-i)*i*t}function Tm(i,t){return i*i*t}function er(i,t,e,n){return Em(i,t)+bm(i,e)+Tm(i,n)}function wm(i,t){const e=1-i;return e*e*e*t}function Am(i,t){const e=1-i;return 3*e*e*i*t}function Rm(i,t){return 3*(1-i)*i*i*t}function Cm(i,t){return i*i*i*t}function nr(i,t,e,n,r){return wm(i,t)+Am(i,e)+Rm(i,n)+Cm(i,r)}class ic extends hn{constructor(t=new Et,e=new Et,n=new Et,r=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Et){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,r.x,s.x,a.x,o.x),nr(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pm extends hn{constructor(t=new B,e=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new B){const n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,r.x,s.x,a.x,o.x),nr(t,r.y,s.y,a.y,o.y),nr(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rc extends hn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lm extends hn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sc extends hn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(er(t,r.x,s.x,a.x),er(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dm extends hn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(er(t,r.x,s.x,a.x),er(t,r.y,s.y,a.y),er(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ac extends hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(rl(o,l.x,c.x,u.x,d.x),rl(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new Et().fromArray(r))}return this}}var Ca=Object.freeze({__proto__:null,ArcCurve:ym,CatmullRomCurve3:Sm,CubicBezierCurve:ic,CubicBezierCurve3:Pm,EllipseCurve:Ya,LineCurve:rc,LineCurve3:Lm,QuadraticBezierCurve:sc,QuadraticBezierCurve3:Dm,SplineCurve:ac});class Im extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ca[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new Ca[r.type]().fromJSON(r))}return this}}class sl extends Im{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new rc(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new sc(this.currentPoint.clone(),new Et(t,e),new Et(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){const o=new ic(this.currentPoint.clone(),new Et(t,e),new Et(n,r),new Et(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ac(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){const c=new Ya(t,e,n,r,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class rs extends Xe{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],h=[],p=[];let g=0;const S=[],m=n/2;let f=0;A(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Pe(d,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(p,2));function A(){const y=new B,k=new B;let L=0;const I=(e-t)/n;for(let U=0;U<=s;U++){const b=[],M=U/s,D=M*(e-t)+t;for(let $=0;$<=r;$++){const V=$/r,tt=V*l+o,ot=Math.sin(tt),Q=Math.cos(tt);k.x=D*ot,k.y=-M*n+m,k.z=D*Q,d.push(k.x,k.y,k.z),y.set(ot,I,Q).normalize(),h.push(y.x,y.y,y.z),p.push(V,1-M),b.push(g++)}S.push(b)}for(let U=0;U<r;U++)for(let b=0;b<s;b++){const M=S[b][U],D=S[b+1][U],$=S[b+1][U+1],V=S[b][U+1];(t>0||b!==0)&&(u.push(M,D,V),L+=3),(e>0||b!==s-1)&&(u.push(D,$,V),L+=3)}c.addGroup(f,L,0),f+=L}function E(y){const k=g,L=new Et,I=new B;let U=0;const b=y===!0?t:e,M=y===!0?1:-1;for(let $=1;$<=r;$++)d.push(0,m*M,0),h.push(0,M,0),p.push(.5,.5),g++;const D=g;for(let $=0;$<=r;$++){const tt=$/r*l+o,ot=Math.cos(tt),Q=Math.sin(tt);I.x=b*Q,I.y=m*M,I.z=b*ot,d.push(I.x,I.y,I.z),h.push(0,M,0),L.x=ot*.5+.5,L.y=Q*.5*M+.5,p.push(L.x,L.y),g++}for(let $=0;$<r;$++){const V=k+$,tt=D+$;y===!0?u.push(tt,tt+1,V):u.push(tt+1,tt,V),U+=3}c.addGroup(f,U,y===!0?1:2),f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ka extends rs{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ka(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ja extends Xe{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(s.slice(),3)),this.setAttribute("uv",new Pe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(A){const E=new B,y=new B,k=new B;for(let L=0;L<e.length;L+=3)p(e[L+0],E),p(e[L+1],y),p(e[L+2],k),l(E,y,k,A)}function l(A,E,y,k){const L=k+1,I=[];for(let U=0;U<=L;U++){I[U]=[];const b=A.clone().lerp(y,U/L),M=E.clone().lerp(y,U/L),D=L-U;for(let $=0;$<=D;$++)$===0&&U===L?I[U][$]=b:I[U][$]=b.clone().lerp(M,$/D)}for(let U=0;U<L;U++)for(let b=0;b<2*(L-U)-1;b++){const M=Math.floor(b/2);b%2===0?(h(I[U][M+1]),h(I[U+1][M]),h(I[U][M])):(h(I[U][M+1]),h(I[U+1][M+1]),h(I[U+1][M]))}}function c(A){const E=new B;for(let y=0;y<s.length;y+=3)E.x=s[y+0],E.y=s[y+1],E.z=s[y+2],E.normalize().multiplyScalar(A),s[y+0]=E.x,s[y+1]=E.y,s[y+2]=E.z}function u(){const A=new B;for(let E=0;E<s.length;E+=3){A.x=s[E+0],A.y=s[E+1],A.z=s[E+2];const y=m(A)/2/Math.PI+.5,k=f(A)/Math.PI+.5;a.push(y,1-k)}g(),d()}function d(){for(let A=0;A<a.length;A+=6){const E=a[A+0],y=a[A+2],k=a[A+4],L=Math.max(E,y,k),I=Math.min(E,y,k);L>.9&&I<.1&&(E<.2&&(a[A+0]+=1),y<.2&&(a[A+2]+=1),k<.2&&(a[A+4]+=1))}}function h(A){s.push(A.x,A.y,A.z)}function p(A,E){const y=A*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function g(){const A=new B,E=new B,y=new B,k=new B,L=new Et,I=new Et,U=new Et;for(let b=0,M=0;b<s.length;b+=9,M+=6){A.set(s[b+0],s[b+1],s[b+2]),E.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),L.set(a[M+0],a[M+1]),I.set(a[M+2],a[M+3]),U.set(a[M+4],a[M+5]),k.copy(A).add(E).add(y).divideScalar(3);const D=m(k);S(L,M+0,A,D),S(I,M+2,E,D),S(U,M+4,y,D)}}function S(A,E,y,k){k<0&&A.x===1&&(a[E]=A.x-1),y.x===0&&y.z===0&&(a[E]=k/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function f(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ja(t.vertices,t.indices,t.radius,t.details)}}class ja extends Ja{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ja(t.radius,t.detail)}}class Qa extends sl{constructor(t){super(t),this.uuid=yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new sl().fromJSON(r))}return this}}const Um={triangulate:function(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=oc(i,0,r,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,u,d,h,p;if(n&&(s=zm(i,t,s,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let g=e;g<r;g+=e)d=i[g],h=i[g+1],d<o&&(o=d),h<l&&(l=h),d>c&&(c=d),h>u&&(u=h);p=Math.max(c-o,u-l),p=p!==0?32767/p:0}return sr(s,a,e,o,l,p,0),a}};function oc(i,t,e,n,r){let s,a;if(r===Jm(i,t,e,n)>0)for(s=t;s<e;s+=n)a=al(s,i[s],i[s+1],a);else for(s=e-n;s>=t;s-=n)a=al(s,i[s],i[s+1],a);return a&&ss(a,a.next)&&(or(a),a=a.next),a}function Qn(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ss(e,e.next)||Se(e.prev,e,e.next)===0)){if(or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sr(i,t,e,n,r,s,a){if(!i)return;!a&&s&&Wm(i,n,r,s);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?Fm(i,n,r,s):Nm(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),or(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Om(Qn(i),t,e),sr(i,t,e,n,r,s,2)):a===2&&Bm(i,t,e,n,r,s):sr(Qn(i),t,e,n,r,s,1);break}}}function Nm(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=r<s?r<a?r:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,h=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=p&&Si(r,o,s,l,a,c,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fm(i,t,e,n){const r=i.prev,s=i,a=i.next;if(Se(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,d=s.y,h=a.y,p=o<l?o<c?o:c:l<c?l:c,g=u<d?u<h?u:h:d<h?d:h,S=o>l?o>c?o:c:l>c?l:c,m=u>d?u>h?u:h:d>h?d:h,f=Pa(p,g,t,e,n),A=Pa(S,m,t,e,n);let E=i.prevZ,y=i.nextZ;for(;E&&E.z>=f&&y&&y.z<=A;){if(E.x>=p&&E.x<=S&&E.y>=g&&E.y<=m&&E!==r&&E!==a&&Si(o,u,l,d,c,h,E.x,E.y)&&Se(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=p&&y.x<=S&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Si(o,u,l,d,c,h,y.x,y.y)&&Se(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=f;){if(E.x>=p&&E.x<=S&&E.y>=g&&E.y<=m&&E!==r&&E!==a&&Si(o,u,l,d,c,h,E.x,E.y)&&Se(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=A;){if(y.x>=p&&y.x<=S&&y.y>=g&&y.y<=m&&y!==r&&y!==a&&Si(o,u,l,d,c,h,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Om(i,t,e){let n=i;do{const r=n.prev,s=n.next.next;!ss(r,s)&&lc(r,n,n.next,s)&&ar(r,s)&&ar(s,r)&&(t.push(r.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),or(n),or(n.next),n=i=s),n=n.next}while(n!==i);return Qn(n)}function Bm(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ym(a,o)){let l=cc(a,o);a=Qn(a,a.next),l=Qn(l,l.next),sr(a,t,e,n,r,s,0),sr(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function zm(i,t,e,n){const r=[];let s,a,o,l,c;for(s=0,a=t.length;s<a;s++)o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=oc(i,o,l,n,!1),c===c.next&&(c.steiner=!0),r.push(qm(c));for(r.sort(Hm),s=0;s<r.length;s++)e=Vm(r[s],e);return e}function Hm(i,t){return i.x-t.x}function Vm(i,t){const e=Gm(i,t);if(!e)return t;const n=cc(e,i);return Qn(n,n.next),Qn(e,e.next)}function Gm(i,t){let e=t,n=-1/0,r;const s=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=s&&h>n&&(n=h,r=e.x<e.next.x?e:e.next,h===s))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,c=r.y;let u=1/0,d;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&Si(a<c?s:n,a,l,c,a<c?n:s,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(s-e.x),ar(e,i)&&(d<u||d===u&&(e.x>r.x||e.x===r.x&&km(r,e)))&&(r=e,u=d)),e=e.next;while(e!==o);return r}function km(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function Wm(i,t,e,n){let r=i;do r.z===0&&(r.z=Pa(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Xm(r)}function Xm(i){let t,e,n,r,s,a,o,l,c=1;do{for(e=i,i=null,s=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(r=e,e=e.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;e=n}s.nextZ=null,c*=2}while(a>1);return i}function Pa(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function qm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Si(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function Ym(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zm(i,t)&&(ar(i,t)&&ar(t,i)&&Km(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||ss(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ss(i,t){return i.x===t.x&&i.y===t.y}function lc(i,t,e,n){const r=Hr(Se(i,t,e)),s=Hr(Se(i,t,n)),a=Hr(Se(e,n,i)),o=Hr(Se(e,n,t));return!!(r!==s&&a!==o||r===0&&zr(i,e,t)||s===0&&zr(i,n,t)||a===0&&zr(e,i,n)||o===0&&zr(e,t,n))}function zr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Hr(i){return i>0?1:i<0?-1:0}function Zm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&lc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ar(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function Km(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function cc(i,t){const e=new La(i.i,i.x,i.y),n=new La(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function al(i,t,e,n){const r=new La(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function La(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Jm(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class Nn{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return Nn.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];ol(t),ll(n,t);let a=t.length;e.forEach(ol);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,ll(n,e[l]);const o=Um.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function ol(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ll(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class $a extends Xe{constructor(t=new Qa([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:jm;let E,y=!1,k,L,I,U;f&&(E=f.getSpacedPoints(u),y=!0,h=!1,k=f.computeFrenetFrames(u,!1),L=new B,I=new B,U=new B),h||(m=0,p=0,g=0,S=0);const b=o.extractPoints(c);let M=b.shape;const D=b.holes;if(!Nn.isClockWise(M)){M=M.reverse();for(let ct=0,yt=D.length;ct<yt;ct++){const R=D[ct];Nn.isClockWise(R)&&(D[ct]=R.reverse())}}const V=Nn.triangulateShape(M,D),tt=M;for(let ct=0,yt=D.length;ct<yt;ct++){const R=D[ct];M=M.concat(R)}function ot(ct,yt,R){return yt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(yt,R)}const Q=M.length,j=V.length;function Y(ct,yt,R){let kt,W,Ft;const Tt=ct.x-yt.x,Kt=ct.y-yt.y,mt=R.x-ct.x,T=R.y-ct.y,_=Tt*Tt+Kt*Kt,Z=Tt*T-Kt*mt;if(Math.abs(Z)>Number.EPSILON){const st=Math.sqrt(_),ft=Math.sqrt(mt*mt+T*T),rt=yt.x-Kt/st,Ct=yt.y+Tt/st,Pt=R.x-T/ft,Bt=R.y+mt/ft,ne=((Pt-rt)*T-(Bt-Ct)*mt)/(Tt*T-Kt*mt);kt=rt+Tt*ne-ct.x,W=Ct+Kt*ne-ct.y;const Mt=kt*kt+W*W;if(Mt<=2)return new Et(kt,W);Ft=Math.sqrt(Mt/2)}else{let st=!1;Tt>Number.EPSILON?mt>Number.EPSILON&&(st=!0):Tt<-Number.EPSILON?mt<-Number.EPSILON&&(st=!0):Math.sign(Kt)===Math.sign(T)&&(st=!0),st?(kt=-Kt,W=Tt,Ft=Math.sqrt(_)):(kt=Tt,W=Kt,Ft=Math.sqrt(_/2))}return new Et(kt/Ft,W/Ft)}const wt=[];for(let ct=0,yt=tt.length,R=yt-1,kt=ct+1;ct<yt;ct++,R++,kt++)R===yt&&(R=0),kt===yt&&(kt=0),wt[ct]=Y(tt[ct],tt[R],tt[kt]);const Ut=[];let Lt,Gt=wt.concat();for(let ct=0,yt=D.length;ct<yt;ct++){const R=D[ct];Lt=[];for(let kt=0,W=R.length,Ft=W-1,Tt=kt+1;kt<W;kt++,Ft++,Tt++)Ft===W&&(Ft=0),Tt===W&&(Tt=0),Lt[kt]=Y(R[kt],R[Ft],R[Tt]);Ut.push(Lt),Gt=Gt.concat(Lt)}for(let ct=0;ct<m;ct++){const yt=ct/m,R=p*Math.cos(yt*Math.PI/2),kt=g*Math.sin(yt*Math.PI/2)+S;for(let W=0,Ft=tt.length;W<Ft;W++){const Tt=ot(tt[W],wt[W],kt);bt(Tt.x,Tt.y,-R)}for(let W=0,Ft=D.length;W<Ft;W++){const Tt=D[W];Lt=Ut[W];for(let Kt=0,mt=Tt.length;Kt<mt;Kt++){const T=ot(Tt[Kt],Lt[Kt],kt);bt(T.x,T.y,-R)}}}const ue=g+S;for(let ct=0;ct<Q;ct++){const yt=h?ot(M[ct],Gt[ct],ue):M[ct];y?(I.copy(k.normals[0]).multiplyScalar(yt.x),L.copy(k.binormals[0]).multiplyScalar(yt.y),U.copy(E[0]).add(I).add(L),bt(U.x,U.y,U.z)):bt(yt.x,yt.y,0)}for(let ct=1;ct<=u;ct++)for(let yt=0;yt<Q;yt++){const R=h?ot(M[yt],Gt[yt],ue):M[yt];y?(I.copy(k.normals[ct]).multiplyScalar(R.x),L.copy(k.binormals[ct]).multiplyScalar(R.y),U.copy(E[ct]).add(I).add(L),bt(U.x,U.y,U.z)):bt(R.x,R.y,d/u*ct)}for(let ct=m-1;ct>=0;ct--){const yt=ct/m,R=p*Math.cos(yt*Math.PI/2),kt=g*Math.sin(yt*Math.PI/2)+S;for(let W=0,Ft=tt.length;W<Ft;W++){const Tt=ot(tt[W],wt[W],kt);bt(Tt.x,Tt.y,d+R)}for(let W=0,Ft=D.length;W<Ft;W++){const Tt=D[W];Lt=Ut[W];for(let Kt=0,mt=Tt.length;Kt<mt;Kt++){const T=ot(Tt[Kt],Lt[Kt],kt);y?bt(T.x,T.y+E[u-1].y,E[u-1].x+R):bt(T.x,T.y,d+R)}}}it(),vt();function it(){const ct=r.length/3;if(h){let yt=0,R=Q*yt;for(let kt=0;kt<j;kt++){const W=V[kt];Yt(W[2]+R,W[1]+R,W[0]+R)}yt=u+m*2,R=Q*yt;for(let kt=0;kt<j;kt++){const W=V[kt];Yt(W[0]+R,W[1]+R,W[2]+R)}}else{for(let yt=0;yt<j;yt++){const R=V[yt];Yt(R[2],R[1],R[0])}for(let yt=0;yt<j;yt++){const R=V[yt];Yt(R[0]+Q*u,R[1]+Q*u,R[2]+Q*u)}}n.addGroup(ct,r.length/3-ct,0)}function vt(){const ct=r.length/3;let yt=0;Xt(tt,yt),yt+=tt.length;for(let R=0,kt=D.length;R<kt;R++){const W=D[R];Xt(W,yt),yt+=W.length}n.addGroup(ct,r.length/3-ct,1)}function Xt(ct,yt){let R=ct.length;for(;--R>=0;){const kt=R;let W=R-1;W<0&&(W=ct.length-1);for(let Ft=0,Tt=u+m*2;Ft<Tt;Ft++){const Kt=Q*Ft,mt=Q*(Ft+1),T=yt+kt+Kt,_=yt+W+Kt,Z=yt+W+mt,st=yt+kt+mt;Nt(T,_,Z,st)}}}function bt(ct,yt,R){l.push(ct),l.push(yt),l.push(R)}function Yt(ct,yt,R){Ot(ct),Ot(yt),Ot(R);const kt=r.length/3,W=A.generateTopUV(n,r,kt-3,kt-2,kt-1);ce(W[0]),ce(W[1]),ce(W[2])}function Nt(ct,yt,R,kt){Ot(ct),Ot(yt),Ot(kt),Ot(yt),Ot(R),Ot(kt);const W=r.length/3,Ft=A.generateSideWallUV(n,r,W-6,W-3,W-2,W-1);ce(Ft[0]),ce(Ft[1]),ce(Ft[3]),ce(Ft[1]),ce(Ft[2]),ce(Ft[3])}function Ot(ct){r.push(l[ct*3+0]),r.push(l[ct*3+1]),r.push(l[ct*3+2])}function ce(ct){s.push(ct.x),s.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qm(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Ca[r.type]().fromJSON(r)),new $a(n,t.options)}}const jm={generateTopUV:function(i,t,e,n,r){const s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],u=t[r*3+1];return[new Et(s,a),new Et(o,l),new Et(c,u)]},generateSideWallUV:function(i,t,e,n,r,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[r*3],p=t[r*3+1],g=t[r*3+2],S=t[s*3],m=t[s*3+1],f=t[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Et(a,1-l),new Et(c,1-d),new Et(h,1-g),new Et(S,1-f)]:[new Et(o,1-l),new Et(u,1-d),new Et(p,1-g),new Et(m,1-f)]}};function Qm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class to extends Xe{constructor(t=new Qa([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],r=[],s=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(a,2));function c(u){const d=r.length/3,h=u.extractPoints(e);let p=h.shape;const g=h.holes;Nn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){const A=g[m];Nn.isClockWise(A)===!0&&(g[m]=A.reverse())}const S=Nn.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){const A=g[m];p=p.concat(A)}for(let m=0,f=p.length;m<f;m++){const A=p[m];r.push(A.x,A.y,0),s.push(0,0,1),a.push(A.x,A.y)}for(let m=0,f=S.length;m<f;m++){const A=S[m],E=A[0]+d,y=A[1]+d,k=A[2]+d;n.push(E,y,k),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return $m(e,t)}static fromJSON(t,e){const n=[];for(let r=0,s=t.shapes.length;r<s;r++){const a=e[t.shapes[r]];n.push(a)}return new to(n,t.curveSegments)}}function $m(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}class tg extends Ui{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uc extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class eg extends uc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Hs=new de,cl=new B,ul=new B;class ng{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;cl.setFromMatrixPosition(t.matrixWorld),e.position.copy(cl),ul.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ul),e.updateMatrixWorld(),Hs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hs),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hs)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ig extends ng{constructor(){super(new Zl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rg extends uc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new ig}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Na}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Na);function sg(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Xe;let c=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0;const d=[];for(let h=0;h<i.length;++h){const p=i[h].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(const u in s){const d=hl(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const p=[];for(let S=0;S<a[u].length;++S)p.push(a[u][S][h]);const g=hl(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function hl(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const a=new t(s),o=new Oe(a,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const d=l/e;for(let h=0,p=u.count;h<p;h++)for(let g=0;g<e;g++){const S=u.getComponent(h,g);o.setComponent(h+d,g,S)}}else a.set(u.array,l);l+=u.count*e}return r!==void 0&&(o.gpuType=r),o}const ag=rn,og=Kr,Zi=rs,lg=B,cg=Sl,ug=xm,an=Mm,hg=bl,dl=$i,tn=le,fl=Ka,dg=mm,Vr=Ke,fg=eg,Te=tg,Ki=Ni,pg=Fa,mg=$a,Gr=we,Vs=ir,gg=de,Ji=nc,xg=ja,_g=Qa,pl=rg,vg=Aa,Mg=to,yg=dr,Mi=ze,ml=Oe,Sg=tc,Eg=sg,bg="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";function Tg(i){var t=35.2354,e=31.7781,n=600,r=110880,s=111320*Math.cos(e*Math.PI/180);function a(C,x){return[(C-t)*s,-(x-e)*r]}var o={grid:96,eMin:-1200,eMax:1e3,nMin:-1300,nMax:900,hMin:607.1,hMax:810.14,b64:bg},l=atob(o.b64),c=new Uint8Array(l.length);for(let C=0;C<l.length;C++)c[C]=l.charCodeAt(C);var u=new DataView(c.buffer),d=new Float32Array(o.grid*o.grid);for(let C=0;C<d.length;C++){let x=u.getUint16(C*2,!0);d[C]=o.hMin+x/65535*(o.hMax-o.hMin)}function h(C,x){let w=C,P=-x,F=(w-o.eMin)/(o.eMax-o.eMin)*(o.grid-1),H=(o.nMax-P)/(o.nMax-o.nMin)*(o.grid-1),X=Math.max(0,Math.min(o.grid-2,Math.floor(F))),et=Math.max(0,Math.min(o.grid-2,Math.floor(H))),J=Math.max(0,Math.min(1,F-X)),_t=Math.max(0,Math.min(1,H-et)),xt=o.grid,gt=d[et*xt+X],lt=d[et*xt+X+1],St=d[(et+1)*xt+X],K=d[(et+1)*xt+X+1],at=gt*(1-J)*(1-_t)+lt*J*(1-_t)+St*(1-J)*_t+K*J*_t,ut=-135+Math.max(0,(x-120)*.16),Rt=Math.abs(C-ut);if(x>-180&&x<820&&Rt<110){let jt=Math.cos(Rt/110*Math.PI*.5);at-=11*jt*jt}let pt=at-n;return C>-135&&C<192&&x>-256&&x<240&&(pt=Math.min(pt,141)),pt}var p=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||window.innerWidth<680,g=i;g.toneMapping=hg,g.toneMappingExposure=.96,g.outputColorSpace=Mi,g.shadowMap.enabled=!0,g.shadowMap.type=p?pg:cg;var S=new dg;S.background=null;{let C=document.createElement("canvas");C.width=256,C.height=128;let x=C.getContext("2d"),w=x.createLinearGradient(0,0,0,128);w.addColorStop(0,"#6a93c4"),w.addColorStop(.42,"#f7e6c8"),w.addColorStop(.55,"#ffe3a8"),w.addColorStop(.75,"#bfa582"),w.addColorStop(1,"#786650"),x.fillStyle=w,x.fillRect(0,0,256,128);let P=x.createRadialGradient(180,42,2,180,42,34);P.addColorStop(0,"rgba(255,252,235,1.0)"),P.addColorStop(1,"rgba(255,230,175,0.0)"),x.fillStyle=P,x.fillRect(140,6,80,74);let F=new Ji(C);F.mapping=og,F.colorSpace=Mi;let H=new vg(g);S.environment=H.fromEquirectangular(F).texture,S.environmentIntensity=.24,F.dispose(),H.dispose()}var m=new fg(16773596,7034946,.44);S.add(m);var f=new pl(16768941,2.5);f.castShadow=!0;var A=p?1024:2048;f.shadow.mapSize.set(A,A),f.shadow.camera.near=50,f.shadow.camera.far=2600;var E=720;f.shadow.camera.left=-E,f.shadow.camera.right=E,f.shadow.camera.top=E,f.shadow.camera.bottom=-E,f.shadow.bias=-5e-4,f.shadow.normalBias=.45,S.add(f),S.add(f.target),f.target.position.set(0,130,50);var y=new pl(12110046,.38);y.position.set(600,300,-400),S.add(y);function k(C,x,w,P,F,H){let X=document.createElement("canvas");X.width=512,X.height=512;let et=X.getContext("2d");et.fillStyle=C,et.fillRect(0,0,512,512);let J=512/w,_t=512/P,xt=42,gt=()=>(xt=xt*16807%2147483647,(xt-1)/2147483646);for(let St=0;St<w;St++){let K=St%2*(_t*.5);for(let at=-1;at<=P;at++){let ut=at*_t+K,Rt=St*J,pt=(gt()-.5)*18;et.fillStyle=pt>0?`rgba(255,248,232,${(pt/130).toFixed(3)})`:`rgba(80,62,42,${(-pt/150).toFixed(3)})`,et.fillRect(ut+2,Rt+2,_t-4,J-4),et.strokeStyle="rgba(255,250,240,0.22)",et.lineWidth=1.2,et.strokeRect(ut+3.5,Rt+3.5,_t-7,J-7),et.strokeStyle=x,et.lineWidth=2,et.strokeRect(ut,Rt,_t,J)}}let lt=new Ji(X);return lt.wrapS=lt.wrapT=Vs,lt.repeat.set(F,H),lt.colorSpace=Mi,lt}function L(){let C=document.createElement("canvas");C.width=512,C.height=512;let x=C.getContext("2d");x.fillStyle="#e7ddc7",x.fillRect(0,0,512,512);let w=107,P=()=>(w=w*16807%2147483647,(w-1)/2147483646),F=16,H=512/F;for(let et=0;et<F;et++)for(let J=0;J<F;J++){let _t=(P()-.5)*14;x.fillStyle=_t>0?`rgba(255,252,244,${(_t/110).toFixed(3)})`:`rgba(110,95,72,${(-_t/130).toFixed(3)})`,x.fillRect(J*H+1,et*H+1,H-2,H-2),x.strokeStyle="rgba(135,118,94,0.28)",x.lineWidth=1,x.strokeRect(J*H,et*H,H,H)}let X=new Ji(C);return X.wrapS=X.wrapT=Vs,X.repeat.set(16,16),X.colorSpace=Mi,X}function I(){let C=document.createElement("canvas");C.width=256,C.height=256;let x=C.getContext("2d");x.fillStyle="#a85a42",x.fillRect(0,0,256,256);for(let P=0;P<256;P+=12)x.fillStyle="rgba(65,25,14,0.22)",x.fillRect(P,0,3,256),x.fillStyle="rgba(235,170,130,0.16)",x.fillRect(P+3,0,3,256);for(let P=0;P<256;P+=24)x.fillStyle="rgba(55,20,10,0.24)",x.fillRect(0,P,256,2);let w=new Ji(C);return w.wrapS=w.wrapT=Vs,w.repeat.set(8,3),w.colorSpace=Mi,w}var U=k("#d8c7a4","rgba(92,76,54,0.42)",16,8,8,3),b=k("#cdb994","rgba(84,68,48,0.45)",14,8,6,2),M=k("#f2ece0","rgba(155,142,122,0.24)",14,7,4,4),D=L(),$=I(),V=new Te({map:U,roughness:.85,metalness:.02}),tt=new Te({map:b,roughness:.88,metalness:.02}),ot=new Te({map:D,roughness:.82,metalness:.02}),Q=new Te({map:M,roughness:.56,metalness:.04}),j=new Te({color:15656662,roughness:.72,metalness:.02}),Y=new Te({color:14470064,roughness:.82,metalness:.02}),wt=new Te({color:14009510,roughness:.86,metalness:.02}),Ut=new Te({color:15129800,roughness:.82,metalness:.02}),Lt=new Te({map:$,roughness:.78,metalness:.04});new Te({color:13219996,roughness:.9,metalness:0});var Gt=new Te({color:16107596,roughness:.24,metalness:.62,emissive:4533509,emissiveIntensity:.3,envMapIntensity:3.2}),ue=new Te({color:12224576,roughness:.34,metalness:.58,envMapIntensity:2.5}),it=new Te({color:1840400,roughness:.95,metalness:0}),vt=new Te({color:4947852,roughness:.18,metalness:.15}),Xt=new Te({color:13154718,roughness:.88,metalness:0}),bt=new Te({color:6043172,emissive:13126424,emissiveIntensity:.65,roughness:.9}),Yt=[];function Nt(C,x,w,P=!1){let F=new dl;return F.name=C,S.add(F),Yt.push({name:C,group:F,startYear:x,endYear:w,approx:P}),F}var Ot=class{constructor(){this.map=new Map}add(C,x){let w=x.index?x.toNonIndexed():x.clone();if(w.attributes.normal||w.computeVertexNormals(),!w.attributes.uv){let P=w.attributes.position.count;w.setAttribute("uv",new ml(new Float32Array(P*2),2))}this.map.has(C)||this.map.set(C,[]),this.map.get(C).push(w)}addBox(C,x,w,P,F,H,X,et=0,J=0,_t=0){let xt=new Ki(x,w,P);if(J||et||_t){let gt=new gg().makeRotationFromEuler(new ag(J,et,_t));xt.applyMatrix4(gt)}xt.translate(F,H,X),this.add(C,xt)}addCyl(C,x,w,P,F,H,X,et){let J=new Zi(x,w,P,F);J.translate(H,X,et),this.add(C,J)}buildInto(C,x=!0,w=!0){for(let[P,F]of this.map.entries()){let H=Eg(F,!1);if(F.forEach(et=>et.dispose()),!H)continue;let X=new Vr(H,P);X.castShadow=x,X.receiveShadow=w,C.add(X)}}};function ce(){let C=o.grid,x=o.eMax-o.eMin,w=o.nMax-o.nMin,P=new yg(x,w,C-1,C-1);P.rotateX(-Math.PI/2);let F=(o.eMin+o.eMax)*.5,H=400*.5;P.translate(F,0,H);let X=P.attributes.position;for(let ut=0;ut<X.count;ut++){let Rt=X.getX(ut),pt=X.getZ(ut);X.setY(ut,h(Rt,pt))}P.computeVertexNormals();let et=P.attributes.normal,J=new Float32Array(X.count*3),_t=new tn(9146983),xt=new tn(11707773),gt=new tn(13286560),lt=new tn(10128491),St=new tn;for(let ut=0;ut<X.count;ut++){let Rt=X.getX(ut),pt=X.getY(ut),jt=X.getZ(ut),oe=1-et.getY(ut),fe=Math.sin(Rt*.017)*Math.cos(jt*.019)*.5+.5;St.copy(_t).lerp(xt,fe*.65),pt<90&&St.lerp(lt,Math.min(1,(90-pt)/55)),oe>.06&&St.lerp(gt,Math.min(1,(oe-.06)*6.5)),J[ut*3]=St.r,J[ut*3+1]=St.g,J[ut*3+2]=St.b}P.setAttribute("color",new ml(J,3));let K=new Te({vertexColors:!0,roughness:.94,metalness:0}),at=new Vr(P,K);at.name="Terrain",at.receiveShadow=!0,S.add(at)}ce();var ct=a(35.23405,31.78028),yt=a(35.23735,31.78035),R=a(35.23725,31.7761),kt=a(35.2343,31.776),W=144;function Ft(C,x,w){let P=!1;for(let F=0,H=w.length-1;F<w.length;H=F++){let X=w[F][0],et=w[F][1],J=w[H][0],_t=w[H][1];et>x!=_t>x&&C<(J-X)*(x-et)/(_t-et)+X&&(P=!P)}return P}function Tt(C,x,w,P,F,H=!0){if(!x.length)return;let X=new Zi(P,w,F-1.6,12);X.translate(0,(F-1.6)*.5+.6,0);let et=new an(X,Q,x.length);et.castShadow=!0,et.receiveShadow=!0;let J=new Ki(w*2.7,.7,w*2.7);J.translate(0,.35,0);let _t=new an(J,j,x.length),xt=new Zi(P*1.55,P*1.05,1.2,10);xt.translate(0,F-.5,0);let gt=new an(xt,H?Gt:j,x.length),lt=new Gr;x.forEach((St,K)=>{lt.position.set(St[0],St[1],St[2]),lt.rotation.set(0,0,0),lt.scale.set(1,1,1),lt.updateMatrix(),et.setMatrixAt(K,lt.matrix),_t.setMatrixAt(K,lt.matrix),gt.setMatrixAt(K,lt.matrix)}),C.add(et,_t,gt)}function Kt(C,x,w=j,P=1.6,F=1.5,H=1){if(!x.length)return;let X=new Ki(P,F,H),et=new an(X,w,x.length);et.castShadow=!0,et.receiveShadow=!0;let J=new Gr;x.forEach((_t,xt)=>{J.position.set(_t[0],_t[1],_t[2]),J.rotation.set(0,_t[3]||0,0),J.scale.set(_t[4]||1,_t[5]||1,_t[6]||1),J.updateMatrix(),et.setMatrixAt(xt,J.matrix)}),C.add(et)}function mt(C,x,w,P,F=3.4,H=0){let X=w[0]-x[0],et=w[1]-x[1],J=Math.hypot(X,et),_t=-Math.atan2(et,X),xt=Math.max(2,Math.floor(J/F)),gt=-et/J,lt=X/J;for(let St=1;St<xt;St++){let K=St/xt;C.push([x[0]+X*K+gt*H,P,x[1]+et*K+lt*H,_t])}}{let C=Nt("Pre-Herodian Temple Mount (500x500 cubits)",-516,-20,!0),x=new Ot;x.addBox(V,250,48,250,15,W-24.1,-10),x.addBox(ot,248,.4,248,15,W-.1,-10),x.addBox(Y,90,8,60,20,W+4,0),x.addBox(j,32,26,22,-5,W+13,0),x.addBox(ue,5,10,.8,11.2,W+5,0),x.addBox(Y,10,3.5,10,28,W+1.75,0),x.buildInto(C)}{let C=function(lt,St,K=16,at=12.5,ut=.04,Rt=.96){let pt=St[0]-lt[0],jt=St[1]-lt[1],oe=Math.hypot(pt,jt),fe=pt/oe,v=-(jt/oe),N=fe,G=-Math.atan2(jt,pt),q=oe*(Rt-ut),O=(ut+Rt)*.5,dt=lt[0]+pt*O,At=lt[1]+jt*O;w.addBox(V,q,at+2.2,2.4,dt+v*1.2,W+(at+2.2)*.5,At+N*1.2,G);let Wt=Math.floor(q/11);for(let Ht=0;Ht<=Wt;Ht++){let ae=ut+(Rt-ut)*(Ht/Wt),pe=lt[0]+pt*ae-v*.4,me=lt[1]+jt*ae-N*.4;w.addBox(V,1.8,16,1.1,pe,W+2,me,G)}w.addBox(Y,q,1.8,K,dt+v*(K*.5),W+at+.9,At+N*(K*.5),G),w.addBox(j,q,.9,1.2,dt+v*(K-.5),W+at+2,At+N*(K-.5),G);let qt=[lt[0]+pt*ut+v*1.2,lt[1]+jt*ut+N*1.2],$t=[lt[0]+pt*Rt+v*1.2,lt[1]+jt*Rt+N*1.2];mt(P,qt,$t,W+at+2.9,3.6,0);let te=Math.floor(q/7.2);for(let Ht=1;Ht<te;Ht++){let ae=ut+(Rt-ut)*(Ht/te),pe=lt[0]+pt*ae,me=lt[1]+jt*ae;F.push([pe+v*(K*.52),W,me+N*(K*.52)]),F.push([pe+v*(K-1.4),W,me+N*(K-1.4)])}},x=Nt("Herod Temple Mount Platform & Porticoes",-19,70,!1),w=new Ot,P=[],F=[],H=new _g;H.moveTo(ct[0],-ct[1]),H.lineTo(yt[0],-yt[1]),H.lineTo(R[0],-R[1]),H.lineTo(kt[0],-kt[1]),H.closePath();let X=new mg(H,{depth:62,bevelEnabled:!1});X.rotateX(-Math.PI/2),X.translate(0,W-62,0);let et=new Vr(X,V);et.castShadow=!0,et.receiveShadow=!0,x.add(et);let J=new Mg(H);J.rotateX(-Math.PI/2),J.translate(0,W+.08,0);let _t=J.attributes.uv,xt=J.attributes.position;for(let lt=0;lt<xt.count;lt++)_t.setXY(lt,xt.getX(lt)*.008,xt.getZ(lt)*.008);let gt=new Vr(J,ot);gt.receiveShadow=!0,x.add(gt),C(ct,yt,16,12.5,.25,.99),C(yt,R,18,13,.01,.92),C(kt,ct,16,12.5,.08,.86);{let lt=R,St=kt,K=St[0]-lt[0],at=St[1]-lt[1],ut=Math.hypot(K,at),Rt=-at/ut,pt=K/ut,jt=-Math.atan2(at,K),oe=(lt[0]+St[0])*.5,fe=(lt[1]+St[1])*.5,v=ut-4;w.addBox(V,v,16,2.8,oe+Rt*1.4,W+8,fe+pt*1.4,jt),mt(P,[lt[0]+Rt*1.4,lt[1]+pt*1.4],[St[0]+Rt*1.4,St[1]+pt*1.4],W+16.8,3.8,0),w.addBox(Lt,v,1.8,10,oe+Rt*6,W+15.5,fe+pt*6,jt),w.addBox(Lt,v,1.8,10,oe+Rt*29,W+15.5,fe+pt*29,jt),w.addBox(j,v-4,8.5,13.5,oe+Rt*17.5,W+19.5,fe+pt*17.5,jt);for(let G=-14;G<=14;G++){let q=oe+K/ut*(G*8.5)+Rt*24.3,O=fe+at/ut*(G*8.5)+pt*24.3;w.addBox(it,3,3.6,.5,q,W+20,O,jt)}w.addBox(Lt,v,1.4,8.6,oe+Rt*14,W+25,fe+pt*14,jt,.34,0),w.addBox(Lt,v,1.4,8.6,oe+Rt*21,W+25,fe+pt*21,jt,-.34,0),w.addBox(Gt,v,.8,.9,oe+Rt*17.5,W+26.5,fe+pt*17.5,jt);for(let G of[.01,.99]){let q=lt[0]+K*G+Rt*17.5,O=lt[1]+at*G+pt*17.5;w.addBox(j,2.6,24,32,q,W+12,O,jt)}let N=34;for(let G=1;G<N;G++){let q=G/N,O=lt[0]+K*q,dt=lt[1]+at*q;F.push([O+Rt*11,W,dt+pt*11]),F.push([O+Rt*24,W,dt+pt*24]),F.push([O+Rt*33,W,dt+pt*33])}}{let lt=kt[0]-1.5,St=kt[1]-14,K=h(lt-14,St);w.addBox(V,16,4.5,14,lt-8,W-3,St),w.addBox(V,6,Math.max(20,W-K+6),15,lt-16,(W+K)*.5-3,St);for(let at=0;at<10;at++){let ut=W-4-at*2.2,Rt=St+10+at*4.5,pt=h(lt-16,Rt),jt=Math.max(4,ut-pt+4);w.addBox(V,11,jt,4.8,lt-16,ut-jt*.5,Rt)}}{for(let lt=0;lt<5;lt++){let St=-128-lt*24,K=h(St,42),at=Math.max(8,W-2-K+6);w.addBox(V,7,at,12,St,W-2-at*.5,42),w.addBox(Y,24,3.2,13,St+10,W-2.2,42)}w.addBox(j,120,1.4,1,-178,W-.1,36),w.addBox(j,120,1.4,1,-178,W-.1,48)}{w.addBox(it,6.5,9,2.5,-12-4.5,W-12,230),w.addBox(it,6.5,9,2.5,-12+4.5,W-12,230);for(let lt=0;lt<8;lt++){let St=W-16.5-lt*1.4;w.addBox(j,44,1.6,3.2,-12,St,233+lt*2.8)}for(let lt=-1;lt<=1;lt++)w.addBox(it,5.2,8.5,2.5,76+lt*7.2,W-12,227);for(let lt=0;lt<8;lt++){let St=W-16.5-lt*1.4;w.addBox(j,34,1.6,3.2,76,St,230+lt*2.8)}}w.addBox(j,4,16,18,181,W+4,-8),w.addBox(it,4.4,9,6.5,180+1.2,W+1,-8),w.addBox(Gt,4.6,1.2,18.5,180+1.2,W+11.5,-8),Tt(x,F,.72,.62,12.2,!0),Kt(x,P,Y,1.7,1.6,1.1),w.buildInto(x)}{let C=Nt("Antonia Fortress",-35,70,!1),x=new Ot,w=[],P=ct[0]+32,F=ct[1]-6,H=W+6;x.addBox(V,92,42,54,P,H-21,F),x.addBox(ot,82,.5,44,P,H+.3,F),x.addBox(V,90,14,5,P,H+7,F-24),x.addBox(V,90,14,5,P,H+7,F+24),x.addBox(V,5,14,50,P-42.5,H+7,F),x.addBox(V,5,14,50,P+42.5,H+7,F);let X=[[P-41,F-23,14,24],[P+41,F-23,14,24],[P-41,F+23,14,24],[P+41,F+23,16,36]];for(let[et,J,_t,xt]of X){x.addBox(V,_t,xt,_t,et,H+xt*.5,J),x.addBox(Y,_t+1.2,1.4,_t+1.2,et,H+xt+.5,J);let gt=_t*.5;mt(w,[et-gt,J-gt],[et+gt,J-gt],H+xt+1.8,3),mt(w,[et-gt,J+gt],[et+gt,J+gt],H+xt+1.8,3),mt(w,[et-gt,J-gt],[et-gt,J+gt],H+xt+1.8,3),mt(w,[et+gt,J-gt],[et+gt,J+gt],H+xt+1.8,3)}mt(w,[P-34,F-24],[P+34,F-24],H+14.8,3.5),mt(w,[P-34,F+24],[P+34,F+24],H+14.8,3.5),Kt(C,w,Y,1.5,1.4,1),x.buildInto(C)}var T=new lg(32,W+12.5,0);{let C=Nt("Herod Sanctuary & Inner Courts",-18,70,!1),x=new Ot,w=[],P=[],F=[],H=W+4.8,X=W+2.6,et=-66,J=118,_t=47;x.addBox(j,174,2.4,86,26,W+1.2,0),x.addBox(ot,172,.3,84,26,W+2.5,0);let xt=1.9;x.addBox(j,J-et,xt,.9,(et+J)*.5,W+xt*.5,-_t),x.addBox(j,J-et,xt,.9,(et+J)*.5,W+xt*.5,_t),x.addBox(j,.9,xt,_t*2,et,W+xt*.5,0),x.addBox(j,.9,xt,_t-10,J,W+xt*.5,-57*.5),x.addBox(j,.9,xt,_t-10,J,W+xt*.5,(_t+10)*.5);for(let K=0;K<5;K++)x.addBox(j,2.2,.55*(K+1),22,114-K*1.6,W+.275*(K+1),0);x.addBox(ot,108,2.3,72,-2,X+1.15,0);let gt=12.5;x.addBox(j,162,gt,3.2,25,X+gt*.5,-36),x.addBox(j,162,gt,3.2,25,X+gt*.5,36),x.addBox(j,3.2,gt,74,-56,X+gt*.5,0),x.addBox(j,3.2,gt,29,106,X+gt*.5,-21.5),x.addBox(j,3.2,gt,29,106,X+gt*.5,21.5),x.addBox(j,3,gt,28,52,X+gt*.5,-22),x.addBox(j,3,gt,28,52,X+gt*.5,22);for(let K=-44;K<=94;K+=12)if(!(Math.abs(K-52)<5))for(let at of[-1,1])x.addBox(j,2.4,9.5,2.2,K,X+4.75,at*38.4),x.addBox(j,2.4,5.5,1.8,K,X+2.75,at*40.2);let lt=[[106,-36,11,20],[106,36,11,20],[52,-36,12,21],[52,36,12,21],[-56,-36,11,19],[-56,36,11,19]];for(let[K,at,ut,Rt]of lt){x.addBox(j,ut,Rt,ut,K,X+Rt*.5,at),x.addBox(Q,ut+.8,1,ut+.8,K,X+Rt+.4,at),x.addBox(it,1.4,2.4,ut+.4,K,X+Rt-4.5,at),x.addBox(it,ut+.4,2.4,1.4,K,X+Rt-4.5,at);let pt=ut*.5;mt(w,[K-pt,at-pt],[K+pt,at-pt],X+Rt+1.5,2.4),mt(w,[K-pt,at+pt],[K+pt,at+pt],X+Rt+1.5,2.4),mt(w,[K-pt,at-pt],[K-pt,at+pt],X+Rt+1.5,2.4),mt(w,[K+pt,at-pt],[K+pt,at+pt],X+Rt+1.5,2.4)}mt(w,[-50,-36],[46,-36],X+gt+.7,3),mt(w,[58,-36],[100,-36],X+gt+.7,3),mt(w,[-50,36],[46,36],X+gt+.7,3),mt(w,[58,36],[100,36],X+gt+.7,3),mt(w,[-56,-30],[-56,30],X+gt+.7,3),mt(w,[106,-30],[106,-8],X+gt+.7,3),mt(w,[106,8],[106,30],X+gt+.7,3),x.addBox(Q,5.2,16.5,15,106,X+8.25,0),x.addBox(Gt,5.6,1,15.6,106,X+15.8,0),x.addBox(it,5.5,9.5,7.2,106,X+4.75,0),x.addBox(Gt,.6,8.8,3,109,X+4.5,-1.75),x.addBox(Gt,.6,8.8,3,109,X+4.5,1.75);let St=[[94,-24],[94,24],[64,-24],[64,24]];for(let[K,at]of St){let ut=at<0?1:-1,Rt=K>79?-1:1;x.addBox(j,17,9.2,1.5,K,X+4.6,at+ut*8.5),x.addBox(j,1.5,9.2,17,K+Rt*8.5,X+4.6,at),x.addBox(Y,15.5,1.1,5.2,K,X+8.75,at+ut*5.6);for(let pt=-1;pt<=1;pt++)F.push([K+pt*4.5,X,at+ut*4.2])}x.addBox(Q,6,18,17,52,X+9,0),x.addBox(Gt,6.4,1.1,17.8,52,X+17.2,0),x.addBox(it,6.3,10.5,7.8,52,H+4.2,0),x.addBox(Gt,.6,9.6,3.2,55.45,H+4.2,-1.85),x.addBox(Gt,.6,9.6,3.2,55.45,H+4.2,1.85);for(let K=0;K<8;K++){let at=6.5+K*1.15,ut=(8-K)*(2.25/8),Rt=new Zi(at,at,ut,20,1,!1,0,Math.PI);Rt.translate(54.8,X+ut*.5,0),x.add(Q,Rt)}x.addBox(Y,96,1.4,7.5,-2,H+8.5,-31),x.addBox(Y,96,1.4,7.5,-2,H+8.5,31);for(let K=-46;K<=42;K+=6.5)F.push([K,H,-28]),F.push([K,H,28]);{x.addBox(j,15.5,1.2,15.5,32,H+.6,0),x.addBox(j,13.5,2.4,13.5,32,H+2.4,0),x.addBox(j,11.5,1.6,11.5,32,H+4.4,0),x.addBox(bt,7.5,.5,7.5,32,H+5.3,0);for(let K of[-5.1,5.1])for(let at of[-5.1,5.1])x.addBox(j,1.2,1.2,1.2,32+K,H+5.8,0+at);for(let K=0;K<10;K++){let at=4.8*(1-K/10);x.addBox(j,5.2,at,1.8,32,H+at*.5,0+8.2+K*1.6)}T.set(32,H+6,0),x.addCyl(j,1.4,1.8,1.4,12,20,H+.7,10.5),x.addCyl(ue,2.4,1.5,1.5,14,20,H+2.1,10.5)}{let K=H+5.5;x.addBox(Q,62,5.5,56,-18,H+5.5*.5,0);for(let dt=0;dt<6;dt++){let At=5.5*(1-dt/6);x.addBox(Q,1.8,At,28,13.8+dt*1.6,H+At*.5,0)}let at=4,ut=12,Rt=50,pt=50;x.addBox(Q,ut,Rt,pt,at,K+Rt*.5,0);let jt=[-21.5,-11.5,11.5,21.5];for(let dt of jt)x.addCyl(Q,1.65,1.85,41,14,at+ut*.5+.6,K+20.5,dt),x.addBox(j,4.4,2,4.4,at+ut*.5+.4,K+1,dt),x.addCyl(Gt,2.6,1.7,2.8,12,at+ut*.5+.6,K+41.8,dt);x.addBox(Gt,ut+1.8,2.2,pt+1.8,at,K+44.2,0),x.addBox(Q,ut+2.8,2.8,pt+2.8,at,K+47,0),x.addBox(Gt,ut+3.2,1.2,pt+3.2,at,K+49.4,0);let oe=at+ut*.5;x.addBox(j,2.4,26.5,17.5,oe+.4,K+13.25,0),x.addBox(it,2.8,22.5,12.2,oe+.7,K+11.25,0),x.addBox(Gt,.6,13.5,3.8,oe+2.25,K+6.75,-2.15),x.addBox(Gt,.6,13.5,3.8,oe+2.25,K+6.75,2.15),x.addBox(Gt,.6,1.4,8.8,oe+2.25,K+14.2,0),x.addBox(Gt,1.8,1.6,13.8,oe+1.3,K+22.8,0),x.addBox(Gt,1.6,1.4,8.2,oe+1.4,K+20.8,0);let fe=-20,v=36,N=45,G=28;x.addBox(Q,v,N,G,fe,K+N*.5,0),x.addBox(Gt,v+1.2,1.4,G+1.2,fe,K+N-1.2,0),x.addBox(j,38,24,38,-21,K+12,0);let q=K+Rt+1.4;mt(P,[at-ut*.5,-pt*.5],[at+ut*.5,-pt*.5],q,3),mt(P,[at-ut*.5,pt*.5],[at+ut*.5,pt*.5],q,3),mt(P,[at+ut*.5,-pt*.5],[at+ut*.5,pt*.5],q,3),mt(P,[at-ut*.5,-pt*.5],[at-ut*.5,pt*.5],q,3);let O=K+N+1.2;mt(P,[fe-v*.5,-G*.5],[fe+v*.5,-G*.5],O,3.4),mt(P,[fe-v*.5,G*.5],[fe+v*.5,G*.5],O,3.4),mt(P,[fe-v*.5,-G*.5],[fe-v*.5,G*.5],O,3.4)}Tt(C,F,.55,.48,8.2,!0),Kt(C,w,j,1.35,1.35,.9),Kt(C,P,Gt,1.1,2.5,.7),x.buildInto(C)}function _(C,x,w=11.5,P=3.2,F=95){let H=new Ot,X=[];for(let et=0;et<x.length-1;et++){let J=x[et],_t=x[et+1],xt=_t[0]-J[0],gt=_t[1]-J[1],lt=Math.hypot(xt,gt),St=-Math.atan2(gt,xt),K=Math.max(1,Math.ceil(lt/30));for(let ut=0;ut<K;ut++){let Rt=ut/K,pt=(ut+1)/K,jt=J[0]+xt*Rt,oe=J[1]+gt*Rt,fe=J[0]+xt*pt,v=J[1]+gt*pt,N=(jt+fe)*.5,G=(oe+v)*.5,q=h(jt,oe),O=h(fe,v),dt=Math.max(q,O)+w,At=Math.min(q,O)-10,Wt=dt-At;H.addBox(tt,lt/K+.8,Wt,P,N,(dt+At)*.5,G,St),mt(X,[jt,oe],[fe,v],dt+.7,4.2)}let at=Math.max(1,Math.floor(lt/F));for(let ut=0;ut<at;ut++){let Rt=ut/at,pt=J[0]+xt*Rt,jt=J[1]+gt*Rt,oe=h(pt,jt),fe=w+7.5;H.addBox(tt,8.5,fe+10,8.5,pt,oe+(fe-10)*.5,jt,St),H.addBox(Y,9.2,1,9.2,pt,oe+fe+.4,jt,St)}}Kt(C,X,Y,1.6,1.4,1),H.buildInto(C)}var Z=[[-116,42],[-280,75],[-470,125],[-645,175],[-675,360],[-655,580],[-580,745],[-410,835],[-190,860],[-30,870],[45,845],[95,680],[118,495],[148,340],[176,224]];{let C=Nt("First Wall (Hasmonean)",-140,70,!1);_(C,Z,11.5,3.4,95)}var st=[[-495,130],[-515,-45],[-440,-195],[-290,-255],[-145,-248]];{let C=Nt("Second Wall",-30,70,!0);_(C,st,10.5,3,90)}var ft=[[-645,175],[-675,-90],[-590,-340],[-360,-490],[-60,-525],[195,-440],[210,-265],[184,-249]];{let C=Nt("Third Wall (Agrippa I, approx.)",41,70,!0);_(C,ft,11,3.2,110)}{let C=Nt("Herod's Palace & 3 Towers",-23,70,!1),x=new Ot,w=[],P=[],F=-595,H=295,X=h(F,H)+2;x.addBox(V,118,22,200,F,X-11,H),x.addBox(ot,114,.4,196,F,X+.2,H);for(let J of[H-66,H+66]){x.addBox(j,94,13,38,F+4,X+6.5,J),x.addBox(Lt,97,2.2,21,F+4,X+14.5,J-9.5,0,.28,0),x.addBox(Lt,97,2.2,21,F+4,X+14.5,J+9.5,0,-.28,0);let _t=J<H?J+22:J-22;for(let xt=-4;xt<=4;xt++)w.push([F+4+xt*9.5,X,_t])}x.addBox(vt,42,.5,62,F+6,X+.4,H),x.addBox(j,46,.9,2.2,F+6,X+.5,H-32),x.addBox(j,46,.9,2.2,F+6,X+.5,H+32);let et=[{x:-632,z:186,w:20,h:42},{x:-582,z:178,w:16,h:33},{x:-544,z:196,w:14,h:27}];for(let J of et){let _t=h(J.x,J.z);x.addBox(V,J.w,J.h*.6+10,J.w,J.x,_t+(J.h*.6-10)*.5,J.z),x.addBox(j,J.w-2.2,J.h*.4,J.w-2.2,J.x,_t+J.h*.8,J.z),x.addBox(Y,J.w-1.2,1.3,J.w-1.2,J.x,_t+J.h+.4,J.z);let xt=(J.w-2)*.5;mt(P,[J.x-xt,J.z-xt],[J.x+xt,J.z-xt],_t+J.h+1.7,3.2),mt(P,[J.x-xt,J.z+xt],[J.x+xt,J.z+xt],_t+J.h+1.7,3.2)}Tt(C,w,.55,.48,9.5,!1),Kt(C,P,Y,1.5,1.5,1),x.buildInto(C)}{let C=Nt("Hasmonean Palace (approx.)",-130,70,!0),x=new Ot,w=-285,P=132,F=h(w,P)+1;x.addBox(V,64,16,54,w,F-8,P),x.addBox(j,58,11,14,w,F+5.5,P-17),x.addBox(j,58,11,14,w,F+5.5,P+17),x.addBox(j,14,11,48,w-22,F+5.5,P),x.addBox(Lt,60,2,15,w,F+11.8,P-17),x.addBox(Lt,60,2,15,w,F+11.8,P+17),x.addBox(Lt,15,2,50,w-22,F+11.8,P),x.addBox(ot,42,.4,24,w+6,F+.3,P),x.buildInto(C)}{let C=Nt("Pool of Siloam",-700,70,!1),x=new Ot,w=-28,P=828,F=h(w,P)+1;x.addBox(Y,62,10,52,w,F-5,P),x.addBox(vt,48,.5,38,w,F+.2,P),x.addBox(j,56,1.5,4,w,F+.8,P-21),x.addBox(j,56,1.5,4,w,F+.8,P+21),x.addBox(j,4,1.5,46,w-26,F+.8,P),x.addBox(j,4,1.5,46,w+26,F+.8,P),x.buildInto(C)}{let C=Nt("Pool of Bethesda",-200,70,!1),x=new Ot,w=66,P=-366,F=h(w,P)+1;x.addBox(Y,78,12,92,w,F-6,P),x.addBox(vt,58,.5,34,w,F+.2,P-22),x.addBox(vt,58,.5,34,w,F+.2,P+22),x.addBox(j,64,3.2,8,w,F+1.6,P),x.addBox(Lt,64,1.2,7,w,F+7.5,P),x.buildInto(C)}{let C=Nt("Struthion Pool",-35,70,!1),x=new Ot,w=-180,P=-244,F=h(w,P)+1;x.addBox(Y,42,8,22,w,F-4,P),x.addBox(vt,34,.4,14,w,F+.2,P),x.buildInto(C)}{let C=Nt("Siloam–Temple Mount Stepped Street",30,70,!1),x=new Ot,w=[[-28,795],[-55,650],[-82,495],[-108,355],[-118,248]];for(let P=0;P<w.length-1;P++){let F=w[P],H=w[P+1],X=H[0]-F[0],et=H[1]-F[1],J=Math.hypot(X,et),_t=-Math.atan2(et,X),xt=Math.ceil(J/9);for(let gt=0;gt<xt;gt++){let lt=(gt+.5)/xt,St=F[0]+X*lt,K=F[1]+et*lt,at=h(St,K);x.addBox(j,J/xt+.5,2.2,9.5,St,at+.2,K,_t)}}x.buildInto(C,!1,!0)}{let C=Nt("City Street Grid",-140,70,!0),x=new Ot,w=[[[-220,42],[-480,120],[-540,260]],[[-370,130],[-360,420],[-330,740]],[[-530,450],[-210,430]],[[35,280],[45,520],[18,780]]];for(let P of w)for(let F=0;F<P.length-1;F++){let H=P[F],X=P[F+1],et=X[0]-H[0],J=X[1]-H[1],_t=Math.hypot(et,J),xt=-Math.atan2(J,et),gt=Math.ceil(_t/14);for(let lt=0;lt<gt;lt++){let St=(lt+.5)/gt,K=H[0]+et*St,at=H[1]+J*St;x.addBox(Xt,_t/gt+.6,1.4,7.5,K,h(K,at)-.1,at,xt)}}x.buildInto(C,!1,!0)}var rt=2027;function Ct(){return rt=rt*16807%2147483647,(rt-1)/2147483646}function Pt(C,x,w,P){let F=P[0]-w[0],H=P[1]-w[1],X=F*F+H*H||1,et=Math.max(0,Math.min(1,((C-w[0])*F+(x-w[1])*H)/X));return Math.hypot(C-(w[0]+et*F),x-(w[1]+et*H))}function Bt(C,x){return!(C>-155&&C<210&&x>-278&&x<260||C>-665&&C<-520&&x>155&&x<415||C>-330&&C<-240&&x>95&&x<170||Math.hypot(C+28,x-828)<48||Math.hypot(C-66,x+366)<62||Math.hypot(C+180,x+244)<34||Pt(C,x,[-28,795],[-118,248])<15||Pt(C,x,[-370,130],[-330,740])<13)}function ne(C,x,w,P){let F=[],H=[],X=[],et=new Gr,J=9999,_t=-9999,xt=9999,gt=-9999;for(let K of x)K[0]<J&&(J=K[0]),K[0]>_t&&(_t=K[0]),K[1]<xt&&(xt=K[1]),K[1]>gt&&(gt=K[1]);let lt=0,St=0;for(;lt<w&&St<w*8;){St++;let K=J+Ct()*(_t-J),at=xt+Ct()*(gt-xt);if(!Ft(K,at,x)||!Bt(K,at))continue;let ut=h(K,at),Rt=P.minW+Ct()*(P.maxW-P.minW),pt=P.minW+Ct()*(P.maxW-P.minW),jt=P.minH+Ct()*(P.maxH-P.minH),oe=Math.floor(Ct()*4)*Math.PI*.5+(Ct()-.5)*.14;Ct()<P.redRoofProb?(H.push([K,ut+jt*.5-2,at,Rt,jt+4,pt,oe]),X.push([K,ut+jt+1.4,at,Rt*1.07,2.8,pt*1.07,oe])):F.push([K,ut+jt*.5-2,at,Rt,jt+4,pt,oe]),lt++}if(F.length){let K=new Ki(1,1,1),at=new an(K,P.matFlat||wt,F.length);at.castShadow=!0,at.receiveShadow=!0,F.forEach((ut,Rt)=>{et.position.set(ut[0],ut[1],ut[2]),et.rotation.set(0,ut[6],0),et.scale.set(ut[3],ut[4],ut[5]),et.updateMatrix(),at.setMatrixAt(Rt,et.matrix)}),C.add(at)}if(H.length){let K=new Ki(1,1,1),at=new an(K,Ut,H.length);at.castShadow=!0,at.receiveShadow=!0;let ut=new fl(.74,1,4);ut.rotateY(Math.PI*.25);let Rt=new an(ut,Lt,X.length);Rt.castShadow=!0,Rt.receiveShadow=!0,H.forEach((pt,jt)=>{et.position.set(pt[0],pt[1],pt[2]),et.rotation.set(0,pt[6],0),et.scale.set(pt[3],pt[4],pt[5]),et.updateMatrix(),at.setMatrixAt(jt,et.matrix)}),X.forEach((pt,jt)=>{et.position.set(pt[0],pt[1],pt[2]),et.rotation.set(0,pt[6],0),et.scale.set(pt[3],pt[4],pt[5]),et.updateMatrix(),Rt.setMatrixAt(jt,et.matrix)}),C.add(at,Rt)}}var Mt=[[-635,190],[-470,140],[-145,70],[-135,340],[-160,770],[-410,815],[-565,725],[-640,560],[-655,360]];{let C=Nt("Upper City (Western Hill)",-140,70,!1);ne(C,Mt,580,{minW:11,maxW:22,minH:6.5,maxH:12.5,redRoofProb:.42,matFlat:Ut})}var zt=[[-110,255],[160,245],[135,360],[105,510],[80,680],[35,830],[-65,835],[-140,650],[-125,420]];{let C=Nt("Lower City & City of David",-1e3,70,!1);ne(C,zt,460,{minW:8,maxW:15,minH:5,maxH:9,redRoofProb:.08,matFlat:wt})}var Jt=[[-485,125],[-500,-40],[-430,-180],[-290,-240],[-150,-230],[-155,40]];{let C=Nt("Northern Quarter (Second Wall)",-30,70,!0);ne(C,Jt,220,{minW:9,maxW:16,minH:5.5,maxH:9.5,redRoofProb:.18,matFlat:wt})}var Qt=[[-630,140],[-655,-80],[-575,-320],[-355,-470],[-65,-505],[180,-425],[190,-270],[-135,-260],[-440,-205],[-525,-40],[-510,140]];{let C=Nt("Bezetha / New City (Third Wall, approx.)",41,70,!0);ne(C,Qt,220,{minW:9,maxW:17,minH:5,maxH:8.5,redRoofProb:.12,matFlat:wt})}function Vt(){let C=[],x=[],w=new Gr;for(let lt=0;lt<950;lt++){let St=-980+Ct()*1850,K=-750+Ct()*1850;if(St>-145&&St<200&&K>-268&&K<250||(Ft(St,K,Mt)||Ft(St,K,zt))&&Ct()<.88)continue;let at=h(St,K),ut=.75+Ct()*.75;Ct()<.28?x.push([St,at,K,ut]):C.push([St,at,K,ut])}let P=new xg(3.4,1);P.scale(.95,.66,.95),P.translate(0,7.6,0);let F=new Te({color:6056771,roughness:.92}),H=new an(P,F,C.length);H.castShadow=!p;let X=new Zi(.34,.52,6.6,5);X.translate(0,3.3,0);let et=new Te({color:6179124,roughness:.95}),J=new an(X,et,C.length);C.forEach((lt,St)=>{w.position.set(lt[0],lt[1],lt[2]),w.rotation.set(0,Ct()*6.28,0),w.scale.setScalar(lt[3]),w.updateMatrix(),H.setMatrixAt(St,w.matrix),J.setMatrixAt(St,w.matrix)}),S.add(H,J);let _t=new fl(1.8,11.5,6);_t.translate(0,6,0);let xt=new Te({color:3689262,roughness:.9}),gt=new an(_t,xt,x.length);gt.castShadow=!p,x.forEach((lt,St)=>{w.position.set(lt[0],lt[1],lt[2]),w.rotation.set(0,0,0),w.scale.setScalar(lt[3]),w.updateMatrix(),gt.setMatrixAt(St,w.matrix)}),S.add(gt)}Vt();var se=new dl;S.add(se);var ee=[];{let C=document.createElement("canvas");C.width=128,C.height=128;let x=C.getContext("2d"),w=x.createRadialGradient(64,64,4,64,64,60);w.addColorStop(0,"rgba(248, 242, 232, 0.52)"),w.addColorStop(.5,"rgba(232, 224, 212, 0.22)"),w.addColorStop(1,"rgba(220, 212, 200, 0.0)"),x.fillStyle=w,x.fillRect(0,0,128,128);let P=new Ji(C);P.colorSpace=Mi;for(let F=0;F<14;F++){let H=new Sg({map:P,transparent:!0,depthWrite:!1,opacity:.45}),X=new ug(H);X.userData={phase:F/14,driftX:(Ct()-.5)*6,driftZ:(Ct()-.5)*6},se.add(X),ee.push(X)}}function _e(C){let x=z<=69;if(se.visible=x,!!x)for(let w of ee){let P=(w.userData.phase+C*.085)%1;w.position.set(T.x+P*14+Math.sin(P*5+w.userData.phase*6)*2.5,T.y+P*52,T.z+P*w.userData.driftZ);let F=3.5+P*13.5;w.scale.set(F,F,1),w.material.opacity=Math.sin(P*Math.PI)*.34}}var z=44;function Dt(C){z=C;for(var x of Yt)x.group.visible=C>=x.startYear&&C<=x.endYear}function nt(C){var x=C/100,w=54-x*35,P=112+x*134,F=w*Math.PI/180,H=P*Math.PI/180,X=1200,et=Math.sin(H)*Math.cos(F)*X,J=Math.sin(F)*X,_t=Math.cos(H)*Math.cos(F)*X;f.position.set(et,J+120,_t),f.color.copy(new tn(16775403).lerp(new tn(16758118),x*.9)),f.intensity=2.1+Math.sin((1-x*.5)*Math.PI*.5)*.65,m.color.copy(new tn(16774628).lerp(new tn(16764832),x)),m.groundColor.copy(new tn(8221282).lerp(new tn(7032892),x))}function ht(C){_e(C)}{const C=Nt("Great Bridge (Wilson's Arch)",-20,70,!1),x=new Ot,[w,P]=a(35.2325,31.7767),[F,H]=a(35.2344,31.7767),X=W+.6,et=(w+F)/2,J=(P+H)/2,_t=Math.abs(F-w);x.addBox(V,_t,2.6,11,et,X,J),x.addBox(Y,_t,1.1,1.4,et,X+1.85,J-5),x.addBox(Y,_t,1.1,1.4,et,X+1.85,J+5);const xt=3;for(let gt=0;gt<=xt;gt++){const lt=w+(F-w)*(gt/xt),St=h(lt,J),K=Math.max(6,X-1.3-St);x.addBox(V,7,K,12,lt,St+K/2,J)}for(let gt=0;gt<xt;gt++){const lt=w+(F-w)*((gt+.5)/xt),St=Math.abs(F-w)/xt/2-3.5,K=X-St-1.2;for(let at=0;at<=8;at++){const ut=Math.PI*(at/8);x.addBox(V,3.4,1.6,10.5,lt+Math.cos(ut)*St,K+Math.sin(ut)*St,J,0,0,ut+Math.PI/2)}}for(let gt=0;gt<9;gt++){const lt=w-3-gt*4.2;x.addBox(Q,4.4,1.2,9,lt,X-1.6-gt*1.1,J)}x.buildInto(C)}{const C=Nt("Southwestern Staircase & Robinson's Arch",20,70,!1),x=new Ot,[w,P]=a(35.2345,31.7762),F=W-18;for(let H=0;H<60;H++){const X=.3*(H+1);x.addBox(Q,.9,X,26-H*.06,w-2-H*.9,F+X*.5,P)}x.addBox(V,5,13,7,w-2,W-6.5,P),x.addBox(Y,5.6,1.2,7.6,w-2,W+.4,P),x.addBox(V,3.2,9,5,w-16,W-15,P),x.addBox(V,22,2.2,5,w-8,W-4.4,P),x.buildInto(C)}{const C=Nt("Shushan Gate",-19,70,!1),x=new Ot,[w,P]=a(35.23731,31.7789);x.addBox(V,7,15,16,w,W+7.5,P),x.addBox(Y,8.4,1.6,17.4,w,W+15.8,P),x.addBox(it,6.2,8.5,4.6,w-1,W+4.2,P),x.addBox(it,1.2,8.5,5.4,w+2.9,W+4.2,P),x.addBox(Y,3.4,1.1,8.6,w+2.4,W+9,P),x.addBox(Gt,.7,7.6,2.2,w-4,W+4,P-1.6),x.addBox(Gt,.7,7.6,2.2,w-4,W+4,P+1.6);const F=W-6.3;for(let H=0;H<21;H++){const X=.3*(H+1);x.addBox(Q,.9,X,11,w+4+H*.9,F+X*.5,P)}x.buildInto(C)}{const C=Nt("Pool of Israel",-19,70,!1),x=new Ot,[w,P]=a(35.2355,31.7805),F=h(w,P);x.addBox(Y,118,9,74,w,F-4.5,P),x.addBox(vt,104,.6,60,w,F+.35,P),x.addBox(j,122,2.6,6,w,F+1.1,P-37),x.addBox(j,122,2.6,6,w,F+1.1,P+37),x.addBox(j,6,2.6,80,w-58,F+1.1,P),x.addBox(j,6,2.6,80,w+58,F+1.1,P),x.buildInto(C)}{const C=Nt("Herodian Theater (approx.)",-25,70,!0),x=new Ot,[w,P]=a(35.2295,31.7745),F=h(w,P);for(let H=0;H<7;H++){const X=34-H*3.6;for(let et=-3;et<=3;et++){const J=et*.28;x.addBox(Q,6.2,1.5+H*.2,9,w+Math.sin(J)*X,F+1+H*2.1,P+Math.cos(J)*X,J)}}x.addBox(V,22,12,6,w,F+6,P-40),x.addBox(Y,24,1.4,7.4,w,F+12.6,P-40),x.buildInto(C)}{const C=Nt("Adiabene Palaces (approx.)",45,70,!0),x=new Ot,[w,P]=a(35.2352,31.7735),F=h(w,P),H=[[-24,0,26,30],[16,-8,22,26],[2,26,20,22]];for(const[X,et,J,_t]of H)x.addBox(Q,J,_t,J*.86,w+X,F+_t/2,P+et),x.addBox(Y,J+1.6,1.8,J*.86+1.6,w+X,F+_t+.9,P+et),x.addCyl(Lt,J*.18,J*.66,_t*.42,4,w+X,F+_t+1.8+_t*.21,P+et);x.addBox(j,62,3.2,2.2,w,F+1.6,P-30),x.buildInto(C)}{const C=Nt("Tower of Psephinus (approx.)",41,70,!0),x=new Ot,[w,P]=a(35.2298,31.7826),F=h(w,P);x.addBox(V,17,34,17,w,F+17,P),x.addBox(j,15,12,15,w,F+40,P),x.addBox(Y,17.5,1.6,17.5,w,F+46.6,P);for(let H=0;H<4;H++)x.addBox(j,2.2,3,2.2,w-6+H*4,F+48.6,P-6),x.addBox(j,2.2,3,2.2,w-6+H*4,F+48.6,P+6);x.buildInto(C)}{const C=Nt("Approach roads",-140,70,!0),x=new Ot,w=[[[35.2273,31.7785],[35.2225,31.7812],[35.2166,31.7864],[35.2095,31.7925]],[[35.2295,31.7845],[35.2312,31.7912],[35.2332,31.7982],[35.235,31.8055]],[[35.2375,31.779],[35.2432,31.7816],[35.2502,31.7852],[35.2575,31.7892]],[[35.232,31.7705],[35.2292,31.7642],[35.2258,31.7572],[35.2225,31.75]]];for(const P of w)for(let F=0;F<P.length-1;F++){const[H,X]=a(P[F][0],P[F][1]),[et,J]=a(P[F+1][0],P[F+1][1]),_t=et-H,xt=J-X,gt=Math.hypot(_t,xt),lt=-Math.atan2(xt,_t),St=Math.max(1,Math.ceil(gt/12));for(let K=0;K<St;K++){const at=(K+.5)/St,ut=H+_t*at,Rt=X+xt*at;x.addBox(Y,gt/St+1.4,.6,8.5,ut,h(ut,Rt)+.3,Rt,lt)}}x.buildInto(C,!1,!0)}return Dt(44),nt(72),{scene:S,groups:Yt,setYear:Dt,setSun:nt,tick:ht,heightAt:h,toMeters:a,platformTop:W,smokeOrigin:typeof T=="object"&&T?{x:T.x,y:T.y,z:T.z}:null}}const lr="city3d-jerusalem-model",wg="Hierosolyma",Ag=[35.2354,31.7781],$r=70,Rg=13,gl=[35.2355,31.7765],Cg=.001,Pg=["city3d-landmarks","city3d-open","city3d-track","city3d-outline-fill","city3d-outline","city3d-trees"],Lg=["city3d-simulated","city3d-ruin-footprints","city3d-buried-site","city3d-ruins"],ts=i=>`${i}:${wg}`;function Da(i){window.dispatchEvent(new CustomEvent("jerusalem-model-status",{detail:i}))}function Dg(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}const Ia=.088,xl=new WeakSet,hc=.055;function _l(i,t){const e={h:0,s:0,l:0};i.getHSL(e);let n=t-e.h;n>.5&&(n-=1),n<-.5&&(n+=1),i.setHSL((e.h+n*.7+1)%1,e.s*.72,e.l)}const vl=new WeakSet;function Ig(i,t,e){const n=Math.max(i,t,e),r=Math.min(i,t,e),s=(n+r)/2;if(n===r)return[0,0,s];const a=n-r,o=s>.5?a/(2-n-r):a/(n+r);return[n===i?((t-e)/a+(t<e?6:0))/6:n===t?((e-i)/a+2)/6:((i-t)/a+4)/6,o,s]}function Ug(i,t,e){if(t===0){const a=Math.round(e*255);return[a,a,a]}const n=e<.5?e*(1+t):e+t-e*t,r=2*e-n,s=a=>{let o=a;return o<0&&(o+=1),o>1&&(o-=1),o<1/6?r+(n-r)*6*o:o<1/2?n:o<2/3?r+(n-r)*(2/3-o)*6:r};return[Math.round(s(i+1/3)*255),Math.round(s(i)*255),Math.round(s(i-1/3)*255)]}function Ng(i,t){let n=(i<.045||i>.965?hc:Ia)-i;return n>.5&&(n-=1),n<-.5&&(n+=1),[(i+n*.7+1)%1,Math.min(t*.75,.5)]}function Fg(i){if(vl.has(i))return;vl.add(i);const t=i.image,e=t&&"width"in t?Number(t.width):0,n=t&&"height"in t?Number(t.height):0;if(!e||!n)return;const r=document.createElement("canvas");r.width=e,r.height=n;const s=r.getContext("2d");if(!s)return;s.drawImage(t,0,0);let a;try{a=s.getImageData(0,0,e,n)}catch{return}const o=a.data;for(let l=0;l<o.length;l+=4){if(o[l+3]===0)continue;const[c,u,d]=Ig(o[l]/255,o[l+1]/255,o[l+2]/255);if(u<.02)continue;const[h,p]=Ng(c,u),[g,S,m]=Ug(h,p,d);o[l]=g,o[l+1]=S,o[l+2]=m}s.putImageData(a,0,0),i.image=r,i.needsUpdate=!0}const Ml=new WeakSet;function Og(i){if(Ml.has(i))return;Ml.add(i);const t=i.getIndex();if(t){const e=t.array;for(let n=0;n+2<e.length;n+=3){const r=e[n+1];e[n+1]=e[n+2],e[n+2]=r}t.needsUpdate=!0;return}for(const e of Object.keys(i.attributes)){const n=i.attributes[e],r=n.itemSize,s=n.array;for(let a=0;a+2<n.count;a+=3)for(let o=0;o<r;o++){const l=(a+1)*r+o,c=(a+2)*r+o,u=s[l];s[l]=s[c],s[c]=u}n.needsUpdate=!0}}function Bg(i){i.traverse(t=>{const e=t;!e.isMesh||!e.geometry||Og(e.geometry)})}const zg=240,Hg="Terrain",Vg=new le(12108460);function Gg(i){i.traverse(t=>{const e=t;if(!e.isMesh)return;const n=e.material;if(!n||!n.vertexColors)return;const r=e.geometry,s=r.getAttribute("position"),a=r.getAttribute("color");if(!s||!a||a.itemSize===4)return;let o=1/0,l=-1/0,c=1/0,u=-1/0;for(let h=0;h<s.count;h++){const p=s.getX(h),g=s.getZ(h);p<o&&(o=p),p>l&&(l=p),g<c&&(c=g),g>u&&(u=g)}const d=new Float32Array(s.count*4);for(let h=0;h<s.count;h++){const p=s.getX(h),g=s.getZ(h),S=Math.min(p-o,l-p,g-c,u-g),m=Math.max(0,Math.min(1,S/zg));d[h*4]=a.getX(h),d[h*4+1]=a.getY(h),d[h*4+2]=a.getZ(h),d[h*4+3]=m*m*(3-2*m)}r.setAttribute("color",new Oe(d,4)),n.transparent=!0,n.depthWrite=!0,n.needsUpdate=!0})}function kg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#eef2e6",e.fillRect(0,0,256,256);let n=1301;const r=()=>(n=n*16807%2147483647,(n-1)/2147483646);for(let a=0;a<9e3;a++){const o=r()*256,l=r()*256,c=.7+r()*1.8;e.fillStyle=r()>.5?`rgba(255,252,244,${(.04+r()*.08).toFixed(3)})`:`rgba(92,96,78,${(.04+r()*.09).toFixed(3)})`,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill()}for(let a=0;a<40;a++){const o=r()*256,l=r()*256,c=8+r()*26;e.fillStyle=`rgba(150,168,140,${(.04+r()*.06).toFixed(3)})`,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill()}const s=new nc(t);return s.wrapS=s.wrapT=ir,s.repeat.set(30,30),s.colorSpace=ze,s}function Wg(i){i.traverse(t=>{const e=t;if(!e.isMesh&&!t.isSprite)return;const n=Array.isArray(e.material)?e.material:[e.material];for(const a of n){const o=a;!o||!o.color||(o.metalness??0)>.3||(_l(o.color,o.color.getHSL({h:0,s:0,l:0}).h<.035?hc:Ia),o.map&&Fg(o.map))}const s=e.geometry?.getAttribute?.("color");if(s&&!xl.has(s)){const a=new le,o=e.name===Hg;for(let l=0;l<s.count;l++)a.fromBufferAttribute(s,l),o?(a.lerp(Vg,.72),a.multiplyScalar(.95)):_l(a,Ia),s.setXYZ(l,a.r,a.g,a.b);o&&!e.material.map&&(e.material.map=kg(),e.material.needsUpdate=!0),s.needsUpdate=!0,xl.add(s)}})}class Xg{constructor(t,e){this.map=t,this.year=e}map;id=lr;type="custom";renderingMode="3d";renderer=null;model=null;camera=new Wa;transform=new de;year;startedAt=0;broken=!1;shadowFrames=3;announced=!1;overlay=null;labelNodes=[];onAdd(t,e){const n=new pm({canvas:t.getCanvas(),context:e,antialias:!0});n.autoClear=!1,this.renderer=n;const r=Tg(n);r.setYear(this.year),r.setSun(32),n.toneMappingExposure=1.12,r.scene.traverse(l=>{const c=l;c.isHemisphereLight&&(c.intensity=.62)}),Bg(r.scene),Gg(r.scene);const s=new URLSearchParams(location.search);s.get("jpalette")!=="0"&&Wg(r.scene),s.get("jshadow")==="0"&&(n.shadowMap.enabled=!1),s.get("jenv")==="0"&&(r.scene.environment=null,r.scene.traverse(l=>{const c=l;c.isHemisphereLight&&(c.intensity=.9)})),n.shadowMap.enabled=!1,this.model=r;const a=fc.MercatorCoordinate.fromLngLat(Ag,0),o=a.meterInMercatorCoordinateUnits();this.transform.makeTranslation(a.x,a.y,a.z).multiply(new de().makeScale(o,o,o)).multiply(new de().makeRotationX(Math.PI/2)),this.startedAt=performance.now()/1e3,this.buildLabels()}buildLabels(){const t=this.model,e=this.map.getCanvas().parentElement;if(!t||!e)return;const n=document.createElement("div");n.className="jerusalem-model-labels",n.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2",e.appendChild(n),this.overlay=n;for(const r of dc.get(this.map)??[]){const[s,a]=t.toMeters(r.lng,r.lat),o=-a,l=t.heightAt(s,o)+(r.h??0),c=document.createElement("span");c.textContent=r.name,c.style.cssText="position:absolute;left:0;top:0;display:none;white-space:nowrap;font:600 11px/1.25 'Source Sans 3',system-ui,sans-serif;color:#2b2118;text-shadow:0 0 3px rgba(255,255,255,.9),0 1px 2px rgba(255,255,255,.75);padding:0 2px",n.appendChild(c),this.labelNodes.push({el:c,position:new B(s,l,o),from:r.from??-1/0,until:r.until??1/0})}}placeLabels(){if(!this.overlay)return;const e=this.map.getCanvas(),n=e.clientWidth,r=e.clientHeight,s=new B,a=[...this.labelNodes].sort((l,c)=>c.position.y-l.position.y),o=[];for(const l of a){if(this.year<l.from||this.year>l.until){l.el.style.display="none";continue}if(s.copy(l.position).project(this.camera),s.z>1||s.x<-1.1||s.x>1.1||s.y<-1.1||s.y>1.1){l.el.style.display="none";continue}const c=(s.x*.5+.5)*n,u=(-s.y*.5+.5)*r,d=(l.el.textContent??"").length*3.1+3;if(c<d||c>n-d||u<14||u>r-2){l.el.style.display="none";continue}const h={x0:c-d,x1:c+d,y0:u-13,y1:u+1};if(o.some(g=>h.x0<g.x1&&h.x1>g.x0&&h.y0<g.y1&&h.y1>g.y0)){l.el.style.display="none";continue}o.push(h),l.el.style.display="block",l.el.style.transform=`translate(-50%,-100%) translate(${c.toFixed(1)}px,${u.toFixed(1)}px)`}}render(t,e){const n=this.renderer,r=this.model;if(!n||!r||this.broken||this.map.getZoom()<Rg)return;const s=this.map.transform?.projection?.name;if(s&&s!=="mercator")return;const a=e.defaultProjectionData?.mainMatrix;if(!a)return;const o=performance.now()/1e3-this.startedAt;this.shadowFrames>0&&(n.shadowMap.autoUpdate=!0,this.shadowFrames-=1,this.shadowFrames===0&&(n.shadowMap.autoUpdate=!1));try{r.tick(o);const l=new de().fromArray(a);this.camera.projectionMatrix.copy(l.multiply(this.transform)),this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert(),n.resetState(),n.render(r.scene,this.camera),this.placeLabels();const c=[];r.scene.traverse(u=>{const d=u;d.isLight&&c.push({type:d.type,intensity:d.intensity,color:d.color?.getHexString(),at:d.position.toArray().map(h=>Math.round(h))})}),this.announced||(this.announced=!0,Da("ready")),window.__JERUSALEM_MODEL__={triangles:n.info.render.triangles,calls:n.info.render.calls,year:this.year,toneMapping:n.toneMapping,exposure:n.toneMappingExposure,output:n.outputColorSpace,shadows:n.shadowMap.enabled,env:r.scene.environmentIntensity,lights:c,proj:Array.from(this.camera.projectionMatrix.elements).map(u=>Number(u.toFixed(4)))}}catch(l){this.broken=!0,console.error("Jerusalem model layer stopped",l);return}this.map.triggerRepaint()}setYear(t){this.year=t,this.model?.setYear(t),this.renderer&&(this.renderer.shadowMap.needsUpdate=!0,this.shadowFrames=3),this.map.triggerRepaint()}onRemove(){this.overlay?.remove(),this.overlay=null,this.labelNodes=[];const t=this.model;try{this.dispose(t)}catch(e){console.error("Jerusalem model layer did not dispose cleanly",e)}this.model=null,this.renderer=null}dispose(t){t&&t.scene.traverse(e=>{const n=e;n.geometry?.dispose?.();const r=Array.isArray(n.material)?n.material:n.material?[n.material]:[];for(const s of r){const a=s;a.map?.dispose?.(),a.dispose?.()}}),this.renderer?.renderLists?.dispose?.()}}const tr=new WeakMap,qg=["city3d-labels","city3d-labels-clamped","city3d-gate-labels"],dc=new WeakMap;function Qg(i,t){dc.set(i,t)}const Yg=.62,yl=new WeakMap;function Zg(i,t){let e=yl.get(i);e||yl.set(i,e=new globalThis.Map);for(const n of qg){const r=ts(n),s=i.getLayer(r);if(s){if(t){const a=s.layout?.["text-size"];if(e.has(r))continue;e.set(r,a??12),i.setLayoutProperty(r,"text-size",["*",Yg,e.get(r)])}else e.has(r)&&(i.setLayoutProperty(r,"text-size",e.get(r)),e.delete(r));i.setLayoutProperty(r,"visibility",t?"none":"visible")}}}function Ua(i,t,e=$r){for(const s of Pg){const a=ts(s);i.getLayer(a)&&i.setLayoutProperty(a,"visibility",t?"none":"visible")}const n=e>=$r,r={"city3d-simulated":!n,"city3d-ruin-footprints":n,"city3d-buried-site":n,"city3d-ruins":n};for(const s of Lg){const a=ts(s);i.getLayer(a)&&i.setLayoutProperty(a,"visibility",t?"none":r[s]?"visible":"none")}Zg(i,t)}function $g(i,t){const e=tr.get(i);if(t>=$r){Jg(i,t);return}if(e)if(!i.getLayer(lr))console.info("[jerusalem-model] stale state, remounting",t),tr.delete(i);else{e.year=t,e.layer.setYear(t),Ua(i,!0,t);return}if(!Dg())return;const n=new Xg(i,t),r=["city3d-labels","city3d-labels-clamped","city3d-gate-labels","city3d-landmark-points"].map(ts).find(s=>i.getLayer(s));tr.set(i,{year:t,layer:n}),Da("loading");try{i.addLayer(n,r)}catch(s){tr.delete(i),console.error("Jerusalem model layer could not start",s),Da("failed");return}Ua(i,!0,t),console.info("[jerusalem-model] mounted",t),i.triggerRepaint(),Kg(i)}function Kg(i){const t=i.getCanvas().clientWidth<700;window.setTimeout(()=>{i.getLayer(lr)&&i.easeTo({center:[gl[0],gl[1]-Cg],zoom:t?14.45:15.5,pitch:52,bearing:0,duration:900})},950)}function Jg(i,t=$r){const e=!!i.getLayer(lr);if(console.info("[jerusalem-model] cleared",t,e?"layer removed":"nothing mounted"),tr.delete(i),e)try{i.removeLayer(lr)}catch(n){console.error("Jerusalem model layer could not be removed",n)}Ua(i,!1,t)}export{lr as JERUSALEM_MODEL_LAYER,Da as announceModelStatus,Jg as clearJerusalemModel,Qg as setModelLabels,Dg as supportsWebGL2,$g as syncJerusalemModel};
