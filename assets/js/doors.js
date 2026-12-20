/* Auto Door 3D. Includes three.js, MIT licence, threejs.org */
var AutoDoor3D=(()=>{var Va=Object.defineProperty;var Sh=Object.getOwnPropertyDescriptor;var Mh=Object.getOwnPropertyNames;var bh=Object.prototype.hasOwnProperty;var Ah=(i,t)=>{for(var e in t)Va(i,e,{get:t[e],enumerable:!0})},Th=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Mh(t))!bh.call(i,s)&&s!==e&&Va(i,s,{get:()=>t[s],enumerable:!(n=Sh(t,s))||n.enumerable});return i};var Eh=i=>Th(Va({},"__esModule",{value:!0}),i);var ng={};Ah(ng,{mount:()=>eg});var Zl=0,yo=1,$l=2;var ws=1,qr=2,Vi=3,ei=0,Te=1,qe=2,di=0,Hi=1,So=2,Mo=3,bo=4,Jl=5;var fi=100,Kl=101,Ql=102,jl=103,tc=104,ec=200,nc=201,ic=202,sc=203,Ao=204,To=205,rc=206,ac=207,oc=208,lc=209,cc=210,hc=211,uc=212,dc=213,fc=214,mr=0,gr=1,_r=2,Ni=3,xr=4,vr=5,yr=6,Sr=7,Yr=0,pc=1,mc=2,Mn=0,Eo=1,wo=2,Ro=3,Rs=4,Co=5,Io=6,Po=7;var Lo=300,pi=301,Wi=302,Zr=303,$r=304,Mr=1e3,fn=1001,br=1002,Se=1003,gc=1004;var Cs=1005;var Oe=1006,Jr=1007;var Un=1008;var ke=1009,No=1010,Do=1011,Xi=1012,Kr=1013,ln=1014,tn=1015,cn=1016,Qr=1017,jr=1018,mi=1020,Uo=35902,Fo=35899,Oo=1021,Bo=1022,hn=1023,Ln=1026,Fn=1027,ta=1028,ea=1029,ni=1030,na=1031;var ia=1033,Is=33776,Ps=33777,Ls=33778,Ns=33779,sa=35840,ra=35841,aa=35842,oa=35843,la=36196,ca=37492,ha=37496,ua=37488,da=37489,Ds=37490,fa=37491,pa=37808,ma=37809,ga=37810,_a=37811,xa=37812,va=37813,ya=37814,Sa=37815,Ma=37816,ba=37817,Aa=37818,Ta=37819,Ea=37820,wa=37821,Ra=36492,Ca=36494,Ia=36495,Pa=36283,La=36284,Us=36285,Na=36286;var rs=2300,Ar=2301,dr=2302,uo=2303,fo=2400,po=2401,mo=2402;var _c=3200;var Fs=0,xc=1,On="",Ie="srgb",as="srgb-linear",os="linear",$t="srgb";var fr=7680;var vc=519,yc=512,Sc=513,Mc=514,zo=515,bc=516,Ac=517,ko=518,Go=519,Tc=35044;var Vo="300 es",je=2e3,Di=2001;function wh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ui(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ec(){let i=Ui("canvas");return i.style.display="block",i}var Ml={},Fi=null;function Ho(...i){let t="THREE."+i.shift();Fi?Fi("log",t,...i):console.log(t,...i)}function wc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Rt(...i){i=wc(i);let t="THREE."+i.shift();if(Fi)Fi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ct(...i){i=wc(i);let t="THREE."+i.shift();if(Fi)Fi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ss(...i){let t=i.join(" ");t in Ml||(Ml[t]=!0,Rt(...i))}function Rc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cc={[mr]:mr,[_r]:yr,[xr]:xr,[Ni]:vr,[gr]:gr,[yr]:_r,[Sr]:Sr,[vr]:Ni},pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ha=Math.PI/180,Tr=180/Math.PI;function Os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function Ch(i,t){return(i%t+t)%t}function Wa(i,t,e){return(1-e)*i+e*t}function Ic(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ih(i,t){if(t.constructor===Float32Array)return i;let e=Wo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ph(i,t){if(t.constructor===Float32Array)return i;let e=Wo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var $o=class $o{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$o.prototype.isVector2=!0;var Gt=$o,mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==_){let m=l*u+c*f+h*_+d*y;m<0&&(u=-u,f=-f,_=-_,y=-y,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);p=Math.sin(p*M)/w,o=Math.sin(o*M)/w,l=l*p+u*o,c=c*p+f*o,h=h*p+_*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+_*o,d=d*p+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-o*f,t[e+2]=c*_+h*f+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Jo=class Jo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jo.prototype.isVector3=!0;var G=Jo,Xa=new G,bl=new mn,Ko=class Ko{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],y=s[0],m=s[3],p=s[6],M=s[1],w=s[4],A=s[7],E=s[2],T=s[5],g=s[8];return r[0]=a*y+o*M+l*E,r[3]=a*m+o*w+l*T,r[6]=a*p+o*A+l*g,r[1]=c*y+h*M+d*E,r[4]=c*m+h*w+d*T,r[7]=c*p+h*A+d*g,r[2]=u*y+f*M+_*E,r[5]=u*m+f*w+_*T,r[8]=u*p+f*A+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=e*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qa.makeScale(t,e)),this}rotate(t){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qa.makeRotation(-t)),this}translate(t,e){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ko.prototype.isMatrix3=!0;var It=Ko,qa=new It,Al=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tl=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lh(){let i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$t&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$t&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[as]:{primaries:t,whitePoint:n,transfer:os,toXYZ:Al,fromXYZ:Tl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:$t,toXYZ:Al,fromXYZ:Tl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}var Xt=Lh();function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Li(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _i,Er=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_i===void 0&&(_i=Ui("canvas")),_i.width=t.width,_i.height=t.height;let s=_i.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_i}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ui("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nh=0,Oi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ya(s[a].image)):r.push(Ya(s[a]))}else r=Ya(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ya(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Er.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var Dh=0,Za=new G,Be=class i extends pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fn,s=fn,r=Oe,a=Un,o=hn,l=ke,c=i.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Os(),this.name="",this.source=new Oi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Za).x}get height(){return this.source.getSize(Za).y}get depth(){return this.source.getSize(Za).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Rt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Lo;Be.DEFAULT_ANISOTROPY=1;var Qo=class Qo{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,A=(f+1)/2,E=(p+1)/2,T=(h+u)/4,g=(d+y)/4,S=(_+m)/4;return w>A&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=g/n):A>E?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-_)*(m-_)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(d-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qo.prototype.isVector4=!0;var ae=Qo,wr=class extends pn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Be({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Oi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends wr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ls=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rr=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xr=class Xr{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,y,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xi.setFromMatrixColumn(t,0).length(),r=1/xi.setFromMatrixColumn(t,1).length(),a=1/xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,_=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,_=c*h,y=c*d;e[0]=u+y*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,_=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,_=o*h,y=o*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uh,t,Fh)}lookAt(t,e,n){let s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),Gn.crossVectors(n,Ve),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),Gn.crossVectors(n,Ve)),Gn.normalize(),Xs.crossVectors(Ve,Gn),s[0]=Gn.x,s[4]=Xs.x,s[8]=Ve.x,s[1]=Gn.y,s[5]=Xs.y,s[9]=Ve.y,s[2]=Gn.z,s[6]=Xs.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],y=n[6],m=n[10],p=n[14],M=n[3],w=n[7],A=n[11],E=n[15],T=s[0],g=s[4],S=s[8],D=s[12],P=s[1],N=s[5],U=s[9],O=s[13],R=s[2],k=s[6],q=s[10],H=s[14],et=s[3],X=s[7],Q=s[11],j=s[15];return r[0]=a*T+o*P+l*R+c*et,r[4]=a*g+o*N+l*k+c*X,r[8]=a*S+o*U+l*q+c*Q,r[12]=a*D+o*O+l*H+c*j,r[1]=h*T+d*P+u*R+f*et,r[5]=h*g+d*N+u*k+f*X,r[9]=h*S+d*U+u*q+f*Q,r[13]=h*D+d*O+u*H+f*j,r[2]=_*T+y*P+m*R+p*et,r[6]=_*g+y*N+m*k+p*X,r[10]=_*S+y*U+m*q+p*Q,r[14]=_*D+y*O+m*H+p*j,r[3]=M*T+w*P+A*R+E*et,r[7]=M*g+w*N+A*k+E*X,r[11]=M*S+w*U+A*q+E*Q,r[15]=M*D+w*O+A*H+E*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],y=t[7],m=t[11],p=t[15],M=l*f-c*u,w=o*f-c*d,A=o*u-l*d,E=a*f-c*h,T=a*u-l*h,g=a*d-o*h;return e*(y*M-m*w+p*A)-n*(_*M-m*E+p*T)+s*(_*w-y*E+p*g)-r*(_*A-y*T+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],y=t[13],m=t[14],p=t[15],M=e*o-n*a,w=e*l-s*a,A=e*c-r*a,E=n*l-s*o,T=n*c-r*o,g=s*c-r*l,S=h*y-d*_,D=h*m-u*_,P=h*p-f*_,N=d*m-u*y,U=d*p-f*y,O=u*p-f*m,R=M*O-w*U+A*N+E*P-T*D+g*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/R;return t[0]=(o*O-l*U+c*N)*k,t[1]=(s*U-n*O-r*N)*k,t[2]=(y*g-m*T+p*E)*k,t[3]=(u*T-d*g-f*E)*k,t[4]=(l*P-a*O-c*D)*k,t[5]=(e*O-s*P+r*D)*k,t[6]=(m*A-_*g-p*w)*k,t[7]=(h*g-u*A+f*w)*k,t[8]=(a*U-o*P+c*S)*k,t[9]=(n*P-e*U-r*S)*k,t[10]=(_*T-y*A+p*M)*k,t[11]=(d*A-h*T-f*M)*k,t[12]=(o*D-a*N-l*S)*k,t[13]=(e*N-n*D+s*S)*k,t[14]=(y*w-_*E-m*M)*k,t[15]=(h*E-d*w+u*M)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,_=r*d,y=a*h,m=a*d,p=o*d,M=l*c,w=l*h,A=l*d,E=n.x,T=n.y,g=n.z;return s[0]=(1-(y+p))*E,s[1]=(f+A)*E,s[2]=(_-w)*E,s[3]=0,s[4]=(f-A)*T,s[5]=(1-(u+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(_+w)*g,s[9]=(m-M)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=xi.set(s[0],s[1],s[2]).length(),o=xi.set(s[4],s[5],s[6]).length(),l=xi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),nn.copy(this);let c=1/a,h=1/o,d=1/l;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=d,nn.elements[9]*=d,nn.elements[10]*=d,e.setFromRotationMatrix(nn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=je,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===je)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Di)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=je,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===je)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Di)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Xr.prototype.isMatrix4=!0;var ee=Xr,xi=new G,nn=new ee,Uh=new G(0,0,0),Fh=new G(1,1,1),Gn=new G,Xs=new G,Ve=new G,El=new ee,wl=new mn,gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return El.makeRotationFromQuaternion(t),this.setFromRotationMatrix(El,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Oh=0,Rl=new G,vi=new mn,En=new ee,qs=new G,Qi=new G,Bh=new G,zh=new mn,Cl=new G(1,0,0),Il=new G(0,1,0),Pl=new G(0,0,1),Ll={type:"added"},kh={type:"removed"},yi={type:"childadded",child:null},$a={type:"childremoved",child:null},Me=class i extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new gn,n=new mn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new It}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.multiply(vi),this}rotateOnWorldAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.premultiply(vi),this}rotateX(t){return this.rotateOnAxis(Cl,t)}rotateY(t){return this.rotateOnAxis(Il,t)}rotateZ(t){return this.rotateOnAxis(Pl,t)}translateOnAxis(t,e){return Rl.copy(t).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cl,t)}translateY(t){return this.translateOnAxis(Il,t)}translateZ(t){return this.translateOnAxis(Pl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qs.copy(t):qs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(Qi,qs,this.up):En.lookAt(qs,Qi,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),vi.setFromRotationMatrix(En),this.quaternion.premultiply(vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ll),yi.child=t,this.dispatchEvent(yi),yi.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kh),$a.child=t,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ll),yi.child=t,this.dispatchEvent(yi),yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,t,Bh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,zh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Me.DEFAULT_UP=new G(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ce=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gh={type:"move"},Bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function Ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xt.workingColorSpace){if(t=Ch(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ja(a,r,t+1/3),this.g=Ja(a,r,t),this.b=Ja(a,r,t-1/3)}return Xt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Rt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Pc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Xt.workingToColorSpace(Ce.copy(this),t),Math.round(qt(Ce.r*255,0,255))*65536+Math.round(qt(Ce.g*255,0,255))*256+Math.round(qt(Ce.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.workingToColorSpace(Ce.copy(this),e);let n=Ce.r,s=Ce.g,r=Ce.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.workingToColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Ie){Xt.workingToColorSpace(Ce.copy(this),t);let e=Ce.r,n=Ce.g,s=Ce.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Ys);let n=Wa(Vn.h,Ys.h,e),s=Wa(Vn.s,Ys.s,e),r=Wa(Vn.l,Ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new zt;zt.NAMES=Pc;var hi=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},sn=new G,wn=new G,Ka=new G,Rn=new G,Si=new G,Mi=new G,Nl=new G,Qa=new G,ja=new G,to=new G,eo=new ae,no=new ae,io=new ae,qn=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),wn.subVectors(n,e),Ka.subVectors(t,e);let a=sn.dot(sn),o=sn.dot(wn),l=sn.dot(Ka),c=wn.dot(wn),h=wn.dot(Ka),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(a,Rn.y),l.addScaledVector(o,Rn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return eo.setScalar(0),no.setScalar(0),io.setScalar(0),eo.fromBufferAttribute(t,e),no.fromBufferAttribute(t,n),io.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(eo,r.x),a.addScaledVector(no,r.y),a.addScaledVector(io,r.z),a}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),wn.subVectors(t,e),sn.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),sn.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Si.subVectors(s,n),Mi.subVectors(r,n),Qa.subVectors(t,n);let l=Si.dot(Qa),c=Mi.dot(Qa);if(l<=0&&c<=0)return e.copy(n);ja.subVectors(t,s);let h=Si.dot(ja),d=Mi.dot(ja);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Si,a);to.subVectors(t,r);let f=Si.dot(to),_=Mi.dot(to);if(_>=0&&f<=_)return e.copy(r);let y=f*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Mi,o);let m=h*_-f*d;if(m<=0&&d-h>=0&&f-_>=0)return Nl.subVectors(r,s),o=(d-h)/(d-h+(f-_)),e.copy(s).addScaledVector(Nl,o);let p=1/(m+y+u);return a=y*p,o=u*p,e.copy(n).addScaledVector(Si,a).addScaledVector(Mi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_n=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ji),$s.subVectors(this.max,ji),bi.subVectors(t.a,ji),Ai.subVectors(t.b,ji),Ti.subVectors(t.c,ji),Hn.subVectors(Ai,bi),Wn.subVectors(Ti,Ai),ai.subVectors(bi,Ti);let e=[0,-Hn.z,Hn.y,0,-Wn.z,Wn.y,0,-ai.z,ai.y,Hn.z,0,-Hn.x,Wn.z,0,-Wn.x,ai.z,0,-ai.x,-Hn.y,Hn.x,0,-Wn.y,Wn.x,0,-ai.y,ai.x,0];return!so(e,bi,Ai,Ti,$s)||(e=[1,0,0,0,1,0,0,0,1],!so(e,bi,Ai,Ti,$s))?!1:(Js.crossVectors(Hn,Wn),e=[Js.x,Js.y,Js.z],so(e,bi,Ai,Ti,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cn=[new G,new G,new G,new G,new G,new G,new G,new G],rn=new G,Zs=new _n,bi=new G,Ai=new G,Ti=new G,Hn=new G,Wn=new G,ai=new G,ji=new G,$s=new G,Js=new G,oi=new G;function so(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){oi.fromArray(i,r);let o=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=t.dot(oi),c=e.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var de=new G,Ks=new Gt,Vh=0,on=class extends pn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tc,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=t!==void 0?Wo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ks.fromBufferAttribute(this,e),Ks.applyMatrix3(t),this.setXY(e,Ks.x,Ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ih(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ph(t,this.array)}};var hs=class extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var us=class extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Fe=class extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hh=new _n,ts=new G,ro=new G,Yn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);let e=ts.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(ro)),this.expandByPoint(ts.copy(t.center).sub(ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wh=0,Qe=new ee,ao=new Me,Ei=new G,He=new _n,es=new _n,ye=new G,Nn=class i extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?us:hs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new It().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return ao.lookAt(t),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];He.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];es.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(He.min,es.min),He.expandByPoint(ye),ye.addVectors(He.max,es.max),He.expandByPoint(ye)):(He.expandByPoint(es.min),He.expandByPoint(es.max))}He.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ye.fromBufferAttribute(o,c),l&&(Ei.fromBufferAttribute(t,c),ye.add(Ei)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new on(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new G,l[D]=new G;let h=new G,d=new G,u=new G,f=new Gt,_=new Gt,y=new Gt,m=new G,p=new G;function M(D,P,N){c[D]=c[P]=c[N]=1,h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,D),_.fromBufferAttribute(r,P),y.fromBufferAttribute(r,N),d.sub(h),u.sub(h),_.sub(f),y.sub(f);let U=1/(_.x*y.y-y.x*_.y);isFinite(U)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(U),p.copy(u).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(U),o[D].add(m),o[P].add(m),o[N].add(m),l[D].add(p),l[P].add(p),l[N].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,P=w.length;D<P;++D){let N=w[D],U=N.start,O=N.count;for(let R=U,k=U+O;R<k;R+=3)M(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let A=new G,E=new G,T=new G,g=new G;function S(D){T.fromBufferAttribute(s,D),g.copy(T);let P=o[D];A.copy(P),A.sub(T.multiplyScalar(T.dot(P))).normalize(),E.crossVectors(g,P);let U=E.dot(l[D])<0?-1:1;a.setXYZW(D,A.x,A.y,A.z,U)}for(let D=0,P=n.count;D<P;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,d=new G;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)u[_++]=c[f++]}return new on(u,h,d)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oo=new G,Xh=new G,qh=new It,an=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oo.subVectors(n,e).cross(Xh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(oo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qh.getNormalMatrix(t),s=this.coplanarPoint(oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yh=0,xn=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Hi,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=To,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Rt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new an().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var In=new G,lo=new G,Qs=new G,js=new G,Cr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lo.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),js.copy(this.origin).sub(lo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qs),o=js.dot(this.direction),l=-js.dot(Qs),c=js.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lo).addScaledVector(Qs,u),f}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,M=n.y-a.y,w=n.z-a.z,A=Math.abs(l),E=Math.abs(c),T=Math.abs(h),g,S,D,P,N,U,O,R,k,q,H,et;if(A>=E&&A>=T?(D=l,U=d,k=_,et=p,l>=0?(g=c,S=h,P=u,N=f,O=y,R=m,q=M,H=w):(g=h,S=c,P=f,N=u,O=m,R=y,q=w,H=M)):E>=T?(D=c,U=u,k=y,et=M,c>=0?(g=h,S=l,P=f,N=d,O=m,R=_,q=w,H=p):(g=l,S=h,P=d,N=f,O=_,R=m,q=p,H=w)):(D=h,U=f,k=m,et=w,h>=0?(g=l,S=c,P=d,N=u,O=_,R=y,q=p,H=M):(g=c,S=l,P=u,N=d,O=y,R=_,q=M,H=p)),D===0)return null;let X=g/D,Q=S/D,j=1/D,St=P-X*U,Dt=N-Q*U,$=O-X*k,pt=R-Q*k,xt=q-X*et,Tt=H-Q*et,mt=xt*pt-Tt*$,Ft=St*Tt-Dt*xt,he=$*Dt-pt*St;if(s){if(mt<0||Ft<0||he<0)return null}else if((mt<0||Ft<0||he<0)&&(mt>0||Ft>0||he>0))return null;let wt=mt+Ft+he;if(wt===0)return null;let Kt=j*(mt*U+Ft*k+he*et);return(wt>0?Kt<0:Kt>0)?null:this.at(Kt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dl=new ee,li=new Cr,tr=new Yn,Ul=new G,er=new G,nr=new G,ir=new G,co=new G,sr=new G,Fl=new G,rr=new G,Jt=class extends Me{constructor(t=new Nn,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){sr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(co.fromBufferAttribute(d,t),a?sr.addScaledVector(co,h):sr.addScaledVector(co.sub(e),h))}e.add(sr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(tr.containsPoint(li.origin)===!1&&(li.intersectSphere(tr,Ul)===null||li.origin.distanceToSquared(Ul)>(t.far-t.near)**2))&&(Dl.copy(r).invert(),li.copy(t.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],p=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let A=M,E=w;A<E;A+=3){let T=o.getX(A),g=o.getX(A+1),S=o.getX(A+2);s=ar(this,p,t,n,c,h,d,T,g,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=_,p=y;m<p;m+=3){let M=o.getX(m),w=o.getX(m+1),A=o.getX(m+2);s=ar(this,a,t,n,c,h,d,M,w,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],p=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let A=M,E=w;A<E;A+=3){let T=A,g=A+1,S=A+2;s=ar(this,p,t,n,c,h,d,T,g,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=_,p=y;m<p;m+=3){let M=m,w=m+1,A=m+2;s=ar(this,a,t,n,c,h,d,M,w,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zh(i,t,e,n,s,r,a,o){let l;if(t.side===Te?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ei,o),l===null)return null;rr.copy(o),rr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(rr);return c<e.near||c>e.far?null:{distance:c,point:rr.clone(),object:i}}function ar(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,er),i.getVertexPosition(l,nr),i.getVertexPosition(c,ir);let h=Zh(i,t,e,n,er,nr,ir,Fl);if(h){let d=new G;qn.getBarycoord(Fl,er,nr,ir,d),s&&(h.uv=qn.getInterpolatedAttribute(s,o,l,c,d,new Gt)),r&&(h.uv1=qn.getInterpolatedAttribute(r,o,l,c,d,new Gt)),a&&(h.normal=qn.getInterpolatedAttribute(a,o,l,c,d,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};qn.getNormal(er,nr,ir,u.normal),h.face=u,h.barycoord=d}return h}var ds=class extends Be{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Se,h=Se,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fs=class extends on{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wi=new ee,Ol=new ee,or=[],Bl=new _n,$h=new ee,ns=new Jt,is=new Yn,ps=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$h)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wi),Bl.copy(t.boundingBox).applyMatrix4(wi),this.boundingBox.union(Bl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wi),is.copy(t.boundingSphere).applyMatrix4(wi),this.boundingSphere.union(is)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ns.geometry=this.geometry,ns.material=this.material,ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),is.copy(this.boundingSphere),is.applyMatrix4(n),t.ray.intersectsSphere(is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wi),Ol.multiplyMatrices(n,wi),ns.matrixWorld=Ol,ns.raycast(t,or);for(let a=0,o=or.length;a<o;a++){let l=or[a];l.instanceId=r,l.object=this,e.push(l)}or.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(s*this.count),s,this.count,ta,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ci=new Yn,Jh=new Gt(.5,.5),lr=new G,$n=class{constructor(t=new an,e=new an,n=new an,s=new an,r=new an,a=new an){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=je,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],y=r[9],m=r[10],p=r[11],M=r[12],w=r[13],A=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,p-_,E-M).normalize(),s[1].setComponents(c+a,f+h,p+_,E+M).normalize(),s[2].setComponents(c+o,f+d,p+y,E+w).normalize(),s[3].setComponents(c-o,f-d,p-y,E-w).normalize(),n)s[4].setComponents(l,u,m,A).normalize(),s[5].setComponents(c-l,f-u,p-m,E-A).normalize();else if(s[4].setComponents(c-l,f-u,p-m,E-A).normalize(),e===je)s[5].setComponents(c+l,f+u,p+m,E+A).normalize();else if(e===Di)s[5].setComponents(l,u,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){ci.center.set(0,0,0);let e=Jh.distanceTo(t.center);return ci.radius=.7071067811865476+e,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lr.x=s.normal.x>0?t.max.x:t.min.x,lr.y=s.normal.y>0?t.max.y:t.min.y,lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zl=new ee,Ir=class i{constructor(){this.coordinateSystem=je,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $n),n[s].setFromProjectionMatrix(zl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $n),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ms=class extends Be{constructor(t=[],e=pi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Dn=class extends Be{constructor(t,e,n=ln,s,r,a,o=Se,l=Se,c,h=Ln,d=1){if(h!==Ln&&h!==Fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gs=class extends Dn{constructor(t,e=ln,n=pi,s,r,a=Se,o=Se,l,c=Ln){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_s=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class i extends Nn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(d,2));function _(y,m,p,M,w,A,E,T,g,S,D){let P=A/g,N=E/S,U=A/2,O=E/2,R=T/2,k=g+1,q=S+1,H=0,et=0,X=new G;for(let Q=0;Q<q;Q++){let j=Q*N-O;for(let St=0;St<k;St++){let Dt=St*P-U;X[y]=Dt*M,X[m]=j*w,X[p]=R,c.push(X.x,X.y,X.z),X[y]=0,X[m]=0,X[p]=T>0?1:-1,h.push(X.x,X.y,X.z),d.push(St/g),d.push(1-Q/S),H+=1}}for(let Q=0;Q<S;Q++)for(let j=0;j<g;j++){let St=u+j+k*Q,Dt=u+j+k*(Q+1),$=u+(j+1)+k*(Q+1),pt=u+(j+1)+k*Q;l.push(St,Dt,pt),l.push(Dt,$,pt),et+=6}o.addGroup(f,et,D),f+=et,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yn=class i extends Nn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],_=0,y=[],m=n/2,p=0;M(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Fe(d,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(f,2));function M(){let A=new G,E=new G,T=0,g=(e-t)/n;for(let S=0;S<=r;S++){let D=[],P=S/r,N=P*(e-t)+t;for(let U=0;U<=s;U++){let O=U/s,R=O*l+o,k=Math.sin(R),q=Math.cos(R);E.x=N*k,E.y=-P*n+m,E.z=N*q,d.push(E.x,E.y,E.z),A.set(k,g,q).normalize(),u.push(A.x,A.y,A.z),f.push(O,1-P),D.push(_++)}y.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let P=y[D][S],N=y[D+1][S],U=y[D+1][S+1],O=y[D][S+1];(t>0||D!==0)&&(h.push(P,N,O),T+=3),(e>0||D!==r-1)&&(h.push(N,U,O),T+=3)}c.addGroup(p,T,0),p+=T}function w(A){let E=_,T=new Gt,g=new G,S=0,D=A===!0?t:e,P=A===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*P,0),u.push(0,P,0),f.push(.5,.5),_++;let N=_;for(let U=0;U<=s;U++){let R=U/s*l+o,k=Math.cos(R),q=Math.sin(R);g.x=D*q,g.y=m*P,g.z=D*k,d.push(g.x,g.y,g.z),u.push(0,P,0),T.x=k*.5+.5,T.y=q*.5*P+.5,f.push(T.x,T.y),_++}for(let U=0;U<s;U++){let O=E+U,R=N+U;A===!0?h.push(R,R+1,O):h.push(R+1,R,O),S+=3}c.addGroup(p,S,A===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Jn=class i extends Nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],_=[],y=[],m=[];for(let p=0;p<h;p++){let M=p*u-a;for(let w=0;w<c;w++){let A=w*d-r;_.push(A,-M,0),y.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let w=M+c*p,A=M+c*(p+1),E=M+1+c*(p+1),T=M+1+c*p;f.push(w,A,T),f.push(A,E,T)}this.setIndex(f),this.setAttribute("position",new Fe(_,3)),this.setAttribute("normal",new Fe(y,3)),this.setAttribute("uv",new Fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var xs=class extends xn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kl(s))s.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=gi(i[e]);for(let s in n)t[s]=n[s]}return t}function kl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var Lc={clone:gi,merge:Le},Qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qh,this.fragmentShader=jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gi(t.uniforms),this.uniformsGroups=Kh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new It().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pr=class extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kn=class extends xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fs,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vs=class extends xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fs,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Yr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lr=class extends xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_c,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nr=class extends xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ri(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dr=class extends Qn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fo,endingEnd:fo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case po:r=t,o=2*e-n;break;case mo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case po:a=t,l=2*n-e;break;case mo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),y=_*_,m=y*_,p=-u*m+2*u*y-u*_,M=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*_+1,w=(-1-f)*m+(1.5+f)*y+.5*_,A=f*m-f*y;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+M*a[c+E]+w*a[l+E]+A*a[d+E];return r}},Ur=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Fr=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Or=class extends Qn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-e)/(s-e),y=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let y=a[c+_],m=a[l+_],p=f*u+_*2,M=d[p],w=d[p+1],A=t*u+_*2,E=h[A],T=h[A+1],g=eu(n,e,M,E,s);r[_]=Nc(g,y,w,T,m)}return r}};function Nc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function eu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Nc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=tu(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Xe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ri(e,this.TimeBufferType),this.values=Ri(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ri(t.times,Array),values:Ri(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),cr(t.settings)&&(n.settings={inTangents:Ri(t.settings.inTangents,Array),outTangents:Ri(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ur(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Or(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rs:e=this.InterpolantFactoryMethodDiscrete;break;case Ar:e=this.InterpolantFactoryMethodLinear;break;case dr:e=this.InterpolantFactoryMethodSmooth;break;case uo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Rt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rs;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return dr;case this.InterpolantFactoryMethodBezier:return uo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;cr(this.settings)&&(Gl(this.settings.inTangents,t),Gl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;cr(this.settings)&&(Vl(this.settings.inTangents,t),Vl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ct("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Rh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let y=e[d+_];if(y!==e[u+_]||y!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,cr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Xe.prototype.ValueTypeName="";Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=Ar;var jn=class extends Xe{constructor(t,e,n){super(t,e,n)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=rs;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};Br.prototype.ValueTypeName="color";var zr=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};zr.prototype.ValueTypeName="number";var kr=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ys=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new kr(this.times,this.values,this.getValueSize(),t)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends Xe{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=rs;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Gr=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};Gr.prototype.ValueTypeName="vector";var pr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Hl(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Hl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Hl(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Vr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dc=new Vr,zi=class{constructor(t){this.manager=t!==void 0?t:Dc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci=new WeakMap,Hr=class extends zi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=pr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ci.get(a);d===void 0&&(d=[],Ci.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Ui("img");function l(){h(),e&&e(this);let d=Ci.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Ci.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),pr.remove(`image:${t}`);let u=Ci.get(this)||[];for(let f=0;f<u.length;f++){let _=u[f];_.onError&&_.onError(d)}Ci.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ss=class extends zi{constructor(t){super(t)}load(t,e,n,s){let r=new Be,a=new Hr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ki=class extends Me{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ms=class extends ki{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ho=new ee,Wl=new G,Xl=new G,bs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=ke,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $n,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wl),Xl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ho.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ho,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Di||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},hr=new G,ur=new mn,dn=new G,As=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=je,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(hr,ur,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hr,ur,dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(hr,ur,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hr,ur,dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xn=new G,ql=new Gt,Yl=new Gt,Pe=class extends As{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,ql,Yl),e.subVectors(Yl,ql)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var go=class extends bs{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0}},ui=class extends ki{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new go}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ts=class extends As{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_o=class extends bs{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends ki{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new _o}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ii=-90,Pi=1,Gi=class extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pe(Ii,Pi,t,e);s.layers=this.layers,this.add(s);let r=new Pe(Ii,Pi,t,e);r.layers=this.layers,this.add(r);let a=new Pe(Ii,Pi,t,e);a.layers=this.layers,this.add(a);let o=new Pe(Ii,Pi,t,e);o.layers=this.layers,this.add(o);let l=new Pe(Ii,Pi,t,e);l.layers=this.layers,this.add(l);let c=new Pe(Ii,Pi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===je)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Di)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Wr=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var qo="\\[\\]\\.:\\/",nu=new RegExp("["+qo+"]","g"),Yo="[^"+qo+"]",iu="[^"+qo.replace("\\.","")+"]",su=/((?:WC+[\/:])*)/.source.replace("WC",Yo),ru=/(WCOD+)?/.source.replace("WCOD",iu),au=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yo),ou=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yo),lu=new RegExp("^"+su+ru+au+ou+"$"),cu=["material","materials","bones","map"],xo=class{constructor(t,e,n){let s=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nu,"")}static parseTrackName(t){let e=lu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=xo;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sg=new Float32Array(1);var jo=class jo{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};jo.prototype.isMatrix2=!0;var vo=jo;function Zo(i,t,e,n){let s=hu(n);switch(e){case Oo:return i*t;case ta:return i*t/s.components*s.byteLength;case ea:return i*t/s.components*s.byteLength;case ni:return i*t*2/s.components*s.byteLength;case na:return i*t*2/s.components*s.byteLength;case Bo:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case ia:return i*t*4/s.components*s.byteLength;case Is:case Ps:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ls:case Ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:case oa:return Math.max(i,16)*Math.max(t,8)/4;case sa:case aa:return Math.max(i,8)*Math.max(t,8)/2;case la:case ca:case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case Ds:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Ca:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pa:case La:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Us:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hu(i){switch(i){case ke:case No:return{byteLength:1,components:1};case Xi:case Do:case cn:return{byteLength:2,components:1};case Qr:case jr:return{byteLength:2,components:4};case ln:case Kr:case tn:return{byteLength:4,components:1};case Uo:case Fo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function nh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function du(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<d.length;f++){let _=d[u],y=d[f];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,_=d.length;f<_;f++){let y=d[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var fu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pu=`#ifdef USE_ALPHAHASH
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
#endif`,mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vu=`#ifdef USE_AOMAP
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
#endif`,yu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Su=`#ifdef USE_BATCHING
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
#endif`,Mu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eu=`#ifdef USE_IRIDESCENCE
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
#endif`,wu=`#ifdef USE_BUMPMAP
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
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fu=`#define PI 3.141592653589793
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
} // validated`,Ou=`vec3 transformedNormal = objectNormal;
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
#endif`,Bu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wu=`#ifdef USE_ENVMAP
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
#endif`,Xu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qu=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ju=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ku=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ju=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,id=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,od=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cd=`PhysicalMaterial material;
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
#endif`,hd=`uniform sampler2D dfgLUT;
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
}`,ud=`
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
#endif`,dd=`#if defined( RE_IndirectDiffuse )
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Md=`#if defined( USE_POINTS_UV )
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
#endif`,bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Td=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ed=`#if defined( USE_MORPHCOLORS )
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
#endif`,wd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rd=`#ifdef USE_MORPHTARGETS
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
#endif`,Cd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Id=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ud=`#ifdef USE_NORMALMAP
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
#endif`,Fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Od=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kd=`float getShadowMask() {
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
}`,Qd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jd=`#ifdef USE_SKINNING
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
#endif`,tf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ef=`#ifdef USE_SKINNING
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
#endif`,nf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,af=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,of=`#ifdef USE_TRANSMISSION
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
#endif`,lf=`#ifdef USE_TRANSMISSION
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
#endif`,cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ff=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pf=`uniform sampler2D t2D;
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
}`,mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gf=`uniform float backgroundBlurriness;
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
}`,_f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vf=`#include <common>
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
}`,yf=`#if DEPTH_PACKING == 3200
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
}`,Sf=`#define DISTANCE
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
}`,Mf=`#define DISTANCE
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Af=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`uniform float scale;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,wf=`#include <common>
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
}`,Rf=`uniform vec3 diffuse;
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
}`,Cf=`#define LAMBERT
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
}`,If=`#define LAMBERT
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
}`,Pf=`#define MATCAP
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
}`,Lf=`#define MATCAP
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
}`,Nf=`#define NORMAL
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
}`,Df=`#define NORMAL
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
}`,Uf=`#define PHONG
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
}`,Ff=`#define PHONG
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
}`,Of=`#define STANDARD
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
}`,Bf=`#define STANDARD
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
}`,zf=`#define TOON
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
}`,kf=`#define TOON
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
}`,Gf=`uniform float size;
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
}`,Vf=`uniform vec3 diffuse;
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
}`,Hf=`#include <common>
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
}`,Wf=`uniform vec3 color;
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
}`,Xf=`uniform float rotation;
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
}`,qf=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:fu,alphahash_pars_fragment:pu,alphamap_fragment:mu,alphamap_pars_fragment:gu,alphatest_fragment:_u,alphatest_pars_fragment:xu,aomap_fragment:vu,aomap_pars_fragment:yu,batching_pars_vertex:Su,batching_vertex:Mu,begin_vertex:bu,beginnormal_vertex:Au,bsdfs:Tu,iridescence_fragment:Eu,bumpmap_pars_fragment:wu,clipping_planes_fragment:Ru,clipping_planes_pars_fragment:Cu,clipping_planes_pars_vertex:Iu,clipping_planes_vertex:Pu,color_fragment:Lu,color_pars_fragment:Nu,color_pars_vertex:Du,color_vertex:Uu,common:Fu,defaultnormal_vertex:Ou,displacementmap_pars_vertex:Bu,displacementmap_vertex:zu,emissivemap_fragment:ku,emissivemap_pars_fragment:Gu,colorspace_fragment:Vu,colorspace_pars_fragment:Hu,envmap_fragment:Wu,envmap_common_pars_fragment:Xu,envmap_pars_fragment:qu,envmap_pars_vertex:Yu,envmap_physical_pars_fragment:sd,envmap_vertex:Zu,fog_vertex:$u,fog_pars_vertex:Ju,fog_fragment:Ku,fog_pars_fragment:Qu,gradientmap_pars_fragment:ju,lightmap_pars_fragment:td,lights_lambert_fragment:ed,lights_lambert_pars_fragment:nd,lights_pars_begin:id,lights_toon_fragment:rd,lights_toon_pars_fragment:ad,lights_phong_fragment:od,lights_phong_pars_fragment:ld,lights_physical_fragment:cd,lights_physical_pars_fragment:hd,lights_fragment_begin:ud,lights_fragment_maps:dd,lights_fragment_end:fd,lightprobes_pars_fragment:pd,logdepthbuf_fragment:md,logdepthbuf_pars_fragment:gd,logdepthbuf_pars_vertex:_d,logdepthbuf_vertex:xd,map_fragment:vd,map_pars_fragment:yd,map_particle_fragment:Sd,map_particle_pars_fragment:Md,metalnessmap_fragment:bd,metalnessmap_pars_fragment:Ad,morphinstance_vertex:Td,morphcolor_vertex:Ed,morphnormal_vertex:wd,morphtarget_pars_vertex:Rd,morphtarget_vertex:Cd,normal_fragment_begin:Id,normal_fragment_maps:Pd,normal_pars_fragment:Ld,normal_pars_vertex:Nd,normal_vertex:Dd,normalmap_pars_fragment:Ud,clearcoat_normal_fragment_begin:Fd,clearcoat_normal_fragment_maps:Od,clearcoat_pars_fragment:Bd,iridescence_pars_fragment:zd,opaque_fragment:kd,packing:Gd,premultiplied_alpha_fragment:Vd,project_vertex:Hd,dithering_fragment:Wd,dithering_pars_fragment:Xd,roughnessmap_fragment:qd,roughnessmap_pars_fragment:Yd,shadowmap_pars_fragment:Zd,shadowmap_pars_vertex:$d,shadowmap_vertex:Jd,shadowmask_pars_fragment:Kd,skinbase_vertex:Qd,skinning_pars_vertex:jd,skinning_vertex:tf,skinnormal_vertex:ef,specularmap_fragment:nf,specularmap_pars_fragment:sf,tonemapping_fragment:rf,tonemapping_pars_fragment:af,transmission_fragment:of,transmission_pars_fragment:lf,uv_pars_fragment:cf,uv_pars_vertex:hf,uv_vertex:uf,worldpos_vertex:df,background_vert:ff,background_frag:pf,backgroundCube_vert:mf,backgroundCube_frag:gf,cube_vert:_f,cube_frag:xf,depth_vert:vf,depth_frag:yf,distance_vert:Sf,distance_frag:Mf,equirect_vert:bf,equirect_frag:Af,linedashed_vert:Tf,linedashed_frag:Ef,meshbasic_vert:wf,meshbasic_frag:Rf,meshlambert_vert:Cf,meshlambert_frag:If,meshmatcap_vert:Pf,meshmatcap_frag:Lf,meshnormal_vert:Nf,meshnormal_frag:Df,meshphong_vert:Uf,meshphong_frag:Ff,meshphysical_vert:Of,meshphysical_frag:Bf,meshtoon_vert:zf,meshtoon_frag:kf,points_vert:Gf,points_frag:Vf,shadow_vert:Hf,shadow_frag:Wf,sprite_vert:Xf,sprite_frag:qf},ft={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},An={basic:{uniforms:Le([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Le([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Le([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Le([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Le([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new zt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Le([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Le([ft.points,ft.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Le([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Le([ft.common,ft.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Le([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Le([ft.sprite,ft.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:Le([ft.common,ft.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:Le([ft.lights,ft.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};An.physical={uniforms:Le([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Da={r:0,b:0,g:0},Yf=new ee,ih=new It;ih.set(-1,0,0,0,1,0,0,0,1);function Zf(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let A=M.backgroundBlurriness>0;w=t.get(w,A)}return w}function _(M){let w=!1,A=f(M);A===null?m(a,o):A&&A.isColor&&(m(A,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,w){let A=f(w);A&&A.isCubeTexture?(c===void 0&&(c=new Jt(new vn(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:gi(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yf.makeRotationFromEuler(w.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ih),c.material.toneMapped=Xt.getTransfer(A.colorSpace)!==$t,(h!==A||d!==A.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,d=A.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Jt(new Jn(2,2),new Sn({name:"BackgroundMaterial",uniforms:gi(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(A.colorSpace)!==$t,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,d=A.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,w){M.getRGB(Da,Xo(i)),e.buffers.color.setClear(Da.r,Da.g,Da.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:_,addToRenderList:y,dispose:p}}function $f(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,U,O,R,k){let q=!1,H=d(N,R,O,U);r!==H&&(r=H,c(r.object)),q=f(N,R,O,k),q&&_(N,R,O,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,A(N,U,O,R),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,U,O,R){let k=R.wireframe===!0,q=n[U.id];q===void 0&&(q={},n[U.id]=q);let H=N.isInstancedMesh===!0?N.id:0,et=q[H];et===void 0&&(et={},q[H]=et);let X=et[O.id];X===void 0&&(X={},et[O.id]=X);let Q=X[k];return Q===void 0&&(Q=u(l()),X[k]=Q),Q}function u(N){let U=[],O=[],R=[];for(let k=0;k<e;k++)U[k]=0,O[k]=0,R[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:R,object:N,attributes:{},index:null}}function f(N,U,O,R){let k=r.attributes,q=U.attributes,H=0,et=O.getAttributes();for(let X in et)if(et[X].location>=0){let j=k[X],St=q[X];if(St===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(St=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(St=N.instanceColor)),j===void 0||j.attribute!==St||St&&j.data!==St.data)return!0;H++}return r.attributesNum!==H||r.index!==R}function _(N,U,O,R){let k={},q=U.attributes,H=0,et=O.getAttributes();for(let X in et)if(et[X].location>=0){let j=q[X];j===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(j=N.instanceColor));let St={};St.attribute=j,j&&j.data&&(St.data=j.data),k[X]=St,H++}r.attributes=k,r.attributesNum=H,r.index=R}function y(){let N=r.newAttributes;for(let U=0,O=N.length;U<O;U++)N[U]=0}function m(N){p(N,0)}function p(N,U){let O=r.newAttributes,R=r.enabledAttributes,k=r.attributeDivisors;O[N]=1,R[N]===0&&(i.enableVertexAttribArray(N),R[N]=1),k[N]!==U&&(i.vertexAttribDivisor(N,U),k[N]=U)}function M(){let N=r.newAttributes,U=r.enabledAttributes;for(let O=0,R=U.length;O<R;O++)U[O]!==N[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function w(N,U,O,R,k,q,H){H===!0?i.vertexAttribIPointer(N,U,O,k,q):i.vertexAttribPointer(N,U,O,R,k,q)}function A(N,U,O,R){y();let k=R.attributes,q=O.getAttributes(),H=U.defaultAttributeValues;for(let et in q){let X=q[et];if(X.location>=0){let Q=k[et];if(Q===void 0&&(et==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),et==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let j=Q.normalized,St=Q.itemSize,Dt=t.get(Q);if(Dt===void 0)continue;let $=Dt.buffer,pt=Dt.type,xt=Dt.bytesPerElement,Tt=pt===i.INT||pt===i.UNSIGNED_INT||Q.gpuType===Kr;if(Q.isInterleavedBufferAttribute){let mt=Q.data,Ft=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,he=Q.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let wt=0;wt<X.locationSize;wt++)p(X.location+wt,mt.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let wt=0;wt<X.locationSize;wt++)m(X.location+wt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let wt=0;wt<X.locationSize;wt++)w(X.location+wt,St/X.locationSize,pt,j,Ft*xt,(he+St/X.locationSize*wt)*xt,Tt)}else{if(Q.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)p(X.location+mt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<X.locationSize;mt++)m(X.location+mt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let mt=0;mt<X.locationSize;mt++)w(X.location+mt,St/X.locationSize,pt,j,St*xt,St/X.locationSize*mt*xt,Tt)}}else if(H!==void 0){let j=H[et];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(X.location,j);break;case 3:i.vertexAttrib3fv(X.location,j);break;case 4:i.vertexAttrib4fv(X.location,j);break;default:i.vertexAttrib1fv(X.location,j)}}}}M()}function E(){D();for(let N in n){let U=n[N];for(let O in U){let R=U[O];for(let k in R){let q=R[k];for(let H in q)h(q[H].object),delete q[H];delete R[k]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let O in U){let R=U[O];for(let k in R){let q=R[k];for(let H in q)h(q[H].object),delete q[H];delete R[k]}}delete n[N.id]}function g(N){for(let U in n){let O=n[U];for(let R in O){let k=O[R];if(k[N.id]===void 0)continue;let q=k[N.id];for(let H in q)h(q[H].object),delete q[H];delete k[N.id]}}}function S(N){for(let U in n){let O=n[U],R=N.isInstancedMesh===!0?N.id:0,k=O[R];if(k!==void 0){for(let q in k){let H=k[q];for(let et in H)h(H[et].object),delete H[et];delete k[q]}delete O[R],Object.keys(O).length===0&&delete n[U]}}}function D(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function Jf(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Kf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==hn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ke&&g!==tn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:A,maxSamples:E,samples:T}}function Qf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new an,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,w=M*4,A=p.clippingState||null;l.value=A,A=h(_,u,w,f);for(let E=0;E!==w;++E)A[E]=e[E];p.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let p=f+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,A=f;w!==y;++w,A+=4)a.copy(d[w]).applyMatrix4(M,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var ks=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ms(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Te,blending:di});r.uniforms.tEquirect.value=e;let a=new Jt(s,r),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=Oe),new Gi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Uc=256,jf=3,tp=20,sh=256,rh=16,ep=3,np=new G,ip=new zt,Yi=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gi(1,10,null),this._boxMesh=new Jt(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=np}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(ip));let m=new Gi(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uc,Ic(t))}_fromTexture(t,e){t.mapping===pi||t.mapping===Wi?this._setSize(t.image.length===0?Uc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Fc(t,!1,!1),n=Math.log2(t)-jf;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===pi||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Oc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sp(),this._integrationMaterial=rp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ep)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ap());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Fc(i,t,e){return new ks(i,{minFilter:Un,generateMipmaps:t,type:cn,colorSpace:as,depthBuffer:e})}function Gs(i,t,e){return new Sn({name:i,uniforms:t,vertexShader:kt.cube_vert,fragmentShader:e,side:Te,blending:di,depthTest:!1,depthWrite:!1})}function sp(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sh}u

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
	`)}function rp(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rh}},`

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
	`)}function ap(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tp}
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
	`)}function Oc(){return Gs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bc(){return Gs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function op(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Zr||f===$r)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new ks(_.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===Zr||f===$r,y=f===pi||f===Wi;if(_||y){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Yi(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return _&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Yi(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Zr?u.mapping=pi:f===$r&&(u.mapping=Wi),u}function l(u){let f=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function lp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ss("WebGLRenderer: "+n+" extension not supported."),s}}}function cp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function d(_){let y=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let M=y!==null?y.array.length:m.array.length/3-1,w=m.count>=65535?us:hs,A=new w(Math.ceil(M/3)*6,1),E=A.array;if(y!==null){let g=y.array;p=y.version;for(let S=0,D=0;S<M;S+=3){let P=g[S+0],N=g[S+1],U=g[S+2];E[D++]=P,E[D++]=N,E[D++]=N,E[D++]=U,E[D++]=U,E[D++]=P}}else{p=m.version;for(let g=0,S=0;g<M;g+=3){let D=g+0,P=g+1,N=g+2;E[S++]=D,E[S++]=P,E[S++]=P,E[S++]=N,E[S++]=N,E[S++]=D}}A.version=p;let T=r.get(_);T&&t.remove(T),r.set(_,A)}function u(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function hp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function up(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dp(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let D=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;f===!0&&(w=1),_===!0&&(w=2),y===!0&&(w=3);let A=o.attributes.position.count*w,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let T=new Float32Array(A*E*4*d),g=new ls(T,A,E,d);g.type=tn,g.needsUpdate=!0;let S=w*4;for(let P=0;P<d;P++){let N=m[P],U=p[P],O=M[P],R=A*E*4*P;for(let k=0;k<N.count;k++){let q=k*S;f===!0&&(s.fromBufferAttribute(N,k),T[R+q+0]=s.x,T[R+q+1]=s.y,T[R+q+2]=s.z,T[R+q+3]=0),_===!0&&(s.fromBufferAttribute(U,k),T[R+q+4]=s.x,T[R+q+5]=s.y,T[R+q+6]=s.z,T[R+q+7]=0),y===!0&&(s.fromBufferAttribute(O,k),T[R+q+8]=s.x,T[R+q+9]=s.y,T[R+q+10]=s.z,T[R+q+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new Gt(A,E)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function fp(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var pp={[Eo]:"LINEAR_TONE_MAPPING",[wo]:"REINHARD_TONE_MAPPING",[Ro]:"CINEON_TONE_MAPPING",[Rs]:"ACES_FILMIC_TONE_MAPPING",[Io]:"AGX_TONE_MAPPING",[Po]:"NEUTRAL_TONE_MAPPING",[Co]:"CUSTOM_TONE_MAPPING"};function mp(i,t,e,n,s,r){let a=new We(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Nn;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let d=new Pr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Jt(h,d),f=new Ts(-1,1,1,-1,0,1),_=null,y=null,m=!1,p,M=null,w=[],A=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let g=0;g<w.length;g++){let S=w[g];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){w=E,A=w.length>0&&w[0].isRenderPass===!0;let T=a.width,g=a.height;w.length>0&&o===null&&(o=new We(T,g,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new We(T,g,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(D=>D.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Dn(T,g),r===!0&&(c.format=Fn,c.type=mi)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let D=0;D<w.length;D++){let P=w[D];P.setSize&&P.setSize(T,g),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,T){if(m||E.toneMapping===Mn&&w.length===0)return!1;if(M=T,T!==null){let g=T.width,S=T.height;(a.width!==g||a.height!==S)&&this.setSize(g,S)}return A===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Mn,!0},this.hasRenderPass=function(){return A},this.end=function(E,T){E.toneMapping=p,m=!0;let g=a,S=o;for(let D=0;D<w.length;D++){let P=w[D];P.enabled!==!1&&(P.render(E,S,g,T),P.needsSwap!==!1&&(g=S,S=S===o?l:o))}if(_!==E.outputColorSpace||y!==E.toneMapping){_=E.outputColorSpace,y=E.toneMapping,d.defines={},Xt.getTransfer(_)===$t&&(d.defines.SRGB_TRANSFER="");let D=pp[y];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(M),E.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var ah=new Be,oh=new Dn(1,1),lh=new gs(1),ch=new ls,hh=new Rr,uh=new ms,zc=[],kc=[],Gc=new Float32Array(16),Vc=new Float32Array(9),Hc=new Float32Array(4);function Zi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zc[s];if(r===void 0&&(r=new Float32Array(s),zc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oa(i,t){let e=kc[t];e===void 0&&(e=new Int32Array(t),kc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2fv(this.addr,t),ge(e,t)}}function xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;i.uniform3fv(this.addr,t),ge(e,t)}}function vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4fv(this.addr,t),ge(e,t)}}function yp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Hc.set(n),i.uniformMatrix2fv(this.addr,!1,Hc),ge(e,n)}}function Sp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Vc.set(n),i.uniformMatrix3fv(this.addr,!1,Vc),ge(e,n)}}function Mp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Gc.set(n),i.uniformMatrix4fv(this.addr,!1,Gc),ge(e,n)}}function bp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2iv(this.addr,t),ge(e,t)}}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3iv(this.addr,t),ge(e,t)}}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4iv(this.addr,t),ge(e,t)}}function wp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;i.uniform2uiv(this.addr,t),ge(e,t)}}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;i.uniform3uiv(this.addr,t),ge(e,t)}}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;i.uniform4uiv(this.addr,t),ge(e,t)}}function Ba(i){return i.version===0&&(i.compareFunction=Go,i.needsUpdate=!0),i}function Pp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ba(oh):r=ah,e.setTexture2D(t||r,s)}function Lp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hh,s)}function Np(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ba(lh):r=uh,e.setTextureCube(t||r,s)}function Dp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ch,s)}function Up(i){switch(i){case 5126:return gp;case 35664:return _p;case 35665:return xp;case 35666:return vp;case 35674:return yp;case 35675:return Sp;case 35676:return Mp;case 5124:case 35670:return bp;case 35667:case 35671:return Ap;case 35668:case 35672:return Tp;case 35669:case 35673:return Ep;case 5125:return wp;case 36294:return Rp;case 36295:return Cp;case 36296:return Ip;case 35678:case 36198:case 36298:case 36306:case 35682:return Pp;case 35679:case 36299:case 36307:return Lp;case 35680:case 36300:case 36308:case 36293:return Np;case 36289:case 36303:case 36311:case 36292:return Dp}}function Fp(i,t){i.uniform1fv(this.addr,t)}function Op(i,t){let e=Zi(t,this.size,2);i.uniform2fv(this.addr,e)}function Bp(i,t){let e=Zi(t,this.size,3);i.uniform3fv(this.addr,e)}function zp(i,t){let e=Zi(t,this.size,4);i.uniform4fv(this.addr,e)}function kp(i,t){let e=Zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gp(i,t){let e=Zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vp(i,t){let e=Zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hp(i,t){i.uniform1iv(this.addr,t)}function Wp(i,t){i.uniform2iv(this.addr,t)}function Xp(i,t){i.uniform3iv(this.addr,t)}function qp(i,t){i.uniform4iv(this.addr,t)}function Yp(i,t){i.uniform1uiv(this.addr,t)}function Zp(i,t){i.uniform2uiv(this.addr,t)}function $p(i,t){i.uniform3uiv(this.addr,t)}function Jp(i,t){i.uniform4uiv(this.addr,t)}function Kp(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ba(oh):a=ah;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Qp(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hh,r[a])}function jp(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ba(lh):a=uh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function tm(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);me(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ch,r[a])}function em(i){switch(i){case 5126:return Fp;case 35664:return Op;case 35665:return Bp;case 35666:return zp;case 35674:return kp;case 35675:return Gp;case 35676:return Vp;case 5124:case 35670:return Hp;case 35667:case 35671:return Wp;case 35668:case 35672:return Xp;case 35669:case 35673:return qp;case 5125:return Yp;case 36294:return Zp;case 36295:return $p;case 36296:return Jp;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return Qp;case 35680:case 36300:case 36308:case 36293:return jp;case 36289:case 36303:case 36311:case 36292:return tm}}var nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Up(e.type)}},il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=em(e.type)}},sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},tl=/(\w+)(\])?(\[|\.)?/g;function Wc(i,t){i.seq.push(t),i.map[t.id]=t}function nm(i,t,e){let n=i.name,s=n.length;for(tl.lastIndex=0;;){let r=tl.exec(n),a=tl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wc(e,c===void 0?new nl(o,i,t):new il(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new sl(o),Wc(e,d)),e=d}}}var qi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);nm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var im=37297,sm=0;function rm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qc=new It;function am(i){Xt._getMatrix(qc,Xt.workingColorSpace,i);let t=`mat3( ${qc.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(i)){case os:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+rm(i.getShaderSource(t),o)}else return r}function om(i,t){let e=am(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lm={[Eo]:"Linear",[wo]:"Reinhard",[Ro]:"Cineon",[Rs]:"ACESFilmic",[Io]:"AgX",[Po]:"Neutral",[Co]:"Custom"};function cm(i,t){let e=lm[t];return e===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ua=new G;function hm(){Xt.getLuminanceCoefficients(Ua);let i=Ua.x.toFixed(4),t=Ua.y.toFixed(4),e=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function um(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function dm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function zs(i){return i!==""}function Zc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $c(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(i){return i.replace(pm,mm)}function mm(i,t){let e=kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rl(e)}var gm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jc(i){return i.replace(gm,_m)}function _m(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var xm={[ws]:"SHADOWMAP_TYPE_PCF",[Vi]:"SHADOWMAP_TYPE_VSM"};function vm(i){return xm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ym={[Wi]:"ENVMAP_MODE_REFRACTION"};function Sm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ym[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mm={[Yr]:"ENVMAP_BLENDING_MULTIPLY",[pc]:"ENVMAP_BLENDING_MIX",[mc]:"ENVMAP_BLENDING_ADD"};function bm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mm[i.combine]||"ENVMAP_BLENDING_NONE"}function Am(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=vm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sm(e),d=bm(e),u=um(e),f=dm(r),_=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zs).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zs).join(`
`),m.length>0&&(m+=`
`)):(y=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),m=[Kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mn?"#define TONE_MAPPING":"",e.toneMapping!==Mn?kt.tonemapping_pars_fragment:"",e.toneMapping!==Mn?cm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,om("linearToOutputTexel",e.outputColorSpace),hm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),a=rl(a),a=Zc(a,e),a=$c(a,e),o=rl(o),o=Zc(o,e),o=$c(o,e),a=Jc(a),o=Jc(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Vo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+y+a,w=p+m+o,A=Xc(s,s.VERTEX_SHADER,M),E=Xc(s,s.FRAGMENT_SHADER,w);s.attachShader(_,A),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(A)||"",O=s.getShaderInfoLog(E)||"",R=N.trim(),k=U.trim(),q=O.trim(),H=!0,et=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,E);else{let X=Yc(s,A,"vertex"),Q=Yc(s,E,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+X+`
`+Q)}else R!==""?Rt("WebGLProgram: Program Info Log:",R):(k===""||q==="")&&(et=!1);et&&(P.diagnostics={runnable:H,programLog:R,vertexShader:{log:k,prefix:y},fragmentShader:{log:q,prefix:m}})}s.deleteShader(A),s.deleteShader(E),g=new qi(s,_),S=fm(s,_)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,im)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}var Tm=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ol(t),e.set(t,n)),n}},ol=class{constructor(t){this.id=Tm++,this.code=t,this.usedTimes=0}};function Em(i){return i===ni||i===Ds||i===Us}function wm(i,t,e,n,s,r){let a=new cs,o=new al,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,S,D,P,N,U){let O=P.fog,R=N.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||k,q),et=u[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&Rt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let Q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,j=Q!==void 0?Q.length:0,St=0;R.morphAttributes.position!==void 0&&(St=1),R.morphAttributes.normal!==void 0&&(St=2),R.morphAttributes.color!==void 0&&(St=3);let Dt,$,pt,xt;if(et){let dt=An[et];Dt=dt.vertexShader,$=dt.fragmentShader}else{Dt=g.vertexShader,$=g.fragmentShader;let dt=o.getVertexShaderStage(g),Qt=o.getFragmentShaderStage(g);o.update(g,dt,Qt),pt=dt.id,xt=Qt.id}let Tt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ft=N.isInstancedMesh===!0,he=N.isBatchedMesh===!0,wt=!!g.map,Kt=!!g.matcap,jt=!!H,Vt=jt&&H.isPMREMTexture===!0,be=!!g.aoMap,fe=!!g.lightMap,ze=!!g.bumpMap&&g.wireframe===!1,oe=!!g.normalMap,un=!!g.displacementMap,_e=!!g.emissiveMap,Ze=!!g.metalnessMap,$e=!!g.roughnessMap,Je=g.anisotropy>0,L=g.clearcoat>0,Ke=g.diffuseRoughness>0,se=g.dispersion>0,re=g.retroreflectivity>0,ut=g.iridescence>0,pe=g.sheen>0,Et=g.transmission>0,Pt=Je&&!!g.anisotropyMap,b=L&&!!g.clearcoatMap,x=L&&!!g.clearcoatNormalMap,B=L&&!!g.clearcoatRoughnessMap,tt=Ke&&!!g.diffuseRoughnessMap,K=ut&&!!g.iridescenceMap,st=ut&&!!g.iridescenceThicknessMap,ct=pe&&!!g.sheenColorMap,Y=pe&&!!g.sheenRoughnessMap,Z=!!g.specularMap,at=!!g.specularColorMap,C=!!g.specularIntensityMap,J=Et&&!!g.transmissionMap,W=Et&&!!g.thicknessMap,ot=!!g.gradientMap,it=!!g.alphaMap,rt=g.alphaTest>0,bt=!!g.alphaHash,Bt=!!g.extensions,nt=Mn;g.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let At=Vt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ot={shaderID:et,shaderType:g.type,shaderName:g.name,vertexShader:Dt,fragmentShader:$,defines:g.defines,customVertexShaderID:pt,customFragmentShaderID:xt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:he,batchingColor:he&&N._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&N.instanceColor!==null,instancingMorph:Ft&&N.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Xt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:wt,matcap:Kt,envMap:jt,envMapMode:jt&&H.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?At.length-1:null,envMapSize:Vt?At[0].width:null,aoMap:be,lightMap:fe,bumpMap:ze,normalMap:oe,displacementMap:un,emissiveMap:_e,normalMapObjectSpace:oe&&g.normalMapType===xc,normalMapTangentSpace:oe&&g.normalMapType===Fs,packedNormalMap:oe&&g.normalMapType===Fs&&Em(g.normalMap.format),metalnessMap:Ze,roughnessMap:$e,anisotropy:Je,anisotropyMap:Pt,clearcoat:L,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:Ke,diffuseRoughnessMap:tt,dispersion:se,retroreflection:re,iridescence:ut,iridescenceMap:K,iridescenceThicknessMap:st,sheen:pe,sheenColorMap:ct,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:at,specularIntensityMap:C,transmission:Et,transmissionMap:J,thicknessMap:W,gradientMap:ot,opaque:g.transparent===!1&&g.blending===Hi&&g.alphaToCoverage===!1,alphaMap:it,alphaTest:rt,alphaHash:bt,combine:g.combine,mapUv:wt&&f(g.map.channel),aoMapUv:be&&f(g.aoMap.channel),lightMapUv:fe&&f(g.lightMap.channel),bumpMapUv:ze&&f(g.bumpMap.channel),normalMapUv:oe&&f(g.normalMap.channel),displacementMapUv:un&&f(g.displacementMap.channel),emissiveMapUv:_e&&f(g.emissiveMap.channel),metalnessMapUv:Ze&&f(g.metalnessMap.channel),roughnessMapUv:$e&&f(g.roughnessMap.channel),anisotropyMapUv:Pt&&f(g.anisotropyMap.channel),clearcoatMapUv:b&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:st&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(g.sheenRoughnessMap.channel),specularMapUv:Z&&f(g.specularMap.channel),specularColorMapUv:at&&f(g.specularColorMap.channel),specularIntensityMapUv:C&&f(g.specularIntensityMap.channel),transmissionMapUv:J&&f(g.transmissionMap.channel),thicknessMapUv:W&&f(g.thicknessMap.channel),alphaMapUv:it&&f(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(oe||Je),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!R.attributes.uv&&(wt||it),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&oe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:wt&&g.map.isVideoTexture===!0&&Xt.getTransfer(g.map.colorSpace)===$t,decodeVideoTextureEmissive:_e&&g.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(g.emissiveMap.colorSpace)===$t,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===qe,flipSided:g.side===Te,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Bt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&g.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)S.push(D),S.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(m(S,g),p(S,g),S.push(i.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function p(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let S=u[g.type],D;if(S){let P=An[S];D=Lc.clone(P.uniforms)}else D=g.uniforms;return D}function w(g,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new Am(i,S,g,s),c.push(D),h.set(S,D)),D}function A(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:M,acquireProgram:w,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:T}}function Rm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Cm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,y,m,p){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=_,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=m,M.group=p),t++,M}function l(u,f,_,y,m,p,M){M.reversedDepth===!0&&(m=-m);let w=o(u,f,_,y,m,p);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(u,f,_,y,m,p){let M=o(u,f,_,y,m,p);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||Cm),n.length>1&&n.sort(f||Qc),s.length>1&&s.sort(f||Qc)}function d(){for(let u=t,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Im(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jc,i.set(n,[a])):s>=r.length?(a=new jc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new zt};break;case"SpotLight":e={position:new G,direction:new G,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Lm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nm=0;function Dm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Um(i){let t=new Pm,e=Lm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new ee,a=new ee;function o(c){let h=0,d=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,_=0,y=0,m=0,p=0,M=0,w=0,A=0,E=0,T=0,g=0,S=0,D=0,P=0;c.sort(Dm);for(let U=0,O=c.length;U<O;U++){let R=c[U],k=R.color,q=R.intensity,H=R.distance,et=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ni?et=R.shadow.map.texture:et=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=k.r*q,d+=k.g*q,u+=k.b*q;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],q);P++}else if(R.isSunLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,j=e.get(R);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[_]=j,n.sunShadowMap[_]=et;let St=Q.getViewportCount();for(let Dt=0;Dt<St;Dt++)n.sunShadowMatrix[y+Dt]=Q.getMatrix(Dt),n.sunShadowCascade[y+Dt]=Q._cascadeData[Dt];y+=St,_++}n.sun[f]=X,f++}else if(R.isDirectionalLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,j=e.get(R);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=et,n.directionalShadowMatrix[m]=R.shadow.matrix,E++}n.directional[m]=X,m++}else if(R.isSpotLight){let X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(k).multiplyScalar(q),X.distance=H,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[M]=X;let Q=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,Q.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[M]=Q.matrix,R.castShadow){let j=e.get(R);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.spotShadow[M]=j,n.spotShadowMap[M]=et,g++}M++}else if(R.isRectAreaLight){let X=t.get(R);X.color.copy(k).multiplyScalar(q),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=X,w++}else if(R.isPointLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let Q=R.shadow,j=e.get(R);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=et,n.pointShadowMatrix[p]=R.shadow.matrix,T++}n.point[p]=X,p++}else if(R.isHemisphereLight){let X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(q),X.groundColor.copy(R.groundColor).multiplyScalar(q),n.hemi[A]=X,A++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==M||N.rectAreaLength!==w||N.hemiLength!==A||N.numSunShadows!==_||N.numDirectionalShadows!==E||N.numPointShadows!==T||N.numSpotShadows!==g||N.numSpotMaps!==S||N.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=p,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=M,N.rectAreaLength=w,N.hemiLength=A,N.numSunShadows=_,N.numDirectionalShadows=E,N.numPointShadows=T,N.numSpotShadows=g,N.numSpotMaps=S,N.numLightProbes=P,n.version=Nm++)}function l(c,h){let d=0,u=0,f=0,_=0,y=0,m=0,p=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let A=c[M];if(A.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(p),d++}else if(A.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(A.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),_++}else if(A.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(A.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(A.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(p),f++}else if(A.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function th(i){let t=new Um(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new th(i),t.set(s,[o])):r>=a.length?(o=new th(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bm=`uniform sampler2D shadow_pass;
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
}`,zm=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],km=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],eh=new ee,Bs=new G,el=new G;function Gm(i,t,e){let n=new $n,s=new Gt,r=new Gt,a=new ae,o=new Lr,l=new Nr,c={},h=e.maxTextureSize,d={[ei]:Te,[Te]:ei,[qe]:qe},u=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:Om,fragmentShader:Bm}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new Nn;_.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Jt(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let p=this.type;this.render=function(T,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===qr&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(di),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=p!==this.type;O&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(k=>k.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,k=T.length;R<k;R++){let q=T[R],H=q.shadow;if(H===void 0){Rt("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let et=H.getFrameExtents();s.multiply(et),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||O===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Vi){if(q.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new We(s.x,s.y,{format:ni,type:cn,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new Dn(s.x,s.y,tn),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=Ln,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Se,H.map.depthTexture.magFilter=Se}else q.isPointLight?(H.map=new ks(s.x),H.map.depthTexture=new gs(s.x,ln)):(H.map=new We(s.x,s.y),H.map.depthTexture=new Dn(s.x,s.y,ln)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=Ln,this.type===ws?(H.map.depthTexture.compareFunction=X?ko:zo,H.map.depthTexture.minFilter=Oe,H.map.depthTexture.magFilter=Oe):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Se,H.map.depthTexture.magFilter=Se);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,S);let j=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let St=0;St<Q;St++){let Dt=H.getCamera(St);if(q.isPointLight){let $=H.camera,pt=H.matrix,xt=q.distance||$.far;xt!==$.far&&($.far=xt,$.updateProjectionMatrix()),Bs.setFromMatrixPosition(q.matrixWorld),$.position.copy(Bs),el.copy($.position),el.add(zm[St]),$.up.copy(km[St]),$.lookAt(el),$.updateMatrixWorld(),pt.makeTranslation(-Bs.x,-Bs.y,-Bs.z),eh.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(eh,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,St),i.clear();else{St===0&&(i.setRenderTarget(H.map),i.clear());let $=H.getViewport(St);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(a)}n=H.getFrustum(St),A(g,S,Dt,q,j,this.type)}H.isPointLightShadow!==!0&&this.type===Vi&&M(H,S),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,P,N)};function M(T,g){let S=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new We(s.x,s.y,{format:ni,type:cn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,S,u,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,S,f,y,null)}function w(T,g,S,D){let P=null,N=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)P=N;else if(P=S.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=P.uuid,O=g.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let k=R[O];k===void 0&&(k=P.clone(),R[O]=k,g.addEventListener("dispose",E)),P=k}if(P.visible=g.visible,P.wireframe=g.wireframe,D===Vi?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:d[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let U=i.properties.get(P);U.light=S}return P}function A(T,g,S,D,P,N){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Vi)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let R=t.update(T),k=T.material;if(Array.isArray(k)){let q=R.groups;for(let H=0,et=q.length;H<et;H++){let X=q[H],Q=k[X.materialIndex];if(Q&&Q.visible){let j=w(T,Q,D,N);T.onBeforeShadow(i,T,g,S,R,j,X),i.renderBufferDirect(S,null,R,j,T,X),T.onAfterShadow(i,T,g,S,R,j,X)}}}else if(k.visible){let q=w(T,k,D,N);T.onBeforeShadow(i,T,g,S,R,q,null),i.renderBufferDirect(S,null,R,q,T,null),T.onAfterShadow(i,T,g,S,R,q,null)}}let O=T.children;for(let R=0,k=O.length;R<k;R++)A(O[R],g,S,D,P,N)}function E(T){T.target.removeEventListener("dispose",E);for(let S in c){let D=c[S],P=T.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function Vm(i,t){function e(){let C=!1,J=new ae,W=null,ot=new ae(0,0,0,0);return{setMask:function(it){W!==it&&!C&&(i.colorMask(it,it,it,it),W=it)},setLocked:function(it){C=it},setClear:function(it,rt,bt,Bt,nt){nt===!0&&(it*=Bt,rt*=Bt,bt*=Bt),J.set(it,rt,bt,Bt),ot.equals(J)===!1&&(i.clearColor(it,rt,bt,Bt),ot.copy(J))},reset:function(){C=!1,W=null,ot.set(-1,0,0,0)}}}function n(){let C=!1,J=!1,W=null,ot=null,it=null;return{setReversed:function(rt){if(J!==rt){let bt=t.get("EXT_clip_control");rt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),J=rt;let Bt=it;it=null,this.setClear(Bt)}},getReversed:function(){return J},setTest:function(rt){rt?mt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(rt){W!==rt&&!C&&(i.depthMask(rt),W=rt)},setFunc:function(rt){if(J&&(rt=Cc[rt]),ot!==rt){switch(rt){case mr:i.depthFunc(i.NEVER);break;case gr:i.depthFunc(i.ALWAYS);break;case _r:i.depthFunc(i.LESS);break;case Ni:i.depthFunc(i.LEQUAL);break;case xr:i.depthFunc(i.EQUAL);break;case vr:i.depthFunc(i.GEQUAL);break;case yr:i.depthFunc(i.GREATER);break;case Sr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=rt}},setLocked:function(rt){C=rt},setClear:function(rt){it!==rt&&(it=rt,J&&(rt=1-rt),i.clearDepth(rt))},reset:function(){C=!1,W=null,ot=null,it=null,J=!1}}}function s(){let C=!1,J=null,W=null,ot=null,it=null,rt=null,bt=null,Bt=null,nt=null;return{setTest:function(At){C||(At?mt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(At){J!==At&&!C&&(i.stencilMask(At),J=At)},setFunc:function(At,Ot,dt){(W!==At||ot!==Ot||it!==dt)&&(i.stencilFunc(At,Ot,dt),W=At,ot=Ot,it=dt)},setOp:function(At,Ot,dt){(rt!==At||bt!==Ot||Bt!==dt)&&(i.stencilOp(At,Ot,dt),rt=At,bt=Ot,Bt=dt)},setLocked:function(At){C=At},setClear:function(At){nt!==At&&(i.clearStencil(At),nt=At)},reset:function(){C=!1,J=null,W=null,ot=null,it=null,rt=null,bt=null,Bt=null,nt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],y=null,m=!1,p=null,M=null,w=null,A=null,E=null,T=null,g=null,S=new zt(0,0,0),D=0,P=!1,N=null,U=null,O=null,R=null,k=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,et=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=et>=2);let Q=null,j={},St=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),$=new ae().fromArray(St),pt=new ae().fromArray(Dt);function xt(C,J,W,ot){let it=new Uint8Array(4),rt=i.createTexture();i.bindTexture(C,rt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<W;bt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(J+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return rt}let Tt={};Tt[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(Ni),ze(!1),oe(yo),mt(i.CULL_FACE),be(di);function mt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Ft(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function he(C,J){return u[C]!==J?(i.bindFramebuffer(C,J),u[C]=J,C===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=J),C===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=J),!0):!1}function wt(C,J){let W=_,ot=!1;if(C){W=f.get(J),W===void 0&&(W=[],f.set(J,W));let it=C.textures;if(W.length!==it.length||W[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,bt=it.length;rt<bt;rt++)W[rt]=i.COLOR_ATTACHMENT0+rt;W.length=it.length,ot=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,ot=!0);ot&&i.drawBuffers(W)}function Kt(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let jt={[fi]:i.FUNC_ADD,[Kl]:i.FUNC_SUBTRACT,[Ql]:i.FUNC_REVERSE_SUBTRACT};jt[jl]=i.MIN,jt[tc]=i.MAX;let Vt={[ec]:i.ZERO,[nc]:i.ONE,[ic]:i.SRC_COLOR,[Ao]:i.SRC_ALPHA,[cc]:i.SRC_ALPHA_SATURATE,[oc]:i.DST_COLOR,[rc]:i.DST_ALPHA,[sc]:i.ONE_MINUS_SRC_COLOR,[To]:i.ONE_MINUS_SRC_ALPHA,[lc]:i.ONE_MINUS_DST_COLOR,[ac]:i.ONE_MINUS_DST_ALPHA,[hc]:i.CONSTANT_COLOR,[uc]:i.ONE_MINUS_CONSTANT_COLOR,[dc]:i.CONSTANT_ALPHA,[fc]:i.ONE_MINUS_CONSTANT_ALPHA};function be(C,J,W,ot,it,rt,bt,Bt,nt,At){if(C===di){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(mt(i.BLEND),m=!0),C!==Jl){if(C!==p||At!==P){if((M!==fi||E!==fi)&&(i.blendEquation(i.FUNC_ADD),M=fi,E=fi),At)switch(C){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case So:i.blendFunc(i.ONE,i.ONE);break;case Mo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",C);break}else switch(C){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case So:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mo:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bo:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",C);break}w=null,A=null,T=null,g=null,S.set(0,0,0),D=0,p=C,P=At}return}it=it||J,rt=rt||W,bt=bt||ot,(J!==M||it!==E)&&(i.blendEquationSeparate(jt[J],jt[it]),M=J,E=it),(W!==w||ot!==A||rt!==T||bt!==g)&&(i.blendFuncSeparate(Vt[W],Vt[ot],Vt[rt],Vt[bt]),w=W,A=ot,T=rt,g=bt),(Bt.equals(S)===!1||nt!==D)&&(i.blendColor(Bt.r,Bt.g,Bt.b,nt),S.copy(Bt),D=nt),p=C,P=!1}function fe(C,J){C.side===qe?Ft(i.CULL_FACE):mt(i.CULL_FACE);let W=C.side===Te;J&&(W=!W),ze(W),C.blending===Hi&&C.transparent===!1?be(di):be(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ot=C.stencilWrite;o.setTest(ot),ot&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),_e(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function oe(C){C!==Zl?(mt(i.CULL_FACE),C!==U&&(C===yo?i.cullFace(i.BACK):C===$l?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),U=C}function un(C){C!==O&&(H&&i.lineWidth(C),O=C)}function _e(C,J,W){C?(mt(i.POLYGON_OFFSET_FILL),(R!==J||k!==W)&&(R=J,k=W,a.getReversed()&&(J=-J,W=-W),i.polygonOffset(J,W))):Ft(i.POLYGON_OFFSET_FILL)}function Ze(C){C?mt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function $e(C){C===void 0&&(C=i.TEXTURE0+q-1),Q!==C&&(i.activeTexture(C),Q=C)}function Je(C,J,W){W===void 0&&(Q===null?W=i.TEXTURE0+q-1:W=Q);let ot=j[W];ot===void 0&&(ot={type:void 0,texture:void 0},j[W]=ot),(ot.type!==C||ot.texture!==J)&&(Q!==W&&(i.activeTexture(W),Q=W),i.bindTexture(C,J||Tt[C]),ot.type=C,ot.texture=J)}function L(){let C=j[Q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Ke(){try{i.compressedTexImage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function re(){try{i.texSubImage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function ut(){try{i.texSubImage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function pe(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function Pt(){try{i.texStorage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function b(){try{i.texStorage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function x(){try{i.texImage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function B(){try{i.texImage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function tt(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function K(C,J){d[C]!==J&&(i.pixelStorei(C,J),d[C]=J)}function st(C){$.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function ct(C){pt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),pt.copy(C))}function Y(C,J){let W=c.get(J);W===void 0&&(W=new WeakMap,c.set(J,W));let ot=W.get(C);ot===void 0&&(ot=i.getUniformBlockIndex(J,C.name),i.uniformBlockBinding(J,ot,ot),W.set(C,ot))}function Z(C,J,W){let it=c.get(J).get(C);l[it]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,it,W),l[it]=W)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,j={},u={},l={},f=new WeakMap,_=[],y=null,m=!1,p=null,M=null,w=null,A=null,E=null,T=null,g=null,S=new zt(0,0,0),D=0,P=!1,N=null,U=null,O=null,R=null,k=null,$.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ft,bindFramebuffer:he,drawBuffers:wt,useProgram:Kt,setBlending:be,setMaterial:fe,setFlipSided:ze,setCullFace:oe,setLineWidth:un,setPolygonOffset:_e,setScissorTest:Ze,activeTexture:$e,bindTexture:Je,unbindTexture:L,compressedTexImage2D:Ke,compressedTexImage3D:se,texImage2D:x,texImage3D:B,pixelStorei:K,getParameter:tt,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Pt,texStorage3D:b,texSubImage2D:re,texSubImage3D:ut,compressedTexSubImage2D:pe,compressedTexSubImage3D:Et,scissor:st,viewport:ct,reset:at}}function Hm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,y=new FinalizationRegistry(b=>_.delete(b)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,x){return m?new OffscreenCanvas(b,x):Ui("canvas")}function M(b,x,B){let tt=1,K=Pt(b);if((K.width>B||K.height>B)&&(tt=B/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&b instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&b instanceof ImageBitmap||typeof VideoFrame!="undefined"&&b instanceof VideoFrame){let st=Math.floor(tt*K.width),ct=Math.floor(tt*K.height);u===void 0&&(u=p(st,ct));let Y=x?p(st,ct):u;return Y.width=st,Y.height=ct,Y.getContext("2d").drawImage(b,0,0,st,ct),Rt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+st+"x"+ct+")."),Y}else return"data"in b&&Rt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function w(b){return b.generateMipmaps}function A(b){i.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(b,x,B,tt,K,st=!1){if(b!==null){if(i[b]!==void 0)return i[b];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ct;tt&&(ct=t.get("EXT_texture_norm16"),ct||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8),B===i.UNSIGNED_SHORT&&ct&&(Y=ct.R16_EXT),B===i.SHORT&&ct&&(Y=ct.R16_SNORM_EXT)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),x===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8),B===i.UNSIGNED_SHORT&&ct&&(Y=ct.RG16_EXT),B===i.SHORT&&ct&&(Y=ct.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_SHORT&&ct&&(Y=ct.RGB16_EXT),B===i.SHORT&&ct&&(Y=ct.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let Z=st?os:Xt.getTransfer(K);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=Z===$t?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ct&&(Y=ct.RGBA16_EXT),B===i.SHORT&&ct&&(Y=ct.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function g(b,x){let B;return b?x===null||x===ln||x===mi?B=i.DEPTH24_STENCIL8:x===tn?B=i.DEPTH32F_STENCIL8:x===Xi&&(B=i.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ln||x===mi?B=i.DEPTH_COMPONENT24:x===tn?B=i.DEPTH_COMPONENT32F:x===Xi&&(B=i.DEPTH_COMPONENT16),B}function S(b,x){return w(b)===!0||b.isFramebufferTexture&&b.minFilter!==Se&&b.minFilter!==Oe?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function D(b){let x=new WeakRef(b);n.get(b).__ref=x,_.add(x),y.register(b,x,x)}function P(b){let x=n.get(b).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function N(b){O(b.target)}function U(b){R(b.target)}function O(b){b.removeEventListener("dispose",N),P(b),q(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&d.delete(b)}function R(b){b.removeEventListener("dispose",U),P(b),et(b)}function k(){for(let b of _){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?R(x):O(x))}_.clear(),d.clear()}function q(b){let x=n.get(b);if(x.__webglInit===void 0)return;let B=b.source,tt=f.get(B);if(tt){let K=tt[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(b),Object.keys(tt).length===0&&f.delete(B)}n.remove(b)}function H(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let B=b.source,tt=f.get(B);delete tt[x.__cacheKey],a.memory.textures--}function et(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let B=b.depthTexture;if(B&&B.renderTarget===b&&O(B),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let st=0;st<x.__webglFramebuffer[K].length;st++)i.deleteFramebuffer(x.__webglFramebuffer[K][st]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let tt=b.textures;for(let K=0,st=tt.length;K<st;K++){let ct=n.get(tt[K]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(tt[K])}n.remove(b)}let X=0;function Q(){X=0}function j(){return X}function St(b){X=b}function Dt(){let b=X;return b>=s.maxTextures&&Rt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,b}function $(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function pt(b,x){let B=n.get(b);if(b.isVideoTexture&&pe(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&B.__version!==b.version){let tt=b.image;if(tt===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(B,b,x);return}}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function xt(b,x){let B=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){fe(B,b,x);return}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Tt(b,x){let B=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){fe(B,b,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function mt(b,x){let B=n.get(b);if(b.version>0&&B.__version!==b.version){ze(B,b,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let Ft={[Mr]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[br]:i.MIRRORED_REPEAT},he={[Se]:i.NEAREST,[gc]:i.NEAREST_MIPMAP_NEAREST,[Cs]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[Jr]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},wt={[yc]:i.NEVER,[Go]:i.ALWAYS,[Sc]:i.LESS,[zo]:i.LEQUAL,[Mc]:i.EQUAL,[ko]:i.GEQUAL,[bc]:i.GREATER,[Ac]:i.NOTEQUAL};function Kt(b,x){if(x.type===tn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Oe||x.magFilter===Jr||x.magFilter===Cs||x.magFilter===Un||x.minFilter===Oe||x.minFilter===Jr||x.minFilter===Cs||x.minFilter===Un)&&Rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,Ft[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Ft[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Ft[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,he[x.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,he[x.minFilter]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,wt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Se||x.minFilter!==Cs&&x.minFilter!==Un||x.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function jt(b,x){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",N),D(x));let tt=x.source,K=f.get(tt);K===void 0&&(K={},f.set(tt,K));let st=$(x);if(st!==b.__cacheKey){K[st]===void 0&&(K[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[st].usedTimes++;let ct=K[b.__cacheKey];ct!==void 0&&(K[b.__cacheKey].usedTimes--,ct.usedTimes===0&&H(x)),b.__cacheKey=st,b.__webglTexture=K[st].texture}return B}function Vt(b,x,B){return Math.floor(Math.floor(b/B)/x)}function be(b,x,B,tt){let st=b.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,tt,x.data);else{st.sort((C,J)=>C.start-J.start);let ct=0;for(let C=1;C<st.length;C++){let J=st[ct],W=st[C],ot=J.start+J.count,it=Vt(W.start,x.width,4),rt=Vt(J.start,x.width,4);W.start<=ot+1&&it===rt&&Vt(W.start+W.count-1,x.width,4)===it?J.count=Math.max(J.count,W.start+W.count-J.start):(++ct,st[ct]=W)}st.length=ct+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let C=0,J=st.length;C<J;C++){let W=st[C],ot=Math.floor(W.start/4),it=Math.ceil(W.count/4),rt=ot%x.width,bt=Math.floor(ot/x.width),Bt=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,rt,bt,Bt,nt,B,tt,x.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function fe(b,x,B){let tt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(tt=i.TEXTURE_3D);let K=jt(b,x),st=x.source;e.bindTexture(tt,b.__webglTexture,i.TEXTURE0+B);let ct=n.get(st);if(st.version!==ct.__version||K===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap!="undefined"&&x.image instanceof ImageBitmap)===!1){let nt=Xt.getPrimaries(Xt.workingColorSpace),At=x.colorSpace===On?null:Xt.getPrimaries(x.colorSpace),Ot=x.colorSpace===On||nt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=M(x.image,!1,s.maxTextureSize);Z=Et(x,Z);let at=r.convert(x.format,x.colorSpace),C=r.convert(x.type),J=T(x.internalFormat,at,C,x.normalized,x.colorSpace,x.isVideoTexture);Kt(tt,x);let W,ot=x.mipmaps,it=x.isVideoTexture!==!0,rt=ct.__version===void 0||K===!0,bt=st.dataReady,Bt=S(x,Z);if(x.isDepthTexture)J=g(x.format===Fn,x.type),rt&&(it?e.texStorage2D(i.TEXTURE_2D,1,J,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,at,C,null));else if(x.isDataTexture)if(ot.length>0){it&&rt&&e.texStorage2D(i.TEXTURE_2D,Bt,J,ot[0].width,ot[0].height);for(let nt=0,At=ot.length;nt<At;nt++)W=ot[nt],it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,at,C,W.data):e.texImage2D(i.TEXTURE_2D,nt,J,W.width,W.height,0,at,C,W.data);x.generateMipmaps=!1}else it?(rt&&e.texStorage2D(i.TEXTURE_2D,Bt,J,Z.width,Z.height),bt&&be(x,Z,at,C)):e.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,at,C,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){it&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,J,ot[0].width,ot[0].height,Z.depth);for(let nt=0,At=ot.length;nt<At;nt++)if(W=ot[nt],x.format!==hn)if(at!==null)if(it){if(bt)if(x.layerUpdates.size>0){let Ot=Zo(W.width,W.height,x.format,x.type);for(let dt of x.layerUpdates){let Qt=W.data.subarray(dt*Ot/W.data.BYTES_PER_ELEMENT,(dt+1)*Ot/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,dt,W.width,W.height,1,at,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Z.depth,at,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,J,W.width,W.height,Z.depth,0,W.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Z.depth,at,C,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,J,W.width,W.height,Z.depth,0,at,C,W.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{it&&rt&&e.texStorage2D(i.TEXTURE_2D,Bt,J,ot[0].width,ot[0].height);for(let nt=0,At=ot.length;nt<At;nt++)W=ot[nt],x.format!==hn?at!==null?it?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,at,W.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,J,W.width,W.height,0,W.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,at,C,W.data):e.texImage2D(i.TEXTURE_2D,nt,J,W.width,W.height,0,at,C,W.data)}else if(x.isDataArrayTexture)if(it){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,J,Z.width,Z.height,Z.depth),bt)if(x.layerUpdates.size>0){let nt=Zo(Z.width,Z.height,x.format,x.type);for(let At of x.layerUpdates){let Ot=Z.data.subarray(At*nt/Z.data.BYTES_PER_ELEMENT,(At+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,Z.width,Z.height,1,at,C,Ot)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,C,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,at,C,Z.data);else if(x.isData3DTexture)it?(rt&&e.texStorage3D(i.TEXTURE_3D,Bt,J,Z.width,Z.height,Z.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,C,Z.data)):e.texImage3D(i.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,at,C,Z.data);else if(x.isFramebufferTexture){if(rt)if(it)e.texStorage2D(i.TEXTURE_2D,Bt,J,Z.width,Z.height);else{let nt=Z.width,At=Z.height;for(let Ot=0;Ot<Bt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,J,nt,At,0,at,C,null),nt>>=1,At>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let nt=i.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),Z.parentNode!==nt){nt.appendChild(Z),d.add(x),nt.onpaint=At=>{let Ot=At.changedElements;for(let dt of d)Ot.includes(dt.image)&&(dt.needsUpdate=!0)},nt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Ot=i.RGBA,dt=i.RGBA,Qt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ot,dt,Qt,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(it&&rt){let nt=Pt(ot[0]);e.texStorage2D(i.TEXTURE_2D,Bt,J,nt.width,nt.height)}for(let nt=0,At=ot.length;nt<At;nt++)W=ot[nt],it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,C,W):e.texImage2D(i.TEXTURE_2D,nt,J,at,C,W);x.generateMipmaps=!1}else if(it){if(rt){let nt=Pt(Z);e.texStorage2D(i.TEXTURE_2D,Bt,J,nt.width,nt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,C,Z)}else e.texImage2D(i.TEXTURE_2D,0,J,at,C,Z);w(x)&&x.mipmapsAutoUpdate===!0&&A(tt),ct.__version=st.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function ze(b,x,B){if(x.image.length!==6)return;let tt=jt(b,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+B);let st=n.get(K);if(K.version!==st.__version||tt===!0){e.activeTexture(i.TEXTURE0+B);let ct=Xt.getPrimaries(Xt.workingColorSpace),Y=x.colorSpace===On?null:Xt.getPrimaries(x.colorSpace),Z=x.colorSpace===On||ct===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=x.isCompressedTexture||x.image[0].isCompressedTexture,C=x.image[0]&&x.image[0].isDataTexture,J=[];for(let dt=0;dt<6;dt++)!at&&!C?J[dt]=M(x.image[dt],!0,s.maxCubemapSize):J[dt]=C?x.image[dt].image:x.image[dt],J[dt]=Et(x,J[dt]);let W=J[0],ot=r.convert(x.format,x.colorSpace),it=r.convert(x.type),rt=T(x.internalFormat,ot,it,x.normalized,x.colorSpace),bt=x.isVideoTexture!==!0,Bt=st.__version===void 0||tt===!0,nt=K.dataReady,At=S(x,W);Kt(i.TEXTURE_CUBE_MAP,x);let Ot;if(x.isDepthTexture){if(rt=g(x.format===Fn,x.type),Bt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,rt,W.width,W.height);else for(let dt=0;dt<6;dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,W.width,W.height,0,ot,it,null)}else if(at){bt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,rt,W.width,W.height);for(let dt=0;dt<6;dt++){Ot=J[dt].mipmaps;for(let Qt=0;Qt<Ot.length;Qt++){let xe=Ot[Qt];x.format!==hn?ot!==null?bt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt,0,0,xe.width,xe.height,ot,xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt,rt,xe.width,xe.height,0,xe.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt,0,0,xe.width,xe.height,ot,it,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt,rt,xe.width,xe.height,0,ot,it,xe.data)}}}else{if(Ot=x.mipmaps,bt&&Bt){Ot.length>0&&At++;let dt=Pt(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,rt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(C){bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,J[dt].width,J[dt].height,ot,it,J[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,J[dt].width,J[dt].height,0,ot,it,J[dt].data);for(let Qt=0;Qt<Ot.length;Qt++){let zn=Ot[Qt].image[dt].image;bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt+1,0,0,zn.width,zn.height,ot,it,zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt+1,rt,zn.width,zn.height,0,ot,it,zn.data)}}else{bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ot,it,J[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,ot,it,J[dt]);for(let Qt=0;Qt<Ot.length;Qt++){let xe=Ot[Qt];bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt+1,0,0,ot,it,xe.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Qt+1,rt,ot,it,xe.image[dt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),st.__version=K.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function oe(b,x,B,tt,K,st){let ct=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),Z=T(B.internalFormat,ct,Y,B.normalized,B.colorSpace),at=n.get(x),C=n.get(B);if(C.__renderTarget=x,!at.__hasExternalTextures){let J=Math.max(1,x.width>>st),W=Math.max(1,x.height>>st);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,st,Z,J,W,x.depth,0,ct,Y,null):e.texImage2D(K,st,Z,J,W,0,ct,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,C.__webglTexture,0,re(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,C.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function un(b,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let tt=x.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,st=g(x.stencilBuffer,K),ct=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),st,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),st,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,st,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,b)}else{let tt=x.textures;for(let K=0;K<tt.length;K++){let st=tt[K],ct=r.convert(st.format,st.colorSpace),Y=r.convert(st.type),Z=T(st.internalFormat,ct,Y,st.normalized,st.colorSpace);ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),Z,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(b,x,B){let tt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let st=tt?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||st.width!==x.width||st.height!==x.height)&&(st.width=x.width,st.height=x.height,x.depthTexture.needsUpdate=!0),tt?mt(x.depthTexture,0):pt(x.depthTexture,0);let ct=K.__webglTexture,Y=re(x),Z=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,at=x.depthTexture.format===Fn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ln)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ct,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ct,0);else if(x.depthTexture.format===Fn)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ct,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(b){let x=n.get(b),B=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let tt=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),tt){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=tt}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let tt=0;tt<6;tt++)_e(x.__webglFramebuffer[tt],b,tt);else b.texture.mipmaps.length>0?_e(x.__webglFramebuffer[0],b,0):_e(x.__webglFramebuffer,b,0);else if(B){x.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[tt]),x.__webglDepthbuffer[tt]===void 0)x.__webglDepthbuffer[tt]=i.createRenderbuffer(),un(x.__webglDepthbuffer[tt],b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),un(x.__webglDepthbuffer,b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(b,x,B){let tt=n.get(b);x!==void 0&&oe(tt.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ze(b)}function Je(b){let x=b.texture,B=n.get(b),tt=n.get(x);b.addEventListener("dispose",U),D(b);let K=b.textures,st=b.isWebGLCubeRenderTarget===!0,ct=K.length>1;if(ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=x.version,a.memory.textures++),st){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let Z=0;Z<x.mipmaps.length;Z++)B.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else B.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)B.__webglFramebuffer[Y]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ct)for(let Y=0,Z=K.length;Y<Z;Y++){let at=n.get(K[Y]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&ut(b)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<K.length;Y++){let Z=K[Y];B.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let at=r.convert(Z.format,Z.colorSpace),C=r.convert(Z.type),J=T(Z.internalFormat,at,C,Z.normalized,Z.colorSpace,b.isXRRenderTarget===!0),W=re(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,J,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),un(B.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)oe(B.__webglFramebuffer[Y][Z],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else oe(B.__webglFramebuffer[Y],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(x)?A(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Y=0,Z=K.length;Y<Z;Y++){let at=K[Y],C=n.get(at),J=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(J=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,C.__webglTexture),Kt(J,at),oe(B.__webglFramebuffer,b,at,i.COLOR_ATTACHMENT0+Y,J,0),w(at)&&A(J)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Y=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,tt.__webglTexture),Kt(Y,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)oe(B.__webglFramebuffer[Z],b,x,i.COLOR_ATTACHMENT0,Y,Z);else oe(B.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,Y,0);w(x)?A(Y):x.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&Ze(b)}function L(b){let x=b.textures;for(let B=0,tt=x.length;B<tt;B++){let K=x[B];if(w(K)&&K.mipmapsAutoUpdate===!0){let st=E(b),ct=n.get(K).__webglTexture;e.bindTexture(st,ct),A(st),e.unbindTexture()}}}let Ke=[];function se(b){if(b.samples>0){if(ut(b)===!1){let x=b.textures,B=b.width,tt=b.height,K=i.COLOR_BUFFER_BIT,st=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(b),Y=x.length>1;if(Y)for(let at=0;at<x.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<x.length;at++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let C=n.get(x[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,B,tt,0,0,B,tt,K,i.NEAREST),l===!0&&(Ke.length=0,Ke.push(i.COLOR_ATTACHMENT0+at),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Ke.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let at=0;at<x.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let C=n.get(x[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,C,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function re(b){return Math.min(s.maxSamples,b.samples)}function ut(b){let x=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function pe(b){let x=a.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function Et(b,x){let B=b.colorSpace,tt=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==as&&B!==On&&(Xt.getTransfer(B)===$t?(tt!==hn||K!==ke)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",B)),x}function Pt(b){return typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame!="undefined"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=St,this.setTexture2D=pt,this.setTexture2DArray=xt,this.setTexture3D=Tt,this.setTextureCube=mt,this.rebindTextures=$e,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ut,this.dispose=k}function Wm(i,t){function e(n,s=On){let r,a=Xt.getTransfer(s);if(n===ke)return i.UNSIGNED_BYTE;if(n===Qr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===No)return i.BYTE;if(n===Do)return i.SHORT;if(n===Xi)return i.UNSIGNED_SHORT;if(n===Kr)return i.INT;if(n===ln)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===Oo)return i.ALPHA;if(n===Bo)return i.RGB;if(n===hn)return i.RGBA;if(n===Ln)return i.DEPTH_COMPONENT;if(n===Fn)return i.DEPTH_STENCIL;if(n===ta)return i.RED;if(n===ea)return i.RED_INTEGER;if(n===ni)return i.RG;if(n===na)return i.RG_INTEGER;if(n===ia)return i.RGBA_INTEGER;if(n===Is||n===Ps||n===Ls||n===Ns)if(a===$t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Is)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Is)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===ra||n===aa||n===oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ca||n===ha||n===ua||n===da||n===Ds||n===fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===la||n===ca)return a===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ua)return r.COMPRESSED_R11_EAC;if(n===da)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ds)return r.COMPRESSED_RG11_EAC;if(n===fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Sa||n===Ma||n===ba||n===Aa||n===Ta||n===Ea||n===wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_a)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ma)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ba)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Aa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ta)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ea)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return a===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===Ca||n===Ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return a===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pa||n===La||n===Us||n===Na)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Us)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qm=`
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

}`,ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _s(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Sn({vertexShader:Xm,fragmentShader:qm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cl=class extends pn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null,y=typeof XRWebGLBinding!="undefined",m=new ll,p={},M=e.getContextAttributes(),w=null,A=null,E=[],T=[],g=new Gt,S=null,D=null,P=new Pe;P.viewport=new ae;let N=new Pe;N.viewport=new ae;let U=[P,N],O=new Wr,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pt=E[$];return pt===void 0&&(pt=new Bi,E[$]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function($){let pt=E[$];return pt===void 0&&(pt=new Bi,E[$]=pt),pt.getGripSpace()},this.getHand=function($){let pt=E[$];return pt===void 0&&(pt=new Bi,E[$]=pt),pt.getHandSpace()};function q($){let pt=T.indexOf($.inputSource);if(pt===-1)return;let xt=E[pt];xt!==void 0&&(xt.update($.inputSource,$.frame,c||a),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",et);for(let $=0;$<E.length;$++){let pt=T[$];pt!==null&&(T[$]=null,E[$].disconnect(pt))}R=null,k=null,m.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,A=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",et),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Tt=null,mt=null;M.depth&&(mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=M.stencil?Fn:Ln,Tt=M.stencil?mi:ln);let Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new We(u.textureWidth,u.textureHeight,{format:hn,type:ke,depthTexture:new Dn(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new We(f.framebufferWidth,f.framebufferHeight,{format:hn,type:ke,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et($){for(let pt=0;pt<$.removed.length;pt++){let xt=$.removed[pt],Tt=T.indexOf(xt);Tt>=0&&(T[Tt]=null,E[Tt].disconnect(xt))}for(let pt=0;pt<$.added.length;pt++){let xt=$.added[pt],Tt=T.indexOf(xt);if(Tt===-1){for(let Ft=0;Ft<E.length;Ft++)if(Ft>=T.length){T.push(xt),Tt=Ft;break}else if(T[Ft]===null){T[Ft]=xt,Tt=Ft;break}if(Tt===-1)break}let mt=E[Tt];mt&&mt.connect(xt)}}function X($,pt){pt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let pt=$.near,xt=$.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),O.near=N.near=P.near=pt,O.far=N.far=P.far=xt,(R!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),R=O.near,k=O.far),O.layers.mask=$.layers.mask|6,P.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let Tt=$.parent,mt=O.cameras;X(O,Tt);for(let Ft=0;Ft<mt.length;Ft++)X(mt[Ft],Tt);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),Q($,O,Tt)};function Q($,pt,xt){xt===null?$.matrix.copy(pt.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(pt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pt.projectionMatrix),$.projectionMatrixInverse.copy(pt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Tr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function($){return p[$]};let j=null;function St($,pt){if(h=pt.getViewerPose(c||a),_=pt,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let Tt=!1;xt.length!==O.cameras.length&&(O.cameras.length=0,Tt=!0);for(let wt=0;wt<xt.length;wt++){let Kt=xt[wt],jt=null;if(f!==null)jt=f.getViewport(Kt);else{let be=d.getViewSubImage(u,Kt);jt=be.viewport,wt===0&&(t.setRenderTargetTextures(A,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(A))}let Vt=U[wt];Vt===void 0&&(Vt=new Pe,Vt.layers.enable(wt),Vt.viewport=new ae,U[wt]=Vt),Vt.matrix.fromArray(Kt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Kt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(jt.x,jt.y,jt.width,jt.height),wt===0&&(O.matrix.copy(Vt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Tt===!0&&O.cameras.push(Vt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let wt=d.getDepthInformation(xt[0]);wt&&wt.isValid&&wt.texture&&m.init(wt,s.renderState)}if(mt&&mt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let wt=0;wt<xt.length;wt++){let Kt=xt[wt].camera;if(Kt){let jt=p[Kt];jt||(jt=new _s,p[Kt]=jt);let Vt=d.getCameraImage(Kt);jt.sourceTexture=Vt}}}}for(let xt=0;xt<E.length;xt++){let Tt=T[xt],mt=E[xt];Tt!==null&&mt!==void 0&&mt.update(Tt,pt,c||a)}j&&j($,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),_=null}let Dt=new nh;Dt.setAnimationLoop(St),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}},Ym=new ee,dh=new It;dh.set(-1,0,0,0,1,0,0,0,1);function Zm(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xo(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,w,A){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,A)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Te&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Te&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),w=M.envMap,A=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(A)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(dh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Te&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $m(i,t,e,n){let s={},r={};function a(M,w){let A=w.program;n.uniformBlockBinding(M,A,s[M.id])}function o(M,w){let A=s[M.id];A===void 0&&(_(M),A=l(M),s[M.id]=A,M.addEventListener("dispose",m));let E=w.program;n.updateUBOMapping(M,E);let T=t.render.frame;r[M.id]!==T&&(c(M),r[M.id]=T)}function l(M){let w=i.createBuffer(),A=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],A=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,g=A.length;T<g;T++){let S=A[T];if(Array.isArray(S))for(let D=0,P=S.length;D<P;D++)h(S[D],T,D,E);else h(S,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,A,E){if(u(M,w,A,E)===!0){let T=M.__offset,g=M.value;if(Array.isArray(g)){let S=0;for(let D=0;D<g.length;D++){let P=g[D],N=y(P,!0);d(P,M.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,M.__data)}}function d(M,w,A){typeof M=="number"||typeof M=="boolean"?w[A]=M:M.isMatrix3?(w[A]=M.elements[0],w[A+1]=M.elements[1],w[A+2]=M.elements[2],w[A+3]=0,w[A+4]=M.elements[3],w[A+5]=M.elements[4],w[A+6]=M.elements[5],w[A+7]=0,w[A+8]=M.elements[6],w[A+9]=M.elements[7],w[A+10]=M.elements[8],w[A+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-A),A):M.toArray(w,A)}function u(M,w,A,E){let T=M.value,g=w+"_"+A;if(Array.isArray(T)){E[g]===void 0&&(E[g]=[]);let S=E[g],D=!1;for(let P=0;P<T.length;P++)f(T[P],S,P)===!0&&(D=!0);return D}return f(T,E,g)}function f(M,w,A){if(w[A]===void 0)return typeof M=="number"||typeof M=="boolean"?w[A]=M:ArrayBuffer.isView(M)?w[A]=M.slice():w[A]=M.clone(),!0;{let E=w[A];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return w[A]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function _(M){let w=M.uniforms,A=0,E=16;for(let g=0,S=w.length;g<S;g++){let D=Array.isArray(w[g])?w[g]:[w[g]];for(let P=0,N=D.length;P<N;P++){let U=D[P],O=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(w[g])||Array.isArray(U.value),k=A;for(let H=0,et=O.length;H<et;H++){let X=O[H],Q=y(X,R),j=A%E,St=j%Q.boundary,Dt=j+St;A+=St,Dt!==0&&E-Dt<Q.storage&&(A+=E-Dt),H===0&&(k=A),A+=Q.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((A-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}let T=A%E;return T>0&&(A+=E-T),M.__size=A,M.__cache={},this}function y(M,w){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=16,A.storage=48):M.isMatrix4?(A.boundary=16,A.storage=64):M.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(M){let w=M.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var Jm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function Km(){return bn===null&&(bn=new ds(Jm,16,16,ni,cn),bn.name="DFG_LUT",bn.minFilter=Oe,bn.magFilter=Oe,bn.wrapS=fn,bn.wrapT=fn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var Fa=class{constructor(t={}){let{canvas:e=Ec(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ke}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=f,m=new Set([ia,na,ea]),p=new Set([ke,ln,Xi,mi,Qr,jr]),M=new Uint32Array(4),w=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},E=null,T=null,g=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,U=null,O=null,R=null,k=null;this._outputColorSpace=Ie;let q=0,H=0,et=null,X=-1,Q=null,j=new ae,St=new ae,Dt=null,$=new zt(0),pt=0,xt=e.width,Tt=e.height,mt=1,Ft=null,he=null,wt=new ae(0,0,xt,Tt),Kt=new ae(0,0,xt,Tt),jt=!1,Vt=new $n,be=new Ir,fe=!1,ze=!1,oe=new ee,un=new G,_e=new ae,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function Je(){return et===null?mt:1}let L=n;function Ke(v,I){return e.getContext(v,I)}let se,re,ut,pe,Et,Pt,b,x,B,tt,K,st,ct,Y,Z,at,C,J,W,ot,it,rt,bt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",dt,!1),L===null){let I="webgl2";if(L=Ke(I,v),L===null)throw Ke(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(v){throw e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Ct("WebGLRenderer: "+v.message),v}function Bt(){se=new lp(L),se.init(),it=new Wm(L,se),re=new Kf(L,se,t,it),ut=new Vm(L,se),re.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),O=L.createFramebuffer(),R=L.createFramebuffer(),k=L.createFramebuffer(),pe=new up(L),Et=new Rm,Pt=new Hm(L,se,ut,Et,re,it,pe),b=new op(P),x=new du(L),rt=new $f(L,x),B=new cp(L,x,pe,rt),tt=new fp(L,B,x,rt,pe),J=new dp(L,re,Pt),Z=new Qf(Et),K=new wm(P,b,se,re,rt,Z),st=new Zm(P,Et),ct=new Im,Y=new Fm(se),C=new Zf(P,b,ut,tt,_,l),at=new Gm(P,tt,re),bt=new $m(L,pe,re,ut),W=new Jf(L,se,pe),ot=new hp(L,se,pe),pe.programs=K.programs,P.capabilities=re,P.extensions=se,P.properties=Et,P.renderLists=ct,P.shadowMap=at,P.state=ut,P.info=pe}y!==ke&&(D=new mp(y,e.width,e.height,o,s,r));let nt=new cl(P,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=se.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=se.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(v){v!==void 0&&(mt=v,this.setSize(xt,Tt,!1))},this.getSize=function(v){return v.set(xt,Tt)},this.setSize=function(v,I,V=!0){if(nt.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=v,Tt=I,e.width=Math.floor(v*mt),e.height=Math.floor(I*mt),V===!0&&(e.style.width=v+"px",e.style.height=I+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(xt*mt,Tt*mt).floor()},this.setDrawingBufferSize=function(v,I,V){xt=v,Tt=I,mt=V,e.width=Math.floor(v*V),e.height=Math.floor(I*V),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(y===ke){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(j)},this.getViewport=function(v){return v.copy(wt)},this.setViewport=function(v,I,V,F){v.isVector4?wt.set(v.x,v.y,v.z,v.w):wt.set(v,I,V,F),ut.viewport(j.copy(wt).multiplyScalar(Je()).round())},this.getScissor=function(v){return v.copy(Kt)},this.setScissor=function(v,I,V,F){v.isVector4?Kt.set(v.x,v.y,v.z,v.w):Kt.set(v,I,V,F),ut.scissor(St.copy(Kt).multiplyScalar(Je()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(v){ut.setScissorTest(jt=v)},this.setOpaqueSort=function(v){Ft=v},this.setTransparentSort=function(v){he=v},this.getClearColor=function(v){return v.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,V=!0){let F=0;if(v){let z=!1;if(et!==null){let ht=et.texture.format;z=m.has(ht)}if(z){let ht=et.texture.type,_t=p.has(ht),lt=C.getClearColor(),gt=C.getClearAlpha(),Mt=lt.r,Ut=lt.g,Ht=lt.b;_t?(M[0]=Mt,M[1]=Ut,M[2]=Ht,M[3]=gt,L.clearBufferuiv(L.COLOR,0,M)):(w[0]=Mt,w[1]=Ut,w[2]=Ht,w[3]=gt,L.clearBufferiv(L.COLOR,0,w))}else F|=L.COLOR_BUFFER_BIT}I&&(F|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(F|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&L.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),C.dispose(),ct.dispose(),Y.dispose(),Pt.dispose(),Et.dispose(),b.dispose(),tt.dispose(),B.dispose(),rt.dispose(),bt.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",dl),nt.removeEventListener("sessionend",fl),ii.stop()};function At(v){v.preventDefault(),Ho("WebGLRenderer: Context Lost."),N=!0}function Ot(){Ho("WebGLRenderer: Context Restored."),N=!1;let v=pe.autoReset,I=at.enabled,V=at.autoUpdate,F=at.needsUpdate,z=at.type;Bt(),pe.autoReset=v,at.enabled=I,at.autoUpdate=V,at.needsUpdate=F,at.type=z}function dt(v){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Qt(v){let I=v.target;I.removeEventListener("dispose",Qt),xe(I)}function xe(v){zn(v),Et.remove(v)}function zn(v){let I=Et.get(v).programs;I!==void 0&&(I.forEach(function(V){K.releaseProgram(V)}),v.isShaderMaterial&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,V,F,z,ht){I===null&&(I=Ze);let _t=z.isMesh&&z.matrixWorld.determinantAffine()<0,lt=xh(v,I,V,F,z);ut.setMaterial(F,_t);let gt=V.index,Mt=1;if(F.wireframe===!0){if(gt=B.getWireframeAttribute(V),gt===void 0)return;Mt=2}let Ut=V.drawRange,Ht=V.attributes.position,vt=Ut.start*Mt,Wt=(Ut.start+Ut.count)*Mt;ht!==null&&(vt=Math.max(vt,ht.start*Mt),Wt=Math.min(Wt,(ht.start+ht.count)*Mt)),gt!==null?(vt=Math.max(vt,0),Wt=Math.min(Wt,gt.count)):Ht!=null&&(vt=Math.max(vt,0),Wt=Math.min(Wt,Ht.count));let ue=Wt-vt;if(ue<0||ue===1/0)return;rt.setup(z,F,lt,V,gt);let ne,te=W;if(gt!==null&&(ne=x.get(gt),te=ot,te.setIndex(ne)),z.isMesh)F.wireframe===!0?(ut.setLineWidth(F.wireframeLinewidth*Je()),te.setMode(L.LINES)):te.setMode(L.TRIANGLES);else if(z.isLine){let Ee=F.linewidth;Ee===void 0&&(Ee=1),ut.setLineWidth(Ee*Je()),z.isLineSegments?te.setMode(L.LINES):z.isLineLoop?te.setMode(L.LINE_LOOP):te.setMode(L.LINE_STRIP)}else z.isPoints?te.setMode(L.POINTS):z.isSprite&&te.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(se.get("WEBGL_multi_draw"))te.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ee=z._multiDrawStarts,yt=z._multiDrawCounts,Ue=z._multiDrawCount,Zt=gt?x.get(gt).bytesPerElement:1,si=Et.get(F).currentProgram.getUniforms();for(let we=0;we<Ue;we++)si.setValue(L,"_gl_DrawID",we),te.render(Ee[we]/Zt,yt[we])}else if(z.isInstancedMesh)te.renderInstances(vt,ue,z.count);else if(V.isInstancedBufferGeometry){let Ee=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,yt=Math.min(V.instanceCount,Ee);te.renderInstances(vt,ue,yt)}else te.render(vt,ue)};function ul(v,I,V,F){U!==null&&v.isNodeMaterial&&U.setObject(F,v),fe===!0&&Z.setState(v,V,!1),v.transparent===!0&&v.side===qe&&v.forceSinglePass===!1?(v.side=Te,v.needsUpdate=!0,Ki(v,I,F),v.side=ei,v.needsUpdate=!0,Ki(v,I,F),v.side=qe):Ki(v,I,F)}this.compile=function(v,I,V=null){V===null&&(V=v),U!==null&&U.renderStart(v,I,V),T=Y.get(V),T.init(I),S.push(T),V.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),v!==V&&v.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),ze=this.localClippingEnabled,fe=Z.init(this.clippingPlanes,ze),fe===!0&&Z.setGlobalState(this.clippingPlanes,I),U!==null&&at.render(T.state.shadowsArray,V,I);let F=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ht=z.material;if(ht)if(Array.isArray(ht))for(let _t=0;_t<ht.length;_t++){let lt=ht[_t];ul(lt,V,I,z),F.add(lt)}else ul(ht,V,I,z),F.add(ht)}),T=S.pop(),U!==null&&U.renderEnd(),F},this.compileAsync=function(v,I,V=null){let F=this.compile(v,I,V);return new Promise(z=>{function ht(){if(F.forEach(function(_t){let gt=Et.get(_t).currentProgram;(gt===void 0||gt.isReady())&&F.delete(_t)}),F.size===0){z(v);return}setTimeout(ht,10)}se.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ka=null;function gh(v){ka&&ka(v)}function dl(){ii.stop()}function fl(){ii.start()}let ii=new nh;ii.setAnimationLoop(gh),typeof self!="undefined"&&ii.setContext(self),this.setAnimationLoop=function(v){ka=v,nt.setAnimationLoop(v),v===null?ii.stop():ii.start()},nt.addEventListener("sessionstart",dl),nt.addEventListener("sessionend",fl),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(v,I);let V=nt.enabled===!0&&nt.isPresenting===!0,F=D!==null&&(et===null||V)&&D.begin(P,et);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(I),I=nt.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,I,et),T=Y.get(v,S.length),T.init(I),T.state.textureUnits=Pt.getTextureUnits(),S.push(T),oe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?be.setFromArrayCamera(I):Vt.setFromProjectionMatrix(oe,je,I.reversedDepth),ze=this.localClippingEnabled,fe=Z.init(this.clippingPlanes,ze),E=ct.get(v,g.length),E.init(),g.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let _t=P.xr.getDepthSensingMesh();_t!==null&&Ga(_t,I,-1/0,P.sortObjects)}Ga(v,I,0,P.sortObjects),E.finish(),U!==null&&U.updateLights(T.state.lightsArray),P.sortObjects===!0&&E.sort(Ft,he),$e=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,$e&&C.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),fe===!0&&Z.beginShadows();let z=T.state.shadowsArray;if(at.render(z,v,I),fe===!0&&Z.endShadows(),(F&&D.hasRenderPass())===!1){let _t=E.opaque,lt=E.transmissive;if(T.setupLights(),I.isArrayCamera){let gt=I.cameras;if(lt.length>0)for(let Mt=0,Ut=gt.length;Mt<Ut;Mt++){let Ht=gt[Mt];ml(_t,lt,v,Ht)}$e&&C.render(v);for(let Mt=0,Ut=gt.length;Mt<Ut;Mt++){let Ht=gt[Mt];pl(E,v,Ht,Ht.viewport)}}else lt.length>0&&ml(_t,lt,v,I),$e&&C.render(v),pl(E,v,I)}et!==null&&H===0&&(Pt.updateMultisampleRenderTarget(et),Pt.updateRenderTargetMipmap(et)),F&&D.end(P),v.isScene===!0&&v.onAfterRender(P,v,I),rt.resetDefaultState(),X=-1,Q=null,S.pop(),S.length>0?(T=S[S.length-1],Pt.setTextureUnits(T.state.textureUnits),fe===!0&&Z.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,U!==null&&U.renderEnd()};function Ga(v,I,V,F){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let _t=I.isArrayCamera?be:Vt;if(!v.frustumCulled||v.intersectsFrustum(_t)){F&&_e.setFromMatrixPosition(v.matrixWorld).applyMatrix4(oe);let lt=tt.update(v),gt=v.material;gt.visible&&E.push(v,lt,gt,V,_e.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let _t=I.isArrayCamera?be:Vt;if(!v.frustumCulled||v.intersectsFrustum(_t)){let lt=tt.update(v),gt=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),_e.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),_e.copy(lt.boundingSphere.center)),_e.applyMatrix4(v.matrixWorld).applyMatrix4(oe)),Array.isArray(gt)){let Mt=lt.groups;for(let Ut=0,Ht=Mt.length;Ut<Ht;Ut++){let vt=Mt[Ut],Wt=gt[vt.materialIndex];Wt&&Wt.visible&&E.push(v,lt,Wt,V,_e.z,vt,I)}}else gt.visible&&E.push(v,lt,gt,V,_e.z,null,I)}}}let ht=v.children;for(let _t=0,lt=ht.length;_t<lt;_t++)Ga(ht[_t],I,V,F)}function pl(v,I,V,F){let{opaque:z,transmissive:ht,transparent:_t}=v;T.setupLightsView(V),fe===!0&&Z.setGlobalState(P.clippingPlanes,V),F&&ut.viewport(j.copy(F)),z.length>0&&Hs(z,I,V),ht.length>0&&Hs(ht,I,V),_t.length>0&&Hs(_t,I,V),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function ml(v,I,V,F){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[F.id]===void 0){let vt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[F.id]=new We(1,1,{generateMipmaps:!0,type:vt?cn:ke,minFilter:Un,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xt.workingColorSpace})}let ht=T.state.transmissionRenderTarget[F.id],_t=F.viewport||j;ht.setSize(_t.z*P.transmissionResolutionScale,_t.w*P.transmissionResolutionScale);let lt=P.getRenderTarget(),gt=P.getActiveCubeFace(),Mt=P.getActiveMipmapLevel();P.setRenderTarget(ht),P.getClearColor($),pt=P.getClearAlpha(),pt<1&&P.setClearColor(16777215,.5),P.clear(),$e&&C.render(V);let Ut=P.toneMapping;P.toneMapping=Mn;let Ht=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),T.setupLightsView(F),fe===!0&&Z.setGlobalState(P.clippingPlanes,F),Hs(v,V,F),Pt.updateMultisampleRenderTarget(ht),Pt.updateRenderTargetMipmap(ht),se.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Wt=0,ue=I.length;Wt<ue;Wt++){let ne=I[Wt],{object:te,geometry:Ee,material:yt,group:Ue}=ne;if(yt.side===qe&&te.layers.test(F.layers)){let Zt=yt.side;yt.side=Te,yt.needsUpdate=!0,gl(te,V,F,Ee,yt,Ue),yt.side=Zt,yt.needsUpdate=!0,vt=!0}}vt===!0&&(Pt.updateMultisampleRenderTarget(ht),Pt.updateRenderTargetMipmap(ht))}P.setRenderTarget(lt,gt,Mt),P.setClearColor($,pt),Ht!==void 0&&(F.viewport=Ht),P.toneMapping=Ut}function Hs(v,I,V){let F=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ht=v.length;z<ht;z++){let _t=v[z],{object:lt,geometry:gt,group:Mt}=_t,Ut=_t.material;Ut.allowOverride===!0&&F!==null&&(Ut=F),lt.layers.test(V.layers)&&gl(lt,I,V,gt,Ut,Mt)}}function gl(v,I,V,F,z,ht){U!==null&&z.isNodeMaterial&&U.setObject(v,z),v.onBeforeRender(P,I,V,F,z,ht),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(P,I,V,F,v,ht),z.transparent===!0&&z.side===qe&&z.forceSinglePass===!1?(z.side=Te,z.needsUpdate=!0,P.renderBufferDirect(V,I,F,z,v,ht),z.side=ei,z.needsUpdate=!0,P.renderBufferDirect(V,I,F,z,v,ht),z.side=qe):P.renderBufferDirect(V,I,F,z,v,ht),v.onAfterRender(P,I,V,F,z,ht)}function _l(v){let I=0;for(let V of v)V.texture!==null&&I++;return I}function Ki(v,I,V){I.isScene!==!0&&(I=Ze);let F=Et.get(v),z=T.state.lights,ht=T.state.shadowsArray,_t=z.state.version,lt=K.getParameters(v,z.state,ht,I,V,T.state.lightProbeGridArray),gt=K.getProgramCacheKey(lt),Mt=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,F.fog=I.fog;let Ut=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=b.get(v.envMap||F.environment,Ut),F.envMapRotation=F.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Mt===void 0&&(v.addEventListener("dispose",Qt),Mt=new Map,F.programs=Mt,F.programVariants=new Map);let Ht=Mt.get(gt);if(Ht!==void 0){if(F.currentProgram===Ht&&F.lightsStateVersion===_t)return vl(v,lt),Ht}else lt.uniforms=K.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,V,lt),v.onBeforeCompile(lt,P),Ht=K.acquireProgram(lt,gt),Mt.set(gt,Ht),F.uniforms=lt.uniforms;let vt=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(vt.clippingPlanes=Z.uniform),vl(v,lt),F.needsLights=yh(v),F.lightsStateVersion=_t,F.needsLights&&(vt.ambientLightColor.value=z.state.ambient,vt.lightProbe.value=z.state.probe,vt.sunLights.value=z.state.sun,vt.sunLightShadows.value=z.state.sunShadow,vt.directionalLights.value=z.state.directional,vt.directionalLightShadows.value=z.state.directionalShadow,vt.spotLights.value=z.state.spot,vt.spotLightShadows.value=z.state.spotShadow,vt.rectAreaLights.value=z.state.rectArea,vt.ltc_1.value=z.state.rectAreaLTC1,vt.ltc_2.value=z.state.rectAreaLTC2,vt.pointLights.value=z.state.point,vt.pointLightShadows.value=z.state.pointShadow,vt.hemisphereLights.value=z.state.hemi,vt.sunShadowMatrix.value=z.state.sunShadowMatrix,vt.sunShadowCascade.value=z.state.sunShadowCascade,vt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,vt.spotLightMatrix.value=z.state.spotLightMatrix,vt.spotLightMap.value=z.state.spotLightMap,vt.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=_l(T.state.lightProbeGridArray),F.currentProgram=Ht,F.uniformsList=null,Ht}function _h(v,I,V,F,z){let ht=Et.get(v),_t=ht.currentProgram.id+","+F+","+z,lt=ht.programVariants.get(_t);return lt===void 0?(lt=Ki(v,I,V),ht.programVariants.set(_t,lt)):(ht.currentProgram=lt,ht.uniformsList=null,ht.outputColorSpace=F,ht.toneMapping=z),lt}function xl(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=qi.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function vl(v,I){let V=Et.get(v);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function xh(v,I,V,F,z){I.isScene!==!0&&(I=Ze),Pt.resetTextureUnits();let ht=I.fog,_t=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?I.environment:null,lt=et===null?P.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Xt.workingColorSpace,gt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Mt=b.get(F.envMap||_t,gt),Ut=F.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ht=!!V.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),vt=!!V.morphAttributes.position,Wt=!!V.morphAttributes.normal,ue=!!V.morphAttributes.color,ne=Mn;F.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ne=P.toneMapping);let te=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ee=te!==void 0?te.length:0,yt=Et.get(F),Ue=T.state.lights;if(fe===!0&&(ze===!0||v!==Q)){let le=v===Q&&F.id===X;Z.setState(F,v,le)}let Zt=!1,si=!1;F.version===yt.__version?yt.needsLights&&yt.lightsStateVersion!==Ue.state.version||z.isBatchedMesh&&yt.batching===!1||!z.isBatchedMesh&&yt.batching===!0||z.isBatchedMesh&&yt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&yt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&yt.instancing===!1||!z.isInstancedMesh&&yt.instancing===!0||z.isSkinnedMesh&&yt.skinning===!1||!z.isSkinnedMesh&&yt.skinning===!0||z.isInstancedMesh&&yt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&yt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&yt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&yt.instancingMorph===!1&&z.morphTexture!==null||yt.envMap!==Mt||F.fog===!0&&yt.fog!==ht||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Z.numPlanes||yt.numIntersection!==Z.numIntersection)||yt.vertexAlphas!==Ut||yt.vertexTangents!==Ht||yt.morphTargets!==vt||yt.morphNormals!==Wt||yt.morphColors!==ue||yt.morphTargetsCount!==Ee||yt.numLightProbeGrids!==_l(T.state.lightProbeGridArray)?Zt=!0:(yt.outputColorSpace!==lt||yt.toneMapping!==ne)&&(si=!0):(Zt=!0,yt.__version=F.version);let we=yt.currentProgram;(Zt===!0||si===!0)&&(we=si===!0?_h(F,I,z,lt,ne):Ki(F,I,z),U&&F.isNodeMaterial&&U.onUpdateProgram(F,we,yt));let Ws=!1,kn=!1,ri=!1,Yt=we.getUniforms(),Ae=yt.uniforms;if(ut.useProgram(we.program)&&(Ws=!0,kn=!0,ri=!0),F.id!==X&&(X=F.id,kn=!0),Ws||Q!==v){ut.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Yt.setValue(L,"projectionMatrix",v.projectionMatrix),Yt.setValue(L,"viewMatrix",v.matrixWorldInverse);let ve=Yt.map.cameraPosition;ve!==void 0&&ve.setValue(L,un.setFromMatrixPosition(v.matrixWorld)),re.logarithmicDepthBuffer&&Yt.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Yt.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,kn=!0,ri=!0)}if(yt.needsLights&&(Ue.state.sunShadowMap.length>0&&Yt.setValue(L,"sunShadowMap",Ue.state.sunShadowMap,Pt),Ue.state.directionalShadowMap.length>0&&Yt.setValue(L,"directionalShadowMap",Ue.state.directionalShadowMap,Pt),Ue.state.spotShadowMap.length>0&&Yt.setValue(L,"spotShadowMap",Ue.state.spotShadowMap,Pt),Ue.state.pointShadowMap.length>0&&Yt.setValue(L,"pointShadowMap",Ue.state.pointShadowMap,Pt)),z.isSkinnedMesh){Yt.setOptional(L,z,"bindMatrix"),Yt.setOptional(L,z,"bindMatrixInverse");let le=z.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),Yt.setValue(L,"boneTexture",le.boneTexture,Pt))}z.isBatchedMesh&&(Yt.setOptional(L,z,"batchingTexture"),Yt.setValue(L,"batchingTexture",z._matricesTexture,Pt),Yt.setOptional(L,z,"batchingIdTexture"),Yt.setValue(L,"batchingIdTexture",z._indirectTexture,Pt),Yt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Yt.setValue(L,"batchingColorTexture",z._colorsTexture,Pt));let en=V.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&J.update(z,V,we),(kn||yt.receiveShadow!==z.receiveShadow)&&(yt.receiveShadow=z.receiveShadow,Yt.setValue(L,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&I.environment!==null&&(Ae.envMapIntensity.value=I.environmentIntensity),Ae.dfgLUT!==void 0&&(Ae.dfgLUT.value=Km()),kn){if(Yt.setValue(L,"toneMappingExposure",P.toneMappingExposure),yt.needsLights&&vh(Ae,ri),ht&&F.fog===!0&&st.refreshFogUniforms(Ae,ht),st.refreshMaterialUniforms(Ae,F,mt,Tt,T.state.transmissionRenderTarget[v.id]),yt.needsLights&&yt.numLightProbeGrids>0){let le=A,ve=0;for(let Tn of T.state.lightProbeGridArray)Tn.texture!==null&&(le.textures[ve]=Tn.texture,le.min[ve]=Tn.boundingBox.min,le.max[ve]=Tn.boundingBox.max,le.resolution[ve]=Tn.resolution,ve++);for(let Tn in le)le[Tn].length=ve;Ae.probesSH.value=le.textures,Ae.probesMin.value=le.min,Ae.probesMax.value=le.max,Ae.probesResolution.value=le.resolution}qi.upload(L,xl(yt),Ae,Pt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(qi.upload(L,xl(yt),Ae,Pt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Yt.setValue(L,"center",z.center),Yt.setValue(L,"modelViewMatrix",z.modelViewMatrix),Yt.setValue(L,"normalMatrix",z.normalMatrix),Yt.setValue(L,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let le=F.uniformsGroups;for(let ve=0,Tn=le.length;ve<Tn;ve++){let Sl=le[ve];bt.update(Sl,we),bt.bind(Sl,we)}}return we}function vh(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function yh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(v,I,V){let F=Et.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Et.get(v.texture).__webglTexture=I,Et.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:V,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let V=Et.get(v);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,V=0){et=v,q=I,H=V;let F=null,z=!1,ht=!1;if(v){let lt=Et.get(v);if(lt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(L.FRAMEBUFFER,lt.__webglFramebuffer),j.copy(v.viewport),St.copy(v.scissor),Dt=v.scissorTest,ut.viewport(j),ut.scissor(St),ut.setScissorTest(Dt),X=-1;return}else if(lt.__webglFramebuffer===void 0)Pt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Pt.rebindTextures(v,Et.get(v.texture).__webglTexture,Et.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ut=v.depthTexture;if(lt.__boundDepthTexture!==Ut){if(Ut!==null&&Et.has(Ut)&&(v.width!==Ut.image.width||v.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(v)}}let gt=v.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(ht=!0);let Mt=Et.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Mt[I])?F=Mt[I][V]:F=Mt[I],z=!0):v.samples>0&&Pt.useMultisampledRTT(v)===!1?F=Et.get(v).__webglMultisampledFramebuffer:Array.isArray(Mt)?F=Mt[V]:F=Mt,j.copy(v.viewport),St.copy(v.scissor),Dt=v.scissorTest}else j.copy(wt).multiplyScalar(mt).floor(),St.copy(Kt).multiplyScalar(mt).floor(),Dt=jt;if(V!==0&&(F=O),ut.bindFramebuffer(L.FRAMEBUFFER,F)&&ut.drawBuffers(v,F),ut.viewport(j),ut.scissor(St),ut.setScissorTest(Dt),z){let lt=Et.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,lt.__webglTexture,V)}else if(ht){let lt=I;for(let gt=0;gt<v.textures.length;gt++){let Mt=Et.get(v.textures[gt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+gt,Mt.__webglTexture,V,lt)}}else if(v!==null&&V!==0){let lt=Et.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,lt.__webglTexture,V)}X=-1};function yl(v){let I=Et.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=re.textureFormatReadable(v.format),I.__typeReadable=re.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,V,F,z,ht,_t,lt=0){if(!(v&&v.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Et.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_t!==void 0&&(gt=gt[_t],Array.isArray(gt)&&(gt=gt[0])),gt){ut.bindFramebuffer(L.FRAMEBUFFER,gt);try{let Mt=v.textures[lt],Ut=Mt.format,Ht=Mt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let vt=yl(Mt);if(vt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-F&&V>=0&&V<=v.height-z&&L.readPixels(I,V,F,z,it.convert(Ut),it.convert(Ht),ht)}finally{let Mt=et!==null?Et.get(et).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(v,I,V,F,z,ht,_t,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Et.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_t!==void 0&&(gt=gt[_t],Array.isArray(gt)&&(gt=gt[0])),gt)if(I>=0&&I<=v.width-F&&V>=0&&V<=v.height-z){ut.bindFramebuffer(L.FRAMEBUFFER,gt);let Mt=v.textures[lt],Ut=Mt.format,Ht=Mt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let vt=yl(Mt);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Wt),L.bufferData(L.PIXEL_PACK_BUFFER,ht.byteLength,L.STREAM_READ),L.readPixels(I,V,F,z,it.convert(Ut),it.convert(Ht),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let ue=et!==null?Et.get(et).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,ue);let ne=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Rc(L,ne,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Wt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ht),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Wt),L.deleteSync(ne),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,V=0){let F=Math.pow(2,-V),z=Math.floor(v.image.width*F),ht=Math.floor(v.image.height*F),_t=I!==null?I.x:0,lt=I!==null?I.y:0;Pt.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,_t,lt,z,ht),ut.unbindTexture()},this.copyTextureToTexture=function(v,I,V=null,F=null,z=0,ht=0){let _t,lt,gt,Mt,Ut,Ht,vt,Wt,ue,ne=v.isCompressedTexture?v.mipmaps[ht]:v.image;if(V!==null)_t=V.max.x-V.min.x,lt=V.max.y-V.min.y,gt=V.isBox3?V.max.z-V.min.z:1,Mt=V.min.x,Ut=V.min.y,Ht=V.isBox3?V.min.z:0;else{let Yt=Math.pow(2,-z);_t=Math.floor(ne.width*Yt),lt=Math.floor(ne.height*Yt),v.isDataArrayTexture?gt=ne.depth:v.isData3DTexture?gt=Math.floor(ne.depth*Yt):gt=1,Mt=0,Ut=0,Ht=0}F!==null?(vt=F.x,Wt=F.y,ue=F.z):(vt=0,Wt=0,ue=0);let te=it.convert(I.format),Ee=it.convert(I.type),yt;I.isData3DTexture?(Pt.setTexture3D(I,0),yt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Pt.setTexture2DArray(I,0),yt=L.TEXTURE_2D_ARRAY):(Pt.setTexture2D(I,0),yt=L.TEXTURE_2D),ut.activeTexture(L.TEXTURE0),ut.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),ut.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ut.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let Ue=ut.getParameter(L.UNPACK_ROW_LENGTH),Zt=ut.getParameter(L.UNPACK_IMAGE_HEIGHT),si=ut.getParameter(L.UNPACK_SKIP_PIXELS),we=ut.getParameter(L.UNPACK_SKIP_ROWS),Ws=ut.getParameter(L.UNPACK_SKIP_IMAGES);ut.pixelStorei(L.UNPACK_ROW_LENGTH,ne.width),ut.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ne.height),ut.pixelStorei(L.UNPACK_SKIP_PIXELS,Mt),ut.pixelStorei(L.UNPACK_SKIP_ROWS,Ut),ut.pixelStorei(L.UNPACK_SKIP_IMAGES,Ht);let kn=v.isDataArrayTexture||v.isData3DTexture,ri=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let Yt=Et.get(v),Ae=Et.get(I),en=Et.get(Yt.__renderTarget),le=Et.get(Ae.__renderTarget);ut.bindFramebuffer(L.READ_FRAMEBUFFER,en.__webglFramebuffer),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ve=0;ve<gt;ve++)kn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(v).__webglTexture,z,Ht+ve),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(I).__webglTexture,ht,ue+ve)),L.blitFramebuffer(Mt,Ut,Mt+_t,Ut+lt,vt,Wt,vt+_t,Wt+lt,L.DEPTH_BUFFER_BIT,L.NEAREST);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Et.has(v)){let Yt=Et.get(v),Ae=Et.get(I);ut.bindFramebuffer(L.READ_FRAMEBUFFER,R),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,k);for(let en=0;en<gt;en++)kn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Yt.__webglTexture,z,Ht+en):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Yt.__webglTexture,z),ri?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.__webglTexture,ht,ue+en):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ae.__webglTexture,ht),z!==0?L.blitFramebuffer(Mt,Ut,Mt+_t,Ut+lt,vt,Wt,vt+_t,Wt+lt,L.COLOR_BUFFER_BIT,L.NEAREST):ri?L.copyTexSubImage3D(yt,ht,vt,Wt,ue+en,Mt,Ut,_t,lt):L.copyTexSubImage2D(yt,ht,vt,Wt,Mt,Ut,_t,lt);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ri?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(yt,ht,vt,Wt,ue,_t,lt,gt,te,Ee,ne.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(yt,ht,vt,Wt,ue,_t,lt,gt,te,ne.data):L.texSubImage3D(yt,ht,vt,Wt,ue,_t,lt,gt,te,Ee,ne):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ht,vt,Wt,_t,lt,te,Ee,ne.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ht,vt,Wt,ne.width,ne.height,te,ne.data):L.texSubImage2D(L.TEXTURE_2D,ht,vt,Wt,_t,lt,te,Ee,ne);ut.pixelStorei(L.UNPACK_ROW_LENGTH,Ue),ut.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Zt),ut.pixelStorei(L.UNPACK_SKIP_PIXELS,si),ut.pixelStorei(L.UNPACK_SKIP_ROWS,we),ut.pixelStorei(L.UNPACK_SKIP_IMAGES,Ws),ht===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(yt),ut.unbindTexture()},this.initRenderTarget=function(v){Et.get(v).__webglFramebuffer===void 0&&Pt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Pt.setTextureCube(v,0):v.isData3DTexture?Pt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Pt.setTexture2DArray(v,0):Pt.setTexture2D(v,0),ut.unbindTexture()},this.resetState=function(){q=0,H=0,et=null,ut.reset(),rt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};var za=class extends hi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new vn;t.deleteAttribute("uv");let e=new Kn({side:Te}),n=new Kn,s=new ui(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ps(t,n,6),o=new Me;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Jt(t,$i(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Jt(t,$i(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Jt(t,$i(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Jt(t,$i(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Jt(t,$i(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Jt(t,$i(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function $i(i){return new vs({color:0,emissive:16777215,emissiveIntensity:i})}var fh="data:image/png;base64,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";var Lt=2.35,Ye=4.6,Bn=.055,Ne=(i,t=.6,e=0,n={})=>new Kn({color:i,roughness:t,metalness:e,...n});function jm(){return{wall:Ne(2373980,.82),groove:Ne(1715016,.9),white:Ne(16053747,.7),frame:Ne(12174028,.34,.75),steel:Ne(11450564,.3,.85),glass:Ne(12571614,.04,.1,{transparent:!0,opacity:.13,side:qe,depthWrite:!1,envMapIntensity:1.7}),mark:new Zn({color:16777215,transparent:!0,opacity:.85}),paving:Ne(10135219,.95),tile:Ne(12167310,.42,.05),inner:Ne(13482908,.9),timber:Ne(11105354,.55),counter:Ne(9067579,.6),red:Ne(12784666,.5),mat:Ne(2568255,1),leaf:Ne(3103292,.8,0,{side:qe}),pot:Ne(3819355,.7),glow:new Zn({color:16773590}),dark:Ne(1055018,.4,.3)}}function Nt(i,t,e,n,s,r,a,o,l=!0){let c=new Jt(new vn(e,n,s),t);return c.position.set(r,a,o),c.castShadow=l,c.receiveShadow=!0,i.add(c),c}function De(i,t,e=Lt,n=!0){let s=new ce;if(Nt(s,i.frame,Bn,e,.045,Bn/2,e/2,0),Nt(s,i.frame,Bn,e,.045,t-Bn/2,e/2,0),Nt(s,i.frame,t,Bn,.045,t/2,e-Bn/2,0),Nt(s,i.frame,t,.11,.045,t/2,.055,0),Nt(s,i.glass,t-Bn*2,e-Bn-.11,.012,t/2,(e+.11-Bn)/2,0,!1),n){let r=Math.max(3,Math.round((t-.2)/.11));for(let a=0;a<r;a++)Nt(s,i.mark,.05,.05,.016,.1+(t-.2)*(a+.5)/r,1.05,0,!1)}return s}function Ge(i,t,e,n=0){return t.position.set(e,0,n),i.add(t),t}function hl(i,t,e,n=0){Nt(i,t.frame,e,.2,.2,n,Lt+.1,.07),Nt(i,t.dark,.26,.065,.07,n,Lt+.07,.2),Nt(i,t.red,.03,.02,.01,n+.08,Lt+.07,.237,!1);for(let s of[-1,1])Nt(i,t.frame,.05,Lt,.25,n+s*(e/2+.024),Lt/2,.035)}function Ji(i,t,e){let n=(Ye-e)/2;if(!(n<.02))for(let s of[-1,1]){let r=s*(e/2+n/2);Nt(i,t.wall,n,Lt+.2,.2,r,(Lt+.2)/2,.03);let a=Math.floor(n/.24);for(let o=1;o<a;o++)Nt(i,t.groove,.014,Lt+.2,.012,r-n/2+n*o/a,(Lt+.2)/2,.131,!1)}}function ph(i,t,e,n,s){let r=Nt(i,t.steel,e,.03,.035,0,s,0),a=Nt(i,t.steel,n,.03,.03,0,s-.03,0),o=new Jt(new yn(.03,.03,.08,16),t.red);i.add(o);let l=(c,h,d,u,f)=>{c.position.x=(h+u)/2,c.position.z=(d+f)/2,c.rotation.y=-Math.atan2(f-d,u-h)};return(c,h,d,u)=>{let f=d-c,_=u-h,y=Math.min(Math.hypot(f,_),e+n-.001),m=(e*e-n*n+y*y)/(2*y),p=Math.sqrt(Math.max(0,e*e-m*m)),M=f/y,w=_/y,A=c+M*m-w*p,E=h+w*m+M*p,T=c+M*m+w*p,g=h+w*m-M*p,[S,D]=E>g?[A,E]:[T,g];l(r,c,h,S,D),l(a,S,D,d,u),o.position.set(S,s-.015,D)}}var Vs=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,mh={single(i){let t=new ce,e=1.5;Ji(t,i,e*2),Ge(t,De(i,e),-e);let n=Ge(t,De(i,e+.05),-.05,.07);return hl(t,i,e*2),{g:t,pose:s=>{n.position.x=-.05-Vs(s)*(e-.1)}}},double(i){let t=new ce,e=1.08;Ji(t,i,e*4),Ge(t,De(i,e),-e*2),Ge(t,De(i,e),e);let n=Ge(t,De(i,e),-e,.07),s=Ge(t,De(i,e),0,.07);return hl(t,i,e*4),{g:t,pose:r=>{let a=Vs(r)*(e-.08);n.position.x=-e-a,s.position.x=a}}},telescopic(i){let t=new ce,e=.74;Ji(t,i,e*6),Ge(t,De(i,e),-e*3),Ge(t,De(i,e),e*2);let n=Ge(t,De(i,e),-e*2,.06),s=Ge(t,De(i,e),-e,.12),r=Ge(t,De(i,e),e,.06),a=Ge(t,De(i,e),0,.12);return hl(t,i,e*6),{g:t,pose:o=>{let l=Vs(o)*(e-.05);n.position.x=-e*2-l,s.position.x=-e-l*2,r.position.x=e+l,a.position.x=l*2}}},swing(i){let t=new ce,e=1.15,n=.95;Ji(t,i,e+n*2),Ge(t,De(i,n),-e/2-n),Ge(t,De(i,n),e/2);let s=new ce;s.position.set(-e/2,0,.03),t.add(s),s.add(De(i,e)),Nt(s,i.steel,.03,.9,.03,e-.12,1.1,.07),Nt(t,i.frame,e+n*2,.2,.12,0,Lt+.1,0),Nt(t,i.steel,.75,.13,.13,-.1,Lt+.09,.12);let r=ph(t,i,.42,.5,Lt-.02);return{g:t,pose:a=>{let o=Vs(a)*1.45;s.rotation.y=-o;let l=.62;r(.12,.14,-e/2+Math.cos(o)*l,.06+Math.sin(o)*l)}}},existing(i){let t=new ce,e=1.1;Ji(t,i,e+.14);for(let r of[-1,1])Nt(t,i.white,.07,Lt,.28,r*(e/2+.035),Lt/2,.02);Nt(t,i.white,e+.14,.2,.28,0,Lt+.1,.02);let n=new ce;n.position.set(-e/2,0,.06),t.add(n),Nt(n,i.timber,e,Lt-.01,.05,e/2,Lt/2,0);for(let r of[.62,1.66])Nt(n,i.counter,e-.32,r<1?.8:.9,.012,e/2,r,.027,!1);Nt(n,i.steel,.05,.22,.03,e-.09,1.05,.04),Nt(n,i.steel,.14,.025,.025,e-.14,1.07,.075),Nt(t,i.red,.8,.14,.14,-.05,Lt+.1,.17);let s=ph(t,i,.42,.5,Lt-.03);return Nt(t,i.steel,.16,.16,.02,e/2+.42,1.05,.14),Nt(t,i.red,.09,.09,.02,e/2+.42,1.05,.156),{g:t,pose:r=>{let a=Vs(r)*1.4;n.rotation.y=-a;let o=.62;s(.12,.2,-e/2+Math.cos(a)*o,.1+Math.sin(a)*o)}}},revolving(i){let t=new ce,e=1.12;Ji(t,i,e*2+.1);let n=(r,a,o,l=e+.05)=>{let c=new Jt(new yn(l,l,a,64),o);c.position.y=r,c.castShadow=c.receiveShadow=!0,t.add(c)};n(Lt+.11,.24,i.frame),n(.012,.024,i.mat);for(let r of[Math.PI/2,-Math.PI/2]){let a=new Jt(new yn(e,e,Lt,32,1,!0,r-.75,1.5),i.glass);a.position.y=Lt/2,t.add(a);for(let o of[-.75,.75])Nt(t,i.frame,.06,Lt,.06,Math.sin(r+o)*e,Lt/2,Math.cos(r+o)*e)}let s=new ce;t.add(s);for(let r=0;r<4;r++){let a=new ce;a.rotation.y=r*Math.PI/2,a.add(De(i,e-.05,Lt-.02)),s.add(a)}return Nt(s,i.steel,.07,Lt,.07,0,Lt/2,0),{g:t,spin:!0,pose:r=>{s.rotation.y=Math.PI/4+r*Math.PI*1.5}}}};function tg(i,t){let e=new ce;t.add(e),Nt(e,i.wall,Ye+.6,.95,.3,0,Lt+.2+.475,-.02),Nt(e,i.white,1.62,.8,.05,0,Lt+.69,.145);for(let a of[-1,1])Nt(e,i.wall,.3,Lt+.2,.3,a*(Ye/2+.15),(Lt+.2)/2,-.02);Nt(e,i.red,Ye+.6,.06,.34,0,Lt+1.18,-.01),Nt(e,i.paving,Ye+.9,.12,1.7,0,-.06,.95),Nt(e,i.tile,Ye+.4,.12,2.9,0,-.06,-1.45),Nt(e,i.mat,1.9,.014,.85,0,.007,.85,!1),Nt(e,i.inner,Ye+.6,Lt+1.15,.08,0,(Lt+1.15)/2,-2.86);for(let a of[-1,1])Nt(e,i.inner,.04,Lt+1.1,2.75,a*(Ye/2+.22),(Lt+1.1)/2,-1.5),Nt(e,i.wall,.06,Lt+1.15,2.86,a*(Ye/2+.27),(Lt+1.15)/2,-1.44);Nt(e,i.frame,Ye+.62,.035,.05,0,Lt+.215,.14),Nt(e,i.wall,Ye+.6,.08,2.9,0,Lt+1.12,-1.45),Nt(e,i.white,Ye+.4,.04,2.7,0,Lt+.66,-1.45,!1),Nt(e,i.counter,1.5,1.02,.5,-.75,.51,-2.2),Nt(e,i.white,1.6,.05,.6,-.75,1.04,-2.2),Nt(e,i.timber,Ye,.9,.03,0,2,-2.8,!1);for(let a of[-1.3,0,1.3])Nt(e,i.glow,.7,.02,.12,a,Lt+.62,-1.4,!1);let n=(a,o,l)=>{let c=new Jt(new yn(.19*l,.15*l,.4*l,28),i.white);c.position.set(a,.2*l,o),c.castShadow=!0,e.add(c);for(let h=0;h<15;h++){let d=h*2.4,u=.12+h%5*.085,f=(.95-h%4*.13)*l,_=new Jt(new yn(.006,.05*l,f,4,1),i.leaf);_.scale.z=.25;let y=new ce;y.position.set(a+Math.cos(d)*.06*l,.38*l,o+Math.sin(d)*.06*l),y.rotation.set(Math.sin(d)*u,-d,-Math.cos(d)*u),_.position.y=f/2,_.castShadow=!0,y.add(_),e.add(y)}};n(1.5,-2.1,1.35),n(-2.3,.62,1.1),n(2.3,.62,1.1);for(let a of[-1.95,1.95]){let o=new Jt(new yn(.055,.055,.85,24),i.steel);o.position.set(a,.425,1.5),o.castShadow=!0,e.add(o)}let s=new Ss().load(fh,()=>t.userData.redraw&&t.userData.redraw());s.colorSpace=Ie,s.anisotropy=8;let r=new Jt(new Jn(1.14,.684),new Zn({map:s,transparent:!0}));r.position.set(0,Lt+.69,.173),e.add(r)}function eg(i,t={}){var U;let e=new Fa({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.still});e.outputColorSpace=Ie,e.toneMapping=Rs,e.toneMappingExposure=.92,e.shadowMap.enabled=!0,e.shadowMap.type=qr;let n=new hi,s=jm(),r=new Yi(e);n.environment=r.fromScene(new za,.04).texture,n.environmentIntensity=.62,r.dispose();let a=new Pe(26,1,.1,60),o=new G(.05,1.5,0);n.add(new Ms(16777215,12109010,.55));let l=new Es(16774114,2.3);l.position.set(-4.5,7,6.5),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.bias=-4e-4,l.shadow.normalBias=.02,l.shadow.radius=5,Object.assign(l.shadow.camera,{left:-5,right:5,top:5,bottom:-4,near:1,far:20}),n.add(l);for(let O of[-1.2,1.2]){let R=new ui(16763274,9,6,1.7);R.position.set(O,Lt+.3,-1.4),n.add(R)}let c=new Jt(new Jn(30,30),new xs({opacity:.16}));c.rotation.x=-Math.PI/2,c.position.y=-.121,c.receiveShadow=!0,n.add(c),tg(s,n);let h=matchMedia("(prefers-reduced-motion: reduce)").matches,d=null,u="",f=0,_=0,y=(U=t.az)!=null?U:-.46,m=y,p=0,M=0,w=!0,A=0,E=()=>{let O=i.clientWidth||800,R=i.clientHeight||600,k=O/R,q=Math.max(9.6,6.3/k/(2*Math.tan(a.fov*Math.PI/360))+1.6),H=.15;a.aspect=k,a.position.set(o.x+Math.sin(y)*Math.cos(H)*q,o.y+Math.sin(H)*q,o.z+Math.cos(y)*Math.cos(H)*q),a.lookAt(o),a.updateProjectionMatrix()},T=()=>{E(),d&&d.pose(f),e.render(n,a)};n.userData.redraw=T;let g=O=>{p=0;let R=Math.min(.05,(O-M)/1e3||.016);if(M=O,A>0)A-=R;else if(f!==_){let k=R/(d&&d.spin?5.5:1.5);f=_>f?Math.min(_,f+k):Math.max(_,f-k)}y+=(m-y)*Math.min(1,R*7),T(),w&&(f!==_||Math.abs(m-y)>.0015)&&S()},S=()=>{!p&&w&&(M||(M=performance.now()),p=requestAnimationFrame(g))},D=()=>{M=performance.now(),S()},P=()=>{let O=Math.min(devicePixelRatio||1,t.still?2:1.75);e.setPixelRatio(O),e.setSize(i.clientWidth,i.clientHeight,!1),T()},N={show(O,R=!0){mh[O]&&(d&&n.remove(d.g),d=mh[O](s),u=O,n.add(d.g),f=0,_=R?1:0,A=.35,h||t.still?(f=d.spin?.12:_,_=f,T()):D())},toggle(O){return _=O===void 0?_?0:1:O?1:0,h?(f=_,T()):D(),_===1},turn(O){m=Math.max(-.95,Math.min(.95,O)),D()},get angle(){return m},get style(){return u},set(O){f=_=O,T()}};if(!t.still){let O=null;i.addEventListener("pointerdown",k=>{O={x:k.clientX,a:m},i.setPointerCapture(k.pointerId),i.classList.add("is-turning")}),i.addEventListener("pointermove",k=>{O&&N.turn(O.a-(k.clientX-O.x)*.006)});let R=()=>{O=null,i.classList.remove("is-turning")};i.addEventListener("pointerup",R),i.addEventListener("pointercancel",R),new IntersectionObserver(([k])=>{w=k.isIntersecting,w&&D()}).observe(i),new ResizeObserver(P).observe(i)}return P(),N}return Eh(ng);})();
