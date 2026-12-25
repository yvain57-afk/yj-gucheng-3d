(()=>{var Rt=new Set,Zt=new Set,Pa={x:0,y:0},nn={x:0,y:0},Rc=new Set,vm=[["KeyW","KeyS"],["KeyA","KeyD"],["ArrowUp","ArrowDown"],["ArrowLeft","ArrowRight"]],Ca=[],Tc="mouse",Ac=-1/0;function Ec(i){Ca.push(i),Ca.length>8&&Ca.shift()}function Cn(){Rt.clear(),Zt.clear(),nn.x=nn.y=0;for(let i of Rc)i()}function Cr(i){Rt.has(i)||Zt.add(i),Rt.add(i)}function nd(){Zt.clear()}function id(){let i=/^(Control|Alt|Meta)/;for(let e of["keydown","keyup"])window.addEventListener(e,t=>{if(i.test(t.code)){Cn();return}if(e==="keyup"){Ec("↑"+t.code),Rt.delete(t.code);return}if(!(t.isComposing||t.keyCode===229||t.metaKey||t.altKey||t.ctrlKey)&&(/^(Space|Arrow|F3)/.test(t.code)&&t.preventDefault(),!t.repeat)){for(let n of vm)n.includes(t.code)&&Rt.delete(n[1-n.indexOf(t.code)]);Ec("↓"+t.code),Cr(t.code)}});for(let e of["blur","focus","pagehide"])window.addEventListener(e,()=>{Ec(e),Cn()});document.addEventListener("visibilitychange",Cn),window.addEventListener("pointerdown",e=>{if(e.pointerType==="touch"&&(Ac=performance.now()),e.pointerType==="mouse"&&(e.target.id==="game"||e.target.closest?.("[data-skill]"))&&(e.sourceCapabilities?.firesTouchEvents||!e.sourceCapabilities&&performance.now()-Ac<800)){e.preventDefault(),e.stopImmediatePropagation();return}Tc=e.pointerType,!(Tc!=="mouse"||e.target.id!=="game")&&(e.button===0&&Cr("LMB"),e.button===2&&Cr("RMB"))},!0),window.addEventListener("pointermove",e=>{Tc!=="mouse"||e.pointerType!=="mouse"||(e.buttons&2||Rt.delete("RMB"),e.buttons&1||Rt.delete("LMB"),Pa.x=e.clientX/innerWidth*2-1,Pa.y=1-e.clientY/innerHeight*2)});for(let e of["pointerup","pointercancel"])window.addEventListener(e,t=>{t.pointerType==="touch"&&(Ac=performance.now()),t.pointerType==="mouse"&&((e==="pointercancel"||!(t.buttons&2))&&Rt.delete("RMB"),(e==="pointercancel"||!(t.buttons&1))&&Rt.delete("LMB"))},!0);window.addEventListener("contextmenu",e=>e.preventDefault())}function sd(i){let e=document.createElement("output");e.id="debug",e.hidden=!0,document.body.append(e),window.addEventListener("keydown",n=>{n.code==="F3"&&!n.repeat&&(n.preventDefault(),e.hidden=!e.hidden,t())});function t(){e.hidden||(e.textContent=[i(),"按住 "+([...Rt].join(" ")||"—")+"  焦点 "+document.hasFocus(),Ca.join(" ")].join(`
`))}return t}var ym=(i,e,t)=>Math.min(t,Math.max(e,i));function rd(){let i=document.createElement("div");i.setAttribute("aria-hidden","true"),i.style.cssText="position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)",document.body.append(i);let e=()=>{let t=getComputedStyle(i);for(let n of["top","right","left","bottom"])document.documentElement.style.setProperty("--"+n,t.getPropertyValue("padding-"+n)||"0px")};e(),window.addEventListener("resize",e),window.visualViewport?.addEventListener("resize",e)}function ad(i,e,t,n,s,r){let a=new Map,o=new Map,c=t.querySelector("i"),l=()=>Math.min(62,Math.max(39,innerWidth*.09)),h=null,u=null;function d(x){let f=a.get(x);f&&(a.delete(x),[...a.values()].includes(f)||Rt.delete(f),o.get(x)?.classList.remove("down"),o.delete(x)),x===h?.id&&(nn.x=nn.y=0,h=null,t.hidden=!0,c.style.transform=""),x===u?.id&&(u=null)}function m(){for(let x of[...a.keys()])d(x);h&&d(h.id),u&&d(u.id)}Rc.add(m);for(let x of e){x.addEventListener("pointerdown",f=>{!n()||f.button!==0||(f.preventDefault(),f.stopPropagation(),f.pointerType!=="mouse"&&s(!0),a.set(f.pointerId,x.dataset.code),o.set(f.pointerId,x),Cr(x.dataset.code),x.classList.add("down"),x.setPointerCapture(f.pointerId))});for(let f of["pointerleave","lostpointercapture"])x.addEventListener(f,p=>d(p.pointerId));x.addEventListener("click",f=>{f.detail===0&&n()&&Zt.add(x.dataset.code)})}function g(x){let f=x.pointerId;if(a.has(f)){let p=o.get(f).getBoundingClientRect();(x.clientX<p.left-10||x.clientX>p.right+10||x.clientY<p.top-10||x.clientY>p.bottom+10)&&d(f)}if(n())if(h?.id===f){let p=x.clientX-h.x,y=x.clientY-h.y,b=l(),v=Math.max(b,Math.hypot(p,y));nn.x=p/v,nn.y=y/v,c.style.transform="translate("+nn.x*b*.74+"px,"+nn.y*b*.74+"px)"}else u?.id===f&&(r(ym((u.x-x.clientX)*3.08/innerWidth,-.24,.24)),u.x=x.clientX)}i.addEventListener("pointerdown",x=>{if(!n()||x.pointerType==="mouse")return;x.preventDefault(),s(!0);let{clientX:f,clientY:p,pointerId:y}=x;if(f<innerWidth*.5&&!h)h={x:f,y:p,id:y},t.hidden=!1,t.style.left=f+"px",t.style.top=p+"px",t.style.width=t.style.height=l()*2+"px";else if(f>=innerWidth*.5&&!u)u={x:f,id:y};else return;i.setPointerCapture(y)},{passive:!1});for(let x of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(x,f=>d(f.pointerId),!0);return window.addEventListener("pointermove",g,!0),window.addEventListener("resize",m),window.addEventListener("keydown",x=>{n()&&/^(Key|Digit|Arrow|Shift|Space)/.test(x.code)&&s(!1)}),{actions:a,cancel:m,get pad(){return!!h},get sight(){return!!u}}}var _m=0,od=1,Mm=2;var Wo=1,wm=2,ri=3,Wn=0,sn=1,vt=2,Ni=0,kn=1,Yt=2,cd=3,ld=4,Sm=5,as=100,Tm=101,Am=102,Em=103,Rm=104,Cm=200,Pm=201,Im=202,Lm=203,hl=204,ul=205,Dm=206,Um=207,km=208,Nm=209,Fm=210,Om=211,Bm=212,zm=213,Vm=214,dl=0,fl=1,pl=2,Ws=3,ml=4,gl=5,xl=6,bl=7,Ef=0,Hm=1,Gm=2,Fi=0,Wm=1,qm=2,Xm=3,jm=4,Ym=5,Km=6,Zm=7,hd="attached",Jm="detached",Rf=300,qs=301,Xs=302,vl=303,yl=304,qo=306,qn=1e3,oi=1001,Xr=1002,jt=1003,Ch=1004;var Ns=1005;var Ht=1006,zr=1007;var Gn=1008;var Nn=1009,Cf=1010,Pf=1011,jr=1012,Ph=1013,hi=1014,Un=1015,ji=1016,Ih=1017,Lh=1018,js=1020,If=35902,Lf=1021,Df=1022,yn=1023,Uf=1024,kf=1025,Vs=1026,Ys=1027,Dh=1028,Uh=1029,Nf=1030,kh=1031;var Nh=1033,oo=33776,co=33777,lo=33778,ho=33779,_l=35840,Ml=35841,wl=35842,Sl=35843,Tl=36196,Al=37492,El=37496,Rl=37808,Cl=37809,Pl=37810,Il=37811,Ll=37812,Dl=37813,Ul=37814,kl=37815,Nl=37816,Fl=37817,Ol=37818,Bl=37819,zl=37820,Vl=37821,uo=36492,Hl=36494,Gl=36495,Ff=36283,Wl=36284,ql=36285,Xl=36286,Qm=2200,$m=2201,eg=2202,Ks=2300,Zs=2301,Cc=2302,Fs=2400,Os=2401,fo=2402,Fh=2500,tg=2501,Of=0,Xo=1,ca=2,ng=3200,Oh=3201;var Bf=0,ig=1,Ui="",bt="srgb",Kt="srgb-linear",jo="linear",mt="srgb";var _s=7680;var ud=519,sg=512,rg=513,ag=514,zf=515,og=516,cg=517,lg=518,hg=519,jl=35044,zn=35048;var dd="300 es",ci=2e3,po=2001,ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fd=1234567,Vr=Math.PI/180,Js=180/Math.PI;function _n(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function Bh(i,e){return(i%e+e)%e}function ug(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function dg(i,e,t){return i!==e?(t-i)/(e-i):0}function Hr(i,e,t){return(1-t)*i+t*e}function fg(i,e,t,n){return Hr(i,e,1-Math.exp(-t*n))}function pg(i,e=1){return e-Math.abs(Bh(i,e*2)-e)}function mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bg(i,e){return i+Math.random()*(e-i)}function vg(i){return i*(.5-Math.random())}function yg(i){i!==void 0&&(fd=i);let e=fd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _g(i){return i*Vr}function Mg(i){return i*Js}function wg(i){return(i&i-1)===0&&i!==0}function Sg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ag(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*m,o*l);break;case"YXY":i.set(c*m,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gt={DEG2RAD:Vr,RAD2DEG:Js,generateUUID:_n,clamp:Nt,euclideanModulo:Bh,mapLinear:ug,inverseLerp:dg,lerp:Hr,damp:fg,pingpong:pg,smoothstep:mg,smootherstep:gg,randInt:xg,randFloat:bg,randFloatSpread:vg,seededRandom:yg,degToRad:_g,radToDeg:Mg,isPowerOfTwo:wg,ceilPowerOfTwo:Sg,floorPowerOfTwo:Tg,setQuaternionFromProperEuler:Ag,normalize:ht,denormalize:Dn},xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],x=s[0],f=s[3],p=s[6],y=s[1],b=s[4],v=s[7],S=s[2],w=s[5],R=s[8];return r[0]=a*x+o*y+c*S,r[3]=a*f+o*b+c*w,r[6]=a*p+o*v+c*R,r[1]=l*x+h*y+u*S,r[4]=l*f+h*b+u*w,r[7]=l*p+h*v+u*R,r[2]=d*x+m*y+g*S,r[5]=d*f+m*b+g*w,r[8]=d*p+m*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,m=l*r-a*c,g=t*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pc.makeScale(e,t)),this}rotate(e){return this.premultiply(Pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new je;function Vf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eg(){let i=Yr("canvas");return i.style.display="block",i}var pd={};function Or(i){i in pd||(pd[i]=!0,console.warn(i))}function Rg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Cg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var tt={enabled:!0,workingColorSpace:Kt,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(i.r=li(i.r),i.g=li(i.g),i.b=li(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(i.r=Hs(i.r),i.g=Hs(i.g),i.b=Hs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?jo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var md=[.64,.33,.3,.6,.15,.06],gd=[.2126,.7152,.0722],xd=[.3127,.329],bd=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[Kt]:{primaries:md,whitePoint:xd,transfer:jo,toXYZ:bd,fromXYZ:vd,luminanceCoefficients:gd,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:md,whitePoint:xd,transfer:mt,toXYZ:bd,fromXYZ:vd,luminanceCoefficients:gd,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}});var Ms,Yl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ms===void 0&&(Ms=Yr("canvas")),Ms.width=e.width,Ms.height=e.height;let n=Ms.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ms}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ig=0,mo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=_n(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ic(s[a].image)):r.push(Ic(s[a]))}else r=Ic(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lg=0,Ft=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oi,s=oi,r=Ht,a=Gn,o=yn,c=Nn,l=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=_n(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Rf;Ft.DEFAULT_ANISOTROPY=1;var Je=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],g=c[9],x=c[2],f=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(m+1)/2,S=(p+1)/2,w=(h+d)/4,R=(u+x)/4,E=(g+f)/4;return b>v&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=R/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=R/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kl=class extends ui{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ft(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new mo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Kl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},go=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==m||h!==g){let f=1-o,p=c*d+l*m+h*g+u*x,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let S=Math.sqrt(b),w=Math.atan2(S,p*y);f=Math.sin(f*w)/S,o=Math.sin(o*w)/S}let v=o*y;if(c=c*f+d*v,l=l*f+m*v,h=h*f+g*v,u=u*f+x*v,f===1-o){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*m-l*d,e[t+1]=c*g+h*d+l*u-o*m,e[t+2]=l*g+h*m+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"YZX":this._x=d*h*u+l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u-d*m*g;break;case"XZY":this._x=d*h*u-l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new O,yd=new gt,Mn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),La.subVectors(this.max,Pr),ws.subVectors(e.a,Pr),Ss.subVectors(e.b,Pr),Ts.subVectors(e.c,Pr),Ri.subVectors(Ss,ws),Ci.subVectors(Ts,Ss),$i.subVectors(ws,Ts);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-$i.z,$i.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,$i.z,0,-$i.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-$i.y,$i.x,0];return!Dc(t,ws,Ss,Ts,La)||(t=[1,0,0,0,1,0,0,0,1],!Dc(t,ws,Ss,Ts,La))?!1:(Da.crossVectors(Ri,Ci),t=[Da.x,Da.y,Da.z],Dc(t,ws,Ss,Ts,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$n=[new O,new O,new O,new O,new O,new O,new O,new O],Pn=new O,Ia=new Mn,ws=new O,Ss=new O,Ts=new O,Ri=new O,Ci=new O,$i=new O,Pr=new O,La=new O,Da=new O,es=new O;function Dc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),c=e.dot(es),l=t.dot(es),h=n.dot(es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Dg=new Mn,Ir=new O,Uc=new O,dn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(Uc)),this.expandByPoint(Ir.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new O,kc=new O,Ua=new O,Pi=new O,Nc=new O,ka=new O,Fc=new O,Qs=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ua),o=Pi.dot(this.direction),c=-Pi.dot(Ua),l=Pi.lengthSq(),h=Math.abs(1-a*a),u,d,m,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,m=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kc).addScaledVector(Ua,d),m}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){Nc.subVectors(t,e),ka.subVectors(n,e),Fc.crossVectors(Nc,ka);let a=this.direction.dot(Fc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pi.subVectors(this.origin,e);let c=o*this.direction.dot(ka.crossVectors(Pi,ka));if(c<0)return null;let l=o*this.direction.dot(Nc.cross(Pi));if(l<0||c+l>a)return null;let h=-o*Pi.dot(Fc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,m,g,x,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,m,g,x,f)}set(e,t,n,s,r,a,o,c,l,h,u,d,m,g,x,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=m,p[7]=g,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,m=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+m*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,m=c*u,g=l*h,x=l*u;t[0]=d+x*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,m=c*u,g=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,m=a*u,g=o*h,x=o*u;t[0]=c*h,t[4]=g*l-m,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=m*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,m=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,m=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ug,e,kg)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Ii.crossVectors(n,hn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Ii.crossVectors(n,hn)),Ii.normalize(),Na.crossVectors(hn,Ii),s[0]=Ii.x,s[4]=Na.x,s[8]=hn.x,s[1]=Ii.y,s[5]=Na.y,s[9]=hn.y,s[2]=Ii.z,s[6]=Na.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],x=n[6],f=n[10],p=n[14],y=n[3],b=n[7],v=n[11],S=n[15],w=s[0],R=s[4],E=s[8],T=s[12],_=s[1],A=s[5],C=s[9],P=s[13],L=s[2],B=s[6],U=s[10],z=s[14],G=s[3],F=s[7],q=s[11],K=s[15];return r[0]=a*w+o*_+c*L+l*G,r[4]=a*R+o*A+c*B+l*F,r[8]=a*E+o*C+c*U+l*q,r[12]=a*T+o*P+c*z+l*K,r[1]=h*w+u*_+d*L+m*G,r[5]=h*R+u*A+d*B+m*F,r[9]=h*E+u*C+d*U+m*q,r[13]=h*T+u*P+d*z+m*K,r[2]=g*w+x*_+f*L+p*G,r[6]=g*R+x*A+f*B+p*F,r[10]=g*E+x*C+f*U+p*q,r[14]=g*T+x*P+f*z+p*K,r[3]=y*w+b*_+v*L+S*G,r[7]=y*R+b*A+v*B+S*F,r[11]=y*E+b*C+v*U+S*q,r[15]=y*T+b*P+v*z+S*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],m=e[14],g=e[3],x=e[7],f=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*m-n*c*m)+x*(+t*c*m-t*l*d+r*a*d-s*a*m+s*l*h-r*c*h)+f*(+t*l*u-t*o*m-r*a*u+n*a*m+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],m=e[11],g=e[12],x=e[13],f=e[14],p=e[15],y=u*f*l-x*d*l+x*c*m-o*f*m-u*c*p+o*d*p,b=g*d*l-h*f*l-g*c*m+a*f*m+h*c*p-a*d*p,v=h*x*l-g*u*l+g*o*m-a*x*m-h*o*p+a*u*p,S=g*u*c-h*x*c-g*o*d+a*x*d+h*o*f-a*u*f,w=t*y+n*b+s*v+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=y*R,e[1]=(x*d*r-u*f*r-x*s*m+n*f*m+u*s*p-n*d*p)*R,e[2]=(o*f*r-x*c*r+x*s*l-n*f*l-o*s*p+n*c*p)*R,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*m-n*c*m)*R,e[4]=b*R,e[5]=(h*f*r-g*d*r+g*s*m-t*f*m-h*s*p+t*d*p)*R,e[6]=(g*c*r-a*f*r-g*s*l+t*f*l+a*s*p-t*c*p)*R,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*m+t*c*m)*R,e[8]=v*R,e[9]=(g*u*r-h*x*r-g*n*m+t*x*m+h*n*p-t*u*p)*R,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*p+t*o*p)*R,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*m-t*o*m)*R,e[12]=S*R,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*f+t*u*f)*R,e[14]=(g*o*s-a*x*s-g*n*c+t*x*c+a*n*f-t*o*f)*R,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,m=r*h,g=r*u,x=a*h,f=a*u,p=o*u,y=c*l,b=c*h,v=c*u,S=n.x,w=n.y,R=n.z;return s[0]=(1-(x+p))*S,s[1]=(m+v)*S,s[2]=(g-b)*S,s[3]=0,s[4]=(m-v)*w,s[5]=(1-(d+p))*w,s[6]=(f+y)*w,s[7]=0,s[8]=(g+b)*R,s[9]=(f-y)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=As.set(s[0],s[1],s[2]).length(),a=As.set(s[4],s[5],s[6]).length(),o=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],In.copy(this);let l=1/r,h=1/a,u=1/o;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,t.setFromRotationMatrix(In),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ci){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,g;if(o===ci)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===po)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ci){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*l,m=(n+s)*h,g,x;if(o===ci)g=(a+r)*u,x=-2*u;else if(o===po)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},As=new O,In=new We,Ug=new O(0,0,0),kg=new O(1,1,1),Ii=new O,Na=new O,hn=new O,_d=new We,Md=new gt,$t=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Md.setFromEuler(this),this.setFromQuaternion(Md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ng=0,wd=new O,Es=new gt,ti=new We,Fa=new O,Lr=new O,Fg=new O,Og=new gt,Sd=new O(1,0,0),Td=new O(0,1,0),Ad=new O(0,0,1),Ed={type:"added"},Bg={type:"removed"},Rs={type:"childadded",child:null},Oc={type:"childremoved",child:null},dt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new $t,n=new gt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new je}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(Td,e)}rotateZ(e){return this.rotateOnAxis(Ad,e)}translateOnAxis(e,t){return wd.copy(e).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(Td,e)}translateZ(e){return this.translateOnAxis(Ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fa.copy(e):Fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Lr,Fa,this.up):ti.lookAt(Fa,Lr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(ti),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bg),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,Fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};dt.DEFAULT_UP=new O(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new O,ni=new O,Bc=new O,ii=new O,Cs=new O,Ps=new O,Rd=new O,zc=new O,Vc=new O,Hc=new O,Gc=new Je,Wc=new Je,qc=new Je,os=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),ni.subVectors(n,t),Bc.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(ni),c=Ln.dot(Bc),l=ni.dot(ni),h=ni.dot(Bc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(a,ii.y),c.addScaledVector(o,ii.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Gc.setScalar(0),Wc.setScalar(0),qc.setScalar(0),Gc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),qc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Gc,r.x),a.addScaledVector(Wc,r.y),a.addScaledVector(qc,r.z),a}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),ni.subVectors(e,t),Ln.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Ln.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,n),Ps.subVectors(r,n),zc.subVectors(e,n);let c=Cs.dot(zc),l=Ps.dot(zc);if(c<=0&&l<=0)return t.copy(n);Vc.subVectors(e,s);let h=Cs.dot(Vc),u=Ps.dot(Vc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Cs,a);Hc.subVectors(e,r);let m=Cs.dot(Hc),g=Ps.dot(Hc);if(g>=0&&m<=g)return t.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ps,o);let f=h*g-m*u;if(f<=0&&u-h>=0&&m-g>=0)return Rd.subVectors(r,s),o=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(Rd,o);let p=1/(f+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(Cs,a).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Bh(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xc(a,r,e+1/3),this.g=Xc(a,r,e),this.b=Xc(a,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return tt.fromWorkingColorSpace(Xt.copy(this),e),Math.round(Nt(Xt.r*255,0,255))*65536+Math.round(Nt(Xt.g*255,0,255))*256+Math.round(Nt(Xt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=bt){tt.fromWorkingColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Oa);let n=Hr(Li.h,Oa.h,t),s=Hr(Li.s,Oa.s,t),r=Hr(Li.l,Oa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Fe;Fe.NAMES=Hf;var zg=0,fn=class extends ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=_n(),this.name="",this.blending=kn,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=ul,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==kn&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hl&&(n.blendSrc=this.blendSrc),this.blendDst!==ul&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ud&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ot=class extends fn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new O,Ba=new xe,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jl&&(e.usage=this.usage),e}};var bo=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vo=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ze=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vg=0,vn=new We,jc=new dt,Is=new O,un=new Mn,Dr=new Mn,kt=new O,Qe=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vf(e)?vo:bo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ze(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(un.min,Dr.min),un.expandByPoint(kt),kt.addVectors(un.max,Dr.max),un.expandByPoint(kt)):(un.expandByPoint(Dr.min),un.expandByPoint(Dr.max))}un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)kt.fromBufferAttribute(o,l),c&&(Is.fromBufferAttribute(e,l),kt.add(Is)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new O,c[E]=new O;let l=new O,h=new O,u=new O,d=new xe,m=new xe,g=new xe,x=new O,f=new O;function p(E,T,_){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,T),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),m.sub(d),g.sub(d);let A=1/(m.x*g.y-g.x*m.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(A),f.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(A),o[E].add(x),o[T].add(x),o[_].add(x),c[E].add(f),c[T].add(f),c[_].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,T=y.length;E<T;++E){let _=y[E],A=_.start,C=_.count;for(let P=A,L=A+C;P<L;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let b=new O,v=new O,S=new O,w=new O;function R(E){S.fromBufferAttribute(s,E),w.copy(S);let T=o[E];b.copy(T),b.sub(S.multiplyScalar(S.dot(T))).normalize(),v.crossVectors(w,T);let A=v.dot(c[E])<0?-1:1;a.setXYZW(E,b.x,b.y,b.z,A)}for(let E=0,T=y.length;E<T;++E){let _=y[E],A=_.start,C=_.count;for(let P=A,L=A+C;P<L;P+=3)R(e.getX(P+0)),R(e.getX(P+1)),R(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),m=0,g=0;for(let x=0,f=c.length;x<f;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[m++]}return new ut(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=e(d,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cd=new We,ts=new Qs,za=new dn,Pd=new O,Va=new O,Ha=new O,Ga=new O,Yc=new O,Wa=new O,Id=new O,qa=new O,Ie=class extends dt{constructor(e=new Qe,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Wa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Yc.fromBufferAttribute(u,e),a?Wa.addScaledVector(Yc,h):Wa.addScaledVector(Yc.sub(t),h))}t.add(Wa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(za.containsPoint(ts.origin)===!1&&(ts.intersectSphere(za,Pd)===null||ts.origin.distanceToSquared(Pd)>(e.far-e.near)**2))&&(Cd.copy(r).invert(),ts.copy(e.ray).applyMatrix4(Cd),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let f=d[g],p=a[f.materialIndex],y=Math.max(f.start,m.start),b=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let v=y,S=b;v<S;v+=3){let w=o.getX(v),R=o.getX(v+1),E=o.getX(v+2);s=Xa(this,p,e,n,l,h,u,w,R,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let f=g,p=x;f<p;f+=3){let y=o.getX(f),b=o.getX(f+1),v=o.getX(f+2);s=Xa(this,a,e,n,l,h,u,y,b,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let f=d[g],p=a[f.materialIndex],y=Math.max(f.start,m.start),b=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let v=y,S=b;v<S;v+=3){let w=v,R=v+1,E=v+2;s=Xa(this,p,e,n,l,h,u,w,R,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let f=g,p=x;f<p;f+=3){let y=f,b=f+1,v=f+2;s=Xa(this,a,e,n,l,h,u,y,b,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Hg(i,e,t,n,s,r,a,o){let c;if(e.side===sn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Wn,o),c===null)return null;qa.copy(o),qa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(qa);return l<t.near||l>t.far?null:{distance:l,point:qa.clone(),object:i}}function Xa(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Va),i.getVertexPosition(c,Ha),i.getVertexPosition(l,Ga);let h=Hg(i,e,t,n,Va,Ha,Ga,Id);if(h){let u=new O;os.getBarycoord(Id,Va,Ha,Ga,u),s&&(h.uv=os.getInterpolatedAttribute(s,o,c,l,u,new xe)),r&&(h.uv1=os.getInterpolatedAttribute(r,o,c,l,u,new xe)),a&&(h.normal=os.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new O,materialIndex:0};os.getNormal(Va,Ha,Ga,d.normal),h.face=d,h.barycoord=u}return h}var pn=class i extends Qe{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2));function g(x,f,p,y,b,v,S,w,R,E,T){let _=v/R,A=S/E,C=v/2,P=S/2,L=w/2,B=R+1,U=E+1,z=0,G=0,F=new O;for(let q=0;q<U;q++){let K=q*A-P;for(let oe=0;oe<B;oe++){let _e=oe*_-C;F[x]=_e*y,F[f]=K*b,F[p]=L,l.push(F.x,F.y,F.z),F[x]=0,F[f]=0,F[p]=w>0?1:-1,h.push(F.x,F.y,F.z),u.push(oe/R),u.push(1-q/E),z+=1}}for(let q=0;q<E;q++)for(let K=0;K<R;K++){let oe=d+K+B*q,_e=d+K+B*(q+1),D=d+(K+1)+B*(q+1),H=d+(K+1)+B*q;c.push(oe,_e,H),c.push(_e,D,H),G+=6}o.addGroup(m,G,T),m+=G,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=$s(i[t]);for(let s in n)e[s]=n[s]}return e}function Gg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Wg={clone:$s,merge:Qt},qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends fn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qg,this.fragmentShader=Xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=Gg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},er=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new O,Ld=new xe,Dd=new xe,Pt=class extends er{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Ld,Dd),t.subVectors(Dd,Ld)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ls=-90,Ds=1,Jl=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(Ls,Ds,e,t);s.layers=this.layers,this.add(s);let r=new Pt(Ls,Ds,e,t);r.layers=this.layers,this.add(r);let a=new Pt(Ls,Ds,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Ls,Ds,e,t);o.layers=this.layers,this.add(o);let c=new Pt(Ls,Ds,e,t);c.layers=this.layers,this.add(c);let l=new Pt(Ls,Ds,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},yo=class extends Ft{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:qs,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ql=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ht}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Ni});r.uniforms.tEquirect.value=t;let a=new Ie(s,r),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Ht),new Jl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Kc=new O,jg=new O,Yg=new je,ai=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kc.subVectors(n,t).cross(jg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Kc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yg.getNormalMatrix(e),s=this.coplanarPoint(Kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new dn,ja=new O,Kr=class{constructor(e=new ai,t=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],x=s[10],f=s[11],p=s[12],y=s[13],b=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,f-m,v-p).normalize(),n[1].setComponents(c+r,d+l,f+m,v+p).normalize(),n[2].setComponents(c+a,d+h,f+g,v+y).normalize(),n[3].setComponents(c-a,d-h,f-g,v-y).normalize(),n[4].setComponents(c-o,d-u,f-x,v-b).normalize(),t===ci)n[5].setComponents(c+o,d+u,f+x,v+b).normalize();else if(t===po)n[5].setComponents(o,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Kg(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var rt=class i extends Qe{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,m=[],g=[],x=[],f=[];for(let p=0;p<h;p++){let y=p*d-a;for(let b=0;b<l;b++){let v=b*u-r;g.push(v,-y,0),x.push(0,0,1),f.push(b/o),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let b=y+l*p,v=y+l*(p+1),S=y+1+l*(p+1),w=y+1+l*p;m.push(b,v,w),m.push(v,S,w)}this.setIndex(m),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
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
#endif`,Qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_0=`vec3 transformedNormal = objectNormal;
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
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,Y0=`struct PhysicalMaterial {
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
}`,K0=`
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zx=`uniform sampler2D t2D;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
}`,n1=`#if DEPTH_PACKING == 3200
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
}`,i1=`#define DISTANCE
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
}`,s1=`#define DISTANCE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`uniform float scale;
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
}`,c1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#define LAMBERT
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
}`,d1=`#define LAMBERT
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
}`,f1=`#define MATCAP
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
}`,p1=`#define MATCAP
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
}`,m1=`#define NORMAL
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
}`,g1=`#define NORMAL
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
}`,x1=`#define PHONG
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
}`,b1=`#define PHONG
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
}`,v1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,_1=`#define TOON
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
}`,M1=`#define TOON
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
}`,w1=`uniform float size;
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
}`,S1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,A1=`uniform vec3 color;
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
}`,E1=`uniform float rotation;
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
}`,R1=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Zg,alphahash_pars_fragment:Jg,alphamap_fragment:Qg,alphamap_pars_fragment:$g,alphatest_fragment:e0,alphatest_pars_fragment:t0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:a0,beginnormal_vertex:o0,bsdfs:c0,iridescence_fragment:l0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:x0,color_vertex:b0,common:v0,cube_uv_reflection_fragment:y0,defaultnormal_vertex:_0,displacementmap_pars_vertex:M0,displacementmap_vertex:w0,emissivemap_fragment:S0,emissivemap_pars_fragment:T0,colorspace_fragment:A0,colorspace_pars_fragment:E0,envmap_fragment:R0,envmap_common_pars_fragment:C0,envmap_pars_fragment:P0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:H0,envmap_vertex:L0,fog_vertex:D0,fog_pars_vertex:U0,fog_fragment:k0,fog_pars_fragment:N0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:O0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:z0,lights_pars_begin:V0,lights_toon_fragment:G0,lights_toon_pars_fragment:W0,lights_phong_fragment:q0,lights_phong_pars_fragment:X0,lights_physical_fragment:j0,lights_physical_pars_fragment:Y0,lights_fragment_begin:K0,lights_fragment_maps:Z0,lights_fragment_end:J0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:tx,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ax,metalnessmap_pars_fragment:ox,morphinstance_vertex:cx,morphcolor_vertex:lx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:dx,normal_fragment_begin:fx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:xx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:_x,iridescence_pars_fragment:Mx,opaque_fragment:wx,packing:Sx,premultiplied_alpha_fragment:Tx,project_vertex:Ax,dithering_fragment:Ex,dithering_pars_fragment:Rx,roughnessmap_fragment:Cx,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Ux,skinbase_vertex:kx,skinning_pars_vertex:Nx,skinning_vertex:Fx,skinnormal_vertex:Ox,specularmap_fragment:Bx,specularmap_pars_fragment:zx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Hx,transmission_fragment:Gx,transmission_pars_fragment:Wx,uv_pars_fragment:qx,uv_pars_vertex:Xx,uv_vertex:jx,worldpos_vertex:Yx,background_vert:Kx,background_frag:Zx,backgroundCube_vert:Jx,backgroundCube_frag:Qx,cube_vert:$x,cube_frag:e1,depth_vert:t1,depth_frag:n1,distanceRGBA_vert:i1,distanceRGBA_frag:s1,equirect_vert:r1,equirect_frag:a1,linedashed_vert:o1,linedashed_frag:c1,meshbasic_vert:l1,meshbasic_frag:h1,meshlambert_vert:u1,meshlambert_frag:d1,meshmatcap_vert:f1,meshmatcap_frag:p1,meshnormal_vert:m1,meshnormal_frag:g1,meshphong_vert:x1,meshphong_frag:b1,meshphysical_vert:v1,meshphysical_frag:y1,meshtoon_vert:_1,meshtoon_frag:M1,points_vert:w1,points_frag:S1,shadow_vert:T1,shadow_frag:A1,sprite_vert:E1,sprite_frag:R1},Me={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Hn={basic:{uniforms:Qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Qt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Qt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Qt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Qt([Me.points,Me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Qt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Qt([Me.common,Me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Qt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Qt([Me.sprite,Me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Qt([Me.common,Me.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Qt([Me.lights,Me.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Hn.physical={uniforms:Qt([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Ya={r:0,b:0,g:0},is=new $t,C1=new We;function P1(i,e,t,n,s,r,a){let o=new Fe(0),c=r===!0?0:1,l,h,u=null,d=0,m=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function x(y){let b=!1,v=g(y);v===null?p(o,c):v&&v.isColor&&(p(v,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(y,b){let v=g(b);v&&(v.isCubeTexture||v.mapping===qo)?(h===void 0&&(h=new Ie(new pn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:$s(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),is.copy(b.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(C1.makeRotationFromEuler(is)),h.material.toneMapped=tt.getTransfer(v.colorSpace)!==mt,(u!==v||d!==v.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,m=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ie(new rt(2,2),new $e({name:"BackgroundMaterial",uniforms:$s(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=tt.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(Ya,Gf(i)),n.buffers.color.setClear(Ya.r,Ya.g,Ya.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:x,addToRenderList:f}}function I1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,A,C,P,L){let B=!1,U=u(P,C,A);r!==U&&(r=U,l(r.object)),B=m(_,P,C,L),B&&g(_,P,C,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(_,A,C,P),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,A,C){let P=C.wireframe===!0,L=n[_.id];L===void 0&&(L={},n[_.id]=L);let B=L[A.id];B===void 0&&(B={},L[A.id]=B);let U=B[P];return U===void 0&&(U=d(c()),B[P]=U),U}function d(_){let A=[],C=[],P=[];for(let L=0;L<t;L++)A[L]=0,C[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:P,object:_,attributes:{},index:null}}function m(_,A,C,P){let L=r.attributes,B=A.attributes,U=0,z=C.getAttributes();for(let G in z)if(z[G].location>=0){let q=L[G],K=B[G];if(K===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(K=_.instanceColor)),q===void 0||q.attribute!==K||K&&q.data!==K.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function g(_,A,C,P){let L={},B=A.attributes,U=0,z=C.getAttributes();for(let G in z)if(z[G].location>=0){let q=B[G];q===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(q=_.instanceColor));let K={};K.attribute=q,q&&q.data&&(K.data=q.data),L[G]=K,U++}r.attributes=L,r.attributesNum=U,r.index=P}function x(){let _=r.newAttributes;for(let A=0,C=_.length;A<C;A++)_[A]=0}function f(_){p(_,0)}function p(_,A){let C=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;C[_]=1,P[_]===0&&(i.enableVertexAttribArray(_),P[_]=1),L[_]!==A&&(i.vertexAttribDivisor(_,A),L[_]=A)}function y(){let _=r.newAttributes,A=r.enabledAttributes;for(let C=0,P=A.length;C<P;C++)A[C]!==_[C]&&(i.disableVertexAttribArray(C),A[C]=0)}function b(_,A,C,P,L,B,U){U===!0?i.vertexAttribIPointer(_,A,C,L,B):i.vertexAttribPointer(_,A,C,P,L,B)}function v(_,A,C,P){x();let L=P.attributes,B=C.getAttributes(),U=A.defaultAttributeValues;for(let z in B){let G=B[z];if(G.location>=0){let F=L[z];if(F===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(F=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(F=_.instanceColor)),F!==void 0){let q=F.normalized,K=F.itemSize,oe=e.get(F);if(oe===void 0)continue;let _e=oe.buffer,D=oe.type,H=oe.bytesPerElement,j=D===i.INT||D===i.UNSIGNED_INT||F.gpuType===Ph;if(F.isInterleavedBufferAttribute){let Z=F.data,ae=Z.stride,ce=F.offset;if(Z.isInstancedInterleavedBuffer){for(let he=0;he<G.locationSize;he++)p(G.location+he,Z.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let he=0;he<G.locationSize;he++)f(G.location+he);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let he=0;he<G.locationSize;he++)b(G.location+he,K/G.locationSize,D,q,ae*H,(ce+K/G.locationSize*he)*H,j)}else{if(F.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)p(G.location+Z,F.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Z=0;Z<G.locationSize;Z++)f(G.location+Z);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Z=0;Z<G.locationSize;Z++)b(G.location+Z,K/G.locationSize,D,q,K*H,K/G.locationSize*Z*H,j)}}else if(U!==void 0){let q=U[z];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(G.location,q);break;case 3:i.vertexAttrib3fv(G.location,q);break;case 4:i.vertexAttrib4fv(G.location,q);break;default:i.vertexAttrib1fv(G.location,q)}}}}y()}function S(){E();for(let _ in n){let A=n[_];for(let C in A){let P=A[C];for(let L in P)h(P[L].object),delete P[L];delete A[C]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let A=n[_.id];for(let C in A){let P=A[C];for(let L in P)h(P[L].object),delete P[L];delete A[C]}delete n[_.id]}function R(_){for(let A in n){let C=n[A];if(C[_.id]===void 0)continue;let P=C[_.id];for(let L in P)h(P[L].object),delete P[L];delete C[_.id]}}function E(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:f,disableUnusedAttributes:y}}function L1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,n,1)}function c(l,h,u,d){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function D1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==yn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let E=R===ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Nn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Un&&!E)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:S,maxSamples:w}}function U1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ai,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):l();else{let y=r?0:n,b=y*4,v=p.clippingState||null;c.value=v,v=h(g,d,b,m);for(let S=0;S!==b;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,m,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=c.value,g!==!0||f===null){let p=m+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<p)&&(f=new Float32Array(p));for(let b=0,v=m;b!==x;++b,v+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(f,v),f[v+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}function k1(i){let e=new WeakMap;function t(a,o){return o===vl?a.mapping=qs:o===yl&&(a.mapping=Xs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===vl||o===yl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ql(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var tr=class extends er{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bs=4,Ud=[.125,.215,.35,.446,.526,.582],cs=20,Zc=new tr,kd=new Fe,Jc=null,Qc=0,$c=0,el=!1,rs=(1+Math.sqrt(5))/2,Us=1/rs,Nd=[new O(-rs,Us,0),new O(rs,Us,0),new O(-Us,0,rs),new O(Us,0,rs),new O(0,rs,-Us),new O(0,rs,Us),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],_o=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Jc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jc,Qc,$c),this._renderer.xr.enabled=el,e.scissorTest=!1,Ka(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:ji,format:yn,colorSpace:Kt,depthBuffer:!1},s=Fd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N1(r)),this._blurMaterial=F1(r,e,t)}return s}_compileMaterial(e){let t=new Ie(this._lodPlanes[0],e);this._renderer.compile(t,Zc)}_sceneToCubeUV(e,t,n,s){let o=new Pt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(kd),h.toneMapping=Fi,h.autoClear=!1;let m=new Ot({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new Ie(new pn,m),x=!1,f=e.background;f?f.isColor&&(m.color.copy(f),e.background=null,x=!0):(m.color.copy(kd),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let b=this._cubeSize;Ka(s,y*b,p>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===qs||e.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Od());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ka(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Zc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nd[(s-r-1)%Nd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ie(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*cs-1),x=r/g,f=isFinite(r)?1+Math.floor(h*x):cs;f>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${cs}`);let p=[],y=0;for(let R=0;R<cs;++R){let E=R/x,T=Math.exp(-E*E/2);p.push(T),R===0?y+=T:R<f&&(y+=2*T)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let v=this._sizeLods[s],S=3*v*(s>b-Bs?s-b+Bs:0),w=4*(this._cubeSize-v);Ka(t,S,w,3*v,2*v),c.setRenderTarget(t),c.render(u,Zc)}};function N1(i){let e=[],t=[],n=[],s=i,r=i-Bs+1+Ud.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Bs?c=Ud[a-i+Bs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,f=2,p=1,y=new Float32Array(x*g*m),b=new Float32Array(f*g*m),v=new Float32Array(p*g*m);for(let w=0;w<m;w++){let R=w%3*2/3-1,E=w>2?0:-1,T=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];y.set(T,x*g*w),b.set(d,f*g*w);let _=[w,w,w,w,w,w];v.set(_,p*g*w)}let S=new Qe;S.setAttribute("position",new ut(y,x)),S.setAttribute("uv",new ut(b,f)),S.setAttribute("faceIndex",new ut(v,p)),e.push(S),s>Bs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fd(i,e,t){let n=new Fn(i,e,t);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ka(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function F1(i,e,t){let n=new Float32Array(cs),s=new O(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Od(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Bd(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function zh(){return`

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
	`}function O1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===vl||c===yl,h=c===qs||c===Xs;if(l||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new _o(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return l&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new _o(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function B1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function z1(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let f=0,p=x.length;f<p;f++)e.remove(x[f])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let x=m[g];for(let f=0,p=x.length;f<p;f++)e.update(x[f],i.ARRAY_BUFFER)}}function l(u){let d=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let b=0,v=y.length;b<v;b+=3){let S=y[b+0],w=y[b+1],R=y[b+2];d.push(S,w,w,R,R,S)}}else if(g!==void 0){let y=g.array;x=g.version;for(let b=0,v=y.length/3-1;b<v;b+=3){let S=b+0,w=b+1,R=b+2;d.push(S,w,w,R,R,S)}}else return;let f=new(Vf(d)?vo:bo)(d,1);f.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,f)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function V1(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,m){i.drawElements(n,m,r,d*a),t.update(m,n,1)}function l(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,d*a,g),t.update(m,n,g))}function h(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let f=0;for(let p=0;p<g;p++)f+=m[p];t.update(f,n,1)}function u(d,m,g,x){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)l(d[p]/a,m[p],x[p]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=m[y]*x[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function H1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function G1(i,e,t){let n=new WeakMap,s=new Je;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let T=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;m===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*S*4*u),R=new go(w,v,S,u);R.type=Un,R.needsUpdate=!0;let E=b*4;for(let _=0;_<u;_++){let A=f[_],C=p[_],P=y[_],L=v*S*4*_;for(let B=0;B<A.count;B++){let U=B*E;m===!0&&(s.fromBufferAttribute(A,B),w[L+U+0]=s.x,w[L+U+1]=s.y,w[L+U+2]=s.z,w[L+U+3]=0),g===!0&&(s.fromBufferAttribute(C,B),w[L+U+4]=s.x,w[L+U+5]=s.y,w[L+U+6]=s.z,w[L+U+7]=0),x===!0&&(s.fromBufferAttribute(P,B),w[L+U+8]=s.x,w[L+U+9]=s.y,w[L+U+10]=s.z,w[L+U+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new xe(v,S)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function W1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var nr=class extends Ft{constructor(e,t,n,s,r,a,o,c,l,h=Vs){if(h!==Vs&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vs&&(n=hi),n===void 0&&h===Ys&&(n=js),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=c!==void 0?c:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qf=new Ft,zd=new nr(1,1),Xf=new go,jf=new Zl,Yf=new yo,Vd=[],Hd=[],Gd=new Float32Array(16),Wd=new Float32Array(9),qd=new Float32Array(4);function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yo(i,e){let t=Hd[e];t===void 0&&(t=new Int32Array(e),Hd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function q1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function j1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function K1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;qd.set(n),i.uniformMatrix2fv(this.addr,!1,qd),Lt(t,n)}}function Z1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Wd.set(n),i.uniformMatrix3fv(this.addr,!1,Wd),Lt(t,n)}}function J1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Gd.set(n),i.uniformMatrix4fv(this.addr,!1,Gd),Lt(t,n)}}function Q1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function nb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function ab(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zd.compareFunction=zf,r=zd):r=qf,t.setTexture2D(e||r,s)}function ob(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jf,s)}function cb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Yf,s)}function lb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xf,s)}function hb(i){switch(i){case 5126:return q1;case 35664:return X1;case 35665:return j1;case 35666:return Y1;case 35674:return K1;case 35675:return Z1;case 35676:return J1;case 5124:case 35670:return Q1;case 35667:case 35671:return $1;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return lb}}function ub(i,e){i.uniform1fv(this.addr,e)}function db(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function fb(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function pb(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function mb(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gb(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xb(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bb(i,e){i.uniform1iv(this.addr,e)}function vb(i,e){i.uniform2iv(this.addr,e)}function yb(i,e){i.uniform3iv(this.addr,e)}function _b(i,e){i.uniform4iv(this.addr,e)}function Mb(i,e){i.uniform1uiv(this.addr,e)}function wb(i,e){i.uniform2uiv(this.addr,e)}function Sb(i,e){i.uniform3uiv(this.addr,e)}function Tb(i,e){i.uniform4uiv(this.addr,e)}function Ab(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||qf,r[a])}function Eb(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jf,r[a])}function Rb(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Yf,r[a])}function Cb(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Xf,r[a])}function Pb(i){switch(i){case 5126:return ub;case 35664:return db;case 35665:return fb;case 35666:return pb;case 35674:return mb;case 35675:return gb;case 35676:return xb;case 5124:case 35670:return bb;case 35667:case 35671:return vb;case 35668:case 35672:return yb;case 35669:case 35673:return _b;case 5125:return Mb;case 36294:return wb;case 36295:return Sb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Cb}}var $l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hb(t.type)}},eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pb(t.type)}},th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},tl=/(\w+)(\])?(\[|\.)?/g;function Xd(i,e){i.seq.push(e),i.map[e.id]=e}function Ib(i,e,t){let n=i.name,s=n.length;for(tl.lastIndex=0;;){let r=tl.exec(n),a=tl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Xd(t,l===void 0?new $l(o,i,e):new eh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new th(o),Xd(t,u)),t=u}}}var Gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Ib(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function jd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Lb=37297,Db=0;function Ub(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Yd=new je;function kb(i){tt._getMatrix(Yd,tt.workingColorSpace,i);let e=`mat3( ${Yd.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case jo:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ub(i.getShaderSource(e),a)}else return s}function Nb(i,e){let t=kb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fb(i,e){let t;switch(e){case Wm:t="Linear";break;case qm:t="Reinhard";break;case Xm:t="Cineon";break;case jm:t="ACESFilmic";break;case Km:t="AgX";break;case Zm:t="Neutral";break;case Ym:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Za=new O;function Ob(){tt.getLuminanceCoefficients(Za);let i=Za.x.toFixed(4),e=Za.y.toFixed(4),t=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function zb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Br(i){return i!==""}function Zd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(i){return i.replace(Hb,Wb)}var Gb=new Map;function Wb(i,e){let t=Ke[e];if(t===void 0){let n=Gb.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nh(t)}var qb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(i){return i.replace(qb,Xb)}function Xb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $d(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function jb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===wm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function Yb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Xs:e="ENVMAP_TYPE_CUBE";break;case qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Kb(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Xs&&(e="ENVMAP_MODE_REFRACTION"),e}function Zb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ef:e="ENVMAP_BLENDING_MULTIPLY";break;case Hm:e="ENVMAP_BLENDING_MIX";break;case Gm:e="ENVMAP_BLENDING_ADD";break}return e}function Jb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=jb(t),l=Yb(t),h=Kb(t),u=Zb(t),d=Jb(t),m=Bb(t),g=zb(r),x=s.createProgram(),f,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Br).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Br).join(`
`),p.length>0&&(p+=`
`)):(f=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),p=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Fi?Fb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Nb("linearToOutputTexel",t.outputColorSpace),Ob(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),a=nh(a),a=Zd(a,t),a=Jd(a,t),o=nh(o),o=Zd(o,t),o=Jd(o,t),a=Qd(a),o=Qd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",t.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+f+a,v=y+p+o,S=jd(s,s.VERTEX_SHADER,b),w=jd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(A){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x).trim(),P=s.getShaderInfoLog(S).trim(),L=s.getShaderInfoLog(w).trim(),B=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,w);else{let z=Kd(s,S,"vertex"),G=Kd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+z+`
`+G)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(P===""||L==="")&&(U=!1);U&&(A.diagnostics={runnable:B,programLog:C,vertexShader:{log:P,prefix:f},fragmentShader:{log:L,prefix:p}})}s.deleteShader(S),s.deleteShader(w),E=new Gs(s,x),T=Vb(s,x)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,Lb)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Db++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var $b=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sh(e),t.set(e,n)),n}},sh=class{constructor(e){this.id=$b++,this.code=e,this.usedTimes=0}};function ev(i,e,t,n,s,r,a){let o=new xo,c=new ih,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function f(T,_,A,C,P){let L=C.fog,B=P.geometry,U=T.isMeshStandardMaterial?C.environment:null,z=(T.isMeshStandardMaterial?t:e).get(T.envMap||U),G=z&&z.mapping===qo?z.image.height:null,F=g[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,K=q!==void 0?q.length:0,oe=0;B.morphAttributes.position!==void 0&&(oe=1),B.morphAttributes.normal!==void 0&&(oe=2),B.morphAttributes.color!==void 0&&(oe=3);let _e,D,H,j;if(F){let lt=Hn[F];_e=lt.vertexShader,D=lt.fragmentShader}else _e=T.vertexShader,D=T.fragmentShader,c.update(T),H=c.getVertexShaderID(T),j=c.getFragmentShaderID(T);let Z=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),ce=P.isInstancedMesh===!0,he=P.isBatchedMesh===!0,we=!!T.map,$=!!T.matcap,ie=!!z,k=!!T.aoMap,pe=!!T.lightMap,re=!!T.bumpMap,ve=!!T.normalMap,de=!!T.displacementMap,Pe=!!T.emissiveMap,Ae=!!T.metalnessMap,N=!!T.roughnessMap,M=T.anisotropy>0,V=T.clearcoat>0,Q=T.dispersion>0,ee=T.iridescence>0,J=T.sheen>0,ge=T.transmission>0,ue=M&&!!T.anisotropyMap,be=V&&!!T.clearcoatMap,Be=V&&!!T.clearcoatNormalMap,fe=V&&!!T.clearcoatRoughnessMap,me=ee&&!!T.iridescenceMap,Le=ee&&!!T.iridescenceThicknessMap,Ne=J&&!!T.sheenColorMap,Se=J&&!!T.sheenRoughnessMap,Ye=!!T.specularMap,Ve=!!T.specularColorMap,st=!!T.specularIntensityMap,W=ge&&!!T.transmissionMap,Te=ge&&!!T.thicknessMap,se=!!T.gradientMap,le=!!T.alphaMap,Ce=T.alphaTest>0,Ee=!!T.alphaHash,qe=!!T.extensions,At=Fi;T.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(At=i.toneMapping);let Wt={shaderID:F,shaderType:T.type,shaderName:T.name,vertexShader:_e,fragmentShader:D,defines:T.defines,customVertexShaderID:H,customFragmentShaderID:j,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:he,batchingColor:he&&P._colorsTexture!==null,instancing:ce,instancingColor:ce&&P.instanceColor!==null,instancingMorph:ce&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Kt,alphaToCoverage:!!T.alphaToCoverage,map:we,matcap:$,envMap:ie,envMapMode:ie&&z.mapping,envMapCubeUVHeight:G,aoMap:k,lightMap:pe,bumpMap:re,normalMap:ve,displacementMap:d&&de,emissiveMap:Pe,normalMapObjectSpace:ve&&T.normalMapType===ig,normalMapTangentSpace:ve&&T.normalMapType===Bf,metalnessMap:Ae,roughnessMap:N,anisotropy:M,anisotropyMap:ue,clearcoat:V,clearcoatMap:be,clearcoatNormalMap:Be,clearcoatRoughnessMap:fe,dispersion:Q,iridescence:ee,iridescenceMap:me,iridescenceThicknessMap:Le,sheen:J,sheenColorMap:Ne,sheenRoughnessMap:Se,specularMap:Ye,specularColorMap:Ve,specularIntensityMap:st,transmission:ge,transmissionMap:W,thicknessMap:Te,gradientMap:se,opaque:T.transparent===!1&&T.blending===kn&&T.alphaToCoverage===!1,alphaMap:le,alphaTest:Ce,alphaHash:Ee,combine:T.combine,mapUv:we&&x(T.map.channel),aoMapUv:k&&x(T.aoMap.channel),lightMapUv:pe&&x(T.lightMap.channel),bumpMapUv:re&&x(T.bumpMap.channel),normalMapUv:ve&&x(T.normalMap.channel),displacementMapUv:de&&x(T.displacementMap.channel),emissiveMapUv:Pe&&x(T.emissiveMap.channel),metalnessMapUv:Ae&&x(T.metalnessMap.channel),roughnessMapUv:N&&x(T.roughnessMap.channel),anisotropyMapUv:ue&&x(T.anisotropyMap.channel),clearcoatMapUv:be&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Be&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Se&&x(T.sheenRoughnessMap.channel),specularMapUv:Ye&&x(T.specularMap.channel),specularColorMapUv:Ve&&x(T.specularColorMap.channel),specularIntensityMapUv:st&&x(T.specularIntensityMap.channel),transmissionMapUv:W&&x(T.transmissionMap.channel),thicknessMapUv:Te&&x(T.thicknessMap.channel),alphaMapUv:le&&x(T.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ve||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(we||le),fog:!!L,useFog:T.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ae,skinning:P.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:oe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:we&&T.map.isVideoTexture===!0&&tt.getTransfer(T.map.colorSpace)===mt,decodeVideoTextureEmissive:Pe&&T.emissiveMap.isVideoTexture===!0&&tt.getTransfer(T.emissiveMap.colorSpace)===mt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===vt,flipSided:T.side===sn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:qe&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&T.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function p(T){let _=[];if(T.shaderID?_.push(T.shaderID):(_.push(T.customVertexShaderID),_.push(T.customFragmentShaderID)),T.defines!==void 0)for(let A in T.defines)_.push(A),_.push(T.defines[A]);return T.isRawShaderMaterial===!1&&(y(_,T),b(_,T),_.push(i.outputColorSpace)),_.push(T.customProgramCacheKey),_.join()}function y(T,_){T.push(_.precision),T.push(_.outputColorSpace),T.push(_.envMapMode),T.push(_.envMapCubeUVHeight),T.push(_.mapUv),T.push(_.alphaMapUv),T.push(_.lightMapUv),T.push(_.aoMapUv),T.push(_.bumpMapUv),T.push(_.normalMapUv),T.push(_.displacementMapUv),T.push(_.emissiveMapUv),T.push(_.metalnessMapUv),T.push(_.roughnessMapUv),T.push(_.anisotropyMapUv),T.push(_.clearcoatMapUv),T.push(_.clearcoatNormalMapUv),T.push(_.clearcoatRoughnessMapUv),T.push(_.iridescenceMapUv),T.push(_.iridescenceThicknessMapUv),T.push(_.sheenColorMapUv),T.push(_.sheenRoughnessMapUv),T.push(_.specularMapUv),T.push(_.specularColorMapUv),T.push(_.specularIntensityMapUv),T.push(_.transmissionMapUv),T.push(_.thicknessMapUv),T.push(_.combine),T.push(_.fogExp2),T.push(_.sizeAttenuation),T.push(_.morphTargetsCount),T.push(_.morphAttributeCount),T.push(_.numDirLights),T.push(_.numPointLights),T.push(_.numSpotLights),T.push(_.numSpotLightMaps),T.push(_.numHemiLights),T.push(_.numRectAreaLights),T.push(_.numDirLightShadows),T.push(_.numPointLightShadows),T.push(_.numSpotLightShadows),T.push(_.numSpotLightShadowsWithMaps),T.push(_.numLightProbes),T.push(_.shadowMapType),T.push(_.toneMapping),T.push(_.numClippingPlanes),T.push(_.numClipIntersection),T.push(_.depthPacking)}function b(T,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),T.push(o.mask)}function v(T){let _=g[T.type],A;if(_){let C=Hn[_];A=Wg.clone(C.uniforms)}else A=T.uniforms;return A}function S(T,_){let A;for(let C=0,P=h.length;C<P;C++){let L=h[C];if(L.cacheKey===_){A=L,++A.usedTimes;break}}return A===void 0&&(A=new Qb(i,_,T,r),h.push(A)),A}function w(T){if(--T.usedTimes===0){let _=h.indexOf(T);h[_]=h[h.length-1],h.pop(),T.destroy()}}function R(T){c.remove(T)}function E(){c.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:E}}function tv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,m,g,x,f){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=f),e++,p}function o(u,d,m,g,x,f){let p=a(u,d,m,g,x,f);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(u,d,m,g,x,f){let p=a(u,d,m,g,x,f);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||nv),n.length>1&&n.sort(d||ef),s.length>1&&s.sort(d||ef)}function h(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function iv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new tf,i.set(n,[a])):s>=r.length?(a=new tf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Fe};break;case"SpotLight":t={position:new O,direction:new O,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var av=0;function ov(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cv(i){let e=new sv,t=rv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new We,a=new We;function o(l){let h=0,u=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,g=0,x=0,f=0,p=0,y=0,b=0,v=0,S=0,w=0,R=0;l.sort(ov);for(let T=0,_=l.length;T<_;T++){let A=l[T],C=A.color,P=A.intensity,L=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*P,u+=C.g*P,d+=C.b*P;else if(A.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(A.sh.coefficients[U],P);R++}else if(A.isDirectionalLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,G=t.get(A);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=A.shadow.matrix,y++}n.directional[m]=U,m++}else if(A.isSpotLight){let U=e.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(C).multiplyScalar(P),U.distance=L,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[x]=U;let z=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,z.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[x]=z.matrix,A.castShadow){let G=t.get(A);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=B,v++}x++}else if(A.isRectAreaLight){let U=e.get(A);U.color.copy(C).multiplyScalar(P),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[f]=U,f++}else if(A.isPointLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let z=A.shadow,G=t.get(A);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,G.shadowCameraNear=z.camera.near,G.shadowCameraFar=z.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=U,g++}else if(A.isHemisphereLight){let U=e.get(A);U.skyColor.copy(A.color).multiplyScalar(P),U.groundColor.copy(A.groundColor).multiplyScalar(P),n.hemi[p]=U,p++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==m||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==f||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==b||E.numSpotShadows!==v||E.numSpotMaps!==S||E.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=f,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,E.directionalLength=m,E.pointLength=g,E.spotLength=x,E.rectAreaLength=f,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=b,E.numSpotShadows=v,E.numSpotMaps=S,E.numLightProbes=R,n.version=av++)}function c(l,h){let u=0,d=0,m=0,g=0,x=0,f=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let b=l[p];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),u++}else if(b.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),m++}else if(b.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(f),d++}else if(b.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(f),x++}}}return{setup:o,setupView:c,state:n}}function nf(i){let e=new cv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function lv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nf(i),e.set(s,[o])):r>=a.length?(o=new nf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zr=class extends fn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rh=class extends fn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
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
}`;function dv(i,e,t){let n=new Kr,s=new xe,r=new xe,a=new Je,o=new Zr({depthPacking:Oh}),c=new rh,l={},h=t.maxTextureSize,u={[Wn]:sn,[sn]:Wn,[vt]:vt},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:hv,fragmentShader:uv}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ie(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wo;let p=this.type;this.render=function(w,R,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let T=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Ni),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=p!==ri&&this.type===ri,L=p===ri&&this.type!==ri;for(let B=0,U=w.length;B<U;B++){let z=w[B],G=z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let F=G.getFrameExtents();if(s.multiply(F),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,G.mapSize.y=r.y)),G.map===null||P===!0||L===!0){let K=this.type!==ri?{minFilter:jt,magFilter:jt}:{};G.map!==null&&G.map.dispose(),G.map=new Fn(s.x,s.y,K),G.map.texture.name=z.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let q=G.getViewportCount();for(let K=0;K<q;K++){let oe=G.getViewport(K);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),C.viewport(a),G.updateMatrices(z,K),n=G.getFrustum(),v(R,E,G.camera,z,this.type)}G.isPointLightShadow!==!0&&this.type===ri&&y(G,E),G.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(T,_,A)};function y(w,R){let E=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Fn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,E,d,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,E,m,x,null)}function b(w,R,E,T){let _=null,A=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)_=A;else if(_=E.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let C=_.uuid,P=R.uuid,L=l[C];L===void 0&&(L={},l[C]=L);let B=L[P];B===void 0&&(B=_.clone(),L[P]=B,R.addEventListener("dispose",S)),_=B}if(_.visible=R.visible,_.wireframe=R.wireframe,T===ri?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let C=i.properties.get(_);C.light=E}return _}function v(w,R,E,T,_){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===ri)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let P=e.update(w),L=w.material;if(Array.isArray(L)){let B=P.groups;for(let U=0,z=B.length;U<z;U++){let G=B[U],F=L[G.materialIndex];if(F&&F.visible){let q=b(w,F,T,_);w.onBeforeShadow(i,w,R,E,P,q,G),i.renderBufferDirect(E,null,P,q,w,G),w.onAfterShadow(i,w,R,E,P,q,G)}}}else if(L.visible){let B=b(w,L,T,_);w.onBeforeShadow(i,w,R,E,P,B,null),i.renderBufferDirect(E,null,P,B,w,null),w.onAfterShadow(i,w,R,E,P,B,null)}}let C=w.children;for(let P=0,L=C.length;P<L;P++)v(C[P],R,E,T,_)}function S(w){w.target.removeEventListener("dispose",S);for(let E in l){let T=l[E],_=w.target.uuid;_ in T&&(T[_].dispose(),delete T[_])}}}var fv={[dl]:fl,[pl]:xl,[ml]:bl,[Ws]:gl,[fl]:dl,[xl]:pl,[bl]:ml,[gl]:Ws};function pv(i,e){function t(){let W=!1,Te=new Je,se=null,le=new Je(0,0,0,0);return{setMask:function(Ce){se!==Ce&&!W&&(i.colorMask(Ce,Ce,Ce,Ce),se=Ce)},setLocked:function(Ce){W=Ce},setClear:function(Ce,Ee,qe,At,Wt){Wt===!0&&(Ce*=At,Ee*=At,qe*=At),Te.set(Ce,Ee,qe,At),le.equals(Te)===!1&&(i.clearColor(Ce,Ee,qe,At),le.copy(Te))},reset:function(){W=!1,se=null,le.set(-1,0,0,0)}}}function n(){let W=!1,Te=!1,se=null,le=null,Ce=null;return{setReversed:function(Ee){if(Te!==Ee){let qe=e.get("EXT_clip_control");Te?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let At=Ce;Ce=null,this.setClear(At)}Te=Ee},getReversed:function(){return Te},setTest:function(Ee){Ee?Z(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(Ee){se!==Ee&&!W&&(i.depthMask(Ee),se=Ee)},setFunc:function(Ee){if(Te&&(Ee=fv[Ee]),le!==Ee){switch(Ee){case dl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Ee}},setLocked:function(Ee){W=Ee},setClear:function(Ee){Ce!==Ee&&(Te&&(Ee=1-Ee),i.clearDepth(Ee),Ce=Ee)},reset:function(){W=!1,se=null,le=null,Ce=null,Te=!1}}}function s(){let W=!1,Te=null,se=null,le=null,Ce=null,Ee=null,qe=null,At=null,Wt=null;return{setTest:function(lt){W||(lt?Z(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(lt){Te!==lt&&!W&&(i.stencilMask(lt),Te=lt)},setFunc:function(lt,En,Jn){(se!==lt||le!==En||Ce!==Jn)&&(i.stencilFunc(lt,En,Jn),se=lt,le=En,Ce=Jn)},setOp:function(lt,En,Jn){(Ee!==lt||qe!==En||At!==Jn)&&(i.stencilOp(lt,En,Jn),Ee=lt,qe=En,At=Jn)},setLocked:function(lt){W=lt},setClear:function(lt){Wt!==lt&&(i.clearStencil(lt),Wt=lt)},reset:function(){W=!1,Te=null,se=null,le=null,Ce=null,Ee=null,qe=null,At=null,Wt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,m=[],g=null,x=!1,f=null,p=null,y=null,b=null,v=null,S=null,w=null,R=new Fe(0,0,0),E=0,T=!1,_=null,A=null,C=null,P=null,L=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=z>=1):G.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=z>=2);let F=null,q={},K=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),_e=new Je().fromArray(K),D=new Je().fromArray(oe);function H(W,Te,se,le){let Ce=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(W,Ee),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<se;qe++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(Te+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Ee}let j={};j[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Ws),re(!1),ve(od),Z(i.CULL_FACE),k(Ni);function Z(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function ae(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function ce(W,Te){return u[W]!==Te?(i.bindFramebuffer(W,Te),u[W]=Te,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Te),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function he(W,Te){let se=m,le=!1;if(W){se=d.get(Te),se===void 0&&(se=[],d.set(Te,se));let Ce=W.textures;if(se.length!==Ce.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,qe=Ce.length;Ee<qe;Ee++)se[Ee]=i.COLOR_ATTACHMENT0+Ee;se.length=Ce.length,le=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,le=!0);le&&i.drawBuffers(se)}function we(W){return g!==W?(i.useProgram(W),g=W,!0):!1}let $={[as]:i.FUNC_ADD,[Tm]:i.FUNC_SUBTRACT,[Am]:i.FUNC_REVERSE_SUBTRACT};$[Em]=i.MIN,$[Rm]=i.MAX;let ie={[Cm]:i.ZERO,[Pm]:i.ONE,[Im]:i.SRC_COLOR,[hl]:i.SRC_ALPHA,[Fm]:i.SRC_ALPHA_SATURATE,[km]:i.DST_COLOR,[Dm]:i.DST_ALPHA,[Lm]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[Nm]:i.ONE_MINUS_DST_COLOR,[Um]:i.ONE_MINUS_DST_ALPHA,[Om]:i.CONSTANT_COLOR,[Bm]:i.ONE_MINUS_CONSTANT_COLOR,[zm]:i.CONSTANT_ALPHA,[Vm]:i.ONE_MINUS_CONSTANT_ALPHA};function k(W,Te,se,le,Ce,Ee,qe,At,Wt,lt){if(W===Ni){x===!0&&(ae(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),W!==Sm){if(W!==f||lt!==T){if((p!==as||v!==as)&&(i.blendEquation(i.FUNC_ADD),p=as,v=as),lt)switch(W){case kn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yt:i.blendFunc(i.ONE,i.ONE);break;case cd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ld:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case kn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ld:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,b=null,S=null,w=null,R.set(0,0,0),E=0,f=W,T=lt}return}Ce=Ce||Te,Ee=Ee||se,qe=qe||le,(Te!==p||Ce!==v)&&(i.blendEquationSeparate($[Te],$[Ce]),p=Te,v=Ce),(se!==y||le!==b||Ee!==S||qe!==w)&&(i.blendFuncSeparate(ie[se],ie[le],ie[Ee],ie[qe]),y=se,b=le,S=Ee,w=qe),(At.equals(R)===!1||Wt!==E)&&(i.blendColor(At.r,At.g,At.b,Wt),R.copy(At),E=Wt),f=W,T=!1}function pe(W,Te){W.side===vt?ae(i.CULL_FACE):Z(i.CULL_FACE);let se=W.side===sn;Te&&(se=!se),re(se),W.blending===kn&&W.transparent===!1?k(Ni):k(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let le=W.stencilWrite;o.setTest(le),le&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Pe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(W){_!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),_=W)}function ve(W){W!==_m?(Z(i.CULL_FACE),W!==A&&(W===od?i.cullFace(i.BACK):W===Mm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),A=W}function de(W){W!==C&&(U&&i.lineWidth(W),C=W)}function Pe(W,Te,se){W?(Z(i.POLYGON_OFFSET_FILL),(P!==Te||L!==se)&&(i.polygonOffset(Te,se),P=Te,L=se)):ae(i.POLYGON_OFFSET_FILL)}function Ae(W){W?Z(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function N(W){W===void 0&&(W=i.TEXTURE0+B-1),F!==W&&(i.activeTexture(W),F=W)}function M(W,Te,se){se===void 0&&(F===null?se=i.TEXTURE0+B-1:se=F);let le=q[se];le===void 0&&(le={type:void 0,texture:void 0},q[se]=le),(le.type!==W||le.texture!==Te)&&(F!==se&&(i.activeTexture(se),F=se),i.bindTexture(W,Te||j[W]),le.type=W,le.texture=Te)}function V(){let W=q[F];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Le(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ne(W){_e.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),_e.copy(W))}function Se(W){D.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),D.copy(W))}function Ye(W,Te){let se=l.get(Te);se===void 0&&(se=new WeakMap,l.set(Te,se));let le=se.get(W);le===void 0&&(le=i.getUniformBlockIndex(Te,W.name),se.set(W,le))}function Ve(W,Te){let le=l.get(Te).get(W);c.get(Te)!==le&&(i.uniformBlockBinding(Te,le,W.__bindingPointIndex),c.set(Te,le))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},F=null,q={},u={},d=new WeakMap,m=[],g=null,x=!1,f=null,p=null,y=null,b=null,v=null,S=null,w=null,R=new Fe(0,0,0),E=0,T=!1,_=null,A=null,C=null,P=null,L=null,_e.set(0,0,i.canvas.width,i.canvas.height),D.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:ae,bindFramebuffer:ce,drawBuffers:he,useProgram:we,setBlending:k,setMaterial:pe,setFlipSided:re,setCullFace:ve,setLineWidth:de,setPolygonOffset:Pe,setScissorTest:Ae,activeTexture:N,bindTexture:M,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:ee,texImage2D:me,texImage3D:Le,updateUBOMapping:Ye,uniformBlockBinding:Ve,texStorage2D:Be,texStorage3D:fe,texSubImage2D:J,texSubImage3D:ge,compressedTexSubImage2D:ue,compressedTexSubImage3D:be,scissor:Ne,viewport:Se,reset:st}}function sf(i,e,t,n){let s=mv(n);switch(t){case Lf:return i*e;case Uf:return i*e;case kf:return i*e*2;case Dh:return i*e/s.components*s.byteLength;case Uh:return i*e/s.components*s.byteLength;case Nf:return i*e*2/s.components*s.byteLength;case kh:return i*e*2/s.components*s.byteLength;case Df:return i*e*3/s.components*s.byteLength;case yn:return i*e*4/s.components*s.byteLength;case Nh:return i*e*4/s.components*s.byteLength;case oo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case Sl:return Math.max(i,16)*Math.max(e,8)/4;case _l:case wl:return Math.max(i,8)*Math.max(e,8)/2;case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case uo:case Hl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ff:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ql:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mv(i){switch(i){case Nn:case Cf:return{byteLength:1,components:1};case jr:case Pf:case ji:return{byteLength:2,components:1};case Ih:case Lh:return{byteLength:2,components:4};case hi:case Ph:case Un:return{byteLength:4,components:1};case If:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,M){return m?new OffscreenCanvas(N,M):Yr("canvas")}function x(N,M,V){let Q=1,ee=Ae(N);if((ee.width>V||ee.height>V)&&(Q=V/Math.max(ee.width,ee.height)),Q<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let J=Math.floor(Q*ee.width),ge=Math.floor(Q*ee.height);u===void 0&&(u=g(J,ge));let ue=M?g(J,ge):u;return ue.width=J,ue.height=ge,ue.getContext("2d").drawImage(N,0,0,J,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+J+"x"+ge+")."),ue}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),N;return N}function f(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(N,M,V,Q,ee=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let J=M;if(M===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),M===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),M===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),M===i.RGBA){let ge=ee?jo:tt.getTransfer(Q);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=ge===mt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(N,M){let V;return N?M===null||M===hi||M===js?V=i.DEPTH24_STENCIL8:M===Un?V=i.DEPTH32F_STENCIL8:M===jr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===hi||M===js?V=i.DEPTH_COMPONENT24:M===Un?V=i.DEPTH_COMPONENT32F:M===jr&&(V=i.DEPTH_COMPONENT16),V}function S(N,M){return f(N)===!0||N.isFramebufferTexture&&N.minFilter!==jt&&N.minFilter!==Ht?Math.log2(Math.max(M.width,M.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?M.mipmaps.length:1}function w(N){let M=N.target;M.removeEventListener("dispose",w),E(M),M.isVideoTexture&&h.delete(M)}function R(N){let M=N.target;M.removeEventListener("dispose",R),_(M)}function E(N){let M=n.get(N);if(M.__webglInit===void 0)return;let V=N.source,Q=d.get(V);if(Q){let ee=Q[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&T(N),Object.keys(Q).length===0&&d.delete(V)}n.remove(N)}function T(N){let M=n.get(N);i.deleteTexture(M.__webglTexture);let V=N.source,Q=d.get(V);delete Q[M.__cacheKey],a.memory.textures--}function _(N){let M=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ee=0;ee<M.__webglFramebuffer[Q].length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[Q][ee]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=N.textures;for(let Q=0,ee=V.length;Q<ee;Q++){let J=n.get(V[Q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(V[Q])}n.remove(N)}let A=0;function C(){A=0}function P(){let N=A;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),A+=1,N}function L(N){let M=[];return M.push(N.wrapS),M.push(N.wrapT),M.push(N.wrapR||0),M.push(N.magFilter),M.push(N.minFilter),M.push(N.anisotropy),M.push(N.internalFormat),M.push(N.format),M.push(N.type),M.push(N.generateMipmaps),M.push(N.premultiplyAlpha),M.push(N.flipY),M.push(N.unpackAlignment),M.push(N.colorSpace),M.join()}function B(N,M){let V=n.get(N);if(N.isVideoTexture&&de(N),N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){let Q=N.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(V,N,M);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function U(N,M){let V=n.get(N);if(N.version>0&&V.__version!==N.version){D(V,N,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function z(N,M){let V=n.get(N);if(N.version>0&&V.__version!==N.version){D(V,N,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function G(N,M){let V=n.get(N);if(N.version>0&&V.__version!==N.version){H(V,N,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let F={[qn]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Xr]:i.MIRRORED_REPEAT},q={[jt]:i.NEAREST,[Ch]:i.NEAREST_MIPMAP_NEAREST,[Ns]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[zr]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},K={[sg]:i.NEVER,[hg]:i.ALWAYS,[rg]:i.LESS,[zf]:i.LEQUAL,[ag]:i.EQUAL,[lg]:i.GEQUAL,[og]:i.GREATER,[cg]:i.NOTEQUAL};function oe(N,M){if(M.type===Un&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ht||M.magFilter===zr||M.magFilter===Ns||M.magFilter===Gn||M.minFilter===Ht||M.minFilter===zr||M.minFilter===Ns||M.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,F[M.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,F[M.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,F[M.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,q[M.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,q[M.minFilter]),M.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,K[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===jt||M.minFilter!==Ns&&M.minFilter!==Gn||M.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _e(N,M){let V=!1;N.__webglInit===void 0&&(N.__webglInit=!0,M.addEventListener("dispose",w));let Q=M.source,ee=d.get(Q);ee===void 0&&(ee={},d.set(Q,ee));let J=L(M);if(J!==N.__cacheKey){ee[J]===void 0&&(ee[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[J].usedTimes++;let ge=ee[N.__cacheKey];ge!==void 0&&(ee[N.__cacheKey].usedTimes--,ge.usedTimes===0&&T(M)),N.__cacheKey=J,N.__webglTexture=ee[J].texture}return V}function D(N,M,V){let Q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=i.TEXTURE_3D);let ee=_e(N,M),J=M.source;t.bindTexture(Q,N.__webglTexture,i.TEXTURE0+V);let ge=n.get(J);if(J.version!==ge.__version||ee===!0){t.activeTexture(i.TEXTURE0+V);let ue=tt.getPrimaries(tt.workingColorSpace),be=M.colorSpace===Ui?null:tt.getPrimaries(M.colorSpace),Be=M.colorSpace===Ui||ue===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let fe=x(M.image,!1,s.maxTextureSize);fe=Pe(M,fe);let me=r.convert(M.format,M.colorSpace),Le=r.convert(M.type),Ne=b(M.internalFormat,me,Le,M.colorSpace,M.isVideoTexture);oe(Q,M);let Se,Ye=M.mipmaps,Ve=M.isVideoTexture!==!0,st=ge.__version===void 0||ee===!0,W=J.dataReady,Te=S(M,fe);if(M.isDepthTexture)Ne=v(M.format===Ys,M.type),st&&(Ve?t.texStorage2D(i.TEXTURE_2D,1,Ne,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Ne,fe.width,fe.height,0,me,Le,null));else if(M.isDataTexture)if(Ye.length>0){Ve&&st&&t.texStorage2D(i.TEXTURE_2D,Te,Ne,Ye[0].width,Ye[0].height);for(let se=0,le=Ye.length;se<le;se++)Se=Ye[se],Ve?W&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Se.width,Se.height,me,Le,Se.data):t.texImage2D(i.TEXTURE_2D,se,Ne,Se.width,Se.height,0,me,Le,Se.data);M.generateMipmaps=!1}else Ve?(st&&t.texStorage2D(i.TEXTURE_2D,Te,Ne,fe.width,fe.height),W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,me,Le,fe.data)):t.texImage2D(i.TEXTURE_2D,0,Ne,fe.width,fe.height,0,me,Le,fe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ve&&st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ne,Ye[0].width,Ye[0].height,fe.depth);for(let se=0,le=Ye.length;se<le;se++)if(Se=Ye[se],M.format!==yn)if(me!==null)if(Ve){if(W)if(M.layerUpdates.size>0){let Ce=sf(Se.width,Se.height,M.format,M.type);for(let Ee of M.layerUpdates){let qe=Se.data.subarray(Ee*Ce/Se.data.BYTES_PER_ELEMENT,(Ee+1)*Ce/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Ee,Se.width,Se.height,1,me,qe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Se.width,Se.height,fe.depth,me,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Ne,Se.width,Se.height,fe.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Se.width,Se.height,fe.depth,me,Le,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Ne,Se.width,Se.height,fe.depth,0,me,Le,Se.data)}else{Ve&&st&&t.texStorage2D(i.TEXTURE_2D,Te,Ne,Ye[0].width,Ye[0].height);for(let se=0,le=Ye.length;se<le;se++)Se=Ye[se],M.format!==yn?me!==null?Ve?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Se.width,Se.height,me,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Ne,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?W&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Se.width,Se.height,me,Le,Se.data):t.texImage2D(i.TEXTURE_2D,se,Ne,Se.width,Se.height,0,me,Le,Se.data)}else if(M.isDataArrayTexture)if(Ve){if(st&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ne,fe.width,fe.height,fe.depth),W)if(M.layerUpdates.size>0){let se=sf(fe.width,fe.height,M.format,M.type);for(let le of M.layerUpdates){let Ce=fe.data.subarray(le*se/fe.data.BYTES_PER_ELEMENT,(le+1)*se/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,fe.width,fe.height,1,me,Le,Ce)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,me,Le,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,fe.width,fe.height,fe.depth,0,me,Le,fe.data);else if(M.isData3DTexture)Ve?(st&&t.texStorage3D(i.TEXTURE_3D,Te,Ne,fe.width,fe.height,fe.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,me,Le,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,fe.width,fe.height,fe.depth,0,me,Le,fe.data);else if(M.isFramebufferTexture){if(st)if(Ve)t.texStorage2D(i.TEXTURE_2D,Te,Ne,fe.width,fe.height);else{let se=fe.width,le=fe.height;for(let Ce=0;Ce<Te;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Ne,se,le,0,me,Le,null),se>>=1,le>>=1}}else if(Ye.length>0){if(Ve&&st){let se=Ae(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Te,Ne,se.width,se.height)}for(let se=0,le=Ye.length;se<le;se++)Se=Ye[se],Ve?W&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,me,Le,Se):t.texImage2D(i.TEXTURE_2D,se,Ne,me,Le,Se);M.generateMipmaps=!1}else if(Ve){if(st){let se=Ae(fe);t.texStorage2D(i.TEXTURE_2D,Te,Ne,se.width,se.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Le,fe)}else t.texImage2D(i.TEXTURE_2D,0,Ne,me,Le,fe);f(M)&&p(Q),ge.__version=J.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function H(N,M,V){if(M.image.length!==6)return;let Q=_e(N,M),ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+V);let J=n.get(ee);if(ee.version!==J.__version||Q===!0){t.activeTexture(i.TEXTURE0+V);let ge=tt.getPrimaries(tt.workingColorSpace),ue=M.colorSpace===Ui?null:tt.getPrimaries(M.colorSpace),be=M.colorSpace===Ui||ge===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Be=M.isCompressedTexture||M.image[0].isCompressedTexture,fe=M.image[0]&&M.image[0].isDataTexture,me=[];for(let le=0;le<6;le++)!Be&&!fe?me[le]=x(M.image[le],!0,s.maxCubemapSize):me[le]=fe?M.image[le].image:M.image[le],me[le]=Pe(M,me[le]);let Le=me[0],Ne=r.convert(M.format,M.colorSpace),Se=r.convert(M.type),Ye=b(M.internalFormat,Ne,Se,M.colorSpace),Ve=M.isVideoTexture!==!0,st=J.__version===void 0||Q===!0,W=ee.dataReady,Te=S(M,Le);oe(i.TEXTURE_CUBE_MAP,M);let se;if(Be){Ve&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ye,Le.width,Le.height);for(let le=0;le<6;le++){se=me[le].mipmaps;for(let Ce=0;Ce<se.length;Ce++){let Ee=se[Ce];M.format!==yn?Ne!==null?Ve?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce,0,0,Ee.width,Ee.height,Ne,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce,Ye,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce,0,0,Ee.width,Ee.height,Ne,Se,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce,Ye,Ee.width,Ee.height,0,Ne,Se,Ee.data)}}}else{if(se=M.mipmaps,Ve&&st){se.length>0&&Te++;let le=Ae(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ye,le.width,le.height)}for(let le=0;le<6;le++)if(fe){Ve?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,me[le].width,me[le].height,Ne,Se,me[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ye,me[le].width,me[le].height,0,Ne,Se,me[le].data);for(let Ce=0;Ce<se.length;Ce++){let qe=se[Ce].image[le].image;Ve?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce+1,0,0,qe.width,qe.height,Ne,Se,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce+1,Ye,qe.width,qe.height,0,Ne,Se,qe.data)}}else{Ve?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ne,Se,me[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ye,Ne,Se,me[le]);for(let Ce=0;Ce<se.length;Ce++){let Ee=se[Ce];Ve?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce+1,0,0,Ne,Se,Ee.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce+1,Ye,Ne,Se,Ee.image[le])}}}f(M)&&p(i.TEXTURE_CUBE_MAP),J.__version=ee.version,M.onUpdate&&M.onUpdate(M)}N.__version=M.version}function j(N,M,V,Q,ee,J){let ge=r.convert(V.format,V.colorSpace),ue=r.convert(V.type),be=b(V.internalFormat,ge,ue,V.colorSpace),Be=n.get(M),fe=n.get(V);if(fe.__renderTarget=M,!Be.__hasExternalTextures){let me=Math.max(1,M.width>>J),Le=Math.max(1,M.height>>J);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,be,me,Le,M.depth,0,ge,ue,null):t.texImage2D(ee,J,be,me,Le,0,ge,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ee,fe.__webglTexture,0,re(M)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ee,fe.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(N,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,N),M.depthBuffer){let Q=M.depthTexture,ee=Q&&Q.isDepthTexture?Q.type:null,J=v(M.stencilBuffer,ee),ge=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=re(M);ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,J,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,N)}else{let Q=M.textures;for(let ee=0;ee<Q.length;ee++){let J=Q[ee],ge=r.convert(J.format,J.colorSpace),ue=r.convert(J.type),be=b(J.internalFormat,ge,ue,J.colorSpace),Be=re(M);V&&ve(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,be,M.width,M.height):ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(N,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);let ee=Q.__webglTexture,J=re(M);if(M.depthTexture.format===Vs)ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(M.depthTexture.format===Ys)ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ce(N){let M=n.get(N),V=N.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==N.depthTexture){let Q=N.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",ee)};Q.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=Q}if(N.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");ae(M.__webglFramebuffer,N)}else if(V){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=i.createRenderbuffer(),Z(M.__webglDepthbuffer[Q],N,!1);else{let ee=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Z(M.__webglDepthbuffer,N,!1);else{let Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(N,M,V){let Q=n.get(N);M!==void 0&&j(Q.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ce(N)}function we(N){let M=N.texture,V=n.get(N),Q=n.get(M);N.addEventListener("dispose",R);let ee=N.textures,J=N.isWebGLCubeRenderTarget===!0,ge=ee.length>1;if(ge||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=M.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[ue]=[];for(let be=0;be<M.mipmaps.length;be++)V.__webglFramebuffer[ue][be]=i.createFramebuffer()}else V.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)V.__webglFramebuffer[ue]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ge)for(let ue=0,be=ee.length;ue<be;ue++){let Be=n.get(ee[ue]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&ve(N)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ue=0;ue<ee.length;ue++){let be=ee[ue];V.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ue]);let Be=r.convert(be.format,be.colorSpace),fe=r.convert(be.type),me=b(be.internalFormat,Be,fe,be.colorSpace,N.isXRRenderTarget===!0),Le=re(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,me,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,V.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(V.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),oe(i.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)j(V.__webglFramebuffer[ue][be],N,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,be);else j(V.__webglFramebuffer[ue],N,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);f(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let ue=0,be=ee.length;ue<be;ue++){let Be=ee[ue],fe=n.get(Be);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),oe(i.TEXTURE_2D,Be),j(V.__webglFramebuffer,N,Be,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),f(Be)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ue=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Q.__webglTexture),oe(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)j(V.__webglFramebuffer[be],N,M,i.COLOR_ATTACHMENT0,ue,be);else j(V.__webglFramebuffer,N,M,i.COLOR_ATTACHMENT0,ue,0);f(M)&&p(ue),t.unbindTexture()}N.depthBuffer&&ce(N)}function $(N){let M=N.textures;for(let V=0,Q=M.length;V<Q;V++){let ee=M[V];if(f(ee)){let J=y(N),ge=n.get(ee).__webglTexture;t.bindTexture(J,ge),p(J),t.unbindTexture()}}}let ie=[],k=[];function pe(N){if(N.samples>0){if(ve(N)===!1){let M=N.textures,V=N.width,Q=N.height,ee=i.COLOR_BUFFER_BIT,J=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(N),ue=M.length>1;if(ue)for(let be=0;be<M.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let be=0;be<M.length;be++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[be]);let Be=n.get(M[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,ee,i.NEAREST),c===!0&&(ie.length=0,k.length=0,ie.push(i.COLOR_ATTACHMENT0+be),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ie.push(J),k.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let be=0;be<M.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,ge.__webglColorRenderbuffer[be]);let Be=n.get(M[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let M=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function re(N){return Math.min(s.maxSamples,N.samples)}function ve(N){let M=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function de(N){let M=a.render.frame;h.get(N)!==M&&(h.set(N,M),N.update())}function Pe(N,M){let V=N.colorSpace,Q=N.format,ee=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||V!==Kt&&V!==Ui&&(tt.getTransfer(V)===mt?(Q!==yn||ee!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Ae(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=B,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=G,this.rebindTextures=he,this.setupRenderTarget=we,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=j,this.useMultisampledRTT=ve}function xv(i,e){function t(n,s=Ui){let r,a=tt.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Ih)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===If)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cf)return i.BYTE;if(n===Pf)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Ph)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===ji)return i.HALF_FLOAT;if(n===Lf)return i.ALPHA;if(n===Df)return i.RGB;if(n===yn)return i.RGBA;if(n===Uf)return i.LUMINANCE;if(n===kf)return i.LUMINANCE_ALPHA;if(n===Vs)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===Dh)return i.RED;if(n===Uh)return i.RED_INTEGER;if(n===Nf)return i.RG;if(n===kh)return i.RG_INTEGER;if(n===Nh)return i.RGBA_INTEGER;if(n===oo||n===co||n===lo||n===ho)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===Ml||n===wl||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===El)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Al)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===kl||n===Nl||n===Fl||n===Ol||n===Bl||n===zl||n===Vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uo||n===Hl||n===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===uo)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ff||n===Wl||n===ql||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ah=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},it=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bv={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,n),p=this._getHandJoint(l,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Ft,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $e({vertexShader:vv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new rt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,g=null,x=new oh,f=t.getContextAttributes(),p=null,y=null,b=[],v=[],S=new xe,w=null,R=new Pt;R.viewport=new Je;let E=new Pt;E.viewport=new Je;let T=[R,E],_=new ah,A=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let H=b[D];return H===void 0&&(H=new Gr,b[D]=H),H.getTargetRaySpace()},this.getControllerGrip=function(D){let H=b[D];return H===void 0&&(H=new Gr,b[D]=H),H.getGripSpace()},this.getHand=function(D){let H=b[D];return H===void 0&&(H=new Gr,b[D]=H),H.getHandSpace()};function P(D){let H=v.indexOf(D.inputSource);if(H===-1)return;let j=b[H];j!==void 0&&(j.update(D.inputSource,D.frame,l||a),j.dispatchEvent({type:D.type,data:D.inputSource}))}function L(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",B);for(let D=0;D<b.length;D++){let H=v[D];H!==null&&(v[D]=null,b[D].disconnect(H))}A=null,C=null,x.reset(),e.setRenderTarget(p),m=null,d=null,u=null,s=null,y=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",L),s.addEventListener("inputsourceschange",B),f.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(S),s.renderState.layers===void 0){let H={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Fn(m.framebufferWidth,m.framebufferHeight,{format:yn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let H=null,j=null,Z=null;f.depth&&(Z=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=f.stencil?Ys:Vs,j=f.stencil?js:hi);let ae={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ae),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Fn(d.textureWidth,d.textureHeight,{format:yn,type:Nn,depthTexture:new nr(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(D){for(let H=0;H<D.removed.length;H++){let j=D.removed[H],Z=v.indexOf(j);Z>=0&&(v[Z]=null,b[Z].disconnect(j))}for(let H=0;H<D.added.length;H++){let j=D.added[H],Z=v.indexOf(j);if(Z===-1){for(let ce=0;ce<b.length;ce++)if(ce>=v.length){v.push(j),Z=ce;break}else if(v[ce]===null){v[ce]=j,Z=ce;break}if(Z===-1)break}let ae=b[Z];ae&&ae.connect(j)}}let U=new O,z=new O;function G(D,H,j){U.setFromMatrixPosition(H.matrixWorld),z.setFromMatrixPosition(j.matrixWorld);let Z=U.distanceTo(z),ae=H.projectionMatrix.elements,ce=j.projectionMatrix.elements,he=ae[14]/(ae[10]-1),we=ae[14]/(ae[10]+1),$=(ae[9]+1)/ae[5],ie=(ae[9]-1)/ae[5],k=(ae[8]-1)/ae[0],pe=(ce[8]+1)/ce[0],re=he*k,ve=he*pe,de=Z/(-k+pe),Pe=de*-k;if(H.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Pe),D.translateZ(de),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),ae[10]===-1)D.projectionMatrix.copy(H.projectionMatrix),D.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let Ae=he+de,N=we+de,M=re-Pe,V=ve+(Z-Pe),Q=$*we/N*Ae,ee=ie*we/N*Ae;D.projectionMatrix.makePerspective(M,V,Q,ee,Ae,N),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function F(D,H){H===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(H.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let H=D.near,j=D.far;x.texture!==null&&(x.depthNear>0&&(H=x.depthNear),x.depthFar>0&&(j=x.depthFar)),_.near=E.near=R.near=H,_.far=E.far=R.far=j,(A!==_.near||C!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,C=_.far),R.layers.mask=D.layers.mask|2,E.layers.mask=D.layers.mask|4,_.layers.mask=R.layers.mask|E.layers.mask;let Z=D.parent,ae=_.cameras;F(_,Z);for(let ce=0;ce<ae.length;ce++)F(ae[ce],Z);ae.length===2?G(_,R,E):_.projectionMatrix.copy(R.projectionMatrix),q(D,_,Z)};function q(D,H,j){j===null?D.matrix.copy(H.matrixWorld):(D.matrix.copy(j.matrixWorld),D.matrix.invert(),D.matrix.multiply(H.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(H.projectionMatrix),D.projectionMatrixInverse.copy(H.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Js*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(D){c=D,d!==null&&(d.fixedFoveation=D),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=D)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let K=null;function oe(D,H){if(h=H.getViewerPose(l||a),g=H,h!==null){let j=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let Z=!1;j.length!==_.cameras.length&&(_.cameras.length=0,Z=!0);for(let ce=0;ce<j.length;ce++){let he=j[ce],we=null;if(m!==null)we=m.getViewport(he);else{let ie=u.getViewSubImage(d,he);we=ie.viewport,ce===0&&(e.setRenderTargetTextures(y,ie.colorTexture,d.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(y))}let $=T[ce];$===void 0&&($=new Pt,$.layers.enable(ce),$.viewport=new Je,T[ce]=$),$.matrix.fromArray(he.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(he.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(we.x,we.y,we.width,we.height),ce===0&&(_.matrix.copy($.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Z===!0&&_.cameras.push($)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")){let ce=u.getDepthInformation(j[0]);ce&&ce.isValid&&ce.texture&&x.init(e,ce,s.renderState)}}for(let j=0;j<b.length;j++){let Z=v[j],ae=b[j];Z!==null&&ae!==void 0&&ae.update(Z,H,l||a)}K&&K(D,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let _e=new Wf;_e.setAnimationLoop(oe),this.setAnimationLoop=function(D){K=D},this.dispose=function(){}}},ss=new $t,_v=new We;function Mv(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Gf(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,y,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),u(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,v)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),x(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?c(f,p,y,b):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===sn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===sn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let y=e.get(p),b=y.envMap,v=y.envMapRotation;b&&(f.envMap.value=b,ss.copy(v),ss.x*=-1,ss.y*=-1,ss.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),f.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(ss)),f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,y,b){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*y,f.scale.value=b*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,y){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){let y=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wv(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let v=b.program;n.uniformBlockBinding(y,v)}function l(y,b){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",f));let S=b.program;n.updateUBOMapping(y,S);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let b=u();y.__bindingPointIndex=b;let v=i.createBuffer(),S=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,R=v.length;w<R;w++){let E=Array.isArray(v[w])?v[w]:[v[w]];for(let T=0,_=E.length;T<_;T++){let A=E[T];if(m(A,w,T,S)===!0){let C=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],L=0;for(let B=0;B<P.length;B++){let U=P[B],z=x(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,C+L,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,L),L+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,b,v,S){let w=y.value,R=b+"_"+v;if(S[R]===void 0)return typeof w=="number"||typeof w=="boolean"?S[R]=w:S[R]=w.clone(),!0;{let E=S[R];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return S[R]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(y){let b=y.uniforms,v=0,S=16;for(let R=0,E=b.length;R<E;R++){let T=Array.isArray(b[R])?b[R]:[b[R]];for(let _=0,A=T.length;_<A;_++){let C=T[_],P=Array.isArray(C.value)?C.value:[C.value];for(let L=0,B=P.length;L<B;L++){let U=P[L],z=x(U),G=v%S,F=G%z.boundary,q=G+F;v+=F,q!==0&&S-q<z.storage&&(v+=S-q),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=z.storage}}}let w=v%S;return w>0&&(v+=S-w),y.__size=v,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function f(y){let b=y.target;b.removeEventListener("dispose",f);let v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Mo=class{constructor(e={}){let{canvas:t=Eg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),x=new Int32Array(4),f=null,p=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=Fi,this.toneMappingExposure=1;let v=this,S=!1,w=0,R=0,E=null,T=-1,_=null,A=new Je,C=new Je,P=null,L=new Fe(0),B=0,U=t.width,z=t.height,G=1,F=null,q=null,K=new Je(0,0,U,z),oe=new Je(0,0,U,z),_e=!1,D=new Kr,H=!1,j=!1,Z=new We,ae=new We,ce=new O,he=new Je,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function ie(){return E===null?G:1}let k=n;function pe(I,X){return t.getContext(I,X)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),k===null){let X="webgl2";if(k=pe(X,I),k===null)throw pe(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let re,ve,de,Pe,Ae,N,M,V,Q,ee,J,ge,ue,be,Be,fe,me,Le,Ne,Se,Ye,Ve,st,W;function Te(){re=new B1(k),re.init(),Ve=new xv(k,re),ve=new D1(k,re,e,Ve),de=new pv(k,re),ve.reverseDepthBuffer&&d&&de.buffers.depth.setReversed(!0),Pe=new H1(k),Ae=new tv,N=new gv(k,re,de,Ae,ve,Ve,Pe),M=new k1(v),V=new O1(v),Q=new Kg(k),st=new I1(k,Q),ee=new z1(k,Q,Pe,st),J=new W1(k,ee,Q,Pe),Ne=new G1(k,ve,N),fe=new U1(Ae),ge=new ev(v,M,V,re,ve,st,fe),ue=new Mv(v,Ae),be=new iv,Be=new lv(re),Le=new P1(v,M,V,de,J,m,c),me=new dv(v,J,ve),W=new wv(k,Pe,ve,de),Se=new L1(k,re,Pe),Ye=new V1(k,re,Pe),Pe.programs=ge.programs,v.capabilities=ve,v.extensions=re,v.properties=Ae,v.renderLists=be,v.shadowMap=me,v.state=de,v.info=Pe}Te();let se=new ch(v,k);this.xr=se,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=re.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=re.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(I){I!==void 0&&(G=I,this.setSize(U,z,!1))},this.getSize=function(I){return I.set(U,z)},this.setSize=function(I,X,te=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=I,z=X,t.width=Math.floor(I*G),t.height=Math.floor(X*G),te===!0&&(t.style.width=I+"px",t.style.height=X+"px"),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(U*G,z*G).floor()},this.setDrawingBufferSize=function(I,X,te){U=I,z=X,G=te,t.width=Math.floor(I*te),t.height=Math.floor(X*te),this.setViewport(0,0,I,X)},this.getCurrentViewport=function(I){return I.copy(A)},this.getViewport=function(I){return I.copy(K)},this.setViewport=function(I,X,te,ne){I.isVector4?K.set(I.x,I.y,I.z,I.w):K.set(I,X,te,ne),de.viewport(A.copy(K).multiplyScalar(G).round())},this.getScissor=function(I){return I.copy(oe)},this.setScissor=function(I,X,te,ne){I.isVector4?oe.set(I.x,I.y,I.z,I.w):oe.set(I,X,te,ne),de.scissor(C.copy(oe).multiplyScalar(G).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(I){de.setScissorTest(_e=I)},this.setOpaqueSort=function(I){F=I},this.setTransparentSort=function(I){q=I},this.getClearColor=function(I){return I.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(I=!0,X=!0,te=!0){let ne=0;if(I){let Y=!1;if(E!==null){let ye=E.texture.format;Y=ye===Nh||ye===kh||ye===Uh}if(Y){let ye=E.texture.type,Re=ye===Nn||ye===hi||ye===jr||ye===js||ye===Ih||ye===Lh,De=Le.getClearColor(),Ue=Le.getClearAlpha(),Ge=De.r,Xe=De.g,ke=De.b;Re?(g[0]=Ge,g[1]=Xe,g[2]=ke,g[3]=Ue,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Ge,x[1]=Xe,x[2]=ke,x[3]=Ue,k.clearBufferiv(k.COLOR,0,x))}else ne|=k.COLOR_BUFFER_BIT}X&&(ne|=k.DEPTH_BUFFER_BIT),te&&(ne|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),be.dispose(),Be.dispose(),Ae.dispose(),M.dispose(),V.dispose(),J.dispose(),st.dispose(),W.dispose(),ge.dispose(),se.dispose(),se.removeEventListener("sessionstart",Yu),se.removeEventListener("sessionend",Ku),Qi.stop()};function le(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let I=Pe.autoReset,X=me.enabled,te=me.autoUpdate,ne=me.needsUpdate,Y=me.type;Te(),Pe.autoReset=I,me.enabled=X,me.autoUpdate=te,me.needsUpdate=ne,me.type=Y}function Ee(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function qe(I){let X=I.target;X.removeEventListener("dispose",qe),At(X)}function At(I){Wt(I),Ae.remove(I)}function Wt(I){let X=Ae.get(I).programs;X!==void 0&&(X.forEach(function(te){ge.releaseProgram(te)}),I.isShaderMaterial&&ge.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,te,ne,Y,ye){X===null&&(X=we);let Re=Y.isMesh&&Y.matrixWorld.determinant()<0,De=gm(I,X,te,ne,Y);de.setMaterial(ne,Re);let Ue=te.index,Ge=1;if(ne.wireframe===!0){if(Ue=ee.getWireframeAttribute(te),Ue===void 0)return;Ge=2}let Xe=te.drawRange,ke=te.attributes.position,nt=Xe.start*Ge,yt=(Xe.start+Xe.count)*Ge;ye!==null&&(nt=Math.max(nt,ye.start*Ge),yt=Math.min(yt,(ye.start+ye.count)*Ge)),Ue!==null?(nt=Math.max(nt,0),yt=Math.min(yt,Ue.count)):ke!=null&&(nt=Math.max(nt,0),yt=Math.min(yt,ke.count));let _t=yt-nt;if(_t<0||_t===1/0)return;st.setup(Y,ne,De,te,Ue);let tn,at=Se;if(Ue!==null&&(tn=Q.get(Ue),at=Ye,at.setIndex(tn)),Y.isMesh)ne.wireframe===!0?(de.setLineWidth(ne.wireframeLinewidth*ie()),at.setMode(k.LINES)):at.setMode(k.TRIANGLES);else if(Y.isLine){let Oe=ne.linewidth;Oe===void 0&&(Oe=1),de.setLineWidth(Oe*ie()),Y.isLineSegments?at.setMode(k.LINES):Y.isLineLoop?at.setMode(k.LINE_LOOP):at.setMode(k.LINE_STRIP)}else Y.isPoints?at.setMode(k.POINTS):Y.isSprite&&at.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)at.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))at.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Oe=Y._multiDrawStarts,Qn=Y._multiDrawCounts,ot=Y._multiDrawCount,Rn=Ue?Q.get(Ue).bytesPerElement:1,ys=Ae.get(ne).currentProgram.getUniforms();for(let ln=0;ln<ot;ln++)ys.setValue(k,"_gl_DrawID",ln),at.render(Oe[ln]/Rn,Qn[ln])}else if(Y.isInstancedMesh)at.renderInstances(nt,_t,Y.count);else if(te.isInstancedBufferGeometry){let Oe=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Qn=Math.min(te.instanceCount,Oe);at.renderInstances(nt,_t,Qn)}else at.render(nt,_t)};function lt(I,X,te){I.transparent===!0&&I.side===vt&&I.forceSinglePass===!1?(I.side=sn,I.needsUpdate=!0,Ra(I,X,te),I.side=Wn,I.needsUpdate=!0,Ra(I,X,te),I.side=vt):Ra(I,X,te)}this.compile=function(I,X,te=null){te===null&&(te=I),p=Be.get(te),p.init(X),b.push(p),te.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),I!==te&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let ne=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ye=Y.material;if(ye)if(Array.isArray(ye))for(let Re=0;Re<ye.length;Re++){let De=ye[Re];lt(De,te,Y),ne.add(De)}else lt(ye,te,Y),ne.add(ye)}),b.pop(),p=null,ne},this.compileAsync=function(I,X,te=null){let ne=this.compile(I,X,te);return new Promise(Y=>{function ye(){if(ne.forEach(function(Re){Ae.get(Re).currentProgram.isReady()&&ne.delete(Re)}),ne.size===0){Y(I);return}setTimeout(ye,10)}re.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let En=null;function Jn(I){En&&En(I)}function Yu(){Qi.stop()}function Ku(){Qi.start()}let Qi=new Wf;Qi.setAnimationLoop(Jn),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(I){En=I,se.setAnimationLoop(I),I===null?Qi.stop():Qi.start()},se.addEventListener("sessionstart",Yu),se.addEventListener("sessionend",Ku),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(X),X=se.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,X,E),p=Be.get(I,b.length),p.init(X),b.push(p),ae.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),D.setFromProjectionMatrix(ae),j=this.localClippingEnabled,H=fe.init(this.clippingPlanes,j),f=be.get(I,y.length),f.init(),y.push(f),se.enabled===!0&&se.isPresenting===!0){let ye=v.xr.getDepthSensingMesh();ye!==null&&Sc(ye,X,-1/0,v.sortObjects)}Sc(I,X,0,v.sortObjects),f.finish(),v.sortObjects===!0&&f.sort(F,q),$=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,$&&Le.addToRenderList(f,I),this.info.render.frame++,H===!0&&fe.beginShadows();let te=p.state.shadowsArray;me.render(te,I,X),H===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=f.opaque,Y=f.transmissive;if(p.setupLights(),X.isArrayCamera){let ye=X.cameras;if(Y.length>0)for(let Re=0,De=ye.length;Re<De;Re++){let Ue=ye[Re];Ju(ne,Y,I,Ue)}$&&Le.render(I);for(let Re=0,De=ye.length;Re<De;Re++){let Ue=ye[Re];Zu(f,I,Ue,Ue.viewport)}}else Y.length>0&&Ju(ne,Y,I,X),$&&Le.render(I),Zu(f,I,X);E!==null&&(N.updateMultisampleRenderTarget(E),N.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(v,I,X),st.resetDefaultState(),T=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],H===!0&&fe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?f=y[y.length-1]:f=null};function Sc(I,X,te,ne){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)te=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||D.intersectsSprite(I)){ne&&he.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ae);let Re=J.update(I),De=I.material;De.visible&&f.push(I,Re,De,te,he.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||D.intersectsObject(I))){let Re=J.update(I),De=I.material;if(ne&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),he.copy(I.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),he.copy(Re.boundingSphere.center)),he.applyMatrix4(I.matrixWorld).applyMatrix4(ae)),Array.isArray(De)){let Ue=Re.groups;for(let Ge=0,Xe=Ue.length;Ge<Xe;Ge++){let ke=Ue[Ge],nt=De[ke.materialIndex];nt&&nt.visible&&f.push(I,Re,nt,te,he.z,ke)}}else De.visible&&f.push(I,Re,De,te,he.z,null)}}let ye=I.children;for(let Re=0,De=ye.length;Re<De;Re++)Sc(ye[Re],X,te,ne)}function Zu(I,X,te,ne){let Y=I.opaque,ye=I.transmissive,Re=I.transparent;p.setupLightsView(te),H===!0&&fe.setGlobalState(v.clippingPlanes,te),ne&&de.viewport(A.copy(ne)),Y.length>0&&Ea(Y,X,te),ye.length>0&&Ea(ye,X,te),Re.length>0&&Ea(Re,X,te),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Ju(I,X,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new Fn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?ji:Nn,minFilter:Gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let ye=p.state.transmissionRenderTarget[ne.id],Re=ne.viewport||A;ye.setSize(Re.z,Re.w);let De=v.getRenderTarget();v.setRenderTarget(ye),v.getClearColor(L),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),$&&Le.render(te);let Ue=v.toneMapping;v.toneMapping=Fi;let Ge=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),H===!0&&fe.setGlobalState(v.clippingPlanes,ne),Ea(I,te,ne),N.updateMultisampleRenderTarget(ye),N.updateRenderTargetMipmap(ye),re.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ke=0,nt=X.length;ke<nt;ke++){let yt=X[ke],_t=yt.object,tn=yt.geometry,at=yt.material,Oe=yt.group;if(at.side===vt&&_t.layers.test(ne.layers)){let Qn=at.side;at.side=sn,at.needsUpdate=!0,Qu(_t,te,ne,tn,at,Oe),at.side=Qn,at.needsUpdate=!0,Xe=!0}}Xe===!0&&(N.updateMultisampleRenderTarget(ye),N.updateRenderTargetMipmap(ye))}v.setRenderTarget(De),v.setClearColor(L,B),Ge!==void 0&&(ne.viewport=Ge),v.toneMapping=Ue}function Ea(I,X,te){let ne=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,ye=I.length;Y<ye;Y++){let Re=I[Y],De=Re.object,Ue=Re.geometry,Ge=ne===null?Re.material:ne,Xe=Re.group;De.layers.test(te.layers)&&Qu(De,X,te,Ue,Ge,Xe)}}function Qu(I,X,te,ne,Y,ye){I.onBeforeRender(v,X,te,ne,Y,ye),I.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(v,X,te,ne,I,ye),Y.transparent===!0&&Y.side===vt&&Y.forceSinglePass===!1?(Y.side=sn,Y.needsUpdate=!0,v.renderBufferDirect(te,X,ne,Y,I,ye),Y.side=Wn,Y.needsUpdate=!0,v.renderBufferDirect(te,X,ne,Y,I,ye),Y.side=vt):v.renderBufferDirect(te,X,ne,Y,I,ye),I.onAfterRender(v,X,te,ne,Y,ye)}function Ra(I,X,te){X.isScene!==!0&&(X=we);let ne=Ae.get(I),Y=p.state.lights,ye=p.state.shadowsArray,Re=Y.state.version,De=ge.getParameters(I,Y.state,ye,X,te),Ue=ge.getProgramCacheKey(De),Ge=ne.programs;ne.environment=I.isMeshStandardMaterial?X.environment:null,ne.fog=X.fog,ne.envMap=(I.isMeshStandardMaterial?V:M).get(I.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,Ge===void 0&&(I.addEventListener("dispose",qe),Ge=new Map,ne.programs=Ge);let Xe=Ge.get(Ue);if(Xe!==void 0){if(ne.currentProgram===Xe&&ne.lightsStateVersion===Re)return ed(I,De),Xe}else De.uniforms=ge.getUniforms(I),I.onBeforeCompile(De,v),Xe=ge.acquireProgram(De,Ue),Ge.set(Ue,Xe),ne.uniforms=De.uniforms;let ke=ne.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ke.clippingPlanes=fe.uniform),ed(I,De),ne.needsLights=bm(I),ne.lightsStateVersion=Re,ne.needsLights&&(ke.ambientLightColor.value=Y.state.ambient,ke.lightProbe.value=Y.state.probe,ke.directionalLights.value=Y.state.directional,ke.directionalLightShadows.value=Y.state.directionalShadow,ke.spotLights.value=Y.state.spot,ke.spotLightShadows.value=Y.state.spotShadow,ke.rectAreaLights.value=Y.state.rectArea,ke.ltc_1.value=Y.state.rectAreaLTC1,ke.ltc_2.value=Y.state.rectAreaLTC2,ke.pointLights.value=Y.state.point,ke.pointLightShadows.value=Y.state.pointShadow,ke.hemisphereLights.value=Y.state.hemi,ke.directionalShadowMap.value=Y.state.directionalShadowMap,ke.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ke.spotShadowMap.value=Y.state.spotShadowMap,ke.spotLightMatrix.value=Y.state.spotLightMatrix,ke.spotLightMap.value=Y.state.spotLightMap,ke.pointShadowMap.value=Y.state.pointShadowMap,ke.pointShadowMatrix.value=Y.state.pointShadowMatrix),ne.currentProgram=Xe,ne.uniformsList=null,Xe}function $u(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=Gs.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function ed(I,X){let te=Ae.get(I);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function gm(I,X,te,ne,Y){X.isScene!==!0&&(X=we),N.resetTextureUnits();let ye=X.fog,Re=ne.isMeshStandardMaterial?X.environment:null,De=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Kt,Ue=(ne.isMeshStandardMaterial?V:M).get(ne.envMap||Re),Ge=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Xe=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),ke=!!te.morphAttributes.position,nt=!!te.morphAttributes.normal,yt=!!te.morphAttributes.color,_t=Fi;ne.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(_t=v.toneMapping);let tn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,at=tn!==void 0?tn.length:0,Oe=Ae.get(ne),Qn=p.state.lights;if(H===!0&&(j===!0||I!==_)){let bn=I===_&&ne.id===T;fe.setState(ne,I,bn)}let ot=!1;ne.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Qn.state.version||Oe.outputColorSpace!==De||Y.isBatchedMesh&&Oe.batching===!1||!Y.isBatchedMesh&&Oe.batching===!0||Y.isBatchedMesh&&Oe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Oe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Oe.instancing===!1||!Y.isInstancedMesh&&Oe.instancing===!0||Y.isSkinnedMesh&&Oe.skinning===!1||!Y.isSkinnedMesh&&Oe.skinning===!0||Y.isInstancedMesh&&Oe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Oe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Oe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Oe.instancingMorph===!1&&Y.morphTexture!==null||Oe.envMap!==Ue||ne.fog===!0&&Oe.fog!==ye||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==fe.numPlanes||Oe.numIntersection!==fe.numIntersection)||Oe.vertexAlphas!==Ge||Oe.vertexTangents!==Xe||Oe.morphTargets!==ke||Oe.morphNormals!==nt||Oe.morphColors!==yt||Oe.toneMapping!==_t||Oe.morphTargetsCount!==at)&&(ot=!0):(ot=!0,Oe.__version=ne.version);let Rn=Oe.currentProgram;ot===!0&&(Rn=Ra(ne,X,Y));let ys=!1,ln=!1,Er=!1,Mt=Rn.getUniforms(),Vn=Oe.uniforms;if(de.useProgram(Rn.program)&&(ys=!0,ln=!0,Er=!0),ne.id!==T&&(T=ne.id,ln=!0),ys||_!==I){de.buffers.depth.getReversed()?(Z.copy(I.projectionMatrix),Cg(Z),Pg(Z),Mt.setValue(k,"projectionMatrix",Z)):Mt.setValue(k,"projectionMatrix",I.projectionMatrix),Mt.setValue(k,"viewMatrix",I.matrixWorldInverse);let Ai=Mt.map.cameraPosition;Ai!==void 0&&Ai.setValue(k,ce.setFromMatrixPosition(I.matrixWorld)),ve.logarithmicDepthBuffer&&Mt.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Mt.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,ln=!0,Er=!0)}if(Y.isSkinnedMesh){Mt.setOptional(k,Y,"bindMatrix"),Mt.setOptional(k,Y,"bindMatrixInverse");let bn=Y.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Mt.setValue(k,"boneTexture",bn.boneTexture,N))}Y.isBatchedMesh&&(Mt.setOptional(k,Y,"batchingTexture"),Mt.setValue(k,"batchingTexture",Y._matricesTexture,N),Mt.setOptional(k,Y,"batchingIdTexture"),Mt.setValue(k,"batchingIdTexture",Y._indirectTexture,N),Mt.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Mt.setValue(k,"batchingColorTexture",Y._colorsTexture,N));let Rr=te.morphAttributes;if((Rr.position!==void 0||Rr.normal!==void 0||Rr.color!==void 0)&&Ne.update(Y,te,Rn),(ln||Oe.receiveShadow!==Y.receiveShadow)&&(Oe.receiveShadow=Y.receiveShadow,Mt.setValue(k,"receiveShadow",Y.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Vn.envMap.value=Ue,Vn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&X.environment!==null&&(Vn.envMapIntensity.value=X.environmentIntensity),ln&&(Mt.setValue(k,"toneMappingExposure",v.toneMappingExposure),Oe.needsLights&&xm(Vn,Er),ye&&ne.fog===!0&&ue.refreshFogUniforms(Vn,ye),ue.refreshMaterialUniforms(Vn,ne,G,z,p.state.transmissionRenderTarget[I.id]),Gs.upload(k,$u(Oe),Vn,N)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Gs.upload(k,$u(Oe),Vn,N),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Mt.setValue(k,"center",Y.center),Mt.setValue(k,"modelViewMatrix",Y.modelViewMatrix),Mt.setValue(k,"normalMatrix",Y.normalMatrix),Mt.setValue(k,"modelMatrix",Y.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let bn=ne.uniformsGroups;for(let Ai=0,Ei=bn.length;Ai<Ei;Ai++){let td=bn[Ai];W.update(td,Rn),W.bind(td,Rn)}}return Rn}function xm(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function bm(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,X,te){Ae.get(I.texture).__webglTexture=X,Ae.get(I.depthTexture).__webglTexture=te;let ne=Ae.get(I);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,X){let te=Ae.get(I);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(I,X=0,te=0){E=I,w=X,R=te;let ne=!0,Y=null,ye=!1,Re=!1;if(I){let Ue=Ae.get(I);if(Ue.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(k.FRAMEBUFFER,null),ne=!1;else if(Ue.__webglFramebuffer===void 0)N.setupRenderTarget(I);else if(Ue.__hasExternalTextures)N.rebindTextures(I,Ae.get(I.texture).__webglTexture,Ae.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ke=I.depthTexture;if(Ue.__boundDepthTexture!==ke){if(ke!==null&&Ae.has(ke)&&(I.width!==ke.image.width||I.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(I)}}let Ge=I.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Re=!0);let Xe=Ae.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Xe[X])?Y=Xe[X][te]:Y=Xe[X],ye=!0):I.samples>0&&N.useMultisampledRTT(I)===!1?Y=Ae.get(I).__webglMultisampledFramebuffer:Array.isArray(Xe)?Y=Xe[te]:Y=Xe,A.copy(I.viewport),C.copy(I.scissor),P=I.scissorTest}else A.copy(K).multiplyScalar(G).floor(),C.copy(oe).multiplyScalar(G).floor(),P=_e;if(de.bindFramebuffer(k.FRAMEBUFFER,Y)&&ne&&de.drawBuffers(I,Y),de.viewport(A),de.scissor(C),de.setScissorTest(P),ye){let Ue=Ae.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ue.__webglTexture,te)}else if(Re){let Ue=Ae.get(I.texture),Ge=X||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.__webglTexture,te||0,Ge)}T=-1},this.readRenderTargetPixels=function(I,X,te,ne,Y,ye,Re){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ae.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){de.bindFramebuffer(k.FRAMEBUFFER,De);try{let Ue=I.texture,Ge=Ue.format,Xe=Ue.type;if(!ve.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-ne&&te>=0&&te<=I.height-Y&&k.readPixels(X,te,ne,Y,Ve.convert(Ge),Ve.convert(Xe),ye)}finally{let Ue=E!==null?Ae.get(E).__webglFramebuffer:null;de.bindFramebuffer(k.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(I,X,te,ne,Y,ye,Re){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ae.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){let Ue=I.texture,Ge=Ue.format,Xe=Ue.type;if(!ve.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=I.width-ne&&te>=0&&te<=I.height-Y){de.bindFramebuffer(k.FRAMEBUFFER,De);let ke=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(X,te,ne,Y,Ve.convert(Ge),Ve.convert(Xe),0);let nt=E!==null?Ae.get(E).__webglFramebuffer:null;de.bindFramebuffer(k.FRAMEBUFFER,nt);let yt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Rg(k,yt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.deleteBuffer(ke),k.deleteSync(yt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,X=null,te=0){I.isTexture!==!0&&(Or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,I=arguments[1]);let ne=Math.pow(2,-te),Y=Math.floor(I.image.width*ne),ye=Math.floor(I.image.height*ne),Re=X!==null?X.x:0,De=X!==null?X.y:0;N.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,te,0,0,Re,De,Y,ye),de.unbindTexture()},this.copyTextureToTexture=function(I,X,te=null,ne=null,Y=0){I.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,I=arguments[1],X=arguments[2],Y=arguments[3]||0,te=null);let ye,Re,De,Ue,Ge,Xe,ke,nt,yt,_t=I.isCompressedTexture?I.mipmaps[Y]:I.image;te!==null?(ye=te.max.x-te.min.x,Re=te.max.y-te.min.y,De=te.isBox3?te.max.z-te.min.z:1,Ue=te.min.x,Ge=te.min.y,Xe=te.isBox3?te.min.z:0):(ye=_t.width,Re=_t.height,De=_t.depth||1,Ue=0,Ge=0,Xe=0),ne!==null?(ke=ne.x,nt=ne.y,yt=ne.z):(ke=0,nt=0,yt=0);let tn=Ve.convert(X.format),at=Ve.convert(X.type),Oe;X.isData3DTexture?(N.setTexture3D(X,0),Oe=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(N.setTexture2DArray(X,0),Oe=k.TEXTURE_2D_ARRAY):(N.setTexture2D(X,0),Oe=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);let Qn=k.getParameter(k.UNPACK_ROW_LENGTH),ot=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Rn=k.getParameter(k.UNPACK_SKIP_PIXELS),ys=k.getParameter(k.UNPACK_SKIP_ROWS),ln=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,_t.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_t.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ue),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ge),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Xe);let Er=I.isDataArrayTexture||I.isData3DTexture,Mt=X.isDataArrayTexture||X.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let Vn=Ae.get(I),Rr=Ae.get(X),bn=Ae.get(Vn.__renderTarget),Ai=Ae.get(Rr.__renderTarget);de.bindFramebuffer(k.READ_FRAMEBUFFER,bn.__webglFramebuffer),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let Ei=0;Ei<De;Ei++)Er&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ae.get(I).__webglTexture,Y,Xe+Ei),I.isDepthTexture?(Mt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ae.get(X).__webglTexture,Y,yt+Ei),k.blitFramebuffer(Ue,Ge,ye,Re,ke,nt,ye,Re,k.DEPTH_BUFFER_BIT,k.NEAREST)):Mt?k.copyTexSubImage3D(Oe,Y,ke,nt,yt+Ei,Ue,Ge,ye,Re):k.copyTexSubImage2D(Oe,Y,ke,nt,yt+Ei,Ue,Ge,ye,Re);de.bindFramebuffer(k.READ_FRAMEBUFFER,null),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Mt?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Oe,Y,ke,nt,yt,ye,Re,De,tn,at,_t.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(Oe,Y,ke,nt,yt,ye,Re,De,tn,_t.data):k.texSubImage3D(Oe,Y,ke,nt,yt,ye,Re,De,tn,at,_t):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Y,ke,nt,ye,Re,tn,at,_t.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Y,ke,nt,_t.width,_t.height,tn,_t.data):k.texSubImage2D(k.TEXTURE_2D,Y,ke,nt,ye,Re,tn,at,_t);k.pixelStorei(k.UNPACK_ROW_LENGTH,Qn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ot),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Rn),k.pixelStorei(k.UNPACK_SKIP_ROWS,ys),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ln),Y===0&&X.generateMipmaps&&k.generateMipmap(Oe),de.unbindTexture()},this.copyTextureToTexture3D=function(I,X,te=null,ne=null,Y=0){return I.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,I=arguments[2],X=arguments[3],Y=arguments[4]||0),Or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,X,te,ne,Y)},this.initRenderTarget=function(I){Ae.get(I).__webglFramebuffer===void 0&&N.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?N.setTextureCube(I,0):I.isData3DTexture?N.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?N.setTexture2DArray(I,0):N.setTexture2D(I,0),de.unbindTexture()},this.resetState=function(){w=0,R=0,E=null,de.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}},wo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Bi=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jl,this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jt=new O,Qr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var rf=new O,af=new Je,of=new Je,Sv=new O,cf=new We,Ja=new O,nl=new dn,lf=new We,il=new Qs,So=class extends Ie{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hd,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingBox.expandByPoint(Ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingSphere.expandByPoint(Ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nl.copy(this.boundingSphere),nl.applyMatrix4(s),e.ray.intersectsSphere(nl)!==!1&&(lf.copy(s).invert(),il.copy(e.ray).applyMatrix4(lf),!(this.boundingBox!==null&&il.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,il)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Je,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;af.fromBufferAttribute(s.attributes.skinIndex,e),of.fromBufferAttribute(s.attributes.skinWeight,e),rf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=of.getComponent(r);if(a!==0){let o=af.getComponent(r);cf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Sv.copy(rf).applyMatrix4(cf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},$r=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ir=class extends Ft{constructor(e=null,t=1,n=1,s,r,a,o,c,l=jt,h=jt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hf=new We,Tv=new We,To=class i{constructor(e=[],t=[]){this.uuid=_n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Tv;hf.multiplyMatrices(o,t[r]),hf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ir(t,e,e,yn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new $r),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},di=class extends ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ks=new We,uf=new We,Qa=[],df=new Mn,Av=new We,Ur=new Ie,kr=new dn,zi=class extends Ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Av)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),df.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(df)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),kr.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),uf.multiplyMatrices(n,ks),Ur.matrixWorld=uf,Ur.raycast(e,Qa);for(let a=0,o=Qa.length;a<o;a++){let c=Qa[a];c.instanceId=r,c.object=this,t.push(c)}Qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(s*this.count),s,this.count,Dh,Un));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ls=class extends fn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ao=new O,Eo=new O,ff=new We,Nr=new Qs,$a=new dn,sl=new O,pf=new O,sr=class extends dt{constructor(e=new Qe,t=new ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ao.fromBufferAttribute(t,s-1),Eo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ao.distanceTo(Eo);e.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,e.ray.intersectsSphere($a)===!1)return;ff.copy(s).invert(),Nr.copy(e.ray).applyMatrix4(ff);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=m,f=g-1;x<f;x+=l){let p=h.getX(x),y=h.getX(x+1),b=eo(this,e,Nr,c,p,y);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(g-1),f=h.getX(m),p=eo(this,e,Nr,c,x,f);p&&t.push(p)}}else{let m=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=m,f=g-1;x<f;x+=l){let p=eo(this,e,Nr,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=eo(this,e,Nr,c,g-1,m);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function eo(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Ao.fromBufferAttribute(a,s),Eo.fromBufferAttribute(a,r),t.distanceSqToSegment(Ao,Eo,sl,pf)>n)return;sl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sl);if(!(c<e.near||c>e.far))return{distance:c,point:pf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var mf=new O,gf=new O,Vi=class extends sr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)mf.fromBufferAttribute(t,s),gf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mf.distanceTo(gf);e.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ro=class extends sr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ea=class extends fn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xf=new We,lh=new Qs,to=new dn,no=new O,Hi=class extends dt{constructor(e=new Qe,t=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(s),to.radius+=r,e.ray.intersectsSphere(to)===!1)return;xf.copy(s).invert(),lh.copy(e.ray).applyMatrix4(xf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=d,x=m;g<x;g++){let f=l.getX(g);no.fromBufferAttribute(u,f),bf(no,f,c,s,e,t,this)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=d,x=m;g<x;g++)no.fromBufferAttribute(u,g),bf(no,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bf(i,e,t,n,s,r,a){let o=lh.distanceSqToPoint(i);if(o<t){let c=new O;lh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Co=class extends Ft{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(a-h)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new xe:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new O,s=[],r=[],a=[],o=new O,c=new We;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Nt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Nt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ta=class extends wn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*h-m*u+this.aX,l=d*u+m*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hh=class extends ta{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,m*=h,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var io=new O,rl=new Vh,al=new Vh,ol=new Vh,uh=class extends wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(io.subVectors(s[0],s[1]).add(s[0]),l=io);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(io.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=io),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(d),m),f=Math.pow(d.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),rl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,f),al.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,f),ol.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,f)}else this.curveType==="catmullrom"&&(rl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),al.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ol.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(rl.calc(c),al.calc(c),ol.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Ev(i,e){let t=1-i;return t*t*e}function Rv(i,e){return 2*(1-i)*i*e}function Cv(i,e){return i*i*e}function Wr(i,e,t,n){return Ev(i,e)+Rv(i,t)+Cv(i,n)}function Pv(i,e){let t=1-i;return t*t*t*e}function Iv(i,e){let t=1-i;return 3*t*t*i*e}function Lv(i,e){return 3*(1-i)*i*i*e}function Dv(i,e){return i*i*i*e}function qr(i,e,t,n,s){return Pv(i,e)+Iv(i,t)+Lv(i,n)+Dv(i,s)}var Po=class extends wn{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(e,s.x,r.x,a.x,o.x),qr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rr=class extends wn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(e,s.x,r.x,a.x,o.x),qr(e,s.y,r.y,a.y,o.y),qr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends wn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dh=class extends wn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends wn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,s.x,r.x,a.x),Wr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends wn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,s.x,r.x,a.x),Wr(e,s.y,r.y,a.y),Wr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(vf(o,c.x,l.x,h.x,u.x),vf(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},ko=Object.freeze({__proto__:null,ArcCurve:hh,CatmullRomCurve3:uh,CubicBezierCurve:Po,CubicBezierCurve3:rr,EllipseCurve:ta,LineCurve:Io,LineCurve3:dh,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:Do,SplineCurve:Uo}),fh=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ko[s.type]().fromJSON(s))}return this}},No=class extends fh{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Io(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Lo(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Po(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Uo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ta(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var mn=class i extends Qe{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],g=0,x=[],f=n/2,p=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(m,2));function y(){let v=new O,S=new O,w=0,R=(t-e)/n;for(let E=0;E<=r;E++){let T=[],_=E/r,A=_*(t-e)+e;for(let C=0;C<=s;C++){let P=C/s,L=P*c+o,B=Math.sin(L),U=Math.cos(L);S.x=A*B,S.y=-_*n+f,S.z=A*U,u.push(S.x,S.y,S.z),v.set(B,R,U).normalize(),d.push(v.x,v.y,v.z),m.push(P,1-_),T.push(g++)}x.push(T)}for(let E=0;E<s;E++)for(let T=0;T<r;T++){let _=x[T][E],A=x[T+1][E],C=x[T+1][E+1],P=x[T][E+1];(e>0||T!==0)&&(h.push(_,A,P),w+=3),(t>0||T!==r-1)&&(h.push(A,C,P),w+=3)}l.addGroup(p,w,0),p+=w}function b(v){let S=g,w=new xe,R=new O,E=0,T=v===!0?e:t,_=v===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,f*_,0),d.push(0,_,0),m.push(.5,.5),g++;let A=g;for(let C=0;C<=s;C++){let L=C/s*c+o,B=Math.cos(L),U=Math.sin(L);R.x=T*U,R.y=f*_,R.z=T*B,u.push(R.x,R.y,R.z),d.push(0,_,0),w.x=B*.5+.5,w.y=U*.5*_+.5,m.push(w.x,w.y),g++}for(let C=0;C<s;C++){let P=S+C,L=A+C;v===!0?h.push(L,L+1,P):h.push(L+1,L,P),E+=3}l.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},On=class i extends mn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ph=class i extends Qe{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new O,v=new O,S=new O;for(let w=0;w<t.length;w+=3)m(t[w+0],b),m(t[w+1],v),m(t[w+2],S),c(b,v,S,y)}function c(y,b,v,S){let w=S+1,R=[];for(let E=0;E<=w;E++){R[E]=[];let T=y.clone().lerp(v,E/w),_=b.clone().lerp(v,E/w),A=w-E;for(let C=0;C<=A;C++)C===0&&E===w?R[E][C]=T:R[E][C]=T.clone().lerp(_,C/A)}for(let E=0;E<w;E++)for(let T=0;T<2*(w-E)-1;T++){let _=Math.floor(T/2);T%2===0?(d(R[E][_+1]),d(R[E+1][_]),d(R[E][_])):(d(R[E][_+1]),d(R[E+1][_+1]),d(R[E+1][_]))}}function l(y){let b=new O;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let y=new O;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let v=f(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;a.push(v,1-S)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],v=a[y+2],S=a[y+4],w=Math.max(b,v,S),R=Math.min(b,v,S);w>.9&&R<.1&&(b<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,b){let v=y*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function g(){let y=new O,b=new O,v=new O,S=new O,w=new xe,R=new xe,E=new xe;for(let T=0,_=0;T<r.length;T+=9,_+=6){y.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),w.set(a[_+0],a[_+1]),R.set(a[_+2],a[_+3]),E.set(a[_+4],a[_+5]),S.copy(y).add(b).add(v).divideScalar(3);let A=f(S);x(w,_+0,y,A),x(R,_+2,b,A),x(E,_+4,v,A)}}function x(y,b,v,S){S<0&&y.x===1&&(a[b]=y.x-1),v.x===0&&v.z===0&&(a[b]=S/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var fi=class extends No{constructor(e){super(e),this.uuid=_n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new No().fromJSON(s))}return this}},Uv={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Kf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,m;if(n&&(r=Bv(i,e,r,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);m=Math.max(l-o,h-c),m=m!==0?32767/m:0}return na(r,a,t,o,c,m,0),a}};function Kf(i,e,t,n,s){let r,a;if(s===Zv(i,e,t,n)>0)for(r=e;r<t;r+=n)a=yf(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=yf(r,i[r],i[r+1],a);return a&&Ko(a,a.next)&&(sa(a),a=a.next),a}function hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ko(t,t.next)||St(t.prev,t,t.next)===0)){if(sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function na(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Wv(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Nv(i,n,s,r):kv(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),sa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Fv(hs(i),e,t),na(i,e,t,n,s,r,2)):a===2&&Ov(i,e,t,n,s,r):na(hs(i),e,t,n,s,r,1);break}}}function kv(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,m=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&zs(s,o,r,c,a,l,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Nv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,m=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=o>c?o>l?o:l:c>l?c:l,f=h>u?h>d?h:d:u>d?u:d,p=mh(m,g,e,t,n),y=mh(x,f,e,t,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=p&&v&&v.z<=y;){if(b.x>=m&&b.x<=x&&b.y>=g&&b.y<=f&&b!==s&&b!==a&&zs(o,h,c,u,l,d,b.x,b.y)&&St(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=m&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&zs(o,h,c,u,l,d,v.x,v.y)&&St(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=m&&b.x<=x&&b.y>=g&&b.y<=f&&b!==s&&b!==a&&zs(o,h,c,u,l,d,b.x,b.y)&&St(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=m&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&zs(o,h,c,u,l,d,v.x,v.y)&&St(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Fv(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Ko(s,r)&&Zf(s,n,n.next,r)&&ia(s,r)&&ia(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),sa(n),sa(n.next),n=i=r),n=n.next}while(n!==i);return hs(n)}function Ov(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jv(a,o)){let c=Jf(a,o);a=hs(a,a.next),c=hs(c,c.next),na(a,e,t,n,s,r,0),na(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Bv(i,e,t,n){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Kf(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Xv(l));for(s.sort(zv),r=0;r<s.length;r++)t=Vv(s[r],t);return t}function zv(i,e){return i.x-e.x}function Vv(i,e){let t=Hv(i,e);if(!t)return e;let n=Jf(t,i);return hs(n,n.next),hs(t,t.next)}function Hv(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&zs(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),ia(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Gv(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function Gv(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function Wv(i,e,t,n){let s=i;do s.z===0&&(s.z=mh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qv(s)}function qv(i){let e,t,n,s,r,a,o,c,l=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(a>1);return i}function mh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Xv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zs(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function jv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Yv(i,e)&&(ia(i,e)&&ia(e,i)&&Kv(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||Ko(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ko(i,e){return i.x===e.x&&i.y===e.y}function Zf(i,e,t,n){let s=ro(St(i,e,t)),r=ro(St(i,e,n)),a=ro(St(t,n,i)),o=ro(St(t,n,e));return!!(s!==r&&a!==o||s===0&&so(i,t,e)||r===0&&so(i,n,e)||a===0&&so(t,i,n)||o===0&&so(t,e,n))}function so(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ro(i){return i>0?1:i<0?-1:0}function Yv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Zf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ia(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function Kv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Jf(i,e){let t=new gh(i.i,i.x,i.y),n=new gh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function yf(i,e,t,n){let s=new gh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Oi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_f(e),Mf(n,e);let a=e.length;t.forEach(_f);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Mf(n,t[c]);let o=Uv.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function _f(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ar=class i extends Qe{constructor(e=new fi([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new ze(s,3)),this.setAttribute("uv",new ze(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Jv,b,v=!1,S,w,R,E;p&&(b=p.getSpacedPoints(h),v=!0,d=!1,S=p.computeFrenetFrames(h,!1),w=new O,R=new O,E=new O),d||(f=0,m=0,g=0,x=0);let T=o.extractPoints(l),_=T.shape,A=T.holes;if(!Oi.isClockWise(_)){_=_.reverse();for(let $=0,ie=A.length;$<ie;$++){let k=A[$];Oi.isClockWise(k)&&(A[$]=k.reverse())}}let P=Oi.triangulateShape(_,A),L=_;for(let $=0,ie=A.length;$<ie;$++){let k=A[$];_=_.concat(k)}function B($,ie,k){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ie,k)}let U=_.length,z=P.length;function G($,ie,k){let pe,re,ve,de=$.x-ie.x,Pe=$.y-ie.y,Ae=k.x-$.x,N=k.y-$.y,M=de*de+Pe*Pe,V=de*N-Pe*Ae;if(Math.abs(V)>Number.EPSILON){let Q=Math.sqrt(M),ee=Math.sqrt(Ae*Ae+N*N),J=ie.x-Pe/Q,ge=ie.y+de/Q,ue=k.x-N/ee,be=k.y+Ae/ee,Be=((ue-J)*N-(be-ge)*Ae)/(de*N-Pe*Ae);pe=J+de*Be-$.x,re=ge+Pe*Be-$.y;let fe=pe*pe+re*re;if(fe<=2)return new xe(pe,re);ve=Math.sqrt(fe/2)}else{let Q=!1;de>Number.EPSILON?Ae>Number.EPSILON&&(Q=!0):de<-Number.EPSILON?Ae<-Number.EPSILON&&(Q=!0):Math.sign(Pe)===Math.sign(N)&&(Q=!0),Q?(pe=-Pe,re=de,ve=Math.sqrt(M)):(pe=de,re=Pe,ve=Math.sqrt(M/2))}return new xe(pe/ve,re/ve)}let F=[];for(let $=0,ie=L.length,k=ie-1,pe=$+1;$<ie;$++,k++,pe++)k===ie&&(k=0),pe===ie&&(pe=0),F[$]=G(L[$],L[k],L[pe]);let q=[],K,oe=F.concat();for(let $=0,ie=A.length;$<ie;$++){let k=A[$];K=[];for(let pe=0,re=k.length,ve=re-1,de=pe+1;pe<re;pe++,ve++,de++)ve===re&&(ve=0),de===re&&(de=0),K[pe]=G(k[pe],k[ve],k[de]);q.push(K),oe=oe.concat(K)}for(let $=0;$<f;$++){let ie=$/f,k=m*Math.cos(ie*Math.PI/2),pe=g*Math.sin(ie*Math.PI/2)+x;for(let re=0,ve=L.length;re<ve;re++){let de=B(L[re],F[re],pe);Z(de.x,de.y,-k)}for(let re=0,ve=A.length;re<ve;re++){let de=A[re];K=q[re];for(let Pe=0,Ae=de.length;Pe<Ae;Pe++){let N=B(de[Pe],K[Pe],pe);Z(N.x,N.y,-k)}}}let _e=g+x;for(let $=0;$<U;$++){let ie=d?B(_[$],oe[$],_e):_[$];v?(R.copy(S.normals[0]).multiplyScalar(ie.x),w.copy(S.binormals[0]).multiplyScalar(ie.y),E.copy(b[0]).add(R).add(w),Z(E.x,E.y,E.z)):Z(ie.x,ie.y,0)}for(let $=1;$<=h;$++)for(let ie=0;ie<U;ie++){let k=d?B(_[ie],oe[ie],_e):_[ie];v?(R.copy(S.normals[$]).multiplyScalar(k.x),w.copy(S.binormals[$]).multiplyScalar(k.y),E.copy(b[$]).add(R).add(w),Z(E.x,E.y,E.z)):Z(k.x,k.y,u/h*$)}for(let $=f-1;$>=0;$--){let ie=$/f,k=m*Math.cos(ie*Math.PI/2),pe=g*Math.sin(ie*Math.PI/2)+x;for(let re=0,ve=L.length;re<ve;re++){let de=B(L[re],F[re],pe);Z(de.x,de.y,u+k)}for(let re=0,ve=A.length;re<ve;re++){let de=A[re];K=q[re];for(let Pe=0,Ae=de.length;Pe<Ae;Pe++){let N=B(de[Pe],K[Pe],pe);v?Z(N.x,N.y+b[h-1].y,b[h-1].x+k):Z(N.x,N.y,u+k)}}}D(),H();function D(){let $=s.length/3;if(d){let ie=0,k=U*ie;for(let pe=0;pe<z;pe++){let re=P[pe];ae(re[2]+k,re[1]+k,re[0]+k)}ie=h+f*2,k=U*ie;for(let pe=0;pe<z;pe++){let re=P[pe];ae(re[0]+k,re[1]+k,re[2]+k)}}else{for(let ie=0;ie<z;ie++){let k=P[ie];ae(k[2],k[1],k[0])}for(let ie=0;ie<z;ie++){let k=P[ie];ae(k[0]+U*h,k[1]+U*h,k[2]+U*h)}}n.addGroup($,s.length/3-$,0)}function H(){let $=s.length/3,ie=0;j(L,ie),ie+=L.length;for(let k=0,pe=A.length;k<pe;k++){let re=A[k];j(re,ie),ie+=re.length}n.addGroup($,s.length/3-$,1)}function j($,ie){let k=$.length;for(;--k>=0;){let pe=k,re=k-1;re<0&&(re=$.length-1);for(let ve=0,de=h+f*2;ve<de;ve++){let Pe=U*ve,Ae=U*(ve+1),N=ie+pe+Pe,M=ie+re+Pe,V=ie+re+Ae,Q=ie+pe+Ae;ce(N,M,V,Q)}}}function Z($,ie,k){c.push($),c.push(ie),c.push(k)}function ae($,ie,k){he($),he(ie),he(k);let pe=s.length/3,re=y.generateTopUV(n,s,pe-3,pe-2,pe-1);we(re[0]),we(re[1]),we(re[2])}function ce($,ie,k,pe){he($),he(ie),he(pe),he(ie),he(k),he(pe);let re=s.length/3,ve=y.generateSideWallUV(n,s,re-6,re-3,re-2,re-1);we(ve[0]),we(ve[1]),we(ve[3]),we(ve[1]),we(ve[2]),we(ve[3])}function he($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function we($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Qv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ko[s.type]().fromJSON(s)),new i(n,e.options)}},Jv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new xe(r,a),new xe(o,c),new xe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],m=e[s*3+1],g=e[s*3+2],x=e[r*3],f=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new xe(a,1-c),new xe(l,1-u),new xe(d,1-g),new xe(x,1-p)]:[new xe(o,1-c),new xe(h,1-u),new xe(m,1-g),new xe(f,1-p)]}};function Qv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var pi=class i extends ph{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Fo=class i extends Qe{constructor(e=new fi([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(r,3)),this.setAttribute("uv",new ze(a,2));function l(h){let u=s.length/3,d=h.extractPoints(t),m=d.shape,g=d.holes;Oi.isClockWise(m)===!1&&(m=m.reverse());for(let f=0,p=g.length;f<p;f++){let y=g[f];Oi.isClockWise(y)===!0&&(g[f]=y.reverse())}let x=Oi.triangulateShape(m,g);for(let f=0,p=g.length;f<p;f++){let y=g[f];m=m.concat(y)}for(let f=0,p=m.length;f<p;f++){let y=m[f];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let f=0,p=x.length;f<p;f++){let y=x[f],b=y[0]+u,v=y[1]+u,S=y[2]+u;n.push(b,v,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return $v(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function $v(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var or=class i extends Qe{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new O,d=new O,m=[],g=[],x=[],f=[];for(let p=0;p<=n;p++){let y=[],b=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(w+v,1-b),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let b=h[p][y+1],v=h[p][y],S=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&m.push(b,v,w),(p!==n-1||c<Math.PI)&&m.push(v,S,w)}this.setIndex(m),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bn=class i extends Qe{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new O,u=new O,d=new O;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){let x=g/s*r,f=m/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(x),u.y=(e+t*Math.cos(f))*Math.sin(x),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let x=(s+1)*m+g-1,f=(s+1)*(m-1)+g-1,p=(s+1)*(m-1)+g,y=(s+1)*m+g;a.push(x,f,y),a.push(f,p,y)}this.setIndex(a),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ra=class i extends Qe{constructor(e=new Do(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,c=new O,l=new xe,h=new O,u=[],d=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(m,2));function x(){for(let b=0;b<t;b++)f(b);f(r===!1?t:0),y(),p()}function f(b){h=e.getPointAt(b/t,h);let v=a.normals[b],S=a.binormals[b];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,E=Math.sin(R),T=-Math.cos(R);c.x=T*v.x+E*S.x,c.y=T*v.y+E*S.y,c.z=T*v.z+E*S.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=t;b++)for(let v=1;v<=s;v++){let S=(s+1)*(b-1)+(v-1),w=(s+1)*b+(v-1),R=(s+1)*b+v,E=(s+1)*(b-1)+v;g.push(S,w,E),g.push(w,R,E)}}function y(){for(let b=0;b<=t;b++)for(let v=0;v<=s;v++)l.x=b/t,l.y=v/s,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var wt=class extends fn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bf,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gn=class extends wt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ao(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ey(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ty(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function wf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Qf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xh=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fs,endingEnd:Fs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Os:r=e,o=2*t-n;break;case fo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Os:a=e,c=2*n-t;break;case fo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),x=g*g,f=x*g,p=-d*f+2*d*x-d*g,y=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-m)*f+(1.5+m)*x+.5*g,v=m*f-m*x;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+y*a[l+S]+b*a[c+S]+v*a[u+S];return r}},Oo=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},bh=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ao(t,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ao(e.times,Array),values:ao(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case Zs:t=this.InterpolantFactoryMethodLinear;break;case Cc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Zs;case this.InterpolantFactoryMethodSmooth:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ey(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[m+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Zs;var Wi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Ks;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Sn{};Bo.prototype.ValueTypeName="color";var mi=class extends Sn{};mi.prototype.ValueTypeName="number";var vh=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)gt.slerpFlat(r,0,a,l-o,a,l,c);return r}},gi=class extends Sn{InterpolantFactoryMethodLinear(e){return new vh(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Sn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Ks;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends Sn{};xi.prototype.ValueTypeName="vector";var cr=class{constructor(e="",t=-1,n=[],s=Fh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=_n(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(iy(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Sn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=ty(c);c=wf(c,1,h),l=wf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new mi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,m,g,x){if(m.length!==0){let f=[],p=[];Qf(m,f,p,g),f.length!==0&&x.push(new u(d,f,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let m={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)m[d[g].morphTargets[x]]=-1;for(let x in m){let f=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let b=d[g];f.push(b.time),p.push(b.morphTarget===x?1:0)}s.push(new mi(".morphTargetInfluence["+x+"]",f,p))}c=m.length*a}else{let m=".bones["+t[u].name+"]";n(xi,m+".position",d,"pos",s),n(gi,m+".quaternion",d,"rot",s),n(xi,m+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ny(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return xi;case"color":return Bo;case"quaternion":return gi;case"bool":case"boolean":return Wi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function iy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ny(i.type);if(i.times===void 0){let t=[],n=[];Qf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Hh=new yh,bi=class{constructor(e){this.manager=e!==void 0?e:Hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var si={},_h=class extends Error{constructor(e,t){super(e),this.response=t}},aa=class extends bi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ki.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(si[e]!==void 0){si[e].push({onLoad:t,onProgress:n,onError:s});return}si[e]=[],si[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=si[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=d?parseInt(d):0,g=m!==0,x=0,f=new ReadableStream({start(p){y();function y(){u.read().then(({done:b,value:v})=>{if(b)p.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:m});for(let w=0,R=h.length;w<R;w++){let E=h[w];E.onProgress&&E.onProgress(S)}p.enqueue(v),y()}},b=>{p.error(b)})}}});return new Response(f)}else throw new _h(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(d);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{ki.add(e,l);let h=si[e];delete si[e];for(let u=0,d=h.length;u<d;u++){let m=h[u];m.onLoad&&m.onLoad(l)}}).catch(l=>{let h=si[e];if(h===void 0)throw this.manager.itemError(e),l;delete si[e];for(let u=0,d=h.length;u<d;u++){let m=h[u];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Mh=class extends bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ki.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Yr("img");function c(){h(),ki.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var rn=class extends bi{constructor(e){super(e)}load(e,t,n,s){let r=new Ft,a=new Mh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},lr=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},hr=class extends lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},cl=new We,Sf=new O,Tf=new O,oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sf),Tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tf),t.updateMatrixWorld(),cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wh=class extends oa{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},zo=class extends lr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new wh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Af=new We,Fr=new O,ll=new O,Sh=class extends oa{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fr),ll.copy(n.position),ll.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ll),n.updateMatrixWorld(),s.makeTranslation(-Fr.x,-Fr.y,-Fr.z),Af.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Af)}},ur=class extends lr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Th=class extends oa{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xn=class extends lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new Th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Vo=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ho=class extends bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ki.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ki.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ki.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ki.add(e,c),r.manager.itemStart(e)}};var Ah=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){gt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;gt.multiplyQuaternionsFlat(e,a,e,t,e,n),gt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Gh="\\[\\]\\.:\\/",sy=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",ry="[^"+Gh.replace("\\.","")+"]",ay=/((?:WC+[\/:])*)/.source.replace("WC",Wh),oy=/(WCOD+)?/.source.replace("WCOD",ry),cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),ly=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),hy=new RegExp("^"+ay+oy+cy+ly+"$"),uy=["material","materials","bones","map"],Eh=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sy,"")}static parseTrackName(e){let t=hy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Eh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Fs,endingEnd:Fs};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=$m,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case tg:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case Fh:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===eg;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Qm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Os,s.endingEnd=Os):(e?s.endingStart=this.zeroSlopeAtStart?Os:Fs:s.endingStart=fo,t?s.endingEnd=this.zeroSlopeAtEnd?Os:Fs:s.endingEnd=fo)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},dy=new Float32Array(1),Go=class extends ui{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=s[u],m=d.name,g=h[m];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,m));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new Ah(xt.create(n,m,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,m),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Oo(new Float32Array(2),new Float32Array(2),1,dy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?cr.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Fh),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new Rh(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?cr.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var pr=[[-5.6,-3.8],[5.6,-3.8],[-3.95,-10.75],[3.95,-10.75],[-10,4],[5.29,2.87],[-5.7,10.8],[5.7,10.8]],ha=[];function la(i,e,t,n,s,r,a){let o=Math.cos(n)*s*.5,c=Math.sin(n)*s*.5;ha.push({kind:i,x:e,z:t,a:n,len:s,r,h:a,ax:e-o,az:t-c,dx:o*2,dz:c*2,inv:s?1/(s*s):0})}for(let[i,e]of pr)la("fire",i,e,0,0,.52,1.72);for(let i of[-1,1])la("pillar",i*8.66,-7.8,0,0,.82,i>0?3.4:2.1),la("pillar",i*6.5,6.55,0,0,.71,i>0?1.85:3.75),la("pikes",i<0?-9.3:5.64,i<0?-1.32:-.29,i<0?-.63:.39,3,.58,1.52),la("pikes",i*2.75,8.73,-i*.2,2,.54,1.42);var $f=(i,e,t)=>Math.max(e,Math.min(t,i));function fr(i,e){let t=Math.abs(i)-8.8,n=Math.abs(e)-8.5,s=Math.sqrt(Math.max(t,0)**2+Math.max(n,0)**2)+Math.min(Math.max(t,n),0)-3.85,r=Math.sqrt((Math.abs(i)-8.15)**2+(e-1.5)**2)-4.98;return Math.min(s,r)-Math.max(0,1-Math.abs(s-r)/1.2)**2*.3+.09*Math.sin(.7*i+.19*e)*Math.cos(e*.89)}function jn(i,e,t=.38){let n=-fr(i,e);for(let s of ha){let r=$f(((i-s.ax)*s.dx+(e-s.az)*s.dz)*s.inv,0,1),a=(i-s.ax-r*s.dx)**2+(e-s.az-r*s.dz)**2;a<(n+s.r)**2&&(n=Math.sqrt(a)-s.r)}return n-t}function vi(i,e,t,n=i.radius??.38){for(let s=0;s<5;s++){let r=!1,a=fr(e,t)+n;if(a>0){let o=fr(e+.002,t)-fr(e-.002,t),c=fr(e,t+.002)-fr(e,t-.002),l=(a+2e-4)/Math.max(1e-6,Math.sqrt(o*o+c*c));e-=o*l,t-=c*l,r=!0}for(let o of ha){let c=n+o.r;if(Math.abs(e-o.x)>c+o.len*.5||Math.abs(t-o.z)>c+o.len*.5)continue;let l=$f(((e-o.ax)*o.dx+(t-o.az)*o.dz)*o.inv,0,1),h=e-o.ax-l*o.dx,u=t-o.az-l*o.dz,d=h*h+u*u;if(d>=c*c)continue;d<1e-11&&(h=-Math.sin(o.a)*.001,u=Math.cos(o.a)*.001,d=1e-6);let m=(c+1e-4)/Math.sqrt(d)-1;e+=h*m,t+=u*m,r=!0}if(!r)return i.x=e,i.z=t,!0}return jn(e,t,n)>=-1e-4?(i.x=e,i.z=t,!0):!1}function qh(i,e,t){let n=Math.max(1,Math.ceil(Math.hypot(e,t)/.16));for(let s=0;s<n;s++)vi(i,i.x+e/n,i.z+t/n)}function Bt(i,e,t=.38){let n=Math.ceil(Math.hypot(i.x-e.x,i.z-e.z)/.23);for(let s=1;s<n;s++)if(jn(i.x+(e.x-i.x)*s/n,i.z+(e.z-i.z)*s/n,t)<0)return!1;return!0}var Ze=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),yi=i=>1-(1-Ze(i))**4,He=i=>Ze(i)**2*(3-2*Ze(i)),ft=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z),Dt=(i,e)=>Math.atan2(e.x-i.x,e.z-i.z),xn=i=>Math.atan2(Math.sin(i),Math.cos(i)),_i=(i,e=1)=>({x:Math.sin(i)*e,z:Math.cos(i)*e}),us=(i,e,t)=>{let n=_i(e,t);qh(i,n.x,n.z)},Ut={lift:{key:"J",title:"斜挑",wind:.088,release:.168,contact:.206,reach:.278,over:.34,end:.51,damage:17,range:2.68,cone:1.05,slide:.87,stop:.068},sweep:{key:"J",title:"横扫",wind:.102,release:.182,contact:.227,reach:.31,over:.386,end:.579,damage:22,range:2.89,cone:1.82,slide:.92,stop:.075},stab:{key:"J",title:"疾风突刺",wind:.135,release:.215,contact:.257,reach:.348,over:.424,end:.724,damage:35,range:3.08,cone:.71,slide:1.32,stop:.108,heavy:!0},charge:{key:"U",title:"龙胆穿阵",wind:.205,release:.285,contact:.323,reach:.518,over:.64,end:.94,damage:63,range:2.88,cone:1.24,slide:1.01,stop:.108,heavy:!0,cd:6},wheel:{key:"I",title:"游龙回扫",wind:.186,release:.266,contact:.327,reach:.56,over:.71,end:1.04,damage:71,range:3.82,cone:Math.PI,slide:.54,stop:.119,heavy:!0,cd:9},storm:{key:"L",title:"万枪天降",wind:.45,release:.53,contact:.984,reach:1.104,over:1.28,end:1.74,damage:146,range:40,cone:Math.PI,slide:0,stop:.125,heavy:!0},counter:{key:"J",title:"破势反击",wind:.071,release:.151,contact:.186,reach:.262,over:.352,end:.67,damage:91,range:3.76,cone:1.81,slide:0,stop:.125,heavy:!0}};function Jo(i,e){let t=Ut[i];return e<=t.wind?[0,He(e/t.wind)]:e<=t.release?[1,0]:e<=t.reach?[2,yi((e-t.release)/(t.reach-t.release))]:e<=t.over?[3,He((e-t.reach)/(t.over-t.reach))]:[4,He((e-t.over)/(t.end-t.over))]}var fy={guard:[103,.38,38],elite:[150,.43,65],bow:[67,.35,0],chief:[1540,.67,0]};function Xh(i,e,t,n,s){let r=i.x,a=i.z;us(i,e,t);let o=i.x-r,c=i.z-a,l=Math.hypot(o,c);if(i.speed=n>0?l/n:0,l>1e-4){let h=Math.atan2(o,c),u=xn(h-i.yaw),d=s&&Math.abs(u)>(i.reverse?1.45:1.87);i.reverse=d,i.side=s?xn(u-(d?Math.PI:0)):Ze(u*.47,-.51,.51),i.stride+=l*(d?-1:1)}}function tp(i,e,t,n,s,r){return{kind:i,x:e,z:t,yaw:n,radius:r,hp:s,max:s,stun:0,freeze:0,flash:0,kx:0,kz:0,stride:0,speed:0,motion:0,dead:0,action:null,clock:0,attackTime:0,broken:0}}function ua(){return{...tp("hero",0,4.25,Math.PI,225,.38),stamina:100,soul:0,cd:{charge:0,wheel:0},invul:0,dodge:0,evaded:!1,evadeCd:0,guard:!1,parry:0,counter:0,revenge:null,combo:0,chain:0,buffer:null,relax:0,draw:0,drawn:!1,frags:0,chainCount:0,grace:0,streak:0}}function py(i,e,t){let[n,s,r]=fy[e],{x:a,z:o}=t,c={...tp(e,a,o,0,n,s),id:++i.uid,shield:r,maxShield:r,poise:0,rage:!1,plan:0,wait:.85,attack:null,phase:1,slot:0,drift:0};return vi(c,a,o),c.yaw=Dt(c,i.p),i.enemies.push(c),c}function np(i=()=>{},e=!1){let t={p:ua(),enemies:[],uid:0,time:0,elapsed:0,slow:0,slowRate:1,emit:i,god:e,attacks:0,hits:0,parries:0,deflects:0,arrows:[],loots:[],wave:1};return t.spawn=(n,s)=>py(t,n,s),t}function Qo(i,e,t=7.6){let n=1/0,s=null;for(let r of i.enemies){if(r.hp<=0)continue;let a=ft(i.p,r);if(a>t)continue;let o=a+.83*(1-Math.cos(Dt(i.p,r)-e))+(Bt(i.p,r,.13)?0:6);o<n&&(n=o,s=r)}return s}function ip(i,e,t){i.slow=e,i.slowRate=t}function mr(i,e){i.soul=Ze(i.soul+e,0,100)}function Zo(i,e,t){let n=_i(e,t);i.kx+=n.x,i.kz+=n.z}function my(i,e,t){let n=i.p,s=Ut[t],r=Dt(n,e);if(e.hp<=0)return;let a=e.shield>0,o=e.kind==="chief"||e.kind==="elite",c=Math.cos(e.yaw-Dt(e,n))>.05,l=s.damage,h=e.attack&&e.kind!=="chief"&&e.attack.t>e.attack.wind*.53&&e.attack.t<e.attack.wind;if(e.shield>0&&c&&t!=="counter"){let f=t==="wheel"||t==="storm"?150:s.heavy?27:10;e.shield=Math.max(0,e.shield-f),l=Math.round(l*(e.shield>0?.43:t==="wheel"?1.38:1))}else(t==="wheel"||t==="counter"||t==="storm")&&(e.shield=0);let u=a&&!e.shield;h&&(l=Math.round(l*1.29)),e.kind==="chief"&&(e.broken>0?l=Math.round(l*1.55):sp(i,e,t==="counter"?21:t==="storm"?34:s.heavy?8:1.5)),e.hp=Math.max(0,e.hp-l),e.flash=.146;let d=o&&e.broken<=0&&!u,m=u?.94:h?.82:t==="storm"?.89:s.heavy?.42:.23;(!d||e.kind==="elite"&&s.heavy)&&(e.stun=Math.max(e.stun,m),e.attack=null);let g=Math.sin(r-n.yaw),x=t==="charge"?n.yaw+(Math.abs(g)<.02?e.id%2?1:-1:Math.sign(g))*1.35:r;Zo(e,x,d?s.heavy?2:.35:s.heavy?12.4:3.2),n.freeze=Math.max(n.freeze,s.stop),e.freeze=Math.max(e.freeze,s.stop),t!=="storm"&&mr(n,t==="counter"?11:s.heavy?4:2),n.streak++,n.grace=2.7,i.hits++,i.emit("hit",{p:n,e,a:r,id:t,amount:l,shatter:u,shield:a&&c,interrupt:h}),e.hp===0&&(e.dead=1e-4,e.attack=null,n.frags++,t!=="storm"&&mr(n,4),i.emit("fell",{e}),i.onDeath?.(e))}function sp(i,e,t){e.kind!=="chief"||e.broken>0||(e.poise=Ze(e.poise+t,0,100),e.poise>=100&&(e.broken=3.6,e.stun=e.broken,e.attack=null,i.emit("broken",{e})))}function $o(i,e,t,{unblockable:n=!1,arrow:s=!1,angle:r=null}={}){let a=i.p;if(a.hp<=0)return"down";if(a.dodge>0&&a.dodge<=.395&&a.dodge>.063)return a.evaded||(ip(i,.35,.27),a.stamina=Ze(a.stamina+27,0,100),a.evaded=!0,mr(a,7),i.emit("perfect",{p:a,e})),"evade";if(a.invul>0||a.action?.id==="storm")return"immune";let o=r??Dt(a,e),c=Math.cos(o-a.yaw)>-.04;if(!n&&a.guard&&c){if(a.parry>0)return i.parries++,mr(a,17),a.counter=.85,a.revenge=e,a.parry=0,a.invul=.16,s||(e.freeze=.107,e.kind==="chief"?(e.attack=null,e.stun=.83,sp(i,e,33)):(e.attack=null,e.stun=1.34,Zo(e,o,5))),i.emit("parry",{p:a,e,arrow:s,toward:o}),"parry";let l=Math.max(8,t*.9);if(a.stamina>=l)return a.stamina-=l,a.invul=.15,Zo(a,o,-2.6),i.emit("block",{p:a,e,toward:o}),"block";a.stamina=0,a.guard=!1,a.stun=.74,i.emit("exhausted",{p:a})}return i.god||(a.hp=Math.max(0,a.hp-t)),a.streak=0,a.invul=.59,a.flash=.29,a.freeze=.073,a.stun=Math.max(a.stun,n?.43:.205),a.guard=!1,a.action=null,a.buffer=null,Zo(a,o,n?-9:-4.7),mr(a,6),i.emit("hurt",{p:a,damage:t,e}),"hurt"}function gy(i,e,t){let n=i.p,s=e==="counter"&&n.revenge?.hp>0?n.revenge:Qo(i,t);if(!Ut[e]||n.cd[e]>0||e==="storm"&&n.soul<100||e==="counter"&&!s)return!1;let r=Ut[e];r.cd&&(n.cd[e]=r.cd),e==="storm"&&(n.soul=0);let a=s?Dt(n,s):t;if(n.yaw=a,n.guard=!1,n.parry=0,n.buffer=null,n.relax=0,n.drawn=!0,n.draw=0,n.action={id:e,t:0,aim:s,yaw:a,hits:new Set,slide:r.slide,charge:0,hit:!1,blast:!1},e==="counter"){n.invul=.62,n.counter=0;let o={x:n.x,z:n.z};us(n,a,Math.max(0,ft(n,s)-1.53)),ip(i,.27,.31),i.emit("blink",{old:o,p:n})}return r.key==="J"&&e!=="counter"?(n.chain=1.17,n.combo={lift:1,sweep:2,stab:0}[e],n.chainCount++):(n.chain=0,n.combo=0),i.attacks++,i.emit("start",{p:n,id:e}),!0}function xy(i,e){let t=i.p,n=t.action,s=Ut[n.id];if(n.t+=e,n.t<=s.release&&n.aim?.hp>0){let r=Math.max(0,ft(t,n.aim)-(n.aim.kind==="chief"?1.86:1.58)),a=Math.min(5.4*e,n.slide,r);n.slide-=a,us(t,n.yaw,a)}if(!n.hit&&n.t>=s.release&&(n.hit=!0,i.emit("swing",{p:t,a:n})),n.id==="charge"&&n.t>=s.release){let r=5.36*yi((n.t-s.release)/.327),a=r-n.charge;a>0&&(us(t,n.yaw,a),n.charge=r)}if(n.t>=s.contact&&n.t<=s.over+.02){n.blast||(i.emit("impact",{p:t,a:n}),n.blast=!0);for(let r of i.enemies){if(r.hp<=0||n.hits.has(r.id))continue;let a=ft(t,r),o=Math.abs(xn(Dt(t,r)-n.yaw));if(!(a>s.range+r.radius||n.id!=="storm"&&!Bt(t,r,.048))){if(n.id==="charge"){let c=a*Math.cos(o)+n.charge;if(c<-.27||c>7.93||Math.abs(a*Math.sin(o))>1.36+r.radius)continue}else if(o>s.cone&&a>.72)continue;n.hits.add(r.id),my(i,r,n.id)}}if(["lift","sweep","stab","wheel","storm","counter"].includes(n.id))for(let r of i.arrows)!r.gone&&ft(t,r)<s.range&&Math.abs(xn(Dt(t,r)-t.yaw))<=s.cone&&(r.gone=!0,i.deflects++,mr(t,5),i.emit("shatter",{arrow:r}))}n.t>=s.end&&(t.action=null,t.relax=0)}function ep(i,e){if(Math.abs(i.kx)+Math.abs(i.kz)<.015)return;let t=Math.exp(-8.1*e);qh(i,i.kx*(1-t)/8.1,i.kz*(1-t)/8.1),i.kx*=t,i.kz*=t}function by(i){let e=[i.p,...i.enemies];for(let t=0;t<e.length-1;t++)for(let n=t+1;n<e.length;n++){let s=e[t],r=e[n];if(s.hp<=0||r.hp<=0||s.dodge>0||s.action?.id==="charge"||s.freeze>0&&r.freeze>0)continue;let a=ft(s,r),o=s.radius+r.radius+.035;if(a>=o)continue;let c=Dt(s,r),l=s.freeze>0?0:r.freeze>0?1:s===i.p?.27:.5;us(s,c,-(o-a)*l),us(r,c,(o-a)*(1-l))}}function vy(i,e,t){let n=i.p,s=e.storm?"storm":e.wheel?"wheel":e.charge?"charge":e.attack?"light":null;if(e.dodge&&n.stamina>=18&&n.evadeCd<=0){n.dodge=.397,n.evaded=!1,n.evadeCd=.55,n.stamina-=18,n.dodgeYaw=e.mag>.05?t:n.yaw+Math.PI,n.guard=!1,n.stun=0,n.freeze=0,n.action=null,n.draw=0,n.buffer=null,n.drawn=!0,n.parry=0,i.emit("dodge",{p:n});return}if(n.dodge>0)return;(s==="storm"&&n.soul<100||n.cd[s]>0)&&(i.emit("unready",{id:s,need:Math.ceil(s==="storm"?100-n.soul:n.cd[s])}),s=null),e.dodge&&n.stamina<18&&i.emit("unready",{id:"dodge",need:Math.ceil(18-n.stamina)});let r=n.action&&["lift","sweep","stab"].includes(n.action.id);if(s&&(s!=="light"||!n.buffer||n.buffer.id==="light"||n.counter>0)){let o=s==="light"?.29:.415;n.buffer={id:s,left:o}}if(e.defend&&!n.guard&&n.stun<=0&&(!n.action||r)){n.guard=!0,n.parry=.24,n.buffer=null,n.action=null,n.relax=0,n.freeze=0,n.drawn=!0,n.draw=0;let o=Qo(i,t,5.75);o?n.yaw=Dt(n,o):e.mag>0&&(n.yaw=t),s==="light"&&n.counter>0&&(n.buffer={id:s,left:.24})}if(e.defend||(n.guard=!1,n.parry=0),n.stun>0||n.freeze>0||n.draw>0)return;let a=r&&n.action&&n.action.t>=Ut[n.action.id].over+.02;if(n.buffer&&(!n.action||a)){let o=n.buffer.id;if(o==="light"&&(o=n.counter>0?"counter":["lift","sweep","stab"][n.chain>0?n.combo:0]),n.guard&&o!=="counter")return;if(n.cd[o]>0||o==="storm"&&n.soul<100){n.buffer=null;return}if(!n.drawn){n.draw=.29,n.drawn=!0,n.buffer.left=.49;return}gy(i,o,t)}}function ec(i,e,t={}){let n=i.p;if(i.elapsed+=e,i.slow>0){let a=Math.min(e,i.slow);i.slow-=a,e-=a*(1-i.slowRate)}i.time+=e,i.delta=e;let s=Ze(Math.hypot(t.x||0,t.z||0));t.mag=s;let r=s>.02?Math.atan2(t.x,t.z):n.yaw;for(let a of["parry","invul","evadeCd","counter","grace"])n[a]=Math.max(0,n[a]-e);for(let a of["charge","wheel"])n.cd[a]=Math.max(0,n.cd[a]-e);if(n.grace||(n.streak=0),n.buffer&&n.freeze<=0&&(n.buffer.left-=e)<=0&&(n.buffer=null),vy(i,t,r),n.freeze>0)n.freeze=Math.max(0,n.freeze-e);else{n.clock+=e;for(let a of["stun","flash","draw","chain"])n[a]=Math.max(0,n[a]-e);if(n.speed=0,ep(n,e),n.dodge>0){let a=n.dodge;n.dodge=Math.max(0,n.dodge-e),us(n,n.dodgeYaw,3.12*((a/.397)**2-(n.dodge/.397)**2))}else n.action?xy(i,e):n.stun<=0&&!n.draw&&(s>.04&&(n.speed=(n.guard?1.84:4.88)*s,n.guard||(n.yaw+=xn(r-n.yaw)*Ze(e*19)),Xh(n,r,n.speed*e,e,n.guard)),n.guard||(n.stamina=Math.min(100,n.stamina+e*19),n.relax+=e,n.relax>5&&!i.enemies.some(a=>a.hp>0&&ft(n,a)<5.2)&&(n.drawn=!1)))}for(let a of i.enemies){if(a.freeze>0){a.freeze=Math.max(0,a.freeze-e);continue}if(a.hp<=0){a.dead+=e;continue}a.clock+=e,a.broken>0&&(a.broken=Math.max(0,a.broken-e),a.broken||(a.poise=0)),a.stun=Math.max(0,a.stun-e),a.flash=Math.max(0,a.flash-e),ep(a,e),i.behave?.(a,e)}return by(i),e}var jh=new Map;function yy(i){if(jh.has(i))return jh.get(i);let e=[],t=new Map;for(let n=-10;n<=10;n++)for(let s=-10;s<=10;s++){let r=n*1.18,a=s*1.18;if(jn(r,a,i)<.01)continue;let o=e.length,c=[],l={x:r,z:a,id:o,links:c};e.push(l),t.set(n*100+s,l);for(let h of[-1,-101,-100,-99]){let u=t.get(n*100+s+h);if(!u||!Bt(l,u,i))continue;let d=ft(l,u);c.push([u,d]),u.links.push([l,d])}}return jh.set(i,e),e}function rp(i,e,t){let n=1/0,s;for(let r of i){let a=(r.x-e.x)**2+(r.z-e.z)**2;a>=n||Bt(r,e,t)&&(n=a,s=r)}return s}function _y(i,e,t){let n=yy(t),s=rp(n,i,t-.012),r=rp(n,e,t-.012);if(!s||!r||s===r)return s||e;let a=new Float32Array(n.length).fill(1/0),o=Array(n.length),c=[s];for(a[s.id]=0;c.length;){let h=0,u=1/0;for(let m=0;m<c.length;m++){let g=c[m],x=a[g.id]+ft(g,r);x<u&&(u=x,h=m)}let d=c.splice(h,1)[0];if(d===r)break;for(let[m,g]of d.links)a[d.id]+g+1e-4<a[m.id]&&(a[m.id]=a[d.id]+g,o[m.id]=d,c.includes(m)||c.push(m))}let l=r;for(;l&&l!==s&&!Bt(i,l,t-.012);)l=o[l.id];return l||s}function tc(i,e,t,n){let s=i.radius,r={x:i.x,z:i.z,radius:s};if(!vi(r,e,t,s)){let a=1/0;for(let o=1;o<=4;o++)for(let c=0;c<16;c++){let l={x:e+.39*o*Math.sin(c*Math.PI/8),z:t+.39*o*Math.cos(c*Math.PI/8)};if(jn(l.x,l.z,s)<.01||!Bt(l,{x:e,z:t},.09))continue;let h=ft(i,l)+o*.54;h<a&&(a=h,r.x=l.x,r.z=l.z)}}if(!i.route||n>i.route.until||Math.hypot(i.route.x-e,i.route.z-t)>.96||i.route.bend&&ft(i,i.route.bend)<.22){let a=Bt(i,r,s-.012)?null:_y(i,r,s);i.route={x:e,z:t,until:n+(a?.34:.16),bend:a}}return Dt(i,i.route.bend||r)}var gr=Math.PI,Kh=["","破盾前哨","重兵合围","守城统领"],ap=[[],[["guard",10.29,.63],["guard",8.48,-.72],["guard",11.71,-1.83],["guard",7.35,-2.95],["bow",10.85,-6.35],["bow",8.05,-5.43]],[["guard",-8.2,3.34],["guard",7.8,3.46],["guard",-.12,-8.45],["guard",-3.36,-6.8],["guard",3.39,-6.72],["elite",.5,-10.79],["bow",7.23,-8.8],["bow",-7.04,-8.65]]],My={poke:{name:"刺枪",wind:.83,follow:.64,range:2.89,cone:.68,damage:14},cleave:{name:"横斩",wind:.92,follow:.71,range:3.24,cone:1.14,damage:19},arrow:{name:"羽箭",wind:1.04,follow:.65,range:19,damage:9},fan:{name:"裂地重劈",wind:1.24,follow:1.14,range:4.27,cone:1.27,damage:21},rush:{name:"铁骑冲锋",wind:1.31,follow:1.03,range:9.85,width:1.18,damage:24},slam:{name:"震岳砸地",wind:1.48,follow:1.29,range:4.45,cone:gr,damage:29,unblockable:!0}};function Zh(i,e,t,n){Xh(i,e,t*n,n,!0)}function nc(i,e,t,n,s){let r=ft(i,e);if(r<=t)return;let a=tc(i,e.x,e.z,i.clock);Zh(i,a,Math.min((r-t)/s,n),s)}function wy(i,e,t,n=10){i.yaw+=xn(e-i.yaw)*Ze(t*n)}function Jh(i,e,t){let n=My[t],s=e.rage?.78:1,r=e.attack={...n,id:t,t:0,wind:n.wind*s,duration:(n.wind+n.follow)*s,yaw:Dt(e,i.p),x:e.x,z:e.z,hit:!1};e.rage&&(r.damage=Math.ceil(n.damage*1.12)),e.yaw=r.yaw,e.plan++,i.emit("warn",{a:r,e})}function Sy(i,e,t){let n=e.attack,s=i.p;if(n.t+=t,n.t<n.wind){n.t<n.wind*(n.id==="arrow"?.63:n.id==="rush"?.25:.4)&&(n.yaw=Dt(e,s)),e.yaw=n.yaw;return}let r=n.t-n.wind;if(!n.swing&&(n.swing=!0,i.emit("foeSwing",{e,a:n}),n.id==="arrow")){let a=_i(n.yaw),o={x:e.x+a.x*.47,z:e.z+a.z*.47,yaw:n.yaw,origin:e,vx:a.x*9.2,vz:a.z*9.2,t:0,gone:!1,damage:n.damage};i.arrows.push(o),i.emit("release",{arrow:o})}if(n.id==="rush"&&r<.54){let a=He(r/(e.rage?.41:.51)),o=(a-(n.passed||0))*n.range;n.passed=a,Zh(e,n.yaw,o/t,t);let c=ft(e,s),l=Dt(e,s)-n.yaw;!n.hit&&c<n.width+.46&&Bt(e,s,.045)&&(n.hit=!0,$o(i,e,n.damage,{angle:n.yaw+gr}))}else n.id!=="arrow"&&n.id!=="rush"&&!n.hit&&(n.hit=!0,ft(s,e)<n.range+s.radius*.4&&Math.abs(xn(Dt(e,s)-n.yaw))<=n.cone&&Bt(e,s,.04)&&$o(i,e,n.damage,{unblockable:n.unblockable}));e.attack===n&&n.t>=n.duration&&(e.attack=null,e.wait=e.kind==="bow"?2.34+e.id%2*.53:e.kind==="chief"?e.rage?.6:1.02:1.73)}function Ty(i,e,t){let n=i.p,s=ft(e,n);if(s<3.46&&e.wait>.18){let r=Dt(n,e)+.46*Math.cos(e.id),a=_i(r,2);if(jn(e.x+a.x,e.z+a.z,e.radius)>0){Zh(e,r,1.62,t);return}}if(s>11.95||!Bt(n,e,.08)){nc(e,n,2.05,2.39,t);return}!e.wait&&i.bowPause<=0&&(Jh(i,e,"arrow"),i.bowPause=1.95)}function Ay(i,e,t){let n=ft(e,i.p),s=e.rage?["rush","slam","fan","slam","rush","fan"]:["fan","rush","slam"],r=s[e.plan%s.length],a=r==="rush"?9.25:r==="slam"?3.4:3.62,o=Bt(e,i.p,.12);if(!e.wait&&n<=a&&o){Jh(i,e,r);return}(n>2.03||!o)&&nc(e,i.p,o?1.94:.3,e.rage?3.84:2.68,t)}function Ey(i,e,t){if(e.speed=0,e.stun>0)return;if(e.attack){Sy(i,e,t);return}wy(e,Dt(e,i.p),t),e.wait=Math.max(0,e.wait-t);let n=i.p;if(e.kind==="bow"){Ty(i,e,t);return}if(e.kind==="chief"){Ay(i,e,t);return}if(i.attacker===e){let s=e.kind==="elite"?2.54:2.26;ft(e,n)<s&&Bt(n,e,.09)?e.wait||Jh(i,e,e.kind==="elite"?"cleave":"poke"):nc(e,n,.69,e.kind==="elite"?3.35:3.65,t)}else{let s=e.slot+i.time*.192+Math.sin(i.time*.53+e.id)*.15,r=_i(s,3.43+Math.sin(e.id*2.3+i.time*.84)*.61),a={x:n.x+r.x,z:n.z+r.z,radius:e.radius};vi(a,a.x,a.z),nc(e,a,.41,Math.min(2.81,ft(e,a)*1.33),t)}}function Ry(i,e){if(!i.chief){if(i.bowPause=Math.max(0,i.bowPause-e),i.meleePause=Math.max(0,i.meleePause-e),i.attacker){let t=i.attacker;if(t.attack)return;(t.hp<=0||t.stun>0||t.wait>.03&&t.plan!==i.intent||i.time>i.slotEnd)&&(i.attacker=null,i.meleePause=i.wave===1?.82:.54)}if(!i.attacker&&!i.meleePause){let t=1/0;for(let n of i.enemies){if(n.kind==="bow"||n.hp<=0||n.stun>0||n.wait>.16)continue;let s=ft(n,i.p)+(Bt(n,i.p,.11)?0:2)+(n.id===i.last?4:0);s<t&&(t=s,i.attacker=n)}i.attacker&&(i.last=i.attacker.id,i.slotEnd=i.time+5.4,i.intent=i.attacker.plan)}}}function Cy(i,e){for(let t of i.arrows)if(!t.gone){if(t.t+=e,t.x+=t.vx*e,t.z+=t.vz*e,jn(t.x,t.z,.025)<0||t.t>2.9){t.gone=!0,i.emit("wall",{arrow:t});continue}ft(t,i.p)<.57&&(t.gone=!0,$o(i,t.origin,t.damage,{arrow:!0,angle:t.yaw+gr}))}i.arrows=i.arrows.filter(t=>!t.gone)}var Py={2:"crystal",5:"jade",7:"jade",8:"crystal",9:"jade",10:"crystal",11:"jade",12:"seal",13:"crystal",14:"jade"};function Yh(i,e,t){if(e.kind==="chief"&&!t)return;let n=t||Py[i.p.frags];if(!n)return;i.drops++;let s=_i(i.drops*2.4,.87),r={x:e.x,z:e.z,radius:.16};vi(r,e.x+s.x,e.z+s.z);let a={x:e.x,y:.83,z:e.z,bx:e.x,bz:e.z,tx:r.x,tz:r.z,t:0,kind:n,landed:!1,fly:0};i.loots.push(a),i.emit("drop",{loot:a})}function Iy(i,e,t=!1){let n=i.p;for(let s of i.loots)if(s.t+=e,s.landed)s.fly?(s.fly+=e,s.fly>=.53&&(s.taken=!0,s.kind==="jade"?n.hp=Math.min(n.max,n.hp+34):n.soul=Math.min(100,n.soul+(s.kind==="crystal"?27:100)),i.emit("collect",{loot:s,p:n}))):(s.y=.34+.067*Math.cos(s.t*4.75),s.t>=.99&&(t||ft(n,s)<2.37||s.t>14)&&(s.fly=1e-4,i.emit("attract",{loot:s,p:n})));else{let r=Ze(s.t/.56);s.x=s.bx+(s.tx-s.bx)*r,s.z=s.bz+(s.tz-s.bz)*r,s.y=.35+.48*(1-r)+3.3*r*(1-r),r>=1&&(s.landed=!0,i.emit("chime",{loot:s}))}i.loots=i.loots.filter(s=>!s.taken)}var da=5.6;function op(i,e=i.spawn,t=1){let n=i.p;Object.assign(i,{phase:"fight",timer:0,drops:0,open:0,attacker:null,bowPause:0,meleePause:0,chief:null,wave:t,peak:0,gate:null,outcome:null}),i.behave=(l,h)=>Ey(i,l,h),i.onDeath=l=>Yh(i,l);function s(l){i.wave=l,i.timer=0,i.phase="fight",i.last=-1,i.attacker=null,i.bowPause=1.1,i.meleePause=.46;let h=ap[l].filter(([u])=>u!=="bow").length;ap[l].forEach(([u,d,m],g)=>{let x=e(u,{x:d,z:m});x.slot=gr+(g-.28)*2*gr/h,ft(n,x)<2.73&&vi(x,-d,Math.max(-9,Math.min(9,-m))),x.max=x.hp=u==="elite"?543:u==="guard"?l===1?286:365:l===1?138:168,l===2&&u==="guard"&&(x.maxShield=x.shield=61),x.wait=.98+.21*(g%4)}),i.emit("chapter",{n:l})}function r(){i.wave=3,i.phase="gate",i.timer=0,i.attacker=null,i.gate={x:n.x,z:n.z,yaw:n.yaw,view:i.cameraYaw||0},i.arrows=[],n.drawn=!0,n.action=null,n.dodge=0,n.guard=!1,n.draw=0,n.buffer=null,n.freeze=0,n.speed=0,n.kx=n.kz=0,i.chief=e("chief",{x:0,z:-11}),i.chief.z=-14.93,i.chief.max=i.chief.hp=4810,i.chief.wait=.85,i.emit("gate",{e:i.chief})}function a(l){let h=i.chief,u=i.timer,d=i.gate;n.clock+=l,h.clock+=l,i.time+=l,i.elapsed+=l;let m=He((u-1.47)/1.38);i.cameraYaw=d.view*(1-m),n.x=d.x*(1-m),n.z=d.z*(1-m)+m*.91,n.yaw=d.yaw+xn(gr-d.yaw)*m;let g=He((u-1.08)/1.34);!i.open&&g>0&&i.emit("open",{e:h}),i.open=g;let f=-14.93+He((u-1.82)/3.54)*10.53;h.speed=l>0?(f-h.z)/l:0,h.stride=f+14.93,h.z=f,h.yaw=0,u>=da&&(i.open=1,i.phase="fight",i.timer=0,n.invul=.49,i.emit("chapter",{n:3}))}function o(l){i.phase="end",i.timer=0,i.outcome=l,i.arrows=[],i.emit(l,{p:n,wave:i.wave})}t===1&&(n.x=10.48,n.z=4.52,n.yaw=Math.PI,n.drawn=!0),t===3?r():s(t);function c(l,h){if(i.timer+=l,i.phase==="gate")return a(l),l;if(i.phase==="end"){if(i.timer<2){n.clock+=l,n.flash=0,n.stun=0,n.speed=0;for(let m of i.enemies)m.hp<=0&&(m.dead+=l)}return l}i.phase==="fight"&&Ry(i,l);let u=ec(i,l,h);if(i.peak=Math.max(i.peak,n.streak),Cy(i,u),Iy(i,u,i.phase==="between"),n.hp<=0)return n.action=null,n.freeze=0,n.guard=!1,o("defeat"),u;if(i.phase==="between")return i.timer>2.38&&(i.wave===1?s(2):i.wave===2?r():(n.action=null,n.guard=!1,n.speed=0,o("victory"))),u;let d=i.chief;return d?.broken>0&&!d.exposed?(d.exposed=!0,d.falls=(d.falls||0)+1,d.falls%2===0&&Yh(i,d,"jade")):d&&!d.broken&&(d.exposed=!1),d?.hp>0&&!d.rage&&d.hp<=d.max*.5&&(d.rage=!0,d.phase=2,d.wait=.83,Yh(i,d,"jade"),i.emit("rage",{e:d})),i.enemies.every(m=>m.hp<=0)&&(i.phase="between",i.timer=0,i.arrows=[],i.emit("routed",{n:i.wave})),u}return{tick:c}}var Ly={pause:'<path d="M8 5v14M16 5v14" stroke-width="3.2"/>',on:'<path d="M4 9h4l5-4v14l-5-4H4zM16 9q3 3 0 6M19 6q5 6 0 12"/>',off:'<path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/>',full:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',home:'<path d="M2 11 12 3l10 8M5 10v10h5v-6h4v6h5V10"/>'},ic=i=>'<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+Ly[i]+"</svg>",Qh=[["attack","KeyJ","J","普攻","长枪三连击"],["dodge","ShiftLeft","⇧","闪避","闪避"],["guard","KeyK","K","格挡","格挡与弹反"],["charge","KeyU","U","穿阵","龙胆穿阵"],["wheel","KeyI","I","回扫","游龙回扫"],["storm","KeyL","L","万枪","万枪天降"]],fa=i=>'<div class="meter '+i+'"><i class="late"></i><i class="now"></i></div>',cp=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0"),pt=(i,e)=>{i.textContent!==e&&(i.textContent=e)},Dy=["","一","二","三"];function lp(i,e){let t=document.querySelector("#ui"),n=document.createElement("section");n.id="battle",n.hidden=!0,t.append(n);let s=Qh.map(([M,V,Q,ee,J],ge)=>'<button class="ability '+M+'" data-code="'+V+'" data-skill="'+M+'" aria-label="'+J+'" title="'+J+'" style="--sx:'+ge%3*50+"%;--sy:"+Math.floor(ge/3)*100+'%"><i class="glyph"></i><i class="shutter"></i><b></b><span>'+ee+"</span><kbd>"+Q+"</kbd></button>").join("");n.innerHTML=`
  <div class="action-ui">
   <header class="statusline">
    <div class="portrait"><span>趙</span></div>
    <div class="vitals">
     <div class="id-line"><strong>赵 云</strong><em></em></div>
     ${fa("life")}${fa("breath")}
     <div class="soul"><span>战魂</span>${fa("charge-bar")}<b>0</b></div>
    </div>
   </header>
   <div class="wave"><small></small><span></span></div>
   <header class="bosslife" hidden>
    <div><b>守 城 统 领</b><em></em></div>${fa("enemy")}
    <div class="resist"><span>破势</span>${fa("poise")}</div>
   </header>
   <div class="tally"><span></span><small></small></div>
   <div class="combo"><b></b><span>连击</span></div>
   <div id="units"></div>
   <div id="feedback"></div>
   <div class="move-pad" hidden><i></i></div>
   <div class="abilities">${s}</div>
   <div class="rollcall"><b></b><small></small></div>
   <div class="trick"></div>
   <div class="prompt"></div>
   <div class="guide"><b></b><small></small></div>
   <div class="wound"></div>
  </div>
  <div class="cinema" hidden><span></span></div>
  <div class="pause-window" hidden>
   <div class="panel">
    <small>一 将 成 军　/　孤 城 破 阵</small><h2>暂 歇</h2>
    <div class="howto"></div>
    <div class="controls"><button class="primary" data-do="resume">继续出战</button><button data-do="restart">重新挑战</button><button data-do="home">返回城楼</button></div>
   </div>
  </div>
  <div class="cutaway" hidden></div>
  <div class="ending" hidden>
   <div class="summary"><small>朔 方 关　·　雨 夜</small><h2></h2><p></p>
   <dl><div><dt>用时</dt><dd></dd></div><div><dt>击破</dt><dd></dd></div><div><dt>最高连击</dt><dd></dd></div><div><dt>弹反</dt><dd></dd></div></dl>
   <button class="primary" data-do="restart">再战一场</button><button data-do="home">返回城楼</button></div>
  </div>`;let r=document.createElement("div");r.id="tools",t.append(r),r.innerHTML='<button aria-label="声音" title="声音" data-do="sound">'+ic("on")+'</button><button aria-label="全屏" title="全屏" data-do="fullscreen">'+ic("full")+'</button><button aria-label="暂停" title="暂停" data-do="pause">'+ic("pause")+"</button>";let a=M=>n.querySelector(M),o=a(".action-ui"),c=a(".pause-window"),l=a(".ending"),h=a(".cinema"),u=r.querySelector("[data-do=fullscreen]"),d=r.firstChild,m=r.lastChild;u.hidden=!document.fullscreenEnabled,m.hidden=!0;let g=M=>{let V=a("."+M),Q=V.lastChild,ee=V.firstChild,J=null,ge=0,ue=0;return(be,Be,fe=!1)=>{be=Ze(be),J===null||fe||be>ge?(ge=be,ue=0):be<J&&(ue=.24),ue>0?ue-=Be:ge=Math.max(be,ge-Be*.54),(be!==J||fe)&&(Q.style.transform="scaleX("+be+")"),ee.style.transform="scaleX("+ge+")",J=be}},x=g("life"),f=g("breath"),p=g("charge-bar"),y=g("enemy"),b=g("poise"),v=a("#units"),S=a("#feedback"),w=a(".id-line em"),R=a(".soul b"),E=a(".bosslife"),T=a(".wave"),_=a(".combo"),A=a(".rollcall"),C=a(".trick"),P=a(".guide"),L=a(".prompt"),B=Object.fromEntries(Qh.map(([M])=>[M,a("[data-skill="+M+"]")])),U=[],z=[],G=[];for(let M=0;M<10;M++){let V=document.createElement("div");V.hidden=!0,V.className="enemy-mark",V.innerHTML="<small></small><i></i><b></b>",v.append(V),U.push(V)}for(let M=0;M<20;M++){let V=document.createElement("span");V.hidden=!0,S.append(V),z.push(V)}let F=i.state,q=()=>F.mode==="battle"&&!F.paused&&i.round?.phase!=="gate"&&i.round?.phase!=="end",K=navigator.maxTouchPoints>0&&(innerWidth<=1100||/Android|iPhone|iPad/.test(navigator.userAgent));function oe(M){K=M,n.classList.toggle("touch",K),a(".howto").innerHTML=K?"<p>左侧拖动移动，右侧拖动转视角。</p><p>按住普攻追击连招，回扫破盾，穿阵突进。</p><p>挨打前格挡，再按普攻反击。红圈砸地只能闪避。</p><p>战魂满后发动万枪天降。</p>":"<p>W A S D 移动　 J 连击　 Shift 闪避　 K 格挡</p><p>U 穿阵　 I 回扫破盾　 L 或空格 万枪天降</p><p>挨打前按 K，再按 J 反击。红圈砸地只能闪避。</p><p>战魂满后可用大招。按 Esc 暂停或继续。</p>"}oe(K);let _e=ad(document.querySelector("#game"),Object.values(B),a(".move-pad"),q,M=>{K!==M&&oe(M)},M=>{i.round.cameraYaw+=M}),D=null,H=0,j="",Z=0,ae=0,ce=0;function he(M=!0){F.mode!=="battle"||i.round?.outcome||(F.paused=M,Cn(),c.hidden=!M,e.pause(M),m.hidden=M,i.quality.reset(),i.resumeClock?.())}function we(M){let V=M.target.closest("button")?.dataset.do;if(V){if(M.preventDefault(),M.target.closest("button")?.blur(),V==="sound"){let Q=e.toggle();d.innerHTML=ic(Q?"off":"on"),d.setAttribute("aria-pressed",String(Q));return}if(V==="fullscreen"){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch(()=>{u.hidden=!0});return}if(V==="pause")return he();if(V==="resume")return he(!1);V==="restart"&&i.replay(),V==="home"&&i.leaveBattle()}}r.addEventListener("click",we),n.addEventListener("click",we);function $(M){Cn(),F.paused=!1,e.pause(!1),D=null,n.hidden=!1,r.hidden=!1,c.hidden=!0,l.hidden=!0,a(".cutaway").hidden=!0,n.classList.toggle("practice",!!M.practice),pt(a(".pause-window [data-do=restart]"),M.practice?"重置试招":"重新挑战"),ce=-1,j="",Z=0,G.length=0;for(let V of z)V.hidden=!0;m.hidden=!1,o.hidden=!1,i.quality.reset()}function ie(){Cn(),F.paused=!1,e.pause(!1),n.hidden=!0,m.hidden=!0,r.hidden=F.mode==="show",r.classList.remove("fighting")}let k=new O;function pe(M,V){return k.set(M.x,V,M.z).project(i.camera),[(.5+.5*k.x)*innerWidth,(.5-.5*k.y)*innerHeight,k.z]}function re(M){let V=0;for(let ee of M.enemies){if(ee.hp<=0||V>=U.length)continue;let[J,ge,ue]=pe(ee,ee.kind==="chief"?2.82:2.03),be=U[V],Be=ee.attack&&ee.attack.t<ee.attack.wind,fe=innerWidth<.9*innerHeight?ge<125&&Math.abs(J-innerWidth*.5)<innerWidth*.37:ge<85&&(J<innerWidth*.29||Math.abs(J-innerWidth*.5)<innerWidth*.186),me=ue<0||ue>1||J<20||J>innerWidth-20||ge<42||ge>innerHeight-22;if(!(!me&&fe&&!Be)){if(me){let Le=M.enemies.some(Ve=>Ve!==ee&&Ve.hp>0&&ft(Ve,M.p)<ft(ee,M.p)-.05);if(!Be&&Le)continue;be.hidden=!1,be.className="enemy-mark away"+(Be?" risk":"");let Ne=(J-innerWidth/2)*(ue>1?-1:1),Se=(ge-innerHeight/2)*(ue>1?-1:1),Ye=Math.max(1,Math.abs(Ne)/(innerWidth/2-21),Math.abs(Se)/(innerHeight/2-80));be.style.transform="translate("+Math.round(innerWidth/2+Ne/Ye)+"px,"+Math.round(innerHeight/2+Se/Ye)+"px) rotate("+Math.atan2(Se,Ne)+"rad)",V++;continue}ee.kind!=="chief"&&(be.hidden=!1,V++,be.className="enemy-mark"+(Be?" risk":"")+(ee.kind==="elite"?" elite":""),be.style.transform="translate("+Math.round(J)+"px,"+Math.round(ge)+"px)",be.children[1].style.transform="scaleX("+ee.hp/ee.max+")",be.children[2].style.transform="scaleX("+(ee.maxShield?ee.shield/ee.maxShield:0)+")",pt(be.firstChild,Be?ee.kind==="bow"?"引弓":"！":ee.kind==="elite"?"精英":""))}}for(;V<U.length;V++)U[V].hidden=!0;let Q=[];for(let ee=G.length-1;ee>=0;ee--){let J=G[ee],ge=(M.time-J.at)/.74;if(ge>=1){J.node.hidden=!0,G.splice(ee,1);continue}let[ue,be,Be]=pe(J,1.63+ge*.81);if(J.node.hidden=Be<0||Be>1||be<48||ue<0||ue>innerWidth||be>innerHeight+24,J.node.hidden)continue;let fe=1+Math.exp(-ge*11)*.29,me=J.w*fe,Le=J.h*fe,Ne=Ze(ue+J.offset*(.45+ge),me*.5+4,innerWidth-me*.5-4),Se=be-17-ge*17;for(let Ye=0;Ye<5;Ye++){let Ve=Q.find(st=>Math.abs(Ne-st.x)<(me+st.w)*.5+3&&Math.abs(Se-st.y)<(Le+st.h)*.48);if(!Ve)break;Ve.y-Le>71?Se=Ve.y-(Ve.h+Le)*.51:Ne=Ze(Ve.x+(Ne>=Ve.x?1:-1)*((me+Ve.w)*.5+4),me*.5+4,innerWidth-me*.5-4)}J.node.hidden=Se<52,Q.push({x:Ne,y:Se,w:me,h:Le}),J.node.style.opacity=String(Math.min(1,3*(1-ge))),J.node.style.transform="translate("+Math.round(Ne)+"px,"+Math.round(Se)+"px) translate(-50%,-50%) scale("+fe+")"}}function ve(M,V,Q){let ee=z[ae++%z.length],J=G.findIndex(ue=>ue.node===ee);J>=0&&G.splice(J,1),ee.className=Q,pt(ee,V);let ge={heavy:22,salvo:17,loss:21,heal:16}[Q]||17;G.push({node:ee,at:i.round.time,x:M.x,z:M.z,offset:(ae%2?1:-1)*(7+ae%4*2),h:ge,w:ge*.64*V.length})}function de(M,V=.9){j=M,Z=i.round.time+V}function Pe(M,V){let Q=i.round;if(Q){if(M==="hit"&&(V.shatter&&V.id!=="storm"&&de("破盾"),ve(V.e,V.amount+"",V.id==="storm"&&V.e.kind!=="chief"?"salvo":V.id==="counter"||V.amount>=65?"heavy":"")),M==="hurt"&&!Q.god&&ve(Q.p,"−"+V.damage,"loss"),M==="collect"){let ee=V.loot.kind;ee==="jade"&&Q.p.hp<Q.p.max&&ve(Q.p,"回血","heal"),a(ee==="jade"?".life":".soul").animate?.([{filter:"brightness(2.8)"},{filter:"brightness(1)"}],{duration:340})}if(M==="unready"){let ee=V.id==="storm"?"战魂还差 "+V.need:V.id==="dodge"?"体力还差 "+V.need:(V.id==="wheel"?"回扫":"穿阵")+"还需 "+V.need+" 秒";de(ee,.88)}M==="perfect"&&de("极限闪避"),M==="broken"&&de("破势 · 趁隙追击",1.48),M==="exhausted"&&de("体力耗尽"),M==="rage"&&de("统领狂暴",1.34),M==="blink"&&de("破势反击",.68)}}function Ae(M){let V=M.p;for(let[Q,ee]of Qh){let J=B[Q],ge=Q==="storm"&&V.soul<100||Q==="dodge"&&V.stamina<18||Q==="guard"&&V.stamina<1,ue=Q==="dodge"?V.evadeCd:V.cd[Q]||0;J.classList.toggle("spent",ge||ue>0),J.classList.toggle("ready",Q==="storm"&&!ge||Q==="attack"&&V.counter>0),J.classList.toggle("held",Rt.has(ee)||Q==="guard"&&V.guard||Q==="dodge"&&V.dodge>0),J.style.setProperty("--cd",ue/(Q==="charge"?6:Q==="wheel"?9:.55)*360+"deg"),Q==="storm"&&J.style.setProperty("--soul",V.soul*3.6+"deg"),pt(J.querySelector("b"),ue>.11&&Q!=="dodge"?String(Math.ceil(ue)):""),Q==="attack"&&pt(J.querySelector("span"),V.counter>0?"反击":M.following?"追击":"普攻"),Q==="storm"&&pt(J.querySelector("span"),V.soul>=100?"万枪天降":"万枪")}}function N(M){if(!M||n.hidden)return;let V=M.p,Q=Math.max(0,M.time-H),ee=D!==M;D=M,H=M.time;let J=!!M.outcome,ge=M.phase==="gate",ue=M.wave===3;if(o.hidden=ge||J||!!F.paused,h.hidden=!ge||F.paused,r.classList.toggle("fighting",!J&&!F.paused),r.hidden=ge&&!F.paused||J,m.hidden=J||F.paused,ge&&pt(h.firstChild,M.timer>2.28&&M.timer<4.76?"「关在人在。来，接我一刀。」":""),J){if(M.outcome==="victory"){let me=a(".cutaway");me.hidden=M.timer<.34||M.timer>1.18,me.hidden||(me.style.opacity=String(Math.min(Ze((M.timer-.34)/.365),Ze((1.18-M.timer)/.45))))}if(l.hidden&&M.timer>.83){l.hidden=!1;let me=M.outcome==="victory";l.classList.toggle("win",me),pt(a(".summary h2"),me?"孤 城 已 破":"折 戟 孤 城"),pt(a(".summary p"),me?"雨过朔方，军旗入关。":ue?"红金圆阵落下前，闪身避开。":"游龙回扫可破盾，普攻能打落羽箭。"),[cp(M.elapsed),V.frags+" / 15",M.peak,M.parries].forEach((Le,Ne)=>pt(a(".summary dl").children[Ne].lastChild,String(Le)))}return}if(o.hidden)return;ce!==M.wave&&(ce=M.wave,pt(A.firstChild,Kh[M.wave]),pt(A.lastChild,M.wave===1?"破开盾阵，拿下朔方关":M.wave===2?"先斩弓手，再破重盾":"看准攻势，弹反破势")),A.hidden=ue||M.timer>1.96||M.phase!=="fight"||M.attacks>0&&M.wave===1,A.style.opacity=String(Ze((1.96-M.timer)/.52));let be=M.enemies.reduce((me,Le)=>me+(Le.hp>0),0);if(x(V.hp/V.max,Q,ee),f(V.stamina/100,Q,ee),p(V.soul/100,Q,ee),pt(w,V.hp+" / "+V.max),pt(R,String(Math.floor(V.soul))),pt(a(".tally span"),cp(M.elapsed)),pt(a(".tally small"),"击破 "+V.frags),T.hidden=ue||!A.hidden,E.hidden=!ue,pt(T.firstChild,"第"+Dy[M.wave]+"阵"),pt(T.lastChild,Kh[M.wave]+"　余 "+be),M.practice&&(pt(T.firstChild,"演武场"),pt(T.lastChild,"试放万枪　战魂自回")),ue){let me=M.chief;y(me.hp/me.max,Q,ee),b(me.poise/100,Q,ee),E.classList.toggle("enraged",me.rage),E.classList.toggle("broken",me.broken>0),pt(E.querySelector("em"),(me.rage?"狂暴　":"")+Math.ceil(me.hp/me.max*100)+"%"),pt(a(".resist span"),me.broken>0?"已破势":"破势")}_.hidden=V.streak<3,_.hidden||pt(_.firstChild,""+V.streak);let Be=M.chief?.attack,fe=Be&&Be.t<Be.wind;L.hidden=!fe,fe&&(pt(L,Be.id==="slam"?"砸地 · 快闪避":Be.id==="rush"?"冲锋 · 侧闪或弹反":"重劈 · 格挡或弹反"),L.classList.toggle("danger",Be.id==="slam")),C.hidden=!(V.counter>0||M.time<Z||M.phase==="between"),C.hidden||pt(C,M.phase==="between"?ue?"城门已破":"余敌已清":V.counter>0?"弹反成功 · 点普攻反击":j),P.hidden=M.elapsed>7.05||ue||_e.pad||V.action||V.dodge>0,M.practice&&!P.hidden?(pt(P.firstChild,"点万枪再放一次"),pt(P.lastChild,"暂停可返回城楼")):P.hidden||(pt(P.firstChild,K?"左手移动　右手转向":"W A S D　移动"),pt(P.lastChild,K?"按住普攻追击":"按住 J 连击　 Esc 暂停")),a(".wound").style.opacity=String(Math.max(V.flash*2,V.hp<54?.19+.055*Math.sin(4*M.time):0)),re(M),Ae(M)}return{draw:N,show:$,hide:ie,pause:he,event:Pe,root:n,buttons:B,pad:_e,isPaused:()=>F.paused}}function hp(i,e,t,n){let s=navigator.maxTouchPoints>0&&(/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent)||matchMedia("(pointer: coarse)").matches&&navigator.platform==="MacIntel"),r={phone:s,level:0,reason:"full",fps:0,pixels:0,samples:0},a=0,o=0,c=0,l=0,h=3,u=()=>{let x=Math.min(devicePixelRatio||1,r.level?1.5:1.8,Math.sqrt(165e4/(innerWidth*innerHeight)))*(r.level>0?.83:1);n.coverage=r.level===0,i.setPixelRatio(x),i.setSize(innerWidth,innerHeight,!1),r.pixels=i.domElement.width*i.domElement.height};function d(x){r.level=x,r.reason=["full","resolution","shadows","bloom","rain"][x];let f=x<2;i.shadowMap.enabled!==f&&(i.shadowMap.enabled=f,t.moon.castShadow=f,e.traverse(p=>{p.material&&(p.material.needsUpdate=!0)})),n.low=x>=3,t.rain.geometry.setDrawRange(0,x>=4?2460:5e3),u(),h=2,c=l=0}function m(x){if(!(!Number.isFinite(x)||x<=0||x>.5)){if(h>0){h-=x;return}a+=x,o++,!(a<1.8)&&(r.fps=Math.round(o/a),r.samples++,o=0,a=0,s&&(r.fps<(r.level===0?42:28)?(c++,l=0):r.fps>51?(l++,c=0):c=l=0,c>=3&&r.level<4?d(r.level+1):l>=10&&r.level>0&&d(r.level-1)))}}function g(){o=a=c=l=0,h=2}return Object.assign(r,{resize:u,check:m,reset:g})}var sc={score:{gate:{start:3.62,end:29.57},assault:{start:6.78,end:38.78},chief:{start:7.99,end:50.85}},samples:{step:[0,.0605],step2:[.147167,.072],bell:[.305833,.355458],bell2:[.747958,.977625],smash:[1.81225,.173583],ring:[2.0725,.249083],clang:[2.40825,.223833],snap:[2.71875,.168292],punch:[2.973708,.355375],glass:[3.41575,.269125],thud:[3.771542,.340042],latch:[4.19825,.161833],creak:[4.44675,.70525],close:[5.238667,.421917],swing:[5.74725,.336208],wind:[6.170125,.314083],flap:[6.570875,.375792],draw:[7.033333,.338708],chop:[7.458708,.198375],bow:[7.74375,.201542]}};var $h={music:.22,effects:.66},Uy=i=>globalThis.assetUrl?.(i)??i;function up(){let i,e,t,n,s,r="gate",a=!1,o=!1,c=!0,l=0,h=0,u=new Map,d=new Map,m=new Map,g=[],x=(_,A)=>{let C=i.createGain();return C.gain.value=A,C.connect(_),C},f=(_,A,C)=>{let P=i.currentTime;_.gain.cancelScheduledValues(P),_.gain.setValueAtTime(_.gain.value,P),_.gain.linearRampToValueAtTime(A,P+C)};function p(_){if(!u.has(_)){let A=fetch(Uy("assets/audio/"+_+".mp3")).then(C=>{if(!C.ok)throw Error("audio");return C.arrayBuffer()}).then(C=>i.decodeAudioData(C)).then(C=>(d.set(_,C),C)).catch(()=>(c=!1,null));u.set(_,A)}return u.get(_)}function y(_,A){_.onended=()=>{_.disconnect(),A.disconnect()}}async function b(_){if(r=_,!i||a||_===s?.id)return;let A=await p(_);if(!A||r!==_||s?.id===_||a)return;let C=i.createBufferSource(),P=x(n,0);C.buffer=A,C.loop=!0,C.loopStart=sc.score[_].start,C.loopEnd=Math.min(sc.score[_].end,A.duration),C.connect(P),y(C,P),C.start(),f(P,1,.78),s&&(f(s.g,0,.61),s.s.stop(i.currentTime+.65)),s={s:C,g:P,id:_}}function v(){if(a)return;let _=window.AudioContext||window.webkitAudioContext;if(!_){c=!1;return}try{if(!i){i=new _({latencyHint:"interactive"});let A=i.createDynamicsCompressor();A.threshold.value=-5,A.knee.value=8,A.ratio.value=10,A.attack.value=.002,A.release.value=.112,A.connect(i.destination),e=x(A,.88),n=x(e,$h.music),t=x(e,$h.effects),p("effects"),b(r)}!document.hidden&&i.state!=="running"&&i.resume().catch(()=>{})}catch{c=!1}}function S(_,A=1,C=1,P=0){if(!i||a||document.hidden||o)return;let L=d.get("effects");if(!L)return;let B=i.currentTime,U=B+P;if(Math.abs(U-(m.get(_)??-10))<.043)return;m.set(_,U);let[z,G]=sc.samples[_],F=i.createBufferSource(),q=x(t,A);F.buffer=L,F.playbackRate.value=C,F.connect(q),y(F,q),F.start(U,z,G),g.push({name:_,at:U,rate:C,vol:A}),g.length>64&&g.shift()}function w(_){o=_,i&&f(e,a?0:o?.17:.88,.12)}function R(){return a=!a,a||(v(),b(r)),w(o),a}document.addEventListener("visibilitychange",()=>{i&&(document.hidden?i.suspend().catch(()=>{}):a||i.resume().catch(()=>{}))});function E(_,A){switch(_){case"chapter":b(A.n===3?"chief":"assault"),l=0;break;case"gate":b("chief"),S("latch",.68,.65);break;case"open":S("creak",.65,.52),S("close",.83,.46,.04),S("thud",.61,.51,.17);break;case"rage":S("bell2",.74,.61),S("smash",.67,.54,.07);break;case"defeat":case"victory":S(_==="victory"?"bell2":"thud",.77,_==="victory"?.93:.53),b("gate");break;case"start":A.id==="storm"&&(S("draw",.57,.63),S("wind",.39,.5,.26));break;case"swing":S(A.a.id==="wheel"?"flap":"swing",.46,A.a.id==="stab"?1.24:A.a.id==="wheel"?.73:1);break;case"impact":A.a.id==="storm"&&(S("close",.66,.51),S("smash",.63,.58,.094),S("thud",.57,.45,.13));break;case"foeSwing":A.a.id==="slam"?(S("thud",.75,.43),S("snap",.52,.59)):S("wind",.48,.78);break;case"hit":S(A.shield?"clang":"chop",.52,A.shield?.93:1.02),S("punch",.42,.72),A.shatter&&S("snap",.64,.86);break;case"shatter":S("snap",.61,1.48);break;case"hurt":S("punch",.68,.87),S("flap",.42,.73);break;case"release":S("bow",.45,1.13);break;case"block":S("clang",.83,.81),S("ring",.54,.75);break;case"parry":S("ring",1,1.02),S("bell2",.89,1.43,.014),S("glass",.51,1.04,.022);break;case"broken":S("smash",.79,.69),S("glass",.59,.83);break;case"perfect":S("ring",.48,.7);break;case"blink":case"dodge":S("wind",.57,_==="blink"?1.47:1);break;case"chime":{let C={seal:1.42,crystal:1.19,jade:.96}[A.loot.kind];S("bell",.6,C),S("bell2",A.loot.kind==="seal"?.55:.32,C*.79,.043);break}case"collect":S("glass",.34,1.48);break}}function T(_){let A=_.p.stride;A-l>=1.3&&_.phase==="fight"&&(S(h++%2?"step":"step2",.22,.94+h%4*.045),l=A)}return{unlock:v,toggle:R,pause:w,score:b,play:S,event:E,update:T,history:g,decoded:d,pending:u,values:$h,get muted(){return a},get track(){return s?.id},get state(){return i?.state||"idle"},get available(){return c}}}var dp=Gt.clamp;function fp(i,e,t){let n={value:new Je},s=t.material;function r(b){let v=b.onBeforeCompile,S=b.customProgramCacheKey();b.onBeforeCompile=function(w,R){v.call(this,w,R),w.uniforms.silkWind=n,w.vertexShader=`uniform vec4 silkWind;
`+w.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
    float fall=1.-smoothstep(.21,.765,position.y);
    float back=-position.x-.034-fall*.031;
    float mask=smoothstep(.002,.042,back)*fall*smoothstep(.119,.178,position.y);
    float flutter=sin(silkWind.x*4.7-fall*7.3+position.z*15.);
    float ripple=sin(silkWind.x*7.4-fall*8.+position.z*46.);
    transformed.z+=mask*(silkWind.z+.014*flutter+.006*ripple);
    transformed.x-=mask*(.023+silkWind.y*.089+.015*flutter+.013*ripple);
    transformed.y+=mask*mask*(.008+silkWind.y*.043+.013*flutter+.007*ripple+abs(silkWind.z)*.29);
   `)},b.customProgramCacheKey=()=>S+"-silk"}r(s),t.customDepthMaterial=new Zr({depthPacking:Oh}),r(t.customDepthMaterial);let a=21,o=new Qe,c=new ut(new Float32Array((a+1)*4*3),3),l=[],h=[];for(let b=0;b<2;b++)for(let v=0;v<=a;v++){let S=b*(a+1)*2+v*2;l.push(v/a,0,v/a,1),v&&h.push(S-2,S-1,S,S-1,S+1,S)}o.setAttribute("position",c.setUsage(zn)),o.setAttribute("uv",new ze(l,2)),o.setIndex(h);let u=new Ie(o,new $e({side:vt,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
  float edge=1.-smoothstep(.01,.08,min(v.y,1.-v.y));
  float p=sin(11.*v.x+2.*v.y)*.49+.5;
  vec3 silk=mix(vec3(.006,.012,.072),vec3(.075,.12,.54),p*p);
  gl_FragColor=vec4(silk+edge*vec3(.13,.21,.38),1.);}`}));u.frustumCulled=!1,i.add(u),u.visible=!1;let d=new O,m=e.Head,g=0,x=0,f=-1;function p(){u.visible=!1,n.value.set(0,0,0,0),f=-1,g=x=0}function y(b,v,S,w,R=!1){let E=b===f,T=R?.84:dp(S,0,1),_=E?0:f<0||b<f?1:1-Math.exp(-Math.min(.075,v)*10);g+=(T-g)*_,x+=(dp(-w*.021,-.091,.091)-x)*_,f=b;let A=(R?1:.51)*(.043+.018*Math.sin(b*2.4))*-Math.cos(i.rotation.y)+x;n.value.set(b,R?.35:g,A,0),u.visible=!0,d.set(0,0,0),m.getWorldPosition(d),i.worldToLocal(d),d.y+=.132,d.z-=.062;let C=i.rotation.y,P=R?-.47:Math.cos(C)*.72+x*1.7,L=R?-1.15:-Math.sin(C)*.69-.66-g*.54,B=Math.hypot(P,L)||1;for(let U=0;U<2;U++)for(let z=0;z<=a;z++){let G=U*(a+1)*2+z*2,F=z/a,q=F*8.1-b*4.12+U*.94,K=F*(R?.92:.77)*(U?.81:1),oe=d.x+(P/B*K+F*.084*Math.cos(q)+x*F*F*1.42),_e=d.y-.038-F*(R?.124:.3-g*.173)+F*(.091*Math.sin(q)+.042*Math.cos(b*3.24+U)),D=d.z-.064-Math.max(0,-L/B)*K+F*.087*Math.sin(q+.86),H=(U?.016:.027)*(1-.87*F*F),j=.7*Math.sin(q-.36);c.setXYZ(G,oe-H*j,_e-H*(1-j*j),D-H*j),c.setXYZ(G+1,oe+H*j,_e+H*(1-j*j),D+H*j)}c.needsUpdate=!0}return{mesh:u,update:y,reset:p}}function pa(i,e=.42){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=function(s,r){t.call(this,s,r),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 reflDir=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float strip=pow(max(.0,1.-abs(reflDir.y-.28)),mix(28.,5.,roughnessFactor));
    float sideBand=pow(max(.0,1.-abs(reflDir.x+.6)),mix(34.,5.,roughnessFactor));
    float fres=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    vec3 reflection=mix(vec3(.085,.113,.169),vec3(.43,.68,1.),smoothstep(-.15,.77,reflDir.y));
    reflection+=vec3(.64,.83,1.)*strip*.67+vec3(.89,.56,.29)*sideBand;
    outgoingLight+=reflection*(metalnessFactor*diffuseColor.rgb+(.18*fres+.036)*(1.-roughnessFactor))*${e.toFixed(3)};
    #include <opaque_fragment>`)},i.customProgramCacheKey=()=>n+"-sky"+e,i}var pp={list:[0,1,2,4,17,20,21,24,25,26,27,28,35,36,48,49,50,51,53,55,56,57,58,62,66,67,68,72,73,75,76,77,78,82,83,84,85,86,90,91,92,93,94,99,103,104,105,107,108,113,115,123,124,125,126,127,133,134,135,136,137,138,148,149,150,151,163,164,170,171,173,174,176,177,178,179,181,182,183,184,190,200,201,202,210,211,212,213,214,217,218,219,220,221,222,225,227,231,232,233,251,252,253,254,255,261,262,263,268,269,273,274,298,301,302,305,306,309,310,311,312,315,316,329,330,339,340,341,342,345,346,348,349,353,355,356,384,385,396,397,401,402,426,429,430,439,440,443,444,474,481,483,484,512,513,524,525,529,530,571,572,642,652,765,766,767,769,770,771,772,831,832,893,894,895,897,898,899,959,960,1022,1023,1150,1151,1406,1407,1412,1413,1534,1535,1540,1541,1664,1668,1669,1790,1792,1796,1797,1925,2176,2431,2559,2560,2688,2816,3179,3180,3198,3199,3306,3307,3308,3309,3310,3326,3327,3434,3435,3436,3437,3438,3562,3563,3564,3565,3566,3587,3712,3714,3715,3841,3842,3843,3844,3845,3967,3972,3973,3974,4094,4095,4096,4101,4102,4222,4223,4224,4225,4229,4230,4231,4232,4352,4353,4354,4357,4358,4479,4480,4481,4608,4609,5248,5249,5373,5374,5375,5376,5501,5502,5503,5886,5887,5890,5891,6018,6019,6020,6131,6132,6133,6146,6147,6148,6259,6260,6261,6267,6268,6274,6275,6276,6386,6387,6388,6389,6390,6394,6395,6396,6397,6398,6399,6514,6515,6516,6517,6518,6521,6522,6523,6524,6525,6526,6527,6529,6530,6643,6644,6645,6646,6649,6650,6651,6652,6656,6657,6658,6771,6772,6773,6774,6778,6779,6780,6783,6784,6785,6786,6900,6901,6902,6909,6910,6911,7037,7038,7039,7165,7166,7293,7294,7423,7424,7425,7426,7551,7552,7553,7680,7681,7807,7808,7809,7934,7935,7936,7937,7938,8061,8062,8063,8064,8065,8066,8070,8071,8189,8190,8191,8192,8193,8194,8198,8199,8314,8315,8316,8317,8318,8320,8321,8322,8448,8575,8703,8832,8960,8961,8962,8963,9089,9090,9213,9214,9216,9217,9218,9341,9342,9343,9344,9345,9356,9357,9358,9359,9471,9472,9473,9485,9486,9487,9597,9598,9599,9600,9725,9726,9731,9732,9854,9855,9859,9860,9981,9982,9983,10110,10113,10114,10241,10242,10243,10366,10367,10369,10370,10371,10372,10496,10497,10498,10499,10500,10501,10623,10624,10625,10626,10627,10628,10629,10749,10750,10752,10754,10755,10756,10757,10880,10882,10883,10884,11136,11137,11271,11272,11273,11274,11391,11392,11393,11399,11400,11401,11402,11519,11520,11521,11527,11528,11529,11530,11648,11649,11657,11658,11775,11902,11903,12029,12030,12031,12032,12033,12034,12035,12155,12156,12157,12158,12159,12284,12285,12286,12413,12414,12541,12542,12673,12674,12802,12803,12804,12927,12930,12931,12932,13055,13058,13059,13060,13184,13186,13187,13188,13558,13559,13564,13565,13566,13684,13685,13686,13687,13692,13693,13694,13812,13813,13814,13815,13820,13821,13822,13940,13941,13942,13943,13949,13950,13989,13990,14027,14028,14029,14030,14069,14070,14071,14116,14117,14118,14119,14154,14155,14156,14157,14197,14198,14199,14208,14209,14210,14211,14244,14245,14246,14247,14301,14326,14336,14337,14338,14339,14373,14374,14375,14417,14418,14419,14420,14421,14429,14465,14466,14545,14546,14547,14548,14549,14593,14594,14673,14674,14675,14676,14677,14721,14722,14801,14802,14803,14804,14805,14849,14850,14928,14929,14930,14931,14932,14933,14977,14978,15056,15057,15058,15059,15060,15061,15074,15075,15076,15104,15184,15185,15186,15187,15188,15201,15202,15203,15204,15232,15328,15329,15330,15331,15332,15357,15358,15359,15360,15456,15457,15458,15459,15460,15486,15487,15488,15489,15566,15567,15568,15584,15585,15586,15587,15588,15616,15617,15693,15694,15695,15696,15714,15715,15716,15799,15809,15810,15811,15812,15813,15821,15822,15823,15857,15858,15871,15891,15892,15926,15927,15928,15937,15938,15939,15940,15941,15958,15959,15963,15965,15966,15978,15979,15985,15986,15987,15988,15995,15996,15997,15998,15999,16019,16020,16021,16022,16055,16056,16068,16069,16070,16086,16087,16091,16092,16093,16094,16105,16106,16107,16113,16114,16115,16116,16122,16123,16124,16125,16126,16127,16129,16130,16132,16133,16134,16135,16136,16137,16138,16142,16143,16144,16147,16148,16149,16150,16151,16156,16157,16161,16162,16164,16165,16168,16173,16174,16175,16176,16177,16179,16180,16182,16183,16185,16191,16192,16197,16198,16205,16206,16214,16215,16217,16218,16219,16220,16222,16230,16235,16236,16237,16239,16242,16243,16244,16245,16247,16248,16249,16250,16251,16252,16255,16257,16258,16262,16263,16264,16265,16266,16270,16271,16272,16273,16274,16277,16278,16279,16280,16281,16282,16283,16284,16285,16286,16289,16290,16292,16293,16296,16301,16302,16303,16304,16305,16307,16308,16309,16310,16313,16314,16316,16317,16319,16320,16328,16334,16336,16338,16343,16345,16346,16352,16353,16355,16358,16363,16364,16365,16367,16370,16371,16372,16373,16374,16375,16376,16379,16380],n:128,size:2160,cols:30,pad:4,tile:64,step:72};var{list:ky,n:xr,cols:mp,size:eu,pad:Ny,step:Fy,tile:tu}=pp,gp=new Uint8Array(xr*xr*4);ky.forEach((i,e)=>gp.set([e%mp,Math.floor(e/mp),255,255],i*4));var xp=new ir(gp,xr,xr);xp.needsUpdate=!0;var bp={value:null},vp={value:0},nu;function yp(){return nu||(nu=new rn().loadAsync("assets/tex/jade.webp").then(i=>(i.flipY=!1,i.colorSpace=bt,i.anisotropy=2,bp.value=i,vp.value=1,i))),nu}function _p(i){Object.assign(i.uniforms,{jade:bp,locator:{value:xp},available:vp}),i.vertexShader=`varying vec3 original;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 original=position;`),i.fragmentShader=`varying vec3 original;uniform sampler2D locator,jade;uniform float available;
`+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float faceBox=smoothstep(.788,.814,original.y)*(1.-smoothstep(.908,.923,original.y))*smoothstep(.015,.046,original.x)*(1.-smoothstep(.044,.055,abs(original.z)));
 if(available>.5&&faceBox>.001&&length(vViewPosition)<4.7){
  vec2 p=vMapUv*${xr}.;
  vec3 cell=texture2D(locator,(floor(p)+.5)/${xr}.).rgb;
  vec2 coord=(floor(cell.xy*255.+.5)*${Fy}.+vec2(${Ny}.)+fract(p)*${tu}.)/${eu}.;
  float detail=1.-smoothstep(1.35,4.7,length(vViewPosition));
  vec3 hdColor=textureGrad(jade,coord,dFdx(p)*${tu}./${eu}.,dFdy(p)*${tu}./${eu}.).rgb;
  diffuseColor.rgb=mix(diffuseColor.rgb,hdColor,cell.z*faceBox*detail);
 }
 float skinMask=faceBox*smoothstep(.028,.108,diffuseColor.r-diffuseColor.b);
 `).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor*=1.-skinMask;
 roughnessFactor=mix(roughnessFactor,.78,skinMask);`).replace("#include <normal_fragment_maps>",`vec3 oldNormal=normal;
 #include <normal_fragment_maps>
 normal=normalize(mix(normal,oldNormal,.93*skinMask));`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(1.11,1.04,1.0),.46*skinMask);
 #include <opaque_fragment>`)}function rc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Qe,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Mp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let m=[];for(let x=0;x<a[h].length;++x)m.push(a[h][x][d]);let g=Mp(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Mp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new ut(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,m=h.count;d<m;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function iu(i,e){if(e===Of)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ca||e===Xo){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ca)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ac=class extends bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Su(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Xi.extractUrlBase(e);a=Xi.resolveURL(l,this.path)}else a=Xi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new aa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ep){try{a[et.KHR_BINARY_GLTF]=new Tu(e)}catch(u){s&&s(u);return}r=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Lu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:a[u]=new cu;break;case et.KHR_DRACO_MESH_COMPRESSION:a[u]=new Au(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[u]=new Eu;break;case et.KHR_MESH_QUANTIZATION:a[u]=new Ru;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Oy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ou=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Fe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Kt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ur(h),l.distance=u;break;case"spot":l=new zo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Mi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},cu=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let s=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Kt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,bt))}return Promise.all(s)}},lu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},hu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(o,o)}return Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},du=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Kt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,bt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(o[0],o[1],o[2],Kt),Promise.all(r)}},gu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},xu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(o[0],o[1],o[2],Kt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,bt)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},vu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},_u=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Mu=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},wu=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(m),h,u,d,s.mode,s.filter),m})})}else return null}},Su=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Tn.TRIANGLES&&l.mode!==Tn.TRIANGLE_STRIP&&l.mode!==Tn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,m=[];for(let g of u){let x=new We,f=new O,p=new gt,y=new O(1,1,1),b=new zi(g.geometry,g.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&y.fromBufferAttribute(c.SCALE,v),b.setMatrixAt(v,x.compose(f,p,y));for(let v in c)if(v==="_COLOR_0"){let S=c[v];b.instanceColor=new di(S.array,S.itemSize,S.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);dt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),m.push(b)}return h.isGroup?(h.clear(),h.add(...m),h):m[0]}))}},Ep="glTF",ma=12,wp={JSON:1313821514,BIN:5130562},Tu=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ma),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ep)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ma,r=new DataView(e,ma),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===wp.JSON){let l=new Uint8Array(e,ma+a,o);this.content=n.decode(l)}else if(c===wp.BIN){let l=ma+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Au=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Pu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Pu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],m=br[d.componentType];l[u]=m.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(m){for(let g in m.attributes){let x=m.attributes[g],f=c[g];f!==void 0&&(x.normalized=f)}u(m)},o,l,Kt,d)})})}},Eu=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ru=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},oc=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,m=d*u,g=e*l,x=g-l,f=-2*m+3*d,p=m-d,y=1-f,b=p-d+u;for(let v=0;v!==o;v++){let S=a[x+v+o],w=a[x+v+c]*h,R=a[g+v+o],E=a[g+v]*h;r[v]=y*S+b*w+f*R+p*E}return r}},By=new gt,Cu=class extends oc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return By.fromArray(r).normalize().toArray(r),r}},Tn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sp={9728:jt,9729:Ht,9984:Ch,9985:zr,9986:Ns,9987:Gn},Tp={33071:oi,33648:Xr,10497:qn},su={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zy={CUBICSPLINE:void 0,LINEAR:Zs,STEP:Ks},ru={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wn})),i.DefaultMaterial}function ds(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Hy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Gy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Wy(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+au(t.attributes):e=i.indices+":"+au(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+au(i.targets[n]);return e}function au(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Iu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Xy=new We,Lu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Oy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new rn(this.options.manager):this.textureLoader=new Ho(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new aa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ds(r,o,s),Mi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Xi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=su[s.type],o=br[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new ut(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=su[s.type],l=br[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,f;if(m&&m!==u){let p=Math.floor(d/m),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(y);b||(x=new l(o,p*m,s.count*m/h),b=new Jr(x,m/h),t.cache.add(y,b)),f=new Qr(b,c,d%m/h,g)}else o===null?x=new l(s.count*c):x=new l(o,d,s.count*c),f=new ut(x,c,g);if(s.sparse!==void 0){let p=su.SCALAR,y=br[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,S=new y(a[1],b,s.sparse.count*p),w=new l(a[2],v,s.sparse.count*c);o!==null&&(f=new ut(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let R=0,E=S.length;R<E;R++){let T=S[R];if(f.setX(T,w[R*c]),c>=2&&f.setY(T,w[R*c+1]),c>=3&&f.setZ(T,w[R*c+2]),c>=4&&f.setW(T,w[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Sp[d.magFilter]||Ht,h.minFilter=Sp[d.minFilter]||Gn,h.wrapS=Tp[d.wrapS]||qn,h.wrapT=Tp[d.wrapT]||qn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==jt&&h.minFilter!==Ht,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,m){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let f=new Ft(x);f.needsUpdate=!0,d(f)}),t.load(Xi.resolveURL(u,r.path),g,void 0,m)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Mi(u,a),u.userData.mimeType=a.mimeType||qy(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ea,fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ls,fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return wt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){let u=s[et.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Fe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Kt),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,bt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=vt);let h=r.alphaMode||ru.OPAQUE;if(h===ru.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ru.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ot&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ot&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ot){let u=r.emissiveFactor;o.emissive=new Fe().setRGB(u[0],u[1],u[2],Kt)}return r.emissiveTexture!==void 0&&a!==Ot&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,bt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ds(s,u,r),u})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Ap(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Wy(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Ap(new Qe,l,t),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Vy(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let m=0,g=h.length;m<g;m++){let x=h[m],f=a[m],p,y=l[m];if(f.mode===Tn.TRIANGLES||f.mode===Tn.TRIANGLE_STRIP||f.mode===Tn.TRIANGLE_FAN||f.mode===void 0)p=r.isSkinnedMesh===!0?new So(x,y):new Ie(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),f.mode===Tn.TRIANGLE_STRIP?p.geometry=iu(p.geometry,Xo):f.mode===Tn.TRIANGLE_FAN&&(p.geometry=iu(p.geometry,ca));else if(f.mode===Tn.LINES)p=new Vi(x,y);else if(f.mode===Tn.LINE_STRIP)p=new sr(x,y);else if(f.mode===Tn.LINE_LOOP)p=new Ro(x,y);else if(f.mode===Tn.POINTS)p=new Hi(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(p.geometry.morphAttributes).length>0&&Gy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Mi(p,r),f.extensions&&ds(s,p,f),t.assignFinalMaterial(p),u.push(p)}for(let m=0,g=u.length;m<g;m++)t.associations.set(u[m],{meshes:e,primitives:m});if(u.length===1)return r.extensions&&ds(s,u[0],r),u[0];let d=new it;r.extensions&&ds(s,d,r),t.associations.set(d,{meshes:e});for(let m=0,g=u.length;m<g;m++)d.add(u[m]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Pt(Gt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new tr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new We;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new To(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let m=s.channels[u],g=s.samplers[m.sampler],x=m.target,f=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],m=u[1],g=u[2],x=u[3],f=u[4],p=[];for(let y=0,b=d.length;y<b;y++){let v=d[y],S=m[y],w=g[y],R=x[y],E=f[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let T=n._createAnimationTracks(v,S,w,R,E);if(T)for(let _=0;_<T.length;_++)p.push(T[_])}return new cr(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(m){m.isSkinnedMesh&&m.bind(d,Xy)});for(let m=0,g=u.length;m<g;m++)h.add(u[m]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new $r:l.length>1?h=new it:l.length===1?h=l[0]:h=new dt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Mi(h,r),r.extensions&&ds(n,h,r),r.matrix!==void 0){let u=new We;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new it;n.name&&(r.name=s.createUniqueName(n.name)),Mi(r,n),n.extensions&&ds(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,m]of s.associations)(d instanceof fn||d instanceof Ft)&&u.set(d,m);return h.traverse(d=>{let m=s.associations.get(d);m!=null&&u.set(d,m)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Yi[r.path]===Yi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Yi[r.path]){case Yi.weights:l=mi;break;case Yi.rotation:l=gi;break;case Yi.position:case Yi.scale:l=xi;break;default:n.itemSize===1?l=mi:l=xi;break}let h=s.interpolation!==void 0?zy[s.interpolation]:Zs,u=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){let g=new l(c[d]+"."+Yi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Iu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gi?Cu:oc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function jy(i,e,t){let n=e.attributes,s=new Mn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),o.normalized){let h=Iu(br[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new O,c=new O;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],m=d.min,g=d.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),d.normalized){let x=Iu(br[d.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new dn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Ap(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Pu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return tt.workingColorSpace!==Kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Mi(i,e),jy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Hy(i,e.targets,t):i})}var Rp=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,a=WebAssembly.instantiate(o(s),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),b=0;b<p.length;++b){var v=p.charCodeAt(b);y[b]=v>96?v-97:v>64?v-39:v+4}for(var S=0,b=0;b<p.length;++b)y[S++]=y[b]<60?n[y[b]]:(y[b]-60)*64+y[++b];return y.buffer.slice(0,S)}function c(p,y,b,v,S,w){var R=r.exports.sbrk,E=b+3&-4,T=R(E*v),_=R(S.length),A=new Uint8Array(r.exports.memory.buffer);A.set(S,_);var C=p(T,b,v,_,S.length);if(C==0&&w&&w(T,E,v),y.set(A.subarray(T,T+b*v)),R(T-R(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function m(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(b){var v=b.data;y.pending-=v.count,y.requests[v.id][v.action](v.value),delete y.requests[v.id]},y}function g(p){for(var y="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+f.toString(),b=new Blob([y],{type:"text/javascript"}),v=URL.createObjectURL(b),S=0;S<p;++S)u[S]=m(v);URL.revokeObjectURL(v)}function x(p,y,b,v,S){for(var w=u[0],R=1;R<u.length;++R)u[R].pending<w.pending&&(w=u[R]);return new Promise(function(E,T){var _=new Uint8Array(b),A=d++;w.pending+=p,w.requests[A]={resolve:E,reject:T},w.object.postMessage({id:A,count:p,size:y,source:_,mode:v,filter:S},[_.buffer])})}function f(p){a.then(function(){var y=p.data;try{var b=new Uint8Array(y.count*y.size);c(r.exports[y.mode],b,y.count,y.size,y.source,r.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:b},[b.buffer])}catch(v){self.postMessage({id:y.id,count:y.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,y,b,v,S){c(r.exports.meshopt_decodeVertexBuffer,p,y,b,v,r.exports[l[S]])},decodeIndexBuffer:function(p,y,b,v){c(r.exports.meshopt_decodeIndexBuffer,p,y,b,v)},decodeIndexSequence:function(p,y,b,v){c(r.exports.meshopt_decodeIndexSequence,p,y,b,v)},decodeGltfBuffer:function(p,y,b,v,S,w){c(r.exports[h[S]],p,y,b,v,r.exports[l[w]])},decodeGltfBufferAsync:function(p,y,b,v,S){return u.length>0?x(p,y,b,h[v],l[S]):a.then(function(){var w=new Uint8Array(p*y);return c(r.exports[h[v]],w,p,y,b,r.exports[l[S]]),w})}}})();function Cp(i){let e=new Map,t=new Map,n=i.clone();return Pp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Pp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Pp(i.children[n],e.children[n],t)}var Ip=["Idle","Walk","Run","Guard","Draw","Thrust","DragonLance","Slash","Hurt"],Lp={Idle:"静立",Walk:"行走",Run:"奔袭",Guard:"持枪戒备",Draw:"拔枪",Thrust:"疾风突刺",DragonLance:"龙胆穿阵",Slash:"挥斩",Hurt:"受击"},Yy=new ac().setMeshoptDecoder(Rp);async function Du(i){let e=await Yy.loadAsync("assets/models/"+i+".glb");for(let t of e.animations)t.tracks=t.tracks.filter(n=>!n.name.endsWith(".scale"));return e.animations.sort((t,n)=>Ip.indexOf(t.name)-Ip.indexOf(n.name)),e}var ga=()=>new O;function Ky(i,e){let t=i.clone();return t.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=.38+.62*roughnessFactor;`).replace("#include <opaque_fragment>","outgoingLight=mix(outgoingLight,diffuseColor.rgb*"+(e?"1.06,.28":"1.28,.31")+`);
#include <opaque_fragment>`),e&&_p(n)},t.customProgramCacheKey=()=>e?"whitejade":"iron",pa(t,e?.29:.62)}function cc(i,e="zhao"){let t=new it,n=Cp(i.scene);t.add(n);let s=new Go(n),r={},a={},o={},c=e==="zhao",l,h={value:1},u={value:0};n.traverse(F=>{F.isBone&&(r[F.name.replace(/^mixamorig\d*[:_]?/i,"")]=F),F.isMesh&&(F.castShadow=!0,F.frustumCulled=!1,F.receiveShadow=!1),F.isSkinnedMesh?(l=F,F.material=Ky(F.material,c)):F.isMesh&&(F.material=pa(F.material.clone(),.62),F.material.name==="Cinnabar"&&(F.material.emissive.setRGB(.11,.006,.005),F.material.color.setRGB(.52,.012,.008)))}),c&&n.traverse(F=>{if(!F.isMesh||!F.material)return;let q=F.material,K=q.onBeforeCompile,oe=q.customProgramCacheKey();q.onBeforeCompile=function(_e,D){K.call(this,_e,D),_e.uniforms.entryAlpha=h,_e.uniforms.aura=u,_e.fragmentShader=`uniform float aura;
`+_e.fragmentShader.replace("#include <opaque_fragment>",`
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.1);
    float field=smoothstep(.0,.10,aura);
    float silver=max(0.,dot(normal,vec3(-.801,.586,.119)));
    float lantern=max(0.,dot(normal,vec3(.893,.419,.16)));
    outgoingLight+=aura*(vec3(.094,.42,.88)*(.029+.31*rim)+diffuseColor.rgb*vec3(.44,.53,.67));
    outgoingLight+=field*rim*(.08+.84*min(.85,diffuseColor.g))*(silver*vec3(.099,.158,.205)+lantern*vec3(.081,.046,.028));
    #include <opaque_fragment>
    // Mark visible hero fragments in the unused offscreen alpha channel.
    // Never affect transparent scene objects or the studio view.
    #ifdef OPAQUE
     gl_FragColor.a=1.-field;
    #endif
   `),_e.fragmentShader=`uniform float entryAlpha;
`+_e.fragmentShader.replace("#include <clipping_planes_fragment>",`
    #include <clipping_planes_fragment>
    if(entryAlpha<.999 && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))>entryAlpha)discard;
   `)},q.customProgramCacheKey=()=>oe+"-mist"});for(let F of i.animations){let q=s.clipAction(F);q.play(),q.paused=!0,q.setEffectiveWeight(0),a[F.name]=q,o[F.name]=F.duration}let d=n.getObjectByName("DragonLance"),m=n.getObjectByName("GripR"),g=n.getObjectByName("BackSocket"),x=(F,q=ga())=>r[F].getWorldPosition(q),f=x("RightUpLeg").sub(x("LeftUpLeg")).normalize(),p=new O(0,1,0).cross(f).normalize(),y=Math.atan2(p.x,p.z);Math.abs(y)>.001&&(n.rotation.y-=y),t.updateMatrixWorld(!0),c||(n.position.y+=e==="chief"?.033:.015);let b=c?new dt:null;c&&(r.Head.add(b),b.position.copy(r.Head.worldToLocal(x("Head").add(new O(0,.087,.064)))));let v="auto",S=[];if(c){let F=a.Guard;F.time=.37,F.setEffectiveWeight(1),s.update(0);for(let[q,K]of[...Object.entries(r),["DragonLance",d]])/(Shoulder|Arm|Hand|DragonLance)/.test(q)&&S.push({node:K,p:K.position.clone(),q:K.quaternion.clone(),prev:ga(),rot:new gt});F.setEffectiveWeight(0)}let w=!1;function R(F=1){if(!w)for(let q of S)q.prev.copy(q.node.position),q.rot.copy(q.node.quaternion);for(let q of S)q.node.position.lerp(q.p,F),q.node.quaternion.slerp(q.q,F);w=!0}function E(...F){if(w){for(let q of S)q.node.position.copy(q.prev),q.node.quaternion.copy(q.rot);w=!1}d&&d.parent!==m&&m.add(d);for(let q of Object.values(a))q.setEffectiveWeight(0);for(let[q,K,oe=1,_e=!0]of F){let D=a[q],H=o[q];if(!D)throw Error("missing animation "+q);D.time=_e?(K%H+H)%H:Math.min(K,H-1e-5),D.setEffectiveWeight(oe)}if(s.update(0),d){let q=F.every(([K,,oe=1])=>oe<1e-5||["Idle","Run","Walk","Hurt"].includes(K));v==="back"||v==="auto"&&q?(g.add(d),d.position.set(0,0,0),d.quaternion.identity()):v==="hand"&&(q||F.some(([K])=>K==="Walk"||K==="Run"))&&R()}t.updateMatrixWorld(!0)}let T={value:new Je},_={value:new Je},A={value:ga()},C=new Ie(new rt(2.7,2.7),new $e({uniforms:{left:T,rightFoot:_,grounded:A},vertexShader:`varying vec2 st,world;
   void main(){
    st=position.xy;vec4 q=modelMatrix*vec4(position,1.);q.y=.019;
    world=q.xz;gl_Position=projectionMatrix*viewMatrix*q;
   }`,fragmentShader:`varying vec2 st,world;uniform vec4 left,rightFoot;uniform vec3 grounded;
   float stepShade(vec4 a){
    vec2 d=a.zw-a.xy,p=world-a.xy;
    float along=clamp(dot(p,d)/max(.0001,dot(d,d)),-.21,1.22);
    float r=length(p-along*d);
    return .86*(1.-smoothstep(.027,.183,r))+.12*(1.-smoothstep(.11,.32,r));
   }
   void main(){
    float ink=stepShade(left)*grounded.x+stepShade(rightFoot)*grounded.y;
    float general=1.-smoothstep(.04,1.,length(st*vec2(1.2,1.61)));
    gl_FragColor=vec4(.001,.003,.011,1.-(1.-min(.93,ink))*(1.-.52*general*grounded.z));
   }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})),P=ga(),L=ga();function B(F,q){return P.setFromMatrixPosition(r[F+"Foot"].matrixWorld),L.setFromMatrixPosition((r[F+"ToeBase"]||r[F+"Foot"]).matrixWorld),q.value.set(P.x,P.z,L.x,L.z),1-Gt.smoothstep(L.y,.057,.205)}C.onBeforeRender=()=>{A.value.set(B("Left",T),B("Right",_),1-.68*Gt.smoothstep(t.position.y,.06,.71))},C.rotation.x=-Math.PI/2,C.position.y=.022,t.add(C);function U(F=1.55){return d.localToWorld(new O(0,F,0))}function z(F){v=F}let G=c?fp(t,r,l):null;return{root:t,model:n,silk:G,reveal:h,aura:u,bones:r,actions:a,body:l,point:x,pose:E,duration:o,spear:d,grip:m,back:g,tip:U,equip:z,yaw:y,ray:b,shadow:C}}var Et=(...i)=>new O(...i),wi=()=>new gt,Ki=Et(0,1,0),an=i=>i.getWorldPosition(Et()),An=i=>i.getWorldQuaternion(wi()),Uu=(i,e)=>wi().setFromUnitVectors(i.normalize(),e.normalize());function Yn(i,e){i.quaternion.copy(An(i.parent).invert().multiply(e))}function vr(i,e){Yn(i,e.clone().multiply(An(i)))}function ku(i,e){if(Math.abs(e)<.001)return;let t=An(i.Spine);vr(i.Hips,wi().setFromAxisAngle(Ki,e)),Yn(i.Spine,t)}function xa(i,e,t,n,s){let r=an(i),a=an(e),o=an(t),c=a.distanceTo(r),l=o.distanceTo(a),h=n.clone().sub(r),u=Gt.clamp(h.length(),Math.abs(c-l)+.001,c+l-.001);h.normalize();let d=(u*u+c*c-l*l)/(2*u),m=Math.sqrt(Math.max(1e-6,c*c-d*d)),g=s.clone().projectOnPlane(h).normalize(),x=h.clone().multiplyScalar(d).addScaledVector(g,m);vr(i,Uu(a.sub(r),x));let f=an(e);return vr(e,Uu(an(t).sub(f),n.clone().sub(f))),an(t).distanceTo(n)}function Dp(i,e){let t=i.clone().normalize(),n=Et().crossVectors(t,e).normalize(),s=Et().crossVectors(n,t);return wi().setFromRotationMatrix(new We().makeBasis(n,t,s))}function Zy(i){let e=i.bones,t={};for(let a of["Left","Right"]){let o=e[a+"Hand"],c=e[a+"HandPinky1"],l=e[a+"HandIndex1"],h=e[a+"HandMiddle1"],u=An(o).invert(),d=h?an(h).sub(an(o)).normalize().applyQuaternion(u):Ki.clone(),m=c&&l?an(l).sub(an(c)).normalize().applyQuaternion(u):Et(1,0,0),g=[];for(let x of["Thumb","Index","Middle","Ring","Pinky"])for(let f=1;f<=3;f++){let p=e[a+"Hand"+x+f];if(!p)continue;let y=a==="Right"?1:-1,b=m.clone().applyQuaternion(An(o)).applyQuaternion(An(p.parent).invert()),v=x==="Thumb"?wi().setFromEuler(new $t(.12,-.08*y,-.24*y)):wi().setFromAxisAngle(b,y*[0,1.12,1.32,.82][f]);g.push([p,p.quaternion.clone().premultiply(v)])}t[a]={w:o,ref:Dp(d,m).invert(),fingers:g}}let n=a=>i.root.localToWorld(a.clone()),s=a=>a.clone().applyQuaternion(An(i.root)).normalize();function r(a,o,c,l=1){let{w:h,ref:u,fingers:d}=t[a],m=e[a+"Arm"],g=e[a+"ForeArm"],x=a==="Right"?-1:1,f=s(c).multiplyScalar(-x),p=n(o),y=s(Et(0,-.68,.63)).addScaledVector(p.clone().sub(an(m)).normalize(),.62).projectOnPlane(f).normalize(),b=p.clone().addScaledVector(y,-.083),v=xa(m,g,h,b,s(Et(x*.85,-1,-.66)));Yn(h,Dp(y,f).multiply(u));for(let[S,w]of d)S.quaternion.slerp(w,l);return{error:v,center:an(h).addScaledVector(y,.083)}}return r}function Up(i,e,t){let n=e==="chief",s=e==="bow",r=cc(i,n?"chief":"guard"),{root:a,bones:o}=r,c=Zy(r),l=[];for(let[y,b]of Object.entries(o))/Hand|Arm|Spine|Shoulder|Head|Hips/.test(y)&&l.push([b,b.quaternion.clone()]);let h=t(n?"glaive":s?"bow":"spear"),u=!n&&!s?t("shield"):null,d=s?t("quiver"):null;if(d){o.Spine2.add(d),d.scale.setScalar(1/o.Spine2.getWorldScale(Et()).x);let y=a.localToWorld(Et(-.085,1.245,-.229));d.position.copy(o.Spine2.worldToLocal(y)),Yn(d,wi().setFromAxisAngle(Et(0,0,1),-.25)),r.body.material.color.setRGB(.79,.91,1.13)}e==="elite"&&r.body.material.color.setRGB(1.13,.79,.63);function m(y,b){b.add(y),y.scale.setScalar(1/b.getWorldScale(Et()).x)}m(h,s?o.LeftHand:o.RightHand),u&&(m(u,o.LeftHand),u.scale.multiplyScalar(e==="elite"?.94:.78));function g(y,b,v,S=0){y.position.copy(y.parent.worldToLocal(b.clone())),Yn(y,An(a).multiply(Uu(Ki.clone(),v.clone())).multiply(wi().setFromAxisAngle(Ki,S)))}let x=!1,f={grip:0};function p(y,b,v={}){if(x)for(let[z,G]of l)z.quaternion.copy(G);let S=y in r.actions?y:"Walk",w=v.cross,R=w?.name;R&&R!==S&&r.actions[R]&&w.weight>.001?r.pose([S,y===S?b:.068,1-w.weight],[R,w.t,w.weight]):r.pose([S,y===S?b:.068]);for(let[z,G]of l)G.copy(z.quaternion);x=!0,v.side&&ku(o,v.side);let E=y==="Run"||y==="Walk",T=E?an(o.LeftFoot).sub(an(o.RightFoot)).applyQuaternion(An(a).invert()):Et(),_=Gt.clamp(T.z*1.23,-1,1),A=Math.abs(T.y)*.17,[C,P,L]=v.torso||[.088*_,0,.027*_];for(let z of["Spine","Spine1","Spine2"]){if(!o[z])continue;let G=An(a),F=wi().setFromEuler(new $t(P/3,C/3,L/3,"YXZ"));vr(o[z],G.clone().multiply(F).multiply(G.invert()))}let B=0,U=(z,G,F,q=1)=>{let K=c(z,G,F,q);return B=Math.max(K.error,B),K.center};if(s){let z=v.pull||0,G=Et(-.19+.16*z,1,.07).normalize(),F=U("Left",Et(.29-.16*z,1.083+.34*z+A,.31+.18*z-.087*_),G);g(h,F,G,.48+z*1.09),U("Right",Et(-.24+.08*z,1.04+.38*z+A,.27-.195*z+.139*_),Ki,.74)}else if(n){let z=Et(...v.axis||[.75,.54,.41]).normalize(),G=Et(...v.mid||[-.04,1.502,.427]);E&&(G.add(Et(.043*_,A+.046*_,.081*_)),z.applyAxisAngle(Ki,-.119*_));let F=U("Right",G.clone().addScaledVector(z,-.29),z),q=U("Left",G.clone().addScaledVector(z,.29),z),K=q.clone().sub(F).normalize().applyQuaternion(An(a).invert());g(h,F.clone().lerp(q,.5),K)}else{let z=Et(...v.axis||[.015,.84-.061*_,.56+.097*_]).normalize(),G=U("Right",Et(...v.mid||[-.37+.031*_,1.03+A+.043*_,.18+.134*_]),z);g(h,G,z);let F=U("Left",Et(...v.cover||[.267,1.033+A,.36-.098*_]),Ki),q=Et(-.22,.06,1).normalize().applyQuaternion(An(a));g(u,F.addScaledVector(q,.113),Ki,-.22)}f.grip=B,a.updateMatrixWorld(!0)}return{...r,pose:p,weapon:h,shield:u,params:f,quiver:d,kind:e}}var yr=(...i)=>new O(...i),lc=()=>new gt,ba=[0,0,0,0,0,0,0,0,0,0,0],Jy={lift:[[-.05,.18,-.08,-.24,-.28,.18,.09,.055,.04,-.05,.08],[.04,.063,.105,.08,.19,-.045,-.1,.08,.245,-.105,0],[.055,.085,.12,.17,.21,-.03,-.084,.08,.26,-.09,0]],sweep:[[-.07,.094,-.036,-.36,-.48,.06,.015,.125,.09,-.025,0],[.105,.151,.071,.38,.4,.12,-.11,.144,.182,.015,0],[.083,.102,.07,.44,.47,.08,-.092,.127,.165,.145,.105]],stab:[[-.045,.118,-.07,-.18,-.25,.063,.05,.026,.08,-.164,.042],[.02,.18,.215,-.085,-.1,.25,-.01,.048,.383,-.125,0],[.013,.167,.217,-.092,-.05,.19,0,.038,.37,-.098,0]],charge:[[-.023,.237,-.074,-.29,-.27,.32,.12,.07,.05,-.14,0],[.035,.17,.246,.078,-.13,.36,-.12,.053,.34,.04,.31],[.045,.202,.194,.126,.23,.24,-.045,.09,.396,-.105,0]],wheel:[[-.044,.205,-.029,-.55,-.43,.17,.16,.135,.119,-.059,0],[0,.07,.02,.24,.24,.035,-.21,-.052,.09,.04,.27],[.073,.18,.085,.47,.31,.14,-.14,.16,.175,-.07,.09]],storm:[[-.01,.217,-.05,-.3,-.38,.22,.04,.06,.06,-.04,0],[.014,.03,.02,.09,.105,-.21,.008,-.05,.09,.06,.42],[.05,.252,.15,.39,.31,.42,-.16,.136,.35,-.05,0]],counter:[[-.04,.171,-.04,-.23,-.47,.07,.16,.035,.08,-.05,.13],[.068,.136,.19,.16,.18,.197,-.081,.067,.33,.06,0],[.04,.09,.114,.26,.31,.11,0,.05,.3,.102,.11]]},Zi=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t);function kp(i,e){let t=Jy[i];if(!t)return ba;let[n,s]=Jo(i,e);return n===0?Zi(ba,t[0],s):n===1?t[0]:n===2?Zi(t[0],t[1],He(1-Math.pow(Math.max(0,1-s),.385))):n===3?Zi(t[1],t[2],s):Zi(t[2],ba,s)}function Np(i,e){let t=[0,.204,0,.21*e,.086*e,.23,.216*e,.05,.14,-.098,0],n=[0,.135,.056,.25*e,.29*e,.26,.31*e,.05,.28,.018,.296],s=[0,.196,.061,-.14*e,-.13*e,.144,-.087*e,.12,.33,-.047,0];return i<.17?Zi(ba,t,He(i/.17)):i<.48?Zi(t,n,He((i-.17)/.31)):i<.8?Zi(n,s,He((i-.48)/.32)):Zi(s,ba,He((i-.8)/.2))}function Fp(i,e,t){let{root:n,bones:s}=i,[r,a,o,c,l,h,u,d,m,g,x]=e,f=n.getWorldQuaternion(lc()),p=f.clone().invert(),y=(w,R,E,T)=>{let _=lc().setFromEuler(new $t(R,E,T,"YXZ"));vr(s[w],_.premultiply(f).multiply(p))},b=[s.LeftFoot,s.RightFoot].map(w=>({p:n.worldToLocal(w.getWorldPosition(yr())),q:w.getWorldQuaternion(lc())})),v=s.Hips,S=v.getWorldPosition(yr()).add(yr(r,-a,o).applyQuaternion(f));v.position.copy(v.parent.worldToLocal(S)),y("Hips",0,c,0),y("Spine",h*.53,l*.39,u*.5),y("Spine1",h*.47,l*.61,u*.5),y("Neck",-h*.58,-(l+c)*.57,-u*.51);for(let w=0;w<2;w++){let R=w?"Right":"Left",E=w?-1:1,{q:T,p:_}=b[w],A=w===t?x:0;_.add(yr(E*d,A,(w?g:m)-A*.47));let C=s[R+"UpLeg"],P=s[R+"Leg"],L=s[R+"Foot"],B=yr(.28*E+Math.sin(c)*.38,.03,1).applyQuaternion(f);xa(C,P,L,n.localToWorld(_),B),Yn(L,T.premultiply(lc().setFromAxisAngle(yr(1,0,0).applyQuaternion(f),A*1.13)))}}var fs=Math.PI,ps=(...i)=>new O(...i),Fu=()=>new gt,hc=i=>i.getWorldPosition(ps()),va=i=>i.getWorldQuaternion(Fu()),Qy=ps(0,1,0),Nu=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),Op=[-.045,1.196,.405,.817,.28,.57],$y={lift:[[-.29,.96,.22,-.54,-.36,.79],[-.055,1.285,.51,.175,.59,.83],[.15,1.41,.37,.59,.55,.48]],sweep:[[-.24,1.29,.25,-.7,.11,.69],[.095,1.2,.54,.51,.01,.85],[.25,1.2,.28,.94,.04,.27]],stab:[[-.214,1.166,.206,.19,.049,.993],[-.075,1.191,.706,-.06,.079,.998],[.01,1.168,.654,-.043,.054,.99]],charge:[[-.26,1.09,.23,.63,.05,.81],[-.065,1.13,.66,.16,.01,.99],[-.09,1.11,.59,.34,-.025,.944]],wheel:[[-.22,1.04,.26,-.54,.19,.82],[.15,1.15,.48,.87,.08,.6],[.22,1.22,.39,.89,.31,.2]],storm:[[-.23,.97,.31,.68,.09,.73],[-.025,1.55,.362,.09,.99,.036],[-.105,.99,.61,.17,-.491,.85]],counter:[[-.28,1.31,.19,.62,-.09,.73],[-.07,1.23,.73,.12,-.12,.99],[.09,1.32,.46,.54,-.38,.8]]};function e_(i,e){let[t,n]=Jo(i,e),s=$y[i],r=[Op,s[0],s[0],s[1],s[2],Op];return Nu(r[t],r[t+1],n)}function t_(i,e,t){let{root:n,spear:s,bones:r}=i,[a,o,c,l,h,u]=e,d=hc(s),m=Qy.clone().applyQuaternion(va(s)),g=n.localToWorld(ps(a,o,c)),x=ps(l,h,u).normalize().applyQuaternion(va(n)),f=Fu().slerp(new gt().setFromUnitVectors(m,x),t),p=d.clone().lerp(g,t),y=va(s),b=["Right","Left"].map((S,w)=>{let R=r[S+"Arm"],E=r[S+"ForeArm"],T=r[S+"Hand"],_=hc(R),A=hc(E),C=hc(T);return{shoulder:R,elbow:E,hand:T,base:_,reach:_.distanceTo(A)+A.distanceTo(C)-.005,off:C.sub(d).applyQuaternion(f),correction:va(T).premultiply(f),pole:A.sub(_).normalize().addScaledVector(ps(w?.62:-.62,-.7,-.2).applyQuaternion(va(n)),.47)}}),v=ps();for(let S=0;S<6;S++){let w=!0;for(let R of b){v.copy(p).add(R.off).sub(R.base);let E=v.length();E>R.reach+1e-4&&(p.addScaledVector(v,(R.reach-E)/E),w=!1)}if(w)break}for(let S of b)xa(S.shoulder,S.elbow,S.hand,S.off.add(p),S.pole),Yn(S.hand,S.correction);s.position.copy(s.parent.worldToLocal(p)),Yn(s,y.premultiply(f))}function _r(i){let e=i.bones,t=[e.RightArm,e.RightForeArm,e.RightHand,e.LeftArm,e.LeftForeArm,e.LeftHand,i.spear,e.Hips,e.Spine,e.Spine1,e.Neck,e.LeftUpLeg,e.LeftLeg,e.LeftFoot,e.RightUpLeg,e.RightLeg,e.RightFoot].map(b=>({node:b,p:ps(),q:Fu()})),n=null,s=null,r=0,a=!1,o=null,c=0,l="",h=null,u=null,d=null,m=null,g=null,x=0,f=()=>{if(a){for(let b of t)b.node.quaternion.copy(b.q),b.node.position.copy(b.p);a=!1}};function p(){f(),u=null,r=0,n=s=null,l="",h=o=d=m=g=null,x=c=0,i.silk.reset(),i.shadow.position.y=.022,i.shadow.scale.setScalar(1)}function y(b,v){f();let S=i.root,w=b.action,R=b.freeze>0,E=R?0:v,T=u??b.yaw,_=xn(b.yaw-T);u=T+_*(1-Math.exp(-E*(w?32:25))),w&&w.t>=Ut[w.id].release&&(u=b.yaw),(v>.12||Math.abs(_)<.003)&&(u=b.yaw),S.visible=!0,S.rotation.set(0,u,0),S.position.set(b.x,0,b.z),b.flash>0&&(S.position.x+=Math.sin(b.flash*193)*.045);let A,C,P=0,L="auto",B,U,z=1,G=0;if(b.salute)A=["Guard",b.clock],B="victory",C=[-.12,1.04,.271,.853,.469,.176],P=b.salute*.91;else if(w){let{id:K,t:oe}=w,_e=Ut[K];if(A=["Guard",b.clock],B=K,C=e_(K,oe),U=kp(K,oe),z=["storm","lift","counter"].includes(K)?0:1,P=Math.min(He(oe/.065),He((_e.end-oe)/.111)),K==="wheel"){let D=(oe-_e.release)/.45;G=2*fs*He(D),S.rotation.y+=G,S.position.y=.129*Math.sin(fs*Ze(D))}K==="storm"&&(S.position.y=.74*Math.sin(fs*Ze((oe-.36)/.634))),K==="charge"&&(S.position.y=.065*Math.sin(fs*Ze((oe-.24)/.366)))}else if(b.dodge>0){let K=1-b.dodge/.397,oe=Math.sin(xn(b.dodgeYaw-u))<0?-1:1;B="dodge",L="hand",A=["Guard",b.clock],S.rotation.y+=oe*.41*Math.sin(fs*K),S.position.y=.182*Math.sin(K*fs),U=Np(K,oe),z=oe>0?1:0,P=Math.sin(fs*K),C=[-.15*oe,1.07,.39,.94,.1,.32]}else if(b.draw>0)A=["Draw",(.29-b.draw)*.56/.29,1,!1],B="draw";else if(b.stun>0)A=["Guard",b.clock],S.rotation.x=-.18*Ze(b.stun*5),B="hurt";else if(b.guard){let K=b.speed>.08;A=K?["Walk",b.stride/1.25]:["Guard",b.clock],L="hand",C=[-.031,1.263,.348,.724,.66,.16],P=1,B=K?"blockWalk":"block"}else b.speed>.1?(L=b.drawn?"hand":"back",A=b.speed<2.65?["Walk",b.stride/1.25]:["Run",b.stride/4.34],B=A[0]+L):(A=[b.drawn?"Guard":"Idle",b.clock],B=A[0]);if((l!==B||w&&w!==d)&&(o=h,c=o?1:0,l=B,d=w,g=m,s=n,x=g||s?w?.074:.095:0),h=A,c=Math.max(0,c-(b.freeze?0:v)*(w||b.guard||b.dodge>0?16:8.4)),i.equip(L),c>0&&o&&o[0]!==A[0]?i.pose([A[0],A[1],1-c,A[3]??!0],[o[0],o[1],c,o[3]??!0]):i.pose(A),x>0){x=Math.max(0,x-E);let K=He(x/(w?.074:.095));g&&(U=Nu(U||g.map(()=>0),g,K)),s&&C&&(C=Nu(C,s.guide,K),P+=K*(s.weight-P))}n=C?{guide:C,weight:P}:null,m=U||null;let F=!w&&b.speed>.08&&!b.dodge?Ze(b.side||0,-1.32,1.32):0;if(r+=(F-r)*(1-Math.exp(-22*E)),U||C||Math.abs(r)>.001){for(let K of t)K.q.copy(K.node.quaternion),K.p.copy(K.node.position);a=!0,U?Fp(i,U,z):ku(e,r),C&&P>1e-4&&t_(i,C,P)}i.shadow.position.y=.022-S.position.y,i.shadow.scale.setScalar(1+Math.max(0,S.position.y)*.17),i.root.updateMatrixWorld(!0);let q=v>1e-5?xn(u-T)/v:0;i.silk.update(b.clock,E,Math.max(b.speed*.203,b.dodge>0?1:0,w?w.id==="charge"||w.id==="wheel"?1:.43:0),q+Math.sin(G*.5)*8)}return{draw:y,reset:p}}var Bp=Math.PI,ct=(...i)=>new O(...i),Ou=ct(0,1,0),on=13207095,Mr=11647428,uc=2499895,Bu=8594208,dc=6043174,zu=2300961;function fc(){let i=[],e=(r,a,o=ct(),c=Ou)=>{let l=r.index?r.toNonIndexed():r;l.deleteAttribute("uv");let h=new Fe(a),u=[];for(let d=0;d<l.getAttribute("position").count;d++)u.push(...h.toArray());l.setAttribute("color",new ze(u,3)),c!==Ou&&l.applyQuaternion(new gt().setFromUnitVectors(Ou,c.clone().normalize())),l.translate(...o.toArray()),i.push(l)},t=(r,a,o,c,l=o,h=8)=>e(new mn(l,o,r.distanceTo(a),h,1,!0),c,r.clone().lerp(a,.5),a.clone().sub(r));return{put:e,line:t,post:(r,a,o,c,l=o,h=10)=>t(ct(0,r,0),ct(0,a,0),o,c,l,h),finish:()=>{let r=new Ie(rc(i),new wt({vertexColors:!0,roughness:.39,metalness:.38,side:vt}));return pa(r.material,.54),r.castShadow=!0,r.frustumCulled=!1,r}}}function n_(){let{put:i,finish:e}=fc(),t=(a,o,c,l=.024)=>i(new mn(a,a,l,36),c,ct(0,0,o),ct(0,0,1)),n=(a,o,c,l)=>i(new Bn(a,c,5,36),l,ct(0,0,o));t(.473,0,zu,.072),t(.451,.045,Bu),n(.457,.039,.025,uc),n(.426,.055,.009,on),t(.37,.068,uc),n(.363,.08,.014,on);let s=new pi(.028);for(let a=0;a<20;a++){let o=Bp*a/10,c=Math.sin(o),l=Math.cos(o);i(s.clone(),on,ct(.403*c,.403*l,.069));let h=new On(.033,.162,4);h.rotateZ(-o),i(h,a%2?8476727:on,ct(.252*c,.252*l,.082))}n(.196,.098,.011,on);let r=new or(.159,14,9);r.scale(1,1,.69),i(r,8740920,ct(0,0,.081));for(let a of[-1,1]){let o=new pn(.107,.033,.057);o.rotateZ(a*.41),i(o,on,ct(.058*a,.037,.169));let c=new On(.024,.082,6);c.rotateZ(Bp),i(c,Mr,ct(.058*a,-.082,.172))}return i(new pi(.057),on,ct(0,-.02,.187)),e()}function zp(i=!1){let{put:e,line:t,post:n,finish:s}=fc(),r=i?.031:.022;n(-.83,1.32,r,dc),n(-.25,.26,r+.003,zu),n(-.91,-.78,.009,Mr,r+.01);for(let a of[-.79,-.36,-.28,.26,.34,.79,1.13,1.25])n(a,a+.032,r+.007,on);n(1.26,1.35,r+.009,uc,r+.027),n(1.345,1.392,r+.036,on,r+.015);for(let a=0;a<12;a++){let o=a*.5236,c=Math.sin(o)*.058,l=Math.cos(o)*.059;t(ct(c*.55,1.3,l*.55),ct(c+.034,.96+.04*Math.cos(a),l),.015,Bu,.003,4)}if(!i)n(1.38,1.49,.016,Mr,.082,4),n(1.49,1.87,.082,12898783,.001,4),n(1.37,1.54,.021,on,.006,5);else{let a=new fi;a.moveTo(-.047,1.31),a.lineTo(.058,1.37),a.lineTo(.123,1.45),a.lineTo(.144,1.39),a.bezierCurveTo(.34,1.52,.344,1.99,.015,2.28),a.bezierCurveTo(.072,2.01,-.05,1.81,-.13,1.71),a.lineTo(-.048,1.72),a.lineTo(-.142,1.51),a.lineTo(-.039,1.558),a.closePath();let o=new ar(a,{depth:.046,bevelThickness:.009,bevelSize:.009,bevelSegments:2,curveSegments:14});o.translate(0,0,-.023),e(o,5532282);let c=new rr(ct(.144,1.39,0),ct(.34,1.52,0),ct(.344,1.99,0),ct(.015,2.28,0));e(new ra(c,14,.035,6),Mr);for(let l of[-1,1]){let h=new rr(ct(.045,1.384,.034*l),ct(-.067,1.78,.034*l),ct(.23,1.65,.034*l),ct(.047,2.18,.034*l));e(new ra(h,14,.013,5),on)}for(let l of[1.5,1.61,1.71])e(new pi(.034),on,ct(.023,l,.028))}return s()}function i_(){let{line:i,post:e,finish:t}=fc();e(-.16,.16,.026,zu);for(let n of[-1,1]){let s=[[0,.15],[.02,.29],[.098,.47],[.197,.589],[.163,.708],[.191,.75]].map(([r,a])=>ct(r,n*a,0));for(let r=1;r<s.length;r++)i(s[r-1],s[r],.026-r*.002,r===1||r===4?on:dc);i(s.at(-1),ct(.193,0,0),.0035,Mr)}return t()}function s_(){let{post:i,line:e,finish:t}=fc();i(-.28,.25,.081,dc,.105),i(.22,.266,.108,on),i(-.29,-.246,.085,uc);for(let n=-2;n<=2;n++){let s=n*.034,r=.64-.047*Math.abs(n);e(ct(s,.221,0),ct(s,r,0),.008,dc),e(ct(s,r-.114,0),ct(s,r,0),.022,n%2?Mr:Bu,.007,4)}return t()}function pc(){let i={shield:n_(),bow:i_(),spear:zp(),glaive:zp(!0),quiver:s_()};return e=>{let t=i[e].clone();return t.name=e,t}}function Kn(i=914){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var zt=`
float hash(vec2 p){vec3 p3=fract(p.xyx*vec3(.1031,.11369,.13787));p3+=dot(p3,p3.yzx+19.19);return fract((p3.x+p3.y)*p3.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){mat2 m=mat2(.8,.6,-.6,.8);float f=.52*n(p);p=m*p*2.13;f+=.27*n(p);p=m*p*2.07;f+=.135*n(p)+.065*n(m*p*2.1);return f;}`;function r_(i,e){let t=new $e({uniforms:{t:i,focus:{value:e}},transparent:!0,depthWrite:!1,blending:Yt,vertexShader:`
 varying vec2 v;varying float off,visibility;
 uniform vec3 focus;
 void main(){
  v=uv;vec4 origin=modelViewMatrix*vec4(0.,0.,0.,1.);
  vec4 hero=viewMatrix*vec4(focus.x,1.04,focus.z,1.);
  vec2 offset=origin.xy-hero.xy*origin.z/min(-.2,hero.z);
  float cover=1.-smoothstep(.56,1.53,length(offset*vec2(1.12,.81)));
  visibility=1.-clamp(focus.y,0.,1.)*cover*smoothstep(.04,.64,origin.z-hero.z);
  off=modelMatrix[3].x*2.+modelMatrix[3].z;origin.xy+=position.xy;gl_Position=projectionMatrix*origin;
 }`,fragmentShader:`varying vec2 v;varying float off,visibility;uniform float t;
 ${zt}
 void main(){
  float time=t+off;
  vec2 p=(v-.5)*vec2(3.7,3.7);
  float h=p.y+.24;
  float f=fb(vec2(p.x*5.+off,h*2.55-time*3.8));
  float x=p.x+(.09+.18*max(h,0.))*sin(h*6.-time*6.+f*4.)-h*.13;
  float cone=1.-smoothstep(-.025,.12,abs(x)+h*.26-.21+(f-.48)*.36);
  float a=cone*smoothstep(-.065,.06,h)*(1.-smoothstep(.42,1.26,h+f*.24));
  float b=exp(-length(p*vec2(1.,.9))*3.9)*(.45+.18*f);
  vec3 color=vec3(1.,.24,.02)*b+mix(vec3(1.25,.17,.012),vec3(2.65,1.53,.38),smoothstep(.29,.95,a)*clamp(1.-h,0.,1.))*a;
  gl_FragColor=vec4(color,visibility);
 }`});return new Ie(new rt(3.7,3.7),t)}function Vp(i,e){let t={value:0},n=Kn();i.fog=new wo(4350850,.028);let s=new hr(11917055,5395309,.82),r=new Xn(11654655,1.66);r.position.set(7,14,-11),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.1,far:48}),r.shadow.mapSize.set(1536,1536),r.shadow.bias=-35e-5,r.shadow.normalBias=.022,i.add(s,r);let a=new it;i.add(a);let o=new O(0,-1,0),c=[],l=r_(t,o);for(let[b,[v,S]]of pr.entries()){let w=l.clone();if(w.position.set(v,1.88,S),w.renderOrder=2,a.add(w),b<4){let R=new ur(16745005,24,8,2);R.position.set(v,2.04,S+.25),c.push(R),i.add(R)}}let h=[],u=[];for(let b=0;b<2500;b++){let v=n()*33,S=n()*16,w=n()*34,R=n();h.push(v,S,w,v,S,w),u.push(0,R,1,R)}let d=new Qe;d.setAttribute("position",new ze(h,3)),d.setAttribute("seed",new ze(u,2));let m=new Vi(d,new $e({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{t},vertexShader:`
 attribute vec2 seed;varying float a;uniform float t;
 void main(){
 vec3 p=mod(position+vec3(t*2.,-t*(10.+seed.y*4.),t*.55)-vec3(cameraPosition.x,0.,cameraPosition.z),vec3(33.,16.,34.))-vec3(16.5,0.,23.);
 p.xz+=cameraPosition.xz;p+=vec3(-.079,.34,-.023)*seed.x*(.52+seed.y);
 a=(.014+.096*seed.y)*smoothstep(.0,.35,p.y)*(1.-seed.x*.92)*smoothstep(1.,4.,distance(cameraPosition,p));
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.46,.70,.95,a);}"}));m.frustumCulled=!1,m.renderOrder=9,i.add(m);let g=[],x=[];for(let[b,v]of pr)for(let S=0;S<39;S++)g.push(b,1.75,v),x.push(n(),n(),n());let f=new Qe;f.setAttribute("position",new ze(g,3)),f.setAttribute("seed",new ze(x,3));let p=new Hi(f,new $e({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{t},vertexShader:`
 attribute vec3 seed;uniform float t;varying float a;
 void main(){
 float age=fract(seed.x+t*(.35+.43*seed.y));vec3 p=position+vec3((seed.y-.28)*(.4+age*1.8),age*(1.2+seed.z*2.),(seed.z-.5)*1.18);
 p.x+=sin(8.*age+seed.y*27.)*.15;
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp((15.+29.*seed.y)/(-mv.z),1.,7.);a=sin(age*3.14);}
 `,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(2.45,.64,.12,a*(1.-smoothstep(.12,.5,length(gl_PointCoord-.5))));}"}));p.frustumCulled=!1,p.renderOrder=3,a.add(p);let y=new Ie(new rt(1,1),new $e({transparent:!0,depthWrite:!1,uniforms:{t},vertexShader:"varying vec2 v;varying float off;void main(){v=uv;off=modelMatrix[3].x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying float off;uniform float t;${zt}
 void main(){float a=fb(v*vec2(5.,2.8)+vec2(off-t*.084,t*.06));gl_FragColor=vec4(.20,.33,.51,.195*smoothstep(.2,.70,a)*sin(v.x*3.141)*smoothstep(.02,.29,v.y)*pow(max(0.,1.-v.y),1.83));}`}));for(let b=0;b<9;b++){let v=y.clone();v.position.set(n()*21-10,.85,n()*19-12),v.rotation.x=-1.04,v.rotation.y=.45*Math.sin(b),v.scale.set(14,4.2,1),v.renderOrder=1,a.add(v)}return{rain:m,hemi:s,moon:r,lamps:c,focus:o,update(b,v=!1){t.value=b,a.visible=!v,s.intensity=v?1.33:1.04,r.intensity=v?2.36:2.14,c.forEach((S,w)=>S.intensity=v?0:23+Math.sin(b*17+w*8)*1.5+Math.sin(b*8+w)*2.3)}}}var a_=2*Math.PI,Vu=Ut.storm.contact,ms=16,gs=(...i)=>new O(...i),o_=gs(0,1,0),mc=`
uniform float time,impact;
varying vec2 st;
const float tau=6.283185;
float line(float x,float w){return 1.-smoothstep(w,w+max(.001,fwidth(x)*.82),abs(x));}
`,c_=`
uniform sampler2D crest;
`+mc+zt+`
void main(){
 vec2 q=st*2.-1.; float r=length(q); if(r>1.)discard;
 float a=atan(q.y,q.x),t=time;
 float reveal=smoothstep(.00,.33,t-.16*r);
 float fade=1.-smoothstep(.05,.77,impact);
 float glow=exp(-max(0.,impact)*4.)*step(0.,impact);
 float curl=.34*(t-.58)+.34*max(impact,0.);
 vec2 u=mat2(cos(curl),-sin(curl),sin(curl),cos(curl))*q;
 vec4 d=texture2D(crest,u*.637+.5);
 float detail=dot(d.rgb,vec3(.24,.62,.14));
 float ink=pow(clamp(detail,0.,1.),2.35);
 float f=n(8.*q+t)+n(17.*q-t*2.)*.42;
 float p=(a/tau+.5)*8.+t*.73;
 float cut=abs(fract(p)-.5),oct=r*cos((cut-.25)*.7854);
 float fine=abs(fract(9.*p-.35)-.5);
 float brush=clamp(f+.5*detail-1.3*max(0.,impact-.12),0.,1.);
 float seal=line(r-.842,.002)+.54*line(r-.858,.0009)+.54*line(r-.805,.0009)
          +.64*line(oct-.383,.0015)+.52*line(r-.317,.0018);
 float pearl=line(length(vec2((r-.86)*1.51,cut*.96))-.046,.0036)*1.38;
 float scale=line(fine,.088)*smoothstep(.858,.869,r)*(1.-smoothstep(.875,.904,r))*smoothstep(.067,.083,cut);
 float cloud=max(0.,1.-abs(r-.62)*2.67)*(.24+.46*f+.31*sin(6.*a+12.*r-t*8.+f));
 float wave=abs(r-.17-t*.71);
 vec3 cyan=vec3(.07,.8,1.9),gold=vec3(2.54,1.38,.37);
 vec3 goldLine=(seal+scale+pearl)*mix(.41,1.,brush)*gold;
 vec3 azure=cyan*(.35*cloud+.072*exp(-abs(r-.842)*28.)+.33*exp(-wave*55.));
 float gild=smoothstep(.031,.21,(d.r-d.b)*1.13);
 vec3 silk=mix(vec3(.009,.076,.19),vec3(.36,1.16,1.67),ink);
 silk=mix(silk,gold*(.68+.46*ink),gild)+vec3(.74,.57,.35)*smoothstep(.66,1.,ink);
 float scrawl=smoothstep(-.02,.23,t-.13-.36*fract(.666-a/tau)+.096*f);
 float dragon=d.a*scrawl*(1.-smoothstep(.78,.801,r))*smoothstep(.04,.24,brush);
 vec3 col=mix(vec3(.005,.024,.064)+azure+goldLine,silk*(.92+.12*sin(2.*a+9.*t)),dragon);
 float op=max(.61*(1.-smoothstep(.59,.952,r)),min(1.,seal+scale+pearl+dragon));
 op=max(op,cloud*.62);
 float arrival=max(0.,impact),shock=abs(r-.086-1.8*arrival);
 col+=glow*(cyan*exp(-shock*23.)*.74+gold*.65*line(shock,.0039)+vec3(.092,.133,.15)*f);
 gl_FragColor=vec4(min(vec3(2.8),max(vec3(0.),col)),clamp(op*fade*reveal,0.,.96));
}`,l_=`
varying vec3 hull; varying vec3 tint;varying float light;
void main(){
 hull=position;tint=color;
 vec3 normalV=normalize(normalMatrix*mat3(instanceMatrix)*normal);
 light=abs(normalV.x*.61+normalV.z*.72+.28*normalV.y);
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
}`,h_=zt+`
varying vec3 hull,tint; varying float light;uniform float impact;
void main(){
 float grit=n(hull.xy*17.+hull.z*5.);
 float u=grit*.43+.57*(hull.y+.91)/2.78;
 if(u<(impact-.18)*1.6)discard;
 float trim=smoothstep(.18,.31,tint.r-tint.b);
 float blade=smoothstep(1.34,1.43,hull.y);
 vec3 c=mix(vec3(.079,.66,1.49),vec3(1.65,2.4,2.74),.17+.44*light+.39*blade);
 c=mix(c,vec3(2.56,1.05,.14),trim);
 gl_FragColor=vec4(c,1.-smoothstep(.25,.75,impact));
}`,u_=`
varying vec2 st;
void main(){
 st=uv;
 vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,1.74,0.,1.);
 vec3 axis=(modelViewMatrix*instanceMatrix*vec4(0.,-1.,0.,0.)).xyz;
 vec2 side=vec2(axis.y,-axis.x)/max(.0001,length(axis.xy));
 p.xyz+=axis*(st.y*5.8);p.xy+=side*(st.x-.5)*.81*length(axis);
 gl_Position=projectionMatrix*p;
}`,d_=mc+zt+`
void main(){
 float y=st.y,r=abs(st.x-.5);
 float flow=n(vec2(st.x*13.,st.y*5.-time*8.));
 float edge=(1.-smoothstep(.23,.49,r))*(1.-smoothstep(.13,.99,y));
 float core=exp(-r*37.)*.9*(1.-smoothstep(.0,.54,y));
 float power=.18+.51*smoothstep(.68,.935,time);
 vec3 c=mix(vec3(.064,.62,1.79),vec3(1.32,2.13,2.63),core);
 c=mix(c,vec3(2.21,.97,.12),smoothstep(.84,.996,time)*.72);
 gl_FragColor=vec4(c,edge*power*(.68*exp(-r*5.)*(.58+.48*flow)+core)*(1.-smoothstep(.07,.386,impact)));
}`,f_=`
varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,p_=mc+zt+`
void main(){
 vec2 p=st*2.-1.;float r=length(p);
 float a=atan(p.y,p.x)*1.59+.63*n(7.*p)+.43*n(19.*p),e=abs(fract(a)-.5)*max(r,.04);
 float scar=(line(e,.005)*.72+.32*exp(-e*18.))*(1.-smoothstep(.14,.91,r));
 float d=abs(r-.97*(1.-pow(clamp(1.-impact*2.2,0.,1.),3.)));
 float rim=(line(d,.008)+.3*exp(-d*17.))*(1.-smoothstep(.08,.42,impact));
 vec3 c=mix(vec3(2.35,.86,.086),vec3(.39,1.52,2.58),smoothstep(.003,.19,rim));
 gl_FragColor=vec4(c,clamp(.79*scar+.54*rim+.47*exp(-r*6.),0.,1.)*(1.-smoothstep(.17,.83,impact)));
}`,m_=`
varying vec2 st;uniform float time,impact;
void main(){
 st=uv;
 float u=uv.x,w=uv.y-.5,k=position.z;
 float p=clamp(time*1.286,0.,1.);
 float rush=max(0.,impact);
 float yaw=6.283*(.25*k+.44*u+.61*time);
 float r=1.28+3.93*p+1.09*u+4.*rush;
 float rise=.17+(.24+2.73*p)*u*u;
 float y=rise+w*(.25+.44*u)+.18*sin(.73*yaw+k)-1.08*smoothstep(.7,1.02,time);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(sin(yaw)*r,y,cos(yaw)*r,1.);
}`,g_=mc+zt+`
void main(){
 float f=n(vec2(st.x*5.+time*3.,st.y*13.));
 float side=abs(st.y-.57+.045*f);
 float front=st.x*st.x*smoothstep(0.,.41,time)*(1.-smoothstep(.0,.27,impact));
 float pulse=.71*exp(-side*38.)+.36*exp(-side*5.)*f;
 vec3 c=mix(vec3(.19,.88,1.83),vec3(2.21,1.32,.43),1.-smoothstep(.009,.066,side));
 gl_FragColor=vec4(c,front*(1.-smoothstep(.94,1.,st.x))*pulse);
}`;function x_(){let i=new Qe,e=[],t=[],n=[];for(let s=0;s<4;s++)for(let r=0;r<=52;r++){let a=e.length/3;e.push(0,0,s,0,1,s),t.push(r/52,0,r/52,1),r&&n.push(a-2,a-1,a,a-1,a+1,a)}return i.setIndex(n),i.setAttribute("position",new ze(e,3)),i.setAttribute("uv",new ze(t,2)),i}var b_;function Hu(){return b_??=new rn().loadAsync("assets/tex/dragon.webp").then(i=>(i.colorSpace=bt,i.anisotropy=2,i))}function Hp(i,e,t,n){let s=new it;i.add(s),s.name="万枪天降 · 龙吟",s.visible=!1;let r={value:0},a={value:-1},o={value:null},c=Hu().then(L=>o.value=L);function l(L,B,U,z,G,F={}){let q=new $e({vertexShader:B,fragmentShader:U,uniforms:{time:r,impact:a,crest:o},blending:Yt,depthWrite:!1,transparent:!0,forceSinglePass:!0,side:vt,...F}),K=G?new zi(L,q,ms):new Ie(L,q);return G&&K.instanceMatrix.setUsage(zn),K.renderOrder=z,K.frustumCulled=!1,s.add(K),K}let h=new rt(1,1),u=l(h,"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",c_,1,!1,{blending:kn}),d=l(x_(),m_,g_,3,!1),m=l(e.geometry,l_,h_,4,!0,{vertexColors:!0,blending:kn}),g=l(h,u_,d_,5,!0),x=l(h,f_,p_,1,!0),f=new dt,p=gs(),y=gs(),b=gs(),v=gs(),S=gs(),w=Array.from({length:ms},()=>gs()),R=[],E=0,T=null;function _(L,B,U){T=L.action,R=B.slice(),E=U,s.visible=!0,v.set(L.x,0,L.z),r.value=0,a.value=-1,u.rotation.set(-Math.PI*.5,E,0,"YXZ"),u.position.copy(v),u.position.y=.045,d.position.copy(v),P(0,L)}function A(){s.visible=!1,r.value=0,a.value=-1,R=[],T=null}function C(){if(!(!s.visible||a.value>=0)){a.value=0;for(let L=0;L<ms;L++){let B=R[L],U=w[L];B&&U.set(B.x,.032,B.z),f.position.copy(U),f.position.y=.059,f.rotation.set(-Math.PI*.5,L*2.399,0,"YXZ"),f.scale.setScalar(2.4+L%4*.28),f.updateMatrix(),x.setMatrixAt(L,f.matrix),t.burst(U.x,.09,U.z,L*2.39,14,L%3?[2.4,1.18,.29]:[.28,1.1,2.11],5.8,Math.PI)}t.burst(v.x,.16,v.z,0,64,[.48,1.4,2.25],9.33,Math.PI),x.instanceMatrix.needsUpdate=!0}}function P(L,B){if(!s.visible)return;if(a.value<0&&B.action!==T){A();return}if(a.value>=0&&(a.value+=L),a.value>.84){A();return}let U=a.value,z=r.value=U<0?Math.min(T.t,Vu):Vu+U,G=n.aspect,F=G<.9?Ze(G*1.36,.54,1):Ze(G/.95,.86,1),q=((.29+.71*He(z/.42))*12.71+Math.max(0,U)*1.38)*F;if(u.scale.setScalar(q),d.visible=z<1.25,x.visible=U>=0,m.visible=z>.201&&U<.75,g.visible=z>.201&&U<.39,!!m.visible){for(let K=0;K<ms;K++){let oe=K*7%ms/ms,_e=E+a_*K/ms+.72*(.84-Math.min(z,.84)),D=E+K*2.39996+.37,H=2.05+3.87*Math.sqrt(oe),j=w[K],Z=R[K];U<0&&(Z?j.set(Z.x,.032,Z.z):j.set(v.x+Math.sin(D)*H,.032,v.z+Math.cos(D)*H));let ae=He((z-.19-oe*.235)/.238),ce=Math.max(1e-5,ae)*(1.12+.27*oe),he=Ze((z-.674-.081*oe)/(Vu-.674-.081*oe)),we=He((z-.526)/.391),$=(4.42+1.38*(K%2))*(.28+.72*F);b.set(v.x+Math.sin(_e)*$,1.53+oe*1.98+.34*Math.cos(_e),v.z+Math.cos(_e)*$),p.set(-.37*Math.sin(_e)-.09,-1,-.37*Math.cos(_e)).normalize(),p.lerp(S.set(-.231+.157*Math.sin(D),-1,.165*Math.cos(D)).normalize(),we).normalize(),y.copy(j).addScaledVector(p,-(1-he*he*he)*(3.76+1.11*oe)),f.position.copy(b).lerp(y,we).addScaledVector(p,-1.87*ce),f.quaternion.setFromUnitVectors(o_,p),f.scale.set(ce*1.28,ce,ce*1.28),f.updateMatrix(),m.setMatrixAt(K,f.matrix),g.setMatrixAt(K,f.matrix)}m.instanceMatrix.needsUpdate=g.instanceMatrix.needsUpdate=!0}}return{group:s,ready:c,spears:m,sigil:u,tails:g,cracks:x,castSpell:_,land:C,update:P,clear:A,center:v,get time(){return r.value},get impact(){return a.value}}}var cn=Math.PI,_a=(...i)=>new O(...i),v_=_a(0,1,0),y_="varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",__={arc:`
  float u=st.x,edge=st.y;float front=min(1.22,age*3.2+.19);float behind=front-u;
  float f=n(vec2(u*9.-age*2.,edge*13.+age));
  float mask=smoothstep(.0,.115,behind)*smoothstep(.0,.16,u)*(1.-smoothstep(.78,1.,u));
  float width=sin(3.14159*u)*.68+.28;
  float y=(1.-edge)/width;
  float streaks=n(vec2(u*5.-age*1.8,edge*49.-age*2.));
  float line=(1.-smoothstep(.006,.042,abs(y-.063+.016*f)))+.7*(1.-smoothstep(.004,.014,abs(y-.18+.067*f)));
  float spread=pow(max(0.,1.-y),3.35);
  float etch=smoothstep(.04,.22,f+streaks*.36+.07-age*.77-.22*y);
  alpha=mask*etch*(1.-smoothstep(.57,1.,age))*(line*.81+spread*(.18+streaks*.73));
  if(style<.5){alpha=mask*etch*pow(clamp(1.-y,0.,1.),.49)*.82*(1.-smoothstep(.46,1.,age));col=vec3(.001,.004,.012);}
  else col=mix(col,vec3(1.56,2.42,2.68),smoothstep(.51,1.,line));
 `,ring:`
  vec2 q=st*2.-1.;float r=length(q),a=atan(q.y,q.x);
  float e=abs(r-mix(.12,.972,1.-pow(1.-age,3.)));
  alpha=((1.-smoothstep(.002,.016,e))*.91+.33*exp(-e*28.))*(1.-age)*smoothstep(.04,.36,n(q*12.)+.4-age*.31);
 `,sigil:`
  vec2 q=st*2.-1.;float r=length(q),a=atan(q.y,q.x);
  float turn=age*1.3,delta=abs(fract((a+turn)*1.27324+.5)-.5);
  float oct=r*cos(delta*.7854);
  float glyph=abs(fract((a-turn)*5.093+.5)-.5);
  float brush=step(.46,hash(vec2(floor((a-turn)*5.093+.5),floor(r*52.))));
  float arcs=abs(fract(28.*r)-.52);
  float trigram=(1.-smoothstep(.14,.25,arcs))*(1.-smoothstep(.22,.235,delta))*smoothstep(.013,.034,delta+.13*brush)*step(.6,r)*step(r,.71);
  float lines=min(min(abs(r-.9),abs(r-.58)),min(abs(r-.742),abs(r-.949)));
  float g=step(.77,r)*step(r,.877)*(1.-smoothstep(.06,.11,abs(glyph-.22*brush)))*step(.08,glyph+brush);
  float star=min(abs(oct-.47),abs(oct-.31));
  vec2 curl=vec2(fract((a+turn)*1.27324+.5)-.5,(r-.485)*6.3);
  float swirl=length(curl)-(.243+.063*sin(atan(curl.y,curl.x)*2.+turn*4.));
  float cloud=exp(-abs(swirl)*58.)*smoothstep(.0,.14,abs(curl.x)+.045);
  float reveal=1.-smoothstep(age*4.,age*4.+.1,r);
  alpha=(.39*cloud+.78*trigram+.52*g+1.-smoothstep(.002,.01,lines)+.34*exp(-lines*36.)+.63*(1.-smoothstep(.002,.009,star)))*reveal*(1.-smoothstep(.58,1.,age));
 `,crack:`
  vec2 q=st*2.-1.;float r=length(q);
  float theta=atan(q.y,q.x);float a=theta*1.59+n(q*7.)*.58+.5*n(q*21.);
  float g=abs(fract(a)-.5)*max(r,.04);
  alpha=((1.-smoothstep(.004,.022,g))*.62+.24*exp(-g*14.))*(1.-smoothstep(.29,.97,r))*(1.-smoothstep(.34,1.,age));
 `,beam:`
  float r=abs(st.x-.5)*2.;float y=st.y;
  float f=n(vec2(st.x*17.,st.y*4.-age*4.));
  alpha=(.44*exp(-r*4.)+.7*exp(-r*22.))*(1.-y)*(.46+.6*f)*(1.-smoothstep(.31,.99,age));
 `};function bs(i,e,t=1,n={}){return new $e({uniforms:{age:{value:0},color:{value:new Fe(...e)},style:{value:t}},transparent:!0,blending:t===0?kn:Yt,depthWrite:!1,side:vt,forceSinglePass:!0,vertexShader:y_,fragmentShader:`
 varying vec2 st;uniform vec3 color;uniform float age,style;
 ${zt}
 void main(){vec3 col=color;float alpha=0.;
 ${__[i]||i}
 gl_FragColor=vec4(min(col,vec3(2.76)),clamp(alpha,0.,.98));
 }`,...n})}var xs=[.16,1.03,1.89],Vt=[2.18,1.12,.31],wr=[1.51,1.94,2.44],ya=new rt(1,1);function Gu(i){let e=new rt(1,1,90,4),t=e.attributes.position,n=e.attributes.uv;for(let s=0;s<t.count;s++){let r=n.getX(s),a=n.getY(s),o=(r-.5)*i,c=.38+a*.62;t.setXYZ(s,Math.sin(o)*c,(r-.5)*.15,Math.cos(o)*c)}return t.needsUpdate=!0,e}var Gp=[Gu(2.26),Gu(3.74),Gu(cn*1.82)];function M_(i){let t=new Float32Array(2160),n=new Float32Array(720*3),s=new Float32Array(720),r=Kn(3142),a=Array(720),o=new Qe,c=0;for(let[y,b,v]of[["position",t,3],["shade",n,3],["weight",s,1]])o.setAttribute(y,new ut(b,v).setUsage(zn));let l=new $e({transparent:!0,depthWrite:!1,blending:Yt,vertexShader:`
 attribute vec3 shade;attribute float weight;varying vec3 col;varying float a;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);col=shade;a=weight;gl_Position=projectionMatrix*p;gl_PointSize=clamp(weight*51./max(.2,-p.z),1.,16.);}`,fragmentShader:"varying vec3 col;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(col,min(1.,a)*(1.-smoothstep(.015,.5,d)));}"}),h=new Hi(o,l);h.frustumCulled=!1,h.renderOrder=7,i.add(h);let u=new Qe,d=new Float32Array(720*6),m=new Float32Array(720*6);u.setAttribute("position",new ut(d,3)),u.setAttribute("color",new ut(m,3));let g=new Vi(u,new ls({transparent:!0,vertexColors:!0,blending:Yt,depthWrite:!1,opacity:.89}));g.frustumCulled=!1,g.renderOrder=6,i.add(g);function x(y,b,v,S,w,R=Vt,E=5,T=1.25){for(let _=0;_<w;_++){let A=c++%720,C=S+(r()*2-1)*T,P=E*(.1+.98*r()),L=.15+r()*.39;a[A]={x:y,y:b,z:v,dx:P*Math.sin(C),dz:P*Math.cos(C),dy:P*(r()*1.19-.14),life:L,t:0,r:.62+r()*.68},n.set(R.map(B=>B*(.7+r()*.45)),A*3)}}function f(y){for(let b=0;b<720;b++){let v=a[b];if(!v)continue;if(v.t+=y,v.t>v.life||v.y<0){a[b]=null,s[b]=0,m.fill(0,b*6,b*6+6);continue}v.x+=v.dx*y,v.z+=v.dz*y,v.dy-=10.9*y,v.y+=v.dy*y;let S=1-v.t/v.life;s[b]=v.r*S;let w=b*3,R=b*6;d[R]=t[w]=v.x,d[R+1]=t[w+1]=v.y,d[R+2]=t[w+2]=v.z,d[R+3]=v.x-v.dx*.042*S,d[R+4]=v.y-v.dy*.042*S,d[R+5]=v.z-v.dz*.042*S;for(let E=0;E<3;E++)m[R+E]=n[w+E]*S,m[R+3+E]=0}for(let b of Object.values(o.attributes))b.needsUpdate=!0;for(let b of Object.values(u.attributes))b.needsUpdate=!0}function p(){a.fill(null),s.fill(0),m.fill(0)}return{burst:x,update:f,clear:p,points:h,strokes:g}}function Wp(i,e){let t=new it;t.name="枪气",i.add(t);let n=M_(t),s=[],r=pc(),a=0,o=new Map,c=[];function l(_,A,C=1){let P=_+"-"+C;o.has(P)||o.set(P,[]);let B=o.get(P).pop()||bs(_,A,C);return B.userData.bin=P,B.uniforms.color.value.setRGB(...A),B.uniforms.age.value=0,B}function h(_){let A=o.get(_.userData.bin);A&&A.length<16?A.push(_):_.dispose()}let u=r("spear"),d=Hp(t,u,n,e),m=new Ie(ya,bs("sigil",Vt));m.rotation.x=-cn/2,m.renderOrder=1,t.add(m),m.visible=!1;function g(_,A,C,P){let L={mesh:_,life:A,age:0,apply:C,clean:P};return s.push(L),t.add(_),C(0,0),L}function x(_,A,C,P,L=xs,B=.5,U=.043){let z=new Ie(ya,l(_,L));z.rotation.x=-cn/2,z.scale.setScalar(2*P),z.position.set(A,U,C),z.renderOrder=1,g(z,B,G=>z.material.uniforms.age.value=G)}function f(_,A,C,P,L,B,U){let z=new Ie(ya,l("beam",B));z.scale.set(L,P,1),z.position.set(_,A+P*.5,C),z.renderOrder=3,g(z,U,G=>z.material.uniforms.age.value=G)}function p(_){let A=e.aspect<.9,C=A?Math.hypot(8.7-.72,8.28-1):Math.hypot(8.12-.72,7.44-1),P=e.position;return Ze(Math.hypot(P.x-_.x,P.y-1,P.z-_.z)/C,1,A?1.14:1.5)}function y(_,A){let C=A==="wheel",P=A==="lift",L=A==="sweep",B=A==="counter"?Vt:xs,U=Gp[C?2:L?1:0];for(let z=0;z<3;z++){let G=l("arc",z===2?[.35,.66,.93]:B,z===0?0:1),F=new Ie(U,G);F.renderOrder=2+z;let q=Ut[A].range*(z===1?1:z===2?.85:1.07);g(F,(C?.68:.39)*(z===0?1.32:z===2?.81:1),K=>{G.uniforms.age.value=K;let oe=P||L?p(_):1,_e=q*(.41+.6*yi(K*1.88))*oe;F.scale.set(_e,oe,_e),F.position.set(_.x,1.03+z*.063,_.z),F.rotation.set(-.09+z*.047,_.yaw+(K-.35)*(C?3.7:.92),P?.57:L?-.16:C?.03:.25,"YXZ")})}}function b(){let _=new it,A=u.clone();A.material=u.material.clone(),A.material.color.setRGB(.76,1.26,1.65),A.material.emissive.setRGB(.25,.68,1.02),A.material.transparent=!0,A.material.onBeforeCompile=P=>{P.uniforms.age={value:0},A.userData.uniform=P.uniforms.age,P.vertexShader=`varying vec3 vp;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vp=position;`),P.fragmentShader=`uniform float age;varying vec3 vp;
`+zt+`
`+P.fragmentShader.replace("#include <opaque_fragment>",`
    if(n(vp.xy*16.+vp.z*11.)+vp.y*.155<(age-.56)*3.15)discard;
    outgoingLight+=vec3(.25,.48,.64);
#include <opaque_fragment>`)},A.material.customProgramCacheKey=()=>"spectral-spear",A.castShadow=!1,_.add(A);let C=[];for(let P=0;P<2;P++){let L=new Ie(ya,bs("beam",wr));L.rotation.set(0,P*cn*.5,cn),L.position.y=-1.39,L.scale.set(.52,4.9,1),_.add(L),C.push(L)}return{o:_,m:A,trails:C}}function v(_,A,C,P,L=1){let B=c.pop()||b(),{o:U,m:z,trails:G}=B,F=A.clone().normalize();return U.quaternion.setFromUnitVectors(v_,F),g(U,P,K=>{let oe=yi(K*1.9);U.position.copy(_).addScaledVector(F,C*oe*L),U.scale.setScalar((.42+.37*yi(K*3))*L),z.userData.uniform&&(z.userData.uniform.value=K),z.material.opacity=1-He((K-.59)/.4);for(let _e of G)_e.material.uniforms.age.value=Ze(K*1.56)},()=>{if(c.length<10)c.push(B);else{z.material.dispose();for(let K of G)K.material.dispose()}})}async function S(_,A,C){let P=new it;P.visible=!1,t.add(P);let L=b();P.add(L.o);let B=["arc","beam","ring","crack"].map(z=>l(z,xs));for(let z of B)P.add(new Ie(ya,z));let U=_.getRenderTarget();try{_.setRenderTarget(C);let z=_.compileAsync(t,e,A);_.setRenderTarget(U),await z}finally{_.setRenderTarget(U),t.remove(P),P.remove(L.o),c.push(L);for(let z of B)h(z)}}function w(_,A){let{p:C,e:P,a:L,id:B}=A;if(_==="start"&&(B==="storm"&&d.castSpell(C,A.targets||[],A.cameraYaw||0),B==="wheel"&&x("sigil",C.x,C.z,3.91,xs,1.16)),_==="swing"){if(L.id==="storm")return;if(["wheel","lift","sweep","counter"].includes(L.id))y(C,L.id);else{let U=_a(Math.sin(C.yaw),.025,Math.cos(C.yaw)),z=L.id==="stab"?p(C)*(e.aspect<.9?1:1.051):1;v(_a(C.x,1.13,C.z),U,L.id==="charge"?6.38:2.03,.38,z),x("ring",C.x,C.z,1.74*z,xs,.35)}}if(_==="impact"){if(L.id==="storm"&&d.land(),L.id==="charge"){for(let U=0;U<8;U++){let z=L.yaw+U*cn*.25;v(_a(C.x,1,C.z),_a(Math.sin(z),.065,Math.cos(z)),2.86,.52)}x("ring",C.x,C.z,3.2,wr,.51)}(L.id==="wheel"||L.id==="storm")&&(x("ring",C.x,C.z,L.id==="wheel"?4.3:6.4,wr,.63),a=.103)}if(_==="hit"){let U=L+(B==="sweep"||B==="wheel"?1.18:B==="lift"?-.94:0),z=P.x-Math.sin(L)*(P.radius+.08),G=P.z-Math.cos(L)*(P.radius+.08),F=P.kind==="chief"?1.39:1.099,q=Ut[B].heavy;n.burst(z,F,G,U,q?36:21,Vt,q?7:5,1.06),n.burst(z,F,G,U,9,wr,4,.96),A.shatter&&x("ring",P.x,P.z,1.55,Vt,.47),a=Math.max(a,q?.101:.046)}if(_==="dodge"||_==="blink"){let U=A.old||C;x("ring",U.x,U.z,1.15,wr,.34),n.burst(U.x,.13,U.z,C.dodgeYaw??C.yaw,17,xs,3.4)}if(_==="perfect"||_==="parry"||_==="block"){let U=A.toward??C.yaw;n.burst(C.x+Math.sin(U)*.54,1.24,C.z+Math.cos(U)*.54,U,44,Vt,6.95,2.22),x("ring",C.x,C.z,_==="block"?1.21:2.5,Vt,.59),a=.086}if(_==="hurt"&&(n.burst(C.x,1.14,C.z,C.yaw+cn,13,[1.9,.28,.08],4),a=.13),_==="shatter"){let U=A.arrow;n.burst(U.x,1,U.z,0,19,wr,4,cn)}if(_==="open"||_==="rage"){let U=_==="open"?{x:0,z:-12.24}:P;x("ring",U.x,U.z,4.35,Vt,.82),n.burst(U.x,.27,U.z,0,84,_==="open"?Vt:[2.1,.28,.027],7.9,cn),a=_==="open"?.18:.112}if(_==="chime"){let U=A.loot;x("ring",U.x,U.z,.97,U.kind==="jade"?[.23,1.92,.81]:U.kind==="crystal"?xs:Vt,.64),n.burst(U.x,.16,U.z,0,12,Vt,2.34,cn)}if(_==="foeSwing"&&L.id!=="arrow"){let U=L.yaw;if(L.id==="slam")x("ring",L.x,L.z,L.range,[2.38,.28,.049],.54),x("crack",L.x,L.z,L.range,Vt,1.17),n.burst(P.x,.17,P.z,0,102,Vt,9.5,cn),a=.155;else if(L.id==="rush")f(P.x,0,P.z,3,1.36,Vt,.51),n.burst(P.x,.16,P.z,U+cn,37,Vt,5.5,1.05);else{let z=l("arc",[1.92,.39,.105]),G=new Ie(Gp[0],z);G.renderOrder=3,g(G,L.id==="fan"?.49:.32,F=>{z.uniforms.age.value=F;let q=L.range*(.47+.53*yi(F*1.7));G.position.set(L.x,1.06,L.z),G.scale.set(q,.67,q),G.rotation.set(.058,U+(F-.36)*.58,.25,"YXZ")})}}if(_==="wall"){let U=A.arrow;n.burst(U.x,1.03,U.z,U.yaw+cn,7,Vt,2.2)}_==="broken"&&(x("ring",P.x,P.z,2.1,Vt,.45),n.burst(P.x,1.4,P.z,0,45,Vt,6,cn))}function R(_){let A=s[_];t.remove(A.mesh),A.clean?A.clean():h(A.mesh.material),s.splice(_,1)}function E(_,A){a*=Math.exp(-18*_),d.update(_,A),m.visible=A.counter>0,m.position.set(A.x,.045,A.z),m.scale.setScalar(2),m.material.uniforms.age.value=.35+Math.sin(A.clock*13)*.08;for(let C=s.length-1;C>=0;C--){let P=s[C];if(P.age+=_,P.age>=P.life){R(C);continue}P.apply(P.age/P.life,P.age)}n.update(_)}function T(){d.clear();for(let _=s.length-1;_>=0;_--)R(_);n.clear(),m.visible=!1,a=0}return{root:t,dragon:d,prime:S,emit:w,update:E,clear:T,pool:n,mark:x,active:s,get shake(){return a}}}var wa=Math.PI,Wu=(...i)=>new O(...i),w_=Wu(0,1,0),S_=new rt(1,1),T_=`
 vec2 q=vec2(st.x-.5,.5-st.y)*2.;
 float r=length(q),a=abs(atan(q.x,q.y));
 float cap=1.-smoothstep(.98,1.,r);
 float band=(1.-smoothstep(style-.019,style,a))*cap;
 float edge=min(abs(r-.962),abs(a-style+.043)*r);
 float flow=abs(fract(r*7.-age*3.91+a*.17)-.49);
 float sweep=.37*(1.-smoothstep(.012,.115,flow));
 float impact=exp(-abs(r-age*.97)*47.);
 float pulse=smoothstep(.76,1.,age);
 alpha=band*(.11+age*.12+.17*pulse+sweep*(.35+age*.65)+.7*exp(-edge*79.)+.71*impact);
 col=mix(col,vec3(2.78,1.06,.14),max(impact,exp(-edge*49.)));
`,A_=`
 float x=abs(st.x-.5)*2.,t=1.-st.y;
 float taper=1.-smoothstep(.79,.99,t);
 float side=taper-x;
 float line=1.-smoothstep(.015,.067,abs(side-.085));
 float teeth=abs(fract(t*6.+x*.38-age*3.2)-.49);
 float waves=1.-smoothstep(.02,.12,teeth);
 float flash=exp(-abs(age-t)*31.);
 alpha=step(.01,side)*(.17+.51*line+.36*waves+.55*flash+.22*age);
 col=mix(col,vec3(2.4,1.1,.14),line*.6+flash*.4);
`,E_=`
 vec2 q=st*2.-1.;float r=length(q);
 float turn=fract(atan(q.x,q.y)*.15915494+1.);
 float written=step(turn,age);
 float line=smoothstep(.883,.905,r)*(1.-smoothstep(.963,.983,r));
 float teeth=step(.55,fract(turn*56.))*smoothstep(.817,.88,r)*(1.-step(.91,r));
 float wave=exp(-abs(r-.91*age)*37.);
 float veins=pow(n(q*14.+age*1.82),4.);
 float heat=smoothstep(.57,1.,age);
 alpha=(1.-smoothstep(.976,1.,r))*(.17+line*(.23+.66*written)+.5*teeth+.37*wave+age*.19+veins*.58+.14*heat);
 col=mix(col,vec3(2.62,1.01,.14),clamp((line+teeth)*written+wave*.48,0.,1.));
`,qp=`
 float x=abs(st.x-.5)*2.,y=st.y;
 float dust=pow(n(vec2(st.x*8.,y*5.-age*2.)),3.);
 float bloom=exp(-style*x*x);
 alpha=(1.-smoothstep(.57,1.,x))*(bloom*.72+dust*.35)*pow(1.-y,1.45)*(.83+.17*sin(age*4.2));
`,R_=`
 vec2 q=st*2.-1.;float r=length(q);
 alpha=(.64*exp(-abs(r-.76)*52.)+.23*(1.-r))*sin(age*1.15+1.6)*.27+.37*exp(-abs(r-.7)*61.)+.26*exp(-r*2.);
`,C_=`
 vec2 q=st*2.-1.;float r=length(q);float cross=min(abs(q.x),abs(q.y));
 alpha=(.46*exp(-cross*42.)+.84*exp(-r*4.))*(1.-smoothstep(.19,.94,r));
`,P_=[1.96,.087,.026],I_=[1.56,.37,.064],qu={jade:[.08,1.48,.67],crystal:[.14,.71,2.27],seal:[2.38,1.07,.15]};function Ma(i,e,t=1){let n=new Ie(S_,bs(i,e,t));return n.renderOrder=2,n}function L_(i){let e=new Fe(...qu[i]),t=new it,n=new wt({color:e,emissive:e,emissiveIntensity:.39,roughness:.26,metalness:.39}),s=new wt({color:16174451,metalness:.46,roughness:.34,emissive:6894100});function r(a,o=0,c=n,l=0){let h=new Ie(a,c);return h.position.set(0,o,l),t.add(h),h}if(i==="jade")r(new Bn(.174,.065,8,24)),r(new Bn(.105,.014,6,24),0,s),r(new pi(.044),.21,s);else if(i==="crystal")r(new pi(.17)).scale.y=1.78,r(new Bn(.188,.014,5,4),0,s).rotation.x=.87;else{r(new pn(.25,.41,.044));for(let a of[-1,1])r(new pn(.28,.032,.065),a*.18,s);for(let a of[-1,1])r(new Bn(.087,.017,4,4),0,s,.029*a)}return t}function D_(){let i=new it,e=new Ie(new mn(.015,.017,.91,6),new Ot({color:11833440})),t=new Ie(new On(.061,.245,4),new Ot({color:16767901}));t.position.y=.53;let n=new Ie(new mn(.015,.057,.21,4),new Ot({color:8788241}));n.position.y=-.421,i.add(e,t,n);for(let s=0;s<2;s++){let r=Ma(qp,[1.65,.59,.19],5);r.rotation.set(0,s*wa/2,wa),r.scale.set(.134,1.69,1),r.position.y=-.54,i.add(r)}return i}function Xp(i,e){let t=new Map,n=new Map,s=new Map,r=[],a=[],o=[],c=Object.fromEntries(Object.keys(qu).map(p=>[p,L_(p)])),l=D_(),h=(p,y,b)=>{let v=p.findIndex(w=>w.userData.key===y),S=v>=0?p.splice(v,1)[0]:b();return S.userData.key=y,i.add(S),S};function u(p,y,b=()=>!0){for(let[v,S]of p)b(v)&&(i.remove(S),y.push(S),p.delete(v))}function d(p){u(t,r,y=>!y.attack||y.attack!==t.get(y).userData.attack||y.attack.t>=y.attack.wind||y.hp<=0);for(let y of p.enemies){let b=y.attack;if(!b||b.t>=b.wind||y.hp<=0)continue;let v=b.id==="rush"||b.id==="arrow",S=b.id==="slam";if(!t.has(y)){let E=h(r,b.id,()=>Ma(v?A_:S?E_:T_,S?P_:b.id==="arrow"?I_:[1.64,.19,.049],b.cone||1));E.rotation.order="YXZ",E.rotation.x=-wa*.5,E.userData.attack=b,t.set(y,E)}let w=t.get(y),R=_i(b.yaw,v?b.range*.5:0);w.position.set(b.x+R.x,.048,b.z+R.z),w.rotation.y=b.yaw,w.scale.set(v?b.id==="rush"?b.width*2:.135:2*b.range,v?b.range:2*b.range,1),w.material.uniforms.age.value=Ze(b.t/b.wind)}}function m(p){u(s,o,y=>!p.arrows.includes(y));for(let y of p.arrows){s.has(y)||s.set(y,h(o,"arrow",()=>l.clone()));let b=s.get(y);b.position.set(y.x,1.36-.19*y.t*y.t,y.z),b.quaternion.setFromUnitVectors(w_,Wu(y.vx,-.38*y.t,y.vz).normalize())}}function g(p){let y=new it,b=qu[p],v=c[p].clone(),S=Ma(R_,b);S.rotation.x=-wa/2,S.scale.setScalar(1.35);let w=Ma(C_,b);y.add(v,S,w);for(let[R,E,T]of[[.14,3.4,3],[.52,2.84,4.5],[1.38,1.84,7.6]]){let _=Ma(qp,b,T);_.scale.set(R,E,1),_.position.y=E*.5,y.add(_)}return y}function x(p){u(n,a,y=>!p.loots.includes(y));for(let y of p.loots){n.has(y)||n.set(y,h(a,y.kind,()=>g(y.kind)));let b=n.get(y),[v,S,w,...R]=b.children;b.position.set(y.x,.059,y.z),v.position.y=w.position.y=y.y,v.rotation.set(.23+Math.sin(4.2*y.t)*.11,y.t*3.45,.07),v.scale.setScalar(1),S.visible=y.landed&&!y.fly,w.visible=!0,w.quaternion.copy(e.quaternion),w.scale.setScalar(1.28);for(let E of R)E.visible=S.visible,E.rotation.y=p.cameraYaw,E.material.uniforms.age.value=y.t;if(S.material.uniforms.age.value=y.t,y.fly){let E=Ze(y.fly/.53),T=He(E),_=Wu(y.x,y.y+.06,y.z).project(e);(_.z>1||_.z<-1)&&_.set(0,-.17,.965);let A=y.kind==="jade"?.84:.69;_.z=Math.min(.99,_.z),_.x=_.x*(1-T)-(e.aspect<.9?.56:.8)*T,_.y=_.y*(1-T)+A*T+.42*Math.sin(wa*E),_.z=_.z*(1-T)+.96*T,b.position.copy(_.unproject(e)),v.position.y=w.position.y=0,v.scale.setScalar(1-.86*E),w.scale.setScalar(1.12-.77*E)}}}function f(){u(t,r),u(n,a),u(s,o)}return{tokens:n,shots:s,alerts:t,clear:f,draw(p){d(p),m(p),x(p)}}}var Sa=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),jp={axis:[.75,.54,.41],mid:[-.04,1.502,.427],torso:[0,0,0]},U_={fan:[[[-.83,.54,-.012],[-.16,1.76,.26],[-.55,-.07,.11]],[[.54,-.44,.79],[.015,1.39,.56],[.44,.37,.21]],[[.85,-.22,.46],[.18,1.19,.44],[.68,.29,-.06]]],slam:[[[.13,.91,-.32],[-.095,2.18,.18],[-.21,-.32,.11]],[[.046,-.55,.811],[.015,1.21,.55],[.16,.54,.02]],[[.21,-.71,.66],[.07,1.13,.56],[.246,.44,.04]]],rush:[[[.81,.06,.64],[-.25,1.42,.34],[-.45,.14,.12]],[[.2,.07,.98],[-.12,1.31,.71],[-.23,.39,.06]],[[.26,.024,.96],[-.076,1.46,.62],[.05,.19,.016]]]};function Yp(i){let e=i.attack;if(i.broken>0)return{torso:[-.13,.43,.12],axis:[.51,-.24,.7],mid:[0,1.18,.42]};if(!e)return i.rage?{torso:[0,.21,.037],axis:[.79,.15,.68]}:{};let t=e.t,n=e.wind,s=He(t/(n-.19)),r=yi((t-n+.105)/.17),a=He((t-n-.09)/(e.id==="rush"?.41:.23)),o=He((t-n-.37)/Math.max(.11,e.duration-n-.37));if(e.id==="arrow")return{pull:s*(1-r),torso:[s*(1-r)*.58,-s*.05,0]};if(i.kind==="chief"){let h=U_[e.id],u={};for(let[d,m]of["axis","mid","torso"].entries()){let g=Sa(jp[m],h[0][d],s),x=Sa(h[1][d],h[2][d],a);u[m]=Sa(Sa(g,x,r),jp[m],o)}return u}let c=r*(1-o),l=s*(1-o);return{axis:Sa([.015,.84,.56],i.kind==="elite"?[-.83+r*1.67,.06,.87]:[.109,-.04,.998],l),mid:[-.37+.12*c,1.03+.195*l,.18-.38*l+.94*c],cover:[.27+.11*l,1.033-.02*l,.36-.29*c],torso:[-.46*l+.67*c,.22*c,.05*l]}}var k_=`
 float u=st.x,v=st.y;
 float wave=n(vec2(v*29.+age*1.34,u*5.6));
 float line=1.-smoothstep(.01,.08,abs(v-.91+.04*wave));
 float falloff=smoothstep(.02,.83,u)*smoothstep(.05,.86,v);
 float ribbon=smoothstep(.09,.75,wave-.35*(1.-u));
 alpha=(line+(.22+.46*ribbon)*falloff)*pow(max(u,.001),.9);
 col=mix(col,vec3(1.94,2.41,2.65),line);
`;function Kp(i,e){let s=bs(k_,[.14,.92,1.63]),r=new Qe,a=new ut(new Float32Array(120),3),o=new ut(new Float32Array(80),2);r.setAttribute("position",a.setUsage(zn)),r.setAttribute("uv",o.setUsage(zn));let c=[];for(let g=0;g<19;g++){let x=g*2;c.push(x,x+1,x+2,x+2,x+1,x+3)}r.setIndex(c);let l=new Ie(r,s);l.renderOrder=5,l.frustumCulled=!1,l.visible=!1,i.add(l);let h=null,u=[];function d(){u.length=0,l.visible=!1,h=null}function m(g){let x=g.p,f=x.action,p=g.time;if(f&&f!==h&&(d(),h=f),f){let y=Ut[f.id];if(f.t>y.wind*.73&&f.t<=y.over+.031&&p!==u.at(-1)?.t){let b=e.tip(1.57),v=e.tip(.76);u.length&&b.distanceTo(u.at(-1).tip)>4&&(u.length=0),u.push({t:p,tip:b,inside:v})}}for(;u.length>20||u.length&&u[0].t<p-.146;)u.shift();if(u.length<2){l.visible=!1;return}l.visible=!0,s.uniforms.age.value=p%10;for(let y=0;y<u.length;y++){let b=u[y],v=y*2,S=1-(p-b.t)/.146;a.setXYZ(v,b.inside.x,b.inside.y,b.inside.z),a.setXYZ(v+1,b.tip.x,b.tip.y,b.tip.z),o.setXY(v,S,0),o.setXY(v+1,S,1)}r.setDrawRange(0,(u.length-1)*6),a.needsUpdate=o.needsUpdate=!0}return{draw:m,clear:d,m:l}}var Ta=6,N_=11,F_=`
attribute vec4 contact;
attribute vec2 drift;
varying vec2 s;
varying vec3 stage;
varying vec2 ground;
void main(){
 s=position.xy;
 float seed=position.z;
 float t=contact.z;
 float power=contact.w;
 vec3 center=vec3(contact.x,.023,contact.y);
 vec4 view;
 if(seed<.5){
  center.xz+=s*(.31+power*.39);
  view=modelViewMatrix*vec4(center,1.);
  stage=vec3(t,power,0.);
 }else{
  float a=seed*2.39996;
  float r=fract(seed*.315+.31);
  float lift=power*(.83+.97*r);
  float dy=t*lift-4.905*t*t;
  center.y+=max(0.,dy);
  center.xz+=t*(vec2(sin(a),cos(a))*power*(1.09+.77*fract(seed*.73))+drift);
  view=modelViewMatrix*vec4(center,1.);
  view.xy+=s*vec2(.011,.014+.017*r)*power;
  stage=vec3(t,power,dy>0.?1.:-1.);
 }
 ground=center.xz;
 gl_Position=projectionMatrix*view;
}`,O_=zt+`
varying vec2 s;
varying vec3 stage;
varying vec2 ground;
void main(){
 if(stage.x<0.||stage.x>.51||stage.z<0.)discard;
 float r=length(s);
 float amount;
 if(stage.z>.5){
  amount=.64*(1.-smoothstep(.06,1.,r));
 }else{
  float age=stage.x/.51;
  float d=r-.105-.873*(1.-(1.-age)*(1.-age));
  float w=max(.014,fwidth(r)*.74);
  float line=1.-smoothstep(.0,w,abs(d));
  float echo=1.-smoothstep(.0,w,abs(d+.173));
  float grain=n(ground*27.);
  amount=(line+.37*echo)*(.086+.39*grain)*sqrt(max(.0,1.-age))*(1.-age);
 }
 gl_FragColor=vec4(vec3(.29,.59,.89)*stage.y,amount);
}`;function Zp(i,e){let t=new Vo,n=[],s=[];for(let x=0;x<=N_;x++){let f=n.length/3;n.push(-1,-1,x,1,-1,x,1,1,x,-1,1,x),s.push(f,f+1,f+2,f,f+2,f+3)}t.setAttribute("position",new ze(n,3)),t.setIndex(s);let r=x=>new di(new Float32Array(Ta*x),x).setUsage(zn),a=r(4),o=r(2);t.setAttribute("contact",a),t.setAttribute("drift",o),t.instanceCount=Ta;let c=new Ie(t,new $e({vertexShader:F_,fragmentShader:O_,transparent:!0,blending:Yt,depthWrite:!1,side:vt,forceSinglePass:!0}));i.add(c),c.frustumCulled=!1,c.name="雨阶 · 踏水",c.renderOrder=1;let l=["LeftToeBase","RightToeBase"].map(x=>({bone:e.bones[x],peak:0,p:new O})),h=0,u=-10,d=0;function m(){for(let x of l)x.peak=0;for(let x=0;x<Ta;x++)a.setXYZW(x,0,0,1,0);c.visible=!1,u=-10,h=d=0}function g(x,f){if(!f)return;let p=x.p;if(x.elapsed<u||x.outcome||x.phase==="gate"){c.visible&&m();return}for(let y=0;y<Ta;y++)a.setZ(y,Math.min(1,a.getZ(y)+f));for(let y of l){let b=y.bone.getWorldPosition(y.p);if(y.peak=Math.max(y.peak,b.y),!(b.y>.064)){if(y.peak>.102&&x.elapsed-u>.083&&!p.freeze){let v=Math.min(1.29,.45+.065*p.speed+.64*y.peak),S=p.dodge>0?p.dodgeYaw:p.yaw,w=Math.min(.91,p.speed*.169);a.setXYZW(h,b.x,b.z,0,v),o.setXY(h,-w*Math.sin(S),-w*Math.cos(S)),o.needsUpdate=!0,u=x.elapsed,d++,h=(h+1)%Ta}y.peak=0}}c.visible=x.elapsed-u<.72,c.visible&&(a.needsUpdate=!0)}return m(),{draw:g,clear:m,get count(){return d}}}var Jp=matchMedia("(prefers-reduced-motion: reduce)").matches,gc=(...i)=>new O(...i),Qp=(i,e,t)=>i+(e-i)*(1-Math.exp(-t*10.8));function $p(i,e,t,n,s,r){let a=new it;a.name="孤城守军",i.add(a);let o=Xp(a,e),c=Kp(a,n),l=pc(),h=Wp(a,e),u=_r(n),d=new Map,m=[],g,x,f=0,p=Zp(a,n),y=gc(),b=gc(),v=[];function S(C,P={}){C==="start"&&P.id==="storm"&&(P.targets=g.enemies.filter(L=>L.hp>0),P.cameraYaw=g.cameraYaw),h.emit(C,P),r(C,P),v.push({name:C,id:P.id??P.a?.id,t:g.time,amount:P.amount,kind:P.e?.kind}),v.length>80&&v.shift()}function w(C,P){let L=g.spawn(C,P),B=m.findIndex(z=>z.kind===C),U=B>=0?m.splice(B,1)[0]:Up(s[C==="chief"?"chief":"guard"],C,l);return U.locomotion={side:0,prev:null,cross:null},d.set(L,U),a.add(U.root),U.root.visible=!0,U.root.rotation.set(0,L.yaw,0),U.root.scale.setScalar(1),U.root.position.set(L.x,0,L.z),L}function R(){for(let C of d.values())m.push(C),a.remove(C.root);d.clear(),p.clear(),o.clear(),c.clear(),x=null,h.clear(),u.reset(),v.length=0,t.focus.y=-1,n.aura.value=0,n.root.visible=!1,n.root.rotation.set(0,0,0),n.silk.reset(),n.equip("auto"),a.visible=!1}function E(C,P=!1,L=!1){if(R(),a.visible=!0,n.root.visible=!0,g=np(S,C.god),g.wave=C.wave,g.cameraYaw=0,f=.18,g.entry=0,g.heldTime=0,g.following=!1,!P&&!C.training&&!L)x=op(g,w,C.wave);else if(!P){g.p.drawn=!0,g.p.soul=100;for(let[B,U]of[-2.3,0,2.3].entries())w(B===1?"elite":"guard",{x:U,z:1.53});if(w("bow",{x:2.26,z:-3}),w("chief",{x:-2.21,z:-3}),L){g.practice=!0,g.phase="practice",g.open=0,g.timer=0,g.peak=0,g.introStorm=.37;for(let B of g.enemies)B.home={x:B.x,z:B.z}}}return x&&C.wave===1&&(g.cameraYaw=e.aspect<.9?-.48:-1.31,g.entry=Jp?0:1),y.set(g.p.x-.72*Math.sin(g.cameraYaw),.82,g.p.z-.72*Math.cos(g.cameraYaw)),g}function T(C,P){let L=Math.cos(g.cameraYaw),B=Math.sin(g.cameraYaw),U=P.x,z=P.z,G={...P,x:U*L+z*B,z:z*L-U*B};g.entry>0&&((Math.abs(U)+Math.abs(z)>.08||P.attack||P.defend||P.dodge||P.charge||P.wheel||P.storm)&&(g.engaged=!0),g.entry=Math.max(0,g.entry-(g.engaged?3.55:.81)*C)),g.practice&&g.introStorm>0&&(P.attack||P.storm||P.charge||P.wheel||P.dodge||P.defend||U*U+z*z>.03?g.introStorm=0:(g.introStorm-=C)<=0&&(G.storm=!0));let F=g.p,q=P.repeat&&!P.defend&&!P.dodge&&!P.charge&&!P.storm&&!P.wheel;if(g.heldTime=q?g.heldTime+C:0,g.following=!1,g.heldTime>.235&&U*U+z*z<.012&&(g.phase==="fight"||g.practice)&&!F.counter&&!F.dodge&&!F.stun){let oe=Qo(g,F.yaw,25);if(oe&&(ft(F,oe)>(oe.kind==="chief"?2.68:2.39)||!Bt(F,oe,.1))&&(g.following=!0,G.attack=!1,!F.action)){let _e=tc(F,oe.x,oe.z,F.clock);G.x=Math.sin(_e),G.z=Math.cos(_e)}}let K=x?x.tick(C,G):ec(g,C,G);if(g.practice){F.action||(F.soul=100,F.cd.charge=F.cd.wheel=0);for(let oe of g.enemies)oe.dead>1.53&&(Object.assign(oe,oe.home,{dead:0,hp:oe.max,shield:oe.maxShield,attack:null,stun:0,kx:0,kz:0,broken:0,poise:0,flash:0}),oe.yaw=Math.atan2(F.x-oe.x,F.z-oe.z),d.get(oe).root.visible=!0)}h.update(K,g.p),f+=K}function _(C,P=!1){let L=g.p,B=e.aspect<.9,U=L.action,z=U?.id==="storm"?Math.min(He(U.t/.59),He((1.74-U.t)/.49)):0,G=g.cameraLift=Math.max(z,(g.cameraLift||0)-C*3.68),F=B?0:He((Math.abs(L.x)-5.4)/4.4)*Math.max(0,-Math.sign(L.x)*Math.sin(g.cameraYaw)),q=.72+F*.28,K=x&&g.wave===1?He((5-g.elapsed)/3.5):0,oe=L.x-Math.sin(g.cameraYaw)*q,_e=L.z-Math.cos(g.cameraYaw)*q-.93*F*K;g.phase==="gate"&&g.timer>da-2.53&&(P=!0),P||Math.hypot(y.x-L.x,y.z-L.z)>5.3?y.set(oe,.82,_e):(y.x=Qp(y.x,oe,C),y.z=Qp(y.z,_e,C));let D=F*(1-G),H=(B?9.35:11.43)+G*(B?2.23:1.94)+D*1.98;b.set(y.x+Math.sin(g.cameraYaw)*H,(B?8.56:9.39)+G*(B?4.05:3.75)-D*1.65,y.z+Math.cos(g.cameraYaw)*H),e.fov=B?50:36,e.updateProjectionMatrix();let j=y.clone(),Z=G*(B?1.69:1.39);if(j.x+=Z*Math.sin(g.cameraYaw),j.z+=Z*Math.cos(g.cameraYaw),g.entry>0){let he=He(g.entry);b.y+=he*(B?1.1:-2.62),b.x+=Math.sin(g.cameraYaw)*he*(B?1.82:4.13),b.z+=Math.cos(g.cameraYaw)*he*(B?1.82:4.13),j.y+=he*(B?.2:1.206)}if(g.phase==="gate"){let he=g.timer,we=g.chief,$=He(he/1.15)*He((da-he)/2.04),ie=He((he-1.27)/3.18),k=B?7.09:5.98;b.lerp(gc(-1.36+1.77*ie,.79+ie*.57,Math.max(-12.24,we.z)+k),$),j.lerp(gc(0,1.93-ie*.61,we.z),$)}let ae=g.phase==="gate"?1-He(g.timer/.85)*He((da-g.timer)/.96):1;t.focus.set(L.x,ae,L.z),e.position.copy(b),e.lookAt(j);let ce=Jp?0:h.shake;ce>.001&&(e.translateX(ce*Math.sin(g.elapsed*162)),e.translateY(ce*Math.cos(g.elapsed*117)*.68))}function A(){let C=f;f=0;let P=g.p;u.draw(P,C);let L=h.dragon.time;n.aura.value=.106+He(L/.42)*(1-He((L-.99)/.57))*.35,g.outcome==="defeat"&&(n.root.rotateX(-1.22*He(g.timer/.78)),n.root.position.y=.195*He(g.timer/.74)),p.draw(g,C),c.draw(g);for(let[B,U]of d){if(B.dead>.86){U.root.visible=!1;continue}let z=U.root;z.rotation.set(0,B.yaw,0),z.position.set(B.x+Math.sin(B.flash*157)*B.flash*.38,0,B.z),z.rotation.x=-(B.flash*.95+(B.stun>0?.08:0));let G=U.locomotion,F=B.kind==="chief",q=B.speed>.1&&!B.attack&&!B.dead,K=q?B.speed>(F?3.57:2.55)?"Run":"Walk":"Idle",oe=B.clock;if(q&&(oe=B.stride/(K==="Walk"?F?1.63:1.06:F?5.52:3.78)),B.attack&&(K=B.kind==="bow"?"Idle":"Slash",oe=(U.duration[K]||1)*Ze(B.attack.t/B.attack.duration,0,.997)),U.body.material.emissive.setRGB(B.flash*.58+(B.rage?.037:0),B.flash*.154,B.flash*.052),U.shield&&(U.shield.visible=B.shield>0),B.dead>0&&(z.rotation.x=-1.43*He(B.dead/.46),z.position.y=.21*He(B.dead/.37)-2.1*He((B.dead-.47)/.42)),K!==G.prev?.name&&(G.cross=G.prev?{...G.prev,weight:1}:null),G.cross&&(G.cross.weight=Math.max(0,G.cross.weight-(B.freeze>0?0:C)*(B.attack?16:8.7))),B.freeze||(G.side+=((q?Ze(B.side||0,-1.27,1.27):0)-G.side)*(1-Math.exp(-C*19))),U.pose(K,oe,{...B.pose||Yp(B),side:G.side,cross:G.cross}),G.prev={name:K,t:oe},B.kind==="chief"&&B.attack?.id==="slam"){let _e=Ze((B.attack.t-B.attack.wind+.56)/.56);z.position.y=.53*Math.sin(Math.PI*_e)}}_(C),e.updateMatrixWorld(!0),o.draw(g)}return{group:a,cues:o,rainSteps:p,ribbon:c,visuals:h,spawn:w,release:R,start:E,tick:T,draw:A,cameraPosition:_,events:v,units:d,get b(){return g}}}var Aa=(...i)=>i.some(e=>Rt.has(e)),Sr=(...i)=>i.some(e=>Zt.has(e));function em(i){return{x:nn.x+Aa("KeyD","ArrowRight")-Aa("KeyA","ArrowLeft"),z:nn.y+Aa("KeyS","ArrowDown")-Aa("KeyW","ArrowUp"),attack:i&&Sr("KeyJ","LMB"),charge:i&&Sr("KeyU"),wheel:i&&Sr("KeyI"),storm:i&&Sr("Space","KeyL"),defend:Aa("KeyK","RMB")||i&&Sr("KeyK","RMB"),dodge:i&&Sr("ShiftLeft","ShiftRight")}}function tm(i){let e=document.querySelector("#menu"),t=document.querySelector("#play"),n=document.querySelector("#exhibit"),s=e.querySelector(".loading"),r=g=>new Promise(x=>setTimeout(x,g)),a=Promise.resolve(),o=0;function c(g,x){o=Math.max(o,g);let f=o;return a=a.then(async()=>{s.querySelector("i").style.width=Math.round(100*f)+"%",s.querySelector("span").textContent=x,await r(178)}),a}async function l(g,x,f,p){await c(1,"入城"),s.hidden=!0,t.hidden=!g,n.parentElement.hidden=!1,n.onclick=x,t.onclick=f,e.querySelector("#practice").onclick=p,e.classList.add("live")}function h(g,x,f=1){let p=i.aspect,y=p<.9;i.fov=y?50:36,i.updateProjectionMatrix();let b=.055*Math.sin(g*.18),v=y?1.99:1.56,S=y?1.13:1.52,w=y?Math.max(6.09,3.54/p):6.67,R=y?.315:Math.min(1.96,p*.705);if(i.position.set(-R+Math.sin(b)*w,v+.051*Math.sin(.34*g),2.55+w*Math.cos(b)),i.lookAt(-R,S,2.55),x){let E=1-(1-f)**3;x.root.visible=f>.002,x.root.position.set(0,-.18*(1-E),2.55-.57*(1-E)),x.root.rotation.y=(y?4.12:3.97)-.12*(1-E),x.reveal.value=f*f*(3-2*f),x.pose(["Guard",.37+g*.51,1,!0]),x.silk.update(g,.016,.17,0,!0)}}let u=null,d=ua();Object.assign(d,{x:0,z:2.55,drawn:!0});function m(g,x,f){u||(u=_r(g));let p=i.aspect<.9,y=He(x/1.54),v=(p?Math.max(4.4,2.17/i.aspect):4.06)+.46*(1-y),S=p?0:Math.min(1.03,i.aspect*.52),w=p?.49:1.08;i.fov=p?43:36,i.updateProjectionMatrix(),i.position.set(-S,1.31+.19*(1-y),2.55+v),i.lookAt(-S,w,2.55),d.yaw=-.38+.19*y,d.clock=x*.47,d.salute=.01+He(x/1.02),g.aura.value=0,u.draw(d,f)}return{draw:h,portrait:m,restore(){u?.reset()},report:c,ready:l,menu:e,show:()=>e.hidden=!1,hide:()=>e.hidden=!0}}var xc=(i,e,t)=>Math.max(e,Math.min(t,i));function B_(){let i=new Bi,e=new Ie(new rt(2,2),new $e({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 v;void main(){
  float q=length((v-vec2(.5,.63))*vec2(1.1,1.));
  vec3 a=mix(vec3(1.64,1.68,1.74),vec3(.465,.505,.557),smoothstep(.05,.74,q));
  a=mix(a,vec3(.78,.821,.83),smoothstep(.37,.0,v.y)*.57);
  gl_FragColor=vec4(a,1.);
 }`}));e.frustumCulled=!1,e.renderOrder=-100,i.add(e);let t=new Xn(16773604,1.75),n=new Xn(13953279,1.92),s=new Xn(15527678,.68);return t.position.set(-3,5,5),n.position.set(2,4,-3),s.position.set(4,2,4),i.add(t,n,s,new hr(16316415,12236998,1.25)),i}function nm(i,e,t,n,s,r){let a=B_(),o=_r(e),c=["lift","sweep","stab","charge","wheel","storm","counter","skip"],l=Object.fromEntries(c.map(F=>[F,F==="skip"?"凌空闪避":Ut[F].title])),h=Object.keys(e.duration),u=["Idle",...c,...h.filter(F=>F!=="Idle")],d=F=>F==="skip"?.397:Ut[F]?.end??e.duration[F],m=(F,q)=>F.map(K=>'<option value="'+K+'">'+q[K]+"</option>").join(""),g=ua();g.x=g.z=g.yaw=0,g.drawn=!0;function x(){o.reset(),e.root.rotation.set(0,0,0),e.root.position.set(0,0,0),e.aura.value=0}let f={name:"Idle",t:0,playing:!0,speed:1,light:"studio",weapon:"auto",yaw:-.18,pitch:.075,distance:3.93,pan:0,fit:!0},p=document.createElement("section");p.id="display",p.hidden=!0,i.append(p),p.innerHTML=`<header><button data-cmd="leave">‹　返回</button><div class="stamp">趙</div><div class="heroName">赵 云<small>常山　·　子龙</small></div></header>
 <aside><button data-cmd="light">雨夜</button><button data-cmd="weapon">随招</button><button data-cmd="face">看脸</button><button data-cmd="reset">全身</button></aside>
 <div class="stand"><div class="motionbar"><button data-cmd="prev" aria-label="上一个动作">‹</button><select aria-label="动作"><optgroup label="实战枪法">${m(c,l)}</optgroup><optgroup label="原始动作">${m(h,Lp)}</optgroup></select><button data-cmd="next" aria-label="下一个动作">›</button><button data-cmd="toggle">暂停</button><label>速度 <input aria-label="播放速度" type="range" min="0.1" max="1.5" step=".1" value="1"><b>1.0×</b></label></div>
 <div class="track"><span>0.00</span><input aria-label="动作进度" type="range" min="0" max="1000" value="0"><span></span></div></div>`;let y=F=>p.querySelector(F),b=y(".track input"),v=y("label input"),S=y("select"),w=F=>y('[data-cmd="'+F+'"]');function R(){p.classList.toggle("night",f.light==="field"),S.value=f.name,w("light").textContent=f.light==="studio"?"雨夜":"棚拍",w("weapon").textContent={auto:"随招",back:"背枪",hand:"持枪"}[f.weapon],w("weapon").disabled=!!l[f.name],w("weapon").disabled&&(w("weapon").textContent="持枪"),w("toggle").textContent=f.playing?"暂停":"播放",v.value=f.speed,y("label b").textContent=f.speed.toFixed(1)+"×",y(".track span:last-child").textContent=d(f.name).toFixed(2)}function E(F){if(F.name&&F.name!==f.name&&x(),Object.assign(f,F),e.equip(f.weapon),R(),!p.hidden){let q=f.light==="studio"?a:n;e.root.parent!==q&&q.add(e.root)}}function T(){return t.aspect<.91}function _(F){if(F==="leave"){r();return}F==="light"&&E({light:f.light==="studio"?"field":"studio"}),F==="weapon"&&E({weapon:{auto:"back",back:"hand",hand:"auto"}[f.weapon]}),F==="face"&&E({distance:.88,yaw:-.15,pitch:.03,pan:0,fit:!1}),F==="reset"&&E({distance:3.93,yaw:-.18,pitch:.075,pan:0,fit:!0}),(F==="prev"||F==="next")&&E({name:u[(u.indexOf(f.name)+(F==="prev"?-1:1)+u.length)%u.length],t:0,weapon:"auto"}),F==="toggle"&&E({playing:!f.playing})}p.addEventListener("click",F=>{F.target.dataset.cmd&&_(F.target.dataset.cmd)}),S.onchange=()=>E({name:S.value,t:0,weapon:"auto"}),v.oninput=()=>E({speed:+v.value}),b.oninput=()=>E({playing:!1,t:d(f.name)*b.value/1e3});let A=new Map,C=document.querySelector("#game");function P(){let[F,q]=[...A.values()];return q?Math.hypot(F.x-q.x,F.y-q.y):0}C.addEventListener("pointerdown",F=>{p.hidden||(C.setPointerCapture(F.pointerId),A.set(F.pointerId,{x:F.clientX,y:F.clientY}))}),C.addEventListener("pointermove",F=>{let q=A.get(F.pointerId);if(!q)return;let K=P(),oe=F.clientX-q.x,_e=F.clientY-q.y;q.x=F.clientX,q.y=F.clientY,K>10?(f.fit=!1,f.distance=xc(f.distance*K/Math.max(1,P()),.61,7.6)):(f.yaw+=oe*.011,f.pitch=xc(f.pitch+_e*.006,-.37,.86))});for(let F of["pointerup","pointercancel","lostpointercapture"])C.addEventListener(F,q=>A.delete(q.pointerId));C.addEventListener("wheel",F=>{p.hidden||(F.preventDefault(),f.fit=!1,f.distance=xc(f.distance*Math.exp(F.deltaY*.0013),.61,7.6))},{passive:!1});function L(){p.hidden=!1,x(),E({name:"Idle",light:"studio",t:0,playing:!0,weapon:"auto"}),_("reset")}function B(){A.clear(),p.hidden=!0,x(),e.equip("auto"),n.add(e.root),s.studio=!1}let U=0,z=0;function G(F){let q=d(f.name),K=l[f.name];f.playing&&(f.t=(f.t+F*f.speed)%q),b.value=Math.round(f.t/q*1e3),y(".track span:first-child").textContent=f.t.toFixed(2),K?(g.clock=f.t,f.name==="skip"?(g.dodge=q-f.t,g.dodgeYaw=1.57,g.action=null):(g.dodge=0,g.action?.id!==f.name&&(g.action={id:f.name}),g.action.t=f.t),o.draw(g,f.playing?Math.min(.06,F)*f.speed:0)):(e.pose([f.name,f.t,1,!1]),e.silk.update(f.t,f.playing?F*f.speed:0,.06,0));let oe=e.ray.getWorldPosition(new O),_e=1-Gt.smoothstep(f.distance,.98,3.9),D=T(),H=f.name==="storm"?.41:0,j=new O(0,(D?.93:.847)+H,0).lerp(oe,_e),Z=(f.distance+H*.93*(1-_e))*(D?1.12:1.19)*(1-.08*_e),ae=Math.max(.12,Z*Math.sin(f.pitch)+j.y);if(t.fov=D?49:36,t.updateProjectionMatrix(),t.position.set(j.x+Math.sin(f.yaw)*Z*Math.cos(f.pitch),ae,j.z+Math.cos(f.yaw)*Z*Math.cos(f.pitch)),t.lookAt(j),f.fit&&f.distance>3.3){t.updateMatrixWorld(!0);let ce=Math.tan(t.fov*Math.PI/360),he=[e.tip(-1.38),e.tip(1.56),new O(0,.01,0),oe.clone().add(new O(0,.24,0))].map(re=>re.applyMatrix4(t.matrixWorldInverse)),we=Math.min(...he.map(re=>re.x)),$=Math.max(...he.map(re=>re.x)),ie=D?xc((we+$)/2,-.34,.34):0,k=0;for(let re of he)k=Math.max(k,re.z+Math.abs(re.x-ie)/(.92*ce*t.aspect),re.z+re.y/(ce*.91));let pe=F>0?1-Math.exp(-F*4):1;U=k>=U?k:U+(k-U)*pe,z+=(ie-z)*pe,t.translateZ(U),t.translateX(z)}else U=0,z=0;s.studio=f.light==="studio",s.draw(s.studio?a:n)}return{s:f,show:L,hide:B,draw:G,set:E,action:_,studio:a,length:d,names:u}}var bc=(...i)=>new O(...i),vc=Math.PI,z_=3155253,Tr=4406076,im=9187877,Ar=12288583,sm=11306589;function V_(){let e=new mn(.95,1,1,22,1,!1),t=e.attributes.position,n=Kn(31),s=[];for(let r=0;r<22;r++)s.push(.049*n()+.114*Math.sin(r*2.75)+.09*Math.cos(r*1.87));for(let r=0;r<t.count;r++){if(t.getY(r)<0)continue;let a=t.getX(r),o=t.getZ(r),c=(Math.round(Math.atan2(a,o)*22/(2*vc))+22)%22;t.setY(r,.44+(a*a+o*o>.01?s[c]:-.19))}return e.computeVertexNormals(),e}function rm(i,e,t,n,s){let r=Kn(98),a=V_(),o=new On(1,1,4,1),{beam:c,orb:l,pole:h,box:u,put:d}=i,m=s(384,512,(p,y,b)=>{let v=p.createLinearGradient(0,0,0,b);for(let[S,w]of[[0,"#ffa97e"],[.058,"#ab6653"],[.17,"#d49e7d"],[.62,"#e2b088"],[1,"#542f24"]])v.addColorStop(S,w);p.fillStyle=v,p.fillRect(0,0,y,b);for(let S=0;S<1050;S++){let w=r()*y,R=r()*b;p.fillStyle=r()<.7?"#290d0d46":"#ffa85737",p.fillRect(w,R,r()*3+.24,(r()-.5)*285)}for(let S=0;S<133;S++){let w=r()*y,R=r()*b;p.strokeStyle="#1d0f156b",p.lineWidth=.5+r()*1.6,p.beginPath(),p.moveTo(w,R);for(let E=0;E<9;E++)p.lineTo(w+r()*3,R+E*(.75+r()*.2));p.stroke()}}),g=new wt({map:m,metalness:.08,roughness:.56,flatShading:!0});function x({x:p,z:y,r:b,h:v}){let S=v<2.7,w=b*.58,R=v-.45;for(let[E,T,_,A]of[[.1,.97,.2,5331049],[.215,.92,.066,7699075],[.31,.761,.13,5199975],[.417,.646,.138,7959157]])h(e,A,p,E,y,b*T,_,b*T);if(S){d(a,g,12542276,p,.45+R*.5,y,w,R,w,0,p);for(let E=0;E<12;E++){let T=E*vc/6,_=Math.cos(T),A=Math.sin(T);d(o,g,E%3?11889737:7353890,p+_*w*.78,v-.064+r()*.18,y+A*w*.78,.035+r()*.053,.16+r()*.57,.05,A*.14,T,-_*.14)}}else{h(g,im,p,v*.5+.225,y,w,R,w);for(let E=0;E<3;E++)u(e,E%2?z_:6824481,p,v-.42+.163*E,y,.73+.25*E,.145,.76+.15*E,0,.08*p),u(t,Ar,p,v-.36+.163*E,y,.78+.26*E,.037,.8+.16*E,0,.08*p);h(t,Tr,p,v+.036,y,w*1.09,.2,w*1.09),h(t,Ar,p,v+.13,y,w*1.13,.04,w*1.13),l(t,7684899,p,v+.17,y,.25,.18,.25),d(o,t,Ar,p,v+.38,y,.115,.32,.115,0,.42)}for(let E of[.57,v*.69,...S?[]:[v-.64]]){h(t,Tr,p,E,y,w*1.064,.189,w*1.064);for(let T of[-1,1])h(t,Ar,p,E+T*.091,y,w*1.087,.024,w*1.087);for(let T=0;T<10;T++){let _=vc*T/5;l(t,14324560,p+Math.cos(_)*w*1.057,E,y+Math.sin(_)*w*1.057,.037,.036,.037)}}for(let E=0;E<5;E++)h(e,E%2?7689010:sm,p,.815+E*.042,y,w*1.1,.041,w*1.1,.067,0,.064);for(let E=0;E<16;E++){let T=r()*vc*2,_=r()*.26+.051,A=b*(.96+r()*.26);u(e,E%3?5657700:8418930,p+Math.cos(T)*A,_*.22,y+Math.sin(T)*A,_,_*.52,_*1.42,.24*r(),T,.44*r())}for(let E=0;E<3;E++){let T=r()*6.28,_=Math.cos(T),A=Math.sin(T),C=.88+r()*(v-.92),P=bc(p+_*w,C,y+A*w),L=bc(p+_*(w+.59),C+.19+.11*r(),y+A*(w+.59));c(e,sm,P,L,.012),c(e,11548705,L.clone().lerp(P,.19),L,.029)}}function f(p){let y=13.3*p,b=12;for(let v=0;v<=b;v++){let S=(v-b*.5)*1.41,w=v%3===0,R=w?1.22:.97;u(e,6908281,y,.159,S,.48,.256,.45),u(e,w?im:5188647,y,.17+R*.5,S,.211,R,.192);for(let E of[.37,R+.066])u(t,Tr,y,E,S,.235,.099,.225),u(t,Ar,y,E+.035,S,.24,.026,.231);if(u(t,Tr,y,R+.182,S,.282,.103,.282),w&&(l(t,11826489,y,R+.276,S,.12,.12,.12),d(o,t,12424026,y,R+.408,S,.071,.194,.071,0,.74)),v<b){for(let E of[.39,.923])u(e,5777182,y,E,S+.705,.172,.095,1.425),u(t,9659188,y,E+.047,S+.705,.177,.014,1.425);for(let E of[-1,1])for(let T of[-1,1])u(e,7422251,y,.65+.11*E,S+.705+.26*T,.064,.069,.573,.43*E*T)}if(v===3||v===10){h(e,6501158,y,1.52,S,.062,2.67,.062),h(t,Ar,y,2.57,S,.075,.056,.075);let E=bc(y,2.83,S);c(e,Tr,E,bc(y-.48*p,2.83,S),.045);let T=y-.37*p;for(let[_,A]of[[2.69,.096],[2.11,.1]])h(t,Tr,T,_,S,A,.078,A);l(n,16764290,T,2.392,S,.197,.29,.197);for(let _ of[-.17,-.085,0,.085,.17]){let A=.201-.38*_*_;h(e,9514775,T,2.392+_,S,A,.013,A)}for(let _=0;_<6;_++)h(e,10958887,T+(r()-.5)*.052,1.905,S+(r()-.5)*.062,.014,.21+r()*.21,.014)}}}return{column:x,parapet:f,wood:g,shard:o}}function am(i,e){let t={value:null},n={value:0},s=new rn().loadAsync("assets/tex/inner.webp").then(o=>{o.colorSpace=bt,t.value=o}),r=new Ie(new rt(9.96,6.23),new $e({uniforms:{mural:t,clock:e,opening:n},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D mural;uniform float clock,opening;
  void main(){
   vec2 u=st;
   // More of the two streets is visible at ground level than through the arch crown.
   u.x=.5+(st.x-.5)*(1.+.32*(1.-smoothstep(.33,.75,st.y)));
   vec3 c=texture2D(mural,clamp(u,.001,.999)).rgb;
   float lamp=smoothstep(.062,.5,c.r-c.b);
   float edge=smoothstep(0.,.18,st.y);
   float wave=.024*sin(st.x*33.-clock*.4)+.013*sin(st.x*66.-clock*1.23);
   float haze=exp(-abs(st.y-.21+wave)*15.)*.14;
   c*=vec3(.53,.592,.68);
   c+=vec3(1.65,.64,.15)*lamp*(.96+.04*sin(clock*6.+st.x*7.));
   c+=vec3(.15,.34,.56)*haze;
   c=mix(vec3(.015,.026,.055),c,.56+edge*.44);
   gl_FragColor=vec4(c*opening,1.);
  }`}));r.position.set(0,3.055,-16.22),i.add(r);let a=new Ie(new rt(5.08,5),new $e({transparent:!0,depthWrite:!1,blending:Yt,uniforms:{opening:n,clock:e},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float opening,clock;varying vec2 st;
  void main(){
   float q=abs(st.x-.5)*2.;
   float bands=.76+.17*sin(st.x*17.+clock*.8+st.y*2.)+.07*sin(st.x*38.-clock*.56);
   float veil=pow(1.-st.y,3.)*(1.-smoothstep(.54,1.,q))*bands;
   gl_FragColor=vec4(.13,.31,.56,veil*opening*.53);
  }`}));return a.position.set(0,2.5,-13.61),i.add(a),{ready:s,update(o){r.visible=a.visible=o>.001,n.value=Gt.smoothstep(o,0,.79)}}}function om(i){let e={value:new O(0,-1,0)},t=new Set;return i.traverse(n=>{let s=n.material;if(!s||t.has(s)||s.isShaderMaterial)return;t.add(s);let r=s.onBeforeCompile,a=s.customProgramCacheKey();s.onBeforeCompile=function(o,c){r.call(this,o,c),o.uniforms.focusPoint=e,o.vertexShader=`varying vec3 stagePos;
`+o.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    vec4 stageLocal=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     stageLocal=instanceMatrix*stageLocal;
    #endif
    stagePos=(modelMatrix*stageLocal).xyz;
   `),o.fragmentShader=`varying vec3 stagePos;uniform vec3 focusPoint;
`+o.fragmentShader.replace("#include <clipping_planes_fragment>",`
    #include <clipping_planes_fragment>
    if(focusPoint.y>=0.){
     vec2 toCamera=cameraPosition.xz-focusPoint.xz;
     vec2 dir=normalize(toCamera);
     vec2 point=stagePos.xz-focusPoint.xz;
     float depth=dot(point,dir),x=abs(dot(point,vec2(dir.y,-dir.x)));
     float rise=depth*cameraPosition.y/max(1.,length(toCamera));
     // Where the camera has crossed the perimeter, cut the whole near
     // rampart down to its plinth. A narrow slot would still hide every
     // enemy on either side of the hero. Leave the far wall untouched.
     vec2 tier=abs(stagePos.xz);
     float tower=step(9.36,tier.x)*step(9.28,tier.y);
     float gate=step(stagePos.z,-10.07);
     float nearWall=max(max(tower,gate),step(11.55,max(tier.x,tier.y)));
     if(nearWall>.5&&focusPoint.y>.5){
      float crossWall=max((cameraPosition.x*sign(stagePos.x)-11.04)*step(10.,tier.x),
                          (cameraPosition.z*sign(stagePos.z)-10.56)*step(10.,tier.y));
      float trim=smoothstep(-1.,1.25,crossWall)*smoothstep(-1.86,.04,depth);
      float limit=1.04+max(0.,rise-2.64)*.28;
      if(stagePos.y>mix(17.,limit,trim))discard;
     }
     float inFront=smoothstep(.035,.34,depth)*(1.-smoothstep(1.18,2.07,x));
     float cover=smoothstep(-.46,-.12,stagePos.y-rise);
     if(inFront*cover*focusPoint.y>.5)discard;
    }
   `)},s.customProgramCacheKey=()=>a+"-courtyard"}),e.value}var Ti=Math.PI,en=(...i)=>new O(...i),yc=8751510,Zn=3487293,cm=5514275,vs=11236418,Si=13015637;function lm(i,e){let t=new rn;return Promise.all(["base","normal","rough"].map(async n=>{let s=await t.loadAsync("assets/tex/"+i+"-"+n+".webp");return n==="base"&&(s.colorSpace=bt),s.wrapS=s.wrapT=qn,s.anisotropy=4,s.repeat.set(...e),s})).then(([n,s,r])=>({map:n,normalMap:s,roughnessMap:r}))}function _c(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Co(n);return s.colorSpace=bt,s.anisotropy=4,s}function Mc(i){let e=new Map,t=new pn,n=new mn(1,1,1,12),s=new or(1,8,6),r=new dt,a=en(0,1,0);function o(h,u,d,m,g,x,f,p,y,b=0,v=0,S=0,w=null){e.has(u)||e.set(u,new Map);let R=e.get(u);R.has(h)||R.set(h,[]),r.position.set(m,g,x),r.scale.set(f,p,y),w?r.quaternion.copy(w):r.rotation.set(b,v,S,"YXZ"),r.updateMatrix(),R.get(h).push([r.matrix.clone(),new Fe(d)])}function c(h,u,d,m,g,x=n){let f=m.clone().sub(d),p=f.length(),y=d.clone().lerp(m,.5);o(x,h,u,...y.toArray(),g,p,g,0,0,0,new gt().setFromUnitVectors(a,f.normalize()))}function l(){for(let[h,u]of e)for(let[d,m]of u){let g=new zi(d,h,m.length);m.forEach(([x,f],p)=>{g.setMatrixAt(p,x),g.setColorAt(p,f)}),g.castShadow=g.receiveShadow=!h.isMeshBasicMaterial,i.add(g)}}return{put:o,beam:c,done:l,cube:t,shaft:n,ball:s,box:(...h)=>o(t,...h),pole:(...h)=>o(n,...h),orb:(...h)=>o(s,...h)}}function H_(i,e,t){let n=[],s=[],r=[];function a(c){let l=n.length/3,h=48,u=9;for(let d=0;d<=u;d++)for(let m=0;m<=h;m++){let g=m/h*2-1,x=d/u,f=c%2?e*(1-x):i-e*.85*x,p=t*(x*.43+x*x*.57)+Math.abs(g)**4*(.54*(1-x)**3),y=g*f,b=c%2?i-e*.85*x:e*(1-x);if(c===0&&n.push(y,p,b),c===1&&n.push(b,p,-y),c===2&&n.push(-y,p,-b),c===3&&n.push(-b,p,y),s.push((g*f+10)*4.3,x*e*2.6),d<u&&m<h){let v=l+d*(h+1)+m;r.push(v,v+1,v+1+h,v+1,v+2+h,v+1+h)}}}for(let c=0;c<4;c++)a(c);let o=new Qe;return o.setAttribute("position",new ze(n,3)),o.setAttribute("uv",new ze(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function G_(){return _c(384,864,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#ad3021"),n.addColorStop(.6,"#75191a"),n.addColorStop(1,"#37151a"),i.fillStyle=n,i.fillRect(0,0,e,t),i.strokeStyle="#da9857",i.lineWidth=7,i.strokeRect(19,16,e-38,t-40),i.lineWidth=2,i.strokeRect(31,28,e-62,t-66),i.translate(e/2,t*.43);for(let s of[123,136])i.beginPath(),i.arc(0,0,s,0,Ti*2),i.stroke();i.fillStyle="#ffd688",i.textAlign="center",i.textBaseline="middle",i.font='bold 186px "Kaiti SC","STKaiti",serif',i.fillText("守",0,4);for(let s of[-1,1])i.save(),i.scale(1,s),i.lineWidth=6,i.beginPath(),i.moveTo(0,290),i.lineTo(66,182),i.lineTo(0,209),i.lineTo(-66,182),i.closePath(),i.stroke(),i.restore();i.resetTransform(),i.globalCompositeOperation="destination-out",i.beginPath(),i.moveTo(0,t),i.lineTo(e*.5,t-92),i.lineTo(e,t),i.fill();for(let s=0;s<8;s++)i.fillRect(18+s*49,t-s%3*50-28,7,150)})}function hm(i,e){let t=new it;t.name="孤城",i.add(t);let n=new Ot,s=new wt({roughness:.69,metalness:.11}),r=new wt({roughness:.37,metalness:.54}),a=new wt({roughness:.92,color:8623788,normalScale:new xe(.81,.81)}),o=Mc(t),{box:c,pole:l,orb:h,beam:u}=o,d=Kn(7418),m=[];function g(D,H,j,Z,ae,ce,he=0){let we=new pn(Z,ae,ce),$=we.attributes.uv;for(let ie=0;ie<6;ie++)for(let k=ie*4;k<ie*4+4;k++)$.setXY(k,$.getX(k)*(ie<2?ce:Z)/3.8+D*.133,$.getY(k)*(ie===2||ie===3?ce:ae)/3.8+H*.212);we.rotateY(he),we.translate(D,H,j),m.push(we)}let x=_c(128,128,D=>{let H=D.createLinearGradient(0,0,128,0);for(let[j,Z]of[[0,"#252935"],[.15,"#62707c"],[.35,"#344250"],[.76,"#1b2432"],[1,"#0d1219"]])H.addColorStop(j,Z);D.fillStyle=H,D.fillRect(0,0,128,128),D.fillStyle="#121b28",D.fillRect(0,115,128,13),D.fillStyle="#83939b",D.fillRect(0,111,128,4)});x.wrapS=x.wrapT=qn;let f=new wt({map:x,side:vt,roughness:.41,metalness:.22}),p=new wt({map:G_(),side:vt,alphaTest:.48,roughness:.89}),y={value:0};p.onBeforeCompile=D=>{D.uniforms.clock=y,D.vertexShader=`uniform float clock;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  float amp=pow(1.-uv.y,1.3);float wave=uv.y*8.+clock*2.3+modelMatrix[3].x;
  transformed.z+=amp*(.43*sin(wave+uv.x*4.)+.19*sin(2.3*wave-uv.x*2.));
  transformed.x+=amp*(.33+.37*sin(wave));`)};let b=new rt(1,1,9,20);function v(D,H,j,Z,ae,ce=0){let he=new Ie(b,p);he.position.set(D,H-ae*.5,j),he.scale.set(Z,ae,1),he.rotation.y=ce,t.add(he),c(r,vs,D,H+.05,j,Z+.4,.075,.078,0,ce)}let S=new Ot({color:new Fe(2.5,.62,.14)}),w=rm(o,s,r,S,_c);function R(D,H,j,Z=.28){l(s,Zn,D,H+Z*1.88,j,.021,Z*1.52,.021),h(S,16777215,D,H,j,Z,Z*1.31,Z);for(let ae of[-1.21,-.55,.55,1.21])l(r,ae===1.21?Si:cm,D,H+Z*ae,j,Z*(Math.abs(ae)>1?.62:.94),.045,Z*(Math.abs(ae)>1?.62:.94));l(s,10887960,D,H-1.95*Z,j,.047,Z*1.28,.047)}function E(D,H,j,Z,ae,ce){let he=new Ie(H_(Z,ae,ce),f);he.position.set(D,H,j),he.castShadow=he.receiveShadow=!0,t.add(he);let we=Z-ae*.85;c(s,2238516,D,H+ce,j,2*we+.3,.19,.23),c(r,Si,D,H+ce+.095,j,2*we+.5,.062,.15);for(let $ of[-1,1]){let ie=en(D+we*$,H+ce,j);for(let k=1;k<=4;k++){let pe=en(D+(we+k*.14)*$,H+ce+.032*k*k,j);u(r,Si,ie,pe,.105-k*.011),ie=pe}for(let k of[-1,1]){let pe=en(D+Z*$,H+.56,j+ae*k);for(let ve=1;ve<=9;ve++){let de=ve/9,Pe=en(D+(Z-ae*.85*de)*$,H+ce*(de*.43+de*de*.57)+.54*(1-de)**3+.025,j+k*ae*(1-de));u(s,4342092,pe,Pe,.113),pe=Pe,ve<=3&&h(r,vs,Pe.x,Pe.y+.147,Pe.z,.079,.134,.079)}let re=en(D,H-.08,j+ae*k);for(let ve=1;ve<=13;ve++){let de=ve/13,Pe=en(D+Z*de*$,H-.08+.54*de**4,j+ae*k);u(s,cm,re,Pe,.118),u(r,vs,re.clone().add(en(0,.082,0)),Pe.clone().add(en(0,.082,0)),.045),re=Pe}}}}function T(D,H,j,Z,ae,ce){c(s,2889495,D,H+ce/2,j,Z,ce,ae);let he=Math.max(4,2*Math.round(Z/4.6));for(let we=0;we<=he;we++){let $=D-Z*.5+we*Z/he;for(let pe of[-1,1]){let re=j+pe*(ae/2+.16);l(s,8463649,$,H+ce*.5,re,.15,ce,.15);for(let ve of[.12,ce-.46,ce-.15])l(r,Si,$,H+ve,re,.177,.081,.177);for(let ve=0;ve<3;ve++)c(s,ve===2?7615526:2441290,$,H+ce-.5+ve*.17,re,.49+ve*.41,.12,.49+ve*.29)}if(we===he)continue;let ie=Z/he,k=$+ie/2;c(n,we%3===0?10052156:13796678,k,H+ce*.48,j+ae/2+.014,ie-.31,ce*.59,.026);for(let pe=1;pe<=7;pe++)c(s,3151640,$+ie*pe/8,H+ce*.48,j+ae/2+.052,.043,ce*.62,.078);for(let pe of[.27,.48,.69])c(s,3676186,k,H+ce*pe,j+ae/2+.069,ie,.064,.086);we%2||R(k,H+ce-.87,j+ae/2+.78,.21)}c(s,8137506,D,H+ce-.15,j,Z+.94,.32,ae+1.17),c(r,vs,D,H+ce-.05,j,Z+1.05,.07,ae+1.25);for(let we of[-1,1]){let $=j+we*(ae/2+.65);for(let ie=0;ie<=he*3;ie++)c(s,9058601,D-Z*.5+ie*(Z/(he*3)),H+.39,$,.082,.78,.086);for(let ie of[.19,.62])c(s,8797226,D,H+ie,$,Z+.3,.09,.095)}}let _=-12.6;for(let D of[-1,1]){g(D*7.9,3.12,_-1.28,10.8,6.24,2.56),g(D*7.9,.38,_+.03,10.86,.76,.43),g(D*8.4,5.9,_,10.8,.27,.48);for(let H=0;H<7;H++)c(s,H%2===0?7763840:7172477,D*2.83,.25+.5*H,_+.014,.67,.492,.62);g(D*13.76,-4.36,0,1.33,8.87,27),g(D*7.9,.33,_-1.28,10.77,.98,2.52),g(D*13.45,.052,0,.81,.12,27),w.parapet(D);for(let H of[-1,1])g(D*13.52,.27,H*10.78,1.27,.95,4.81);for(let H=0;H<20;H++){let j=-12.4+1.34*H,Z=d()<.38?.09:.58;Math.abs(j)<8.55||(g(D*13.68,.72+Z/2,j,1.25,Z,.91),Z>.3&&c(s,yc,D*13.68,.78+Z,j,1.32,.1,1.01))}for(let H of[-9.4,9.33])g(D*13.06,2.4,H,.69,4.8,1.15),v(D*12.58,5.58,H,1.32,3.7,-D*Ti/2),R(D*12.1,4.71,H+1.1,.31);for(let H=0;H<8;H++){let j=D*(3.2+H*1.38);g(j,6.65,_-.31,.92,.84,.84),c(s,yc,j,7.1,_-.31,1.03,.13,.93)}for(let H of[4.86,8.97,11.7])v(H*D,5.78,_+.49,1.44,3.94),c(s,Zn,H*D,5.84,_+.14,.16,.19,.85);for(let H of[-13.1,12.7]){let j=D*12.51;g(j,-4.14,H,3.87,9.83,4.47),g(j,3.25,H,3.87,6.5,4.47),T(j,6.54,H,3.8,3.23,2.09),E(j,8.69,H,2.98,2.76,1.5)}}g(0,-3.84,13.85,28,9,1.7);for(let D=-9;D<=9;D++)g(D*1.43,.92,13.68,1,.57,.98);let A=am(t,y);for(let D of[-1,1]){for(let[H,j,Z,ae,ce,he,we,$]of[[2.56,.2,-13.71,.51,.4,2.48,s,4932420],[2.49,.411,-13.85,.45,.08,2.43,r,6308399],[2.53,1.93,-13.56,.114,2.9,2.49,w.wood,9578513],[2.43,3.27,-13.67,.11,.13,2.62,r,Si],[2.47,1.73,-12.39,.09,3.39,.12,r,vs]])c(we,$,H*D,j,Z,ae,ce,he);for(let H of[-14.44,-13.21])R(2.18*D,3.12,H,.18)}let C=new fi;C.moveTo(-2.51,3.4);for(let D=0;D<=32;D++){let H=Ti*D/32;C.lineTo(-2.51*Math.cos(H),3.4+2.13*Math.sin(H))}C.lineTo(2.51,6.24),C.lineTo(-2.51,6.24),C.closePath();let P=new ar(C,{depth:2.52,bevelEnabled:!1}),L=P.getAttribute("uv"),B=P.getAttribute("position");for(let D=0;D<L.count;D++)L.setXY(D,B.getX(D)/3.8,B.getY(D)/3.8);P.translate(0,0,_-2.54),P.setIndex(Array.from({length:B.count},(D,H)=>H)),m.push(P);for(let D=0;D<21;D++){let H=Ti*(D+.5)/21;c(s,D===10?9996408:7830141,2.81*Math.cos(H),3.4+2.44*Math.sin(H),_,.66,D===10?.43:.384,.59,0,0,H)}let U=[];for(let D of[-1,1]){let H=new it;t.add(H),H.position.set(2.54*D,0,_-.37),U.push(H);let j=Mc(H);for(let ae=0;ae<11;ae++){let ce=.116+ae*.231,he=3.46+2.16*Math.sqrt(1-Math.min(1,((2.54-ce)/2.54)**2));j.box(s,ae%2?6103841:6891555,-D*ce,he/2,0,.23,he,.17)}for(let ae of[.17,1.33,2.25,3.28,4.03])j.box(r,Zn,-1.27*D,ae,.105,2.52,.15,.089);for(let ae=0;ae<6;ae++)for(let ce=0;ce<9;ce++)j.orb(r,Si,-D*(.26+ae*.414),.57+ce*.43,.118,.066,.066,.046);j.box(r,vs,-D*2.455,2.56,.1,.1,5.07,.19);let Z=new Ie(new Bn(.186,.039,8,22),new wt({color:Si,metalness:.45,roughness:.37}));Z.position.set(-2.04*D,1.74,.241),H.add(Z),j.orb(r,Si,-2.04*D,1.92,.19,.129,.136,.072),j.done()}c(s,yc,0,6.33,_-.98,16.6,.31,5.4),T(0,6.48,-13.91,13.49,4,2.78),E(0,9.27,-13.91,8.28,3.67,1.88),T(0,10.43,-13.91,8.5,2.87,2.17),E(0,12.63,-13.91,5.97,2.86,1.61);let z=_c(768,256,(D,H,j)=>{D.fillStyle="#181a20",D.fillRect(0,0,H,j),D.strokeStyle="#ca8e4e",D.lineWidth=6,D.strokeRect(9,9,H-18,j-18),D.lineWidth=2,D.strokeRect(20,20,H-40,j-40),D.fillStyle="#ffdf9f",D.font='bold 156px "Kaiti SC",STKaiti,serif',D.textAlign="center",D.textBaseline="middle",D.fillText("朔  方  關",384,134)}),G=new Ie(new rt(3.42,1.14),new Ot({map:z}));G.position.set(0,8.3,-10.89),t.add(G);for(let D of[-1,1])R(D*2.36,8.18,-10.92,.4);let F=[];for(let D of ha){let{x:H,z:j,h:Z,kind:ae,r:ce,len:he,a:we}=D;if(ae==="fire"){l(s,yc,H,.1,j,.61,.2,.61),l(s,5592419,H,.28,j,.44,.16,.44),l(r,Zn,H,.81,j,.21,1.03,.21);for(let ie=0;ie<6;ie++){let k=ie*Ti/3,pe=Math.cos(k),re=Math.sin(k);u(r,Zn,en(H+pe*.13,.54,j+re*.13),en(H+pe*.51,1.63,j+re*.51),.043),l(s,Zn,H+.46*pe,1.59,j+.46*re,.026,.49,.026)}for(let[ie,k,pe]of[[.39,.26,.1],[1.13,.29,.14],[1.32,.43,.15],[1.46,.52,.14],[1.57,.55,.06]])l(r,ie===1.46?Zn:vs,H,ie,j,k,pe,k);l(S,16760165,H,1.59,j,.46,.057,.46);continue}if(ae==="pillar"){w.column(D),F.push({base:t,o:D});continue}let $=(ie,k,pe)=>en(H+Math.cos(we)*ie-Math.sin(we)*pe,k,j+Math.sin(we)*ie+Math.cos(we)*pe);for(let ie=0;ie<=Math.round(he*1.7);ie++){let k=he*(ie/Math.round(he*1.7)-.5);for(let pe of[-1,1]){let re=$(k,.045,pe*.53),ve=$(k,Z*.94,-pe*.44);u(w.wood,10379329,re,ve,.091);for(let[Ae,N,M]of[[.16,Zn,.067],[.76,8659482,.124],[.864,9050897,.046],[.939,Zn,.077],[.993,Si,.014]])u(s,N,re.clone().lerp(ve,Ae-M),re.clone().lerp(ve,Ae),.097);let de=$(k,Z*.94,-pe*.44),Pe=$(k,Z+.19+Math.sin(we+k*14+pe)*.102,-pe*.64);o.put(W_,r,11647682,...de.clone().lerp(Pe,.5).toArray(),.095,de.distanceTo(Pe),.095,0,0,0,new gt().setFromUnitVectors(en(0,1,0),Pe.sub(de).normalize()))}for(let pe=-1;pe<=1;pe++)l(s,11767128,H+Math.cos(we)*k,.756+.066*pe,j+Math.sin(we)*k,.152,.051,.152)}u(w.wood,9724738,$(-he*.58,.72,0),$(he*.58,.72,0),.121);for(let ie of[-1,1]){let k=ie*he;u(r,Zn,$(k*.55,.72,0),$(k*.59,.72,0),.133),u(s,9839905,$(k*.404,.72,0),$(k*.49,.72,0),.128)}}let q=new fi;q.moveTo(0,-.58),q.quadraticCurveTo(.54,-.45,.1,.42),q.lineTo(0,.6),q.quadraticCurveTo(-.64,-.15,0,-.58);let K=new Fo(q,4);for(let D=0;D<44;D++){let H=d()*Ti*2,j=3.7+d()*9.2,Z=Math.cos(H)*j,ae=Math.sin(H)*j;for(let ce=0;ce<10;ce++){let he=.06+.117*d();o.put(K,s,[9716513,7090207,10046764,12414517][ce%4],Z+d()*2.2-1.1,.014+d()*.008,ae+d()*1.3-.65,he,1.31*he,1,-Ti/2,d()*Ti*2,0)}if(D%3===0&&j>6){let ce=d()*Ti*2;u(s,8937801,en(Z,.027,ae),en(Z+.8*Math.cos(ce),.03,ae+.8*Math.sin(ce)),.017),c(s,11051673,Z,.031,ae,.13,.027,.071,0,-ce)}}o.done();let oe=new Ie(rc(m),a);oe.castShadow=oe.receiveShadow=!0,t.add(oe);let _e=Promise.all([A.ready,lm("flagstone",[13,13]).then(D=>{Object.assign(e.mat,D),e.mat.color.setHex(8952499),e.mat.normalScale.set(.64,.64),e.mat.roughness=.95,e.mat.needsUpdate=!0}),lm("wall",[1,1]).then(D=>{Object.assign(a,D),a.needsUpdate=!0})]);return{group:t,assets:_e,doors:U,covers:F,focus:om(t),update(D,H=0){y.value=D,A.update(H),U[0].rotation.y=H*1.52,U[1].rotation.y=-H*1.52}}}var W_=new On(1,1,7);function um(i){let e=new wt({color:5859193,roughness:.4,metalness:.1}),t={value:0},n={value:0};e.onBeforeCompile=r=>{r.uniforms.wetTime=t,r.uniforms.terrace=n,r.uniforms.fires={value:pr.map(([a,o])=>new xe(a,o))},r.vertexShader=`varying vec3 pWorld;
`+r.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
pWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=`varying vec3 pWorld;uniform float wetTime,terrace; uniform vec2 fires[8];
`+zt+`
`+r.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 vec2 px=pWorld.xz;
 if(terrace>.5?px.y<1.27:(abs(px.x)>13.68||px.y>13.7||px.y< -16.3))discard;
 float grainMask=n(px*8.5);float pool=smoothstep(.56,.81,n(px*.45)+n(px*1.38)*.17+grainMask*.075);
 float grain=n(px*vec2(14.,34.));
 roughnessFactor=mix(max(.46,roughnessFactor),.17+.12*grain,.86*pool);`).replace("#include <opaque_fragment>",`
 vec3 ray=normalize(cameraPosition-pWorld);float wet=pool*(.25+.75*grain);
 float r=pow(clamp(1.-ray.y,0.,1.),2.);
 vec3 refl=vec3(.027,.053,.098)*(.24+2.*wet)*(.4+r);
 vec2 drops=px*2.;float phase=fract(wetTime*1.56+hash(floor(drops)));
 float ring=abs(length(fract(drops)-.5)-phase*.43);
 refl+=vec3(.08,.14,.2)*(1.-smoothstep(.0,.037,ring))*(1.-phase)*pool*.42;
 if(terrace<.5)for(int i=0;i<8;i++){
 vec3 fd=vec3(fires[i].x,1.9,fires[i].y)-pWorld;
 vec3 mirror=reflect(-ray,vec3(0.,1.,0.));
 float alignment=dot(mirror,normalize(fd));
 float fleck=pow(clamp(alignment,0.,1.),32.+74.*grain);
 refl+=vec3(1.,.255,.039)*fleck*(.11+wet*1.32)*smoothstep(.13,.9,grain);
 }
 // A wet gold streak follows the lantern, broken into short glints by the paving.
 if(terrace<.5){
  float lx=abs(px.x),distanceToWall=13.29-lx;
  float lz=px.y+(13.0-lx)*(-ray.z)/max(.34,abs(ray.x));
  float offset=min(abs(lz-5.64),abs(lz+4.23));
  float glint=exp(-offset*1.9)*(1.-smoothstep(.16,3.8,distanceToWall));
  refl+=vec3(.48,.146,.027)*glint*(.19+wet)*(grain*1.15);
  float viewLit=exp(-abs(lx-10.32)*.654)*(.4+.6*n(px*.33));
  refl+=vec3(.023,.046,.11)*viewLit*(.24+1.26*wet);
  float wallShade=.5*smoothstep(11.59,13.46,lx)+.32*smoothstep(10.72,12.54,abs(px.y));
  outgoingLight*=1.-wallShade;
 }
 float radius=length(px);
 float angle=atan(px.y,px.x);
 float band=abs(fract(angle*1.27324+.5)-.5);
 float ringA=1.-smoothstep(.016,.036,abs(radius-3.52));
 float ringB=1.-smoothstep(.008,.027,min(abs(radius-3.44),abs(radius-3.04)));
 float bars=1.-smoothstep(.015,.039,abs(fract(radius*8.+.24)-.5)*.125);
 float cut=smoothstep(.055,.075,band)+step(.4,fract(angle*52.2));
 float seals=(1.-smoothstep(.105,.125,abs(radius-3.237)))*(1.-smoothstep(.198,.217,band))*bars*min(1.,cut);
 float corners=1.-smoothstep(.016,.041,abs(radius-2.78+.38*band));
 float wear=smoothstep(.32,.71,n(px*3.9)+grain*.34);
 float ornament=clamp((ringA+ringB+seals+corners)*wear,0.,1.);
 if(terrace>.5){
   float vein=n(px*vec2(14.,71.)+wetTime*.14);
   float moon=exp(-abs(px.x-.23+(grain-.5)*1.1)*1.46);
   refl+=vec3(.115,.201,.29)*moon*(.12+.82*pool)*smoothstep(.36,.8,vein);
   ornament=0.;
 }
 outgoingLight=outgoingLight*(.93-.2*pool)+refl;
 outgoingLight=mix(outgoingLight,outgoingLight*.49+vec3(.145,.084,.038)*(.51+grain),ornament*.73);
 #include <opaque_fragment>`)};let s=new Ie(new rt(120,120),e);return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,i.add(s),{ground:s,mat:e,update(r,a=!1){t.value=r,n.value=+a}}}var q_=(...i)=>new O(...i);function X_(i,e){let t={vista:{value:null},loaded:{value:0},clock:e,terrace:{value:1},aspect:{value:2},pan:{value:0},tilt:{value:0}},n=new Ie(new rt(2,2),new $e({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`
  varying vec2 coord;uniform float clock,aspect,terrace,loaded,pan,tilt;uniform sampler2D vista;
  ${zt}
  void main(){
   vec2 uv=coord;
   float wide=aspect/2.097,opening=terrace;
   float crop=min(1.,wide),parallax=.009*sin(clock*.14);
   float bias=mix(.653,.50,smoothstep(.42,1.,wide));
   uv.x=coord.x*crop*.98+bias*(1.-crop*.98)+parallax;
   if(wide<.52)uv.x+=(coord.x-.5)*crop*.37*(1.-smoothstep(.33,.52,wide));
   uv.y=mix((coord.y-.728)*1.34+.84,(coord.y-.16)*min(1.03,1./wide)+.138,smoothstep(.33,.52,wide));
   if(opening<.5){
    // With a tilted view only roofs, the gorge and the mist are below the parapet.
    uv.x=.5+(coord.x-.5)*min(.77,wide*.88)+pan;
    uv.x=1.-abs(mod(uv.x,2.)-1.);
    uv.y=.377+(coord.y-.75)*.80+tilt;
   }
   vec3 tex=texture2D(vista,clamp(uv,.001,.999)).rgb;
   vec3 dark=vec3(.026,.061,.127)+.12*coord.y;
   // Keep the depths blue. Fog slips across distant rooflines, without moving the painting.
   float smoke=n(uv*vec2(5.,20.)-vec2(clock*.043,0.))*.65+n(uv*vec2(17.,47.)-vec2(clock*.066,0.))*.35;
   float veil=smoothstep(.42,.84,smoke)*(1.-smoothstep(.0,.25,abs(uv.y-.42)));
   vec3 base=tex*tex*(.48+.41*tex)+vec3(.013,.025,.046)*veil;
   base*=1.-smoothstep(.93,1.20,uv.y)*.96;
   float lamps=smoothstep(.05,.26,tex.r-tex.b);
   base+=lamps*vec3(.44,.137,.023)*(.7+.25*sin(6.*clock+uv.x*118.));
   base+=vec3(1.57,1.77,2.)*smoothstep(.83,.98,tex.r)*smoothstep(.84,.97,tex.b);
   base=mix(vec3(.025,.06,.11),base,smoothstep(-.03,.22,uv.y));
   if(opening<.5){
    // Below the rampart there are further foothills. Sample at a second
    // depth under a bank of fog rather than stretching a scanline.
    if(uv.y<.206){
     vec2 nearUV=vec2(.91-.69*uv.x,.144+uv.y*.256);
     vec3 foothills=texture2D(vista,clamp(nearUV,.014,.97)).rgb;
     vec3 below=foothills*foothills*.61+vec3(.021,.048,.083)*(.87+smoke);
     base=mix(below,base,smoothstep(.018,.206,uv.y));
    }
    float depth=1.-smoothstep(.0,.5,coord.y);
    base=mix(base,vec3(.093,.154,.234),.18+.19*(1.-coord.y))*(1.-depth*.62);
   }
   gl_FragColor=vec4(mix(dark,base,loaded),1.);
  }`}));return n.frustumCulled=!1,n.renderOrder=-12,i.add(n),{ready:new rn().loadAsync("assets/tex/valley.webp").then(r=>{t.vista.value=r,t.loaded.value=1}),uniforms:t}}function dm(i,e,t,n){let s=Kn(n),r=[],a=[],o=[],c=[];function l(d,m,g,x,f,p,y,b){let v=Math.cos(f),S=Math.sin(f),w=s()*6,R=(.22+s()*.4)*g,E=r.length/3,T=4;for(let C=0;C<=T;C++){let P=C/T,L=P*g,B=P*P*p,U=x*(1-P*P*.99);for(let z of[-1,1])r.push(d+v*B-S*U*z,L,m+S*B+v*U*z),a.push(P*P*R,w),o.push(.005+.06*P*b,.014+.107*P*b,.023+.122*P*b);if(C){let z=E+C*2;c.push(z-2,z-1,z,z-1,z+1,z)}}if(!y)return;let _=d+v*p,A=m+S*p;for(let C=0;C<15;C++){let P=C/15,L=r.length/3,B=(.018+s()*.052)*(1-P*.67)*g;for(let U of[-1,1,0]){let z=P+(U===0?.24:0);r.push(_+z*g*.115+U*.011+(U===0?(C%2?B:-B)*.8:0),g+z*g*.31,A+S*z*.12),a.push(R*(1+z*.68),w),o.push(.19*b,.27*b,.35*b)}c.push(L,L+1,L+2)}}for(let[d,m,g,x,f,p]of e)for(let y=0;y<p;y++){let b=d+(s()-.5)*g,v=m+(s()-.5)*x,S=f*(.51+.67*s());for(let w=0;w<7;w++){let R=s(),E=w===0&&s()>.39;l(b+s()*.085,v+s()*.065,(E?1.2:.24+.64*R)*S,(E?.003:.009+s()*.017)*Math.min(1,f*1.4),s()*6.28,S*(E?.12:.5-.34*R),E,.36+.83*s())}}let h=new Qe;h.setAttribute("position",new ze(r,3)),h.setAttribute("gust",new ze(a,2)),h.setAttribute("color",new ze(o,3)),h.setIndex(c);let u=new Ie(h,new $e({uniforms:{clock:t},vertexColors:!0,side:vt,vertexShader:`attribute vec2 gust;uniform float clock;varying vec3 col;
 void main(){vec3 p=position;
 float gusting=.34+.22*sin(clock*1.56-position.x*.84-position.z*.19)+.057*sin(4.7*clock+gust.y);
 p.x+=gusting*gust.x;p.y-=gust.x*gusting*gusting*.31;
 col=color*(.81+.27*gusting+.13*sin(position.x*13.7));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:"varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}"}));i.add(u)}function j_(i,e){let t=Mc(i),n=new wt({roughness:.65,metalness:.18}),s=2962502,r=4735817,a=11568199;for(let l of[-1,1])for(let h=0;h<9;h++){let u=-.43+l*(2.18+h*1.48),d=1.37,m=h===0||h%4===0;for(let[g,x,f,p]of[[.08,.44,.16,6383478],[.195,.32,.08,7762550],[.51,.232,.58,4871014],[.77,.291,.09,8026500],[.84,.34,.06,5462378],[.925,.211,.105,4606299]])t.box(n,p,u,g,d,x,f,x);t.pole(n,a,u,.86,d,.174,.025,.174),m&&(t.orb(n,s,u,1,d,.146,.17,.146),t.pole(n,a,u,1.097,d,.123,.033,.123));for(let g of[0,1])t.box(n,g?7365978:4540758,u+l*.74,g?.7:.23,d,1.45,g?.095:.18,.16);for(let g=0;g<5;g++)t.pole(n,r,u+l*(.25+g*.24),.443,d,.035,.44,.035);if(h===0&&l===1){let g=u+.57,x=d+.56;t.pole(n,s,g,2.2,x,.044,4.4,.044);for(let f of[.4,.71,1.73,2.6,3.68,4.1])t.pole(n,a,g,f,x,.056,.042,.056)}}t.done();let o=new Ie(new rt(1,1,40,14),new $e({side:vt,uniforms:{clock:e},vertexShader:`varying vec2 v;uniform float clock;varying float shade;
  void main(){v=uv;float f=v.x;
   float a=sin(9.*f-4.7*clock+v.y*.6)+.41*sin(18.*f-6.*clock+v.y*.9);
   vec3 p=vec3(2.32+f*2.75,2.41+v.y*.49+f*(.26*a-.31),1.93+f*(.23+.39*a));
   shade=.68+.27*sin(9.*f-4.7*clock+v.y*.56+.71);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,fragmentShader:`varying vec2 v;varying float shade;${zt}
  void main(){float edge=min(v.y,1.-v.y);
   if(v.x>.24+abs(.5-v.y)*1.41+.17*n(v*vec2(4.,169.)))discard;
   float stripe=1.-smoothstep(.004,.007,abs(edge-.047));
   float a=length((v-vec2(.15,.5))*vec2(5.61,1.));
   stripe=max(stripe,1.-smoothstep(.008,.015,min(abs(a-.27),abs(a-.22))));
   float fluke=abs(v.x-.15)*5.61+abs(v.y-.5)*.86;
   stripe=max(stripe,1.-smoothstep(.014,.032,abs(fluke-.166)));
   vec3 col=mix(vec3(.187,.014,.026),vec3(.56,.31,.13),stripe);
   gl_FragColor=vec4(col*shade*(.73+.37*n(v*136.)),1.);
  }`}));o.frustumCulled=!1,i.add(o);let c=[];for(let l of[-1,1]){for(let h=0;h<5;h++)c.push([-.61+l*(1.84+.62*h),1.78+.45*h,.77,.91,.43+.154*h,30]);c.push([l*1.67,3.35,1.1,.87,.39,46])}c.push([-1.7,1.47,1.2,.32,.19,41]),dm(i,c,e,371)}function fm(i,e,t){let n={value:0},s=X_(i,n),r=new it,a=new it;i.add(r,a),j_(r,n);let o=[];for(let l of[-1,1]){for(let[h,u,d]of[[12.96,2.2,.71],[12.84,-5.3,.96],[12.9,6.25,.81],[11.96,10.8,.81],[8.5,12.06,.57],[9.97,-11.24,.46],[6.17,-12.04,.39],[5.1,12.35,.55]])o.push([h*l,u,2.23,1.21,d,32]);for(let[h,u]of[[8.84,-7.8],[6.5,6.66],[l<0?10.24:5.74,l<0?-1.67:-.36],[3.21,8.9]])o.push([h*l,u,1.49,.88,.28,16])}dm(a,o,n,159);let c=q_();return{ready:s.ready,update(l,h){n.value=l,r.visible=h,a.visible=t.group.visible=!h;let u=s.uniforms;u.aspect.value=e.aspect,u.terrace.value=+h,e.getWorldDirection(c),u.pan.value=.087*c.x+.015*e.position.x+.014*e.position.z*c.x,u.tilt.value=c.y*.81+.358}}}var Y_=`
varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,K_=`
varying vec2 v; uniform sampler2D src; uniform vec2 texel; uniform float gate;
vec4 fetchColor(vec2 u){
 vec4 c=texture2D(src,u);if(any(isnan(c))||any(isinf(c)))return vec4(0.,0.,0.,1.);c.rgb*=min(1.,2.82/max(.01,max(c.r,max(c.g,c.b))));
 c.a=clamp(c.a,0.,1.);
 return c;
}
void main(){
 vec2 e=texel*.77;
 vec4 s=(fetchColor(v+e)+fetchColor(v-e)+fetchColor(v+vec2(e.x,-e.y))+fetchColor(v+vec2(-e.x,e.y)))*.25;
 float l=max(max(s.r,s.g),s.b);
 gl_FragColor=vec4(s.rgb*mix(1.,smoothstep(.52,1.4,l),gate),s.a);
}`,Z_=`
varying vec2 v;uniform sampler2D src,depthMap,b0,b1,b2,b3;uniform float bloom,ambient,exposure;
uniform vec2 texel,clipZ;uniform vec4 storm;uniform float pulse;
float zAt(vec2 p){float z=texture2D(depthMap,p).r;return clipZ.x*clipZ.y/(clipZ.y-z*(clipZ.y-clipZ.x));}
float occ(vec2 xy,float z){float d=z-zAt(v+xy*texel);return smoothstep(.015,.16,d)*(1.-smoothstep(.2,1.35,d));}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float lightness(vec3 x){float l=max(.0,dot(x,vec3(.24,.66,.10)));return sqrt(l/(1.+l));}
void main(){
 vec2 uv=v;
 float load=storm.z,shock=storm.w;
 vec2 rad=(v-storm.xy)*vec2(texel.y/texel.x,1.);
 float dist=length(rad);
 float wave=exp(-abs(dist-pulse)*27.)*shock;
 uv-=(v-storm.xy)*(wave*.045);
 vec4 center=texture2D(src,uv);
 vec3 a=center.rgb;
 vec2 px=texel*.91;
 vec3 x=texture2D(src,uv+vec2(px.x,0.)).rgb,y=texture2D(src,uv+vec2(0.,px.y)).rgb;
 vec3 l=texture2D(src,uv-vec2(px.x,0.)).rgb,k=texture2D(src,uv-vec2(0.,px.y)).rgb;
 vec3 avg=(x+y+l+k)*.25;
 if(any(isnan(a))||any(isinf(a)))a=texture2D(src,v+texel*2.).rgb;
 if(any(isnan(avg))||any(isinf(avg)))avg=a;
 // Reconstruct jagged diagonals and sub-pixel highlights along their local
 // tangent. Leave broad gradients, solid colours and the separate HUD alone.
 float m=lightness(a),e=lightness(x),w=lightness(l),n=lightness(y),s=lightness(k);
 float hi=max(m,max(max(e,w),max(n,s))),lo=min(m,min(min(e,w),min(n,s)));
 float contrast=hi-lo;
 float activeEdge=smoothstep(.022+.054*hi,.078+.12*hi,contrast);
 float across=abs(e+w-2.*m),vertical=abs(n+s-2.*m);
 float thin=smoothstep(.19,.62,abs(m-.25*(e+w+n+s))/max(.001,contrast));
 vec2 along=vec2(n-s,w-e);
 along*=inversesqrt(max(.0007,dot(along,along)));
 vec2 reach=texel*.79*along;
 vec3 tangent=(texture2D(src,uv-reach).rgb+texture2D(src,uv+reach).rgb)*.5;
 vec3 ridge=mix((x+l)*.5,(y+k)*.5,across/(across+vertical+.001));
 vec3 resolved=mix(tangent,ridge,.3);
 resolved=mix(resolved,avg,.21+.46*thin);
 if(any(isnan(resolved))||any(isinf(resolved)))resolved=a;
 a=mix(a,resolved,activeEdge*(.46+.19*thin));
 float z=zAt(v);
 float edge=occ(vec2(4.,1.),z)+occ(vec2(-4.,-1.),z)+occ(vec2(1.,-4.),z)+occ(vec2(-1.,4.),z);
 a*=1.-.094*edge*ambient;
 vec4 h0=texture2D(b0,uv),h1=texture2D(b1,uv),h2=texture2D(b2,uv),h3=texture2D(b3,uv);
 vec3 glow=h0.rgb*.12+h1.rgb*.20+h2.rgb*.32+h3.rgb*.48;
 // Carry coverage through the existing bloom pyramid. Only a narrow fringe
 // sees scattered light. No blurred copy of the pose and no trailing frame.
 float visible=clamp(1.-center.a,0.,1.);
 float nearCoverage=1.-(.65*h0.a+.35*h1.a);
 float air=1.-(.72*h1.a+.28*h2.a);
 float veil=(1.-visible)*(.45*nearCoverage+.55*air);
 float inner=visible*(1.-nearCoverage);
 a+=ambient*(vec3(.011,.032,.063)*veil+vec3(.010,.019,.032)*inner);
 a+=bloom*glow;
 a*=mix(vec3(1.),vec3(.44,.6,.81),load*smoothstep(.15,.81,dist));
 a+=vec3(.22,.32,.48)*(shock*.19+wave*.43)*max(.12,1.-dist);
 a*=min(1.,2.90/max(.01,max(a.r,max(a.g,a.b))));
 vec2 d=v-.5;
 a*=1.-ambient*.44*smoothstep(.095,.56,dot(d,d));
 a=aces(max(vec3(0.),a*exposure));
 a=pow(a,vec3(.46));
 a+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)*.009*ambient;
 gl_FragColor=vec4(a,1.);
}`;function pm(i,e){let t=i.extensions.has("EXT_color_buffer_float")?ji:Nn,n=(R=!1)=>new Fn(4,4,{depthBuffer:R,type:t,minFilter:Ht,magFilter:Ht}),s=n(!0),r=[n(),n(),n(),n()];s.depthTexture=new nr(4,4,hi);let a=i.getContext(),o=R=>Array.from(a.getInternalformatParameter(a.RENDERBUFFER,R,a.SAMPLES)||[]),c=o(t===ji?a.RGBA16F:a.RGBA8),l=o(a.DEPTH_COMPONENT24),h=[4,2].filter(R=>c.includes(R)&&l.includes(R)),u=!0,d=!0,m=new Bi,g=new er,x=new Ie(new rt(2,2));x.frustumCulled=!1,m.add(x);function f(R,E){return new $e({vertexShader:Y_,fragmentShader:R,uniforms:Object.fromEntries(Object.entries(E).map(([T,_])=>[T,{value:_}])),depthTest:!1,depthWrite:!1})}let p=f(K_,{src:null,gate:0,texel:new xe}),y=f(Z_,{src:s.texture,depthMap:s.depthTexture,bloom:.38,ambient:1,storm:new Je,pulse:0,exposure:1,texel:new xe,clipZ:new xe(e.near,e.far),...Object.fromEntries(r.map((R,E)=>["b"+E,R.texture]))}),b=new O,v=matchMedia("(prefers-reduced-motion: reduce)").matches,S=new xe,w={high:s,levels:r,amount:.43,studio:!1,exposure:1,low:!1,coverage:!0,draw(R){i.getDrawingBufferSize(S);let E=S.x,T=S.y,_=w.coverage&&u&&h.find(L=>E*T*L<=505e4)||0;_!==s.samples&&(s.dispose(),s.samples=_,d=!0),(E!==s.width||T!==s.height)&&(d=!0,s.setSize(E,T),r.forEach((L,B)=>L.setSize(Math.max(1,E>>B+1),Math.max(1,T>>B+1))),y.uniforms.texel.value.set(1/E,1/T)),i.setRenderTarget(s),d&&s.samples&&a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE&&(i.setRenderTarget(null),s.dispose(),s.samples=0,u=!1,i.setRenderTarget(s)),d=!1,i.render(R,e),x.material=p;let A=s;for(let L=0;L<(w.low?2:4);L++){let B=r[L];p.uniforms.gate.value=L===0?1:0,p.uniforms.src.value=A.texture,p.uniforms.texel.value.set(1/A.width,1/A.height),i.setRenderTarget(B),i.render(m,g),A=B}for(let L=2;L<4;L++)y.uniforms["b"+L].value=r[w.low?1:L].texture;y.uniforms.bloom.value=w.studio?.055:w.amount,y.uniforms.ambient.value=w.studio?0:1,y.uniforms.exposure.value=w.exposure;let C=w.dragon,P=y.uniforms;if(!w.studio&&C?.group.visible){b.copy(C.center).project(e);let L=Gt.smoothstep(C.time,0,.45)*(1-Gt.smoothstep(C.time,.88,1.08));P.storm.value.set(b.x*.5+.5,b.y*.5+.5,L,!v&&C.impact>0?Math.exp(-C.impact*6):0),P.pulse.value=.035+Math.max(C.impact,0)*1.72}else P.storm.value.set(.5,.5,0,0);x.material=y,i.setRenderTarget(null),i.render(m,g)}};return w}globalThis.assetUrl&&Hh.setURLModifier(globalThis.assetUrl);var wc=document.querySelector("#game"),Xu=document.querySelector("#error"),Ji=new URLSearchParams(location.search);function ju(i){Xu.hidden=!1,Xu.textContent=i}var mm=wc.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});mm?J_().catch(i=>{ju("场景未能载入，请刷新页面重试。"),console.error(i)}):ju("此设备暂时无法显示三维画面，请用支持 WebGL 2 的新版 Safari 或 Chrome 打开。");async function J_(){id(),rd();let i=up(),e=new Mo({canvas:wc,context:mm,alpha:!1}),t=new Bi,n=new Pt(36,innerWidth/innerHeight,.12,160);e.shadowMap.enabled=!0,e.shadowMap.type=Wo;let s=pm(e,n),r=Vp(t,n),a=um(t),o=hm(t,a),c=fm(t,n,o);o.assets=Promise.all([c.ready,o.assets]),n.position.set(4.5,2.25,9),n.lookAt(0,4.35,-9);let l=hp(e,t,r,s),h,u,d,m,g={x:0,z:4,hp:100},x=[],f={frame:0,time:0,mode:Ji.get("show")==="char"?"show":Ji.has("auto")||Ji.has("wave")?"battle":"title",training:Ji.has("training"),wave:Math.floor(Math.min(3,Math.max(1,Number(Ji.get("wave"))||1))),god:Ji.has("god")},p=tm(n);f.mode!=="title"&&p.hide(),p.report(.18,"雨落朔方");let y=-100,b=-100,v=!1,S=0;function w(){n.aspect=innerWidth/innerHeight,n.fov=n.aspect<.9?50:36,n.updateProjectionMatrix(),l.resize(),l.reset()}w(),window.addEventListener("resize",w),wc.addEventListener("webglcontextlost",D=>{D.preventDefault(),v=!0,f.mode==="battle"&&h?.pause(),Cn(),ju("画面暂时中断，正在恢复…")}),wc.addEventListener("webglcontextrestored",()=>{v=!1,S=0,Xu.hidden=!0,w()}),document.addEventListener("visibilitychange",()=>{S=0,l.reset(),document.hidden&&f.mode==="battle"&&m?.b&&!z.manual&&h?.pause()});function R(D,H={}){return m.spawn(D,{x:H.x??0,z:H.z??0})}let E=f.wave;function T(D=!1,H=E,j=!1){p.restore(),f.wave=H,f.open=0,u.reveal.value=1,Cn(),p.hide(),d.hide(),f.mode="battle";let Z=m.start(f,D,j);return g=Z.p,x=Z.enemies,Object.assign(z,{round:Z,enemies:x,fx:m.visuals.active}),h.show(Z),Z}function _(){p.restore(),m.release(),f.mode="title",f.open=0,f.wave=E,h.hide(),i.score("gate"),p.show(),Cn()}let A=sd(()=>[f.mode+"  第 "+f.wave+" 波  帧 "+f.frame,"位置 "+g.x.toFixed(2)+"  "+g.z.toFixed(2)+"  余距 "+jn(g.x,g.z).toFixed(2)+"  角色 "+x.length].join(`
`));function C(D){if(f.time+=D,f.frame++,d&&f.mode==="show"&&Zt.has("Escape")&&L(),m?.b&&f.mode==="battle")if(Zt.has("Escape")||Zt.has("KeyP"))m.b.outcome?_():h.pause(!f.paused);else if(f.paused)Zt.has("Enter")&&h.pause(!1);else if(m.b.phase==="end"&&Zt.has("Enter"))T(!1,1);else{let H=Math.max(1,Math.ceil(D*120));for(let j=0;j<H;j++){let Z=em(j===0),ae=m.b.p;Z.repeat=Rt.has("KeyJ")||Rt.has("LMB"),j===0&&!ae.guard&&!ae.buffer&&!Z.wheel&&!Z.charge&&!Z.storm&&Z.repeat&&(!ae.action||ae.action.t>.27)&&ae.stun<=0&&(Z.attack=!0),m.tick(D/H,Z)}i.update(m.b),f.wave=m.b.wave,f.open=m.b.open||0}nd()}let P=0;function L(){d.hide(),p.show(),f.mode="title",h.hide(),n.position.set(4.5,2.25,9),n.lookAt(0,4.35,-9),u.root.visible=!1}function B(){u.silk.reset(),u.reveal.value=1,p.hide(),z.detail=yp(),f.mode="show",h.hide(),i.score("gate"),u.root.visible=!0,d.show()}function U(){f.mode==="title"&&p.draw(f.time,u,z.manual?1:Math.max(0,Math.min(1,(f.time-y)/.85)));let D=f.mode==="battle"&&m?.b,H=D&&D.outcome==="victory"&&D.timer>=.72;D&&(H?(m.group.visible=!1,p.portrait(u,D.timer-.72,Math.max(0,f.time-P))):m.draw(),h.draw(D));let j=f.mode==="title"&&!z.manual?Math.min(1,(f.time-b)/.83):1;o.group.scale.y=1-.042*(1-j)**3,o.update(f.time,f.open);let Z=f.mode==="title"||!!H;c.update(f.time,Z),r.focus.copy(o.focus),r.update(f.time,Z),a.update(f.time,Z),f.mode==="show"&&d?d.draw(Math.max(0,f.time-P)):s.draw(t),P=f.time,A()}let z=window.G={music:i,quality:l,resumeClock:()=>S=0,city:o,assets:o.assets,post:s,sky:r,terrain:a,state:f,keys:Rt,mouse:Pa,pressed:Zt,stick:nn,pl:()=>g,enemies:x,spawn:R,scene:t,camera:n,renderer:e,fx:[],manual:Ji.has("manual"),press:(...D)=>D.forEach(H=>Zt.add(H)),upd(D=30,H=1/60){for(let j=0;j<D;j++)C(H);A()},step(D=1,H=1/60){for(let j=0;j<D;j++)C(H),U()},draw:U};function G(D){!z.manual&&!document.hidden&&!v&&(f.mode!=="title"||!z.ready)&&(S&&!f.paused&&f.mode!=="title"&&l.check((D-S)/1e3),C(S?Math.min(.05,(D-S)/1e3):1/60),U()),S=D,requestAnimationFrame(G)}U(),z.first=performance.now(),requestAnimationFrame(()=>{z.first3D=performance.now()}),requestAnimationFrame(G),b=f.time,o.assets.then(()=>p.report(.51,"城阙点灯"));let F=Hu().then(D=>e.initTexture(D)),q=Promise.all(["guard","chief"].map(Du));q.then(()=>p.report(.75,"列阵关前"));let K=await Du("zhao");p.report(.91,"银枪就位"),y=f.time,u=cc(K),t.add(u.root),u.root.visible=!1,d=nm(document.querySelector("#ui"),u,n,t,s,L),Object.assign(z,{hero:u,stand:d,openDisplay:B,exitDisplay:L}),h=lp(z,i),z.hud=h,f.mode==="show"&&(B(),await z.detail);let[[oe,_e]]=await Promise.all([q,o.assets,F]);m=$p(t,n,o,u,{guard:oe,chief:_e},(D,H)=>{i.event(D,H),h?.event(D,H)}),m.group.visible=!1,await m.visuals.dragon.ready,s.dragon=m.visuals.dragon,await m.visuals.prime(e,t,s.high),Object.assign(z,{battle:T,game:m,leaveBattle:_,practice:()=>T(!1,1,!0),replay:()=>T(!1,1,!!m.b?.practice)}),f.mode==="battle"&&T(Ji.has("empty")),window.addEventListener("pointerdown",D=>{(f.mode==="battle"||f.mode==="show")&&!D.target.closest?.("[data-do=sound]")&&i.unlock()},{capture:!0}),window.addEventListener("keydown",()=>{f.mode==="battle"&&i.unlock()}),U(),z.ready=!0,await p.ready(!0,()=>{i.unlock(),B()},()=>{T(),i.unlock()},()=>{T(!1,1,!0),i.unlock()}),z.playable=performance.now()}})();
