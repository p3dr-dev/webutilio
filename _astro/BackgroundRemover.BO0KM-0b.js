import{j as Ne}from"./jsx-dev-runtime.Bxb99cul.js";import{r as at}from"./index.BWRhpENP.js";import{_ as qu}from"./ToolLoader.CGC713Sy.js";import{L as sv}from"./LoadingSpinner.7lj2cOPm.js";import{u as ov}from"./utils.D7hRgfaX.js";import{u as uv}from"./useLoadingPhrases.D1I4vTcx.js";var lv=Object.create,Op=Object.defineProperty,dv=Object.getOwnPropertyDescriptor,Rp=Object.getOwnPropertyNames,cv=Object.getPrototypeOf,pv=Object.prototype.hasOwnProperty,ts=(e,t)=>function(){return t||(0,e[Rp(e)[0]])((t={exports:{}}).exports,t),t.exports},hv=(e,t,r,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Rp(t))!pv.call(e,i)&&i!==r&&Op(e,i,{get:()=>t[i],enumerable:!(a=dv(t,i))||a.enumerable});return e},ni=(e,t,r)=>(r=e!=null?lv(cv(e)):{},hv(!e||!e.__esModule?Op(r,"default",{value:e,enumerable:!0}):r,e)),fv=ts({"../../node_modules/.pnpm/iota-array@1.0.0/node_modules/iota-array/iota.js"(e,t){function r(a){for(var i=new Array(a),n=0;n<a;++n)i[n]=n;return i}t.exports=r}}),mv=ts({"../../node_modules/.pnpm/is-buffer@1.1.6/node_modules/is-buffer/index.js"(e,t){t.exports=function(i){return i!=null&&(r(i)||a(i)||!!i._isBuffer)};function r(i){return!!i.constructor&&typeof i.constructor.isBuffer=="function"&&i.constructor.isBuffer(i)}function a(i){return typeof i.readFloatLE=="function"&&typeof i.slice=="function"&&r(i.slice(0,0))}}}),si=ts({"../../node_modules/.pnpm/ndarray@1.0.19/node_modules/ndarray/ndarray.js"(e,t){var r=fv(),a=mv(),i=typeof Float64Array<"u";function n(m,g){return m[0]-g[0]}function s(){var m=this.stride,g=new Array(m.length),_;for(_=0;_<g.length;++_)g[_]=[Math.abs(m[_]),_];g.sort(n);var v=new Array(g.length);for(_=0;_<v.length;++_)v[_]=g[_][1];return v}function u(m,g){var _=["View",g,"d",m].join("");g<0&&(_="View_Nil"+m);var v=m==="generic";if(g===-1){var b="function "+_+"(a){this.data=a;};var proto="+_+".prototype;proto.dtype='"+m+"';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new "+_+"(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_"+_+"(a){return new "+_+"(a);}",F=new Function(b);return F()}else if(g===0){var b="function "+_+"(a,d) {this.data = a;this.offset = d};var proto="+_+".prototype;proto.dtype='"+m+"';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function "+_+"_copy() {return new "+_+"(this.data,this.offset)};proto.pick=function "+_+"_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function "+_+"_get(){return "+(v?"this.data.get(this.offset)":"this.data[this.offset]")+"};proto.set=function "+_+"_set(v){return "+(v?"this.data.set(this.offset,v)":"this.data[this.offset]=v")+"};return function construct_"+_+"(a,b,c,d){return new "+_+"(a,d)}",F=new Function("TrivialArray",b);return F(c[m][0])}var b=["'use strict'"],x=r(g),$=x.map(function(P){return"i"+P}),w="this.offset+"+x.map(function(P){return"this.stride["+P+"]*i"+P}).join("+"),T=x.map(function(P){return"b"+P}).join(","),S=x.map(function(P){return"c"+P}).join(",");b.push("function "+_+"(a,"+T+","+S+",d){this.data=a","this.shape=["+T+"]","this.stride=["+S+"]","this.offset=d|0}","var proto="+_+".prototype","proto.dtype='"+m+"'","proto.dimension="+g),b.push("Object.defineProperty(proto,'size',{get:function "+_+"_size(){return "+x.map(function(P){return"this.shape["+P+"]"}).join("*"),"}})"),g===1?b.push("proto.order=[0]"):(b.push("Object.defineProperty(proto,'order',{get:"),g<4?(b.push("function "+_+"_order(){"),g===2?b.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})"):g===3&&b.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")):b.push("ORDER})")),b.push("proto.set=function "+_+"_set("+$.join(",")+",v){"),v?b.push("return this.data.set("+w+",v)}"):b.push("return this.data["+w+"]=v}"),b.push("proto.get=function "+_+"_get("+$.join(",")+"){"),v?b.push("return this.data.get("+w+")}"):b.push("return this.data["+w+"]}"),b.push("proto.index=function "+_+"_index(",$.join(),"){return "+w+"}"),b.push("proto.hi=function "+_+"_hi("+$.join(",")+"){return new "+_+"(this.data,"+x.map(function(P){return["(typeof i",P,"!=='number'||i",P,"<0)?this.shape[",P,"]:i",P,"|0"].join("")}).join(",")+","+x.map(function(P){return"this.stride["+P+"]"}).join(",")+",this.offset)}");var I=x.map(function(P){return"a"+P+"=this.shape["+P+"]"}),A=x.map(function(P){return"c"+P+"=this.stride["+P+"]"});b.push("proto.lo=function "+_+"_lo("+$.join(",")+"){var b=this.offset,d=0,"+I.join(",")+","+A.join(","));for(var E=0;E<g;++E)b.push("if(typeof i"+E+"==='number'&&i"+E+">=0){d=i"+E+"|0;b+=c"+E+"*d;a"+E+"-=d}");b.push("return new "+_+"(this.data,"+x.map(function(P){return"a"+P}).join(",")+","+x.map(function(P){return"c"+P}).join(",")+",b)}"),b.push("proto.step=function "+_+"_step("+$.join(",")+"){var "+x.map(function(P){return"a"+P+"=this.shape["+P+"]"}).join(",")+","+x.map(function(P){return"b"+P+"=this.stride["+P+"]"}).join(",")+",c=this.offset,d=0,ceil=Math.ceil");for(var E=0;E<g;++E)b.push("if(typeof i"+E+"==='number'){d=i"+E+"|0;if(d<0){c+=b"+E+"*(a"+E+"-1);a"+E+"=ceil(-a"+E+"/d)}else{a"+E+"=ceil(a"+E+"/d)}b"+E+"*=d}");b.push("return new "+_+"(this.data,"+x.map(function(P){return"a"+P}).join(",")+","+x.map(function(P){return"b"+P}).join(",")+",c)}");for(var D=new Array(g),W=new Array(g),E=0;E<g;++E)D[E]="a[i"+E+"]",W[E]="b[i"+E+"]";b.push("proto.transpose=function "+_+"_transpose("+$+"){"+$.map(function(P,G){return P+"=("+P+"===undefined?"+G+":"+P+"|0)"}).join(";"),"var a=this.shape,b=this.stride;return new "+_+"(this.data,"+D.join(",")+","+W.join(",")+",this.offset)}"),b.push("proto.pick=function "+_+"_pick("+$+"){var a=[],b=[],c=this.offset");for(var E=0;E<g;++E)b.push("if(typeof i"+E+"==='number'&&i"+E+">=0){c=(c+this.stride["+E+"]*i"+E+")|0}else{a.push(this.shape["+E+"]);b.push(this.stride["+E+"])}");b.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"),b.push("return function construct_"+_+"(data,shape,stride,offset){return new "+_+"(data,"+x.map(function(P){return"shape["+P+"]"}).join(",")+","+x.map(function(P){return"stride["+P+"]"}).join(",")+",offset)}");var F=new Function("CTOR_LIST","ORDER",b.join(`
`));return F(c[m],s)}function d(m){if(a(m))return"buffer";if(i)switch(Object.prototype.toString.call(m)){case"[object Float64Array]":return"float64";case"[object Float32Array]":return"float32";case"[object Int8Array]":return"int8";case"[object Int16Array]":return"int16";case"[object Int32Array]":return"int32";case"[object Uint8Array]":return"uint8";case"[object Uint16Array]":return"uint16";case"[object Uint32Array]":return"uint32";case"[object Uint8ClampedArray]":return"uint8_clamped";case"[object BigInt64Array]":return"bigint64";case"[object BigUint64Array]":return"biguint64"}return Array.isArray(m)?"array":"generic"}var c={float32:[],float64:[],int8:[],int16:[],int32:[],uint8:[],uint16:[],uint32:[],array:[],uint8_clamped:[],bigint64:[],biguint64:[],buffer:[],generic:[]};function f(m,g,_,v){if(m===void 0){var S=c.array[0];return S([])}else typeof m=="number"&&(m=[m]);g===void 0&&(g=[m.length]);var b=g.length;if(_===void 0){_=new Array(b);for(var x=b-1,$=1;x>=0;--x)_[x]=$,$*=g[x]}if(v===void 0){v=0;for(var x=0;x<b;++x)_[x]<0&&(v-=(g[x]-1)*_[x])}for(var w=d(m),T=c[w];T.length<=b+1;)T.push(u(w,T.length-1));var S=T[b+1];return S(m,g,_,v)}t.exports=f}}),gv=typeof global=="object"&&global&&global.Object===Object&&global,yv=gv,_v=typeof self=="object"&&self&&self.Object===Object&&self,vv=yv||_v||Function("return this")(),rs=vv,bv=rs.Symbol,La=bv,Np=Object.prototype,wv=Np.hasOwnProperty,$v=Np.toString,Ir=La?La.toStringTag:void 0;function xv(e){var t=wv.call(e,Ir),r=e[Ir];try{e[Ir]=void 0;var a=!0}catch{}var i=$v.call(e);return a&&(t?e[Ir]=r:delete e[Ir]),i}var kv=xv,Tv=Object.prototype,Sv=Tv.toString;function Cv(e){return Sv.call(e)}var Iv=Cv,Ev="[object Null]",zv="[object Undefined]",Gu=La?La.toStringTag:void 0;function Av(e){return e==null?e===void 0?zv:Ev:Gu&&Gu in Object(e)?kv(e):Iv(e)}var Ov=Av;function Rv(e){var t=typeof e;return e!=null&&(t=="object"||t=="function")}var Bp=Rv,Nv="[object AsyncFunction]",Bv="[object Function]",Dv="[object GeneratorFunction]",Mv="[object Proxy]";function Pv(e){if(!Bp(e))return!1;var t=Ov(e);return t==Bv||t==Dv||t==Nv||t==Mv}var Uv=Pv,jv=rs["__core-js_shared__"],Oi=jv,Fu=(function(){var e=/[^.]+$/.exec(Oi&&Oi.keys&&Oi.keys.IE_PROTO||"");return e?"Symbol(src)_1."+e:""})();function Wv(e){return!!Fu&&Fu in e}var Vv=Wv,Lv=Function.prototype,qv=Lv.toString;function Gv(e){if(e!=null){try{return qv.call(e)}catch{}try{return e+""}catch{}}return""}var Fv=Gv,Hv=/[\\^$.*+?()[\]{}|]/g,Zv=/^\[object .+?Constructor\]$/,Kv=Function.prototype,Qv=Object.prototype,Jv=Kv.toString,Xv=Qv.hasOwnProperty,Yv=RegExp("^"+Jv.call(Xv).replace(Hv,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function e0(e){if(!Bp(e)||Vv(e))return!1;var t=Uv(e)?Yv:Zv;return t.test(Fv(e))}var t0=e0;function r0(e,t){return e?.[t]}var a0=r0;function i0(e,t){var r=a0(e,t);return t0(r)?r:void 0}var Dp=i0,n0=Dp(Object,"create"),Hr=n0;function s0(){this.__data__=Hr?Hr(null):{},this.size=0}var o0=s0;function u0(e){var t=this.has(e)&&delete this.__data__[e];return this.size-=t?1:0,t}var l0=u0,d0="__lodash_hash_undefined__",c0=Object.prototype,p0=c0.hasOwnProperty;function h0(e){var t=this.__data__;if(Hr){var r=t[e];return r===d0?void 0:r}return p0.call(t,e)?t[e]:void 0}var f0=h0,m0=Object.prototype,g0=m0.hasOwnProperty;function y0(e){var t=this.__data__;return Hr?t[e]!==void 0:g0.call(t,e)}var _0=y0,v0="__lodash_hash_undefined__";function b0(e,t){var r=this.__data__;return this.size+=this.has(e)?0:1,r[e]=Hr&&t===void 0?v0:t,this}var w0=b0;function yr(e){var t=-1,r=e==null?0:e.length;for(this.clear();++t<r;){var a=e[t];this.set(a[0],a[1])}}yr.prototype.clear=o0;yr.prototype.delete=l0;yr.prototype.get=f0;yr.prototype.has=_0;yr.prototype.set=w0;var Hu=yr;function $0(){this.__data__=[],this.size=0}var x0=$0;function k0(e,t){return e===t||e!==e&&t!==t}var T0=k0;function S0(e,t){for(var r=e.length;r--;)if(T0(e[r][0],t))return r;return-1}var oi=S0,C0=Array.prototype,I0=C0.splice;function E0(e){var t=this.__data__,r=oi(t,e);if(r<0)return!1;var a=t.length-1;return r==a?t.pop():I0.call(t,r,1),--this.size,!0}var z0=E0;function A0(e){var t=this.__data__,r=oi(t,e);return r<0?void 0:t[r][1]}var O0=A0;function R0(e){return oi(this.__data__,e)>-1}var N0=R0;function B0(e,t){var r=this.__data__,a=oi(r,e);return a<0?(++this.size,r.push([e,t])):r[a][1]=t,this}var D0=B0;function _r(e){var t=-1,r=e==null?0:e.length;for(this.clear();++t<r;){var a=e[t];this.set(a[0],a[1])}}_r.prototype.clear=x0;_r.prototype.delete=z0;_r.prototype.get=O0;_r.prototype.has=N0;_r.prototype.set=D0;var M0=_r,P0=Dp(rs,"Map"),U0=P0;function j0(){this.size=0,this.__data__={hash:new Hu,map:new(U0||M0),string:new Hu}}var W0=j0;function V0(e){var t=typeof e;return t=="string"||t=="number"||t=="symbol"||t=="boolean"?e!=="__proto__":e===null}var L0=V0;function q0(e,t){var r=e.__data__;return L0(t)?r[typeof t=="string"?"string":"hash"]:r.map}var ui=q0;function G0(e){var t=ui(this,e).delete(e);return this.size-=t?1:0,t}var F0=G0;function H0(e){return ui(this,e).get(e)}var Z0=H0;function K0(e){return ui(this,e).has(e)}var Q0=K0;function J0(e,t){var r=ui(this,e),a=r.size;return r.set(e,t),this.size+=r.size==a?0:1,this}var X0=J0;function vr(e){var t=-1,r=e==null?0:e.length;for(this.clear();++t<r;){var a=e[t];this.set(a[0],a[1])}}vr.prototype.clear=W0;vr.prototype.delete=F0;vr.prototype.get=Z0;vr.prototype.has=Q0;vr.prototype.set=X0;var Mp=vr,Y0="Expected a function";function as(e,t){if(typeof e!="function"||t!=null&&typeof t!="function")throw new TypeError(Y0);var r=function(){var a=arguments,i=t?t.apply(this,a):a[0],n=r.cache;if(n.has(i))return n.get(i);var s=e.apply(this,a);return r.cache=n.set(i,s)||n,s};return r.cache=new(as.Cache||Mp),r}as.Cache=Mp;var eb=as,is=ni(si()),Pp=class An{constructor(t,r){this.type="application/octet-stream",this.params={},this.type=t,this.params=r}toString(){const t=[];for(const r in this.params){const a=this.params[r];t.push(`${r}=${a}`)}return[this.type,...t].join(";")}static create(t,r){return new An(t,r)}isIdentical(t){return this.type===t.type&&this.params===t.params}isEqual(t){return this.type===t.type}static fromString(t){const[r,...a]=t.split(";"),i={};for(const n of a){const[s,u]=n.split("=");i[s.trim()]=u.trim()}return new An(r,i)}},Ri=ni(si());async function tb(e){const t=Pp.fromString(e.type);switch(t.type){case"image/x-alpha8":{const r=parseInt(t.params.width),a=parseInt(t.params.height);return(0,Ri.default)(new Uint8Array(await e.arrayBuffer()),[a,r,1])}case"image/x-rgba8":{const r=parseInt(t.params.width),a=parseInt(t.params.height);return(0,Ri.default)(new Uint8Array(await e.arrayBuffer()),[a,r,4])}case"application/octet-stream":case"image/png":case"image/jpeg":case"image/jpg":case"image/webp":{const r=await createImageBitmap(e),a=nb(r);return(0,Ri.default)(new Uint8Array(a.data),[a.height,a.width,4])}default:throw new Error(`Invalid format: ${t.type} with params: ${t.params}`)}}async function rb(e,t=.8,r="image/png"){const[a,i,n]=e.shape;switch(r){case"image/x-alpha8":case"image/x-rgba8":{const d=Pp.create(r,{width:i.toString(),height:a.toString()});return new Blob([e.data],{type:d.toString()})}case"image/png":case"image/jpeg":case"image/webp":{const d=new ImageData(new Uint8ClampedArray(e.data),i,a);var s=Up(d.width,d.height),u=s.getContext("2d");return u.putImageData(d,0,0),s.convertToBlob({quality:t,type:r})}default:throw new Error(`Invalid format: ${r}`)}}function ab(e){return new RegExp("^(?:[a-z+]+:)?//","i").test(e)}function ib(e,t){return ab(e)?e:new URL(e,t).href}function nb(e){var t=Up(e.width,e.height),r=t.getContext("2d");return r.drawImage(e,0,0),r.getImageData(0,0,t.width,t.height)}function sb(e){if(typeof Uint8Array<"u")return new Uint8Array(e);if(typeof Uint8ClampedArray<"u")return new Uint8ClampedArray(e);if(typeof Uint16Array<"u")return new Uint16Array(e);if(typeof Uint32Array<"u")return new Uint32Array(e);if(typeof Float32Array<"u")return new Float32Array(e);if(typeof Float64Array<"u")return new Float64Array(e);throw new Error("TypedArray not supported")}function Zu(e,t,r,a=!1){const[i,n,s]=e.shape;let u=n/t,d=i/r;a&&(u=d=Math.max(u,d)>1?Math.max(u,d):Math.min(u,d));const c=(0,is.default)(sb(s*t*r),[r,t,s]);for(let f=0;f<r;f++)for(let m=0;m<t;m++){const g=m*u,_=f*d,v=Math.max(Math.floor(g),0),b=Math.min(Math.ceil(g),n-1),x=Math.max(Math.floor(_),0),$=Math.min(Math.ceil(_),i-1),w=g-v,T=_-x;for(let S=0;S<s;S++){const I=e.get(x,v,S),A=e.get(x,b,S),E=e.get($,v,S),D=e.get($,b,S),W=(1-w)*(1-T)*I+w*(1-T)*A+(1-w)*T*E+w*T*D;c.set(f,m,S,W)}}return c}function ob(e,t=[128,128,128],r=[256,256,256]){var a=e.data;const[i,n,s]=e.shape,u=i*n,d=new Float32Array(3*u);for(let c=0,f=0;c<a.length;c+=4,f+=1)d[f]=(a[c]-t[0])/r[0],d[f+u]=(a[c+1]-t[1])/r[1],d[f+u+u]=(a[c+2]-t[2])/r[2];return(0,is.default)(d,[1,3,i,n])}async function ub(e,t){return typeof e=="string"&&(e=ib(e,t.publicPath),e=new URL(e)),e instanceof URL&&(e=await(await fetch(e,{})).blob()),(e instanceof ArrayBuffer||ArrayBuffer.isView(e))&&(e=new Blob([e])),e instanceof Blob&&(e=await tb(e)),e}function lb(e){const t=new Uint8Array(e.data.length);for(let r=0;r<e.data.length;r++)t[r]=e.data[r]*255;return(0,is.default)(t,e.shape)}function Up(e,t){let r;if(typeof OffscreenCanvas<"u"?r=new OffscreenCanvas(e,t):r=document.createElement("canvas"),!r)throw new Error("Canvas nor OffscreenCanvas are available in the current context.");return r}var db=ni(si()),jp=async()=>navigator.gpu===void 0?!1:await navigator.gpu.requestAdapter()!==null,cb=()=>navigator.hardwareConcurrency??4;async function Ku(e,t){return URL.createObjectURL(await Wp(e,t))}async function Wp(e,t){const r=new URL("resources.json",t.publicPath),a=await fetch(r);if(!a.ok)throw new Error("Resource metadata not found. Ensure that the config.publicPath is configured correctly.");const n=(await a.json())[e];if(!n)throw new Error(`Resource ${e} not found. Ensure that the config.publicPath is configured correctly.`);const s=n.chunks;let u=0;const d=s.map(async m=>{const g=m.offsets[1]-m.offsets[0],_=t.publicPath?new URL(m.name,t.publicPath).toString():m.name,b=await(await fetch(_,t.fetchArgs)).blob();if(g!==b.size)throw new Error(`Failed to fetch ${e} with size ${g} but got ${b.size}`);return t.progress&&(u+=g,t.progress(`fetch:${e}`,u,n.size)),b}),c=await Promise.all(d),f=new Blob(c,{type:n.mime});if(f.size!==n.size)throw new Error(`Failed to fetch ${e} with size ${n.size} but got ${f.size}`);return f}var Er=null,Vp=async e=>(Er!==null||(e?Er=(await qu(async()=>{const{default:t}=await import("./ort.webgpu.bundle.min.Bht5NCmI.js");return{default:t}},[])).default:Er=(await qu(async()=>{const{default:t}=await Promise.resolve().then(()=>J$);return{default:t}},void 0)).default),Er);async function pb(e,t){const r=t.device==="gpu"&&await jp(),a=r&&t.proxyToWorker,i=[r?"webgpu":"wasm"],n=await Vp(r);t.debug&&(console.debug("	Using WebGPU:",r),console.debug("	Proxy to Worker:",a),n.env.debug=!0,n.env.logLevel="verbose"),n.env.wasm.numThreads=cb(),n.env.wasm.proxy=a;const s=r?"/onnxruntime-web/ort-wasm-simd-threaded.jsep":"/onnxruntime-web/ort-wasm-simd-threaded",u=await Ku(`${s}.wasm`,t),d=await Ku(`${s}.mjs`,t);n.env.wasm.wasmPaths={mjs:d,wasm:u},t.debug&&console.debug("ort.env.wasm:",n.env.wasm);const c={executionProviders:i,graphOptimizationLevel:"all",executionMode:"parallel",enableCpuMemArena:!0};return await n.InferenceSession.create(e,c).catch(m=>{throw new Error(`Failed to create session: "${m}". Please check if the publicPath is set correctly.`)})}async function hb(e,t,r,a){const i=a.device==="gpu"&&await jp(),n=await Vp(i),s={};for(const[c,f]of t)s[c]=new n.Tensor("float32",new Float32Array(f.data),f.shape);const u=await e.run(s,{}),d=[];for(const c of r){const f=u[c],m=f.dims,g=f.data,_=(0,db.default)(g,m);d.push(_)}return d}var xe;(function(e){e.assertEqual=i=>i;function t(i){}e.assertIs=t;function r(i){throw new Error}e.assertNever=r,e.arrayToEnum=i=>{const n={};for(const s of i)n[s]=s;return n},e.getValidEnumValues=i=>{const n=e.objectKeys(i).filter(u=>typeof i[i[u]]!="number"),s={};for(const u of n)s[u]=i[u];return e.objectValues(s)},e.objectValues=i=>e.objectKeys(i).map(function(n){return i[n]}),e.objectKeys=typeof Object.keys=="function"?i=>Object.keys(i):i=>{const n=[];for(const s in i)Object.prototype.hasOwnProperty.call(i,s)&&n.push(s);return n},e.find=(i,n)=>{for(const s of i)if(n(s))return s},e.isInteger=typeof Number.isInteger=="function"?i=>Number.isInteger(i):i=>typeof i=="number"&&isFinite(i)&&Math.floor(i)===i;function a(i,n=" | "){return i.map(s=>typeof s=="string"?`'${s}'`:s).join(n)}e.joinValues=a,e.jsonStringifyReplacer=(i,n)=>typeof n=="bigint"?n.toString():n})(xe||(xe={}));var On;(function(e){e.mergeShapes=(t,r)=>({...t,...r})})(On||(On={}));var J=xe.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),St=e=>{switch(typeof e){case"undefined":return J.undefined;case"string":return J.string;case"number":return isNaN(e)?J.nan:J.number;case"boolean":return J.boolean;case"function":return J.function;case"bigint":return J.bigint;case"symbol":return J.symbol;case"object":return Array.isArray(e)?J.array:e===null?J.null:e.then&&typeof e.then=="function"&&e.catch&&typeof e.catch=="function"?J.promise:typeof Map<"u"&&e instanceof Map?J.map:typeof Set<"u"&&e instanceof Set?J.set:typeof Date<"u"&&e instanceof Date?J.date:J.object;default:return J.unknown}},q=xe.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]),fb=e=>JSON.stringify(e,null,2).replace(/"([^"]+)":/g,"$1:"),ct=class Lp extends Error{get errors(){return this.issues}constructor(t){super(),this.issues=[],this.addIssue=a=>{this.issues=[...this.issues,a]},this.addIssues=(a=[])=>{this.issues=[...this.issues,...a]};const r=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,r):this.__proto__=r,this.name="ZodError",this.issues=t}format(t){const r=t||function(n){return n.message},a={_errors:[]},i=n=>{for(const s of n.issues)if(s.code==="invalid_union")s.unionErrors.map(i);else if(s.code==="invalid_return_type")i(s.returnTypeError);else if(s.code==="invalid_arguments")i(s.argumentsError);else if(s.path.length===0)a._errors.push(r(s));else{let u=a,d=0;for(;d<s.path.length;){const c=s.path[d];d===s.path.length-1?(u[c]=u[c]||{_errors:[]},u[c]._errors.push(r(s))):u[c]=u[c]||{_errors:[]},u=u[c],d++}}};return i(this),a}static assert(t){if(!(t instanceof Lp))throw new Error(`Not a ZodError: ${t}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,xe.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(t=r=>r.message){const r={},a=[];for(const i of this.issues)i.path.length>0?(r[i.path[0]]=r[i.path[0]]||[],r[i.path[0]].push(t(i))):a.push(t(i));return{formErrors:a,fieldErrors:r}}get formErrors(){return this.flatten()}};ct.create=e=>new ct(e);var cr=(e,t)=>{let r;switch(e.code){case q.invalid_type:e.received===J.undefined?r="Required":r=`Expected ${e.expected}, received ${e.received}`;break;case q.invalid_literal:r=`Invalid literal value, expected ${JSON.stringify(e.expected,xe.jsonStringifyReplacer)}`;break;case q.unrecognized_keys:r=`Unrecognized key(s) in object: ${xe.joinValues(e.keys,", ")}`;break;case q.invalid_union:r="Invalid input";break;case q.invalid_union_discriminator:r=`Invalid discriminator value. Expected ${xe.joinValues(e.options)}`;break;case q.invalid_enum_value:r=`Invalid enum value. Expected ${xe.joinValues(e.options)}, received '${e.received}'`;break;case q.invalid_arguments:r="Invalid function arguments";break;case q.invalid_return_type:r="Invalid function return type";break;case q.invalid_date:r="Invalid date";break;case q.invalid_string:typeof e.validation=="object"?"includes"in e.validation?(r=`Invalid input: must include "${e.validation.includes}"`,typeof e.validation.position=="number"&&(r=`${r} at one or more positions greater than or equal to ${e.validation.position}`)):"startsWith"in e.validation?r=`Invalid input: must start with "${e.validation.startsWith}"`:"endsWith"in e.validation?r=`Invalid input: must end with "${e.validation.endsWith}"`:xe.assertNever(e.validation):e.validation!=="regex"?r=`Invalid ${e.validation}`:r="Invalid";break;case q.too_small:e.type==="array"?r=`Array must contain ${e.exact?"exactly":e.inclusive?"at least":"more than"} ${e.minimum} element(s)`:e.type==="string"?r=`String must contain ${e.exact?"exactly":e.inclusive?"at least":"over"} ${e.minimum} character(s)`:e.type==="number"?r=`Number must be ${e.exact?"exactly equal to ":e.inclusive?"greater than or equal to ":"greater than "}${e.minimum}`:e.type==="date"?r=`Date must be ${e.exact?"exactly equal to ":e.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(e.minimum))}`:r="Invalid input";break;case q.too_big:e.type==="array"?r=`Array must contain ${e.exact?"exactly":e.inclusive?"at most":"less than"} ${e.maximum} element(s)`:e.type==="string"?r=`String must contain ${e.exact?"exactly":e.inclusive?"at most":"under"} ${e.maximum} character(s)`:e.type==="number"?r=`Number must be ${e.exact?"exactly":e.inclusive?"less than or equal to":"less than"} ${e.maximum}`:e.type==="bigint"?r=`BigInt must be ${e.exact?"exactly":e.inclusive?"less than or equal to":"less than"} ${e.maximum}`:e.type==="date"?r=`Date must be ${e.exact?"exactly":e.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(e.maximum))}`:r="Invalid input";break;case q.custom:r="Invalid input";break;case q.invalid_intersection_types:r="Intersection results could not be merged";break;case q.not_multiple_of:r=`Number must be a multiple of ${e.multipleOf}`;break;case q.not_finite:r="Number must be finite";break;default:r=t.defaultError,xe.assertNever(e)}return{message:r}},qp=cr;function mb(e){qp=e}function qa(){return qp}var Ga=e=>{const{data:t,path:r,errorMaps:a,issueData:i}=e,n=[...r,...i.path||[]],s={...i,path:n};if(i.message!==void 0)return{...i,path:n,message:i.message};let u="";const d=a.filter(c=>!!c).slice().reverse();for(const c of d)u=c(s,{data:t,defaultError:u}).message;return{...i,path:n,message:u}},gb=[];function K(e,t){const r=qa(),a=Ga({issueData:t,data:e.data,path:e.path,errorMaps:[e.common.contextualErrorMap,e.schemaErrorMap,r,r===cr?void 0:cr].filter(i=>!!i)});e.common.issues.push(a)}var Ge=class Gp{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(t,r){const a=[];for(const i of r){if(i.status==="aborted")return de;i.status==="dirty"&&t.dirty(),a.push(i.value)}return{status:t.value,value:a}}static async mergeObjectAsync(t,r){const a=[];for(const i of r){const n=await i.key,s=await i.value;a.push({key:n,value:s})}return Gp.mergeObjectSync(t,a)}static mergeObjectSync(t,r){const a={};for(const i of r){const{key:n,value:s}=i;if(n.status==="aborted"||s.status==="aborted")return de;n.status==="dirty"&&t.dirty(),s.status==="dirty"&&t.dirty(),n.value!=="__proto__"&&(typeof s.value<"u"||i.alwaysSet)&&(a[n.value]=s.value)}return{status:t.value,value:a}}},de=Object.freeze({status:"aborted"}),lr=e=>({status:"dirty",value:e}),qe=e=>({status:"valid",value:e}),Rn=e=>e.status==="aborted",Nn=e=>e.status==="dirty",Jt=e=>e.status==="valid",Zr=e=>typeof Promise<"u"&&e instanceof Promise;function Fa(e,t,r,a){if(typeof t=="function"?e!==t||!0:!t.has(e))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t.get(e)}function Fp(e,t,r,a,i){if(typeof t=="function"?e!==t||!0:!t.has(e))throw new TypeError("Cannot write private member to an object whose class did not declare it");return t.set(e,r),r}var re;(function(e){e.errToObj=t=>typeof t=="string"?{message:t}:t||{},e.toString=t=>typeof t=="string"?t:t?.message})(re||(re={}));var Ur,jr,bt=class{constructor(e,t,r,a){this._cachedPath=[],this.parent=e,this.data=t,this._path=r,this._key=a}get path(){return this._cachedPath.length||(this._key instanceof Array?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}},Qu=(e,t)=>{if(Jt(t))return{success:!0,data:t.value};if(!e.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const r=new ct(e.common.issues);return this._error=r,this._error}}};function ye(e){if(!e)return{};const{errorMap:t,invalid_type_error:r,required_error:a,description:i}=e;if(t&&(r||a))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return t?{errorMap:t,description:i}:{errorMap:(s,u)=>{var d,c;const{message:f}=e;return s.code==="invalid_enum_value"?{message:f??u.defaultError}:typeof u.data>"u"?{message:(d=f??a)!==null&&d!==void 0?d:u.defaultError}:s.code!=="invalid_type"?{message:u.defaultError}:{message:(c=f??r)!==null&&c!==void 0?c:u.defaultError}},description:i}}var ve=class{get description(){return this._def.description}_getType(e){return St(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:St(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new Ge,ctx:{common:e.parent.common,data:e.data,parsedType:St(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(Zr(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const r=this.safeParse(e,t);if(r.success)return r.data;throw r.error}safeParse(e,t){var r;const a={common:{issues:[],async:(r=t?.async)!==null&&r!==void 0?r:!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:St(e)},i=this._parseSync({data:e,path:a.path,parent:a});return Qu(a,i)}"~validate"(e){var t,r;const a={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:St(e)};if(!this["~standard"].async)try{const i=this._parseSync({data:e,path:[],parent:a});return Jt(i)?{value:i.value}:{issues:a.common.issues}}catch(i){!((r=(t=i?.message)===null||t===void 0?void 0:t.toLowerCase())===null||r===void 0)&&r.includes("encountered")&&(this["~standard"].async=!0),a.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:a}).then(i=>Jt(i)?{value:i.value}:{issues:a.common.issues})}async parseAsync(e,t){const r=await this.safeParseAsync(e,t);if(r.success)return r.data;throw r.error}async safeParseAsync(e,t){const r={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:St(e)},a=this._parse({data:e,path:r.path,parent:r}),i=await(Zr(a)?a:Promise.resolve(a));return Qu(r,i)}refine(e,t){const r=a=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(a):t;return this._refinement((a,i)=>{const n=e(a),s=()=>i.addIssue({code:q.custom,...r(a)});return typeof Promise<"u"&&n instanceof Promise?n.then(u=>u?!0:(s(),!1)):n?!0:(s(),!1)})}refinement(e,t){return this._refinement((r,a)=>e(r)?!0:(a.addIssue(typeof t=="function"?t(r,a):t),!1))}_refinement(e){return new pt({schema:this,typeName:ue.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return vt.create(this,this._def)}nullable(){return Pt.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Xt.create(this)}promise(){return fr.create(this,this._def)}or(e){return ta.create([this,e],this._def)}and(e){return ra.create(this,e,this._def)}transform(e){return new pt({...ye(this._def),schema:this,typeName:ue.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new sa({...ye(this._def),innerType:this,defaultValue:t,typeName:ue.ZodDefault})}brand(){return new ns({typeName:ue.ZodBranded,type:this,...ye(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new oa({...ye(this._def),innerType:this,catchValue:t,typeName:ue.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return ss.create(this,e)}readonly(){return ua.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}},yb=/^c[^\s-]{8,}$/i,_b=/^[0-9a-z]+$/,vb=/^[0-9A-HJKMNP-TV-Z]{26}$/i,bb=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,wb=/^[a-z0-9_-]{21}$/i,$b=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,xb=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,kb=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,Tb="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$",Ni,Sb=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Cb=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,Ib=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,Eb=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,zb=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,Ab=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,Hp="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",Ob=new RegExp(`^${Hp}$`);function Zp(e){let t="([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";return e.precision?t=`${t}\\.\\d{${e.precision}}`:e.precision==null&&(t=`${t}(\\.\\d+)?`),t}function Rb(e){return new RegExp(`^${Zp(e)}$`)}function Kp(e){let t=`${Hp}T${Zp(e)}`;const r=[];return r.push(e.local?"Z?":"Z"),e.offset&&r.push("([+-]\\d{2}:?\\d{2})"),t=`${t}(${r.join("|")})`,new RegExp(`^${t}$`)}function Nb(e,t){return!!((t==="v4"||!t)&&Sb.test(e)||(t==="v6"||!t)&&Ib.test(e))}function Bb(e,t){if(!$b.test(e))return!1;try{const[r]=e.split("."),a=r.replace(/-/g,"+").replace(/_/g,"/").padEnd(r.length+(4-r.length%4)%4,"="),i=JSON.parse(atob(a));return!(typeof i!="object"||i===null||!i.typ||!i.alg||t&&i.alg!==t)}catch{return!1}}function Db(e,t){return!!((t==="v4"||!t)&&Cb.test(e)||(t==="v6"||!t)&&Eb.test(e))}var pr=class Wr extends ve{_parse(t){if(this._def.coerce&&(t.data=String(t.data)),this._getType(t)!==J.string){const n=this._getOrReturnCtx(t);return K(n,{code:q.invalid_type,expected:J.string,received:n.parsedType}),de}const a=new Ge;let i;for(const n of this._def.checks)if(n.kind==="min")t.data.length<n.value&&(i=this._getOrReturnCtx(t,i),K(i,{code:q.too_small,minimum:n.value,type:"string",inclusive:!0,exact:!1,message:n.message}),a.dirty());else if(n.kind==="max")t.data.length>n.value&&(i=this._getOrReturnCtx(t,i),K(i,{code:q.too_big,maximum:n.value,type:"string",inclusive:!0,exact:!1,message:n.message}),a.dirty());else if(n.kind==="length"){const s=t.data.length>n.value,u=t.data.length<n.value;(s||u)&&(i=this._getOrReturnCtx(t,i),s?K(i,{code:q.too_big,maximum:n.value,type:"string",inclusive:!0,exact:!0,message:n.message}):u&&K(i,{code:q.too_small,minimum:n.value,type:"string",inclusive:!0,exact:!0,message:n.message}),a.dirty())}else if(n.kind==="email")kb.test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"email",code:q.invalid_string,message:n.message}),a.dirty());else if(n.kind==="emoji")Ni||(Ni=new RegExp(Tb,"u")),Ni.test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"emoji",code:q.invalid_string,message:n.message}),a.dirty());else if(n.kind==="uuid")bb.test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"uuid",code:q.invalid_string,message:n.message}),a.dirty());else if(n.kind==="nanoid")wb.test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"nanoid",code:q.invalid_string,message:n.message}),a.dirty());else if(n.kind==="cuid")yb.test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"cuid",code:q.invalid_string,message:n.message}),a.dirty());else if(n.kind==="cuid2")_b.test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"cuid2",code:q.invalid_string,message:n.message}),a.dirty());else if(n.kind==="ulid")vb.test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"ulid",code:q.invalid_string,message:n.message}),a.dirty());else if(n.kind==="url")try{new URL(t.data)}catch{i=this._getOrReturnCtx(t,i),K(i,{validation:"url",code:q.invalid_string,message:n.message}),a.dirty()}else n.kind==="regex"?(n.regex.lastIndex=0,n.regex.test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"regex",code:q.invalid_string,message:n.message}),a.dirty())):n.kind==="trim"?t.data=t.data.trim():n.kind==="includes"?t.data.includes(n.value,n.position)||(i=this._getOrReturnCtx(t,i),K(i,{code:q.invalid_string,validation:{includes:n.value,position:n.position},message:n.message}),a.dirty()):n.kind==="toLowerCase"?t.data=t.data.toLowerCase():n.kind==="toUpperCase"?t.data=t.data.toUpperCase():n.kind==="startsWith"?t.data.startsWith(n.value)||(i=this._getOrReturnCtx(t,i),K(i,{code:q.invalid_string,validation:{startsWith:n.value},message:n.message}),a.dirty()):n.kind==="endsWith"?t.data.endsWith(n.value)||(i=this._getOrReturnCtx(t,i),K(i,{code:q.invalid_string,validation:{endsWith:n.value},message:n.message}),a.dirty()):n.kind==="datetime"?Kp(n).test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{code:q.invalid_string,validation:"datetime",message:n.message}),a.dirty()):n.kind==="date"?Ob.test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{code:q.invalid_string,validation:"date",message:n.message}),a.dirty()):n.kind==="time"?Rb(n).test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{code:q.invalid_string,validation:"time",message:n.message}),a.dirty()):n.kind==="duration"?xb.test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"duration",code:q.invalid_string,message:n.message}),a.dirty()):n.kind==="ip"?Nb(t.data,n.version)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"ip",code:q.invalid_string,message:n.message}),a.dirty()):n.kind==="jwt"?Bb(t.data,n.alg)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"jwt",code:q.invalid_string,message:n.message}),a.dirty()):n.kind==="cidr"?Db(t.data,n.version)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"cidr",code:q.invalid_string,message:n.message}),a.dirty()):n.kind==="base64"?zb.test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"base64",code:q.invalid_string,message:n.message}),a.dirty()):n.kind==="base64url"?Ab.test(t.data)||(i=this._getOrReturnCtx(t,i),K(i,{validation:"base64url",code:q.invalid_string,message:n.message}),a.dirty()):xe.assertNever(n);return{status:a.value,value:t.data}}_regex(t,r,a){return this.refinement(i=>t.test(i),{validation:r,code:q.invalid_string,...re.errToObj(a)})}_addCheck(t){return new Wr({...this._def,checks:[...this._def.checks,t]})}email(t){return this._addCheck({kind:"email",...re.errToObj(t)})}url(t){return this._addCheck({kind:"url",...re.errToObj(t)})}emoji(t){return this._addCheck({kind:"emoji",...re.errToObj(t)})}uuid(t){return this._addCheck({kind:"uuid",...re.errToObj(t)})}nanoid(t){return this._addCheck({kind:"nanoid",...re.errToObj(t)})}cuid(t){return this._addCheck({kind:"cuid",...re.errToObj(t)})}cuid2(t){return this._addCheck({kind:"cuid2",...re.errToObj(t)})}ulid(t){return this._addCheck({kind:"ulid",...re.errToObj(t)})}base64(t){return this._addCheck({kind:"base64",...re.errToObj(t)})}base64url(t){return this._addCheck({kind:"base64url",...re.errToObj(t)})}jwt(t){return this._addCheck({kind:"jwt",...re.errToObj(t)})}ip(t){return this._addCheck({kind:"ip",...re.errToObj(t)})}cidr(t){return this._addCheck({kind:"cidr",...re.errToObj(t)})}datetime(t){var r,a;return typeof t=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:t}):this._addCheck({kind:"datetime",precision:typeof t?.precision>"u"?null:t?.precision,offset:(r=t?.offset)!==null&&r!==void 0?r:!1,local:(a=t?.local)!==null&&a!==void 0?a:!1,...re.errToObj(t?.message)})}date(t){return this._addCheck({kind:"date",message:t})}time(t){return typeof t=="string"?this._addCheck({kind:"time",precision:null,message:t}):this._addCheck({kind:"time",precision:typeof t?.precision>"u"?null:t?.precision,...re.errToObj(t?.message)})}duration(t){return this._addCheck({kind:"duration",...re.errToObj(t)})}regex(t,r){return this._addCheck({kind:"regex",regex:t,...re.errToObj(r)})}includes(t,r){return this._addCheck({kind:"includes",value:t,position:r?.position,...re.errToObj(r?.message)})}startsWith(t,r){return this._addCheck({kind:"startsWith",value:t,...re.errToObj(r)})}endsWith(t,r){return this._addCheck({kind:"endsWith",value:t,...re.errToObj(r)})}min(t,r){return this._addCheck({kind:"min",value:t,...re.errToObj(r)})}max(t,r){return this._addCheck({kind:"max",value:t,...re.errToObj(r)})}length(t,r){return this._addCheck({kind:"length",value:t,...re.errToObj(r)})}nonempty(t){return this.min(1,re.errToObj(t))}trim(){return new Wr({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new Wr({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new Wr({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(t=>t.kind==="datetime")}get isDate(){return!!this._def.checks.find(t=>t.kind==="date")}get isTime(){return!!this._def.checks.find(t=>t.kind==="time")}get isDuration(){return!!this._def.checks.find(t=>t.kind==="duration")}get isEmail(){return!!this._def.checks.find(t=>t.kind==="email")}get isURL(){return!!this._def.checks.find(t=>t.kind==="url")}get isEmoji(){return!!this._def.checks.find(t=>t.kind==="emoji")}get isUUID(){return!!this._def.checks.find(t=>t.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(t=>t.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(t=>t.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(t=>t.kind==="cuid2")}get isULID(){return!!this._def.checks.find(t=>t.kind==="ulid")}get isIP(){return!!this._def.checks.find(t=>t.kind==="ip")}get isCIDR(){return!!this._def.checks.find(t=>t.kind==="cidr")}get isBase64(){return!!this._def.checks.find(t=>t.kind==="base64")}get isBase64url(){return!!this._def.checks.find(t=>t.kind==="base64url")}get minLength(){let t=null;for(const r of this._def.checks)r.kind==="min"&&(t===null||r.value>t)&&(t=r.value);return t}get maxLength(){let t=null;for(const r of this._def.checks)r.kind==="max"&&(t===null||r.value<t)&&(t=r.value);return t}};pr.create=e=>{var t;return new pr({checks:[],typeName:ue.ZodString,coerce:(t=e?.coerce)!==null&&t!==void 0?t:!1,...ye(e)})};function Mb(e,t){const r=(e.toString().split(".")[1]||"").length,a=(t.toString().split(".")[1]||"").length,i=r>a?r:a,n=parseInt(e.toFixed(i).replace(".","")),s=parseInt(t.toFixed(i).replace(".",""));return n%s/Math.pow(10,i)}var Kr=class Bn extends ve{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(t){if(this._def.coerce&&(t.data=Number(t.data)),this._getType(t)!==J.number){const n=this._getOrReturnCtx(t);return K(n,{code:q.invalid_type,expected:J.number,received:n.parsedType}),de}let a;const i=new Ge;for(const n of this._def.checks)n.kind==="int"?xe.isInteger(t.data)||(a=this._getOrReturnCtx(t,a),K(a,{code:q.invalid_type,expected:"integer",received:"float",message:n.message}),i.dirty()):n.kind==="min"?(n.inclusive?t.data<n.value:t.data<=n.value)&&(a=this._getOrReturnCtx(t,a),K(a,{code:q.too_small,minimum:n.value,type:"number",inclusive:n.inclusive,exact:!1,message:n.message}),i.dirty()):n.kind==="max"?(n.inclusive?t.data>n.value:t.data>=n.value)&&(a=this._getOrReturnCtx(t,a),K(a,{code:q.too_big,maximum:n.value,type:"number",inclusive:n.inclusive,exact:!1,message:n.message}),i.dirty()):n.kind==="multipleOf"?Mb(t.data,n.value)!==0&&(a=this._getOrReturnCtx(t,a),K(a,{code:q.not_multiple_of,multipleOf:n.value,message:n.message}),i.dirty()):n.kind==="finite"?Number.isFinite(t.data)||(a=this._getOrReturnCtx(t,a),K(a,{code:q.not_finite,message:n.message}),i.dirty()):xe.assertNever(n);return{status:i.value,value:t.data}}gte(t,r){return this.setLimit("min",t,!0,re.toString(r))}gt(t,r){return this.setLimit("min",t,!1,re.toString(r))}lte(t,r){return this.setLimit("max",t,!0,re.toString(r))}lt(t,r){return this.setLimit("max",t,!1,re.toString(r))}setLimit(t,r,a,i){return new Bn({...this._def,checks:[...this._def.checks,{kind:t,value:r,inclusive:a,message:re.toString(i)}]})}_addCheck(t){return new Bn({...this._def,checks:[...this._def.checks,t]})}int(t){return this._addCheck({kind:"int",message:re.toString(t)})}positive(t){return this._addCheck({kind:"min",value:0,inclusive:!1,message:re.toString(t)})}negative(t){return this._addCheck({kind:"max",value:0,inclusive:!1,message:re.toString(t)})}nonpositive(t){return this._addCheck({kind:"max",value:0,inclusive:!0,message:re.toString(t)})}nonnegative(t){return this._addCheck({kind:"min",value:0,inclusive:!0,message:re.toString(t)})}multipleOf(t,r){return this._addCheck({kind:"multipleOf",value:t,message:re.toString(r)})}finite(t){return this._addCheck({kind:"finite",message:re.toString(t)})}safe(t){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:re.toString(t)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:re.toString(t)})}get minValue(){let t=null;for(const r of this._def.checks)r.kind==="min"&&(t===null||r.value>t)&&(t=r.value);return t}get maxValue(){let t=null;for(const r of this._def.checks)r.kind==="max"&&(t===null||r.value<t)&&(t=r.value);return t}get isInt(){return!!this._def.checks.find(t=>t.kind==="int"||t.kind==="multipleOf"&&xe.isInteger(t.value))}get isFinite(){let t=null,r=null;for(const a of this._def.checks){if(a.kind==="finite"||a.kind==="int"||a.kind==="multipleOf")return!0;a.kind==="min"?(r===null||a.value>r)&&(r=a.value):a.kind==="max"&&(t===null||a.value<t)&&(t=a.value)}return Number.isFinite(r)&&Number.isFinite(t)}};Kr.create=e=>new Kr({checks:[],typeName:ue.ZodNumber,coerce:e?.coerce||!1,...ye(e)});var Qr=class Dn extends ve{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(t){if(this._def.coerce)try{t.data=BigInt(t.data)}catch{return this._getInvalidInput(t)}if(this._getType(t)!==J.bigint)return this._getInvalidInput(t);let a;const i=new Ge;for(const n of this._def.checks)n.kind==="min"?(n.inclusive?t.data<n.value:t.data<=n.value)&&(a=this._getOrReturnCtx(t,a),K(a,{code:q.too_small,type:"bigint",minimum:n.value,inclusive:n.inclusive,message:n.message}),i.dirty()):n.kind==="max"?(n.inclusive?t.data>n.value:t.data>=n.value)&&(a=this._getOrReturnCtx(t,a),K(a,{code:q.too_big,type:"bigint",maximum:n.value,inclusive:n.inclusive,message:n.message}),i.dirty()):n.kind==="multipleOf"?t.data%n.value!==BigInt(0)&&(a=this._getOrReturnCtx(t,a),K(a,{code:q.not_multiple_of,multipleOf:n.value,message:n.message}),i.dirty()):xe.assertNever(n);return{status:i.value,value:t.data}}_getInvalidInput(t){const r=this._getOrReturnCtx(t);return K(r,{code:q.invalid_type,expected:J.bigint,received:r.parsedType}),de}gte(t,r){return this.setLimit("min",t,!0,re.toString(r))}gt(t,r){return this.setLimit("min",t,!1,re.toString(r))}lte(t,r){return this.setLimit("max",t,!0,re.toString(r))}lt(t,r){return this.setLimit("max",t,!1,re.toString(r))}setLimit(t,r,a,i){return new Dn({...this._def,checks:[...this._def.checks,{kind:t,value:r,inclusive:a,message:re.toString(i)}]})}_addCheck(t){return new Dn({...this._def,checks:[...this._def.checks,t]})}positive(t){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:re.toString(t)})}negative(t){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:re.toString(t)})}nonpositive(t){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:re.toString(t)})}nonnegative(t){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:re.toString(t)})}multipleOf(t,r){return this._addCheck({kind:"multipleOf",value:t,message:re.toString(r)})}get minValue(){let t=null;for(const r of this._def.checks)r.kind==="min"&&(t===null||r.value>t)&&(t=r.value);return t}get maxValue(){let t=null;for(const r of this._def.checks)r.kind==="max"&&(t===null||r.value<t)&&(t=r.value);return t}};Qr.create=e=>{var t;return new Qr({checks:[],typeName:ue.ZodBigInt,coerce:(t=e?.coerce)!==null&&t!==void 0?t:!1,...ye(e)})};var Jr=class extends ve{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==J.boolean){const r=this._getOrReturnCtx(e);return K(r,{code:q.invalid_type,expected:J.boolean,received:r.parsedType}),de}return qe(e.data)}};Jr.create=e=>new Jr({typeName:ue.ZodBoolean,coerce:e?.coerce||!1,...ye(e)});var Xr=class Qp extends ve{_parse(t){if(this._def.coerce&&(t.data=new Date(t.data)),this._getType(t)!==J.date){const n=this._getOrReturnCtx(t);return K(n,{code:q.invalid_type,expected:J.date,received:n.parsedType}),de}if(isNaN(t.data.getTime())){const n=this._getOrReturnCtx(t);return K(n,{code:q.invalid_date}),de}const a=new Ge;let i;for(const n of this._def.checks)n.kind==="min"?t.data.getTime()<n.value&&(i=this._getOrReturnCtx(t,i),K(i,{code:q.too_small,message:n.message,inclusive:!0,exact:!1,minimum:n.value,type:"date"}),a.dirty()):n.kind==="max"?t.data.getTime()>n.value&&(i=this._getOrReturnCtx(t,i),K(i,{code:q.too_big,message:n.message,inclusive:!0,exact:!1,maximum:n.value,type:"date"}),a.dirty()):xe.assertNever(n);return{status:a.value,value:new Date(t.data.getTime())}}_addCheck(t){return new Qp({...this._def,checks:[...this._def.checks,t]})}min(t,r){return this._addCheck({kind:"min",value:t.getTime(),message:re.toString(r)})}max(t,r){return this._addCheck({kind:"max",value:t.getTime(),message:re.toString(r)})}get minDate(){let t=null;for(const r of this._def.checks)r.kind==="min"&&(t===null||r.value>t)&&(t=r.value);return t!=null?new Date(t):null}get maxDate(){let t=null;for(const r of this._def.checks)r.kind==="max"&&(t===null||r.value<t)&&(t=r.value);return t!=null?new Date(t):null}};Xr.create=e=>new Xr({checks:[],coerce:e?.coerce||!1,typeName:ue.ZodDate,...ye(e)});var Ha=class extends ve{_parse(e){if(this._getType(e)!==J.symbol){const r=this._getOrReturnCtx(e);return K(r,{code:q.invalid_type,expected:J.symbol,received:r.parsedType}),de}return qe(e.data)}};Ha.create=e=>new Ha({typeName:ue.ZodSymbol,...ye(e)});var Yr=class extends ve{_parse(e){if(this._getType(e)!==J.undefined){const r=this._getOrReturnCtx(e);return K(r,{code:q.invalid_type,expected:J.undefined,received:r.parsedType}),de}return qe(e.data)}};Yr.create=e=>new Yr({typeName:ue.ZodUndefined,...ye(e)});var ea=class extends ve{_parse(e){if(this._getType(e)!==J.null){const r=this._getOrReturnCtx(e);return K(r,{code:q.invalid_type,expected:J.null,received:r.parsedType}),de}return qe(e.data)}};ea.create=e=>new ea({typeName:ue.ZodNull,...ye(e)});var hr=class extends ve{constructor(){super(...arguments),this._any=!0}_parse(e){return qe(e.data)}};hr.create=e=>new hr({typeName:ue.ZodAny,...ye(e)});var Qt=class extends ve{constructor(){super(...arguments),this._unknown=!0}_parse(e){return qe(e.data)}};Qt.create=e=>new Qt({typeName:ue.ZodUnknown,...ye(e)});var Ct=class extends ve{_parse(e){const t=this._getOrReturnCtx(e);return K(t,{code:q.invalid_type,expected:J.never,received:t.parsedType}),de}};Ct.create=e=>new Ct({typeName:ue.ZodNever,...ye(e)});var Za=class extends ve{_parse(e){if(this._getType(e)!==J.undefined){const r=this._getOrReturnCtx(e);return K(r,{code:q.invalid_type,expected:J.void,received:r.parsedType}),de}return qe(e.data)}};Za.create=e=>new Za({typeName:ue.ZodVoid,...ye(e)});var Xt=class Ua extends ve{_parse(t){const{ctx:r,status:a}=this._processInputParams(t),i=this._def;if(r.parsedType!==J.array)return K(r,{code:q.invalid_type,expected:J.array,received:r.parsedType}),de;if(i.exactLength!==null){const s=r.data.length>i.exactLength.value,u=r.data.length<i.exactLength.value;(s||u)&&(K(r,{code:s?q.too_big:q.too_small,minimum:u?i.exactLength.value:void 0,maximum:s?i.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:i.exactLength.message}),a.dirty())}if(i.minLength!==null&&r.data.length<i.minLength.value&&(K(r,{code:q.too_small,minimum:i.minLength.value,type:"array",inclusive:!0,exact:!1,message:i.minLength.message}),a.dirty()),i.maxLength!==null&&r.data.length>i.maxLength.value&&(K(r,{code:q.too_big,maximum:i.maxLength.value,type:"array",inclusive:!0,exact:!1,message:i.maxLength.message}),a.dirty()),r.common.async)return Promise.all([...r.data].map((s,u)=>i.type._parseAsync(new bt(r,s,r.path,u)))).then(s=>Ge.mergeArray(a,s));const n=[...r.data].map((s,u)=>i.type._parseSync(new bt(r,s,r.path,u)));return Ge.mergeArray(a,n)}get element(){return this._def.type}min(t,r){return new Ua({...this._def,minLength:{value:t,message:re.toString(r)}})}max(t,r){return new Ua({...this._def,maxLength:{value:t,message:re.toString(r)}})}length(t,r){return new Ua({...this._def,exactLength:{value:t,message:re.toString(r)}})}nonempty(t){return this.min(1,t)}};Xt.create=(e,t)=>new Xt({type:e,minLength:null,maxLength:null,exactLength:null,typeName:ue.ZodArray,...ye(t)});function or(e){if(e instanceof rt){const t={};for(const r in e.shape){const a=e.shape[r];t[r]=vt.create(or(a))}return new rt({...e._def,shape:()=>t})}else return e instanceof Xt?new Xt({...e._def,type:or(e.element)}):e instanceof vt?vt.create(or(e.unwrap())):e instanceof Pt?Pt.create(or(e.unwrap())):e instanceof Mt?Mt.create(e.items.map(t=>or(t))):e}var rt=class lt extends ve{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const t=this._def.shape(),r=xe.objectKeys(t);return this._cached={shape:t,keys:r}}_parse(t){if(this._getType(t)!==J.object){const c=this._getOrReturnCtx(t);return K(c,{code:q.invalid_type,expected:J.object,received:c.parsedType}),de}const{status:a,ctx:i}=this._processInputParams(t),{shape:n,keys:s}=this._getCached(),u=[];if(!(this._def.catchall instanceof Ct&&this._def.unknownKeys==="strip"))for(const c in i.data)s.includes(c)||u.push(c);const d=[];for(const c of s){const f=n[c],m=i.data[c];d.push({key:{status:"valid",value:c},value:f._parse(new bt(i,m,i.path,c)),alwaysSet:c in i.data})}if(this._def.catchall instanceof Ct){const c=this._def.unknownKeys;if(c==="passthrough")for(const f of u)d.push({key:{status:"valid",value:f},value:{status:"valid",value:i.data[f]}});else if(c==="strict")u.length>0&&(K(i,{code:q.unrecognized_keys,keys:u}),a.dirty());else if(c!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const c=this._def.catchall;for(const f of u){const m=i.data[f];d.push({key:{status:"valid",value:f},value:c._parse(new bt(i,m,i.path,f)),alwaysSet:f in i.data})}}return i.common.async?Promise.resolve().then(async()=>{const c=[];for(const f of d){const m=await f.key,g=await f.value;c.push({key:m,value:g,alwaysSet:f.alwaysSet})}return c}).then(c=>Ge.mergeObjectSync(a,c)):Ge.mergeObjectSync(a,d)}get shape(){return this._def.shape()}strict(t){return re.errToObj,new lt({...this._def,unknownKeys:"strict",...t!==void 0?{errorMap:(r,a)=>{var i,n,s,u;const d=(s=(n=(i=this._def).errorMap)===null||n===void 0?void 0:n.call(i,r,a).message)!==null&&s!==void 0?s:a.defaultError;return r.code==="unrecognized_keys"?{message:(u=re.errToObj(t).message)!==null&&u!==void 0?u:d}:{message:d}}}:{}})}strip(){return new lt({...this._def,unknownKeys:"strip"})}passthrough(){return new lt({...this._def,unknownKeys:"passthrough"})}extend(t){return new lt({...this._def,shape:()=>({...this._def.shape(),...t})})}merge(t){return new lt({unknownKeys:t._def.unknownKeys,catchall:t._def.catchall,shape:()=>({...this._def.shape(),...t._def.shape()}),typeName:ue.ZodObject})}setKey(t,r){return this.augment({[t]:r})}catchall(t){return new lt({...this._def,catchall:t})}pick(t){const r={};return xe.objectKeys(t).forEach(a=>{t[a]&&this.shape[a]&&(r[a]=this.shape[a])}),new lt({...this._def,shape:()=>r})}omit(t){const r={};return xe.objectKeys(this.shape).forEach(a=>{t[a]||(r[a]=this.shape[a])}),new lt({...this._def,shape:()=>r})}deepPartial(){return or(this)}partial(t){const r={};return xe.objectKeys(this.shape).forEach(a=>{const i=this.shape[a];t&&!t[a]?r[a]=i:r[a]=i.optional()}),new lt({...this._def,shape:()=>r})}required(t){const r={};return xe.objectKeys(this.shape).forEach(a=>{if(t&&!t[a])r[a]=this.shape[a];else{let n=this.shape[a];for(;n instanceof vt;)n=n._def.innerType;r[a]=n}}),new lt({...this._def,shape:()=>r})}keyof(){return rh(xe.objectKeys(this.shape))}};rt.create=(e,t)=>new rt({shape:()=>e,unknownKeys:"strip",catchall:Ct.create(),typeName:ue.ZodObject,...ye(t)});rt.strictCreate=(e,t)=>new rt({shape:()=>e,unknownKeys:"strict",catchall:Ct.create(),typeName:ue.ZodObject,...ye(t)});rt.lazycreate=(e,t)=>new rt({shape:e,unknownKeys:"strip",catchall:Ct.create(),typeName:ue.ZodObject,...ye(t)});var ta=class extends ve{_parse(e){const{ctx:t}=this._processInputParams(e),r=this._def.options;function a(i){for(const s of i)if(s.result.status==="valid")return s.result;for(const s of i)if(s.result.status==="dirty")return t.common.issues.push(...s.ctx.common.issues),s.result;const n=i.map(s=>new ct(s.ctx.common.issues));return K(t,{code:q.invalid_union,unionErrors:n}),de}if(t.common.async)return Promise.all(r.map(async i=>{const n={...t,common:{...t.common,issues:[]},parent:null};return{result:await i._parseAsync({data:t.data,path:t.path,parent:n}),ctx:n}})).then(a);{let i;const n=[];for(const u of r){const d={...t,common:{...t.common,issues:[]},parent:null},c=u._parseSync({data:t.data,path:t.path,parent:d});if(c.status==="valid")return c;c.status==="dirty"&&!i&&(i={result:c,ctx:d}),d.common.issues.length&&n.push(d.common.issues)}if(i)return t.common.issues.push(...i.ctx.common.issues),i.result;const s=n.map(u=>new ct(u));return K(t,{code:q.invalid_union,unionErrors:s}),de}}get options(){return this._def.options}};ta.create=(e,t)=>new ta({options:e,typeName:ue.ZodUnion,...ye(t)});var Tt=e=>e instanceof aa?Tt(e.schema):e instanceof pt?Tt(e.innerType()):e instanceof ia?[e.value]:e instanceof ca?e.options:e instanceof na?xe.objectValues(e.enum):e instanceof sa?Tt(e._def.innerType):e instanceof Yr?[void 0]:e instanceof ea?[null]:e instanceof vt?[void 0,...Tt(e.unwrap())]:e instanceof Pt?[null,...Tt(e.unwrap())]:e instanceof ns||e instanceof ua?Tt(e.unwrap()):e instanceof oa?Tt(e._def.innerType):[],Jp=class Xp extends ve{_parse(t){const{ctx:r}=this._processInputParams(t);if(r.parsedType!==J.object)return K(r,{code:q.invalid_type,expected:J.object,received:r.parsedType}),de;const a=this.discriminator,i=r.data[a],n=this.optionsMap.get(i);return n?r.common.async?n._parseAsync({data:r.data,path:r.path,parent:r}):n._parseSync({data:r.data,path:r.path,parent:r}):(K(r,{code:q.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[a]}),de)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(t,r,a){const i=new Map;for(const n of r){const s=Tt(n.shape[t]);if(!s.length)throw new Error(`A discriminator value for key \`${t}\` could not be extracted from all schema options`);for(const u of s){if(i.has(u))throw new Error(`Discriminator property ${String(t)} has duplicate value ${String(u)}`);i.set(u,n)}}return new Xp({typeName:ue.ZodDiscriminatedUnion,discriminator:t,options:r,optionsMap:i,...ye(a)})}};function Mn(e,t){const r=St(e),a=St(t);if(e===t)return{valid:!0,data:e};if(r===J.object&&a===J.object){const i=xe.objectKeys(t),n=xe.objectKeys(e).filter(u=>i.indexOf(u)!==-1),s={...e,...t};for(const u of n){const d=Mn(e[u],t[u]);if(!d.valid)return{valid:!1};s[u]=d.data}return{valid:!0,data:s}}else if(r===J.array&&a===J.array){if(e.length!==t.length)return{valid:!1};const i=[];for(let n=0;n<e.length;n++){const s=e[n],u=t[n],d=Mn(s,u);if(!d.valid)return{valid:!1};i.push(d.data)}return{valid:!0,data:i}}else return r===J.date&&a===J.date&&+e==+t?{valid:!0,data:e}:{valid:!1}}var ra=class extends ve{_parse(e){const{status:t,ctx:r}=this._processInputParams(e),a=(i,n)=>{if(Rn(i)||Rn(n))return de;const s=Mn(i.value,n.value);return s.valid?((Nn(i)||Nn(n))&&t.dirty(),{status:t.value,value:s.data}):(K(r,{code:q.invalid_intersection_types}),de)};return r.common.async?Promise.all([this._def.left._parseAsync({data:r.data,path:r.path,parent:r}),this._def.right._parseAsync({data:r.data,path:r.path,parent:r})]).then(([i,n])=>a(i,n)):a(this._def.left._parseSync({data:r.data,path:r.path,parent:r}),this._def.right._parseSync({data:r.data,path:r.path,parent:r}))}};ra.create=(e,t,r)=>new ra({left:e,right:t,typeName:ue.ZodIntersection,...ye(r)});var Mt=class Yp extends ve{_parse(t){const{status:r,ctx:a}=this._processInputParams(t);if(a.parsedType!==J.array)return K(a,{code:q.invalid_type,expected:J.array,received:a.parsedType}),de;if(a.data.length<this._def.items.length)return K(a,{code:q.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),de;!this._def.rest&&a.data.length>this._def.items.length&&(K(a,{code:q.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),r.dirty());const n=[...a.data].map((s,u)=>{const d=this._def.items[u]||this._def.rest;return d?d._parse(new bt(a,s,a.path,u)):null}).filter(s=>!!s);return a.common.async?Promise.all(n).then(s=>Ge.mergeArray(r,s)):Ge.mergeArray(r,n)}get items(){return this._def.items}rest(t){return new Yp({...this._def,rest:t})}};Mt.create=(e,t)=>{if(!Array.isArray(e))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new Mt({items:e,typeName:ue.ZodTuple,rest:null,...ye(t)})};var eh=class Pn extends ve{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(t){const{status:r,ctx:a}=this._processInputParams(t);if(a.parsedType!==J.object)return K(a,{code:q.invalid_type,expected:J.object,received:a.parsedType}),de;const i=[],n=this._def.keyType,s=this._def.valueType;for(const u in a.data)i.push({key:n._parse(new bt(a,u,a.path,u)),value:s._parse(new bt(a,a.data[u],a.path,u)),alwaysSet:u in a.data});return a.common.async?Ge.mergeObjectAsync(r,i):Ge.mergeObjectSync(r,i)}get element(){return this._def.valueType}static create(t,r,a){return r instanceof ve?new Pn({keyType:t,valueType:r,typeName:ue.ZodRecord,...ye(a)}):new Pn({keyType:pr.create(),valueType:t,typeName:ue.ZodRecord,...ye(r)})}},Ka=class extends ve{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:r}=this._processInputParams(e);if(r.parsedType!==J.map)return K(r,{code:q.invalid_type,expected:J.map,received:r.parsedType}),de;const a=this._def.keyType,i=this._def.valueType,n=[...r.data.entries()].map(([s,u],d)=>({key:a._parse(new bt(r,s,r.path,[d,"key"])),value:i._parse(new bt(r,u,r.path,[d,"value"]))}));if(r.common.async){const s=new Map;return Promise.resolve().then(async()=>{for(const u of n){const d=await u.key,c=await u.value;if(d.status==="aborted"||c.status==="aborted")return de;(d.status==="dirty"||c.status==="dirty")&&t.dirty(),s.set(d.value,c.value)}return{status:t.value,value:s}})}else{const s=new Map;for(const u of n){const d=u.key,c=u.value;if(d.status==="aborted"||c.status==="aborted")return de;(d.status==="dirty"||c.status==="dirty")&&t.dirty(),s.set(d.value,c.value)}return{status:t.value,value:s}}}};Ka.create=(e,t,r)=>new Ka({valueType:t,keyType:e,typeName:ue.ZodMap,...ye(r)});var Qa=class Un extends ve{_parse(t){const{status:r,ctx:a}=this._processInputParams(t);if(a.parsedType!==J.set)return K(a,{code:q.invalid_type,expected:J.set,received:a.parsedType}),de;const i=this._def;i.minSize!==null&&a.data.size<i.minSize.value&&(K(a,{code:q.too_small,minimum:i.minSize.value,type:"set",inclusive:!0,exact:!1,message:i.minSize.message}),r.dirty()),i.maxSize!==null&&a.data.size>i.maxSize.value&&(K(a,{code:q.too_big,maximum:i.maxSize.value,type:"set",inclusive:!0,exact:!1,message:i.maxSize.message}),r.dirty());const n=this._def.valueType;function s(d){const c=new Set;for(const f of d){if(f.status==="aborted")return de;f.status==="dirty"&&r.dirty(),c.add(f.value)}return{status:r.value,value:c}}const u=[...a.data.values()].map((d,c)=>n._parse(new bt(a,d,a.path,c)));return a.common.async?Promise.all(u).then(d=>s(d)):s(u)}min(t,r){return new Un({...this._def,minSize:{value:t,message:re.toString(r)}})}max(t,r){return new Un({...this._def,maxSize:{value:t,message:re.toString(r)}})}size(t,r){return this.min(t,r).max(t,r)}nonempty(t){return this.min(1,t)}};Qa.create=(e,t)=>new Qa({valueType:e,minSize:null,maxSize:null,typeName:ue.ZodSet,...ye(t)});var th=class ja extends ve{constructor(){super(...arguments),this.validate=this.implement}_parse(t){const{ctx:r}=this._processInputParams(t);if(r.parsedType!==J.function)return K(r,{code:q.invalid_type,expected:J.function,received:r.parsedType}),de;function a(u,d){return Ga({data:u,path:r.path,errorMaps:[r.common.contextualErrorMap,r.schemaErrorMap,qa(),cr].filter(c=>!!c),issueData:{code:q.invalid_arguments,argumentsError:d}})}function i(u,d){return Ga({data:u,path:r.path,errorMaps:[r.common.contextualErrorMap,r.schemaErrorMap,qa(),cr].filter(c=>!!c),issueData:{code:q.invalid_return_type,returnTypeError:d}})}const n={errorMap:r.common.contextualErrorMap},s=r.data;if(this._def.returns instanceof fr){const u=this;return qe(async function(...d){const c=new ct([]),f=await u._def.args.parseAsync(d,n).catch(_=>{throw c.addIssue(a(d,_)),c}),m=await Reflect.apply(s,this,f);return await u._def.returns._def.type.parseAsync(m,n).catch(_=>{throw c.addIssue(i(m,_)),c})})}else{const u=this;return qe(function(...d){const c=u._def.args.safeParse(d,n);if(!c.success)throw new ct([a(d,c.error)]);const f=Reflect.apply(s,this,c.data),m=u._def.returns.safeParse(f,n);if(!m.success)throw new ct([i(f,m.error)]);return m.data})}}parameters(){return this._def.args}returnType(){return this._def.returns}args(...t){return new ja({...this._def,args:Mt.create(t).rest(Qt.create())})}returns(t){return new ja({...this._def,returns:t})}implement(t){return this.parse(t)}strictImplement(t){return this.parse(t)}static create(t,r,a){return new ja({args:t||Mt.create([]).rest(Qt.create()),returns:r||Qt.create(),typeName:ue.ZodFunction,...ye(a)})}},aa=class extends ve{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}};aa.create=(e,t)=>new aa({getter:e,typeName:ue.ZodLazy,...ye(t)});var ia=class extends ve{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return K(t,{received:t.data,code:q.invalid_literal,expected:this._def.value}),de}return{status:"valid",value:e.data}}get value(){return this._def.value}};ia.create=(e,t)=>new ia({value:e,typeName:ue.ZodLiteral,...ye(t)});function rh(e,t){return new ca({values:e,typeName:ue.ZodEnum,...ye(t)})}var ca=class jn extends ve{constructor(){super(...arguments),Ur.set(this,void 0)}_parse(t){if(typeof t.data!="string"){const r=this._getOrReturnCtx(t),a=this._def.values;return K(r,{expected:xe.joinValues(a),received:r.parsedType,code:q.invalid_type}),de}if(Fa(this,Ur)||Fp(this,Ur,new Set(this._def.values)),!Fa(this,Ur).has(t.data)){const r=this._getOrReturnCtx(t),a=this._def.values;return K(r,{received:r.data,code:q.invalid_enum_value,options:a}),de}return qe(t.data)}get options(){return this._def.values}get enum(){const t={};for(const r of this._def.values)t[r]=r;return t}get Values(){const t={};for(const r of this._def.values)t[r]=r;return t}get Enum(){const t={};for(const r of this._def.values)t[r]=r;return t}extract(t,r=this._def){return jn.create(t,{...this._def,...r})}exclude(t,r=this._def){return jn.create(this.options.filter(a=>!t.includes(a)),{...this._def,...r})}};Ur=new WeakMap;ca.create=rh;var na=class extends ve{constructor(){super(...arguments),jr.set(this,void 0)}_parse(e){const t=xe.getValidEnumValues(this._def.values),r=this._getOrReturnCtx(e);if(r.parsedType!==J.string&&r.parsedType!==J.number){const a=xe.objectValues(t);return K(r,{expected:xe.joinValues(a),received:r.parsedType,code:q.invalid_type}),de}if(Fa(this,jr)||Fp(this,jr,new Set(xe.getValidEnumValues(this._def.values))),!Fa(this,jr).has(e.data)){const a=xe.objectValues(t);return K(r,{received:r.data,code:q.invalid_enum_value,options:a}),de}return qe(e.data)}get enum(){return this._def.values}};jr=new WeakMap;na.create=(e,t)=>new na({values:e,typeName:ue.ZodNativeEnum,...ye(t)});var fr=class extends ve{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==J.promise&&t.common.async===!1)return K(t,{code:q.invalid_type,expected:J.promise,received:t.parsedType}),de;const r=t.parsedType===J.promise?t.data:Promise.resolve(t.data);return qe(r.then(a=>this._def.type.parseAsync(a,{path:t.path,errorMap:t.common.contextualErrorMap})))}};fr.create=(e,t)=>new fr({type:e,typeName:ue.ZodPromise,...ye(t)});var pt=class extends ve{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===ue.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:r}=this._processInputParams(e),a=this._def.effect||null,i={addIssue:n=>{K(r,n),n.fatal?t.abort():t.dirty()},get path(){return r.path}};if(i.addIssue=i.addIssue.bind(i),a.type==="preprocess"){const n=a.transform(r.data,i);if(r.common.async)return Promise.resolve(n).then(async s=>{if(t.value==="aborted")return de;const u=await this._def.schema._parseAsync({data:s,path:r.path,parent:r});return u.status==="aborted"?de:u.status==="dirty"||t.value==="dirty"?lr(u.value):u});{if(t.value==="aborted")return de;const s=this._def.schema._parseSync({data:n,path:r.path,parent:r});return s.status==="aborted"?de:s.status==="dirty"||t.value==="dirty"?lr(s.value):s}}if(a.type==="refinement"){const n=s=>{const u=a.refinement(s,i);if(r.common.async)return Promise.resolve(u);if(u instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return s};if(r.common.async===!1){const s=this._def.schema._parseSync({data:r.data,path:r.path,parent:r});return s.status==="aborted"?de:(s.status==="dirty"&&t.dirty(),n(s.value),{status:t.value,value:s.value})}else return this._def.schema._parseAsync({data:r.data,path:r.path,parent:r}).then(s=>s.status==="aborted"?de:(s.status==="dirty"&&t.dirty(),n(s.value).then(()=>({status:t.value,value:s.value}))))}if(a.type==="transform")if(r.common.async===!1){const n=this._def.schema._parseSync({data:r.data,path:r.path,parent:r});if(!Jt(n))return n;const s=a.transform(n.value,i);if(s instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:s}}else return this._def.schema._parseAsync({data:r.data,path:r.path,parent:r}).then(n=>Jt(n)?Promise.resolve(a.transform(n.value,i)).then(s=>({status:t.value,value:s})):n);xe.assertNever(a)}};pt.create=(e,t,r)=>new pt({schema:e,typeName:ue.ZodEffects,effect:t,...ye(r)});pt.createWithPreprocess=(e,t,r)=>new pt({schema:t,effect:{type:"preprocess",transform:e},typeName:ue.ZodEffects,...ye(r)});var vt=class extends ve{_parse(e){return this._getType(e)===J.undefined?qe(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};vt.create=(e,t)=>new vt({innerType:e,typeName:ue.ZodOptional,...ye(t)});var Pt=class extends ve{_parse(e){return this._getType(e)===J.null?qe(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}};Pt.create=(e,t)=>new Pt({innerType:e,typeName:ue.ZodNullable,...ye(t)});var sa=class extends ve{_parse(e){const{ctx:t}=this._processInputParams(e);let r=t.data;return t.parsedType===J.undefined&&(r=this._def.defaultValue()),this._def.innerType._parse({data:r,path:t.path,parent:t})}removeDefault(){return this._def.innerType}};sa.create=(e,t)=>new sa({innerType:e,typeName:ue.ZodDefault,defaultValue:typeof t.default=="function"?t.default:()=>t.default,...ye(t)});var oa=class extends ve{_parse(e){const{ctx:t}=this._processInputParams(e),r={...t,common:{...t.common,issues:[]}},a=this._def.innerType._parse({data:r.data,path:r.path,parent:{...r}});return Zr(a)?a.then(i=>({status:"valid",value:i.status==="valid"?i.value:this._def.catchValue({get error(){return new ct(r.common.issues)},input:r.data})})):{status:"valid",value:a.status==="valid"?a.value:this._def.catchValue({get error(){return new ct(r.common.issues)},input:r.data})}}removeCatch(){return this._def.innerType}};oa.create=(e,t)=>new oa({innerType:e,typeName:ue.ZodCatch,catchValue:typeof t.catch=="function"?t.catch:()=>t.catch,...ye(t)});var Ja=class extends ve{_parse(e){if(this._getType(e)!==J.nan){const r=this._getOrReturnCtx(e);return K(r,{code:q.invalid_type,expected:J.nan,received:r.parsedType}),de}return{status:"valid",value:e.data}}};Ja.create=e=>new Ja({typeName:ue.ZodNaN,...ye(e)});var Pb=Symbol("zod_brand"),ns=class extends ve{_parse(e){const{ctx:t}=this._processInputParams(e),r=t.data;return this._def.type._parse({data:r,path:t.path,parent:t})}unwrap(){return this._def.type}},ss=class ah extends ve{_parse(t){const{status:r,ctx:a}=this._processInputParams(t);if(a.common.async)return(async()=>{const n=await this._def.in._parseAsync({data:a.data,path:a.path,parent:a});return n.status==="aborted"?de:n.status==="dirty"?(r.dirty(),lr(n.value)):this._def.out._parseAsync({data:n.value,path:a.path,parent:a})})();{const i=this._def.in._parseSync({data:a.data,path:a.path,parent:a});return i.status==="aborted"?de:i.status==="dirty"?(r.dirty(),{status:"dirty",value:i.value}):this._def.out._parseSync({data:i.value,path:a.path,parent:a})}}static create(t,r){return new ah({in:t,out:r,typeName:ue.ZodPipeline})}},ua=class extends ve{_parse(e){const t=this._def.innerType._parse(e),r=a=>(Jt(a)&&(a.value=Object.freeze(a.value)),a);return Zr(t)?t.then(a=>r(a)):r(t)}unwrap(){return this._def.innerType}};ua.create=(e,t)=>new ua({innerType:e,typeName:ue.ZodReadonly,...ye(t)});function Ju(e,t){const r=typeof e=="function"?e(t):typeof e=="string"?{message:e}:e;return typeof r=="string"?{message:r}:r}function ih(e,t={},r){return e?hr.create().superRefine((a,i)=>{var n,s;const u=e(a);if(u instanceof Promise)return u.then(d=>{var c,f;if(!d){const m=Ju(t,a),g=(f=(c=m.fatal)!==null&&c!==void 0?c:r)!==null&&f!==void 0?f:!0;i.addIssue({code:"custom",...m,fatal:g})}});if(!u){const d=Ju(t,a),c=(s=(n=d.fatal)!==null&&n!==void 0?n:r)!==null&&s!==void 0?s:!0;i.addIssue({code:"custom",...d,fatal:c})}}):hr.create()}var Ub={object:rt.lazycreate},ue;(function(e){e.ZodString="ZodString",e.ZodNumber="ZodNumber",e.ZodNaN="ZodNaN",e.ZodBigInt="ZodBigInt",e.ZodBoolean="ZodBoolean",e.ZodDate="ZodDate",e.ZodSymbol="ZodSymbol",e.ZodUndefined="ZodUndefined",e.ZodNull="ZodNull",e.ZodAny="ZodAny",e.ZodUnknown="ZodUnknown",e.ZodNever="ZodNever",e.ZodVoid="ZodVoid",e.ZodArray="ZodArray",e.ZodObject="ZodObject",e.ZodUnion="ZodUnion",e.ZodDiscriminatedUnion="ZodDiscriminatedUnion",e.ZodIntersection="ZodIntersection",e.ZodTuple="ZodTuple",e.ZodRecord="ZodRecord",e.ZodMap="ZodMap",e.ZodSet="ZodSet",e.ZodFunction="ZodFunction",e.ZodLazy="ZodLazy",e.ZodLiteral="ZodLiteral",e.ZodEnum="ZodEnum",e.ZodEffects="ZodEffects",e.ZodNativeEnum="ZodNativeEnum",e.ZodOptional="ZodOptional",e.ZodNullable="ZodNullable",e.ZodDefault="ZodDefault",e.ZodCatch="ZodCatch",e.ZodPromise="ZodPromise",e.ZodBranded="ZodBranded",e.ZodPipeline="ZodPipeline",e.ZodReadonly="ZodReadonly"})(ue||(ue={}));var jb=(e,t={message:`Input not instance of ${e.name}`})=>ih(r=>r instanceof e,t),nh=pr.create,sh=Kr.create,Wb=Ja.create,Vb=Qr.create,oh=Jr.create,Lb=Xr.create,qb=Ha.create,Gb=Yr.create,Fb=ea.create,Hb=hr.create,Zb=Qt.create,Kb=Ct.create,Qb=Za.create,Jb=Xt.create,Xb=rt.create,Yb=rt.strictCreate,ew=ta.create,tw=Jp.create,rw=ra.create,aw=Mt.create,iw=eh.create,nw=Ka.create,sw=Qa.create,ow=th.create,uw=aa.create,lw=ia.create,dw=ca.create,cw=na.create,pw=fr.create,Xu=pt.create,hw=vt.create,fw=Pt.create,mw=pt.createWithPreprocess,gw=ss.create,yw=()=>nh().optional(),_w=()=>sh().optional(),vw=()=>oh().optional(),bw={string:e=>pr.create({...e,coerce:!0}),number:e=>Kr.create({...e,coerce:!0}),boolean:e=>Jr.create({...e,coerce:!0}),bigint:e=>Qr.create({...e,coerce:!0}),date:e=>Xr.create({...e,coerce:!0})},ww=de,je=Object.freeze({__proto__:null,defaultErrorMap:cr,setErrorMap:mb,getErrorMap:qa,makeIssue:Ga,EMPTY_PATH:gb,addIssueToContext:K,ParseStatus:Ge,INVALID:de,DIRTY:lr,OK:qe,isAborted:Rn,isDirty:Nn,isValid:Jt,isAsync:Zr,get util(){return xe},get objectUtil(){return On},ZodParsedType:J,getParsedType:St,ZodType:ve,datetimeRegex:Kp,ZodString:pr,ZodNumber:Kr,ZodBigInt:Qr,ZodBoolean:Jr,ZodDate:Xr,ZodSymbol:Ha,ZodUndefined:Yr,ZodNull:ea,ZodAny:hr,ZodUnknown:Qt,ZodNever:Ct,ZodVoid:Za,ZodArray:Xt,ZodObject:rt,ZodUnion:ta,ZodDiscriminatedUnion:Jp,ZodIntersection:ra,ZodTuple:Mt,ZodRecord:eh,ZodMap:Ka,ZodSet:Qa,ZodFunction:th,ZodLazy:aa,ZodLiteral:ia,ZodEnum:ca,ZodNativeEnum:na,ZodPromise:fr,ZodEffects:pt,ZodTransformer:pt,ZodOptional:vt,ZodNullable:Pt,ZodDefault:sa,ZodCatch:oa,ZodNaN:Ja,BRAND:Pb,ZodBranded:ns,ZodPipeline:ss,ZodReadonly:ua,custom:ih,Schema:ve,ZodSchema:ve,late:Ub,get ZodFirstPartyTypeKind(){return ue},coerce:bw,any:Hb,array:Jb,bigint:Vb,boolean:oh,date:Lb,discriminatedUnion:tw,effect:Xu,enum:dw,function:ow,instanceof:jb,intersection:rw,lazy:uw,literal:lw,map:nw,nan:Wb,nativeEnum:cw,never:Kb,null:Fb,nullable:fw,number:sh,object:Xb,oboolean:vw,onumber:_w,optional:hw,ostring:yw,pipeline:gw,preprocess:mw,promise:pw,record:iw,set:sw,strictObject:Yb,string:nh,symbol:qb,transformer:Xu,tuple:aw,undefined:Gb,union:ew,unknown:Zb,void:Qb,NEVER:ww,ZodIssueCode:q,quotelessJson:fb,ZodError:ct}),Yu={name:"@imgly/background-removal",version:"1.7.0"},$w=je.object({publicPath:je.string().optional().describe("The public path to the wasm files and the onnx model.").default("https://staticimgly.com/@imgly/background-removal-data/${PACKAGE_VERSION}/dist/").transform(e=>e.replace("${PACKAGE_NAME}",Yu.name).replace("${PACKAGE_VERSION}",Yu.version)),debug:je.boolean().default(!1).describe("Whether to enable debug logging."),rescale:je.boolean().default(!0).describe("Whether to rescale the image."),device:je.enum(["cpu","gpu"]).default("cpu").describe("The device to run the model on."),proxyToWorker:je.boolean().default(!1).describe("Whether to proxy inference to a web worker."),fetchArgs:je.any().default({}).describe("Arguments to pass to fetch when loading the model."),progress:je.function().args(je.string(),je.number(),je.number()).returns(je.void()).describe("Progress callback.").optional(),model:je.preprocess(e=>{switch(e){case"large":return"isnet";case"small":return"isnet_quint8";case"medium":return"isnet_fp16";default:return e}},je.enum(["isnet","isnet_fp16","isnet_quint8"])).default("medium"),output:je.object({format:je.enum(["image/png","image/jpeg","image/webp","image/x-rgba8","image/x-alpha8"]).default("image/png"),quality:je.number().default(.8)}).default({})}).default({}).transform(e=>(e.debug&&console.log("Config:",e),e.debug&&!e.progress&&(e.progress=e.progress??((t,r,a)=>{console.debug(`Downloading ${t}: ${r} of ${a}`)}),crossOriginIsolated||e.debug&&console.debug("Cross-Origin-Isolated is not enabled. Performance will be degraded. Please see  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer.")),e));function xw(e){return $w.parse(e??{})}var kw=ni(si());async function Tw(e){e.debug&&console.debug("Loading model...",e.model);const t=e.model,a=await(await Wp(`/models/${t}`,e)).arrayBuffer();return await pb(a,e)}async function Sw(e){e=xw(e);const t=await Tw(e);return{config:e,session:{base:t}}}async function Cw(e,t,r){const[i,n,s]=e.shape,u=!1;let d=Zu(e,1024,1024,u);const c=ob(d);let f=await hb(r.base,[["input",c]],["output"],t),m=(0,kw.default)(f[0].data,[1024,1024,1]),g=lb(m);return t.rescale?(g=Zu(g,n,i,u),[g,e]):[g,d]}var Iw=eb(Sw,e=>JSON.stringify(e));async function Ew(e,t){const{config:r,session:a}=await Iw(t);r.progress&&r.progress("compute:decode",0,4);const i=await ub(e,r);r.progress?.("compute:inference",1,4);const[n,s]=await Cw(i,r,a);r.progress?.("compute:mask",2,4);const u=s,[d,c]=u.shape,f=d*c;for(let g=0;g<f;g+=1)u.data[4*g+3]=n.data[g];r.progress?.("compute:encode",3,4);const m=await rb(u,r.output.quality,r.output.format);return r.progress?.("compute:encode",4,4),m}/*! Bundled license information:

is-buffer/index.js:
  (*!
   * Determine if an object is a Buffer
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)
*//*!
 * ONNX Runtime Web v1.21.0
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var os=Object.defineProperty,zw=Object.getOwnPropertyDescriptor,Aw=Object.getOwnPropertyNames,Ow=Object.prototype.hasOwnProperty,Rw=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),L=(e,t)=>()=>(e&&(t=e(e=0)),t),pa=(e,t)=>{for(var r in t)os(e,r,{get:t[r],enumerable:!0})},Nw=(e,t,r,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Aw(t))!Ow.call(e,i)&&i!==r&&os(e,i,{get:()=>t[i],enumerable:!(a=zw(t,i))||a.enumerable});return e},Xa=e=>Nw(os({},"__esModule",{value:!0}),e),zr,Nt,Kt,el,uh,lh=L(()=>{zr=new Map,Nt=[],Kt=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let a=zr.get(e);if(a===void 0)zr.set(e,{backend:t,priority:r});else{if(a.priority>r)return;if(a.priority===r&&a.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let i=Nt.indexOf(e);i!==-1&&Nt.splice(i,1);for(let n=0;n<Nt.length;n++)if(zr.get(Nt[n]).priority<=r){Nt.splice(n,0,e);return}Nt.push(e)}return}throw new TypeError("not a valid backend")},el=async e=>{let t=zr.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(a){return r||(t.error=`${a}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},uh=async e=>{let t=e.executionProviders||[],r=t.map(d=>typeof d=="string"?d:d.name),a=r.length===0?Nt:r,i,n=[],s=new Set;for(let d of a){let c=await el(d);typeof c=="string"?n.push({name:d,err:c}):(i||(i=c),i===c&&s.add(d))}if(!i)throw new Error(`no available backend found. ERR: ${n.map(d=>`[${d.name}] ${d.err}`).join(", ")}`);for(let{name:d,err:c}of n)r.includes(d)&&console.warn(`removing requested execution provider "${d}" from session options because it is not available: ${c}`);let u=t.filter(d=>s.has(typeof d=="string"?d:d.name));return[i,new Proxy(e,{get:(d,c)=>c==="executionProviders"?u:Reflect.get(d,c)})]}}),Bw=L(()=>{lh()}),dh,Dw=L(()=>{dh="1.21.0"}),Bi,et,ch=L(()=>{Dw(),Bi="warning",et={wasm:{},webgl:{},webgpu:{},versions:{common:dh},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Bi=e}},get logLevel(){return Bi}},Object.defineProperty(et,"logLevel",{enumerable:!0})}),Ce,Mw=L(()=>{ch(),Ce=et}),ph,hh,Pw=L(()=>{ph=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let a=r.getContext("2d");if(a!=null){let i,n;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],n=e.dims[3]):(i=e.dims[3],n=e.dims[2]);let s=t?.format!==void 0?t.format:"RGB",u=t?.norm,d,c;u===void 0||u.mean===void 0?d=[255,255,255,255]:typeof u.mean=="number"?d=[u.mean,u.mean,u.mean,u.mean]:(d=[u.mean[0],u.mean[1],u.mean[2],0],u.mean[3]!==void 0&&(d[3]=u.mean[3])),u===void 0||u.bias===void 0?c=[0,0,0,0]:typeof u.bias=="number"?c=[u.bias,u.bias,u.bias,u.bias]:(c=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(c[3]=u.bias[3]));let f=n*i,m=0,g=f,_=f*2,v=-1;s==="RGBA"?(m=0,g=f,_=f*2,v=f*3):s==="RGB"?(m=0,g=f,_=f*2):s==="RBG"&&(m=0,_=f,g=f*2);for(let b=0;b<n;b++)for(let x=0;x<i;x++){let $=(e.data[m++]-c[0])*d[0],w=(e.data[g++]-c[1])*d[1],T=(e.data[_++]-c[2])*d[2],S=v===-1?255:(e.data[v++]-c[3])*d[3];a.fillStyle="rgba("+$+","+w+","+T+","+S+")",a.fillRect(x,b,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},hh=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),a;if(r!=null){let i,n,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],n=e.dims[1],s=e.dims[3]):(i=e.dims[3],n=e.dims[2],s=e.dims[1]);let u=t!==void 0&&t.format!==void 0?t.format:"RGB",d=t?.norm,c,f;d===void 0||d.mean===void 0?c=[255,255,255,255]:typeof d.mean=="number"?c=[d.mean,d.mean,d.mean,d.mean]:(c=[d.mean[0],d.mean[1],d.mean[2],255],d.mean[3]!==void 0&&(c[3]=d.mean[3])),d===void 0||d.bias===void 0?f=[0,0,0,0]:typeof d.bias=="number"?f=[d.bias,d.bias,d.bias,d.bias]:(f=[d.bias[0],d.bias[1],d.bias[2],0],d.bias[3]!==void 0&&(f[3]=d.bias[3]));let m=n*i;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let g=4,_=0,v=1,b=2,x=3,$=0,w=m,T=m*2,S=-1;u==="RGBA"?($=0,w=m,T=m*2,S=m*3):u==="RGB"?($=0,w=m,T=m*2):u==="RBG"&&($=0,T=m,w=m*2),a=r.createImageData(i,n);for(let I=0;I<n*i;_+=g,v+=g,b+=g,x+=g,I++)a.data[_]=(e.data[$++]-f[0])*c[0],a.data[v]=(e.data[w++]-f[1])*c[1],a.data[b]=(e.data[T++]-f[2])*c[2],a.data[x]=S===-1?255:(e.data[S++]-f[3])*c[3]}else throw new Error("Can not access image data");return a}}),Ta,fh,mh,gh,yh,_h,Uw=L(()=>{us(),Ta=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:a}=t,i=t.norm??{mean:255,bias:0},n,s;typeof i.mean=="number"?n=[i.mean,i.mean,i.mean,i.mean]:n=[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],typeof i.bias=="number"?s=[i.bias,i.bias,i.bias,i.bias]:s=[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let u=t.format!==void 0?t.format:"RGBA",d=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",c=r*a,f=d==="RGBA"?new Float32Array(c*4):new Float32Array(c*3),m=4,g=0,_=1,v=2,b=3,x=0,$=c,w=c*2,T=-1;u==="RGB"&&(m=3,g=0,_=1,v=2,b=-1),d==="RGBA"?T=c*3:d==="RBG"?(x=0,w=c,$=c*2):d==="BGR"&&(w=0,$=c,x=c*2);for(let S=0;S<c;S++,g+=m,v+=m,_+=m,b+=m)f[x++]=(e[g]+s[0])/n[0],f[$++]=(e[_]+s[1])/n[1],f[w++]=(e[v]+s[2])/n[2],T!==-1&&b!==-1&&(f[T++]=(e[b]+s[3])/n[3]);return d==="RGBA"?new Ke("float32",f,[1,4,r,a]):new Ke("float32",f,[1,3,r,a])},fh=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,a=typeof ImageData<"u"&&e instanceof ImageData,i=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,n=typeof e=="string",s,u=t??{},d=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},c=f=>typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||f instanceof OffscreenCanvas?f.getContext("2d"):null;if(r){let f=d();f.width=e.width,f.height=e.height;let m=c(f);if(m!=null){let g=e.height,_=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(g=t.resizedHeight,_=t.resizedWidth),t!==void 0){if(u=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");u.tensorFormat="RGBA",u.height=g,u.width=_}else u.tensorFormat="RGBA",u.height=g,u.width=_;m.drawImage(e,0,0),s=m.getImageData(0,0,_,g).data}else throw new Error("Can not access image data")}else if(a){let f,m;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(f=t.resizedHeight,m=t.resizedWidth):(f=e.height,m=e.width),t!==void 0&&(u=t),u.format="RGBA",u.height=f,u.width=m,t!==void 0){let g=d();g.width=m,g.height=f;let _=c(g);if(_!=null)_.putImageData(e,0,0),s=_.getImageData(0,0,m,f).data;else throw new Error("Can not access image data")}else s=e.data}else if(i){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let f=d();f.width=e.width,f.height=e.height;let m=c(f);if(m!=null){let g=e.height,_=e.width;return m.drawImage(e,0,0,_,g),s=m.getImageData(0,0,_,g).data,u.height=g,u.width=_,Ta(s,u)}else throw new Error("Can not access image data")}else{if(n)return new Promise((f,m)=>{let g=d(),_=c(g);if(!e||!_)return m();let v=new Image;v.crossOrigin="Anonymous",v.src=e,v.onload=()=>{g.width=v.width,g.height=v.height,_.drawImage(v,0,0,g.width,g.height);let b=_.getImageData(0,0,g.width,g.height);u.height=g.height,u.width=g.width,f(Ta(b.data,u))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return Ta(s,u);throw new Error("Input data provided is not supported - aborted tensor creation")},mh=(e,t)=>{let{width:r,height:a,download:i,dispose:n}=t,s=[1,a,r,4];return new Ke({location:"texture",type:"float32",texture:e,dims:s,download:i,dispose:n})},gh=(e,t)=>{let{dataType:r,dims:a,download:i,dispose:n}=t;return new Ke({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:a,download:i,dispose:n})},yh=(e,t)=>{let{dataType:r,dims:a,download:i,dispose:n}=t;return new Ke({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:a,download:i,dispose:n})},_h=(e,t,r)=>new Ke({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),Ft,Vr,Di,vh,jw=L(()=>{Ft=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Vr=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Di=!1,vh=()=>{if(!Di){Di=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,a=typeof r<"u"&&r.from;e&&(Ft.set("int64",BigInt64Array),Vr.set(BigInt64Array,"int64")),t&&(Ft.set("uint64",BigUint64Array),Vr.set(BigUint64Array,"uint64")),a?(Ft.set("float16",r),Vr.set(r,"float16")):Ft.set("float16",Uint16Array)}}}),bh,wh,Ww=L(()=>{us(),bh=e=>{let t=1;for(let r=0;r<e.length;r++){let a=e[r];if(typeof a!="number"||!Number.isSafeInteger(a))throw new TypeError(`dims[${r}] must be an integer, got: ${a}`);if(a<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${a}`);t*=a}return t},wh=(e,t)=>{switch(e.location){case"cpu":return new Ke(e.type,e.data,t);case"cpu-pinned":return new Ke({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Ke({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Ke({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Ke({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Ke,us=L(()=>{Pw(),Uw(),jw(),Ww(),Ke=class{constructor(e,t,r){vh();let a,i;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,a=e.type,i=e.dims,e.location){case"cpu-pinned":{let s=Ft.get(a);if(!s)throw new TypeError(`unsupported type "${a}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(a!=="float32")throw new TypeError(`unsupported type "${a}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint64"&&a!=="int8"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,u;if(typeof e=="string")if(a=e,u=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let d=Ft.get(e);if(d===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&d===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${d.name} as data.`);e==="uint64"||e==="int64"?s=d.from(t,BigInt):s=d.from(t)}else if(t instanceof d)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&d!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${a} tensor's data must be type of ${d}`)}else if(u=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let d=typeof e[0];if(d==="string")a="string",s=e;else if(d==="boolean")a="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${d}.`)}else if(e instanceof Uint8ClampedArray)a="uint8",s=Uint8Array.from(e);else{let d=Vr.get(e.constructor);if(d===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);a=d,s=e}if(u===void 0)u=[s.length];else if(!Array.isArray(u))throw new TypeError("A tensor's dims must be a number array");i=u,this.cpuData=s,this.dataLocation="cpu"}let n=bh(i);if(this.cpuData&&n!==this.cpuData.length&&!((a==="uint4"||a==="int4")&&Math.ceil(n/2)===this.cpuData.length))throw new Error(`Tensor's size(${n}) does not match data length(${this.cpuData.length}).`);this.type=a,this.dims=i,this.size=n}static async fromImage(e,t){return fh(e,t)}static fromTexture(e,t){return mh(e,t)}static fromGpuBuffer(e,t){return gh(e,t)}static fromMLTensor(e,t){return yh(e,t)}static fromPinnedBuffer(e,t,r){return _h(e,t,r)}toDataURL(e){return ph(this,e)}toImageData(e){return hh(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return wh(this,e)}}}),dt,$h=L(()=>{us(),dt=Ke}),la,Mi,ht,tt,xh=L(()=>{ch(),la=(e,t)=>{(typeof et.trace>"u"?!et.wasm.trace:!et.trace)||console.timeStamp(`${e}::ORT::${t}`)},Mi=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],a=!1;for(let i=0;i<r.length;i++){if(a&&!r[i].includes("TRACE_FUNC")){let n=`FUNC_${e}::${r[i].trim().split(" ")[1]}`;t&&(n+=`::${t}`),la("CPU",n);return}r[i].includes("TRACE_FUNC")&&(a=!0)}},ht=e=>{(typeof et.trace>"u"?!et.wasm.trace:!et.trace)||Mi("BEGIN",e)},tt=e=>{(typeof et.trace>"u"?!et.wasm.trace:!et.trace)||Mi("END",e)}}),kh,Vw=L(()=>{lh(),$h(),xh(),kh=class Th{constructor(t){this.handler=t}async run(t,r,a){ht();let i={},n={};if(typeof t!="object"||t===null||t instanceof dt||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof dt)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let c of r){if(typeof c!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(c)===-1)throw new RangeError(`'fetches' contains invalid output name: ${c}.`);i[c]=null}if(typeof a=="object"&&a!==null)n=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else{let c=!1,f=Object.getOwnPropertyNames(r);for(let m of this.outputNames)if(f.indexOf(m)!==-1){let g=r[m];(g===null||g instanceof dt)&&(c=!0,s=!1,i[m]=g)}if(c){if(typeof a=="object"&&a!==null)n=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else n=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let c of this.inputNames)if(typeof t[c]>"u")throw new Error(`input '${c}' is missing in 'feeds'.`);if(s)for(let c of this.outputNames)i[c]=null;let u=await this.handler.run(t,i,n),d={};for(let c in u)if(Object.hasOwnProperty.call(u,c)){let f=u[c];f instanceof dt?d[c]=f:d[c]=new dt(f.type,f.data,f.dims)}return tt(),d}async release(){return this.handler.dispose()}static async create(t,r,a,i){ht();let n,s={};if(typeof t=="string"){if(n=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(n=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let f=t,m=0,g=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(m=r,!Number.isSafeInteger(m))throw new RangeError("'byteOffset' must be an integer.");if(m<0||m>=f.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${f.byteLength}).`);if(g=t.byteLength-m,typeof a=="number"){if(g=a,!Number.isSafeInteger(g))throw new RangeError("'byteLength' must be an integer.");if(g<=0||m+g>f.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${f.byteLength-m}].`);if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(typeof a<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");n=new Uint8Array(f,m,g)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[u,d]=await uh(s),c=await u.createInferenceSessionHandler(n,d);return tt(),new Th(c)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}}}),ls,Lw=L(()=>{Vw(),ls=kh}),qw=L(()=>{}),Gw=L(()=>{}),Fw=L(()=>{}),Hw=L(()=>{}),Sh={};pa(Sh,{InferenceSession:()=>ls,TRACE:()=>la,TRACE_FUNC_BEGIN:()=>ht,TRACE_FUNC_END:()=>tt,Tensor:()=>dt,env:()=>Ce,registerBackend:()=>Kt});var ft=L(()=>{Bw(),Mw(),Lw(),$h(),qw(),Gw(),xh(),Fw(),Hw()}),ds=L(()=>{}),Ch={};pa(Ch,{default:()=>Ih});var Pi,Ui,Ih,Zw=L(()=>{Og(),rr(),cs(),Pi="ort-wasm-proxy-worker",Ui=globalThis.self?.name===Pi,Ui&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":ps(r.wasm).then(()=>{zs(r).then(()=>{postMessage({type:t})},a=>{postMessage({type:t,err:a})})},a=>{postMessage({type:t,err:a})});break;case"init-ep":{let{epName:a,env:i}=r;As(i,a).then(()=>{postMessage({type:t})},n=>{postMessage({type:t,err:n})});break}case"copy-from":{let{buffer:a}=r,i=ii(a);postMessage({type:t,out:i});break}case"create":{let{model:a,options:i}=r;Os(a,i).then(n=>{postMessage({type:t,out:n})},n=>{postMessage({type:t,err:n})});break}case"release":Rs(r),postMessage({type:t});break;case"run":{let{sessionId:a,inputIndices:i,inputs:n,outputIndices:s,options:u}=r;Ns(a,i,n,s,new Array(s.length).fill(null),u).then(d=>{d.some(c=>c[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:d},Ds([...n,...d]))},d=>{postMessage({type:t,err:d})});break}case"end-profiling":Bs(r),postMessage({type:t});break;default:}}catch(a){postMessage({type:t,err:a})}}),Ih=Ui?null:e=>new Worker(e??Ze,{type:"module",name:Pi})}),Eh={};pa(Eh,{default:()=>zh});var ji,Wi,zh,tl,Kw=L(()=>{Wi=(ji=import.meta.url,async function(e={}){var t,r,a=e,i=new Promise((o,l)=>{t=o,r=l}),n=typeof window=="object",s=typeof WorkerGlobalScope<"u",u=s&&self.name?.startsWith("em-pthread");a.mountExternalData=(o,l)=>{o.startsWith("./")&&(o=o.substring(2)),(a.Bd||(a.Bd=new Map)).set(o,l)},a.unmountExternalData=()=>{delete a.Bd};var d=globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let c=()=>{let o=(p,h,y)=>(...k)=>{let C=gt,z=h?.();k=p(...k);let R=h?.();return z!==R&&(p=R,y(z),h=y=null),gt!=C?new Promise((V,Z)=>{ki={resolve:V,reject:Z}}):k},l=p=>async(...h)=>{try{if(a.Cd)throw Error("Session already started");let y=a.Cd={be:h[0],errors:[]},k=await p(...h);if(a.Cd!==y)throw Error("Session mismatch");a.Dd?.flush();let C=y.errors;if(0<C.length){let z=await Promise.all(C);if(z=z.filter(R=>R),0<z.length)throw Error(z.join(`
`))}return k}finally{a.Cd=null}};a._OrtCreateSession=o(a._OrtCreateSession,()=>a._OrtCreateSession,p=>a._OrtCreateSession=p),a._OrtRun=l(o(a._OrtRun,()=>a._OrtRun,p=>a._OrtRun=p)),a._OrtRunWithBinding=l(o(a._OrtRunWithBinding,()=>a._OrtRunWithBinding,p=>a._OrtRunWithBinding=p)),a._OrtBindInput=o(a._OrtBindInput,()=>a._OrtBindInput,p=>a._OrtBindInput=p),c=void 0};a.jsepInit=(o,l)=>{if(c?.(),o==="webgpu"){[a.Dd,a.Rd,a.Vd,a.Hd,a.Ud,a.hc,a.Wd,a.Zd,a.Sd,a.Td,a.Xd]=l;let p=a.Dd;a.jsepRegisterBuffer=(h,y,k,C)=>p.registerBuffer(h,y,k,C),a.jsepGetBuffer=h=>p.getBuffer(h),a.jsepCreateDownloader=(h,y,k)=>p.createDownloader(h,y,k),a.jsepOnCreateSession=h=>{p.onCreateSession(h)},a.jsepOnReleaseSession=h=>{p.onReleaseSession(h)},a.jsepOnRunStart=h=>p.onRunStart(h),a.$d=(h,y)=>{p.upload(h,y)}}else if(o==="webnn"){[a.Dd,a.Yd,a.Id,a.jsepEnsureTensor,a.Jd,a.jsepDownloadTensor]=l,a.jsepReleaseTensorId=a.Id,a.jsepUploadTensor=a.Jd;let p=a.Dd;a.jsepOnRunStart=h=>p.onRunStart(h),a.jsepOnRunEnd=p.onRunEnd.bind(p),a.jsepRegisterMLContext=(h,y)=>{p.registerMLContext(h,y)},a.jsepOnReleaseSession=h=>{p.onReleaseSession(h)},a.jsepCreateMLTensorDownloader=(h,y)=>p.createMLTensorDownloader(h,y),a.jsepRegisterMLTensor=(h,y,k,C)=>p.registerMLTensor(h,y,k,C),a.jsepCreateMLContext=h=>p.createMLContext(h),a.jsepRegisterMLConstant=(h,y,k,C,z)=>p.registerMLConstant(h,y,k,C,z,a.Bd),a.jsepRegisterGraphInput=p.registerGraphInput.bind(p),a.jsepIsGraphInput=p.isGraphInput.bind(p),a.jsepCreateTemporaryTensor=p.createTemporaryTensor.bind(p)}};var f,m,g=Object.assign({},a),_=(o,l)=>{throw l},v="";(n||s)&&(s?v=self.location.href:typeof document<"u"&&document.currentScript&&(v=document.currentScript.src),ji&&(v=ji),v=v.startsWith("blob:")?"":v.slice(0,v.replace(/[?#].*/,"").lastIndexOf("/")+1),s&&(m=o=>{var l=new XMLHttpRequest;return l.open("GET",o,!1),l.responseType="arraybuffer",l.send(null),new Uint8Array(l.response)}),f=async o=>{if(_e(o))return new Promise((p,h)=>{var y=new XMLHttpRequest;y.open("GET",o,!0),y.responseType="arraybuffer",y.onload=()=>{y.status==200||y.status==0&&y.response?p(y.response):h(y.status)},y.onerror=h,y.send(null)});var l=await fetch(o,{credentials:"same-origin"});if(l.ok)return l.arrayBuffer();throw Error(l.status+" : "+l.url)});var b=console.log.bind(console),x=console.error.bind(console),$=b,w=x;Object.assign(a,g),g=null;var T,S,I,A,E,D,W,F,P,G,U,ne,ge,Q=a.wasmBinary,me=!1,_e=o=>o.startsWith("file://");function X(){return T.buffer!=A.buffer&&Pe(),A}function be(){return T.buffer!=A.buffer&&Pe(),E}function j(){return T.buffer!=A.buffer&&Pe(),D}function H(){return T.buffer!=A.buffer&&Pe(),W}function N(){return T.buffer!=A.buffer&&Pe(),F}function ie(){return T.buffer!=A.buffer&&Pe(),P}function Ae(){return T.buffer!=A.buffer&&Pe(),G}function Fe(){return T.buffer!=A.buffer&&Pe(),ge}if(u){let o=function(l){try{var p=l.data,h=p.yd;if(h==="load"){let y=[];self.onmessage=k=>y.push(k),self.startWorker=()=>{postMessage({yd:"loaded"});for(let k of y)o(k);self.onmessage=o};for(let k of p.Od)a[k]&&!a[k].proxy||(a[k]=(...C)=>{postMessage({yd:"callHandler",Nd:k,args:C})},k=="print"&&($=a[k]),k=="printErr"&&(w=a[k]));T=p.he,Pe(),Be(p.ie)}else if(h==="run"){Fg(p.xd),Ii(p.xd,0,0,1,0,0),qs(),$i(p.xd),Oe||(Uo(),Oe=!0);try{Hg(p.de,p.Fd)}catch(y){if(y!="unwind")throw y}}else p.target!=="setimmediate"&&(h==="checkMailbox"?Oe&&ma():h&&(w(`worker: received unknown command ${h}`),w(p)))}catch(y){throw jo(),y}};var Be,Oe=!1;w=function(...l){l=l.join(" "),console.error(l)},self.alert=function(...l){postMessage({yd:"alert",text:l.join(" "),fe:xa()})},self.onunhandledrejection=l=>{throw l.reason||l},self.onmessage=o}function Pe(){var o=T.buffer;a.HEAP8=A=new Int8Array(o),a.HEAP16=D=new Int16Array(o),a.HEAPU8=E=new Uint8Array(o),a.HEAPU16=W=new Uint16Array(o),a.HEAP32=F=new Int32Array(o),a.HEAPU32=P=new Uint32Array(o),a.HEAPF32=G=new Float32Array(o),a.HEAPF64=ge=new Float64Array(o),a.HEAP64=U=new BigInt64Array(o),a.HEAPU64=ne=new BigUint64Array(o)}function ha(){u?startWorker(a):M.Bb()}u||(T=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),Pe());var br,wr=0,$r=null;function Ms(){if(--wr==0&&$r){var o=$r;$r=null,o()}}function wt(o){throw w(o="Aborted("+o+")"),me=!0,o=new WebAssembly.RuntimeError(o+". Build with -sASSERTIONS for more info."),r(o),o}function Ps(){return{a:{Ta:Gg,Va:qg,W:Zg,la:Kg,b:Jg,u:Xg,R:Yg,Za:ey,d:ty,pb:Zs,g:Qg,T:Js,Ga:Xs,lb:eo,nb:to,Ha:ro,Ea:ao,wb:io,Da:no,pa:so,mb:oo,jb:uo,Fa:lo,kb:co,Ma:ry,za:ay,eb:iy,cb:sy,ya:uy,V:ly,N:dy,db:cy,ma:_y,fb:vy,zb:by,hb:wy,qb:$y,ab:xy,Aa:ky,yb:$i,Ja:Ty,S:Sy,Wa:Cy,$:zy,G:Ay,E:Ry,m:vi,H:Ny,B:My,X:Py,J:Uy,v:jy,O:Wy,D:Vy,t:Ly,A:qy,z:Gy,w:Fy,r:Hy,tb:Zy,ub:Ky,vb:Qy,rb:To,sb:So,bb:Co,Oa:Xy,La:e_,y:t_,ja:r_,Ba:a_,Ka:Yy,qa:i_,Ia:n_,ib:s_,U:Jy,fa:o_,Sa:u_,gb:l_,Qa:d_,Pa:c_,Ab:Ao,Ca:Oo,ob:hi,aa:Ro,oa:No,xb:Bo,na:Do,$a:P_,ia:J_,sa:rv,ga:D_,da:q_,ua:ev,p:N_,e:__,c:g_,ea:V_,f:v_,n:w_,k:z_,Y:x_,ka:A_,j:B_,wa:W_,Ra:nv,ca:K_,Ua:iv,P:L_,K:T_,_:Z_,Q:M_,Z:X_,x:k_,l:y_,va:H_,i:m_,h:$_,ra:av,ta:tv,o:b_,q:S_,s:I_,I:E_,C:R_,L:O_,xa:j_,_a:U_,F:Q_,Ya:G_,ba:Y_,M:C_,Xa:F_,ha:h_,a:T,Na:pi}}}var li={1319426:()=>typeof wasmOffsetConverter<"u",1319483:(o,l,p,h,y)=>{if(a===void 0||!a.Bd)return 1;if((o=Re(Number(o>>>0))).startsWith("./")&&(o=o.substring(2)),!(o=a.Bd.get(o)))return 2;if(l=Number(l>>>0),p=Number(p>>>0),h=Number(h>>>0),l+p>o.byteLength)return 3;try{let k=o.subarray(l,l+p);switch(y){case 0:be().set(k,h>>>0);break;case 1:a.$d(h,k);break;default:return 4}return 0}catch{return 4}},1320198:(o,l,p)=>{a.Jd(o,be().subarray(l>>>0,l+p>>>0))},1320261:()=>a.Yd(),1320302:o=>{a.Id(o)},1320338:()=>{a.Sd()},1320369:()=>{a.Td()},1320398:()=>{a.Xd()},1320423:o=>a.Rd(o),1320456:o=>a.Vd(o),1320488:(o,l,p)=>{a.Hd(Number(o),Number(l),Number(p),!0)},1320551:(o,l,p)=>{a.Hd(Number(o),Number(l),Number(p))},1320608:o=>{a.hc("Abs",o,void 0)},1320659:o=>{a.hc("Neg",o,void 0)},1320710:o=>{a.hc("Floor",o,void 0)},1320763:o=>{a.hc("Ceil",o,void 0)},1320815:o=>{a.hc("Reciprocal",o,void 0)},1320873:o=>{a.hc("Sqrt",o,void 0)},1320925:o=>{a.hc("Exp",o,void 0)},1320976:o=>{a.hc("Erf",o,void 0)},1321027:o=>{a.hc("Sigmoid",o,void 0)},1321082:(o,l,p)=>{a.hc("HardSigmoid",o,{alpha:l,beta:p})},1321161:o=>{a.hc("Log",o,void 0)},1321212:o=>{a.hc("Sin",o,void 0)},1321263:o=>{a.hc("Cos",o,void 0)},1321314:o=>{a.hc("Tan",o,void 0)},1321365:o=>{a.hc("Asin",o,void 0)},1321417:o=>{a.hc("Acos",o,void 0)},1321469:o=>{a.hc("Atan",o,void 0)},1321521:o=>{a.hc("Sinh",o,void 0)},1321573:o=>{a.hc("Cosh",o,void 0)},1321625:o=>{a.hc("Asinh",o,void 0)},1321678:o=>{a.hc("Acosh",o,void 0)},1321731:o=>{a.hc("Atanh",o,void 0)},1321784:o=>{a.hc("Tanh",o,void 0)},1321836:o=>{a.hc("Not",o,void 0)},1321887:(o,l,p)=>{a.hc("Clip",o,{min:l,max:p})},1321956:o=>{a.hc("Clip",o,void 0)},1322008:(o,l)=>{a.hc("Elu",o,{alpha:l})},1322066:o=>{a.hc("Gelu",o,void 0)},1322118:o=>{a.hc("Relu",o,void 0)},1322170:(o,l)=>{a.hc("LeakyRelu",o,{alpha:l})},1322234:(o,l)=>{a.hc("ThresholdedRelu",o,{alpha:l})},1322304:(o,l)=>{a.hc("Cast",o,{to:l})},1322362:o=>{a.hc("Add",o,void 0)},1322413:o=>{a.hc("Sub",o,void 0)},1322464:o=>{a.hc("Mul",o,void 0)},1322515:o=>{a.hc("Div",o,void 0)},1322566:o=>{a.hc("Pow",o,void 0)},1322617:o=>{a.hc("Equal",o,void 0)},1322670:o=>{a.hc("Greater",o,void 0)},1322725:o=>{a.hc("GreaterOrEqual",o,void 0)},1322787:o=>{a.hc("Less",o,void 0)},1322839:o=>{a.hc("LessOrEqual",o,void 0)},1322898:(o,l,p,h,y)=>{a.hc("ReduceMean",o,{keepDims:!!l,noopWithEmptyAxes:!!p,axes:h?Array.from(N().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1323073:(o,l,p,h,y)=>{a.hc("ReduceMax",o,{keepDims:!!l,noopWithEmptyAxes:!!p,axes:h?Array.from(N().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1323247:(o,l,p,h,y)=>{a.hc("ReduceMin",o,{keepDims:!!l,noopWithEmptyAxes:!!p,axes:h?Array.from(N().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1323421:(o,l,p,h,y)=>{a.hc("ReduceProd",o,{keepDims:!!l,noopWithEmptyAxes:!!p,axes:h?Array.from(N().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1323596:(o,l,p,h,y)=>{a.hc("ReduceSum",o,{keepDims:!!l,noopWithEmptyAxes:!!p,axes:h?Array.from(N().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1323770:(o,l,p,h,y)=>{a.hc("ReduceL1",o,{keepDims:!!l,noopWithEmptyAxes:!!p,axes:h?Array.from(N().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1323943:(o,l,p,h,y)=>{a.hc("ReduceL2",o,{keepDims:!!l,noopWithEmptyAxes:!!p,axes:h?Array.from(N().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1324116:(o,l,p,h,y)=>{a.hc("ReduceLogSum",o,{keepDims:!!l,noopWithEmptyAxes:!!p,axes:h?Array.from(N().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1324293:(o,l,p,h,y)=>{a.hc("ReduceSumSquare",o,{keepDims:!!l,noopWithEmptyAxes:!!p,axes:h?Array.from(N().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1324473:(o,l,p,h,y)=>{a.hc("ReduceLogSumExp",o,{keepDims:!!l,noopWithEmptyAxes:!!p,axes:h?Array.from(N().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1324653:o=>{a.hc("Where",o,void 0)},1324706:(o,l,p)=>{a.hc("Transpose",o,{perm:l?Array.from(N().subarray(Number(l)>>>0,Number(p)>>>0)):[]})},1324830:(o,l,p,h)=>{a.hc("DepthToSpace",o,{blocksize:l,mode:Re(p),format:h?"NHWC":"NCHW"})},1324963:(o,l,p,h)=>{a.hc("DepthToSpace",o,{blocksize:l,mode:Re(p),format:h?"NHWC":"NCHW"})},1325096:(o,l,p,h,y,k,C,z,R,V,Z,ae,pe,Se,Xe)=>{a.hc("ConvTranspose",o,{format:R?"NHWC":"NCHW",autoPad:l,dilations:[p],group:h,kernelShape:[y],pads:[k,C],strides:[z],wIsConst:()=>!!X()[V>>>0],outputPadding:Z?Array.from(N().subarray(Number(Z)>>>0,Number(ae)>>>0)):[],outputShape:pe?Array.from(N().subarray(Number(pe)>>>0,Number(Se)>>>0)):[],activation:Re(Xe)})},1325529:(o,l,p,h,y,k,C,z,R,V,Z,ae,pe,Se)=>{a.hc("ConvTranspose",o,{format:z?"NHWC":"NCHW",autoPad:l,dilations:Array.from(N().subarray(Number(p)>>>0,2+(Number(p)>>>0)>>>0)),group:h,kernelShape:Array.from(N().subarray(Number(y)>>>0,2+(Number(y)>>>0)>>>0)),pads:Array.from(N().subarray(Number(k)>>>0,4+(Number(k)>>>0)>>>0)),strides:Array.from(N().subarray(Number(C)>>>0,2+(Number(C)>>>0)>>>0)),wIsConst:()=>!!X()[R>>>0],outputPadding:V?Array.from(N().subarray(Number(V)>>>0,Number(Z)>>>0)):[],outputShape:ae?Array.from(N().subarray(Number(ae)>>>0,Number(pe)>>>0)):[],activation:Re(Se)})},1326190:(o,l,p,h,y,k,C,z,R,V,Z,ae,pe,Se,Xe)=>{a.hc("ConvTranspose",o,{format:R?"NHWC":"NCHW",autoPad:l,dilations:[p],group:h,kernelShape:[y],pads:[k,C],strides:[z],wIsConst:()=>!!X()[V>>>0],outputPadding:Z?Array.from(N().subarray(Number(Z)>>>0,Number(ae)>>>0)):[],outputShape:pe?Array.from(N().subarray(Number(pe)>>>0,Number(Se)>>>0)):[],activation:Re(Xe)})},1326623:(o,l,p,h,y,k,C,z,R,V,Z,ae,pe,Se)=>{a.hc("ConvTranspose",o,{format:z?"NHWC":"NCHW",autoPad:l,dilations:Array.from(N().subarray(Number(p)>>>0,2+(Number(p)>>>0)>>>0)),group:h,kernelShape:Array.from(N().subarray(Number(y)>>>0,2+(Number(y)>>>0)>>>0)),pads:Array.from(N().subarray(Number(k)>>>0,4+(Number(k)>>>0)>>>0)),strides:Array.from(N().subarray(Number(C)>>>0,2+(Number(C)>>>0)>>>0)),wIsConst:()=>!!X()[R>>>0],outputPadding:V?Array.from(N().subarray(Number(V)>>>0,Number(Z)>>>0)):[],outputShape:ae?Array.from(N().subarray(Number(ae)>>>0,Number(pe)>>>0)):[],activation:Re(Se)})},1327284:(o,l)=>{a.hc("GlobalAveragePool",o,{format:l?"NHWC":"NCHW"})},1327375:(o,l,p,h,y,k,C,z,R,V,Z,ae,pe,Se)=>{a.hc("AveragePool",o,{format:Se?"NHWC":"NCHW",auto_pad:l,ceil_mode:p,count_include_pad:h,storage_order:y,dilations:k?Array.from(N().subarray(Number(k)>>>0,Number(C)>>>0)):[],kernel_shape:z?Array.from(N().subarray(Number(z)>>>0,Number(R)>>>0)):[],pads:V?Array.from(N().subarray(Number(V)>>>0,Number(Z)>>>0)):[],strides:ae?Array.from(N().subarray(Number(ae)>>>0,Number(pe)>>>0)):[]})},1327854:(o,l)=>{a.hc("GlobalAveragePool",o,{format:l?"NHWC":"NCHW"})},1327945:(o,l,p,h,y,k,C,z,R,V,Z,ae,pe,Se)=>{a.hc("AveragePool",o,{format:Se?"NHWC":"NCHW",auto_pad:l,ceil_mode:p,count_include_pad:h,storage_order:y,dilations:k?Array.from(N().subarray(Number(k)>>>0,Number(C)>>>0)):[],kernel_shape:z?Array.from(N().subarray(Number(z)>>>0,Number(R)>>>0)):[],pads:V?Array.from(N().subarray(Number(V)>>>0,Number(Z)>>>0)):[],strides:ae?Array.from(N().subarray(Number(ae)>>>0,Number(pe)>>>0)):[]})},1328424:(o,l)=>{a.hc("GlobalMaxPool",o,{format:l?"NHWC":"NCHW"})},1328511:(o,l,p,h,y,k,C,z,R,V,Z,ae,pe,Se)=>{a.hc("MaxPool",o,{format:Se?"NHWC":"NCHW",auto_pad:l,ceil_mode:p,count_include_pad:h,storage_order:y,dilations:k?Array.from(N().subarray(Number(k)>>>0,Number(C)>>>0)):[],kernel_shape:z?Array.from(N().subarray(Number(z)>>>0,Number(R)>>>0)):[],pads:V?Array.from(N().subarray(Number(V)>>>0,Number(Z)>>>0)):[],strides:ae?Array.from(N().subarray(Number(ae)>>>0,Number(pe)>>>0)):[]})},1328986:(o,l)=>{a.hc("GlobalMaxPool",o,{format:l?"NHWC":"NCHW"})},1329073:(o,l,p,h,y,k,C,z,R,V,Z,ae,pe,Se)=>{a.hc("MaxPool",o,{format:Se?"NHWC":"NCHW",auto_pad:l,ceil_mode:p,count_include_pad:h,storage_order:y,dilations:k?Array.from(N().subarray(Number(k)>>>0,Number(C)>>>0)):[],kernel_shape:z?Array.from(N().subarray(Number(z)>>>0,Number(R)>>>0)):[],pads:V?Array.from(N().subarray(Number(V)>>>0,Number(Z)>>>0)):[],strides:ae?Array.from(N().subarray(Number(ae)>>>0,Number(pe)>>>0)):[]})},1329548:(o,l,p,h,y)=>{a.hc("Gemm",o,{alpha:l,beta:p,transA:h,transB:y})},1329652:o=>{a.hc("MatMul",o,void 0)},1329706:(o,l,p,h)=>{a.hc("ArgMax",o,{keepDims:!!l,selectLastIndex:!!p,axis:h})},1329814:(o,l,p,h)=>{a.hc("ArgMin",o,{keepDims:!!l,selectLastIndex:!!p,axis:h})},1329922:(o,l)=>{a.hc("Softmax",o,{axis:l})},1329985:(o,l)=>{a.hc("Concat",o,{axis:l})},1330045:(o,l,p,h,y)=>{a.hc("Split",o,{axis:l,numOutputs:p,splitSizes:h?Array.from(N().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1330201:o=>{a.hc("Expand",o,void 0)},1330255:(o,l)=>{a.hc("Gather",o,{axis:Number(l)})},1330326:(o,l)=>{a.hc("GatherElements",o,{axis:Number(l)})},1330405:(o,l)=>{a.hc("GatherND",o,{batch_dims:Number(l)})},1330484:(o,l,p,h,y,k,C,z,R,V,Z)=>{a.hc("Resize",o,{antialias:l,axes:p?Array.from(N().subarray(Number(p)>>>0,Number(h)>>>0)):[],coordinateTransformMode:Re(y),cubicCoeffA:k,excludeOutside:C,extrapolationValue:z,keepAspectRatioPolicy:Re(R),mode:Re(V),nearestMode:Re(Z)})},1330846:(o,l,p,h,y,k,C)=>{a.hc("Slice",o,{starts:l?Array.from(N().subarray(Number(l)>>>0,Number(p)>>>0)):[],ends:h?Array.from(N().subarray(Number(h)>>>0,Number(y)>>>0)):[],axes:k?Array.from(N().subarray(Number(k)>>>0,Number(C)>>>0)):[]})},1331110:o=>{a.hc("Tile",o,void 0)},1331162:(o,l,p)=>{a.hc("InstanceNormalization",o,{epsilon:l,format:p?"NHWC":"NCHW"})},1331276:(o,l,p)=>{a.hc("InstanceNormalization",o,{epsilon:l,format:p?"NHWC":"NCHW"})},1331390:o=>{a.hc("Range",o,void 0)},1331443:(o,l)=>{a.hc("Einsum",o,{equation:Re(l)})},1331524:(o,l,p,h,y)=>{a.hc("Pad",o,{mode:l,value:p,pads:h?Array.from(N().subarray(Number(h)>>>0,Number(y)>>>0)):[]})},1331667:(o,l,p,h,y,k)=>{a.hc("BatchNormalization",o,{epsilon:l,momentum:p,spatial:!!y,trainingMode:!!h,format:k?"NHWC":"NCHW"})},1331836:(o,l,p,h,y,k)=>{a.hc("BatchNormalization",o,{epsilon:l,momentum:p,spatial:!!y,trainingMode:!!h,format:k?"NHWC":"NCHW"})},1332005:(o,l,p)=>{a.hc("CumSum",o,{exclusive:Number(l),reverse:Number(p)})},1332102:(o,l,p)=>{a.hc("DequantizeLinear",o,{axis:l,blockSize:p})},1332192:(o,l,p,h,y)=>{a.hc("GridSample",o,{align_corners:l,mode:Re(p),padding_mode:Re(h),format:y?"NHWC":"NCHW"})},1332362:(o,l,p,h,y)=>{a.hc("GridSample",o,{align_corners:l,mode:Re(p),padding_mode:Re(h),format:y?"NHWC":"NCHW"})},1332532:(o,l)=>{a.hc("ScatterND",o,{reduction:Re(l)})},1332617:(o,l,p,h,y,k,C,z,R)=>{a.hc("Attention",o,{numHeads:l,isUnidirectional:p,maskFilterValue:h,scale:y,doRotary:k,qkvHiddenSizes:C?Array.from(N().subarray(Number(z)>>>0,Number(z)+C>>>0)):[],pastPresentShareBuffer:!!R})},1332889:o=>{a.hc("BiasAdd",o,void 0)},1332944:o=>{a.hc("BiasSplitGelu",o,void 0)},1333005:o=>{a.hc("FastGelu",o,void 0)},1333061:(o,l,p,h,y,k,C,z,R,V,Z,ae,pe,Se,Xe,Cr)=>{a.hc("Conv",o,{format:ae?"NHWC":"NCHW",auto_pad:l,dilations:p?Array.from(N().subarray(Number(p)>>>0,Number(h)>>>0)):[],group:y,kernel_shape:k?Array.from(N().subarray(Number(k)>>>0,Number(C)>>>0)):[],pads:z?Array.from(N().subarray(Number(z)>>>0,Number(R)>>>0)):[],strides:V?Array.from(N().subarray(Number(V)>>>0,Number(Z)>>>0)):[],w_is_const:()=>!!X()[Number(pe)>>>0],activation:Re(Se),activation_params:Xe?Array.from(Ae().subarray(Number(Xe)>>>0,Number(Cr)>>>0)):[]})},1333645:o=>{a.hc("Gelu",o,void 0)},1333697:(o,l,p,h,y,k,C,z,R)=>{a.hc("GroupQueryAttention",o,{numHeads:l,kvNumHeads:p,scale:h,softcap:y,doRotary:k,rotaryInterleaved:C,smoothSoftmax:z,localWindowSize:R})},1333914:(o,l,p,h)=>{a.hc("LayerNormalization",o,{axis:l,epsilon:p,simplified:!!h})},1334025:(o,l,p,h)=>{a.hc("LayerNormalization",o,{axis:l,epsilon:p,simplified:!!h})},1334136:(o,l,p,h,y,k)=>{a.hc("MatMulNBits",o,{k:l,n:p,accuracyLevel:h,bits:y,blockSize:k})},1334263:(o,l,p,h,y,k)=>{a.hc("MultiHeadAttention",o,{numHeads:l,isUnidirectional:p,maskFilterValue:h,scale:y,doRotary:k})},1334422:(o,l)=>{a.hc("QuickGelu",o,{alpha:l})},1334486:(o,l,p,h,y)=>{a.hc("RotaryEmbedding",o,{interleaved:!!l,numHeads:p,rotaryEmbeddingDim:h,scale:y})},1334625:(o,l,p)=>{a.hc("SkipLayerNormalization",o,{epsilon:l,simplified:!!p})},1334727:(o,l,p)=>{a.hc("SkipLayerNormalization",o,{epsilon:l,simplified:!!p})},1334829:(o,l,p,h)=>{a.hc("GatherBlockQuantized",o,{gatherAxis:l,quantizeAxis:p,blockSize:h})},1334950:o=>{a.Wd(o)},1334984:(o,l)=>a.Zd(Number(o),Number(l),a.Cd.be,a.Cd.errors)};function qg(o,l,p){return vo(async()=>{await a.Ud(Number(o),Number(l),Number(p))})}function Gg(){return typeof wasmOffsetConverter<"u"}class di{name="ExitStatus";constructor(l){this.message=`Program terminated with exit(${l})`,this.status=l}}var Us=o=>{o.terminate(),o.onmessage=()=>{}},ci=[],js=o=>{zt.length==0&&(Fs(),Gs(zt[0]));var l=zt.pop();if(!l)return 6;xr.push(l),Wt[o.xd]=l,l.xd=o.xd;var p={yd:"run",de:o.ce,Fd:o.Fd,xd:o.xd};return l.postMessage(p,o.Ld),0},Et=0,Ie=(o,l,...p)=>{for(var h=2*p.length,y=le(),k=zi(8*h),C=k>>>3,z=0;z<p.length;z++){var R=p[z];typeof R=="bigint"?(U[C+2*z]=1n,U[C+2*z+1]=R):(U[C+2*z]=0n,Fe()[C+2*z+1>>>0]=R)}return o=Wo(o,0,h,k,l),oe(y),o};function pi(o){if(u)return Ie(0,1,o);if(I=o,!(0<Et)){for(var l of xr)Us(l);for(l of zt)Us(l);zt=[],xr=[],Wt={},me=!0}_(0,new di(o))}function Ws(o){if(u)return Ie(1,0,o);hi(o)}var hi=o=>{if(I=o,u)throw Ws(o),"unwind";pi(o)},zt=[],xr=[],Vs=[],Wt={},Ls=o=>{var l=o.xd;delete Wt[l],zt.push(o),xr.splice(xr.indexOf(o),1),o.xd=0,Vo(l)};function qs(){Vs.forEach(o=>o())}var Gs=o=>new Promise(l=>{o.onmessage=y=>{var k=(y=y.data).yd;if(y.Ed&&y.Ed!=xa()){var C=Wt[y.Ed];C?C.postMessage(y,y.Ld):w(`Internal error! Worker sent a message "${k}" to target pthread ${y.Ed}, but that thread no longer exists!`)}else k==="checkMailbox"?ma():k==="spawnThread"?js(y):k==="cleanupThread"?Ls(Wt[y.ee]):k==="loaded"?(o.loaded=!0,l(o)):k==="alert"?alert(`Thread ${y.fe}: ${y.text}`):y.target==="setimmediate"?o.postMessage(y):k==="callHandler"?a[y.Nd](...y.args):k&&w(`worker sent an unknown command ${k}`)},o.onerror=y=>{throw w(`worker sent an error! ${y.filename}:${y.lineno}: ${y.message}`),y};var p,h=[];for(p of[])a.propertyIsEnumerable(p)&&h.push(p);o.postMessage({yd:"load",Od:h,he:T,ie:S})});function Fs(){var o=new Worker(import.meta.url.startsWith("file:")?new URL("/webutilio/_astro/ort.bundle.min.OfoG_cy9.mjs",import.meta.url):new URL(import.meta.url),{type:"module",workerData:"em-pthread",name:"em-pthread"});zt.push(o)}var Fg=o=>{Pe();var l=ie()[o+52>>>2>>>0];o=ie()[o+56>>>2>>>0],Go(l,l-o),oe(l)},Hg=(o,l)=>{Et=0,o=Ai(o,l),0<Et?I=o:Ei(o)},fa=[];function Zg(o){var l=new fi(o>>>=0);if(X()[l.wd+12>>>0]==0){var p=1;X()[l.wd+12>>>0]=p}return p=0,X()[l.wd+13>>>0]=p,fa.push(l),Ho(o),Ko(o)}var ir=0,Kg=()=>{ce(0,0);var o=fa.pop();Fo(o.Gd),ir=0};class fi{constructor(l){this.Gd=l,this.wd=l-24}}function Qg(o){throw ir||=o>>>0,ir}var mi=o=>{var l=ir;if(!l)return Sr(0),0;var p=new fi(l);ie()[p.wd+16>>>2>>>0]=l;var h=ie()[p.wd+4>>>2>>>0];if(!h)return Sr(0),l;for(var y of o){if(y===0||y===h)break;if(Zo(y,h,p.wd+16))return Sr(y),l}return Sr(h),l};function Jg(){return mi([])}function Xg(o){return mi([o>>>0])}function Yg(o,l){return mi([o>>>0,l>>>0])}var ey=()=>{var o=fa.pop();o||wt("no exception to throw");var l=o.Gd;if(X()[o.wd+13>>>0]==0){fa.push(o);var p=1;X()[o.wd+13>>>0]=p,p=0,X()[o.wd+12>>>0]=p}throw ir=l};function ty(o,l,p){var h=new fi(o>>>=0);throw l>>>=0,p>>>=0,ie()[h.wd+16>>>2>>>0]=0,ie()[h.wd+4>>>2>>>0]=l,ie()[h.wd+8>>>2>>>0]=p,ir=o}function Hs(o,l,p,h){return u?Ie(2,1,o,l,p,h):Zs(o,l,p,h)}function Zs(o,l,p,h){if(o>>>=0,p>>>=0,h>>>=0,d===void 0)return 6;var y=[];return u&&y.length===0?Hs(o,l>>>=0,p,h):(o={ce:p,xd:o,Fd:h,Ld:y},u?(o.yd="spawnThread",postMessage(o,y),0):js(o))}var Ks=typeof TextDecoder<"u"?new TextDecoder:void 0,Qs=(o,l=0,p=NaN)=>{var h=(l>>>=0)+p;for(p=l;o[p]&&!(p>=h);)++p;if(16<p-l&&o.buffer&&Ks)return Ks.decode(o.buffer instanceof ArrayBuffer?o.subarray(l,p):o.slice(l,p));for(h="";l<p;){var y=o[l++];if(128&y){var k=63&o[l++];if((224&y)==192)h+=String.fromCharCode((31&y)<<6|k);else{var C=63&o[l++];65536>(y=(240&y)==224?(15&y)<<12|k<<6|C:(7&y)<<18|k<<12|C<<6|63&o[l++])?h+=String.fromCharCode(y):(y-=65536,h+=String.fromCharCode(55296|y>>10,56320|1023&y))}}else h+=String.fromCharCode(y)}return h},Re=(o,l)=>(o>>>=0)?Qs(be(),o,l):"";function Js(o,l,p){return u?Ie(3,1,o,l,p):0}function Xs(o,l){if(u)return Ie(4,1,o,l)}var Ys=o=>{for(var l=0,p=0;p<o.length;++p){var h=o.charCodeAt(p);127>=h?l++:2047>=h?l+=2:55296<=h&&57343>=h?(l+=4,++p):l+=3}return l},nr=(o,l,p)=>{var h=be();if(l>>>=0,0<p){var y=l;p=l+p-1;for(var k=0;k<o.length;++k){var C=o.charCodeAt(k);if(55296<=C&&57343>=C&&(C=65536+((1023&C)<<10)|1023&o.charCodeAt(++k)),127>=C){if(l>=p)break;h[l++>>>0]=C}else{if(2047>=C){if(l+1>=p)break;h[l++>>>0]=192|C>>6}else{if(65535>=C){if(l+2>=p)break;h[l++>>>0]=224|C>>12}else{if(l+3>=p)break;h[l++>>>0]=240|C>>18,h[l++>>>0]=128|C>>12&63}h[l++>>>0]=128|C>>6&63}h[l++>>>0]=128|63&C}}h[l>>>0]=0,o=l-y}else o=0;return o};function eo(o,l){if(u)return Ie(5,1,o,l)}function to(o,l,p){if(u)return Ie(6,1,o,l,p)}function ro(o,l,p){return u?Ie(7,1,o,l,p):0}function ao(o,l){if(u)return Ie(8,1,o,l)}function io(o,l,p){if(u)return Ie(9,1,o,l,p)}function no(o,l,p,h){if(u)return Ie(10,1,o,l,p,h)}function so(o,l,p,h){if(u)return Ie(11,1,o,l,p,h)}function oo(o,l,p,h){if(u)return Ie(12,1,o,l,p,h)}function uo(o){if(u)return Ie(13,1,o)}function lo(o,l){if(u)return Ie(14,1,o,l)}function co(o,l,p){if(u)return Ie(15,1,o,l,p)}var po,At,ry=()=>wt(""),mt=o=>{for(var l="";be()[o>>>0];)l+=po[be()[o++>>>0]];return l},gi={},yi={};function $t(o,l,p={}){return(function(h,y,k={}){var C=y.name;if(!h)throw new At(`type "${C}" must have a positive integer typeid pointer`);if(yi.hasOwnProperty(h)){if(k.Pd)return;throw new At(`Cannot register type '${C}' twice`)}yi[h]=y,gi.hasOwnProperty(h)&&(y=gi[h],delete gi[h],y.forEach(z=>z()))})(o,l,p)}var ho=(o,l,p)=>{switch(l){case 1:return p?h=>X()[h>>>0]:h=>be()[h>>>0];case 2:return p?h=>j()[h>>>1>>>0]:h=>H()[h>>>1>>>0];case 4:return p?h=>N()[h>>>2>>>0]:h=>ie()[h>>>2>>>0];case 8:return p?h=>U[h>>>3]:h=>ne[h>>>3];default:throw new TypeError(`invalid integer width (${l}): ${o}`)}};function ay(o,l,p){p>>>=0,$t(o>>>=0,{name:l=mt(l>>>0),fromWireType:h=>h,toWireType:function(h,y){if(typeof y!="bigint"&&typeof y!="number")throw y=y===null?"null":(h=typeof y)=="object"||h==="array"||h==="function"?y.toString():""+y,new TypeError(`Cannot convert "${y}" to ${this.name}`);return typeof y=="number"&&(y=BigInt(y)),y},zd:Ot,readValueFromPointer:ho(l,p,l.indexOf("u")==-1),Ad:null})}var Ot=8;function iy(o,l,p,h){$t(o>>>=0,{name:l=mt(l>>>0),fromWireType:function(y){return!!y},toWireType:function(y,k){return k?p:h},zd:Ot,readValueFromPointer:function(y){return this.fromWireType(be()[y>>>0])},Ad:null})}var _i=[],xt=[];function vi(o){9<(o>>>=0)&&--xt[o+1]==0&&(xt[o]=void 0,_i.push(o))}var He=o=>{if(!o)throw new At("Cannot use deleted val. handle = "+o);return xt[o]},Je=o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let l=_i.pop()||xt.length;return xt[l]=o,xt[l+1]=1,l}};function bi(o){return this.fromWireType(ie()[o>>>2>>>0])}var ny={name:"emscripten::val",fromWireType:o=>{var l=He(o);return vi(o),l},toWireType:(o,l)=>Je(l),zd:Ot,readValueFromPointer:bi,Ad:null};function sy(o){return $t(o>>>0,ny)}var oy=(o,l)=>{switch(l){case 4:return function(p){return this.fromWireType(Ae()[p>>>2>>>0])};case 8:return function(p){return this.fromWireType(Fe()[p>>>3>>>0])};default:throw new TypeError(`invalid float width (${l}): ${o}`)}};function uy(o,l,p){p>>>=0,$t(o>>>=0,{name:l=mt(l>>>0),fromWireType:h=>h,toWireType:(h,y)=>y,zd:Ot,readValueFromPointer:oy(l,p),Ad:null})}function ly(o,l,p,h,y){if(o>>>=0,p>>>=0,l=mt(l>>>0),y===-1&&(y=4294967295),y=z=>z,h===0){var k=32-8*p;y=z=>z<<k>>>k}var C=l.includes("unsigned")?function(z,R){return R>>>0}:function(z,R){return R};$t(o,{name:l,fromWireType:y,toWireType:C,zd:Ot,readValueFromPointer:ho(l,p,h!==0),Ad:null})}function dy(o,l,p){function h(k){var C=ie()[k>>>2>>>0];return k=ie()[k+4>>>2>>>0],new y(X().buffer,k,C)}var y=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][l];$t(o>>>=0,{name:p=mt(p>>>0),fromWireType:h,zd:Ot,readValueFromPointer:h},{Pd:!0})}function cy(o,l){$t(o>>>=0,{name:l=mt(l>>>0),fromWireType:function(p){for(var h,y=ie()[p>>>2>>>0],k=p+4,C=k,z=0;z<=y;++z){var R=k+z;z!=y&&be()[R>>>0]!=0||(C=Re(C,R-C),h===void 0?h=C:(h+="\0",h+=C),C=R+1)}return yt(p),h},toWireType:function(p,h){h instanceof ArrayBuffer&&(h=new Uint8Array(h));var y=typeof h=="string";if(!(y||h instanceof Uint8Array||h instanceof Uint8ClampedArray||h instanceof Int8Array))throw new At("Cannot pass non-string to std::string");var k=y?Ys(h):h.length,C=ka(4+k+1),z=C+4;if(ie()[C>>>2>>>0]=k,y)nr(h,z,k+1);else if(y)for(y=0;y<k;++y){var R=h.charCodeAt(y);if(255<R)throw yt(C),new At("String has UTF-16 code units that do not fit in 8 bits");be()[z+y>>>0]=R}else for(y=0;y<k;++y)be()[z+y>>>0]=h[y];return p!==null&&p.push(yt,C),C},zd:Ot,readValueFromPointer:bi,Ad(p){yt(p)}})}var fo=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,py=(o,l)=>{for(var p=o>>1,h=p+l/2;!(p>=h)&&H()[p>>>0];)++p;if(32<(p<<=1)-o&&fo)return fo.decode(be().slice(o,p));for(p="",h=0;!(h>=l/2);++h){var y=j()[o+2*h>>>1>>>0];if(y==0)break;p+=String.fromCharCode(y)}return p},hy=(o,l,p)=>{if(p??=2147483647,2>p)return 0;var h=l;p=(p-=2)<2*o.length?p/2:o.length;for(var y=0;y<p;++y){var k=o.charCodeAt(y);j()[l>>>1>>>0]=k,l+=2}return j()[l>>>1>>>0]=0,l-h},fy=o=>2*o.length,my=(o,l)=>{for(var p=0,h="";!(p>=l/4);){var y=N()[o+4*p>>>2>>>0];if(y==0)break;++p,65536<=y?(y-=65536,h+=String.fromCharCode(55296|y>>10,56320|1023&y)):h+=String.fromCharCode(y)}return h},gy=(o,l,p)=>{if(l>>>=0,p??=2147483647,4>p)return 0;var h=l;p=h+p-4;for(var y=0;y<o.length;++y){var k=o.charCodeAt(y);if(55296<=k&&57343>=k&&(k=65536+((1023&k)<<10)|1023&o.charCodeAt(++y)),N()[l>>>2>>>0]=k,(l+=4)+4>p)break}return N()[l>>>2>>>0]=0,l-h},yy=o=>{for(var l=0,p=0;p<o.length;++p){var h=o.charCodeAt(p);55296<=h&&57343>=h&&++p,l+=4}return l};function _y(o,l,p){if(o>>>=0,l>>>=0,p=mt(p>>>=0),l===2)var h=py,y=hy,k=fy,C=z=>H()[z>>>1>>>0];else l===4&&(h=my,y=gy,k=yy,C=z=>ie()[z>>>2>>>0]);$t(o,{name:p,fromWireType:z=>{for(var R,V=ie()[z>>>2>>>0],Z=z+4,ae=0;ae<=V;++ae){var pe=z+4+ae*l;ae!=V&&C(pe)!=0||(Z=h(Z,pe-Z),R===void 0?R=Z:(R+="\0",R+=Z),Z=pe+l)}return yt(z),R},toWireType:(z,R)=>{if(typeof R!="string")throw new At(`Cannot pass non-string to C++ string type ${p}`);var V=k(R),Z=ka(4+V+l);return ie()[Z>>>2>>>0]=V/l,y(R,Z+4,V+l),z!==null&&z.push(yt,Z),Z},zd:Ot,readValueFromPointer:bi,Ad(z){yt(z)}})}function vy(o,l){$t(o>>>=0,{Qd:!0,name:l=mt(l>>>0),zd:0,fromWireType:()=>{},toWireType:()=>{}})}function by(o){Ii(o>>>0,!s,1,!n,131072,!1),qs()}var wi=o=>{if(!me)try{if(o(),!(0<Et))try{u?Ei(I):hi(I)}catch(l){l instanceof di||l=="unwind"||_(0,l)}}catch(l){l instanceof di||l=="unwind"||_(0,l)}};function $i(o){o>>>=0,typeof Atomics.ge=="function"&&(Atomics.ge(N(),o>>>2,o).value.then(ma),o+=128,Atomics.store(N(),o>>>2,1))}var ma=()=>{var o=xa();o&&($i(o),wi(qo))};function wy(o,l){(o>>>=0)==l>>>0?setTimeout(ma):u?postMessage({Ed:o,yd:"checkMailbox"}):(o=Wt[o])&&o.postMessage({yd:"checkMailbox"})}var xi=[];function $y(o,l,p,h,y){for(l>>>=0,h/=2,xi.length=h,p=y>>>0>>>3,y=0;y<h;y++)xi[y]=U[p+2*y]?U[p+2*y+1]:Fe()[p+2*y+1>>>0];return(l?li[l]:f_[o])(...xi)}var xy=()=>{Et=0};function ky(o){o>>>=0,u?postMessage({yd:"cleanupThread",ee:o}):Ls(Wt[o])}function Ty(o){}var ga=(o,l)=>{var p=yi[o];if(p===void 0)throw o=Po(o),p=mt(o),yt(o),new At(`${l} has unknown type ${p}`);return p},mo=(o,l,p)=>{var h=[];return o=o.toWireType(h,p),h.length&&(ie()[l>>>2>>>0]=Je(h)),o};function Sy(o,l,p){return l>>>=0,p>>>=0,o=He(o>>>0),l=ga(l,"emval::as"),mo(l,p,o)}function Cy(o,l){return l>>>=0,o=He(o>>>0),(l=ga(l,"emval::as")).toWireType(null,o)}var ya=o=>{try{o()}catch(l){wt(l)}},Rt=0,gt=null,go=0,_a=[],yo={},_o={},Iy=0,ki=null,Ey=[];function vo(o){return(function(l){if(!me){if(Rt===0){var p=!1,h=!1;l((y=0)=>{if(!me&&(go=y,p=!0,h)){Rt=2,ya(()=>Vu(gt)),typeof MainLoop<"u"&&MainLoop.Md&&MainLoop.resume(),y=!1;try{var k=(function(){var R=N()[gt+8>>>2>>>0];return R=M[_o[R]],--Et,R()})()}catch(R){k=R,y=!0}var C=!1;if(!gt){var z=ki;z&&(ki=null,(y?z.reject:z.resolve)(k),C=!0)}if(y&&!C)throw k}}),h=!0,p||(Rt=1,gt=(function(){var y=ka(65548),k=y+12;ie()[y>>>2>>>0]=k,ie()[y+4>>>2>>>0]=k+65536,k=_a[0];var C=yo[k];return C===void 0&&(C=Iy++,yo[k]=C,_o[C]=k),k=C,N()[y+8>>>2>>>0]=k,y})(),typeof MainLoop<"u"&&MainLoop.Md&&MainLoop.pause(),ya(()=>ju(gt)))}else Rt===2?(Rt=0,ya(Lu),yt(gt),gt=null,Ey.forEach(wi)):wt(`invalid state: ${Rt}`);return go}})(l=>{o().then(l)})}function zy(o){return o>>>=0,vo(async()=>{var l=await He(o);return Je(l)})}var va=[];function Ay(o,l,p,h){return p>>>=0,h>>>=0,(o=va[o>>>0])(null,l=He(l>>>0),p,h)}var Oy={},ba=o=>{var l=Oy[o];return l===void 0?mt(o):l};function Ry(o,l,p,h,y){return p>>>=0,h>>>=0,y>>>=0,(o=va[o>>>0])(l=He(l>>>0),l[p=ba(p)],h,y)}var bo=()=>typeof globalThis=="object"?globalThis:Function("return this")();function Ny(o){return(o>>>=0)==0?Je(bo()):(o=ba(o),Je(bo()[o]))}var By=o=>{var l=va.length;return va.push(o),l},Dy=(o,l)=>{for(var p=Array(o),h=0;h<o;++h)p[h]=ga(ie()[l+4*h>>>2>>>0],"parameter "+h);return p},wo=(o,l)=>Object.defineProperty(l,"name",{value:o});function My(o,l,p){var h=(l=Dy(o,l>>>0)).shift();o--;var y=`return function (obj, func, destructorsRef, args) {
`,k=0,C=[];p===0&&C.push("obj");for(var z=["retType"],R=[h],V=0;V<o;++V)C.push("arg"+V),z.push("argType"+V),R.push(l[V]),y+=`  var arg${V} = argType${V}.readValueFromPointer(args${k?"+"+k:""});
`,k+=l[V].zd;return y+=`  var rv = ${p===1?"new func":"func.call"}(${C.join(", ")});
`,h.Qd||(z.push("emval_returnValue"),R.push(mo),y+=`  return emval_returnValue(retType, destructorsRef, rv);
`),z.push(y+`};
`),o=(function(Z){var ae=Function;if(!(ae instanceof Function))throw new TypeError(`new_ called with constructor type ${typeof ae} which is not a function`);var pe=wo(ae.name||"unknownFunctionName",function(){});return pe.prototype=ae.prototype,pe=new pe,(Z=ae.apply(pe,Z))instanceof Object?Z:pe})(z)(...R),p=`methodCaller<(${l.map(Z=>Z.name).join(", ")}) => ${h.name}>`,By(wo(p,o))}function Py(o){return o=ba(o>>>0),Je(a[o])}function Uy(o,l){return l>>>=0,o=He(o>>>0),l=He(l),Je(o[l])}function jy(o){9<(o>>>=0)&&(xt[o+1]+=1)}function Wy(){return Je([])}function Vy(o){o=He(o>>>0);for(var l=Array(o.length),p=0;p<o.length;p++)l[p]=o[p];return Je(l)}function Ly(o){return Je(ba(o>>>0))}function qy(){return Je({})}function Gy(o){for(var l=He(o>>>=0);l.length;){var p=l.pop();l.pop()(p)}vi(o)}function Fy(o,l,p){l>>>=0,p>>>=0,o=He(o>>>0),l=He(l),p=He(p),o[l]=p}function Hy(o,l){return l>>>=0,o=(o=ga(o>>>0,"_emval_take_value")).readValueFromPointer(l),Je(o)}function Zy(o,l){o=-9007199254740992>o||9007199254740992<o?NaN:Number(o),l>>>=0,o=new Date(1e3*o),N()[l>>>2>>>0]=o.getUTCSeconds(),N()[l+4>>>2>>>0]=o.getUTCMinutes(),N()[l+8>>>2>>>0]=o.getUTCHours(),N()[l+12>>>2>>>0]=o.getUTCDate(),N()[l+16>>>2>>>0]=o.getUTCMonth(),N()[l+20>>>2>>>0]=o.getUTCFullYear()-1900,N()[l+24>>>2>>>0]=o.getUTCDay(),o=(o.getTime()-Date.UTC(o.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,N()[l+28>>>2>>>0]=o}var $o=o=>o%4==0&&(o%100!=0||o%400==0),xo=[0,31,60,91,121,152,182,213,244,274,305,335],ko=[0,31,59,90,120,151,181,212,243,273,304,334];function Ky(o,l){o=-9007199254740992>o||9007199254740992<o?NaN:Number(o),l>>>=0,o=new Date(1e3*o),N()[l>>>2>>>0]=o.getSeconds(),N()[l+4>>>2>>>0]=o.getMinutes(),N()[l+8>>>2>>>0]=o.getHours(),N()[l+12>>>2>>>0]=o.getDate(),N()[l+16>>>2>>>0]=o.getMonth(),N()[l+20>>>2>>>0]=o.getFullYear()-1900,N()[l+24>>>2>>>0]=o.getDay();var p=($o(o.getFullYear())?xo:ko)[o.getMonth()]+o.getDate()-1|0;N()[l+28>>>2>>>0]=p,N()[l+36>>>2>>>0]=-60*o.getTimezoneOffset(),p=new Date(o.getFullYear(),6,1).getTimezoneOffset();var h=new Date(o.getFullYear(),0,1).getTimezoneOffset();o=0|(p!=h&&o.getTimezoneOffset()==Math.min(h,p)),N()[l+32>>>2>>>0]=o}function Qy(o){o>>>=0;var l=new Date(N()[o+20>>>2>>>0]+1900,N()[o+16>>>2>>>0],N()[o+12>>>2>>>0],N()[o+8>>>2>>>0],N()[o+4>>>2>>>0],N()[o>>>2>>>0],0),p=N()[o+32>>>2>>>0],h=l.getTimezoneOffset(),y=new Date(l.getFullYear(),6,1).getTimezoneOffset(),k=new Date(l.getFullYear(),0,1).getTimezoneOffset(),C=Math.min(k,y);return 0>p?N()[o+32>>>2>>>0]=+(y!=k&&C==h):0<p!=(C==h)&&(y=Math.max(k,y),l.setTime(l.getTime()+6e4*((0<p?C:y)-h))),N()[o+24>>>2>>>0]=l.getDay(),p=($o(l.getFullYear())?xo:ko)[l.getMonth()]+l.getDate()-1|0,N()[o+28>>>2>>>0]=p,N()[o>>>2>>>0]=l.getSeconds(),N()[o+4>>>2>>>0]=l.getMinutes(),N()[o+8>>>2>>>0]=l.getHours(),N()[o+12>>>2>>>0]=l.getDate(),N()[o+16>>>2>>>0]=l.getMonth(),N()[o+20>>>2>>>0]=l.getYear(),o=l.getTime(),BigInt(isNaN(o)?-1:o/1e3)}function To(o,l,p,h,y,k,C){return u?Ie(16,1,o,l,p,h,y,k,C):-52}function So(o,l,p,h,y,k){if(u)return Ie(17,1,o,l,p,h,y,k)}var kr={},Jy=()=>performance.timeOrigin+performance.now();function Co(o,l){if(u)return Ie(18,1,o,l);if(kr[o]&&(clearTimeout(kr[o].id),delete kr[o]),!l)return 0;var p=setTimeout(()=>{delete kr[o],wi(()=>Lo(o,performance.timeOrigin+performance.now()))},l);return kr[o]={id:p,ke:l},0}function Xy(o,l,p,h){o>>>=0,l>>>=0,p>>>=0,h>>>=0;var y=new Date().getFullYear(),k=new Date(y,0,1).getTimezoneOffset();y=new Date(y,6,1).getTimezoneOffset();var C=Math.max(k,y);ie()[o>>>2>>>0]=60*C,N()[l>>>2>>>0]=+(k!=y),o=(l=z=>{var R=Math.abs(z);return`UTC${0<=z?"-":"+"}${String(Math.floor(R/60)).padStart(2,"0")}${String(R%60).padStart(2,"0")}`})(k),l=l(y),y<k?(nr(o,p,17),nr(l,h,17)):(nr(o,h,17),nr(l,p,17))}var Yy=()=>Date.now();function e_(o,l,p){return 0<=o&&3>=o?(o===0?o=Date.now():o=performance.timeOrigin+performance.now(),U[p>>>0>>>3]=BigInt(Math.round(1e6*o)),0):28}var Ti=[],Io=(o,l)=>{Ti.length=0;for(var p;p=be()[o++>>>0];){var h=p!=105;l+=(h&=p!=112)&&l%8?4:0,Ti.push(p==112?ie()[l>>>2>>>0]:p==106?U[l>>>3]:p==105?N()[l>>>2>>>0]:Fe()[l>>>3>>>0]),l+=h?8:4}return Ti};function t_(o,l,p){return o>>>=0,l=Io(l>>>0,p>>>0),li[o](...l)}function r_(o,l,p){return o>>>=0,l=Io(l>>>0,p>>>0),li[o](...l)}var a_=()=>{};function i_(o,l){return w(Re(o>>>0,l>>>0))}var n_=()=>{throw Et+=1,"unwind"};function s_(){return 4294901760}var o_=()=>navigator.hardwareConcurrency;function u_(){return wt("Cannot use emscripten_pc_get_function without -sUSE_OFFSET_CONVERTER"),0}function l_(o){o>>>=0;var l=be().length;if(o<=l||4294901760<o)return!1;for(var p=1;4>=p;p*=2){var h=l*(1+.2/p);h=Math.min(h,o+100663296);e:{h=(Math.min(4294901760,65536*Math.ceil(Math.max(o,h)/65536))-T.buffer.byteLength+65535)/65536|0;try{T.grow(h),Pe();var y=1;break e}catch{}y=void 0}if(y)return!0}return!1}var wa=()=>(wt("Cannot use convertFrameToPC (needed by __builtin_return_address) without -sUSE_OFFSET_CONVERTER"),0),Tr={},Eo=o=>{o.forEach(l=>{wa()})};function d_(){var o=Error().stack.toString().split(`
`);return o[0]=="Error"&&o.shift(),Eo(o),Tr.Kd=wa(),Tr.ae=o,Tr.Kd}function c_(o,l,p){if(o>>>=0,l>>>=0,Tr.Kd==o)var h=Tr.ae;else(h=Error().stack.toString().split(`
`))[0]=="Error"&&h.shift(),Eo(h);for(var y=3;h[y]&&wa()!=o;)++y;for(o=0;o<p&&h[o+y];++o)N()[l+4*o>>>2>>>0]=wa();return o}var Si,Ci={},zo=()=>{if(!Si){var o,l={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:"./this.program"};for(o in Ci)Ci[o]===void 0?delete l[o]:l[o]=Ci[o];var p=[];for(o in l)p.push(`${o}=${l[o]}`);Si=p}return Si};function Ao(o,l){if(u)return Ie(19,1,o,l);o>>>=0,l>>>=0;var p=0;return zo().forEach((h,y)=>{var k=l+p;for(y=ie()[o+4*y>>>2>>>0]=k,k=0;k<h.length;++k)X()[y++>>>0]=h.charCodeAt(k);X()[y>>>0]=0,p+=h.length+1}),0}function Oo(o,l){if(u)return Ie(20,1,o,l);o>>>=0,l>>>=0;var p=zo();ie()[o>>>2>>>0]=p.length;var h=0;return p.forEach(y=>h+=y.length+1),ie()[l>>>2>>>0]=h,0}function Ro(o){return u?Ie(21,1,o):52}function No(o,l,p,h){return u?Ie(22,1,o,l,p,h):52}function Bo(o,l,p,h){return u?Ie(23,1,o,l,p,h):70}var p_=[null,[],[]];function Do(o,l,p,h){if(u)return Ie(24,1,o,l,p,h);l>>>=0,p>>>=0,h>>>=0;for(var y=0,k=0;k<p;k++){var C=ie()[l>>>2>>>0],z=ie()[l+4>>>2>>>0];l+=8;for(var R=0;R<z;R++){var V=be()[C+R>>>0],Z=p_[o];V===0||V===10?((o===1?$:w)(Qs(Z)),Z.length=0):Z.push(V)}y+=z}return ie()[h>>>2>>>0]=y,0}function h_(o){return o>>>0}u||(function(){for(var o=a.numThreads-1;o--;)Fs();ci.unshift(()=>{wr++,(function(l){u?l():Promise.all(zt.map(Gs)).then(l)})(()=>Ms())})})();for(var Mo=Array(256),$a=0;256>$a;++$a)Mo[$a]=String.fromCharCode($a);po=Mo,At=a.BindingError=class extends Error{constructor(o){super(o),this.name="BindingError"}},a.InternalError=class extends Error{constructor(o){super(o),this.name="InternalError"}},xt.push(0,1,void 0,1,null,1,!0,1,!1,1),a.count_emval_handles=()=>xt.length/2-5-_i.length;var M,f_=[pi,Ws,Hs,Js,Xs,eo,to,ro,ao,io,no,so,oo,uo,lo,co,To,So,Co,Ao,Oo,Ro,No,Bo,Do];(async function(){function o(h,y){return M=h.exports,M=(function(){var k=M,C={};for(let[z,R]of Object.entries(k))C[z]=typeof R=="function"?(...V)=>{_a.push(z);try{return R(...V)}finally{me||(_a.pop(),gt&&Rt===1&&_a.length===0&&(Rt=0,Et+=1,ya(Wu),typeof Fibers<"u"&&Fibers.le()))}}:R;return C})(),M=(function(){var k=M,C=R=>V=>R(V)>>>0,z=R=>()=>R()>>>0;return(k=Object.assign({},k)).Cb=C(k.Cb),k.fc=z(k.fc),k.ic=C(k.ic),k.vc=C(k.vc),k.wc=z(k.wc),k.Ac=C(k.Ac),k})(),Vs.push(M.jc),S=y,Ms(),M}wr++;var l=Ps();if(a.instantiateWasm)return new Promise(h=>{a.instantiateWasm(l,(y,k)=>{o(y,k),h(y.exports)})});if(u)return new Promise(h=>{Be=y=>{var k=new WebAssembly.Instance(y,Ps());h(o(k,y))}});br??=a.locateFile?a.locateFile?a.locateFile("ort-wasm-simd-threaded.jsep.wasm",v):v+"ort-wasm-simd-threaded.jsep.wasm":new URL("/webutilio/_astro/ort-wasm-simd-threaded.jsep.D5Jk56-t.wasm",import.meta.url).href;try{var p=await(async function(h){var y=br;if(!Q&&typeof WebAssembly.instantiateStreaming=="function"&&!_e(y))try{var k=fetch(y,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(k,h)}catch(C){w(`wasm streaming compile failed: ${C}`),w("falling back to ArrayBuffer instantiation")}return(async function(C,z){try{var R=await(async function(V){if(!Q)try{var Z=await f(V);return new Uint8Array(Z)}catch{}if(V==br&&Q)V=new Uint8Array(Q);else{if(!m)throw"both async and sync fetching of the wasm failed";V=m(V)}return V})(C);return await WebAssembly.instantiate(R,z)}catch(V){w(`failed to asynchronously prepare wasm: ${V}`),wt(V)}})(y,h)})(l);return o(p.instance,p.module)}catch(h){return r(h),Promise.reject(h)}})();var Po=o=>(Po=M.Cb)(o),Uo=()=>(Uo=M.Db)();a._OrtInit=(o,l)=>(a._OrtInit=M.Eb)(o,l),a._OrtGetLastError=(o,l)=>(a._OrtGetLastError=M.Fb)(o,l),a._OrtCreateSessionOptions=(o,l,p,h,y,k,C,z,R,V)=>(a._OrtCreateSessionOptions=M.Gb)(o,l,p,h,y,k,C,z,R,V),a._OrtAppendExecutionProvider=(o,l)=>(a._OrtAppendExecutionProvider=M.Hb)(o,l),a._OrtAddFreeDimensionOverride=(o,l,p)=>(a._OrtAddFreeDimensionOverride=M.Ib)(o,l,p),a._OrtAddSessionConfigEntry=(o,l,p)=>(a._OrtAddSessionConfigEntry=M.Jb)(o,l,p),a._OrtReleaseSessionOptions=o=>(a._OrtReleaseSessionOptions=M.Kb)(o),a._OrtCreateSession=(o,l,p)=>(a._OrtCreateSession=M.Lb)(o,l,p),a._OrtReleaseSession=o=>(a._OrtReleaseSession=M.Mb)(o),a._OrtGetInputOutputCount=(o,l,p)=>(a._OrtGetInputOutputCount=M.Nb)(o,l,p),a._OrtGetInputName=(o,l)=>(a._OrtGetInputName=M.Ob)(o,l),a._OrtGetOutputName=(o,l)=>(a._OrtGetOutputName=M.Pb)(o,l),a._OrtFree=o=>(a._OrtFree=M.Qb)(o),a._OrtCreateTensor=(o,l,p,h,y,k)=>(a._OrtCreateTensor=M.Rb)(o,l,p,h,y,k),a._OrtGetTensorData=(o,l,p,h,y)=>(a._OrtGetTensorData=M.Sb)(o,l,p,h,y),a._OrtReleaseTensor=o=>(a._OrtReleaseTensor=M.Tb)(o),a._OrtCreateRunOptions=(o,l,p,h)=>(a._OrtCreateRunOptions=M.Ub)(o,l,p,h),a._OrtAddRunConfigEntry=(o,l,p)=>(a._OrtAddRunConfigEntry=M.Vb)(o,l,p),a._OrtReleaseRunOptions=o=>(a._OrtReleaseRunOptions=M.Wb)(o),a._OrtCreateBinding=o=>(a._OrtCreateBinding=M.Xb)(o),a._OrtBindInput=(o,l,p)=>(a._OrtBindInput=M.Yb)(o,l,p),a._OrtBindOutput=(o,l,p,h)=>(a._OrtBindOutput=M.Zb)(o,l,p,h),a._OrtClearBoundOutputs=o=>(a._OrtClearBoundOutputs=M._b)(o),a._OrtReleaseBinding=o=>(a._OrtReleaseBinding=M.$b)(o),a._OrtRunWithBinding=(o,l,p,h,y)=>(a._OrtRunWithBinding=M.ac)(o,l,p,h,y),a._OrtRun=(o,l,p,h,y,k,C,z)=>(a._OrtRun=M.bc)(o,l,p,h,y,k,C,z),a._OrtEndProfiling=o=>(a._OrtEndProfiling=M.cc)(o),a._JsepOutput=(o,l,p)=>(a._JsepOutput=M.dc)(o,l,p),a._JsepGetNodeName=o=>(a._JsepGetNodeName=M.ec)(o);var xa=()=>(xa=M.fc)(),yt=a._free=o=>(yt=a._free=M.gc)(o),ka=a._malloc=o=>(ka=a._malloc=M.ic)(o),Ii=(o,l,p,h,y,k)=>(Ii=M.kc)(o,l,p,h,y,k),jo=()=>(jo=M.lc)(),Wo=(o,l,p,h,y)=>(Wo=M.mc)(o,l,p,h,y),Vo=o=>(Vo=M.nc)(o),Ei=o=>(Ei=M.oc)(o),Lo=(o,l)=>(Lo=M.pc)(o,l),qo=()=>(qo=M.qc)(),ce=(o,l)=>(ce=M.rc)(o,l),Sr=o=>(Sr=M.sc)(o),Go=(o,l)=>(Go=M.tc)(o,l),oe=o=>(oe=M.uc)(o),zi=o=>(zi=M.vc)(o),le=()=>(le=M.wc)(),Fo=o=>(Fo=M.xc)(o),Ho=o=>(Ho=M.yc)(o),Zo=(o,l,p)=>(Zo=M.zc)(o,l,p),Ko=o=>(Ko=M.Ac)(o),Qo=a.dynCall_iii=(o,l,p)=>(Qo=a.dynCall_iii=M.Bc)(o,l,p),Jo=a.dynCall_vi=(o,l)=>(Jo=a.dynCall_vi=M.Cc)(o,l),Ai=a.dynCall_ii=(o,l)=>(Ai=a.dynCall_ii=M.Dc)(o,l),Xo=a.dynCall_vii=(o,l,p)=>(Xo=a.dynCall_vii=M.Ec)(o,l,p),Yo=a.dynCall_iiii=(o,l,p,h)=>(Yo=a.dynCall_iiii=M.Fc)(o,l,p,h),eu=a.dynCall_viii=(o,l,p,h)=>(eu=a.dynCall_viii=M.Gc)(o,l,p,h),tu=a.dynCall_iiiii=(o,l,p,h,y)=>(tu=a.dynCall_iiiii=M.Hc)(o,l,p,h,y),ru=a.dynCall_viiii=(o,l,p,h,y)=>(ru=a.dynCall_viiii=M.Ic)(o,l,p,h,y),au=a.dynCall_viiiiii=(o,l,p,h,y,k,C)=>(au=a.dynCall_viiiiii=M.Jc)(o,l,p,h,y,k,C),iu=a.dynCall_viiiiiii=(o,l,p,h,y,k,C,z)=>(iu=a.dynCall_viiiiiii=M.Kc)(o,l,p,h,y,k,C,z),nu=a.dynCall_ji=(o,l)=>(nu=a.dynCall_ji=M.Lc)(o,l),su=a.dynCall_v=o=>(su=a.dynCall_v=M.Mc)(o),ou=a.dynCall_viiiii=(o,l,p,h,y,k)=>(ou=a.dynCall_viiiii=M.Nc)(o,l,p,h,y,k),uu=a.dynCall_i=o=>(uu=a.dynCall_i=M.Oc)(o),lu=a.dynCall_fii=(o,l,p)=>(lu=a.dynCall_fii=M.Pc)(o,l,p),du=a.dynCall_viiiiiiii=(o,l,p,h,y,k,C,z,R)=>(du=a.dynCall_viiiiiiii=M.Qc)(o,l,p,h,y,k,C,z,R),cu=a.dynCall_viiiiiiiiii=(o,l,p,h,y,k,C,z,R,V,Z)=>(cu=a.dynCall_viiiiiiiiii=M.Rc)(o,l,p,h,y,k,C,z,R,V,Z),pu=a.dynCall_jiii=(o,l,p,h)=>(pu=a.dynCall_jiii=M.Sc)(o,l,p,h),hu=a.dynCall_dii=(o,l,p)=>(hu=a.dynCall_dii=M.Tc)(o,l,p),fu=a.dynCall_viiiiiiiii=(o,l,p,h,y,k,C,z,R,V)=>(fu=a.dynCall_viiiiiiiii=M.Uc)(o,l,p,h,y,k,C,z,R,V),mu=a.dynCall_viiiiiiiiiii=(o,l,p,h,y,k,C,z,R,V,Z,ae)=>(mu=a.dynCall_viiiiiiiiiii=M.Vc)(o,l,p,h,y,k,C,z,R,V,Z,ae),gu=a.dynCall_iiiiii=(o,l,p,h,y,k)=>(gu=a.dynCall_iiiiii=M.Wc)(o,l,p,h,y,k),yu=a.dynCall_iij=(o,l,p)=>(yu=a.dynCall_iij=M.Xc)(o,l,p),_u=a.dynCall_iiiiiiiiii=(o,l,p,h,y,k,C,z,R,V)=>(_u=a.dynCall_iiiiiiiiii=M.Yc)(o,l,p,h,y,k,C,z,R,V),vu=a.dynCall_iiiiiiiiiii=(o,l,p,h,y,k,C,z,R,V,Z)=>(vu=a.dynCall_iiiiiiiiiii=M.Zc)(o,l,p,h,y,k,C,z,R,V,Z),bu=a.dynCall_vij=(o,l,p)=>(bu=a.dynCall_vij=M._c)(o,l,p),wu=a.dynCall_iiif=(o,l,p,h)=>(wu=a.dynCall_iiif=M.$c)(o,l,p,h),$u=a.dynCall_iiij=(o,l,p,h)=>($u=a.dynCall_iiij=M.ad)(o,l,p,h),xu=a.dynCall_fiii=(o,l,p,h)=>(xu=a.dynCall_fiii=M.bd)(o,l,p,h),ku=a.dynCall_viiiiiiiiiiiii=(o,l,p,h,y,k,C,z,R,V,Z,ae,pe,Se)=>(ku=a.dynCall_viiiiiiiiiiiii=M.cd)(o,l,p,h,y,k,C,z,R,V,Z,ae,pe,Se),Tu=a.dynCall_vjiii=(o,l,p,h,y)=>(Tu=a.dynCall_vjiii=M.dd)(o,l,p,h,y),Su=a.dynCall_vif=(o,l,p)=>(Su=a.dynCall_vif=M.ed)(o,l,p),Cu=a.dynCall_iiiiiii=(o,l,p,h,y,k,C)=>(Cu=a.dynCall_iiiiiii=M.fd)(o,l,p,h,y,k,C),Iu=a.dynCall_iiiij=(o,l,p,h,y)=>(Iu=a.dynCall_iiiij=M.gd)(o,l,p,h,y),Eu=a.dynCall_iiiiiiii=(o,l,p,h,y,k,C,z)=>(Eu=a.dynCall_iiiiiiii=M.hd)(o,l,p,h,y,k,C,z),zu=a.dynCall_viiiiiiiiiiii=(o,l,p,h,y,k,C,z,R,V,Z,ae,pe)=>(zu=a.dynCall_viiiiiiiiiiii=M.id)(o,l,p,h,y,k,C,z,R,V,Z,ae,pe),Au=a.dynCall_diii=(o,l,p,h)=>(Au=a.dynCall_diii=M.jd)(o,l,p,h),Ou=a.dynCall_jiiii=(o,l,p,h,y)=>(Ou=a.dynCall_jiiii=M.kd)(o,l,p,h,y),Ru=a.dynCall_viiij=(o,l,p,h,y)=>(Ru=a.dynCall_viiij=M.ld)(o,l,p,h,y),Nu=a.dynCall_fiiii=(o,l,p,h,y)=>(Nu=a.dynCall_fiiii=M.md)(o,l,p,h,y),Bu=a.dynCall_viiif=(o,l,p,h,y)=>(Bu=a.dynCall_viiif=M.nd)(o,l,p,h,y),Du=a.dynCall_diiii=(o,l,p,h,y)=>(Du=a.dynCall_diiii=M.od)(o,l,p,h,y),Mu=a.dynCall_viiid=(o,l,p,h,y)=>(Mu=a.dynCall_viiid=M.pd)(o,l,p,h,y),Pu=a.dynCall_iiiijii=(o,l,p,h,y,k,C)=>(Pu=a.dynCall_iiiijii=M.qd)(o,l,p,h,y,k,C),Uu=a.dynCall_iiiiiij=(o,l,p,h,y,k,C)=>(Uu=a.dynCall_iiiiiij=M.rd)(o,l,p,h,y,k,C),ju=o=>(ju=M.sd)(o),Wu=()=>(Wu=M.td)(),Vu=o=>(Vu=M.ud)(o),Lu=()=>(Lu=M.vd)();function m_(o,l,p){var h=le();try{Xo(o,l,p)}catch(y){if(oe(h),y!==y+0)throw y;ce(1,0)}}function g_(o,l,p){var h=le();try{return Qo(o,l,p)}catch(y){if(oe(h),y!==y+0)throw y;ce(1,0)}}function y_(o,l){var p=le();try{Jo(o,l)}catch(h){if(oe(p),h!==h+0)throw h;ce(1,0)}}function __(o,l){var p=le();try{return Ai(o,l)}catch(h){if(oe(p),h!==h+0)throw h;ce(1,0)}}function v_(o,l,p,h){var y=le();try{return Yo(o,l,p,h)}catch(k){if(oe(y),k!==k+0)throw k;ce(1,0)}}function b_(o,l,p,h,y){var k=le();try{ru(o,l,p,h,y)}catch(C){if(oe(k),C!==C+0)throw C;ce(1,0)}}function w_(o,l,p,h,y){var k=le();try{return tu(o,l,p,h,y)}catch(C){if(oe(k),C!==C+0)throw C;ce(1,0)}}function $_(o,l,p,h){var y=le();try{eu(o,l,p,h)}catch(k){if(oe(y),k!==k+0)throw k;ce(1,0)}}function x_(o,l,p,h,y,k,C){var z=le();try{return Cu(o,l,p,h,y,k,C)}catch(R){if(oe(z),R!==R+0)throw R;ce(1,0)}}function k_(o){var l=le();try{su(o)}catch(p){if(oe(l),p!==p+0)throw p;ce(1,0)}}function T_(o,l,p){var h=le();try{return yu(o,l,p)}catch(y){if(oe(h),y!==y+0)throw y;ce(1,0)}}function S_(o,l,p,h,y,k){var C=le();try{ou(o,l,p,h,y,k)}catch(z){if(oe(C),z!==z+0)throw z;ce(1,0)}}function C_(o,l,p){var h=le();try{bu(o,l,p)}catch(y){if(oe(h),y!==y+0)throw y;ce(1,0)}}function I_(o,l,p,h,y,k,C){var z=le();try{au(o,l,p,h,y,k,C)}catch(R){if(oe(z),R!==R+0)throw R;ce(1,0)}}function E_(o,l,p,h,y,k,C,z){var R=le();try{iu(o,l,p,h,y,k,C,z)}catch(V){if(oe(R),V!==V+0)throw V;ce(1,0)}}function z_(o,l,p,h,y,k){var C=le();try{return gu(o,l,p,h,y,k)}catch(z){if(oe(C),z!==z+0)throw z;ce(1,0)}}function A_(o,l,p,h,y,k,C,z){var R=le();try{return Eu(o,l,p,h,y,k,C,z)}catch(V){if(oe(R),V!==V+0)throw V;ce(1,0)}}function O_(o,l,p,h,y,k,C,z,R,V){var Z=le();try{fu(o,l,p,h,y,k,C,z,R,V)}catch(ae){if(oe(Z),ae!==ae+0)throw ae;ce(1,0)}}function R_(o,l,p,h,y,k,C,z,R){var V=le();try{du(o,l,p,h,y,k,C,z,R)}catch(Z){if(oe(V),Z!==Z+0)throw Z;ce(1,0)}}function N_(o){var l=le();try{return uu(o)}catch(p){if(oe(l),p!==p+0)throw p;ce(1,0)}}function B_(o,l,p,h,y,k,C,z,R,V){var Z=le();try{return _u(o,l,p,h,y,k,C,z,R,V)}catch(ae){if(oe(Z),ae!==ae+0)throw ae;ce(1,0)}}function D_(o,l,p){var h=le();try{return lu(o,l,p)}catch(y){if(oe(h),y!==y+0)throw y;ce(1,0)}}function M_(o,l,p,h){var y=le();try{return pu(o,l,p,h)}catch(k){if(oe(y),k!==k+0)throw k;return ce(1,0),0n}}function P_(o,l,p){var h=le();try{return hu(o,l,p)}catch(y){if(oe(h),y!==y+0)throw y;ce(1,0)}}function U_(o,l,p,h,y,k,C,z,R,V,Z,ae){var pe=le();try{mu(o,l,p,h,y,k,C,z,R,V,Z,ae)}catch(Se){if(oe(pe),Se!==Se+0)throw Se;ce(1,0)}}function j_(o,l,p,h,y,k,C,z,R,V,Z){var ae=le();try{cu(o,l,p,h,y,k,C,z,R,V,Z)}catch(pe){if(oe(ae),pe!==pe+0)throw pe;ce(1,0)}}function W_(o,l,p,h,y,k,C,z,R,V,Z){var ae=le();try{return vu(o,l,p,h,y,k,C,z,R,V,Z)}catch(pe){if(oe(ae),pe!==pe+0)throw pe;ce(1,0)}}function V_(o,l,p,h){var y=le();try{return wu(o,l,p,h)}catch(k){if(oe(y),k!==k+0)throw k;ce(1,0)}}function L_(o,l,p,h){var y=le();try{return $u(o,l,p,h)}catch(k){if(oe(y),k!==k+0)throw k;ce(1,0)}}function q_(o,l,p,h){var y=le();try{return xu(o,l,p,h)}catch(k){if(oe(y),k!==k+0)throw k;ce(1,0)}}function G_(o,l,p,h,y,k,C,z,R,V,Z,ae,pe,Se){var Xe=le();try{ku(o,l,p,h,y,k,C,z,R,V,Z,ae,pe,Se)}catch(Cr){if(oe(Xe),Cr!==Cr+0)throw Cr;ce(1,0)}}function F_(o,l,p,h,y){var k=le();try{Tu(o,l,p,h,y)}catch(C){if(oe(k),C!==C+0)throw C;ce(1,0)}}function H_(o,l,p){var h=le();try{Su(o,l,p)}catch(y){if(oe(h),y!==y+0)throw y;ce(1,0)}}function Z_(o,l){var p=le();try{return nu(o,l)}catch(h){if(oe(p),h!==h+0)throw h;return ce(1,0),0n}}function K_(o,l,p,h,y){var k=le();try{return Iu(o,l,p,h,y)}catch(C){if(oe(k),C!==C+0)throw C;ce(1,0)}}function Q_(o,l,p,h,y,k,C,z,R,V,Z,ae,pe){var Se=le();try{zu(o,l,p,h,y,k,C,z,R,V,Z,ae,pe)}catch(Xe){if(oe(Se),Xe!==Xe+0)throw Xe;ce(1,0)}}function J_(o,l,p,h){var y=le();try{return Au(o,l,p,h)}catch(k){if(oe(y),k!==k+0)throw k;ce(1,0)}}function X_(o,l,p,h,y){var k=le();try{return Ou(o,l,p,h,y)}catch(C){if(oe(k),C!==C+0)throw C;return ce(1,0),0n}}function Y_(o,l,p,h,y){var k=le();try{Ru(o,l,p,h,y)}catch(C){if(oe(k),C!==C+0)throw C;ce(1,0)}}function ev(o,l,p,h,y){var k=le();try{return Nu(o,l,p,h,y)}catch(C){if(oe(k),C!==C+0)throw C;ce(1,0)}}function tv(o,l,p,h,y){var k=le();try{Bu(o,l,p,h,y)}catch(C){if(oe(k),C!==C+0)throw C;ce(1,0)}}function rv(o,l,p,h,y){var k=le();try{return Du(o,l,p,h,y)}catch(C){if(oe(k),C!==C+0)throw C;ce(1,0)}}function av(o,l,p,h,y){var k=le();try{Mu(o,l,p,h,y)}catch(C){if(oe(k),C!==C+0)throw C;ce(1,0)}}function iv(o,l,p,h,y,k,C){var z=le();try{return Pu(o,l,p,h,y,k,C)}catch(R){if(oe(z),R!==R+0)throw R;ce(1,0)}}function nv(o,l,p,h,y,k,C){var z=le();try{return Uu(o,l,p,h,y,k,C)}catch(R){if(oe(z),R!==R+0)throw R;ce(1,0)}}return a.stackSave=()=>le(),a.stackRestore=o=>oe(o),a.stackAlloc=o=>zi(o),a.setValue=function(o,l,p="i8"){switch(p.endsWith("*")&&(p="*"),p){case"i1":case"i8":X()[o>>>0]=l;break;case"i16":j()[o>>>1>>>0]=l;break;case"i32":N()[o>>>2>>>0]=l;break;case"i64":U[o>>>3]=BigInt(l);break;case"float":Ae()[o>>>2>>>0]=l;break;case"double":Fe()[o>>>3>>>0]=l;break;case"*":ie()[o>>>2>>>0]=l;break;default:wt(`invalid type for setValue: ${p}`)}},a.getValue=function(o,l="i8"){switch(l.endsWith("*")&&(l="*"),l){case"i1":case"i8":return X()[o>>>0];case"i16":return j()[o>>>1>>>0];case"i32":return N()[o>>>2>>>0];case"i64":return U[o>>>3];case"float":return Ae()[o>>>2>>>0];case"double":return Fe()[o>>>3>>>0];case"*":return ie()[o>>>2>>>0];default:wt(`invalid type for getValue: ${l}`)}},a.UTF8ToString=Re,a.stringToUTF8=nr,a.lengthBytesUTF8=Ys,(function o(){if(0<wr)$r=o;else if(u)t(a),ha();else{for(;0<ci.length;)ci.shift()(a);0<wr?$r=o:(a.calledRun=!0,me||(ha(),t(a)))}})(),a.PTR_SIZE=4,i}),zh=Wi,tl=globalThis.self?.name?.startsWith("em-pthread"),tl&&Wi()}),Vi,rl,Ze,Ah,Sa,al,il,Li,nl,qi,Oh,Gi,Rh,cs=L(()=>{ds(),Vi=typeof location>"u"?void 0:location.origin,rl=()=>import.meta.url?.startsWith("file:")?new URL(new URL("/webutilio/_astro/ort.bundle.min.OfoG_cy9.mjs",import.meta.url).href,Vi).href:import.meta.url,Ze=rl(),Ah=()=>{if(Ze&&!Ze.startsWith("blob:"))return Ze.substring(0,Ze.lastIndexOf("/")+1)},Sa=(e,t)=>{try{let r=t??Ze;return(r?new URL(e,r):new URL(e)).origin===Vi}catch{return!1}},al=(e,t)=>{let r=t??Ze;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},il=(e,t)=>`${t??"./"}${e}`,Li=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},nl=async e=>(await import(e)).default,qi=(Zw(),Xa(Ch)).default,Oh=async()=>{if(!Ze)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Sa(Ze))return[void 0,qi()];let e=await Li(Ze);return[e,qi(e)]},Gi=(Kw(),Xa(Eh)).default,Rh=async(e,t,r)=>{if(!e&&!t&&Gi&&Ze&&Sa(Ze))return[void 0,Gi];{let a="ort-wasm-simd-threaded.jsep.mjs",i=e??al(a,t),n=r&&i&&!Sa(i,t),s=n?await Li(i):i??il(a,t);return[n?s:void 0,await nl(s)]}}}),Fi,Ca,Ar,Hi,sl,ol,ps,De,rr=L(()=>{cs(),Ca=!1,Ar=!1,Hi=!1,sl=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},ol=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},ps=async e=>{if(Ca)return Promise.resolve();if(Ar)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Hi)throw new Error("previous call to 'initializeWebAssembly()' failed.");Ar=!0;let t=e.initTimeout,r=e.numThreads;if(!ol())throw new Error("WebAssembly SIMD is not supported in the current environment.");let a=sl();r>1&&!a&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let i=e.wasmPaths,n=typeof i=="string"?i:void 0,s=i?.mjs,u=s?.href??s,d=i?.wasm,c=d?.href??d,f=e.wasmBinary,[m,g]=await Rh(u,n,r>1),_=!1,v=[];if(t>0&&v.push(new Promise(b=>{setTimeout(()=>{_=!0,b()},t)})),v.push(new Promise((b,x)=>{let $={numThreads:r};if(f)$.wasmBinary=f;else if(c||n)$.locateFile=w=>c??n+w;else if(u&&u.indexOf("blob:")!==0)$.locateFile=w=>new URL(w,u).href;else if(m){let w=Ah();w&&($.locateFile=T=>w+T)}g($).then(w=>{Ar=!1,Ca=!0,Fi=w,b(),m&&URL.revokeObjectURL(m)},w=>{Ar=!1,Hi=!0,x(w)})})),await Promise.race(v),_)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},De=()=>{if(Ca&&Fi)return Fi;throw new Error("WebAssembly is not initialized yet.")}}),We,Ya,ke,hs=L(()=>{rr(),We=(e,t)=>{let r=De(),a=r.lengthBytesUTF8(e)+1,i=r._malloc(a);return r.stringToUTF8(e,i,a),t.push(i),i},Ya=(e,t,r,a)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([i,n])=>{let s=t?t+i:i;if(typeof n=="object")Ya(n,s+".",r,a);else if(typeof n=="string"||typeof n=="number")a(s,n.toString());else if(typeof n=="boolean")a(s,n?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof n}`)})},ke=e=>{let t=De(),r=t.stackSave();try{let a=t.PTR_SIZE,i=t.stackAlloc(2*a);t._OrtGetLastError(i,i+a);let n=Number(t.getValue(i,a===4?"i32":"i64")),s=t.getValue(i+a,"*"),u=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${n}, ERROR_MESSAGE: ${u}`)}finally{t.stackRestore(r)}}}),Nh,Qw=L(()=>{rr(),hs(),Nh=e=>{let t=De(),r=0,a=[],i=e||{};try{if(e?.logSeverityLevel===void 0)i.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log serverity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)i.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(i.terminate=!1);let n=0;return e?.tag!==void 0&&(n=We(e.tag,a)),r=t._OrtCreateRunOptions(i.logSeverityLevel,i.logVerbosityLevel,!!i.terminate,n),r===0&&ke("Can't create run options."),e?.extra!==void 0&&Ya(e.extra,"",new WeakSet,(s,u)=>{let d=We(s,a),c=We(u,a);t._OrtAddRunConfigEntry(r,d,c)!==0&&ke(`Can't set a run config entry: ${s} - ${u}.`)}),[r,a]}catch(n){throw r!==0&&t._OrtReleaseRunOptions(r),a.forEach(s=>t._free(s)),n}}}),ul,ll,dl,cl,Bh,Jw=L(()=>{rr(),hs(),ul=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},ll=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},dl=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},cl=(e,t,r)=>{for(let a of t){let i=typeof a=="string"?a:a.name;switch(i){case"webnn":if(i="WEBNN",typeof a!="string"){let s=a?.deviceType;if(s){let u=We("deviceType",r),d=We(s,r);De()._OrtAddSessionConfigEntry(e,u,d)!==0&&ke(`Can't set a session config entry: 'deviceType' - ${s}.`)}}break;case"webgpu":if(i="JS",typeof a!="string"){let s=a;if(s?.preferredLayout){if(s.preferredLayout!=="NCHW"&&s.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${s.preferredLayout}`);let u=We("preferredLayout",r),d=We(s.preferredLayout,r);De()._OrtAddSessionConfigEntry(e,u,d)!==0&&ke(`Can't set a session config entry: 'preferredLayout' - ${s.preferredLayout}.`)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${i}`)}let n=We(i,r);De()._OrtAppendExecutionProvider(e,n)!==0&&ke(`Can't append execution provider: ${i}.`)}},Bh=e=>{let t=De(),r=0,a=[],i=e||{};dl(i);try{let n=ul(i.graphOptimizationLevel??"all"),s=ll(i.executionMode??"sequential"),u=typeof i.logId=="string"?We(i.logId,a):0,d=i.logSeverityLevel??2;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log serverity level is not valid: ${d}`);let c=i.logVerbosityLevel??0;if(!Number.isInteger(c)||c<0||c>4)throw new Error(`log verbosity level is not valid: ${c}`);let f=typeof i.optimizedModelFilePath=="string"?We(i.optimizedModelFilePath,a):0;if(r=t._OrtCreateSessionOptions(n,!!i.enableCpuMemArena,!!i.enableMemPattern,s,!!i.enableProfiling,0,u,d,c,f),r===0&&ke("Can't create session options."),i.executionProviders&&cl(r,i.executionProviders,a),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);let m=We("enableGraphCapture",a),g=We(i.enableGraphCapture.toString(),a);t._OrtAddSessionConfigEntry(r,m,g)!==0&&ke(`Can't set a session config entry: 'enableGraphCapture' - ${i.enableGraphCapture}.`)}if(i.freeDimensionOverrides)for(let[m,g]of Object.entries(i.freeDimensionOverrides)){if(typeof m!="string")throw new Error(`free dimension override name must be a string: ${m}`);if(typeof g!="number"||!Number.isInteger(g)||g<0)throw new Error(`free dimension override value must be a non-negative integer: ${g}`);let _=We(m,a);t._OrtAddFreeDimensionOverride(r,_,g)!==0&&ke(`Can't set a free dimension override: ${m} - ${g}.`)}return i.extra!==void 0&&Ya(i.extra,"",new WeakSet,(m,g)=>{let _=We(m,a),v=We(g,a);t._OrtAddSessionConfigEntry(r,_,v)!==0&&ke(`Can't set a session config entry: ${m} - ${g}.`)}),[r,a]}catch(n){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&ke("Can't release session options."),a.forEach(s=>t._free(s)),n}}}),ur,Ht,Zt,fs,ei,ms,gs,Wn,se=L(()=>{ur=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Ht=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Zt=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],a=typeof t=="number"?t:t.reduce((i,n)=>i*n,1);return r>0?Math.ceil(a*r):void 0},fs=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},ei=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},ms=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",gs=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Wn=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),ys,Dh=L(()=>{ds(),ys=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),a=r?parseInt(r,10):0;if(a<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let i=t.body.getReader(),n;try{n=new ArrayBuffer(a)}catch(u){if(u instanceof RangeError){let d=Math.ceil(a/65536);n=new WebAssembly.Memory({initial:d,maximum:d}).buffer}else throw u}let s=0;for(;;){let{done:u,value:d}=await i.read();if(u)break;let c=d.byteLength;new Uint8Array(n,s,c).set(d),s+=c}return new Uint8Array(n,0,a)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),pl,hl,fl,ml,_s,gl,we,It=L(()=>{se(),pl=["V","I","W","E","F"],hl=(e,t)=>{console.log(`[${pl[e]},${new Date().toISOString()}]${t}`)},_s=(e,t)=>{fl=e,ml=t},gl=(e,t)=>{let r=ei(e),a=ei(fl);r>=a&&hl(r,typeof t=="function"?t():t)},we=(...e)=>{ml&&gl(...e)}}),vs,Mh=L(()=>{se(),vs=(e,t)=>new(fs(t))(e)}),bs=L(()=>{}),Zi,Ia,Ea,yl,_l,Ki,Vn,vl,Ph,Xw=L(()=>{It(),bs(),Zi=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Ia=[],Ea=e=>Math.ceil(Number(e)/16)*16,yl=e=>{for(let t=0;t<Ia.length;t++){let r=Ia[t];if(e<=r)return r}return Math.ceil(e/16)*16},_l=1,Ki=()=>_l++,Vn=async(e,t,r,a)=>{let i=Ea(r),n=e.device.createBuffer({size:i,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,n,0,i),e.flush(),await n.mapAsync(GPUMapMode.READ);let u=n.getMappedRange();if(a){let d=a();return d.set(new Uint8Array(u,0,r)),d}else return new Uint8Array(u.slice(0,r))}finally{n.destroy()}},vl=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Zi)Ia.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,a=t.byteOffset,i=t.byteLength,n=Ea(i),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==i)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${i}`);let u=this.backend.device.createBuffer({mappedAtCreation:!0,size:n,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),d=u.getMappedRange();new Uint8Array(d).set(new Uint8Array(r,a,i)),u.unmap();let c=this.backend.device.createCommandEncoder();c.copyBufferToBuffer(u,0,s.gpuData.buffer,0,n),this.backend.device.queue.submit([c.finish()]),u.destroy(),we("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let a=this.storageCache.get(t);if(!a)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==a.originalSize)throw new Error("inconsistent source and destination gpu data size");let i=Ea(r.originalSize),n=this.backend.getCommandEncoder();this.backend.endComputePass(),n.copyBufferToBuffer(r.gpuData.buffer,0,a.gpuData.buffer,0,i)}registerExternalBuffer(e,t,r){let a;if(r){if(a=r[0],e===r[1])return we("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, buffer is the same, skip.`),a;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else a=Ki();return this.storageCache.set(a,{gpuData:{id:a,type:0,buffer:e},originalSize:t}),we("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, registered.`),a}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),we("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=yl(e),a,i=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,n=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(i||n){let u=(i?this.freeBuffers:this.freeUniformBuffers).get(r);u?u.length>0?a=u.pop():a=this.backend.device.createBuffer({size:r,usage:t}):a=this.backend.device.createBuffer({size:r,usage:t})}else a=this.backend.device.createBuffer({size:r,usage:t});let s={id:Ki(),type:0,buffer:a};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),we("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return we("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await Vn(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Zi.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(we("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},Ph=(...e)=>new vl(...e)}),bl,Te,ze=L(()=>{bl=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Te=e=>new bl(e)}),wl,mr,O,ti,Uh,jh,Wh,he=L(()=>{wl=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},mr=class{static calcShape(e,t,r=!1){let a=e.length,i=t.length;if(a===0)return t;if(i===0)return e;let n=Math.max(e.length,t.length),s=new Array(n);if(r){if(a<2||i<2)return;let u=wl.calcMatMulShape([e[a-2],e[a-1]],[t[i-2],t[i-1]]);if(u===void 0)return;[s[n-2],s[n-1]]=u}for(let u=r?3:1;u<=n;u++){let d=a-u<0?1:e[a-u],c=i-u<0?1:t[i-u];if(d!==c&&d>1&&c>1)return;let f=Math.max(d,c);if(d&&c)s[n-u]=Math.max(d,c);else{if(f>1)return;s[n-u]=0}}return s}static isValidBroadcast(e,t){let r=e.length,a=t.length;if(r>a)return!1;for(let i=1;i<=r;i++)if(e[r-i]!==1&&e[r-i]!==t[a-i])return!1;return!0}},O=class Wa{static size(t){return Wa.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let a=t.length;if(a===0)return[];let i=new Array(a),n=a-1;for(;n>=0;){if(t[n]%r===0){i[n]=t[n]/r;break}if(r%t[n]!==0)throw new Error("cannot convert shape");i[n]=1,r/=t[n],n--}for(n--;n>=0;n--)i[n]=t[n];return i}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Wa.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Wa.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,a){let i=1;for(let n=r;n<a;n++){if(t[n]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");i*=Number(t[n])}return i}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let a=new Array(r);a[r-1]=1,a[r-2]=t[r-1];for(let i=r-3;i>=0;--i)a[i]=a[i+1]*t[i+1];return a}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(a=>this.normalizeAxis(a,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(a=>t[a]):t.slice().reverse()}static padShape(t,r){let a=t.length;return t.map((i,n)=>i+r[n]+r[n+a])}static areEqual(t,r){return t.length!==r.length?!1:t.every((a,i)=>a===r[i])}},ti=class Lr{static adjustPoolAttributes(t,r,a,i,n,s){if(!t&&a.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let u=0;u<r.length-2;u++)u>=a.length?a.push(r[u+2]):a[u]=r[u+2];for(let u=0;u<a.length;u++)if(u<i.length){if(i[u]<0)throw new Error("strides should be greater than or equal to 1")}else i.push(1);for(let u=0;u<a.length;u++)if(u<n.length){if(n[u]<0)throw new Error("dilations should be greater than or equal to 1")}else n.push(1);for(let u=0;u<a.length*2;u++)if(u<s.length){if(s[u]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let u=0;u<a.length;u++){if(a[u]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[u]>=a[u]||s[u+a.length]>=a[u])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,a,i,n,s,u){if(u){if(n.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(i.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let d=0;d<t.length-2;d++)Lr.adjustPadAndReturnShape(t[d+(s?1:2)],r[d],a[d],i[d],n,d,d+t.length-2,u)}}static computePoolOutputShape(t,r,a,i,n,s,u){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let d=[r[0],r[1]];return Lr.computeShapeHelper(t,r,d,a,i,n,s,u),d}static computeConvOutputShape(t,r,a,i,n,s,u){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let d=[t[0],r[0]];return Lr.computeShapeHelper(!1,t,d,a,i,n,s,u),d}static computeShapeHelper(t,r,a,i,n,s,u,d){if(t)for(let c=0;c<r.length-2;c++)a.push(1);else for(let c=0;c<r.length-2;c++)a.push(Lr.adjustPadAndReturnShape(r[c+2],i[c],n[c],s[c],u,c,c+r.length-2,d))}static adjustPadAndReturnShape(t,r,a,i,n,s,u,d){let c=a*(i-1)+1;if(d&&d!=="NOTSET")switch(d){case"VALID":return n[s]=0,n[u]=0,Math.floor((t-c)/r+1);case"SAME_LOWER":case"SAME_UPPER":if(a!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let f=((t+r-1)/r-1)*r+i-t;return n[s]=Math.floor(d==="SAME_LOWER"?(f+1)/2:f/2),n[u]=f-n[s],Math.floor((t+f-i)/r+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+n[s]+n[u]-c)/r+1)}},Uh=class{static getShapeOfGemmResult(e,t,r,a,i){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let n,s,u;t?(n=e[1],s=e[0]):(n=e[0],s=e[1]);let d=-1;if(a?(u=r[0],d=1):(u=r[1],d=0),r[d]!==s)throw new Error("dimension mismatch");if(n<=0||u<=0||s<=0)throw new Error("invalid shape specified");if(i&&!mr.isValidBroadcast(i,[n,u]))throw new Error("gemm: invalid bias shape for broadcast");return[n,u,s]}},jh=-34028234663852886e22,Wh=34028234663852886e22}),gr,za,Me,Ve,te,Ee,Ln,dr,Ut,ee,Or,B,Y,Vh,ws,$l,Lh,fe=L(()=>{se(),he(),gr=64,za=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Me=(e,t=1)=>{let r=za(e,t);return typeof r=="string"?r:r[0]},Ve=(e,t=1)=>{let r=za(e,t);return typeof r=="string"?r:r[1]},te=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:O.computeStrides(r)})}),t},Ee=e=>e%4===0?4:e%2===0?2:1,Ln=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,dr=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,Ut=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,ee=(e,t,r,a)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?a==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:a==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,Or=(e,t,r,a,i)=>{let n=typeof r=="number",s=n?r:r.length,u=[...new Array(s).keys()],d=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,c=za(t,i),f=typeof c=="string"?c:c[1],m=typeof c=="string"?c:c[0],g={indices:d,value:f,storage:m,tensor:t},_=j=>typeof j=="string"?j:`${j}u`,v={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},b=n?"uniforms.":"",x=`${b}${e}_shape`,$=`${b}${e}_strides`,w="";for(let j=0;j<s-1;j++)w+=`
    let dim${j} = current / ${ee($,j,s)};
    let rest${j} = current % ${ee($,j,s)};
    indices[${j}] = dim${j};
    current = rest${j};
    `;w+=`indices[${s-1}] = current;`;let T=s<2?"":`
  fn o2i_${e}(offset: u32) -> ${g.indices} {
    var indices: ${g.indices};
    var current = offset;
    ${w}
    return indices;
  }`,S=j=>(v.offsetToIndices=!0,s<2?j:`o2i_${e}(${j})`),I=[];if(s>=2)for(let j=s-1;j>=0;j--)I.push(`${ee($,j,s)} * (indices[${j}])`);let A=s<2?"":`
  fn i2o_${e}(indices: ${g.indices}) -> u32 {
    return ${I.join("+")};
  }`,E=j=>(v.indicesToOffset=!0,s<2?j:`i2o_${e}(${j})`),D=(...j)=>s===0?"0u":`${g.indices}(${j.map(_).join(",")})`,W=(j,H)=>s<2?`${j}`:`${ee(j,H,s)}`,F=(j,H,N)=>s<2?`${j}=${N};`:`${ee(j,H,s)}=${N};`,P={},G=(j,H)=>{v.broadcastedIndicesToOffset=!0;let N=`${H.name}broadcastedIndicesTo${e}Offset`;if(N in P)return`${N}(${j})`;let ie=[];for(let Ae=s-1;Ae>=0;Ae--){let Fe=H.indicesGet("outputIndices",Ae+H.rank-s);ie.push(`${W($,Ae)} * (${Fe} % ${W(x,Ae)})`)}return P[N]=`fn ${N}(outputIndices: ${H.type.indices}) -> u32 {
             return ${ie.length>0?ie.join("+"):"0u"};
           }`,`${N}(${j})`},U=(j,H)=>(()=>{if(g.storage===g.value)return`${e}[${j}]=${H};`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`${e}[${j}]=vec2<u32>(u32(${H}), select(0u, 0xFFFFFFFFu, ${H} < 0));`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`${e}[${j}]=vec2<u32>(u32(${H}), 0u);`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`${e}[${j}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${H}));`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),ne=j=>(()=>{if(g.storage===g.value)return`${e}[${j}]`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`i32(${e}[${j}].x)`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`u32(${e}[${j}].x)`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${j}] & 0xFFu), bool(${e}[${j}] & 0xFF00u), bool(${e}[${j}] & 0xFF0000u), bool(${e}[${j}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),ge=s<2?"":`
  fn get_${e}ByIndices(indices: ${g.indices}) -> ${f} {
    return ${ne(`i2o_${e}(indices)`)};
  }`,Q=s<2?"":(()=>{let j=u.map(N=>`d${N}: u32`).join(", "),H=u.map(N=>`d${N}`).join(", ");return`
  fn get_${e}(${j}) -> ${f} {
    return get_${e}ByIndices(${D(H)});
  }`})(),me=(...j)=>{if(j.length!==s)throw new Error(`indices length must be ${s}`);let H=j.map(_).join(",");return s===0?ne("0u"):s===1?ne(H[0]):(v.get=!0,v.getByIndices=!0,v.indicesToOffset=!0,`get_${e}(${H})`)},_e=j=>s<2?ne(j):(v.getByIndices=!0,v.indicesToOffset=!0,`get_${e}ByIndices(${j})`),X=s<2?"":`
  fn set_${e}ByIndices(indices: ${g.indices}, value: ${f}) {
    ${U(`i2o_${e}(indices)`,"value")}
  }`,be=s<2?"":(()=>{let j=u.map(N=>`d${N}: u32`).join(", "),H=u.map(N=>`d${N}`).join(", ");return`
  fn set_${e}(${j}, value: ${f}) {
    set_${e}ByIndices(${D(H)}, value);
  }`})();return{impl:()=>{let j=[],H=!1;return v.offsetToIndices&&(j.push(T),H=!0),v.indicesToOffset&&(j.push(A),H=!0),v.broadcastedIndicesToOffset&&(Object.values(P).forEach(N=>j.push(N)),H=!0),v.set&&(j.push(be),H=!0),v.setByIndices&&(j.push(X),H=!0),v.get&&(j.push(Q),H=!0),v.getByIndices&&(j.push(ge),H=!0),!n&&H&&j.unshift(`const ${x} = ${g.indices}(${r.join(",")});`,`const ${$} = ${g.indices}(${O.computeStrides(r).join(",")});`),j.join(`
`)},type:g,offsetToIndices:S,indicesToOffset:E,broadcastedIndicesToOffset:G,indices:D,indicesGet:W,indicesSet:F,set:(...j)=>{if(j.length!==s+1)throw new Error(`indices length must be ${s}`);let H=j[s];if(typeof H!="string")throw new Error("value must be string");let N=j.slice(0,s).map(_).join(",");return s===0?U("0u",H):s===1?U(N[0],H):(v.set=!0,v.setByIndices=!0,v.indicesToOffset=!0,`set_${e}(${N}, ${H})`)},setByOffset:U,setByIndices:(j,H)=>s<2?U(j,H):(v.setByIndices=!0,v.indicesToOffset=!0,`set_${e}ByIndices(${j}, ${H});`),get:me,getByOffset:ne,getByIndices:_e,usage:a,name:e,strides:$,shape:x,rank:s}},B=(e,t,r,a=1)=>Or(e,t,r,"input",a),Y=(e,t,r,a=1)=>Or(e,t,r,"output",a),Vh=(e,t,r)=>Or(e,t,r,"atomicOutput",1),ws=(e,t,r,a=1)=>Or(e,t,r,"internal",a),$l=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=gr){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],a=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||a>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${a}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*a>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${a}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let i=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,n=i?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,s=i?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*a}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${a})
  fn main(${n}) {
    ${s}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",a=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${a}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:a}of this.uniforms)if(a&&a>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(a/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(a/4)}>`);else{let i=a==null||a===1?r:`vec${a}<${r}>`;e.push(`${t}:${i}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},Lh=(e,t)=>new $l(e,t)}),xl,Qi,kl,Tl,Sl,Cl,Qe,qh,Gh,jt=L(()=>{se(),he(),ze(),fe(),xl=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Qi=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),kl=(e,t)=>O.sortBasedOnPerm(e,Qi(e.length,t)),Tl=(e,t,r,a)=>{let i=`fn perm(i: ${a.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let n=0;n<t;++n)i+=`a[${e[n]}]=i[${n}];`;return i+="return a;}"},Sl=(e,t)=>{let r=[],a=[];for(let i=0;i<e.length;++i)e[i]!==1&&r.push(e[i]),e[t[i]]!==1&&a.push(t[i]);return{newShape:r,newPerm:a}},Cl=(e,t)=>{let r=0;for(let a=0;a<e.length;++a)if(t[e[a]]!==1){if(e[a]<r)return!1;r=e[a]}return!0},Qe=(e,t)=>{let r=e.dataType,a=e.dims.length,i=Qi(a,t),n=kl(e.dims,i),s=e.dims,u=n,d=a<2||Cl(i,e.dims),c;if(d)return c=v=>{let b=B("input",r,s,4),x=Y("output",r,u,4);return`
  ${v.registerUniform("output_size","u32").declareVariables(b,x)}
  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let v=O.size(n);return{outputs:[{dims:n,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(v/64/4)},programUniforms:[{type:12,data:Math.ceil(v/4)}]}},getShaderSource:c};let{newShape:f,newPerm:m}=Sl(e.dims,i),g=O.areEqual(m,[2,3,1]),_=O.areEqual(m,[3,1,2]);if(f.length===2||g||_){s=g?[f[0],f[1]*f[2]]:_?[f[0]*f[1],f[2]]:f,u=[s[1],s[0]];let v=16;return c=b=>{let x=B("a",r,s.length),$=Y("output",r,u.length);return`
  ${b.registerUniform("output_size","u32").declareVariables(x,$)}
  var<workgroup> tile : array<array<${$.type.value}, ${v+1}>, ${v}>;
  ${b.mainStart([v,v,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${v} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${v}u + local_id.x;
    let input_row = workgroup_id_x * ${v}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${x.getByIndices(`${x.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${v}u + local_id.x;
    let output_row = workgroup_id_y * ${v}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${$.setByIndices(`${$.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=O.size(n);return{outputs:[{dims:n,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(u[1]/v),y:Math.ceil(u[0]/v)},programUniforms:[{type:12,data:b},...te(s,u)]}},getShaderSource:c}}return c=v=>{let b=B("a",r,s.length),x=Y("output",r,u.length);return`
  ${v.registerUniform("output_size","u32").declareVariables(b,x)}

  ${Tl(i,a,b,x)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${x.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${x.setByOffset("global_idx",b.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let v=O.size(n);return{outputs:[{dims:n,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(v/64)},programUniforms:[{type:12,data:v},...te(s,u)]}},getShaderSource:c}},qh=(e,t)=>{xl(e.inputs,t.perm),e.compute(Qe(e.inputs[0],t.perm))},Gh=e=>Te({perm:e.perm})}),Il,El,zl,Al,Ol,Rl,Nl,Bl,Dl,Ml,it,Fh,Hh,Zh,Kh,Qh,Jh,Xh,Yh,ef,tf,Yw=L(()=>{se(),he(),fe(),$s(),jt(),Il={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},El={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},zl={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Al={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Ol=(e,t)=>{let r=[];for(let a=t-e;a<t;++a)r.push(a);return r},Rl=(e,t)=>{let r=[],a=e.length;for(let n=0;n<a;n++)t.indexOf(n)===-1&&r.push(e[n]);let i=t.map(n=>e[n]);return[r,i]},Nl=(e,t)=>{let r=e.length+t.length,a=[],i=0;for(let n=0;n<r;n++)t.indexOf(n)===-1?a.push(e[i++]):a.push(1);return a},Bl=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},Dl=(e,t)=>{let r=[];if(!Bl(e,t)){for(let a=0;a<t;++a)e.indexOf(a)===-1&&r.push(a);e.forEach(a=>r.push(a))}return r},Ml=(e,t,r,a,i,n,s)=>{let u=r[0].dims,d=O.size(n),c=O.size(s),f=B("_A",r[0].dataType,u),m=Y("output",i,n),g=64;d===1&&(g=256);let _=`
          var<workgroup> aBestValues : array<f32, ${g}>;
       `,v=b=>`
        ${b.registerUniform("reduceSize","u32").declareVariables(f,m)}
        ${_}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${b.mainStart(g)}

          let outputIndex = global_idx / ${g};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${zl[a]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${g}) {
           let candidate = f32(${f.getByOffset("offset + k")});
           bestValue = ${Il[a]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${g}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${El[a]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${m.setByOffset("outputIndex",`${a==="mean"?`${m.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${m.type.storage}(${Al[a]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${g}`,inputDependencies:["type"]},getShaderSource:v,getRunData:()=>({outputs:[{dims:n,dataType:i}],dispatchGroup:{x:d},programUniforms:[{type:12,data:c}]})}},it=(e,t,r,a)=>{let i=e.inputs.length===1?r:qn(e.inputs,r),n=i.axes;n.length===0&&!i.noopWithEmptyAxes&&(n=e.inputs[0].dims.map((_,v)=>v));let s=O.normalizeAxes(n,e.inputs[0].dims.length),u=s,d=e.inputs[0],c=Dl(u,e.inputs[0].dims.length);c.length>0&&(d=e.compute(Qe(e.inputs[0],c),{inputs:[0],outputs:[-1]})[0],u=Ol(u.length,d.dims.length));let[f,m]=Rl(d.dims,u),g=f;i.keepDims&&(g=Nl(f,s)),e.compute(Ml(t,i.cacheKey,[d],a,e.inputs[0].dataType,g,m),{inputs:[d]})},Fh=(e,t)=>{it(e,"ReduceMeanShared",t,"mean")},Hh=(e,t)=>{it(e,"ReduceL1Shared",t,"l1")},Zh=(e,t)=>{it(e,"ReduceL2Shared",t,"l2")},Kh=(e,t)=>{it(e,"ReduceLogSumExpShared",t,"logSumExp")},Qh=(e,t)=>{it(e,"ReduceMaxShared",t,"max")},Jh=(e,t)=>{it(e,"ReduceMinShared",t,"min")},Xh=(e,t)=>{it(e,"ReduceProdShared",t,"prod")},Yh=(e,t)=>{it(e,"ReduceSumShared",t,"sum")},ef=(e,t)=>{it(e,"ReduceSumSquareShared",t,"sumSquare")},tf=(e,t)=>{it(e,"ReduceLogSumShared",t,"logSum")}}),nt,Pl,ri,qn,st,Ul,jl,Wl,Vl,Ll,ql,Gl,Fl,Hl,Zl,ot,rf,af,nf,sf,of,uf,lf,df,cf,pf,$s=L(()=>{se(),he(),ze(),fe(),Yw(),nt=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},Pl=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],ri=(e,t,r,a,i,n,s=!1,u=!1)=>{let d=[],c=r[0].dims,f=c.length,m=O.normalizeAxes(i,f),g=!u&&m.length===0;c.forEach((b,x)=>{g||m.indexOf(x)>=0?s&&d.push(1):d.push(b)});let _=d.length,v=O.size(d);return{name:e,shaderCache:t,getShaderSource:b=>{let x=[],$=B("_A",r[0].dataType,f),w=Y("output",n,_),T=a($,w,m),S=T[2];for(let I=0,A=0;I<f;I++)g||m.indexOf(I)>=0?(s&&A++,S=`for(var j${I}: u32 = 0; j${I} < ${c[I]}; j${I}++) {
                  ${T[2].includes("last_index")?`let last_index = j${I};`:""}
                  ${$.indicesSet("input_indices",I,`j${I}`)}
                  ${S}
                }`):(x.push(`${$.indicesSet("input_indices",I,w.indicesGet("output_indices",A))};`),A++);return`

        ${b.registerUniform("output_size","u32").declareVariables($,w)}

        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${$.type.indices};
          let output_indices = ${w.offsetToIndices("global_idx")};

          ${x.join(`
`)}
          ${T[0]}       // init ops for reduce max/min
          ${T[1]}
          ${S}
          ${T[3]}
          ${T.length===4?w.setByOffset("global_idx","value"):T.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:d,dataType:n}],dispatchGroup:{x:Math.ceil(v/64)},programUniforms:[{type:12,data:v},...te(c,d)]})}},qn=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(a=>r.push(Number(a))),Te({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},st=(e,t,r,a)=>{let i=e.inputs,n=i.length===1?r:qn(i,r);e.compute(ri(t,{hint:n.cacheKey,inputDependencies:["rank"]},[i[0]],n.noopWithEmptyAxes&&n.axes.length===0?Pl:a,n.axes,i[0].dataType,n.keepDims,n.noopWithEmptyAxes),{inputs:[0]})},Ul=(e,t)=>{nt(e.inputs),st(e,"ReduceLogSum",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},jl=(e,t)=>{nt(e.inputs),st(e,"ReduceL1",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},Wl=(e,t)=>{nt(e.inputs),st(e,"ReduceL2",t,(r,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Vl=(e,t)=>{nt(e.inputs),st(e,"ReduceLogSumExp",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},Ll=(e,t)=>{nt(e.inputs),st(e,"ReduceMax",t,(r,a,i)=>{let n=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&n.push(r.indicesSet("input_indices",s,0));return[`${n.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},ql=(e,t)=>{nt(e.inputs),st(e,"ReduceMean",t,(r,a,i)=>{let n=1;for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&(n*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${a.type.value}(sum / ${n});`]})},Gl=(e,t)=>{nt(e.inputs),st(e,"ReduceMin",t,(r,a,i)=>{let n=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&n.push(`input_indices[${s}] = 0;`);return[`${n.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},Fl=(e,t)=>{nt(e.inputs),st(e,"ReduceProd",t,(r,a)=>[`var value = ${a.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},Hl=(e,t)=>{nt(e.inputs),st(e,"ReduceSum",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},Zl=(e,t)=>{nt(e.inputs),st(e,"ReduceSumSquare",t,(r,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},ot=(e,t,r)=>{if(t.length===0)return r;let a=1,i=1;for(let n=0;n<t.length;n++)t.indexOf(n)===-1?a*=e[n]:i*=e[n];return i<32&&a>1024},rf=(e,t)=>{ot(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ql(e,t):Fh(e,t)},af=(e,t)=>{ot(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?jl(e,t):Hh(e,t)},nf=(e,t)=>{ot(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Wl(e,t):Zh(e,t)},sf=(e,t)=>{ot(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Vl(e,t):Kh(e,t)},of=(e,t)=>{ot(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ll(e,t):Qh(e,t)},uf=(e,t)=>{ot(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Gl(e,t):Jh(e,t)},lf=(e,t)=>{ot(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Fl(e,t):Xh(e,t)},df=(e,t)=>{ot(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Hl(e,t):Yh(e,t)},cf=(e,t)=>{ot(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Zl(e,t):ef(e,t)},pf=(e,t)=>{ot(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ul(e,t):tf(e,t)}}),Ji,hf,ff,Gn,e$=L(()=>{se(),ze(),$s(),Ji=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},hf=(e,t)=>{Ji(e.inputs);let r=(a,i,n)=>{let s=[];for(let u=0;u<a.rank;u++)(n.indexOf(u)>=0||n.length===0)&&s.push(`input_indices[${u}] = 0;`);return[`${s.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(ri("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},ff=(e,t)=>{Ji(e.inputs);let r=(a,i,n)=>{let s=[];for(let u=0;u<a.rank;u++)(n.indexOf(u)>=0||n.length===0)&&s.push(`input_indices[${u}] = 0;`);return[`${s.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(ri("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Gn=e=>Te(e)}),Kl,Aa,Ql,Jl,Xl,da,Yl,mf,xs=L(()=>{se(),he(),bs(),fe(),Kl=(e,t)=>{let r=e[0],a=e[1],i=e[2],n=e[3],s=e[4],u=e[5];if(s&&u)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let d=r.dims[0],c=r.dims[1],f=r.dims[2];if(i.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(a.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(a.dims[0]!==f)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(i.dims[0]!==a.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let m=i.dims[0]/3,g=m,_=g;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let T of t.qkvHiddenSizes)if(T%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");m=t.qkvHiddenSizes[0],g=t.qkvHiddenSizes[1],_=t.qkvHiddenSizes[2]}let v=c;if(m!==g)throw new Error("qkv_hidden_sizes first element should be same as the second");if(i.dims[0]!==m+g+_)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let b=0;if(s){if(g!==_)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==d)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==g/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(b=s.dims[3])}let x=v+b,$=-1,w=0;if(n)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(u){if(u.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(u.dims[0]!==d||u.dims[1]!==t.numHeads||u.dims[2]!==c||u.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:d,sequenceLength:c,pastSequenceLength:b,kvSequenceLength:v,totalSequenceLength:x,maxSequenceLength:$,inputHiddenSize:f,hiddenSize:m,vHiddenSize:_,headSize:Math.floor(m/t.numHeads),vHeadSize:Math.floor(_/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:w,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Aa=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,Ql=(e,t,r,a,i,n,s,u)=>{let d=Ee(s?1:n),c=64,f=n/d;f<c&&(c=32);let m=Math.ceil(n/d/c),g=[{type:12,data:t},{type:12,data:r},{type:12,data:a},{type:12,data:i},{type:12,data:f},{type:12,data:m}],_=Me(e.dataType,d),v=Ve(1,d),b=["type"];s&&b.push("type"),u&&b.push("type");let x=$=>{let w=Y("x",e.dataType,e.dims,d),T=[w],S=s?B("seq_lens",s.dataType,s.dims):void 0;S&&T.push(S);let I=u?B("total_sequence_length_input",u.dataType,u.dims):void 0;I&&T.push(I);let A=Ve(e.dataType),E=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${c}>;
  var<workgroup> thread_sum: array<f32, ${c}>;
  ${$.registerUniforms(E).declareVariables(...T)}
  ${$.mainStart([c,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Aa(S,I,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${c}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${v}(-3.402823e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${v}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(d){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${d}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.402823e+38f);
    for (var i = 0u; i < ${c}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${v}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${v}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(d){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${d}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${c}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${w.type.value}(${A}(1.0) / ${A}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${v}(x[offset + i]);
        x[offset + i] = ${w.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${w.type.value}(${A}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${c};${_};${d}`,inputDependencies:b},getShaderSource:x,getRunData:()=>({outputs:[],dispatchGroup:{x:Math.ceil(n/c),y:i,z:t*r},programUniforms:g})}},Jl=(e,t,r,a,i,n,s,u,d)=>{let c=s+n.kvSequenceLength,f=[n.batchSize,n.numHeads,n.sequenceLength,c],m=e>1&&a,g=n.kvNumHeads?n.kvNumHeads:n.numHeads,_=m?[n.batchSize,g,c,n.headSize]:void 0,v=n.nReps?n.nReps:1,b=n.scale===0?1/Math.sqrt(n.headSize):n.scale,x=Ee(n.headSize),$=n.headSize/x,w=12,T={x:Math.ceil(c/w),y:Math.ceil(n.sequenceLength/w),z:n.batchSize*n.numHeads},S=[{type:12,data:n.sequenceLength},{type:12,data:$},{type:12,data:c},{type:12,data:n.numHeads},{type:12,data:n.headSize},{type:1,data:b},{type:12,data:s},{type:12,data:n.kvSequenceLength},{type:12,data:v}],I=m&&a&&O.size(a.dims)>0,A=["type","type"];I&&A.push("type"),i&&A.push("type"),u&&A.push("type"),d&&A.push("type");let E=[{dims:f,dataType:t.dataType,gpuDataType:0}];m&&E.push({dims:_,dataType:t.dataType,gpuDataType:0});let D=W=>{let F=B("q",t.dataType,t.dims,x),P=B("key",r.dataType,r.dims,x),G=[F,P];if(I){let X=B("past_key",a.dataType,a.dims,x);G.push(X)}i&&G.push(B("attention_bias",i.dataType,i.dims));let U=u?B("seq_lens",u.dataType,u.dims):void 0;U&&G.push(U);let ne=d?B("total_sequence_length_input",d.dataType,d.dims):void 0;ne&&G.push(ne);let ge=Y("output",t.dataType,f),Q=[ge];m&&Q.push(Y("present_key",t.dataType,_,x));let me=Ve(1,x),_e=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${w}u;

  var<workgroup> tileQ: array<${F.type.storage}, ${w*w}>;
  var<workgroup> tileK: array<${F.type.storage}, ${w*w}>;
  ${W.registerUniforms(_e).declareVariables(...G,...Q)}
  ${W.mainStart([w,w,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${v===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${v===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Aa(U,ne,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${I&&m?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${m?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${me}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${I&&m?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${m?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${me}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(x){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${x}`)}})()};
        output[outputIdx] = ${ge.type.value} (sum * uniforms.alpha) + ${i?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${x};${i!==void 0};${a!==void 0};${e}`,inputDependencies:A},getRunData:()=>({outputs:E,dispatchGroup:T,programUniforms:S}),getShaderSource:D}},Xl=(e,t,r,a,i,n,s=void 0,u=void 0)=>{let d=n+i.kvSequenceLength,c=i.nReps?i.nReps:1,f=i.vHiddenSize*c,m=e>1&&a,g=i.kvNumHeads?i.kvNumHeads:i.numHeads,_=m?[i.batchSize,g,d,i.headSize]:void 0,v=[i.batchSize,i.sequenceLength,f],b=12,x={x:Math.ceil(i.vHeadSize/b),y:Math.ceil(i.sequenceLength/b),z:i.batchSize*i.numHeads},$=[{type:12,data:i.sequenceLength},{type:12,data:d},{type:12,data:i.vHeadSize},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:12,data:f},{type:12,data:n},{type:12,data:i.kvSequenceLength},{type:12,data:c}],w=m&&a&&O.size(a.dims)>0,T=["type","type"];w&&T.push("type"),s&&T.push("type"),u&&T.push("type");let S=[{dims:v,dataType:t.dataType,gpuDataType:0}];m&&S.push({dims:_,dataType:t.dataType,gpuDataType:0});let I=A=>{let E=B("probs",t.dataType,t.dims),D=B("v",r.dataType,r.dims),W=[E,D];w&&W.push(B("past_value",a.dataType,a.dims));let F=s?B("seq_lens",s.dataType,s.dims):void 0;s&&W.push(F);let P=u?B("total_sequence_length_input",u.dataType,u.dims):void 0;u&&W.push(P);let G=[Y("output",t.dataType,v)];m&&G.push(Y("present_value",t.dataType,_));let U=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;
  var<workgroup> tileQ: array<${E.type.value}, ${b*b}>;
  var<workgroup> tileV: array<${E.type.value}, ${b*b}>;
  ${A.registerUniforms(U).declareVariables(...W,...G)}
  ${A.mainStart([b,b,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${c===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${c===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Aa(F,P,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${w&&m?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${m?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${E.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${w&&m?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${m?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${a!==void 0};${e}`,inputDependencies:T},getRunData:()=>({outputs:S,dispatchGroup:x,programUniforms:$}),getShaderSource:I}},da=(e,t,r,a,i,n,s,u,d,c,f=void 0,m=void 0)=>{let g=Math.min(e.outputCount,1+(s?1:0)+(u?1:0)),_=g>1?c.pastSequenceLength:0,v=_+c.kvSequenceLength,b=d&&O.size(d.dims)>0?d:void 0,x=[t,r];g>1&&s&&O.size(s.dims)>0&&x.push(s),b&&x.push(b),f&&x.push(f),m&&x.push(m);let $=e.compute(Jl(g,t,r,s,b,c,_,f,m),{inputs:x,outputs:g>1?[-1,1]:[-1]})[0];e.compute(Ql($,c.batchSize,c.numHeads,_,c.sequenceLength,v,f,m),{inputs:f&&m?[$,f,m]:[$],outputs:[]});let w=[$,a];g>1&&u&&O.size(u.dims)>0&&w.push(u),f&&w.push(f),m&&w.push(m),e.compute(Xl(g,$,a,u,c,_,f,m),{inputs:w,outputs:g>1?[0,2]:[0]})},Yl=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],a=t.sequenceLength,i=t.inputHiddenSize,n=t.headSize,s=12,u={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},d=[e.inputs[0],e.inputs[1],e.inputs[2]],c=[{type:12,data:a},{type:12,data:i},{type:12,data:n},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],f=m=>{let g=Y("output_q",d[0].dataType,r),_=Y("output_k",d[0].dataType,r),v=Y("output_v",d[0].dataType,r),b=B("input",d[0].dataType,d[0].dims),x=B("weight",d[1].dataType,d[1].dims),$=B("bias",d[2].dataType,d[2].dims),w=b.type.storage,T=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${w}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${w}, ${s*s}>;
  var<workgroup> tileWeightK: array<${w}, ${s*s}>;
  var<workgroup> tileWeightV: array<${w}, ${s*s}>;
  ${m.registerUniforms(T).declareVariables(b,x,$,g,_,v)}
  ${m.mainStart([s,s,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${w}(0);
    var valueK = ${w}(0);
    var valueV = ${w}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:u,programUniforms:c}),getShaderSource:f},{inputs:d,outputs:[-1,-1,-1]})},mf=(e,t)=>{let r=Kl(e.inputs,t),[a,i,n]=Yl(e,r);return da(e,a,i,n,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),ed,td,rd,gf,t$=L(()=>{ft(),se(),he(),ze(),fe(),ed=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(a,i,n)=>{let s=i.length;if(s!==a.length)throw new Error(`${n}: num dimensions != ${s}`);i.forEach((u,d)=>{if(u!==a[d])throw new Error(`${n}: dim[${d}] do not match`)})};if(e[0].dims.length>1){let a=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,a,"Invalid input scale"),r(e[2].dims,a,"Invalid input B"),r(e[3].dims,a,"Invalid input mean"),r(e[4].dims,a,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},td=(e,t)=>{let{epsilon:r,spatial:a,format:i}=t,n=e[0].dims,s=a?Ee(n[n.length-1]):1,u=i==="NHWC"&&n.length>1?s:1,d=O.size(n)/s,c=a,f=c?n.length:n,m=B("x",e[0].dataType,e[0].dims,s),g=B("scale",e[1].dataType,e[1].dims,u),_=B("bias",e[2].dataType,e[2].dims,u),v=B("inputMean",e[3].dataType,e[3].dims,u),b=B("inputVar",e[4].dataType,e[4].dims,u),x=Y("y",e[0].dataType,f,s),$=()=>{let T="";if(a)T=`let cOffset = ${n.length===1?"0u":i==="NHWC"?`outputIndices[${n.length-1}] / ${s}`:"outputIndices[1]"};`;else if(i==="NCHW")T=`
            ${x.indicesSet("outputIndices","0","0")}
            let cOffset = ${x.indicesToOffset("outputIndices")};`;else{T=`var cIndices = ${g.type.indices}(0);
                       cIndices[0] = outputIndices[${n.length-1}];`;for(let S=1;S<g.rank;S++)T+=`cIndices[${S}] = outputIndices[${S}];`;T+=`let cOffset = ${g.indicesToOffset("cIndices")};`}return T},w=T=>`
  const epsilon = ${r};
  ${T.registerUniform("outputSize","u32").declareVariables(m,g,_,v,b,x)}
  ${T.mainStart()}
  ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${x.offsetToIndices(`global_idx * ${s}`)};
    ${$()}
    let scale = ${g.getByOffset("cOffset")};
    let bias = ${_.getByOffset("cOffset")};
    let inputMean = ${v.getByOffset("cOffset")};
    let inputVar = ${b.getByOffset("cOffset")};
    let x = ${m.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${x.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${a}_${s}`,inputDependencies:c?["rank","type","type","type","type"]:void 0},getShaderSource:w,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:c?[{type:12,data:d},...te(n)]:[{type:12,data:d}]})}},rd=e=>Te(e),gf=(e,t)=>{let{inputs:r,outputCount:a}=e,i=rd({...t,outputCount:a});if(Ce.webgpu.validateInputContent&&ed(r,i),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(td(r,i))}}),ad,id,yf,r$=L(()=>{he(),fe(),ad=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},id=e=>{let t=e[0].dims,r=e[0].dims[2],a=O.size(t)/4,i=e[0].dataType,n=B("input",i,t,4),s=B("bias",i,[r],4),u=B("residual",i,t,4),d=Y("output",i,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:c=>`
  const channels = ${r}u / 4;
  ${c.declareVariables(n,s,u,d)}

  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let value = ${n.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${u.getByOffset("global_idx")};
    ${d.setByOffset("global_idx","value")}
  }`}},yf=e=>{ad(e.inputs),e.compute(id(e.inputs))}}),nd,$e,_f,vf,bf,wf,$f,xf,kf,Tf,Sf,sd,Cf,If,Ef,zf,qr,Af,Va,Of,Rf,Nf,Bf,Df,Mf,Pf,Uf,jf,Wf,Vf,Lf,qf,Gf,Ff,Hf,Xi,Zf,Fn,Hn,Kf,Qf,Jf,od,ud,Xf,ks=L(()=>{se(),he(),ze(),fe(),nd=(e,t,r,a,i,n,s)=>{let u=Math.ceil(t/4),d="";typeof i=="string"?d=`${i}(a)`:d=i("a");let c=B("inputData",r,[u],4),f=Y("outputData",a,[u],4),m=[{name:"vec_size",type:"u32"}];return s&&m.push(...s),`
      ${e.registerUniforms(m).declareVariables(c,f)}

  ${n??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${c.getByOffset("global_idx")};
    ${f.setByOffset("global_idx",d)}
  }`},$e=(e,t,r,a,i,n=e.dataType,s,u)=>{let d=[{type:12,data:Math.ceil(O.size(e.dims)/4)}];return s&&d.push(...s),{name:t,shaderCache:{hint:i,inputDependencies:["type"]},getShaderSource:c=>nd(c,O.size(e.dims),e.dataType,n,r,a,u),getRunData:c=>({outputs:[{dims:e.dims,dataType:n}],dispatchGroup:{x:Math.ceil(O.size(c[0].dims)/64/4)},programUniforms:d})}},_f=e=>{e.compute($e(e.inputs[0],"Abs","abs"))},vf=e=>{e.compute($e(e.inputs[0],"Acos","acos"))},bf=e=>{e.compute($e(e.inputs[0],"Acosh","acosh"))},wf=e=>{e.compute($e(e.inputs[0],"Asin","asin"))},$f=e=>{e.compute($e(e.inputs[0],"Asinh","asinh"))},xf=e=>{e.compute($e(e.inputs[0],"Atan","atan"))},kf=e=>{e.compute($e(e.inputs[0],"Atanh","atanh"))},Tf=e=>Te(e),Sf=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute($e(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},sd=e=>{let t,r,a=e.length>=2&&e[1].data!==0,i=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=a?e[1].getFloat32Array()[0]:-34028234663852886e22,r=i?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=a?e[1].getUint16Array()[0]:64511,r=i?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Te({min:t,max:r})},Cf=(e,t)=>{let r=t||sd(e.inputs),a=Ve(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Clip",i=>`clamp(${i}, vec4<${a}>(uniforms.min), vec4<${a}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:a},{name:"max",type:a}]),{inputs:[0]})},If=e=>{e.compute($e(e.inputs[0],"Ceil","ceil"))},Ef=e=>{e.compute($e(e.inputs[0],"Cos","cos"))},zf=e=>{e.compute($e(e.inputs[0],"Cosh","cosh"))},qr=e=>Te(e),Af=(e,t)=>{let r=Ve(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Elu",a=>`elu_vf32(${a})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Va=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,Of=e=>{let t=Ve(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,Va(t)))},Rf=e=>{e.compute($e(e.inputs[0],"Exp","exp"))},Nf=e=>{e.compute($e(e.inputs[0],"Floor","floor"))},Bf=e=>{let t=Ve(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,Va(t)))},Df=(e,t)=>{let r=Ve(e.inputs[0].dataType);e.compute($e(e.inputs[0],"LeakyRelu",a=>`select(leaky_relu_alpha_ * ${a}, ${a}, ${a} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},Mf=e=>{e.compute($e(e.inputs[0],"Not",t=>`!${t}`))},Pf=e=>{e.compute($e(e.inputs[0],"Neg",t=>`-${t}`))},Uf=e=>{e.compute($e(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},jf=e=>{let t=Ve(e.inputs[0].dataType);e.compute($e(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},Wf=e=>{e.compute($e(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Vf=e=>Te(e),Lf=(e,t)=>{let r=Ve(e.inputs[0].dataType);e.compute($e(e.inputs[0],"HardSigmoid",a=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${a} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},qf=e=>{e.compute($e(e.inputs[0],"Sin","sin"))},Gf=e=>{e.compute($e(e.inputs[0],"Sinh","sinh"))},Ff=e=>{e.compute($e(e.inputs[0],"Sqrt","sqrt"))},Hf=e=>{e.compute($e(e.inputs[0],"Tan","tan"))},Xi=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Zf=e=>{e.compute($e(e.inputs[0],"Tanh",Xi))},Fn=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Xi("v")};
}
`,Hn=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Kf=e=>{let t=Ve(e.inputs[0].dataType);e.compute($e(e.inputs[0],"FastGelu",Hn,Fn(t),void 0,e.inputs[0].dataType))},Qf=(e,t)=>{let r=Ve(e.inputs[0].dataType);return e.compute($e(e.inputs[0],"ThresholdedRelu",a=>`select(vec4<${r}>(0.0), ${a}, ${a} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},Jf=e=>{e.compute($e(e.inputs[0],"Log","log"))},od=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,ud=e=>`quick_gelu_impl(${e})`,Xf=(e,t)=>{let r=Ve(e.inputs[0].dataType);e.compute($e(e.inputs[0],"QuickGelu",ud,od(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),ld,dd,Yf,a$=L(()=>{he(),fe(),ks(),ld=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},dd=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=B("input",e[0].dataType,e[0].dims,4),a=B("bias",e[0].dataType,[e[0].dims[2]],4),i=Y("output",e[0].dataType,t,4),n=O.size(t)/4,s=Me(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)}}),getShaderSource:u=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${u.declareVariables(r,a,i)}

  ${Va(s)}

  ${u.mainStart()}
    ${u.guardAgainstOutOfBoundsWorkgroupSizes(n)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${i.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Yf=e=>{ld(e.inputs),e.compute(dd(e.inputs))}}),cd,pd,ut,em,tm,rm,am,im,nm,sm,om,um,lm,i$=L(()=>{se(),he(),fe(),cd=(e,t,r,a,i,n,s,u,d,c,f,m)=>{let g,_;typeof u=="string"?g=_=(w,T)=>`${u}((${w}),(${T}))`:typeof u=="function"?g=_=u:(g=u.scalar,_=u.vector);let v=Y("outputData",f,a.length,4),b=B("aData",d,t.length,4),x=B("bData",c,r.length,4),$;if(i)if(n){let w=O.size(t)===1,T=O.size(r)===1,S=t.length>0&&t[t.length-1]%4===0,I=r.length>0&&r[r.length-1]%4===0;w||T?$=v.setByOffset("global_idx",_(w?`${b.type.value}(${b.getByOffset("0")}.x)`:b.getByOffset("global_idx"),T?`${x.type.value}(${x.getByOffset("0")}.x)`:x.getByOffset("global_idx"))):$=`
            let outputIndices = ${v.offsetToIndices("global_idx * 4u")};
            let offsetA = ${b.broadcastedIndicesToOffset("outputIndices",v)};
            let offsetB = ${x.broadcastedIndicesToOffset("outputIndices",v)};
            ${v.setByOffset("global_idx",_(s||S?b.getByOffset("offsetA / 4u"):`${b.type.value}(${b.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||I?x.getByOffset("offsetB / 4u"):`${x.type.value}(${x.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else $=v.setByOffset("global_idx",_(b.getByOffset("global_idx"),x.getByOffset("global_idx")));else{if(!n)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let w=(T,S,I="")=>{let A=`aData[indexA${S}][componentA${S}]`,E=`bData[indexB${S}][componentB${S}]`;return`
            let outputIndices${S} = ${v.offsetToIndices(`global_idx * 4u + ${S}u`)};
            let offsetA${S} = ${b.broadcastedIndicesToOffset(`outputIndices${S}`,v)};
            let offsetB${S} = ${x.broadcastedIndicesToOffset(`outputIndices${S}`,v)};
            let indexA${S} = offsetA${S} / 4u;
            let indexB${S} = offsetB${S} / 4u;
            let componentA${S} = offsetA${S} % 4u;
            let componentB${S} = offsetB${S} % 4u;
            ${T}[${S}] = ${I}(${g(A,E)});
          `};f===9?$=`
            var data = vec4<u32>(0);
            ${w("data",0,"u32")}
            ${w("data",1,"u32")}
            ${w("data",2,"u32")}
            ${w("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:$=`
            ${w("outputData[global_idx]",0)}
            ${w("outputData[global_idx]",1)}
            ${w("outputData[global_idx]",2)}
            ${w("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(b,x,v)}

        ${m??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${$}
      }`},pd=(e,t,r,a,i,n,s=r.dataType)=>{let u=r.dims.map(b=>Number(b)??1),d=a.dims.map(b=>Number(b)??1),c=!O.areEqual(u,d),f=u,m=O.size(u),g=!1,_=!1,v=[c];if(c){let b=mr.calcShape(u,d,!1);if(!b)throw new Error("Can't perform binary op on the given tensors");f=b.slice(),m=O.size(f);let x=O.size(u)===1,$=O.size(d)===1,w=u.length>0&&u[u.length-1]%4===0,T=d.length>0&&d[d.length-1]%4===0;v.push(x),v.push($),v.push(w),v.push(T);let S=1;for(let I=1;I<f.length;I++){let A=u[u.length-I],E=d[d.length-I];if(A===E)S*=A;else break}S%4===0?(_=!0,g=!0):(x||$||w||T)&&(g=!0)}else g=!0;return v.push(g),{name:e,shaderCache:{hint:t+v.map(b=>b.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:b=>cd(b,u,d,f,g,c,_,i,r.dataType,a.dataType,s,n),getRunData:()=>({outputs:[{dims:f,dataType:s}],dispatchGroup:{x:Math.ceil(m/64/4)},programUniforms:[{type:12,data:Math.ceil(O.size(f)/4)},...te(u,d,f)]})}},ut=(e,t,r,a,i,n)=>{e.compute(pd(t,i??"",e.inputs[0],e.inputs[1],r,a,n))},em=e=>{ut(e,"Add",(t,r)=>`${t}+${r}`)},tm=e=>{ut(e,"Div",(t,r)=>`${t}/${r}`)},rm=e=>{ut(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},am=e=>{ut(e,"Mul",(t,r)=>`${t}*${r}`)},im=e=>{let t=B("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;ut(e,"Pow",{scalar:(r,a)=>`pow_custom(${r},${a})`,vector:(r,a)=>`pow_vector_custom(${r},${a})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},nm=e=>{ut(e,"Sub",(t,r)=>`${t}-${r}`)},sm=e=>{ut(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},om=e=>{ut(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},um=e=>{ut(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},lm=e=>{ut(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),hd,fd,md,gd,dm,cm,n$=L(()=>{se(),he(),ze(),fe(),hd=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,a=e[r],i=a.dataType,n=a.dims.length;e.forEach((s,u)=>{if(u!==r){if(s.dataType!==i)throw new Error("input tensors should be one type");if(s.dims.length!==n)throw new Error("input tensors should have the same shape");s.dims.forEach((d,c)=>{if(c!==t&&d!==a.dims[c])throw new Error("non concat dimensions must match")})}})},fd=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,md=(e,t)=>{let r=e.length,a=[];for(let i=0;i<r;++i){let n=t.setByOffset("global_idx",e[i].getByIndices("indices"));r===1?a.push(n):i===0?a.push(`if (inputIndex == ${i}u) { ${n} }`):i===r-1?a.push(`else { ${n} }`):a.push(`else if (inputIndex == ${i}) { ${n} }`)}return a.join(`
`)},gd=(e,t,r,a)=>{let i=O.size(r),n=new Array(e.length),s=new Array(e.length),u=0,d=[],c=[],f=[{type:12,data:i}];for(let b=0;b<e.length;++b)u+=e[b].dims[t],n[b]=u,c.push(e[b].dims.length),s[b]=B(`input${b}`,a,c[b]),d.push("rank"),f.push({type:12,data:n[b]});for(let b=0;b<e.length;++b)f.push(...te(e[b].dims));f.push(...te(r));let m=Y("output",a,r.length),g=m.indicesGet("indices",t),_=Array.from(Array(n.length).keys()).map(b=>`uniforms.sizeInConcatAxis${b}`).join(","),v=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let x=0;x<e.length;x++)b.registerUniform(`sizeInConcatAxis${x}`,"u32");return b.declareVariables(...s,m)})()}

  ${fd(n.length,_)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${m.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${g});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${n.length}u>(${_});
      ${g} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${md(s,m)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:r,dataType:a}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:f}),getShaderSource:v}},dm=(e,t)=>{let r=e.inputs,a=r[0].dims,i=O.normalizeAxis(t.axis,a.length);hd(r,i);let n=a.slice();n[i]=r.reduce((u,d)=>u+(d.dims.length>i?d.dims[i]:0),0);let s=r.filter(u=>O.size(u.dims)>0);e.compute(gd(s,i,n,r[0].dataType),{inputs:s})},cm=e=>Te({axis:e.axis})}),Yt,er,tr,Ts,ar=L(()=>{se(),he(),Yt=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},er=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},tr=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Ts=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[r,a]=e?.activation_params||[.2,.5];return{activation:t,alpha:r,beta:a}}else if(t==="Clip"){let[r,a]=e?.activation_params||[jh,Wh];return{activation:t,clipMax:a,clipMin:r}}else if(t==="LeakyRelu"){let[r]=e?.activation_params||[.01];return{activation:t,alpha:r}}return{activation:t}}}),Ue,pm,Ss=L(()=>{Ue=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},pm=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),hm,s$=L(()=>{hm=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Fr,Cs,Is=L(()=>{se(),he(),fe(),ar(),Fr=(e,t,r,a,i)=>{let n=a-r;return`
      ${Array.from({length:r}).map((s,u)=>`
      if (${ee(t.shape,u,t.rank)} != 1) {
        ${t.indicesSet(e,u,ee(i,u+n,a))}
      } else {
        ${t.indicesSet(e,u,0)}
      }`).join("")}
`},Cs=(e,t,r,a,i=!1,n)=>{let s=e[0].dims,u=e[1].dims,d=s[s.length-2],c=u[u.length-1],f=s[s.length-1],m=Ee(c),g=Ee(f),_=Ee(d),v=O.size(r)/m/_,b=e.length>2,x=a?a.slice(0,-2):r.slice(0,-2),$=[O.size(x),d,c],w=[{type:12,data:v},{type:12,data:d},{type:12,data:c},{type:12,data:f}];er(t,w),w.push(...te(x,s,u)),b&&w.push(...te(e[2].dims)),w.push(...te($));let T=S=>{let I=ws("batch_dims",e[0].dataType,x.length),A=B("a",e[0].dataType,s.length,g),E=B("b",e[1].dataType,u.length,m),D=Y("output",e[0].dataType,$.length,m),W=Me(D.type.tensor),F=Yt(t,D.type.value,W),P=[A,E],G="";if(b){let ge=i?m:1;P.push(B("bias",e[2].dataType,e[2].dims.length,ge)),G=`${i?`value += bias[col / ${ge}];`:`value += ${D.type.value}(bias[row + i]);`}`}let U=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];tr(t,U);let ne=()=>{let ge=`var a_data: ${A.type.value};`;for(let Q=0;Q<g;Q++)ge+=`
              let b_data${Q} = b[(b_offset + (k + ${Q}) * uniforms.N + col) / ${m}];`;for(let Q=0;Q<_;Q++){ge+=`a_data = a[(a_offset + (row + ${Q}) * uniforms.K + k) / ${g}];`;for(let me=0;me<g;me++)ge+=`
            values[${Q}] = fma(${E.type.value}(a_data${g===1?"":`[${me}]`}), b_data${me}, values[${Q}]);
`}return ge};return`
  ${S.registerUniforms(U).registerInternalVariables(I).declareVariables(...P,D)}
  ${S.mainStart()}
    ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${m})) * ${m};
    var index1 = global_idx / (uniforms.N / ${m});
    let stride1 = uniforms.M / ${_};
    let row = (index1 % stride1) * ${_};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${I.offsetToIndices("batch")};`}

    var a_indices: ${A.type.indices};
    ${Fr("a_indices",A,A.rank-2,I.rank,"batch_indices")}
    ${A.indicesSet("a_indices",A.rank-2,0)}
    ${A.indicesSet("a_indices",A.rank-1,0)}
    let a_offset = ${A.indicesToOffset("a_indices")};

    var b_indices: ${E.type.indices};
    ${Fr("b_indices",E,E.rank-2,I.rank,"batch_indices")}
    ${E.indicesSet("b_indices",E.rank-2,0)}
    ${E.indicesSet("b_indices",E.rank-1,0)}
    let b_offset = ${E.indicesToOffset("b_indices")};
    var values: array<${D.type.value}, ${_}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${g}) {
      ${ne()}
    }
    for (var i = 0u; i < ${_}u; i++) {
      var value = values[i];
      ${G}
      ${F}
      let cur_indices = ${D.type.indices}(batch, row + i, col);
      let offset = ${D.indicesToOffset("cur_indices")};
      ${D.setByOffset(`offset / ${m}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${m};${g};${_};${i}`,inputDependencies:b?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(v/64)},programUniforms:w}),getShaderSource:T}}}),yd,_d,Zn,Yi,vd,Kn,bd,ai,Es=L(()=>{se(),he(),fe(),ar(),Is(),Ss(),yd=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,_d=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Zn=(e,t,r="f32",a,i=!1,n=32,s=!1,u=32)=>{let d=t[1]*e[1],c=t[0]*e[0],f=i?d:n,m=i?n:d,g=f/t[0],_=n/t[1];if(!((i&&g===4&&e[1]===4||!i&&(g===3||g===4))&&f%t[0]===0&&n%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${i} is true, innerElementSize ${g} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${g} must be 3 or 4.
  tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}. tileInner ${n} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${g}<${r}>, ${f/g}>, ${m}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${c/e[0]}>, ${n}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${g};
const tileInner = ${n};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s?"0":"i32(globalId.z)"};
  ${a?`let batchIndices = ${a.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${d};

  let num_tiles = ${s?`${Math.ceil(u/n)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s?`i32(globalId.z) * ${u}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${_};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${yd(i,a)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${_}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${a?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${g===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${_d(i,g)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Yi=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,vd=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Kn=(e,t,r="f32",a,i=!1,n=32,s=!1,u=32,d=!1)=>{let c=e[1]*t[1],f=e[0]*t[0],m=i?c:n,g=i?n:c;if(!(g%t[1]===0&&m%t[0]===0&&n%t[1]===0))throw new Error(`tileAHight ${g} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${m} must be divisible by workgroupSize[0]${t[0]}, tileInner ${n} must be divisible by workgroupSize[1]${t[1]}`);let _=g/t[1],v=m/t[0],b=n/t[1],x=d?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${c};
    let globalColStart = i32(workgroupId.x) * ${f};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${g}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${m}; inputCol = inputCol + ${t[0]}) {
          ${Yi(i,a)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${n}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${a?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${i?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${c};

let tileRowA = i32(localId.y) * ${_};
let tileColA = i32(localId.x) * ${v};
let tileRowB = i32(localId.y) * ${b};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${_}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${v}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Yi(i,a)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${b}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${a?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${vd(i)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${m}>, ${g}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${f}>, ${n}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${n};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s?"0":"i32(globalId.z)"};
    ${a?`let batchIndices = ${a.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${s?`${Math.ceil(u/n)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s?`i32(globalId.z) * ${u}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${x}
  }
`},bd=(e,t,r,a,i=!1)=>{let[n,s,u,d]=a,c=Me(a[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${n.type.indices}) -> ${Ue(e,c)} {
      var value = ${Ue(e,c)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${Fr("aIndices",s,s.rank-2,n.rank,"batchIndices")}
        ${s.indicesSet("aIndices",s.rank-2,"u32(row)")}
        ${s.indicesSet("aIndices",s.rank-1,"u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${n.type.indices}) -> ${Ue(e,c)} {
      var value = ${Ue(e,c)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${u.type.indices};
        ${Fr("bIndices",u,u.rank-2,n.rank,"batchIndices")}
        ${u.indicesSet("bIndices",u.rank-2,"u32(row)")}
        ${u.indicesSet("bIndices",u.rank-1,"u32(colIn)")}
        value = ${u.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Ue(e,c)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${i?"bias[colIn]":`${Ue(e,c)}(bias[row])`};`:""}
        ${r}
        ${d.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},ai=(e,t,r,a,i=!1,n)=>{let s=e[0].dims,u=e[1].dims,d=s.slice(0,-2),c=u.slice(0,-2),f=a?a.slice(0,-2):r.slice(0,-2),m=O.size(f),g=s[s.length-2],_=s[s.length-1],v=u[u.length-1],b=_%4===0&&v%4===0,x=g<=8?[4,1,1]:[4,4,1],$=[8,8,1],w=[Math.ceil(v/$[0]/x[0]),Math.ceil(g/$[1]/x[1]),Math.ceil(m/$[2]/x[2])],T=b?4:1,S=[...d,g,_/T],I=S.length,A=[...c,_,v/T],E=A.length,D=[m,g,v/T],W=[{type:6,data:g},{type:6,data:v},{type:6,data:_}];er(t,W),W.push(...te(f,S,A));let F=["rank","rank"],P=e.length>2;P&&(W.push(...te(e[2].dims)),F.push("rank")),W.push(...te(D));let G=U=>{let ne=f.length,ge=ws("batchDims",e[0].dataType,ne,1),Q=Me(e[0].dataType),me=B("a",e[0].dataType,I,T),_e=B("b",e[1].dataType,E,T),X=Y("result",e[0].dataType,D.length,T),be=[me,_e];if(P){let Ae=i?T:1;be.push(B("bias",e[2].dataType,e[2].dims.length,Ae))}let j=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];tr(t,j);let H=Me(X.type.tensor),N=Yt(t,X.type.value,H),ie=bd(T,P,N,[ge,me,_e,X],i);return`
  ${U.registerUniforms(j).registerInternalVariables(ge).declareVariables(...be,X)}
  ${ie}
  ${b?Zn(x,$,Q,ge):Kn(x,$,Q,ge)}
                   `};return{name:"MatMul",shaderCache:{hint:`${x};${t.activation};${b};${i}`,inputDependencies:F},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:w[0],y:w[1],z:w[2]},programUniforms:W}),getShaderSource:G}}}),wd,fm,o$=L(()=>{se(),It(),fe(),ar(),Ss(),s$(),Es(),wd=(e,t,r,a,i=!1,n,s=4,u=4,d=4,c="f32")=>{let f=W=>{switch(W){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${c}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${W} is not supported.`)}},m=W=>{switch(W){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${W} is not supported.`)}},g=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,_=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,v=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",b=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",x=e?"row":"col",$=e?"col":"row",w=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${x} / outWidth;
    let outCol = ${x} % outWidth;

    let WRow = ${$} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${$} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${$} % inChannels;
    var resData = ${Ue(s,c)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${v} && xCol >= 0 && xCol < ${b}) {
      ${g}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${f(s)}
    }
    return resData;`,T=e?t&&a?`
    let col = colIn * ${s};
    ${w}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${w}
    }
    return ${Ue(s,c)}(0.0);`:a&&r?`
    let col = colIn * ${s};
    ${w}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${w}
    }
    return ${Ue(s,c)}(0.0);`,S=e?a&&r?m(u):`
    let col = colIn * ${u};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${m(u)}
    }
    return ${Ue(u,c)}(0.0);`:`
    let col = colIn * ${u};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${m(u)}
    }
    return ${Ue(u,c)}(0.0);`,I=Ue(d,c),A=Ue(e?s:u,c),E=Ue(e?u:s,c),D=Yt(n,I,c);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${A} {
      ${e?T:S}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${E} {
      ${e?S:T}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${I}) {
      let col = colIn * ${d};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${_}
      ${pm(i)}
      ${D}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},fm=(e,t,r,a,i,n,s,u,d)=>{let c=t.format==="NHWC",f=c?e[0].dims[3]:e[0].dims[1],m=r[0],g=c?r[2]:r[3],_=c?r[1]:r[2],v=c?r[3]:r[1],b=c&&(f%4===0||f%3===0)&&v%4===0,x=c?v:g*_,$=c?g*_:v,w=[8,8,1],T=a<=8?[4,1,1]:[4,4,1],S=[Math.ceil(x/w[0]/T[0]),Math.ceil($/w[1]/T[1]),Math.ceil(m/w[2]/T[2])];we("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${S}`);let I=b?c&&f%4!==0?3:4:1,A=w[1]*T[1],E=w[0]*T[0],D=Math.max(w[0]*I,w[1]),W=a%A===0,F=i%E===0,P=n%D===0,G=b?[I,4,4]:[1,1,1],U=[{type:6,data:a},{type:6,data:i},{type:6,data:n},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];er(t,U),U.push(...te(e[0].dims,e[1].dims));let ne=["rank","rank"];s&&(U.push(...te(e[2].dims)),ne.push("rank")),U.push(...te(r));let ge=Q=>{let me=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];tr(t,me);let _e=b?4:1,X=Me(e[0].dataType),be=`
      fn setOutputAtIndex(flatIndex : i32, value : ${b?`vec4<${X}>`:X}) {
        result[flatIndex] = ${b?`vec4<${X}>`:X}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${b?`vec4<${X}>`:X}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${b?"/ 4":""}, value);
      }`,j=B("x",e[0].dataType,e[0].dims.length,I===3?1:I),H=B("w",e[1].dataType,e[1].dims.length,_e),N=[j,H],ie=Y("result",e[0].dataType,r.length,_e);if(s){let Ae=B("bias",e[2].dataType,e[2].dims.length,_e);N.push(Ae),be+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${b?`vec4<${X}>`:X} {
          return bias[coords.${c?"w":"y"}${b?"/ 4":""}];
        }`}return`
        ${hm("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${Q.registerUniforms(me).declareVariables(...N,ie)}
        ${be}
        ${wd(c,W,F,P,s,t,G[0],G[1],G[2],X)}
        ${b?Zn(T,w,X,void 0,!c,D):Kn(T,w,X,void 0,!c,D,!1,void 0,u)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${I};${b};${W};${F};${P};${A};${E};${D}`,inputDependencies:ne},getRunData:()=>({outputs:[{dims:d?d(r):r,dataType:e[0].dataType}],dispatchGroup:{x:S[0],y:S[1],z:S[2]},programUniforms:U}),getShaderSource:ge}}}),$d,en,Rr,xd,tn,kd,mm,gm,u$=L(()=>{se(),It(),he(),fe(),ar(),Ss(),$d=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},en=e=>typeof e=="number"?[e,e,e]:e,Rr=(e,t)=>t<=1?e:e+(e-1)*(t-1),xd=(e,t,r,a=1)=>{let i=Rr(t,a);return Math.floor((e[0]*(r-1)-r+i)/2)},tn=(e,t,r,a,i)=>{i==null&&(i=xd(e,t[0],a[0]));let n=[0,0,0,r];for(let s=0;s<3;s++)e[s]+2*i>=t[s]&&(n[s]=Math.trunc((e[s]-t[s]+2*i)/a[s]+1));return n},kd=(e,t,r,a,i,n,s,u,d,c)=>{let f,m,g,_;if(e==="VALID"&&(e=0),typeof e=="number"){f={top:e,bottom:e,left:e,right:e,front:e,back:e};let v=tn([t,r,a,1],[u,d,c],1,[i,n,s],e);m=v[0],g=v[1],_=v[2]}else if(Array.isArray(e)){if(!e.every((b,x,$)=>b===$[0]))throw Error(`Unsupported padding parameter: ${e}`);f={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let v=tn([t,r,a,1],[u,d,c],1,[i,n,s],e[0]);m=v[0],g=v[1],_=v[2]}else if(e==="SAME_UPPER"){m=Math.ceil(t/i),g=Math.ceil(r/n),_=Math.ceil(a/s);let v=(m-1)*i+u-t,b=(g-1)*n+d-r,x=(_-1)*s+c-a,$=Math.floor(v/2),w=v-$,T=Math.floor(b/2),S=b-T,I=Math.floor(x/2),A=x-I;f={top:T,bottom:S,left:I,right:A,front:$,back:w}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:f,outDepth:m,outHeight:g,outWidth:_}},mm=(e,t,r,a,i,n=!1,s="channelsLast")=>{let u,d,c,f,m;if(s==="channelsLast")[u,d,c,f,m]=e;else if(s==="channelsFirst")[u,m,d,c,f]=e;else throw new Error(`Unknown dataFormat ${s}`);let[g,,_,v,b]=t,[x,$,w]=en(r),[T,S,I]=en(a),A=Rr(_,T),E=Rr(v,S),D=Rr(b,I),{padInfo:W,outDepth:F,outHeight:P,outWidth:G}=kd(i,d,c,f,x,$,w,A,E,D),U=n?g*m:g,ne=[0,0,0,0,0];return s==="channelsFirst"?ne=[u,U,F,P,G]:s==="channelsLast"&&(ne=[u,F,P,G,U]),{batchSize:u,dataFormat:s,inDepth:d,inHeight:c,inWidth:f,inChannels:m,outDepth:F,outHeight:P,outWidth:G,outChannels:U,padInfo:W,strideDepth:x,strideHeight:$,strideWidth:w,filterDepth:_,filterHeight:v,filterWidth:b,effectiveFilterDepth:A,effectiveFilterHeight:E,effectiveFilterWidth:D,dilationDepth:T,dilationHeight:S,dilationWidth:I,inShape:e,outShape:ne,filterShape:t}},gm=(e,t,r,a,i,n)=>{let s=n==="channelsLast";s?e[0].dims[3]:e[0].dims[1];let u=[64,1,1],d={x:r.map((x,$)=>$)},c=[Math.ceil($d(d.x.map(x=>r[x]))/u[0]),1,1];we("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${c}`);let f=1,m=O.size(r),g=[{type:12,data:m},{type:12,data:a},{type:12,data:i},{type:12,data:t.strides},{type:12,data:t.dilations}];er(t,g),g.push(...te(e[0].dims,e[1].dims));let _=["rank","rank"],v=e.length===3;v&&(g.push(...te(e[2].dims)),_.push("rank")),g.push(...te(r));let b=x=>{let $=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:a.length},{name:"pads",type:"u32",length:i.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];tr(t,$);let w=1,T=Me(e[0].dataType),S=B("x",e[0].dataType,e[0].dims.length,f),I=B("W",e[1].dataType,e[1].dims.length,w),A=[S,I],E=Y("result",e[0].dataType,r.length,w),D="";if(v){let P=B("bias",e[2].dataType,e[2].dims.length,w);A.push(P),D+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${T} {
          return bias[${s?ee("coords",4,5):ee("coords",1,5)}];
        }`}let W=Ue(f,T),F=Yt(t,W,T);return`
            ${D}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${S.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${I.getByIndices("aIndices")};
            }
          ${x.registerUniforms($).declareVariables(...A,E)}
          ${x.mainStart()}
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${E.offsetToIndices("global_idx")};
              let batch = ${ee("coords",0,S.rank)};
              let d2 = ${s?ee("coords",S.rank-1,S.rank):ee("coords",1,S.rank)};
              let xFRCCorner = vec3<u32>(${s?ee("coords",1,S.rank):ee("coords",2,S.rank)},
              ${s?ee("coords",2,S.rank):ee("coords",3,S.rank)},
              ${s?ee("coords",3,S.rank):ee("coords",4,S.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s?ee("uniforms.x_shape",1,S.rank):ee("uniforms.x_shape",2,S.rank)};
              let xShapeZ = ${s?ee("uniforms.x_shape",2,S.rank):ee("uniforms.x_shape",3,S.rank)};
              let xShapeW = ${s?ee("uniforms.x_shape",3,S.rank):ee("uniforms.x_shape",4,S.rank)};
              let xShapeU = ${s?ee("uniforms.x_shape",4,S.rank):ee("uniforms.x_shape",1,S.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${v?"value = value + getBiasByOutputCoords(coords)":""};
              ${F}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${f};${v}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:c[0],y:c[1],z:c[2]},programUniforms:g}),getShaderSource:b}}}),ym,_m,l$=L(()=>{se(),he(),fe(),ar(),ym=(e,t,r,a)=>{let i=e.length>2,n=i?"value += b[output_channel];":"",s=e[0].dims,u=e[1].dims,d=t.format==="NHWC",c=d?r[3]:r[1],f=c/t.group,m=d&&f>=4?Ee(c):1,g=O.size(r)/m,_=[{type:12,data:g},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:f}];er(t,_),_.push(...te(s,[u[0],u[1],u[2],u[3]/m]));let v=i?["rank","rank","rank"]:["rank","rank"];_.push(...te([r[0],r[1],r[2],r[3]/m]));let b=x=>{let $=Y("output",e[0].dataType,r.length,m),w=Me($.type.tensor),T=Yt(t,$.type.value,w),S=B("x",e[0].dataType,s.length),I=B("w",e[1].dataType,u.length,m),A=[S,I];i&&A.push(B("b",e[2].dataType,e[2].dims,m));let E=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];tr(t,E);let D=d?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${S.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${I.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${S.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${I.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${x.registerUniforms(E).declareVariables(...A,$)}

  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${$.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${d?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${d?1:2}], outputIndices[${d?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${m} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${d?2:1}];

    var value: ${$.type.value} = ${$.type.value}(0);
    ${D}
    ${n}
    ${T}
    ${$.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${m}`,inputDependencies:v},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:_}),getShaderSource:b}},_m=(e,t,r,a)=>{let i=e.length>2,n=Ee(r[3]),s=Ee(r[2]),u=O.size(r)/n/s,d=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/n],c=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/n],f=[r[0],r[1],r[2],r[3]/n],m=[{type:12,data:u},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];er(t,m),m.push(...te(d,c,f));let g=(s-1)*t.strides[1]+c[1],_=v=>{let b=Y("output",e[0].dataType,f.length,n),x=Me(b.type.tensor),$=Yt(t,b.type.value,x),w=B("x",e[0].dataType,d.length,n),T=B("w",e[1].dataType,c.length,n),S=[w,T];i&&S.push(B("b",e[2].dataType,e[2].dims,n));let I=i?"value += b[output_channel];":"",A=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return tr(t,A),`
  ${v.registerUniforms(A).declareVariables(...S,b)}
  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${w.type.value}, ${g}>;
    var values: array<${b.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${c[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${g}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${w.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${w.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${c[1]}; w_width++) {
          let w_val = ${T.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${I}
      ${$}
      ${b.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${n};${s};${g};${c[0]};${c[1]}`,inputDependencies:i?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:m}),getShaderSource:_}}}),Td,Oa,Sd,Ra,Qn,rn,Cd,Id,Jn,d$=L(()=>{he(),o$(),u$(),Es(),l$(),ar(),Is(),jt(),Td=(e,t,r,a,i,n)=>{let s=e[0],u=e.slice(n?1:2,n?3:4),d=u.length,c=t[0],f=t.slice(2).map((g,_)=>g+(g-1)*(r[_]-1)),m=u.map((g,_)=>g+a[_]+a[_+d]).map((g,_)=>Math.floor((g-f[_]+i[_])/i[_]));return m.splice(0,0,s),m.splice(n?3:1,0,c),m},Oa=[2,3,1,0],Sd=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[1]*t.group;if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let i=e[0].dims.length-2;if(t.dilations.length!==i)throw new Error(`dilations should be ${i}D`);if(t.strides.length!==i)throw new Error(`strides should be ${i}D`);if(t.pads.length!==i*2)throw new Error(`pads should be ${i*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},Ra=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let n=2;n<t[1].dims.length;++n)r[n-2]===0&&(r[n-2]=t[1].dims[n]);let a=e.pads.slice();ti.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,a,e.format==="NHWC",e.autoPad);let i=Object.assign({},e);return Object.assign(i,{kernelShape:r,pads:a}),i},Qn=e=>{let t=Ts(e),r=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],i=e.dilations,n=e.group,s=e.kernel_shape,u=e.pads,d=e.strides,c=e.w_is_const();return{autoPad:a,format:r,dilations:i,group:n,kernelShape:s,pads:u,strides:d,wIsConst:c,...t,cacheKey:`${e.format};${t.activation};`}},rn=(e,t,r,a)=>{let i=r.format==="NHWC",n=Td(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,i);if(r.group!==1){let A=[t[0]];if(i){let E=e.kernelCustomData.wT??e.compute(Qe(t[1],Oa),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=E),A.push(E)}else A.push(t[1]);t.length===3&&A.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&i&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(_m(A,r,n,a),{inputs:A}):e.compute(ym(A,r,n,a),{inputs:A});return}let s=t.length===3,u=t[0].dims[i?1:2],d=t[0].dims[i?2:3],c=t[0].dims[i?3:1],f=t[1].dims[2],m=t[1].dims[3],g=n[i?1:2],_=n[i?2:3],v=n[i?3:1],b=i&&f===u&&m===d&&r.pads[0]===0&&r.pads[1]===0;if(b||f===1&&m===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let A=n[0],E,D,W,F=[];if(i){let U=e.kernelCustomData.wT??e.compute(Qe(t[1],Oa),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=U),b){let ne=u*d*c;E=t[0].reshape([1,A,ne]),D=U.reshape([1,ne,v]),W=[1,A,v]}else E=t[0].reshape([A,u*d,c]),D=U.reshape([1,c,v]),W=[A,g*_,v];F.push(E),F.push(D)}else E=t[0].reshape([A,c,u*d]),D=t[1].reshape([1,v,c]),W=[A,v,g*_],F.push(D),F.push(E);s&&F.push(t[2]);let P=W[2],G=F[0].dims[F[0].dims.length-1];P<8&&G<8?e.compute(Cs(F,r,n,W,i,a),{inputs:F}):e.compute(ai(F,r,n,W,i,a),{inputs:F});return}let x=!0,$=e.kernelCustomData.wT??e.compute(Qe(t[1],Oa),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=$);let w=[t[0],$];s&&w.push(t[2]);let T=i?g*_:v,S=i?v:g*_,I=f*m*c;e.compute(fm(w,r,n,T,S,I,s,x,a),{inputs:w})},Cd=(e,t)=>{let r=t.format==="NHWC",a=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let i=[0,t.pads[0],0,t.pads[1]],n=[1].concat(t.strides),s=[1].concat(t.dilations),u=[1].concat(t.kernelShape),d=Ra({...t,pads:i,strides:n,dilations:s,kernelShape:u},a);rn(e,a,d,c=>r?[c[0],c[2],c[3]]:[c[0],c[1],c[3]])},Id=(e,t,r)=>{let a=r.format==="NHWC"?"channelsLast":"channelsFirst",i=Ra(r,t),n=r.autoPad==="NOTSET"?r.pads:r.autoPad,s=mm(t[0].dims,t[1].dims,r.strides,r.dilations,n,!1,a);e.compute(gm(t,i,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],a))},Jn=(e,t)=>{if(Sd(e.inputs,t),e.inputs[0].dims.length===3)Cd(e,t);else if(e.inputs[0].dims.length===5)Id(e,e.inputs,t);else{let r=Ra(t,e.inputs);rn(e,e.inputs,r)}}}),vm,c$=L(()=>{se(),It(),he(),fe(),vm=(e,t,r)=>{let a=e.length>2,i=t.outputShape,n=t.format==="NHWC",s=t.group,u=e[1].dims,d=u[2]/s,c=u[3],f=n?Ee(d):1,m=n?Ee(c):1,g=n?c===1?f:m:1,_=O.size(i)/m,v=[Math.ceil(_/64),1,1];we("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${v}`);let b=["rank","rank"],x=[t.strides[0],t.strides[1]],$=[t.kernelShape[n?1:2],t.kernelShape[n?2:3]],w=[t.dilations[0],t.dilations[1]],T=[$[0]+(t.dilations[0]<=1?0:(t.kernelShape[n?1:2]-1)*(t.dilations[0]-1)),$[1]+(t.dilations[1]<=1?0:(t.kernelShape[n?2:3]-1)*(t.dilations[1]-1))],S=[T[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),T[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],I=[{type:12,data:_},{type:12,data:x},{type:12,data:$},{type:12,data:w},{type:12,data:T},{type:6,data:S},{type:12,data:d},{type:12,data:c},...te(e[0].dims,e[1].dims)];a&&(I.push(...te(e[2].dims)),b.push("rank")),I.push(...te(i));let A=E=>{let D=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:x.length},{name:"filter_dims",type:"u32",length:$.length},{name:"dilations",type:"u32",length:$.length},{name:"effective_filter_dims",type:"u32",length:T.length},{name:"pads",type:"i32",length:S.length},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],W=Me(e[0].dataType),F=n?1:2,P=n?2:3,G=n?3:1,U=B("W",e[1].dataType,e[1].dims.length,g),ne=B("Dy",e[0].dataType,e[0].dims.length,f),ge=[ne,U];a&&ge.push(B("bias",e[2].dataType,[i[G]].length,m));let Q=Y("result",e[0].dataType,i.length,m),me=()=>{let X="";if(f===1)X+=`
        let w_offset = ${U.indicesToOffset(`${U.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
        let wValue = ${U.getByOffset(`w_offset / ${g}`)};
        dotProd = dotProd + xValue * wValue;`;else if(c===1)X+=`
          let wValue = ${U.getByOffset(`${U.indicesToOffset(`${U.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)} / ${g}`)};
          dotProd = dotProd + dot(xValue, wValue);`;else for(let be=0;be<f;be++)X+=`
            let wValue${be} = ${U.getByOffset(`${U.indicesToOffset(`${U.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${be}, wOutChannel)`)} / ${g}`)};
            dotProd = dotProd + xValue[${be}] * wValue${be};`;return X},_e=`
            let outputIndices = ${Q.offsetToIndices(`global_idx * ${m}`)};
            let batch = ${Q.indicesGet("outputIndices",0)};
            let d1 = ${Q.indicesGet("outputIndices",G)};
            let r = ${Q.indicesGet("outputIndices",F)};
            let c = ${Q.indicesGet("outputIndices",P)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${Q.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${W}(dyRCorner) + ${W}(wR)) / ${W}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${W}(uniforms.Dy_shape[${F}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }

              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${W}(dyCCorner) + ${W}(wC)) / ${W}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${W}(uniforms.Dy_shape[${P}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group; d2 = d2 + ${f}) {
                  let xValue = ${n?ne.getByOffset(`${ne.indicesToOffset(`${ne.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f}`):ne.get("batch","inputChannel","idyR","idyC")};
                  ${me()}
                  inputChannel = inputChannel + ${f};
                }
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${a?` + bias[d1 / ${m}]`:""};
            ${Q.setByOffset("global_idx","value")};
          `;return`
    ${E.registerUniforms(D).declareVariables(...ge,Q)}
      ${E.mainStart()}
      ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${_e}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${f}${g}${m}${c===1}`,inputDependencies:b},getRunData:()=>({dispatchGroup:{x:v[0],y:v[1],z:v[2]},outputs:[{dims:r?r(i):i,dataType:e[0].dataType}],programUniforms:I}),getShaderSource:A}}}),Ed,zd,Ad,an,bm,Od,nn,Rd,wm,p$=L(()=>{c$(),ar(),jt(),Ed=(e,t,r,a,i,n)=>(e-1)*t+r+(a-1)*i+1-n,zd=(e,t,r,a,i)=>{let n=Math.floor(e/2);t==="SAME_UPPER"?(r[a]=n,r[i]=e-n):t==="SAME_LOWER"&&(r[a]=e-n,r[i]=n)},Ad=(e,t,r,a,i,n,s,u,d,c)=>{let f=e.length-2,m=c.length===0;d.length<f&&d.push(...Array(f-d.length).fill(0));let g=e[0],_=t[u?3:1]*i;for(let v=0,b=e.length-f-(u?1:0);v<f;++v,++b){let x=e[b],$=m?x*s[v]:c[v],w=Ed(x,s[v],n[v],t[b],r[v],$);zd(w,a,n,v,v+f),m&&c.push(s[v]*(x-1)+d[v]+(t[b]-1)*r[v]+1-n[v]-n[v+f])}c.splice(0,0,g),c.splice(u?3:1,0,_)},an=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((m,g)=>m*g,1)===0){r.length=0;for(let m=2;m<t[1].dims.length;++m)r.push(t[1].dims[m])}let a=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(a?3:1,0,t[1].dims[1]);let i=e.pads.slice(),n=e.outputShape.slice(),s=e.outputPadding.slice(),u=t[0].dims,d=e.dilations.slice();if(d.reduce((m,g)=>m+g,0)===0){let m=t[0].dims.length-2;d=new Array(m).fill(1)}let c=e.strides.slice();if(c.reduce((m,g)=>m+g,0)===0){let m=t[0].dims.length-2;c=new Array(m).fill(1)}Ad(u,r,d,e.autoPad,e.group,i,c,a,s,n);let f=Object.assign({},e);return Object.assign(f,{kernelShape:r,pads:i,outputPadding:s,outputShape:n,dilations:d,strides:c}),f},bm=e=>{let t=Ts(e),r=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],i=e.dilations,n=e.group,s=e.kernelShape,u=e.pads,d=e.strides,c=e.wIsConst(),f=e.outputPadding,m=e.outputShape;return{autoPad:a,format:r,dilations:i,group:n,kernelShape:s,outputPadding:f,outputShape:m,pads:u,strides:d,wIsConst:c,...t,cacheKey:`${e.format};${t.activation};`}},Od=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[0];if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let i=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==i))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.reduce((s,u)=>s+u,0)>0&&t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.reduce((s,u)=>s+u,0)>0&&t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.reduce((s,u)=>s+u,0)>0&&t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.outputPadding.length!==n&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${n}D`);if(t.kernelShape.reduce((s,u)=>s+u,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},nn=(e,t,r,a)=>{let i=e.kernelCustomData.wT??e.compute(Qe(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=i);let n=[t[0],i];t.length===3&&n.push(t[2]),e.compute(vm(n,r,a),{inputs:n})},Rd=(e,t)=>{let r=t.format==="NHWC",a=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let i=t.kernelShape;(i.length===0||i[0]===0)&&(i=[e.inputs[1].dims[2]]);let n=t.dilations;(n.length===0||n[0]===0)&&(n=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let u=t.pads;u.length===0&&(u=[0,0]),u=[0,u[0],0,u[1]],s=[1].concat(s),n=[1].concat(n),i=[1].concat(i);let d=t.outputPadding;d=[0].concat(d);let c=an({...t,pads:u,strides:s,dilations:n,kernelShape:i,outputPadding:d},a);nn(e,a,c,f=>r?[f[0],f[2],f[3]]:[f[0],f[1],f[3]])},wm=(e,t)=>{if(Od(e.inputs,t),e.inputs[0].dims.length===3)Rd(e,t);else{let r=an(t,e.inputs);nn(e,e.inputs,r)}}}),Nd,$m,xm,h$=L(()=>{se(),he(),ze(),fe(),Nd=(e,t,r,a)=>{let i=O.size(t),n=t.length,s=B("input",e,n),u=Y("output",e,n),d=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),c=O.normalizeAxis(d,n),f=m=>{let g=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,_=ee("uniforms.input_shape","uniforms.axis",n),v=a.reverse?g+(a.exclusive?" + 1":""):"0",b=a.reverse?_:g+(a.exclusive?"":" + 1");return`
                ${m.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,u)}
                ${m.mainStart()}
                  ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${u.offsetToIndices("global_idx")};
                  var sum = ${u.type.value}(0);
                  let first : i32 = ${v};
                  let last : i32 = ${b};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${u.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:a.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},{type:12,data:c},...te(t,t)]}),getShaderSource:f}},$m=(e,t)=>{let r=e.inputs[0].dims,a=e.inputs[0].dataType,i=e.inputs[1];e.compute(Nd(a,r,i,t),{inputs:[0]})},xm=e=>{let t=e.exclusive===1,r=e.reverse===1;return Te({exclusive:t,reverse:r})}}),Bd,Dd,Md,km,Tm,f$=L(()=>{se(),he(),ze(),fe(),Bd=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Dd=(e,t,r,a)=>{let i=[];i.push(`fn perm(i: ${a.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let n=0;n<t;++n)i.push(r.indicesSet("a",e[n],`i[${n}]`));return i.push("return a;}"),i.join(`
`)},Md=(e,t)=>{let r,a,i,n,s,u,d=t.format==="NHWC",c=t.blocksize,f=t.mode==="DCR";d?([r,a,i,n]=e.dims,s=f?[r,a,i,c,c,n/c**2]:[r,a,i,n/c**2,c,c],u=f?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,a,i,n]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=f?[r,c,c,n/c**2,a,i]:[r,n/c**2,c,c,a,i],u=f?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let m=e.reshape(s),g=m.dims.length,_=e.dataType,v=B("a",_,g),b=Y("output",_,g),x=$=>`
  ${$.registerUniform("output_size","u32").declareVariables(v,b)}

  ${Dd(u,g,v,b)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${b.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${b.setByOffset("global_idx",v.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:$=>{let w=d?[r,a*c,i*c,n/c**2]:[r,n/c**2,a*c,i*c],T=O.size(w),S=m.dims,I=O.sortBasedOnPerm(S,u);return{outputs:[{dims:w,dataType:$[0].dataType}],dispatchGroup:{x:Math.ceil(T/64)},programUniforms:[{type:12,data:T},...te(S,I)]}},getShaderSource:x}},km=(e,t)=>{Bd(e.inputs),e.compute(Md(e.inputs[0],t))},Tm=e=>Te({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Na,Nr,sn,Pd,Ud,jd,Wd,on,Vd,Sm,Cm,m$=L(()=>{se(),he(),ze(),fe(),Na="[a-zA-Z]|\\.\\.\\.",Nr="("+Na+")+",sn="^"+Nr+"$",Pd="("+Nr+",)*"+Nr,Ud="^"+Pd+"$",jd=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},Wd=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,a]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(Ud)))throw new Error("Invalid LHS term");if(r.split(",").forEach((i,n)=>{let s=e[n].dims.slice();if(!i.match(RegExp(sn)))throw new Error("Invalid LHS term");let u=this.processTerm(i,!0,s,n);this.lhs.push(u)}),a==="")a+=[...this.symbolToInfo.entries()].filter(([i,n])=>n.count===1||i==="...").map(([i])=>i).join("");else if(!a.match(RegExp(Nr)))throw new Error("Invalid RHS");a.match(RegExp(Na,"g"))?.forEach(i=>{if(i==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let n=this.symbolToInfo.get(i);if(n===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(n.dimValue)}}),this.rhs=this.processTerm(a,!1,this.outputDims)}addSymbol(e,t,r){let a=this.symbolToInfo.get(e);if(a!==void 0){if(a.dimValue!==t&&a.count!==1)throw new Error("Dimension mismatch");a.count++,a.inputIndices.push(r)}else a={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,a)}processTerm(e,t,r,a=-1){let i=r.length,n=!1,s=[],u=0;if(!e.match(RegExp(sn))&&!t&&e!=="")throw new Error("Invalid LHS term");let d=e.match(RegExp(Na,"g")),c=new jd(a);return d?.forEach((f,m)=>{if(f==="..."){if(n)throw new Error("Only one ellipsis is allowed per input term");n=!0;let g=i-d.length+1;if(g<0)throw new Error("Ellipsis out of bounds");if(s=r.slice(u,u+g),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let _=0;_<s.length;_++){let v=String.fromCharCode(48+_);c.addSymbol(v,m+_),this.addSymbol(v,r[u++],a)}}else c.addSymbol(f,m+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(f,r[u++],a)}),c}},on=e=>e+"_max",Vd=(e,t,r,a)=>{let i=e.map(c=>c.length).map((c,f)=>B(`input${f}`,t,c)),n=O.size(a),s=Y("output",t,a.length),u=[...r.symbolToInfo.keys()].filter(c=>!r.rhs.symbolToIndices.has(c)),d=c=>{let f=[],m="var prod = 1.0;",g="var sum = 0.0;",_="sum += prod;",v=[],b=[],x=[],$=[],w=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((S,I)=>{if(r.rhs.symbolToIndices.has(I)){let A=r.rhs.symbolToIndices.get(I)?.[0];A!==void 0&&r.lhs.forEach((E,D)=>{if(S.inputIndices.includes(D)){let W=E.symbolToIndices.get(I);if(W===void 0)throw new Error("Invalid symbol error");W.forEach(F=>{f.push(`${i[D].indicesSet(`input${D}Indices`,F,s.indicesGet("outputIndices",A))}`)})}})}else r.lhs.forEach((A,E)=>{if(S.inputIndices.includes(E)){let D=A.symbolToIndices.get(I);if(D===void 0)throw new Error("Invalid symbol error");D.forEach(W=>{v.push(`${i[E].indicesSet(`input${E}Indices`,W,`${I}`)}`)}),$.push(`prod *= ${i[E].getByIndices(`input${E}Indices`)};`)}}),b.push(`for(var ${I}: u32 = 0; ${I} < uniforms.${on(I)}; ${I}++) {`),x.push("}")});let T=w?[...f,`let sum = ${i.map((S,I)=>S.getByIndices(`input${I}Indices`)).join(" * ")};`]:[...f,g,...b,...v,m,...$,_,...x];return`
            ${c.registerUniforms(u.map(S=>({name:`${on(S)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...i,s)}

            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${i.map((S,I)=>`var input${I}Indices: ${i[I].type.indices};`).join(`
`)}
            ${T.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let c=u.filter(m=>r.symbolToInfo.has(m)).map(m=>({type:12,data:r.symbolToInfo.get(m)?.dimValue||0}));c.push({type:12,data:n});let f=e.map((m,g)=>[...te(m)]).reduce((m,g)=>m.concat(g),c);return f.push(...te(a)),{outputs:[{dims:a,dataType:t}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:f}},getShaderSource:d}},Sm=(e,t)=>{let r=new Wd(e.inputs,t.equation),a=r.outputDims,i=e.inputs.map((n,s)=>n.dims);e.compute(Vd(i,e.inputs[0].dataType,r,a))},Cm=e=>{let t=e.equation.replace(/\s+/g,"");return Te({equation:t})}}),Ld,un,qd,Gd,Im,g$=L(()=>{se(),he(),fe(),Ld=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),a=r.length<t.length?0:r.length-t.length,i=t.length<r.length?0:t.length-r.length;for(;a<r.length&&i<t.length;++a,++i)if(r[a]!==t[i]&&r[a]!==1&&t[i]!==1)throw new Error("Expand requires shape to be broadcastable to input")},un=(e,t)=>{let r=e.length-t.length,a=[];for(let i=0;i<r;++i)a.push(e[i]);for(let i=0;i<t.length;++i)a.push(t[i]===1?e[i+r]:t[i]);return a},qd=(e,t)=>e.length>t.length?un(e,t):un(t,e),Gd=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),a=qd(t,r),i=e[0].dataType,n=i===9||O.size(t)===1,s=i===9||t.length>0&&t[t.length-1]%4===0?4:1,u=n||a.length>0&&a[a.length-1]%4===0?4:1,d=Math.ceil(O.size(a)/u),c=m=>{let g=B("input",i,t.length,s),_=Y("output",i,a.length,u),v;if(i===9){let b=(x,$,w="")=>`
          let outputIndices${$} = ${_.offsetToIndices(`outputOffset + ${$}u`)};
          let offset${$} = ${g.broadcastedIndicesToOffset(`outputIndices${$}`,_)};
          let index${$} = offset${$} / 4u;
          let component${$} = offset${$} % 4u;
          ${x}[${$}] = ${w}(${g.getByOffset(`index${$}`)}[component${$}]);
        `;v=`
        let outputOffset = global_idx * ${u};
        var data = vec4<u32>(0);
        ${b("data",0,"u32")}
        ${b("data",1,"u32")}
        ${b("data",2,"u32")}
        ${b("data",3,"u32")}
        ${_.setByOffset("global_idx","data")}
      }`}else v=`
        let outputIndices = ${_.offsetToIndices(`global_idx * ${u}`)};
        let inputOffset = ${g.broadcastedIndicesToOffset("outputIndices",_)};
        let data = ${_.type.value}(${g.getByOffset(`inputOffset / ${s}`)});
        ${_.setByOffset("global_idx","data")}
      }`;return`
    ${m.registerUniform("vec_size","u32").declareVariables(g,_)}
    ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${v}`},f=[{type:12,data:d},...te(t,a)];return{name:"Expand",shaderCache:{hint:`${a.length};${s}${u}`,inputDependencies:["rank"]},getShaderSource:c,getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:f})}},Im=e=>{Ld(e.inputs),e.compute(Gd(e.inputs),{inputs:[0]})}}),Fd,Em,y$=L(()=>{se(),he(),fe(),ks(),Fd=e=>{let t=e[0].dataType,r=O.size(e[0].dims),a=O.size(e[1].dims),i=a%4===0,n=s=>{let u=B("x",t,[1],4),d=B("bias",t,[1],4),c=Y("y",t,[1],4),f=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],m=_=>`
      let bias${_}_offset: u32 = (global_idx * 4 + ${_}) % uniforms.bias_size;
      let bias${_} = ${d.getByOffset(`bias${_}_offset / 4`)}[bias${_}_offset % 4];`,g=i?`
      let bias = ${d.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${m(0)}${m(1)}${m(2)}${m(3)}
      let bias = ${u.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(f).declareVariables(u,d,c)}

    ${Fn(Ve(t))}

    ${s.mainStart(gr)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${u.getByOffset("global_idx")};
      ${g}
      let x_in = x + bias;
      ${c.setByOffset("global_idx",Hn("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${i}`,inputDependencies:["type","type"]},getShaderSource:n,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:a}],dispatchGroup:{x:Math.ceil(r/gr/4)}})}},Em=e=>{e.inputs.length<2||O.size(e.inputs[1].dims)===0?Kf(e):e.compute(Fd(e.inputs))}}),Hd,Zd,zm,Am,_$=L(()=>{se(),he(),ze(),fe(),Hd=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Zd=(e,t)=>{let r=e[0].dims,a=e[1].dims,i=r.length,n=O.normalizeAxis(t.axis,i),s=r.slice(0);s.splice(n,1,...a);let u=r[n],d=e[0].dataType===9?4:1,c=Math.ceil(O.size(s)/d),f=[{type:12,data:c},{type:6,data:u},{type:12,data:n},...te(e[0].dims,e[1].dims,s)],m=g=>{let _=B("data",e[0].dataType,e[0].dims.length,d),v=B("inputIndices",e[1].dataType,e[1].dims.length),b=Y("output",e[0].dataType,s.length,d),x=w=>{let T=a.length,S=`var indicesIndices${w}  = ${v.type.indices}(0);`;for(let I=0;I<T;I++)S+=`${T>1?`indicesIndices${w}[${I}]`:`indicesIndices${w}`} = ${s.length>1?`outputIndices${w}[uniforms.axis + ${I}]`:`outputIndices${w}`};`;S+=`
          var idx${w} = ${v.getByIndices(`indicesIndices${w}`)};
          if (idx${w} < 0) {
            idx${w} = idx${w} + uniforms.axisDimLimit;
          }
          var dataIndices${w} : ${_.type.indices};
        `;for(let I=0,A=0;I<i;I++)I===n?(S+=`${i>1?`dataIndices${w}[${I}]`:`dataIndices${w}`} = u32(idx${w});`,A+=T):(S+=`${i>1?`dataIndices${w}[${I}]`:`dataIndices${w}`} = ${s.length>1?`outputIndices${w}[${A}]`:`outputIndices${w}`};`,A++);return S},$;if(e[0].dataType===9){let w=(T,S,I="")=>`
          let outputIndices${S} = ${b.offsetToIndices(`outputOffset + ${S}u`)};
          ${x(S)};
          let offset${S} = ${_.indicesToOffset(`dataIndices${S}`)};
          let index${S} = offset${S} / 4u;
          let component${S} = offset${S} % 4u;
          ${T}[${S}] = ${I}(${_.getByOffset(`index${S}`)}[component${S}]);
        `;$=`
        let outputOffset = global_idx * ${d};
        var value = vec4<u32>(0);
        ${w("value",0,"u32")}
        ${w("value",1,"u32")}
        ${w("value",2,"u32")}
        ${w("value",3,"u32")}
        ${b.setByOffset("global_idx","value")}
      `}else $=`
      let outputIndices = ${b.offsetToIndices("global_idx")};
      ${x("")};
      let value = ${_.getByIndices("dataIndices")};
      ${b.setByOffset("global_idx","value")};
      `;return`
      ${g.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(_,v,b)}
      ${g.mainStart()}
        ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${$}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:f}),getShaderSource:m}},zm=e=>Te({axis:e.axis}),Am=(e,t)=>{let r=e.inputs;Hd(r),e.compute(Zd(e.inputs,t))}}),Kd,Om,Rm,v$=L(()=>{se(),he(),fe(),Kd=(e,t,r,a,i,n,s,u,d)=>{let c=[{type:12,data:n},{type:12,data:a},{type:12,data:i},{type:12,data:r},{type:12,data:s},{type:12,data:u},{type:12,data:d}],f=[n];c.push(...te(t.dims,f));let m=g=>{let _=B("indices_data",t.dataType,t.dims.length),v=Y("input_slice_offsets_data",12,1,1),b=[_,v],x=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:i.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${g.registerUniforms(x).declareVariables(...b)}
  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${i.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${i.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:c}),getShaderSource:m},{inputs:[t],outputs:[-1]})[0]},Om=(e,t)=>{let r=e.inputs,a=r[0].dims,i=r[0].dataType,n=r[1].dims,s=n[n.length-1],u=O.sizeToDimension(n,n.length-1),d=O.sizeFromDimension(a,t.batchDims+s),c=O.sizeToDimension(a,t.batchDims),f=O.sizeFromDimension(a,t.batchDims),m=u/c,g=new Array(s),_=d;for(let S=0;S<s;++S)g[s-1-S]=_,_*=a[t.batchDims+s-1-S];let v=Kd(e,r[1],g,t.batchDims,a,u,m,f,s),b=t.batchDims+s;if(b>a.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let x=n.slice(0,-1).concat(a.slice(b)),$=O.size(x),w=[{type:12,data:$},{type:12,data:d},...te(r[0].dims,v.dims,x)],T=S=>{let I=B("data",r[0].dataType,r[0].dims.length),A=B("slice_offsets",12,v.dims.length),E=Y("output",r[0].dataType,x.length);return`
          ${S.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(I,A,E)}
            ${S.mainStart()}
            ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:x,dataType:i}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:w}),getShaderSource:T},{inputs:[r[0],v]})},Rm=e=>({batchDims:e.batch_dims,cacheKey:""})}),Qd,Jd,Nm,Bm,b$=L(()=>{se(),he(),ze(),fe(),Qd=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=O.normalizeAxis(t.quantizeAxis,e[0].dims.length),a=t.blockSize,i=e[0],n=e[2],s=e.length===4?e[3]:void 0;if(n.dims.length!==i.dims.length||!i.dims.map((u,d)=>d===r?Math.ceil(u/a)===n.dims[d]:u===n.dims[d]).reduce((u,d)=>u&&d,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==i.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==n.dims.length||!s.dims.map((u,d)=>u===n.dims[d]).reduce((u,d)=>u&&d,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},Jd=(e,t)=>{let r=e[0].dims,a=e[1].dims,i=r.length,n=O.normalizeAxis(t.gatherAxis,i),s=O.normalizeAxis(t.quantizeAxis,i),u=r.slice(0);u.splice(n,1,...a);let d=O.size(u),c=e[2].dataType,f=e[0].dataType===22,m=[{type:12,data:d},{type:12,data:s},{type:12,data:n},{type:12,data:t.blockSize},...te(...e.map((_,v)=>_.dims),u)],g=_=>{let v=B("data",e[0].dataType,e[0].dims.length),b=B("inputIndices",e[1].dataType,e[1].dims.length),x=B("scales",e[2].dataType,e[2].dims.length),$=e.length>3?B("zeroPoint",e[3].dataType,e[3].dims.length):void 0,w=Y("output",c,u.length),T=[v,b,x];$&&T.push($);let S=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${_.registerUniforms(S).declareVariables(...T,w)}
        ${_.mainStart()}
        let output_indices = ${w.offsetToIndices("global_idx")};
        var indices_indices = ${b.type.indices}(0);
        ${a.length>1?`
          for (var i: u32 = 0; i < ${a.length}; i++) {
            let index = ${w.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${b.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${w.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${v.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${w.indicesGet("output_indices","i")};
          ${v.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${b.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[n]};
        }
        ${v.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${u.length}; i++) {
          let index = ${w.indicesGet("output_indices",`i + ${a.length} - 1`)};
          ${v.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${v.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${v.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${x.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${x.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${x.getByIndices("scale_indices")};
        ${$?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${$.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${$.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Ve(c)}(quantized_data - zero_point) * scale;
        ${w.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((_,v)=>v!==1).map(_=>_.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(_,v)=>"rank")},getRunData:()=>({outputs:[{dims:u,dataType:c}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:m}),getShaderSource:g}},Nm=(e,t)=>{let r=e.inputs;Qd(r,t),e.compute(Jd(e.inputs,t))},Bm=e=>Te({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Xd,Yd,Dm,Mm,w$=L(()=>{se(),he(),ze(),fe(),Xd=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Yd=(e,t)=>{let r=e[0].dims,a=e[0].dataType,i=r.length,n=e[1].dims,s=e[1].dataType,u=O.normalizeAxis(t.axis,i),d=r[u],c=n.slice(0),f=O.size(c),m=B("input",a,i),g=B("indicesInput",s,n.length),_=Y("output",a,c.length),v=[{type:12,data:f},{type:6,data:d},{type:12,data:u}];return v.push(...te(r,n,c)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:c,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:v}),getShaderSource:b=>`
      ${b.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(m,g,_)}
      ${b.mainStart()}
      ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${_.offsetToIndices("global_idx")};

      var idx = ${g.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${m.type.indices}(outputIndices);
      ${m.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${m.getByIndices("inputIndices")};

      ${_.setByOffset("global_idx","value")};
  }`}},Dm=e=>Te({axis:e.axis}),Mm=(e,t)=>{let r=e.inputs;Xd(r),e.compute(Yd(e.inputs,t))}}),ec,tc,Pm,Um,$$=L(()=>{se(),he(),fe(),ec=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},tc=(e,t)=>{let r=e[0].dims.slice(),a=e[1].dims.slice(),[i,n,s]=Uh.getShapeOfGemmResult(r,t.transA,a,t.transB,e.length===3?e[2].dims:void 0),u=[i,n];if(!u)throw new Error("Can't use gemm on the given tensors");let d=16,c=Math.ceil(n/d),f=Math.ceil(i/d),m=!0,g=O.size(u),_=[{type:12,data:m?c:g},{type:12,data:i},{type:12,data:n},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],v=["type","type"];e.length===3&&(_.push(...te(e[2].dims)),v.push("rank")),_.push(...te(u));let b=$=>{let w="";t.transA&&t.transB?w="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?w="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?w="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(w="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let T=t.alpha===1?"":"value *= uniforms.alpha;",S=B("a",e[0].dataType,e[0].dims),I=B("b",e[1].dataType,e[1].dims),A=S.type.value,E=null,D=[S,I];e.length===3&&(E=B("c",e[2].dataType,e[2].dims.length),D.push(E));let W=Y("output",e[0].dataType,u.length);D.push(W);let F=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${$.registerUniforms(F).declareVariables(...D)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${A}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${w}
    }

    ${T}
    ${E!=null?`let cOffset = ${E.broadcastedIndicesToOffset("vec2(m, n)",W)}; value += ${A}(uniforms.beta) * ${E.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},x=$=>{let w=B("a",e[0].dataType,e[0].dims),T=B("b",e[1].dataType,e[1].dims),S=null,I=[w,T];e.length===3&&(S=B("c",e[2].dataType,e[2].dims.length),I.push(S));let A=Y("output",e[0].dataType,u.length);I.push(A);let E=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],D="",W="";t.transA&&t.transB?(W=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,D="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(W=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,D="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(W=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,D="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(W=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,D="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let F=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${$.registerUniforms(E).declareVariables(...I)}
  var<workgroup> tile_a: array<array<${w.type.storage}, ${d}>, ${d}>;
  var<workgroup> tile_b: array<array<${T.type.storage}, ${d}>, ${d}>;
  ${$.mainStart([d,d,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${d};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${d};
    let num_tiles = (uniforms.K - 1) / ${d} + 1;
    var k_start = 0u;
    var value = ${A.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${W}
      k_start = k_start + ${d};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${d}; k++) {
        ${D}
      }
      workgroupBarrier();
    }

    ${F}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${S!=null?`let cOffset = ${S.broadcastedIndicesToOffset("vec2(m, n)",A)}; value += ${A.type.value}(uniforms.beta) * ${S.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return m?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:v},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:c*f},programUniforms:_}),getShaderSource:x}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:v},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:_}),getShaderSource:b}},Pm=e=>{let t=e.transA,r=e.transB,a=e.alpha,i=e.beta;return{transA:t,transB:r,alpha:a,beta:i,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},Um=(e,t)=>{ec(e.inputs),e.compute(tc(e.inputs,t))}}),_t,kt,Vt,Lt,rc,ac,ic,nc,sc,oc,uc,lc,jm,Wm,x$=L(()=>{se(),he(),ze(),fe(),[_t,kt,Vt,Lt]=[0,1,2,3],rc=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},ac=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,ic=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,nc=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,sc=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,oc=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${_t}] = batch;
     indices[${kt}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Vt}] = u32(r);
            indices[${Lt}] = u32(c);
          }
        `;case"border":return`
          indices[${Vt}] = u32(clamp(r, 0, H - 1));
          indices[${Lt}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Vt}] = gs_reflect(r, border[1], border[3]);
          indices[${Lt}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,uc=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${_t}], indices[${kt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${_t}], indices[${kt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${_t}], indices[${kt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${_t}], indices[${kt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${_t}], indices[${kt}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${_t}], indices[${kt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,lc=(e,t)=>{let r=B("x",e[0].dataType,e[0].dims.length),a=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],i=B("grid",e[1].dataType,a.length,2),n=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(n=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[_t,kt,Vt,Lt]=[0,3,1,2]);let s=Y("output",e[0].dataType,n.length),u=r.type.value,d=O.size(n),c=[{type:12,data:d},...te(e[0].dims,a,n)],f=m=>`
  ${m.registerUniform("output_size","u32").declareVariables(r,i,s)}
  ${ac}
  ${ic(u)}
  ${nc(t)}
  ${sc(t)}
  ${oc(r,u,t)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Vt}]);
      let W_in = i32(uniforms.x_shape[${Lt}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${s.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${_t}], indices[${Vt}], indices[${Lt}]);
      let nxy = ${i.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${uc(s,u,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:m=>{let g=O.size(n);return{outputs:[{dims:n,dataType:m[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:c}},getShaderSource:f}},jm=(e,t)=>{rc(e.inputs),e.compute(lc(e.inputs,t))},Wm=e=>Te({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Le,dc,Vm,ln,cc,Gr,Lm,qm=L(()=>{se(),he(),ze(),bs(),xs(),fe(),jt(),Le=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,dc=(e,t)=>{let r=e[0],a=Le(e,1),i=Le(e,2),n=Le(e,3),s=Le(e,4),u=Le(e,5),d=Le(e,6),c=Le(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let f=r.dims[0],m=r.dims[1],g=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],_=m,v=0,b=0,x=Math.floor(g/t.numHeads);if(d&&c&&O.size(d.dims)&&O.size(c.dims)){if(d.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(d.dims[0]!==f||d.dims[1]!==t.numHeads||d.dims[3]!==x)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(c.dims[0]!==f||c.dims[1]!==t.numHeads||c.dims[3]!==x)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[2]!==c.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(c.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');v=d.dims[2],b=d.dims[2]}else if(d&&O.size(d.dims)||c&&O.size(c.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $;if(a&&O.size(a.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(a.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');$=2,_=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==x)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');$=5,_=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==x)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');$=0,_=a.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}if(n&&O.size(n.dims)>0){if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(a&&a.dims.length===5&&a.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let w=v+_,T=0;if(s&&O.size(s.dims)>0){T=8;let E=s.dims;throw E.length===1?E[0]===f?T=1:E[0]===3*f+2&&(T=3):E.length===2&&E[0]===f&&E[1]===w&&(T=5),T===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let S=!1,I=g;if(i&&O.size(i.dims)>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(_!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');I=i.dims[2]}else{if(_!==i.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');I=i.dims[1]*i.dims[3],S=!0}}let A=!1;if(s&&O.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(u&&O.size(u.dims)>0){if(u.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(u.dims[0]!==f||u.dims[1]!==t.numHeads||u.dims[2]!==m||u.dims[3]!==w)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:f,sequenceLength:m,pastSequenceLength:v,kvSequenceLength:_,totalSequenceLength:w,maxSequenceLength:b,inputHiddenSize:0,hiddenSize:g,vHiddenSize:I,headSize:x,vHeadSize:Math.floor(I/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:T,scale:t.scale,broadcastResPosBias:A,passPastInKv:S,qkvFormat:$}},Vm=e=>Te({...e}),ln=Te({perm:[0,2,1,3]}),cc=(e,t,r,a,i,n,s)=>{let u=[a,i,n],d=O.size(u),c=[{type:12,data:d},{type:12,data:s},{type:12,data:n}],f=m=>{let g=Y("qkv_with_bias",t.dataType,u),_=B("qkv",t.dataType,u),v=B("bias",r.dataType,u),b=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${m.registerUniforms(b).declareVariables(_,v,g)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:u,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:c}),getShaderSource:f},{inputs:[t,r],outputs:[-1]})[0]},Gr=(e,t,r,a,i,n,s,u)=>{let d=n;if(s&&O.size(s.dims)>0){if(a===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return d=cc(e,n,s,t,a,r*i,u),d=d.reshape([t,a,r,i]),r===1||a===1?d:e.compute(Qe(d,ln.perm),{inputs:[d],outputs:[-1]})[0]}else return n.dims.length===3&&(d=n.reshape([t,a,r,i])),r===1||a===1?d:e.compute(Qe(d,ln.perm),{inputs:[d],outputs:[-1]})[0]},Lm=(e,t)=>{let r=dc(e.inputs,t),a=e.inputs[0],i=Le(e.inputs,1),n=Le(e.inputs,2),s=Le(e.inputs,3),u=Le(e.inputs,4),d=Le(e.inputs,5),c=Le(e.inputs,6),f=Le(e.inputs,7);if(a.dims.length===5)throw new Error("Packed QKV is not implemented");if(i?.dims.length===5)throw new Error("Packed KV is not implemented");let m=i&&n&&i.dims.length===4&&n.dims.length===4,g=Gr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,a,s,0);if(m)return da(e,g,i,n,u,void 0,c,f,d,r);if(!i||!n)throw new Error("key and value must be provided");let _=Gr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,i,s,r.hiddenSize),v=Gr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,n,s,2*r.hiddenSize);da(e,g,_,v,u,void 0,c,f,d,r)}}),pc,hc,fc,mc,Xn,Gm,Fm,Hm=L(()=>{se(),he(),ze(),fe(),pc=e=>{if(!e||e.length<1)throw new Error("too few inputs")},hc=(e,t)=>{let r=[],a=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),a=r.length),Te({numOutputs:a,axis:t.axis,splitSizes:r})},fc=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${ee("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,mc=e=>{let t=e.length,r=[];for(let a=0;a<t;++a){let i=e[a].setByIndices("indices","input[global_idx]");t===1?r.push(i):a===0?r.push(`if (output_number == ${a}u) { ${i} }`):a===t-1?r.push(`else { ${i} }`):r.push(`else if (output_number == ${a}) { ${i} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},Xn=(e,t)=>{let r=e[0].dims,a=O.size(r),i=e[0].dataType,n=O.normalizeAxis(t.axis,r.length),s=new Array(t.numOutputs),u=B("input",i,r.length),d=new Array(t.numOutputs),c=[],f=[],m=0,g=[{type:12,data:a}];for(let v=0;v<t.numOutputs;v++){m+=t.splitSizes[v],d[v]=m;let b=r.slice();b[n]=t.splitSizes[v],f.push(b),s[v]=Y(`output${v}`,i,b.length),c.push({dims:f[v],dataType:e[0].dataType})}g.push({type:12,data:d},...te(r,...f));let _=v=>`
  ${v.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",d.length).declareVariables(u,...s)}
  ${fc(d.length)}
  ${mc(s)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${u.offsetToIndices("global_idx")};
    var index = ${u.indicesGet("indices",n)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${ee("uniforms.size_in_split_axis","output_number - 1u",d.length)};
      ${u.indicesSet("indices",n,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:_,getRunData:()=>({outputs:c,dispatchGroup:{x:Math.ceil(a/64)},programUniforms:g})}},Gm=(e,t)=>{pc(e.inputs);let r=e.inputs.length===1?t:hc(e.inputs,t);e.compute(Xn(e.inputs,r),{inputs:[0]})},Fm=e=>{let t=e.axis,r=e.splitSizes,a=e.numOutputs<0?r.length:e.numOutputs;if(a!==r.length)throw new Error("numOutputs and splitSizes lengh must be equal");return Te({axis:t,numOutputs:a,splitSizes:r})}}),gc,yc,dn,Zm,k$=L(()=>{ze(),xs(),qm(),Hm(),jt(),gc=(e,t)=>{if(t.doRotary)throw new Error("GroupQuerryAttention do_rotary attribute is not supported");if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],a=e[1],i=e[2],n=e[3],s=e[4];if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let u=!1,d=r.dims[0],c=r.dims[1],f=r.dims.length===3?u?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],m=c,g=0,_=!a||a.dims.length===0,v=Math.floor(_?f/(t.numHeads+2*t.kvNumHeads):f/t.numHeads);_&&(f=v*t.numHeads);let b=n&&n.dims.length!==0,x=s&&s.dims.length!==0;if(b&&n.dims.length===4&&n.dims[0]===d&&n.dims[1]!==t.kvNumHeads&&n.dims[2]===t.kvNumHeads&&n.dims[3]===v)throw new Error("BSNH pastKey/pastValue is not supported");if(b&&x){if(n.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');g=n.dims[2]}else if(b||x)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $=1;if(a&&a.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(r.dims[2]%a.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');m=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==v)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');m=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==v)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');m=a.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}let w=0,T=!1,S=t.kvNumHeads?v*t.kvNumHeads:f;if(i&&i.dims.length>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(m!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');S=i.dims[2]}else{if(m!==i.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');S=i.dims[1]*i.dims[3],T=!0}}let I=e.length>4?e[5]:void 0;if(I&&I.dims.length!==1&&I.dims[0]!==d)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:d,sequenceLength:c,pastSequenceLength:g,kvSequenceLength:m,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:f,vHiddenSize:S,headSize:v,vHeadSize:Math.floor(S/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:w,scale:t.scale,broadcastResPosBias:!1,passPastInKv:T,qkvFormat:$}},yc=Te({perm:[0,2,1,3]}),dn=(e,t,r)=>{let a=t,i=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(a=t.reshape([r.batchSize,r.kvSequenceLength,i,r.headSize]),a=e.compute(Qe(a,yc.perm),{inputs:[a],outputs:[-1]})[0]),a},Zm=(e,t)=>{let r=gc(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let a=e.inputs[0],i=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,n=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,u=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,d=e.inputs.length>4?e.inputs[5]:void 0,c=e.inputs.length>5?e.inputs[6]:void 0,f=r.kvNumHeads?r.kvNumHeads:r.numHeads,m=Te({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,f*r.headSize,f*r.headSize]}),[g,_,v]=!i&&!n?e.compute(Xn([a],m),{inputs:[a],outputs:[-1,-1,-1]}):[a,i,n],b=Gr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,g,void 0,0);da(e,b,dn(e,_,r),dn(e,v,r),void 0,void 0,s,u,void 0,r,d,c)}}),cn,_c,vc,Km,T$=L(()=>{se(),he(),jt(),fe(),cn=(e,t,r,a,i,n,s,u)=>{let d=Ee(n),c=d===1?"f32":`vec${d}f`,f=d===1?"vec2f":`mat2x${d}f`,m=i*s,g=64;m===1&&(g=256);let _=[i,s,n/d],v=[i,s,2],b=["rank","type","type"],x=[];x.push(...te(_,v));let $=w=>{let T=B("x",t.dataType,3,d),S=B("scale",r.dataType,r.dims),I=B("bias",a.dataType,a.dims),A=Y("output",1,3,2),E=[T,S,I,A];return`
  var<workgroup> workgroup_shared : array<${f}, ${g}>;
  const workgroup_size = ${g}u;
  ${w.declareVariables(...E)}
  ${w.mainStart(g)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${c}(0);
    var squared_sum = ${c}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${c}(${T.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${f}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${Ut("workgroup_shared[0][0]",d)} / f32(hight * ${d});
      let squared_sum_final = ${Ut("workgroup_shared[0][1]",d)} / f32(hight * ${d});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${u}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${d};${u};${g}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:v,dataType:1}],dispatchGroup:{x:m},programUniforms:x}),getShaderSource:$},{inputs:[t,r,a],outputs:[-1]})[0]},_c=(e,t,r)=>{let a=t[0].dims,i=a,n=2,s=a[0],u=a[1],d=O.sizeFromDimension(a,n),c=Ee(d),f=O.size(i)/c,m=cn(e,t[0],t[1],t[2],s,d,u,r.epsilon),g=[s,u,d/c],_=[s,u],v=["type","none"],b=x=>{let $=B("x",t[0].dataType,g.length,c),w=B("scale_shift",1,_.length,2),T=Y("output",t[0].dataType,g.length,c),S=[$,w,T];return`
  ${x.registerUniform("output_size","u32").declareVariables(...S)}
  ${x.mainStart()}
  ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${T.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${w.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${$.getByOffset("global_idx")} * ${T.type.value}(scale_shift.x) + ${T.type.value}(scale_shift.y);
      ${T.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${c}`,inputDependencies:v},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...te(g,_,g)]}),getShaderSource:b},{inputs:[t[0],m]})},vc=(e,t,r)=>{let a=t[0].dims,i=a,n=a[0],s=a[a.length-1],u=O.sizeFromDimension(a,1)/s,d=Ee(s),c=O.size(i)/d,f=[{type:12,data:u},{type:12,data:Math.floor(s/d)}],m=["type","type"],g=!1,_=[0,a.length-1];for(let $=0;$<a.length-2;$++)g=g||a[$+1]!==1,_.push($+1);g=g&&a[a.length-1]!==1;let v=g?e.compute(Qe(e.inputs[0],_),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:a.length},($,w)=>a[_[w]])),b=cn(e,v,t[1],t[2],n,u,s,r.epsilon),x=$=>{let w=Me(t[0].dataType),T=d===1?"vec2f":`mat${d}x2f`,S=E=>{let D=E===0?"x":"y",W=d===1?"f32":`vec${d}f`;switch(d){case 1:return`${w}(${W}(scale.${D}))`;case 2:return`vec2<${w}>(${W}(scale[0].${D}, scale[1].${D}))`;case 4:return`vec4<${w}>(${W}(scale[0].${D}, scale[1].${D}, scale[2].${D}, scale[3].${D}))`;default:throw new Error(`Not supported compoents ${d}`)}},I=B("input",t[0].dataType,t[0].dims,d),A=Y("output",t[0].dataType,i,d);return`
  @group(0) @binding(0) var<storage, read> input : array<${I.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${T}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${A.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${$.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${S(0)}, ${S(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${d}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:f}),getShaderSource:x},{inputs:[t[0],b]})},Km=(e,t)=>{t.format==="NHWC"?vc(e,e.inputs,t):_c(e,e.inputs,t)}}),bc,wc,Qm,S$=L(()=>{se(),he(),fe(),bc=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},wc=(e,t,r)=>{let a=t.simplified,i=e[0].dims,n=e[1],s=!a&&e[2],u=i,d=O.normalizeAxis(t.axis,i.length),c=O.sizeToDimension(i,d),f=O.sizeFromDimension(i,d),m=O.size(n.dims),g=s?O.size(s.dims):0;if(m!==f||s&&g!==f)throw new Error(`Size of X.shape()[axis:] == ${f}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${m} and bias size of ${g}`);let _=[];for(let I=0;I<i.length;++I)I<d?_.push(i[I]):_.push(1);let v=Ee(f),b=["type","type"],x=[{type:12,data:c},{type:1,data:f},{type:12,data:Math.floor(f/v)},{type:1,data:t.epsilon}];s&&b.push("type");let $=r>1,w=r>2,T=I=>{let A=Me(e[0].dataType),E=[B("x",e[0].dataType,e[0].dims,v),B("scale",n.dataType,n.dims,v)];s&&E.push(B("bias",s.dataType,s.dims,v)),E.push(Y("output",e[0].dataType,u,v)),$&&E.push(Y("mean_data_output",1,_)),w&&E.push(Y("inv_std_output",1,_));let D=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${I.registerUniforms(D).declareVariables(...E)}
  ${I.mainStart()}
    ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Ln("f32",v)};
    var mean_square_vector = ${Ln("f32",v)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${dr(A,v,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Ut("mean_vector",v)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Ut("mean_square_vector",v)} / uniforms.norm_size ${a?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${dr(A,v,"x[j + offset]")};
      let f32scale = ${dr(A,v,"scale[j]")};
      output[j + offset] = ${E[0].type.value}((f32input ${a?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${dr(A,v,"bias[j]")}`:""}
      );
    }

    ${$?"mean_data_output[global_idx] = mean":""};
    ${w?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},S=[{dims:u,dataType:e[0].dataType}];return $&&S.push({dims:_,dataType:1}),w&&S.push({dims:_,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${v};${r};${a}`,inputDependencies:b},getRunData:()=>({outputs:S,dispatchGroup:{x:Math.ceil(c/64)},programUniforms:x}),getShaderSource:T}},Qm=(e,t)=>{bc(e.inputs),e.compute(wc(e.inputs,t,e.outputCount))}}),$c,Jm,C$=L(()=>{he(),Is(),Es(),$c=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},Jm=e=>{$c(e.inputs);let t=mr.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],a=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&a<8)e.compute(Cs(e.inputs,{activation:""},t));else{let i=t[t.length-2],n=O.size(e.inputs[0].dims.slice(0,-2)),s=O.size(e.inputs[1].dims.slice(0,-2));if(n!==1&&i===1&&s===1){let u=e.inputs[0].reshape([1,n,a]),d=e.inputs[1].reshape([1,a,r]),c=[1,n,r],f=[u,d];e.compute(ai(f,{activation:""},t,c),{inputs:f})}else e.compute(ai(e.inputs,{activation:""},t))}}}),xc,kc,Tc,Xm,Ym,I$=L(()=>{se(),he(),ze(),fe(),xc=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],a=r.dims.length;if(r.dims[a-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let i=Math.floor((t.k+t.blockSize-1)/t.blockSize),n=t.blockSize/8*t.bits,s=e[1];if(!O.areEqual(s.dims,[t.n,i,n]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let u=e[2].dims;if(O.size(u)!==t.n*i)throw new Error("scales input size error.");if(e.length===4){let d=e[3].dims,c=t.bits>4?t.n*i:t.n*Math.floor((i+1)/2);if(O.size(d)!==c)throw new Error("zeroPoints input size error.")}},kc=(e,t)=>{let r=e[0].dims,a=r.length,i=r[a-2],n=t.k,s=t.n,u=r.slice(0,a-2),d=O.size(u),c=e[1].dims[2]/4,f=e[0].dataType,m=Ee(t.k),g=Ee(c),_=Ee(s),v=u.concat([i,s]),b=i>1&&s/_%2===0?2:1,x=O.size(v)/_/b,$=64,w=[],T=[d,i,n/m],S=O.convertShape(e[1].dims).slice();S.splice(-1,1,c/g),w.push(...te(T)),w.push(...te(S)),w.push(...te(e[2].dims)),e.length===4&&w.push(...te(O.convertShape(e[3].dims)));let I=[d,i,s/_];w.push(...te(I));let A=E=>{let D=T.length,W=B("a",e[0].dataType,D,m),F=B("b",12,S.length,g),P=B("scales",e[2].dataType,e[2].dims.length),G=[W,F,P],U=e.length===4?B("zero_points",12,e[3].dims.length):void 0;U&&G.push(U);let ne=I.length,ge=Y("output",e[0].dataType,ne,_),Q=Me(e[0].dataType),me=(()=>{switch(m){case 1:return`array<${Q}, 8>`;case 2:return`mat4x2<${Q}>`;case 4:return`mat2x4<${Q}>`;default:throw new Error(`${m}-component is not supported.`)}})(),_e=()=>{let j=`
          // reuse a data
            var input_offset = ${W.indicesToOffset(`${W.type.indices}(batch, row, word_offset)`)};
            var a_data: ${me};
            for (var j: u32 = 0; j < ${8/m}; j++) {
              a_data[j] = ${W.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let H=0;H<_*b;H++)j+=`
            b_value = ${g===1?`b${H}_data`:`b${H}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${me}(${Array.from({length:4},(N,ie)=>`${Q}(b_value_lower[${ie}]), ${Q}(b_value_upper[${ie}])`).join(", ")});
            b_dequantized_values = ${m===1?`${me}(${Array.from({length:8},(N,ie)=>`(b_quantized_values[${ie}] - ${U?`zero_point${H}`:"zero_point"}) * scale${H}`).join(", ")});`:`(b_quantized_values - ${me}(${Array(8).fill(`${U?`zero_point${H}`:"zero_point"}`).join(",")})) * scale${H};`};
            workgroup_shared[local_id.x * ${b} + ${Math.floor(H/_)}]${_>1?`[${H%_}]`:""} += ${Array.from({length:8/m},(N,ie)=>`${m===1?`a_data[${ie}] * b_dequantized_values[${ie}]`:`dot(a_data[${ie}], b_dequantized_values[${ie}])`}`).join(" + ")};
          `;return j},X=()=>{let j=`
            var col_index = col * ${_};
            ${U?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${Q}(8);`}
            `;for(let H=0;H<_*b;H++)j+=`
            let scale${H} = ${P.getByOffset("col_index * nBlocksPerCol + block")};
            ${U?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${U.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${H} = ${Q}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return j},be=()=>{let j=`col_index = col * ${_};`;for(let H=0;H<_*b;H++)j+=`
            let b${H}_data = ${F.getByIndices(`${F.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return j+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${me};
            var b_dequantized_values: ${me};`,j};return`
        var<workgroup> workgroup_shared: array<${ge.type.value}, ${b*$}>;
        ${E.declareVariables(...G,ge)}
        ${E.mainStart([$,1,1])}
          let output_indices = ${ge.offsetToIndices(`(global_idx / ${$}) * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${$}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/m};
            ${X()}
            for (var word: u32 = 0; word < ${c}; word += ${g}) {
              ${be()}
              for (var i: u32 = 0; i < ${g}; i++) {
                ${_e()}
                word_offset += ${8/m};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${b}) {
            var output_value: ${ge.type.value} = ${ge.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${$}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${b};
            }
            ${ge.setByIndices(`${ge.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${m};${g};${_};${b};${$}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:v,dataType:f}],dispatchGroup:{x},programUniforms:w}),getShaderSource:A}},Tc=(e,t)=>{let r=e[0].dims,a=r.length,i=r[a-2],n=t.k,s=t.n,u=r.slice(0,a-2),d=O.size(u),c=e[1].dims[2]/4,f=e[0].dataType,m=Ee(t.k),g=Ee(c),_=u.concat([i,s]),v=128,b=s%8===0?8:s%4===0?4:1,x=v/b,$=x*g*8,w=$/m,T=$/t.blockSize,S=O.size(_)/b,I=[],A=[d,i,n/m],E=O.convertShape(e[1].dims).slice();E.splice(-1,1,c/g),I.push(...te(A)),I.push(...te(E)),I.push(...te(e[2].dims)),e.length===4&&I.push(...te(O.convertShape(e[3].dims)));let D=[d,i,s];I.push(...te(D));let W=F=>{let P=A.length,G=B("a",e[0].dataType,P,m),U=B("b",12,E.length,g),ne=B("scales",e[2].dataType,e[2].dims.length),ge=[G,U,ne],Q=e.length===4?B("zero_points",12,e[3].dims.length):void 0;Q&&ge.push(Q);let me=D.length,_e=Y("output",e[0].dataType,me),X=Me(e[0].dataType),be=()=>{switch(m){case 1:return`
          let a_data0 = vec4<${X}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${X}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${X}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${X}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${m}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${G.type.value}, ${w}>;
        var<workgroup> inter_results: array<array<${_e.type.value}, ${x}>, ${b}>;
        ${F.declareVariables(...ge,_e)}
        ${F.mainStart([x,b,1])}
          let output_indices = ${_e.offsetToIndices(`workgroup_index * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${T} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${w};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${w}; a_offset += ${v})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${G.getByIndices(`${G.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${G.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${T} + local_id.x;
            ${Q?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${Q.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${X}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${X}(8);`}
            let scale = ${ne.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${U.getByIndices(`${U.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/m};
            for (var i: u32 = 0; i < ${g}; i++) {
              ${be()}
              let b_value = ${g===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${X}>(${Array.from({length:4},(j,H)=>`${X}(b_value_lower[${H}]), ${X}(b_value_upper[${H}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${X}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(j,H)=>`${`dot(a_data${H}, b_dequantized_values[${H}])`}`).join(" + ")};
              word_offset += ${8/m};
            }
            workgroupBarrier();
          }

          if (local_idx < ${b}) {
            var output_value: ${_e.type.value} = ${_e.type.value}(0);
            for (var b = 0u; b < ${x}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${_e.setByIndices(`${_e.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${m};${g};${x};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:_,dataType:f}],dispatchGroup:{x:S},programUniforms:I}),getShaderSource:W}},Xm=(e,t)=>{xc(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Tc(e.inputs,t)):e.compute(kc(e.inputs,t))},Ym=e=>Te(e)}),Sc,Cc,Ic,Ec,zc,Ac,Oc,Rc,eg,E$=L(()=>{se(),he(),fe(),Sc=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Cc=(e,t,r)=>{let a="";for(let i=t-1;i>=0;--i)a+=`
            k = i32(${e.indicesGet("indices",i)}) - ${ee("uniforms.pads",i,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${ee("uniforms.x_shape",i,t)})) {
              break;
            }
            offset += k * i32(${ee("uniforms.x_strides",i,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${a}
            value = x[offset];
          }
      `},Ic=(e,t,r)=>{let a="";for(let i=t-1;i>=0;--i)a+=`
                k = i32(${e.indicesGet("indices",i)}) - ${ee("uniforms.pads",i,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${ee("uniforms.x_shape",i,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${ee("uniforms.x_shape",i,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${ee("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},Ec=(e,t,r)=>{let a="";for(let i=t-1;i>=0;--i)a+=`
                k = i32(${e.indicesGet("indices",i)}) - ${ee("uniforms.pads",i,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${ee("uniforms.x_shape",i,t)})) {
                  k = i32(${ee("uniforms.x_shape",i,t)}) - 1;
                }
                offset += k * i32(${ee("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},zc=(e,t,r)=>{let a="";for(let i=t-1;i>=0;--i)a+=`
                k = i32(${e.indicesGet("indices",i)}) - ${ee("uniforms.pads",i,r)};
                if (k < 0)  {
                  k += i32(${ee("uniforms.x_shape",i,t)}]);
                }
                if (k >= i32(${ee("uniforms.x_shape",i,t)})) {
                  k -= i32(${ee("uniforms.x_shape",i,t)});
                }
                offset += k * i32(${ee("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},Ac=(e,t,r)=>{switch(r.mode){case 0:return Cc(e,t,r.pads.length);case 1:return Ic(e,t,r.pads.length);case 2:return Ec(e,t,r.pads.length);case 3:return zc(e,t,r.pads.length);default:throw new Error("Invalid mode")}},Oc=(e,t)=>{let r=O.padShape(e[0].dims.slice(),t.pads),a=e[0].dims,i=O.size(r),n=[{type:12,data:i},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&n.push({type:s?e[2].dataType:1,data:t.value}),n.push(...te(e[0].dims,r));let u=["rank"],d=c=>{let f=Y("output",e[0].dataType,r.length),m=B("x",e[0].dataType,a.length),g=m.type.value,_=Ac(f,a.length,t),v=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&v.push({name:"constant_value",type:s?g:"f32"}),`
            ${c.registerUniforms(v).declareVariables(m,f)}
            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${f.offsetToIndices("global_idx")};

            var value = ${g}(0);
            ${_}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(r)/64)},programUniforms:n}),getShaderSource:d}},Rc=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),a=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,i=e[0].dims.length,n=new Int32Array(2*i).fill(0);if(e.length>=4){let u=e[3].getBigInt64Array();for(let d=0;d<u.length;d++)n[Number(u[d])]=Number(r[d]),n[Number(u[d])+i]=Number(r[d+u.length])}else r.forEach((u,d)=>n[Number(d)]=Number(u));let s=[];return n.forEach(u=>s.push(u)),{mode:t.mode,value:a,pads:s}}else return t},eg=(e,t)=>{Sc(e.inputs);let r=Rc(e.inputs,t);e.compute(Oc(e.inputs,r),{inputs:[0]})}}),Br,pn,hn,fn,mn,Nc,Bc,gn,yn,tg,rg,_n,ag,ig,vn,ng,sg,og,ug,z$=L(()=>{ft(),se(),he(),fe(),Br=e=>{if(Ce.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},pn=(e,t,r)=>{let a=t.format==="NHWC",i=e.dims.slice();a&&i.splice(1,0,i.pop());let n=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),u=t.strides.slice(),d=n?t.dilations.slice():[],c=t.pads.slice();ti.adjustPoolAttributes(r,i,s,u,d,c);let f=ti.computePoolOutputShape(r,i,u,d,s,c,t.autoPad),m=Object.assign({},t);n?Object.assign(m,{kernelShape:s,strides:u,pads:c,dilations:d,cacheKey:t.cacheKey}):Object.assign(m,{kernelShape:s,strides:u,pads:c,cacheKey:t.cacheKey});let g=f.slice();return g.push(g.splice(1,1)[0]),[m,a?g:f]},hn=(e,t)=>{let r=t.format==="NHWC",a=O.size(e),i=O.size(t.kernelShape),n=[{type:12,data:a},{type:12,data:i}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let u=t.kernelShape[t.kernelShape.length-1],d=t.strides[t.strides.length-1],c=t.pads[t.pads.length/2-1],f=t.pads[t.pads.length-1],m=!!(c+f);n.push({type:12,data:u},{type:12,data:d},{type:12,data:c},{type:12,data:f}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let g=!1;if(t.kernelShape.length===2){let _=t.kernelShape[t.kernelShape.length-2],v=t.strides[t.strides.length-2],b=t.pads[t.pads.length/2-2],x=t.pads[t.pads.length-2];g=!!(b+x),n.push({type:12,data:_},{type:12,data:v},{type:12,data:b},{type:12,data:x}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[n,s,!0,m,g]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let u=O.computeStrides(t.kernelShape);n.push({type:12,data:u},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:u.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let d=t.pads.reduce((c,f)=>c+f);return[n,s,!!d,!1,!1]}},fn=(e,t,r,a,i,n,s,u,d,c,f,m)=>{let g=i.format==="NHWC",_=t.type.value,v=Y("output",t.type.tensor,a);if(i.kernelShape.length<=2){let b="",x="",$="",w=r-(g?2:1);if(f?b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${w}] = indices[${w}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${w}] < 0 || xIndices[${w}]
                      >= uniforms.x_shape[${w}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${n}
                }`:b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${w}] = indices[${w}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${n}
                }`,i.kernelShape.length===2){let T=r-(g?3:2);m?x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${T}] = indices[${T}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${T}] < 0 || xIndices[${T}] >= uniforms.x_shape[${T}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${T}] = indices[${T}] * uniforms.sh - uniforms.phStart + j;
                `,$=`
              }
            `}return`
            ${e.registerUniforms(d).declareVariables(t,v)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${v.offsetToIndices("global_idx")};
              var xIndices = ${v.offsetToIndices("global_idx")};

              var value = ${_}(${u});
              var pad = 0;
              ${x}
              ${b}
              ${$}
              ${s}

              output[global_idx] = value;
            }`}else{if(g)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let b=i.kernelShape.length,x=i.pads.length,$="";return c?$=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${n}
              }`:$=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${n}
            `,`
            ${e.registerUniforms(d).declareVariables(t,v)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${v.offsetToIndices("global_idx")};
              var xIndices = ${v.offsetToIndices("global_idx")};

              var offsets: array<u32, ${b}>;

              var value = ${_}(${u});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${b-1}u; j++) {
                  offsets[j] = offset / ${ee("uniforms.kernelStrides","j",b)};
                  offset -= offsets[j] * ${ee("uniforms.kernelStrides","j",b)};
                }
                offsets[${b-1}] = offset;

                isPad = false;
                for (var j = ${r-b}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${ee("uniforms.strides",`j - ${r-b}u`,b)}
                    + offsets[j - ${r-b}u] - ${ee("uniforms.pads","j - 2u",x)};
                  ${$}
              }
              ${s}

              output[global_idx] = value;
            }`}},mn=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Nc=e=>`${mn(e)};${e.countIncludePad}`,Bc=e=>`${mn(e)};${e.storageOrder};${e.dilations}`,gn=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),yn=(e,t,r,a)=>{let[i,n]=pn(t,a,r),s=B("x",t.dataType,t.dims.length),u=s.type.value,d="value += x_val;",c="";i.countIncludePad?c+=`value /= ${u}(uniforms.kernelSize);`:c+=`value /= ${u}(i32(uniforms.kernelSize) - pad);`;let[f,m,g,_,v]=hn(n,i);f.push(...te(t.dims,n));let b=["rank"];return{name:e,shaderCache:{hint:`${a.cacheKey};${g};${_};${v}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:n,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(n)/64)},programUniforms:f}),getShaderSource:x=>fn(x,s,t.dims.length,n.length,i,d,c,0,m,g,_,v)}},tg=e=>{let t=e.count_include_pad!==0,r=gn(e);if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let a={countIncludePad:t,...r,cacheKey:""};return{...a,cacheKey:Nc(a)}},rg=(e,t)=>{Br(e.inputs),e.compute(yn("AveragePool",e.inputs[0],!1,t))},_n={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},ag=e=>{let t=e.format;return{format:t,..._n,cacheKey:t}},ig=(e,t)=>{Br(e.inputs),e.compute(yn("GlobalAveragePool",e.inputs[0],!0,t))},vn=(e,t,r,a)=>{let[i,n]=pn(t,a,r),s=`
      value = max(x_val, value);
    `,u="",d=B("x",t.dataType,t.dims.length),c=["rank"],[f,m,g,_,v]=hn(n,i);return f.push(...te(t.dims,n)),{name:e,shaderCache:{hint:`${a.cacheKey};${g};${_};${v}`,inputDependencies:c},getRunData:()=>({outputs:[{dims:n,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(n)/64)},programUniforms:f}),getShaderSource:b=>fn(b,d,t.dims.length,n.length,i,s,u,t.dataType===10?-65504:-1e5,m,g,_,v)}},ng=(e,t)=>{Br(e.inputs),e.compute(vn("MaxPool",e.inputs[0],!1,t))},sg=e=>{let t=e.storage_order,r=e.dilations,a=gn(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(a.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let i={storageOrder:t,dilations:r,...a,cacheKey:""};return{...i,cacheKey:Bc(i)}},og=e=>{let t=e.format;return{format:t,..._n,cacheKey:t}},ug=(e,t)=>{Br(e.inputs),e.compute(vn("GlobalMaxPool",e.inputs[0],!0,t))}}),Dc,Mc,lg,dg,A$=L(()=>{se(),he(),ze(),fe(),Dc=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,a)=>r===e[2].dims[a]).reduce((r,a)=>r&&a,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((i,n)=>n===t.axis||i===e[0].dims[n]).reduce((i,n)=>i&&n,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],a=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/a)||t.blockSize>Math.ceil(r/(a-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Mc=(e,t)=>{let r=O.normalizeAxis(t.axis,e[0].dims.length),a=e[0].dataType,i=a===3,n=e[0].dims,s=e[1].dataType,u=O.size(n),d=a===3||a===2,c=d?[Math.ceil(O.size(e[0].dims)/4)]:e[0].dims,f=e[1].dims,m=e.length>2?e[2]:void 0,g=m?d?[Math.ceil(O.size(m.dims)/4)]:m.dims:void 0,_=f.length===0||f.length===1&&f[0]===1,v=_===!1&&f.length===1,b=Ee(u),x=_&&(!d||b===4),$=x?b:1,w=x&&!d?b:1,T=B("input",d?12:a,c.length,w),S=B("scale",s,f.length),I=m?B("zero_point",d?12:a,g.length):void 0,A=Y("output",s,n.length,$),E=[T,S];I&&E.push(I);let D=[c,f];m&&D.push(g);let W=[{type:12,data:u/$},{type:12,data:r},{type:12,data:t.blockSize},...te(...D,n)],F=P=>{let G=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${P.registerUniforms(G).declareVariables(...E,A)}
      ${P.mainStart()}
          ${P.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${A.offsetToIndices("global_idx")};

          // Set input x
          ${d?`
            let input = ${T.getByOffset("global_idx / 4")};
            let x_vec = ${i?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${$===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${T.getByOffset("global_idx")};`};

          // Set scale input
          ${_?`let scale_value= ${S.getByOffset("0")}`:v?`
            let scale_index = ${A.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${S.getByOffset("scale_index")};`:`
            var scale_indices: ${S.type.indices} = output_indices;
            let index = ${S.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${S.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${S.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${I?_?d?`
                let zero_point_input = ${I.getByOffset("0")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${I.getByOffset("0")}`:v?d?`
                let zero_point_index = ${A.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${I.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${A.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${I.getByOffset("zero_point_index")};`:d?`
                let zero_point_offset = ${S.indicesToOffset("scale_indices")};
                let zero_point_input = ${I.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${I.getByIndices("scale_indices")};`:`let zero_point_value = ${d?i?"i32":"u32":T.type.value}(0);`};
      // Compute and write output
      ${A.setByOffset("global_idx",`${A.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:I?["rank","rank","rank"]:["rank","rank"]},getShaderSource:F,getRunData:()=>({outputs:[{dims:n,dataType:s}],dispatchGroup:{x:Math.ceil(u/$/64),y:1,z:1},programUniforms:W})}},lg=(e,t)=>{Dc(e.inputs,t),e.compute(Mc(e.inputs,t))},dg=e=>Te({axis:e.axis,blockSize:e.blockSize})}),Pc,Uc,cg,O$=L(()=>{ft(),se(),fe(),Pc=(e,t,r)=>{let a=e===t,i=e<t&&r<0,n=e>t&&r>0;if(a||i||n)throw new Error("Range these inputs' contents are invalid.")},Uc=(e,t,r,a)=>{let i=Math.abs(Math.ceil((t-e)/r)),n=[i],s=i,u=[{type:12,data:s},{type:a,data:e},{type:a,data:r},...te(n)],d=c=>{let f=Y("output",a,n.length),m=f.type.value,g=[{name:"outputSize",type:"u32"},{name:"start",type:m},{name:"delta",type:m}];return`
        ${c.registerUniforms(g).declareVariables(f)}
        ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${m}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${a}`},getShaderSource:d,getRunData:()=>({outputs:[{dims:n,dataType:a}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:u})}},cg=e=>{let t=0,r=0,a=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],a=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],a=e.inputs[2].getFloat32Array()[0]),Ce.webgpu.validateInputContent&&Pc(t,r,a),e.compute(Uc(t,r,a,e.inputs[0].dataType),{inputs:[]})}}),jc,Wc,pg,hg,R$=L(()=>{se(),he(),ze(),fe(),jc=(e,t,r,a)=>{if(e!=="none"&&a!=="i32"&&a!=="u32"&&a!=="f32")throw new Error(`Input ${a} is not supported with reduction ${e}.`);let i=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,n=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return a==="i32"||a==="u32"?`atomicAdd(&${t}, bitcast<${a}>(${r}));`:`
              ${i}bitcast<${a}>(oldValue) + (${r})${n}`;case"max":return a==="i32"||a==="u32"?`atomicMax(&${t}, bitcast<${a}>(${r}));`:`
                ${i}max(bitcast<f32>(oldValue), (${r}))${n}`;case"min":return a==="i32"||a==="u32"?`atomicMin(&${t}, bitcast<${a}>(${r}));`:`${i}min(bitcast<${a}>(oldValue), (${r}))${n}`;case"mul":return`${i}(bitcast<${a}>(oldValue) * (${r}))${n}`;default:throw new Error(`Reduction ${e} is not supported.`)}},Wc=(e,t)=>{let r=e[0].dims,a=e[1].dims,i=r,n=1,s=Math.ceil(O.size(a)/n),u=a[a.length-1],d=O.sizeFromDimension(r,u),c=[{type:12,data:s},{type:12,data:u},{type:12,data:d},...te(e[1].dims,e[2].dims,i)],f=m=>{let g=B("indices",e[1].dataType,e[1].dims.length),_=B("updates",e[2].dataType,e[2].dims.length,n),v=t.reduction!=="none"&&t.reduction!==""?Vh("output",e[0].dataType,i.length):Y("output",e[0].dataType,i.length,n);return`
      ${m.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(g,_,v)}
      ${m.mainStart()}
        ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var hasDuplicates = false;
  if (${t.reduction==="none"}) {
    let n = ${O.size(a)};
    for (var i = 0; i < n; i = i + 1) {
      for (var j = i + 1; j < n; j = j + 1) {
        var index_i = i32(indices[i].x);
        var index_j = i32(indices[j].x);
        if (index_i == index_j) {
          hasDuplicates = true;
          break;
        }
      }
      if (hasDuplicates) {
        break;
      }
    }
  }

  var data_offset = 0u;
  var indices_start = uniforms.last_index_dimension * global_idx;
  if (${t.reduction==="none"} && hasDuplicates) {
    if (global_idx != 0u) {
      return;
    }
    indices_start = 0u;
  }
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start + uniforms.last_index_dimension];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${jc(t.reduction,"output[data_offset + i]","value",v.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:c}),getShaderSource:f}},pg=e=>Te({reduction:e.reduction}),hg=(e,t)=>{e.compute(Wc(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),Vc,Lc,qc,bn,Gc,Fc,Hc,Zc,Kc,Qc,Jc,Xc,wn,Yc,ep,tp,rp,ap,fg,mg,N$=L(()=>{se(),he(),ze(),fe(),Vc=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Lc=(e,t,r)=>{t.every(i=>i>=0&&i<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let a=new Array(r).fill(1);return t.forEach((i,n)=>a[i]=e[n]),a},qc=(e,t,r,a,i,n)=>{let[s,u,d]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],c=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(f=>n.push(f));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0){if(e[u].getFloat32Array().forEach(f=>a.push(f)),a.length!==0&&a.length!==c&&r>=18&&a.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");Vc(a,t),t.axes.length>0&&Lc(a,t.axes,c).forEach((f,m)=>a[m]=f)}if(d>0&&e.length>d&&e[d].dims.length===1&&e[d].dims[0]>0&&(e[d].getBigInt64Array().forEach(f=>i.push(Number(f))),i.length!==0&&i.length!==c&&r>=18&&i.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(a.length!==0&&a.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof a<"u"&&typeof i<"u"&&a.length>0&&i.length>c)throw new Error("Resize requires only of scales or sizes to be specified")},bn=(e,t,r,a)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${a}(big / (${r}));
  let fract = ${a}(big % (${r})) / ${a}(${r});
  return whole + fract;
`,Gc=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${bn("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${bn("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",Fc=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";case"simple":default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",Hc=(e,t,r)=>{let a=new Array(r).fill(0).concat(new Array(r).fill(1)),i=e.length===0?a:e.slice();return t.length>0?(t.forEach((n,s)=>{a[n]=i[s],a[s+r]=i[t.length+s]}),a):i},Zc=(e,t,r,a)=>{let i=[];if(r.length>0)if(a.length>0){if(e.forEach(n=>i.push(n)),Math.max(...a)>e.length)throw new Error("axes is out of bound");a.forEach((n,s)=>i[n]=r[s])}else r.forEach(n=>i.push(n));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");i=e.map((n,s)=>Math.round(n*t[s]))}return i},Kc=(e,t,r)=>{let a=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(n=>t[n]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(n=>t[n]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let i=e.slice();return r.axes.length>0?(r.axes.forEach(n=>t[n]=a),r.axes.forEach(n=>i[n]=Math.round(e[n]*t[n]))):(t.fill(a,0,t.length),i.forEach((n,s)=>i[s]=Math.round(n*t[s]))),i},Qc=(e,t,r,a,i)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${ee("uniforms.scales","i",a)};
        var roi_low = ${ee("uniforms.roi","i",i)};
        var roi_hi = ${ee("uniforms.roi",`i + ${t.length}`,i)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${ee("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${ee("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,Jc=(e,t,r,a,i,n,s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${a.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${ee("uniforms.scales","i",i)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${ee("uniforms.roi","i",n)};
          var roi_hi = ${ee("uniforms.roi",`i + ${r.length}`,n)};
          var input_shape_i = ${ee("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${ee("uniforms.output_shape","i",a.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,Xc=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${ee("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,wn=(e,t,r,a)=>e.rank>a?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",Yc=(e,t,r,a,i)=>{let[n,s,u,d]=r.length===2?[-1,0,1,-1]:[0,2,3,1],c=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${c} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(col, ${r[u]} - 1))`)};
      ${wn(e,d,n,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${c} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${c} = originalIndices[${s}];
      var col:${c} = originalIndices[${u}];
      ${a?`if (row < 0 || row > (${r[s]} - 1) || col < 0 || col > (${r[u]} - 1)) {
        return ${i};
      }`:""};
      row = max(0, min(row, ${r[s]} - 1));
      col = max(0, min(col, ${r[u]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${n}])`:"0"};
      var x11: ${c} = getInputValue(batch, channel, row1, col1);
      var x12: ${c} = getInputValue(batch, channel, row1, col2);
      var x21: ${c} = getInputValue(batch, channel, row2, col1);
      var x22: ${c} = getInputValue(batch, channel, row2, col2);
      var dx1: ${c} = abs(row - ${c}(row1));
      var dx2: ${c} = abs(${c}(row2) - row);
      var dy1: ${c} = abs(col - ${c}(col1));
      var dy2: ${c} = abs(${c}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},ep=(e,t,r,a,i,n,s,u,d,c)=>{let f=r.length===2,[m,g]=f?[0,1]:[2,3],_=e.type.value,v=b=>{let x=b===m?"row":"col";return`
      fn ${x}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${_} {
        var output_index = ${t.indicesGet("output_indices",b)};
        var originalIdx: ${_} = getOriginalCoordinateFromResizedCoordinate(output_index, ${i[b]},
        ${a[b]}, ${r[b]}, ${n[b]}, ${n[b]} + ${r.length});
        var fractOriginalIdx: ${_} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${u} && (originalIdx < 0 || originalIdx > (${r[b]} - 1))) {
          return ${d};
        }
        var data: array<${_}, 4> = array<${_}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${x}: ${_} = originalIdx + ${_}(i);
          if (${x} < 0 || ${x} >= ${r[b]}) {
            ${c?`coefs[i + 1] = 0.0;
                        continue;`:u?`return ${d};`:`${x} = max(0, min(${x}, ${r[b]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",b,`u32(${x})`)};
          data[i + 1] = ${b===m?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${v(m)};
    ${v(g)};
  fn getCubicInterpolationCoefs(s: ${_}) -> array<${_}, 4> {
    var absS = abs(s);
    var coeffs: array<${_}, 4> = array<${_}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${_} = 1.0 - absS;
    var twoMinusAbsS: ${_} = 2.0 - absS;
    var onePlusAbsS: ${_} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${_}, 4>, coefs: array<${_}, 4>) -> ${_} {
    var coefsSum: ${_} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${_} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},tp=(e,t,r,a,i)=>{let[n,s,u,d,c]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],f=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${f} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(height, ${r[u]} - 1))`)};
      ${e.indicesSet("input_indices",d,`max(0, min(width, ${r[d]} - 1))`)};
      ${wn(e,c,n,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${f} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${f} = originalIndices[${s}];
      var height:${f} = originalIndices[${u}];
      var width:${f} = originalIndices[${d}];
      ${a?`if (depth < 0 || depth > (${r[s]} - 1) || height < 0 || height > (${r[u]} - 1) || width < 0 || (width > ${r[d]} - 1)) {
      return ${i};
        }`:""};

    depth = max(0, min(depth, ${r[s]} - 1));
      height = max(0, min(height, ${r[u]} - 1));
      width = max(0, min(width, ${r[d]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${c}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${n}])`:"0"};

      var x111: ${f} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${f} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${f} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${f} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${f} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${f} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${f} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${f} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${f} = abs(depth - ${f}(depth1));
      var dx2: ${f} = abs(${f}(depth2) - depth);
      var dy1: ${f} = abs(height - ${f}(height1));
      var dy2: ${f} = abs(${f}(height2) - height);
      var dz1: ${f} = abs(width - ${f}(width1));
      var dz2: ${f} = abs(${f}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},rp=(e,t,r,a,i,n)=>{let s=e.dims,u=Hc(n,t.axes,s.length),d=Zc(s,a,i,t.axes),c=a.slice();a.length===0&&(c=s.map((w,T)=>w===0?1:d[T]/w),t.keepAspectRatioPolicy!=="stretch"&&(d=Kc(s,c,t)));let f=Y("output",e.dataType,d.length),m=B("input",e.dataType,s.length),g=O.size(d),_=s.length===d.length&&s.every((w,T)=>w===d[T]),v=t.coordinateTransformMode==="tf_crop_and_resize",b=t.extrapolationValue,x=m.type.value,$=w=>`
      ${_?"":`
      ${Gc(t.coordinateTransformMode,x)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Xc(m,s)};
              ${Fc(t.nearestMode,r,x)};
              ${Jc(m,f,s,d,c.length,u.length,v)};
              `;case"linear":return`
              ${Qc(f,s,d,c.length,u.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${Yc(m,f,s,v,b)}`;if(s.length===3||s.length===5)return`${tp(m,f,s,v,b)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${ep(m,f,s,d,c,u,t.cubicCoeffA,v,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${w.registerUniform("output_size","u32").registerUniform("scales","f32",c.length).registerUniform("roi","f32",u.length).declareVariables(m,f)}
      ${w.mainStart()}
        ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${_?"output[global_idx] = input[global_idx];":`
        let output_indices = ${f.offsetToIndices("global_idx")};
        var input_indices: ${m.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${m.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${c.length>0?t.mode==="cubic"?c:c.length:""}|${i.length>0?i:""}|${u.length>0?u:""}|${_}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:d,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},{type:1,data:c},{type:1,data:u},...te(s,d)]})}},ap=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},fg=(e,t)=>{let r=[],a=[],i=[],n=ap(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");qc(e.inputs,t,n,r,a,i),e.compute(rp(e.inputs[0],t,n,r,a,i),{inputs:[0]})},mg=e=>{let t=e.antialias,r=e.axes,a=e.coordinateTransformMode,i=e.cubicCoeffA,n=e.excludeOutside!==0,s=e.extrapolationValue,u=e.keepAspectRatioPolicy,d=e.mode,c=e.nearestMode===""?"simple":e.nearestMode;return Te({antialias:t,axes:r,coordinateTransformMode:a,cubicCoeffA:i,excludeOutside:n,extrapolationValue:s,keepAspectRatioPolicy:u,mode:d,nearestMode:c})}}),ip,np,gg,B$=L(()=>{se(),he(),ze(),fe(),ip=(e,t)=>{let[r,a,i,n]=e,{numHeads:s,rotaryEmbeddingDim:u}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!O.areEqual(a.dims,[])&&!O.areEqual(a.dims,[1])&&a.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${a.dims.length}`);if(i.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(!O.areEqual(i.dims,n.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(u>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let d=r.dims[0],c=r.dims[r.dims.length-2],f=i.dims[0],m=O.sizeFromDimension(r.dims,1)/c,g=u===0?i.dims[1]*2:m/s;if(u>g)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(a.dims.length===2){if(d!==a.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${a.dims[0]}`);if(c!==a.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${a.dims[1]}`)}if(g/2!==i.dims[1]&&u/2!==i.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${i.dims[1]}`);if(c>f)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},np=(e,t)=>{let{interleaved:r,numHeads:a,rotaryEmbeddingDim:i,scale:n}=t,s=e[0].dims[0],u=O.sizeFromDimension(e[0].dims,1),d=e[0].dims[e[0].dims.length-2],c=u/d,f=e[2].dims[1],m=i===0?f*2:c/a,g=new Array(s,d,c/m,m-f),_=O.computeStrides(g),v=[{type:1,data:n},{type:12,data:g},{type:12,data:_},...e[0].dims.length===3?new Array({type:12,data:[u,c,m,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[u,m,d*m,1]}):[],...te(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],b=x=>{let $=B("input",e[0].dataType,e[0].dims.length),w=B("position_ids",e[1].dataType,e[1].dims.length),T=B("cos_cache",e[2].dataType,e[2].dims.length),S=B("sin_cache",e[3].dataType,e[3].dims.length),I=Y("output",e[0].dataType,e[0].dims.length);return x.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:g.length},{name:"global_strides",type:"u32",length:_.length},{name:"input_output_strides",type:"u32",length:_.length}]),`
        ${x.declareVariables($,w,T,S,I)}

        ${x.mainStart(gr)}
          let half_rotary_emb_dim = uniforms.${T.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${w.broadcastedIndicesToOffset("bsnh.xy",Y("",w.type.tensor,2))};
            let position_id =
                u32(${w.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${$.getByOffset("i")} * ${T.get("position_id","bsnh[3]")} -
                ${$.getByOffset("j")} * ${S.get("position_id","bsnh[3]")};
            ${I.setByOffset("i","re")}
            let im = ${$.getByOffset("i")} * ${S.get("position_id","bsnh[3]")} +
                ${$.getByOffset("j")} * ${T.get("position_id","bsnh[3]")};
            ${I.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${I.setByOffset("k",$.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Te({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(g)/gr)},programUniforms:v})}},gg=(e,t)=>{ip(e.inputs,t),e.compute(np(e.inputs,t))}}),sp,op,yg,D$=L(()=>{se(),he(),fe(),sp=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],a=e[2];if(t.dataType!==r.dataType||t.dataType!==a.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let i=t.dims[t.dims.length-1],n=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==i)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==n)throw new Error("Skip must have the same sequence length as input");if(a.dims.length!==1)throw new Error("Gamma must be 1D");if(a.dims[a.dims.length-1]!==i)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Bias must have the same hidden size as input")}},op=(e,t,r,a)=>{let i=t.simplified,n=e[0].dims,s=O.size(n),u=n,d=s,c=n.slice(-1)[0],f=a?n.slice(0,-1).concat(1):[],m=!i&&e.length>3,g=e.length>4,_=a&&r>1,v=a&&r>2,b=r>3,x=64,$=Ee(c),w=[{type:12,data:d},{type:12,data:$},{type:12,data:c},{type:1,data:t.epsilon}],T=I=>{let A=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],E=[B("x",e[0].dataType,e[0].dims,$),B("skip",e[1].dataType,e[1].dims,$),B("gamma",e[2].dataType,e[2].dims,$)];m&&E.push(B("beta",e[3].dataType,e[3].dims,$)),g&&E.push(B("bias",e[4].dataType,e[4].dims,$)),E.push(Y("output",e[0].dataType,u,$)),_&&E.push(Y("mean_output",1,f)),v&&E.push(Y("inv_std_output",1,f)),b&&E.push(Y("input_skip_bias_sum",e[0].dataType,u,$));let D=Me(e[0].dataType),W=Me(1,$);return`

      ${I.registerUniforms(A).declareVariables(...E)}
      var<workgroup> sum_shared : array<${W}, ${x}>;
      var<workgroup> sum_squared_shared : array<${W}, ${x}>;

      ${I.mainStart([x,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${x};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${x};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${x-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${g?"bias[offset1d + i]":D+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${b?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${dr(D,$,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${x};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${Ut("sum",$)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Ut("square_sum",$)} / f32(uniforms.hidden_size) ${i?"":"- mean * mean"} + uniforms.epsilon);
        ${_?"mean_output[global_idx] = mean;":""}
        ${v?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${i?"":`- ${D}(mean)`}) *
            ${D}(inv_std_dev) * gamma[offset1d + i]
            ${m?"+ beta[offset1d + i]":""};
        }
      }`},S=[{dims:u,dataType:e[0].dataType}];return r>1&&S.push({dims:f,dataType:1}),r>2&&S.push({dims:f,dataType:1}),r>3&&S.push({dims:n,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${$};${_};${v};${b}`,inputDependencies:e.map((I,A)=>"type")},getShaderSource:T,getRunData:()=>({outputs:S,dispatchGroup:{x:Math.ceil(d/c)},programUniforms:w})}},yg=(e,t)=>{sp(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(op(e.inputs,t,e.outputCount,!1),{outputs:r})}}),up,Dr,lp,$n,dp,cp,_g,vg,M$=L(()=>{se(),he(),ze(),fe(),up=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,a)=>{if(e[a+1].dataType!==6&&e[a+1].dataType!==7)throw new Error(`Input ${a} must be an array of int32 or int64`)})},Dr=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(a=>r.push(Number(a)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(a=>r.push(Number(a)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},lp=(e,t)=>{if(e.length>1){let r=Dr(e,1),a=Dr(e,2),i=Dr(e,3);return i.length===0&&(i=[...Array(e[0].dims.length).keys()]),Te({starts:r,ends:a,axes:i})}else return t},$n=(e,t,r,a,i)=>{let n=e;return e<0&&(n+=r[a[t]]),i[t]<0?Math.max(0,Math.min(n,r[a[t]]-1)):Math.max(0,Math.min(n,r[a[t]]))},dp=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length}; i >= 0; i--) {
            let input_shape_i = ${ee("uniforms.input_shape","i",r.length)};
            let steps_i = ${ee("uniforms.steps","i",r.length)};
            let signs_i = ${ee("uniforms.signs","i",r.length)};
            let starts_i = ${ee("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,cp=(e,t)=>{let r=e[0].dims,a=O.size(r),i=t.axes.length>0?O.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],n=Dr(e,4);n.forEach($=>$!==0||(()=>{throw new Error("step cannot be 0")})),n.length===0&&(n=Array(i.length).fill(1));let s=t.starts.map(($,w)=>$n($,w,r,i,n)),u=t.ends.map(($,w)=>$n($,w,r,i,n));if(i.length!==s.length||i.length!==u.length)throw new Error("start, ends and axes should have the same number of elements");if(i.length!==r.length)for(let $=0;$<r.length;++$)i.includes($)||(s.splice($,0,0),u.splice($,0,r[$]),n.splice($,0,1));let d=n.map($=>Math.sign($));n.forEach(($,w,T)=>{if($<0){let S=(u[w]-s[w])/$,I=s[w],A=I+S*n[w];s[w]=A,u[w]=I,T[w]=-$}});let c=r.slice(0);i.forEach(($,w)=>{c[$]=Math.ceil((u[$]-s[$])/n[$])});let f={dims:c,dataType:e[0].dataType},m=Y("output",e[0].dataType,c.length),g=B("input",e[0].dataType,e[0].dims.length),_=O.size(c),v=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:d.length},{name:"steps",type:"u32",length:n.length}],b=[{type:12,data:_},{type:12,data:s},{type:6,data:d},{type:12,data:n},...te(e[0].dims,c)],x=$=>`
      ${$.registerUniforms(v).declareVariables(g,m)}
        ${dp(g,m,r)}
        ${$.mainStart()}
          ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${m.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${m.setByOffset("global_idx",g.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${d.length}_${s.length}_${n.length}`,inputDependencies:["rank"]},getShaderSource:x,getRunData:()=>({outputs:[f],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:b})}},_g=(e,t)=>{up(e.inputs,t);let r=lp(e.inputs,t);e.compute(cp(e.inputs,r),{inputs:[0]})},vg=e=>{let t=e.starts,r=e.ends,a=e.axes;return Te({starts:t,ends:r,axes:a})}}),pp,hp,bg,wg,P$=L(()=>{se(),he(),ze(),jt(),fe(),pp=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},hp=(e,t)=>{let r=e.inputs[0],a=r.dims,i=O.size(a),n=a.length,s=O.normalizeAxis(t.axis,n),u=s<a.length-1,d,c=[];u?(c=Array.from({length:n},(E,D)=>D),c[s]=n-1,c[n-1]=s,d=e.compute(Qe(r,c),{inputs:[r],outputs:[-1]})[0]):d=r;let f=d.dims,m=f[n-1],g=i/m,_=Ee(m),v=m/_,b=64;g===1&&(b=256);let x=(E,D)=>D===4?`max(max(${E}.x, ${E}.y), max(${E}.z, ${E}.w))`:D===2?`max(${E}.x, ${E}.y)`:D===3?`max(max(${E}.x, ${E}.y), ${E}.z)`:E,$=B("x",d.dataType,d.dims,_),w=Y("result",d.dataType,d.dims,_),T=$.type.value,S=Me(d.dataType)==="f32"?`var threadMax = ${T}(-3.402823e+38f);`:`var threadMax = ${T}(-65504.0h);`,I=E=>`
      var<workgroup> rowMaxShared : ${T};
      var<workgroup> rowSumShared : ${T};
      var<workgroup> threadShared : array<${T}, ${b}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${T} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${T}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${E.registerUniform("packedCols","i32").declareVariables($,w)}
      ${E.mainStart(b)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${b};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${S}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${T}(${x("threadShared[0]",_)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${T}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${T}(${Ut("threadShared[0]",_)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          let value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          setValue(row, col, row_stride, value);
        }
      }`,A=e.compute({name:"Softmax",shaderCache:{hint:`${_};${b}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:f,dataType:d.dataType}],dispatchGroup:{x:g},programUniforms:[{type:6,data:v}]}),getShaderSource:I},{inputs:[d],outputs:[u?-1:0]})[0];u&&e.compute(Qe(A,c),{inputs:[A]})},bg=(e,t)=>{pp(e.inputs),hp(e,t)},wg=e=>Te({axis:e.axis})}),xn,fp,mp,gp,$g,U$=L(()=>{se(),he(),fe(),xn=e=>Array.from(e.getBigInt64Array(),Number),fp=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(xn(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},mp=(e,t)=>{let r=[];for(let a=0;a<e.length;++a)r.push(e[a]*t[a]);return r},gp=(e,t)=>{let r=e[0].dims,a=t??xn(e[1]),i=mp(r,a),n=O.size(i),s=e[0].dataType,u=B("input",s,r.length),d=Y("output",s,i.length),c=f=>`
      const inputShape = ${u.indices(...r)};
      ${f.registerUniform("output_size","u32").declareVariables(u,d)}
      ${f.mainStart()}
      ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${d.offsetToIndices("global_idx")};
      var input_indices: ${u.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${u.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${d.indicesGet("output_indices","i")}  % input_dim_i;

        ${u.indicesSet("input_indices","i","input_dim_value")}
      }
      ${d.setByOffset("global_idx",u.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${a}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},...te(e[0].dims,i)]}),getShaderSource:c}},$g=e=>{fp(e.inputs),e.compute(gp(e.inputs),{inputs:[0]})}}),yp,_p,xg,j$=L(()=>{se(),he(),fe(),yp=(e,t,r,a,i)=>{let n=Y("output_data",i,r.length,4),s=B("a_data",t[1].dataType,t[1].dims.length,4),u=B("b_data",t[2].dataType,t[2].dims.length,4),d=B("c_data",t[0].dataType,t[0].dims.length,4),c,f=(m,g,_)=>`select(${g}, ${m}, ${_})`;if(!a)c=n.setByOffset("global_idx",f(s.getByOffset("global_idx"),u.getByOffset("global_idx"),d.getByOffset("global_idx")));else{let m=(g,_,v="")=>{let b=`a_data[index_a${_}][component_a${_}]`,x=`b_data[index_b${_}][component_b${_}]`,$=`bool(c_data[index_c${_}] & (0xffu << (component_c${_} * 8)))`;return`
            let output_indices${_} = ${n.offsetToIndices(`global_idx * 4u + ${_}u`)};
            let offset_a${_} = ${s.broadcastedIndicesToOffset(`output_indices${_}`,n)};
            let offset_b${_} = ${u.broadcastedIndicesToOffset(`output_indices${_}`,n)};
            let offset_c${_} = ${d.broadcastedIndicesToOffset(`output_indices${_}`,n)};
            let index_a${_} = offset_a${_} / 4u;
            let index_b${_} = offset_b${_} / 4u;
            let index_c${_} = offset_c${_} / 4u;
            let component_a${_} = offset_a${_} % 4u;
            let component_b${_} = offset_b${_} % 4u;
            let component_c${_} = offset_c${_} % 4u;
            ${g}[${_}] = ${v}(${f(b,x,$)});
          `};i===9?c=`
            var data = vec4<u32>(0);
            ${m("data",0,"u32")}
            ${m("data",1,"u32")}
            ${m("data",2,"u32")}
            ${m("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:c=`
            ${m("output_data[global_idx]",0)}
            ${m("output_data[global_idx]",1)}
            ${m("output_data[global_idx]",2)}
            ${m("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(d,s,u,n)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${c}
      }`},_p=e=>{let t=e[1].dims,r=e[2].dims,a=e[0].dims,i=e[1].dataType,n=!(O.areEqual(t,r)&&O.areEqual(r,a)),s=t,u=O.size(t);if(n){let c=mr.calcShape(mr.calcShape(t,r,!1),a,!1);if(!c)throw new Error("Can't perform where op on the given tensors");s=c,u=O.size(s)}let d=Math.ceil(u/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:c=>yp(c,e,s,n,i),getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(u/64/4)},programUniforms:[{type:12,data:d},...te(a,t,r,s)]})}},xg=e=>{e.compute(_p(e.inputs))}}),kg,W$=L(()=>{e$(),xs(),t$(),r$(),a$(),i$(),n$(),d$(),p$(),h$(),f$(),m$(),g$(),y$(),_$(),v$(),b$(),w$(),$$(),x$(),k$(),T$(),S$(),C$(),I$(),qm(),E$(),z$(),A$(),O$(),R$(),$s(),N$(),B$(),D$(),M$(),P$(),Hm(),U$(),jt(),ks(),j$(),kg=new Map([["Abs",[_f]],["Acos",[vf]],["Acosh",[bf]],["Add",[em]],["ArgMax",[ff,Gn]],["ArgMin",[hf,Gn]],["Asin",[wf]],["Asinh",[$f]],["Atan",[xf]],["Atanh",[kf]],["Attention",[mf]],["AveragePool",[rg,tg]],["BatchNormalization",[gf]],["BiasAdd",[yf]],["BiasSplitGelu",[Yf]],["Cast",[Sf,Tf]],["Ceil",[If]],["Clip",[Cf]],["Concat",[dm,cm]],["Conv",[Jn,Qn]],["ConvTranspose",[wm,bm]],["Cos",[Ef]],["Cosh",[zf]],["CumSum",[$m,xm]],["DepthToSpace",[km,Tm]],["DequantizeLinear",[lg,dg]],["Div",[tm]],["Einsum",[Sm,Cm]],["Elu",[Af,qr]],["Equal",[rm]],["Erf",[Of]],["Exp",[Rf]],["Expand",[Im]],["FastGelu",[Em]],["Floor",[Nf]],["FusedConv",[Jn,Qn]],["Gather",[Am,zm]],["GatherElements",[Mm,Dm]],["GatherBlockQuantized",[Nm,Bm]],["GatherND",[Om,Rm]],["Gelu",[Bf]],["Gemm",[Um,Pm]],["GlobalAveragePool",[ig,ag]],["GlobalMaxPool",[ug,og]],["Greater",[sm]],["GreaterOrEqual",[um]],["GridSample",[jm,Wm]],["GroupQueryAttention",[Zm]],["HardSigmoid",[Lf,Vf]],["InstanceNormalization",[Km]],["LayerNormalization",[Qm]],["LeakyRelu",[Df,qr]],["Less",[om]],["LessOrEqual",[lm]],["Log",[Jf]],["MatMul",[Jm]],["MatMulNBits",[Xm,Ym]],["MaxPool",[ng,sg]],["Mul",[am]],["MultiHeadAttention",[Lm,Vm]],["Neg",[Pf]],["Not",[Mf]],["Pad",[eg]],["Pow",[im]],["QuickGelu",[Xf,qr]],["Range",[cg]],["Reciprocal",[Uf]],["ReduceMin",[uf]],["ReduceMean",[rf]],["ReduceMax",[of]],["ReduceSum",[df]],["ReduceProd",[lf]],["ReduceL1",[af]],["ReduceL2",[nf]],["ReduceLogSum",[pf]],["ReduceLogSumExp",[sf]],["ReduceSumSquare",[cf]],["Relu",[jf]],["Resize",[fg,mg]],["RotaryEmbedding",[gg]],["ScatterND",[hg,pg]],["Sigmoid",[Wf]],["Sin",[qf]],["Sinh",[Gf]],["Slice",[_g,vg]],["SkipLayerNormalization",[yg]],["Split",[Gm,Fm]],["Sqrt",[Ff]],["Softmax",[bg,wg]],["Sub",[nm]],["Tan",[Hf]],["Tanh",[Zf]],["ThresholdedRelu",[Qf,qr]],["Tile",[$g]],["Transpose",[qh,Gh]],["Where",[xg]]])}),Tg,V$=L(()=>{ft(),It(),fe(),Tg=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,a,i){ht(e.programInfo.name);let n=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let u=[];for(let c of t)u.push({binding:u.length,resource:{buffer:c.buffer}});for(let c of r)u.push({binding:u.length,resource:{buffer:c.buffer}});i&&u.push({binding:u.length,resource:i});let d=n.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:u,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let c={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:d,dispatchGroup:a};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(c)}s.setPipeline(e.computePipeline),s.setBindGroup(0,d),s.dispatchWorkgroups(...a),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),tt(e.programInfo.name)}dispose(){}build(e,t){ht(e.name);let r=this.backend.device,a=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"},{feature:"subgroups-f16",extension:"subgroups_f16"}].forEach(c=>{r.features.has(c.feature)&&a.push(`enable ${c.extension};`)});let i=Lh(t,this.backend.device.limits),n=e.getShaderSource(i),s=`${a.join(`
`)}
${i.additionalImplementations}
${n}`,u=r.createShaderModule({code:s,label:e.name});we("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let d=r.createComputePipeline({compute:{module:u,entryPoint:"main"},layout:"auto",label:e.name});return tt(e.name),{programInfo:e,computePipeline:d,uniformVariablesInfo:i.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,a=typeof e=="number"?1:e.z||1,i=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=i&&r<=i&&a<=i)return[t,r,a];let n=t*r*a,s=Math.ceil(Math.sqrt(n));if(s>i){if(s=Math.ceil(Math.cbrt(n)),s>i)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),vp,bp,wp,$p,Sg,L$=L(()=>{ft(),se(),It(),Mh(),Xw(),W$(),V$(),vp=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let a=0;a<e.length;++a){let i=e[a].dataType;switch(t[a]){case"none":{r.push("");break}case"type":{r.push(`${i}`);break}case"rank":{let n=e[a].dims.length;r.push(`${i};${n}`);break}case"dims":{let n=e[a].dims.join(",");r.push(`${i};${n}`);break}default:throw new Error(`unsupported input dependency: ${t[a]}`)}}return r.join("|")},bp=(e,t,r)=>{let a=e.name;return e.shaderCache?.hint&&(a+="["+e.shaderCache.hint+"]"),a+=":"+r+`:${vp(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,a},wp=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},$p=class{constructor(e){this.subgroupsSupported=e.features.has("subgroups"),this.subgroupsF16Supported=e.features.has("subgroups");let t=e.limits;!this.subgroupsSupported||!t.minSubgroupSize||!t.maxSubgroupSize?this.subgroupSizeRange=void 0:this.subgroupSizeRange=[t.minSubgroupSize,t.maxSubgroupSize]}},Sg=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],a={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},i=n=>t.features.has(n)&&r.push(n)&&!0;i("chromium-experimental-timestamp-query-inside-passes")||i("timestamp-query"),i("shader-f16"),i("subgroups")&&i("subgroups-f16"),this.device=await t.requestDevice(a),this.deviceInfo=new $p(this.device),this.adapterInfo=new wp(t.info||await t.requestAdapterInfo()),this.gpuDataManager=Ph(this),this.programManager=new Tg(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,_s(e.logLevel,!!e.debug),this.device.onuncapturederror=n=>{n.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${n.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;ht(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let a=0;a<t.length/2;a++){let i=r[a],n=i.kernelId,s=this.kernels.get(n),u=s.kernelType,d=s.kernelName,c=i.programName,f=i.inputTensorViews,m=i.outputTensorViews,g=t[a*2],_=t[a*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=g);let v=Number(g-this.queryTimeBase),b=Number(_-this.queryTimeBase);if(!Number.isSafeInteger(v)||!Number.isSafeInteger(b))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:f.map(x=>({dims:x.dims,dataType:Ht(x.dataType)})),outputsMetadata:m.map(x=>({dims:x.dims,dataType:Ht(x.dataType)})),kernelId:n,kernelType:u,kernelName:d,programName:c,startTime:v,endTime:b});else{let x="";f.forEach((w,T)=>{x+=`input[${T}]: [${w.dims}] | ${Ht(w.dataType)}, `});let $="";m.forEach((w,T)=>{$+=`output[${T}]: [${w.dims}] | ${Ht(w.dataType)}, `}),console.log(`[profiling] kernel "${n}|${u}|${d}|${c}" ${x}${$}execution time: ${b-v} ns`)}la("GPU",`${c}::${g}::${_}`)}e.unmap(),this.pendingQueries.delete(e)}),tt()}run(e,t,r,a,i,n){ht(e.name);let s=[];for(let w=0;w<t.length;++w){let T=t[w].data;if(T===0)continue;let S=this.gpuDataManager.get(T);if(!S)throw new Error(`no GPU data for input: ${T}`);s.push(S)}let{outputs:u,dispatchGroup:d,programUniforms:c}=e.getRunData(t),f=r.length===0?u.map((w,T)=>T):r;if(f.length!==u.length)throw new Error(`Output size ${f.length} must be equal to ${u.length}.`);let m=[],g=[];for(let w=0;w<u.length;++w){if(!Number.isInteger(f[w])||f[w]<-3||f[w]>=n)throw new Error(`Invalid output index: ${f[w]}`);if(f[w]===-3)continue;let T=f[w]===-1,S=f[w]===-2,I=T||S?i(u[w].dataType,u[w].dims):a(f[w],u[w].dataType,u[w].dims);if(m.push(I),I.data===0)continue;let A=this.gpuDataManager.get(I.data);if(!A)throw new Error(`no GPU data for output: ${I.data}`);if(T&&this.temporaryData.push(A),S){let E=this.kernelPersistentData.get(this.currentKernelId);E||(E=[],this.kernelPersistentData.set(this.currentKernelId,E)),E.push(A)}g.push(A)}if(s.length!==t.length||g.length!==m.length){if(g.length===0)return tt(e.name),m;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let _;if(c){let w=0,T=[];c.forEach(E=>{let D=typeof E.data=="number"?[E.data]:E.data;if(D.length===0)return;let W=E.type===10?2:4,F,P;E.type===10?(P=D.length>4?16:D.length>2?8:D.length*W,F=D.length>4?16:W*D.length):(P=D.length<=2?D.length*W:16,F=16),w=Math.ceil(w/P)*P,T.push(w);let G=E.type===10?8:4;w+=D.length>4?Math.ceil(D.length/G)*F:D.length*W});let S=16;w=Math.ceil(w/S)*S;let I=new ArrayBuffer(w);c.forEach((E,D)=>{let W=T[D],F=typeof E.data=="number"?[E.data]:E.data;if(E.type===6)new Int32Array(I,W,F.length).set(F);else if(E.type===12)new Uint32Array(I,W,F.length).set(F);else if(E.type===10)new Uint16Array(I,W,F.length).set(F);else if(E.type===1)new Float32Array(I,W,F.length).set(F);else throw new Error(`Unsupported uniform type: ${Ht(E.type)}`)});let A=this.gpuDataManager.create(w,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(A.buffer,0,I,0,w),this.gpuDataManager.release(A.id),_={offset:0,size:w,buffer:A.buffer}}let v=this.programManager.normalizeDispatchGroupSize(d),b=v[1]===1&&v[2]===1,x=bp(e,t,b),$=this.programManager.getArtifact(x);if($||($=this.programManager.build(e,v),this.programManager.setArtifact(x,$),we("info",()=>`[artifact] key: ${x}, programName: ${e.name}`)),c&&$.uniformVariablesInfo){if(c.length!==$.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${$.uniformVariablesInfo.length}, got ${c.length} in program "${$.programInfo.name}".`);for(let w=0;w<c.length;w++){let T=c[w],S=T.type,I=typeof T.data=="number"?1:T.data.length,[A,E]=$.uniformVariablesInfo[w];if(S!==A||I!==E)throw new Error(`Uniform variable ${w} mismatch: expect type ${A} with size ${E}, got type ${S} with size ${I} in program "${$.programInfo.name}".`)}}if(we("info",()=>`[ProgramManager] run "${e.name}" (key=${x}) with ${v[0]}x${v[1]}x${v[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let w={kernelId:this.currentKernelId,programName:$.programInfo.name,inputTensorViews:t,outputTensorViews:m};this.pendingKernels.push(w),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(w)}return this.programManager.run($,s,g,v,_),tt(e.name),m}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,a){let i=kg.get(e);if(!i)throw new Error(`kernel not implemented: ${e}`);let n={kernelType:e,kernelName:a,kernelEntry:i[0],attributes:[i[1],r]};this.kernels.set(t,n)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let a=this.kernels.get(e);if(!a)throw new Error(`kernel not created: ${e}`);let i=a.kernelType,n=a.kernelName,s=a.kernelEntry,u=a.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${i}] ${n}" is not allowed to be called recursively`);this.currentKernelId=e,u[0]&&(u[1]=u[0](u[1]),u[0]=void 0),we("info",()=>`[WebGPU] Start to run kernel "[${i}] ${n}"...`);let d=this.env.debug;this.temporaryData=[];try{return d&&this.device.pushErrorScope("validation"),s(t,u[1]),0}catch(c){return r.push(Promise.resolve(`[WebGPU] Kernel "[${i}] ${n}" failed. ${c}`)),1}finally{d&&r.push(this.device.popErrorScope().then(c=>c?`GPU validation error for kernel "[${i}] ${n}": ${c.message}`:null));for(let c of this.temporaryData)this.gpuDataManager.release(c.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,a){let i=this.sessionExternalDataMapping.get(e);i||(i=new Map,this.sessionExternalDataMapping.set(e,i));let n=i.get(t),s=this.gpuDataManager.registerExternalBuffer(r,a,n);return i.set(t,[s,r]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let a=await Vn(this,e,t);return vs(a.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){we("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){we("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){we("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let a=0;a<r;a++){let i=this.getComputePassEncoder(),n=e[a];this.writeTimestamp(this.pendingDispatchNumber*2),i.setPipeline(n.computePipeline),i.setBindGroup(0,n.bindGroup),i.dispatchWorkgroups(...n.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[a]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),xp,kn,kp,Tn,Sn,Cn,Tp,Cg,q$=L(()=>{It(),xp=1,kn=()=>xp++,kp=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Tn=(e,t)=>{let r=kp.get(e);if(!r)throw new Error("Unsupported data type.");return t.length>0?Math.ceil(t.reduce((a,i)=>a*i)*r/8):0},Sn=class{constructor(e){this.sessionId=e.sessionId,this.mlContext=e.context,this.mlTensor=e.tensor,this.dataType=e.dataType,this.tensorShape=e.shape}get tensor(){return this.mlTensor}get type(){return this.dataType}get shape(){return this.tensorShape}get byteLength(){return Tn(this.dataType,this.tensorShape)}destroy(){we("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((a,i)=>a===r[i])}},Cn=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,a){let i=this.tensorManager.getMLContext(e);if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,r))return this.wrapper.tensor;if(a){if(this.wrapper.byteLength!==Tn(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let n=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,n,!0,!0),a&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){if(this.wrapper)if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(e);return}else we("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor();this.activeUpload?this.activeUpload.set(e):this.activeUpload=new Uint8Array(e)}async download(e){if(this.activeUpload)if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(this.activeUpload):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(this.activeUpload);return}else return this.activeUpload.buffer;if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Tp=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}reserveTensorId(){let e=kn();return this.tensorTrackersById.set(e,new Cn(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,a,i){we("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${a}, copyOld: ${i}}`);let n=this.tensorTrackersById.get(t);if(!n)throw new Error("Tensor not found.");return n.ensureTensor(e,r,a,i)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){we("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,a){let i=this.getMLContext(e),n=kn(),s=new Sn({sessionId:e,context:i,tensor:t,dataType:r,shape:a});return this.tensorTrackersById.set(n,new Cn(this,s)),this.externalTensors.add(s),n}async getCachedTensor(e,t,r,a,i,n){let s=this.getMLContext(e);for(let[d,c]of this.freeTensors.entries())if(c.canReuseTensor(s,t,r)){we("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, shape: ${r}}`);let f=this.freeTensors.splice(d,1)[0];return f.sessionId=e,f}we("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, shape: ${r}}`);let u=await s.createTensor({dataType:t,shape:r,dimensions:r,usage:a,writable:i,readable:n});return new Sn({sessionId:e,context:s,tensor:u,dataType:t,shape:r})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Cg=(...e)=>new Tp(...e)}),Ba,Sp,Ig,G$=L(()=>{se(),rr(),Mh(),q$(),It(),Ba=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Sp=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),a=Object.keys(t).sort();return r.length===a.length&&r.every((i,n)=>i===a[n]&&e[i]===t[i])},Ig=class{constructor(e){this.tensorManager=Cg(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.temporaryGraphInputs=[],this.temporarySessionTensorIds=new Map,_s(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){we("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){we("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)we("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(a=>a.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let a=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:a}),a}}else if(e===void 0){let r=this.mlContextCache.findIndex(a=>a.options===void 0&&a.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let a=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:a}),a}}let t=this.mlContextCache.findIndex(r=>Sp(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let a=this.mlContextCache.findIndex(i=>i.mlContext===t);a!==-1&&this.mlContextCache.splice(a,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){we("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,a,i){let n=Ba.get(r);if(!n)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,n,a,i)}async createTemporaryTensor(e,t,r){we("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let a=Ba.get(t);if(!a)throw new Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,a,r,!1);let n=this.temporarySessionTensorIds.get(e);return n?n.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!De().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");we("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return vs(r,t)}}registerMLTensor(e,t,r,a){let i=Ba.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);let n=this.tensorManager.registerTensor(e,t,i,a);return we("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${a}} -> {tensorId: ${n}}`),n}registerMLConstant(e,t,r,a,i,n){if(!n)throw new Error("External mounted files are not available.");let s=e;e.startsWith("./")&&(s=e.substring(2));let u=n.get(s);if(!u)throw new Error(`File with name ${s} not found in preloaded files.`);if(t+r>u.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let d=u.slice(t,t+r).buffer,c;switch(i.dataType){case"float32":c=new Float32Array(d);break;case"float16":c=new Uint16Array(d);break;case"int32":c=new Int32Array(d);break;case"uint32":c=new Uint32Array(d);break;case"int64":c=new BigInt64Array(d);break;case"uint64":c=new BigUint64Array(d);break;case"int8":c=new Int8Array(d);break;case"int4":case"uint4":case"uint8":c=new Uint8Array(d);break;default:throw new Error(`Unsupported data type: ${i.dataType} in creating WebNN Constant from external data.`)}return we("verbose",()=>`[WebNN] registerMLConstant {dataType: ${i.dataType}, shape: ${i.shape}}}`),a.constant(i,c)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}flush(){}}}),Eg={};pa(Eg,{init:()=>zg});var Da,Cp,zg,F$=L(()=>{se(),L$(),It(),he(),G$(),Da=class Ag{constructor(t,r,a,i){this.module=t,this.dataType=r,this.data=a,this.dims=i}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(O.size(t)!==O.size(this.dims))throw new Error("Invalid new shape");return new Ag(this.module,this.dataType,this.data,t)}},Cp=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceInfo=t.deviceInfo;let a=e.PTR_SIZE,i=r/e.PTR_SIZE,n=a===4?"i32":"i64";this.opKernelContext=Number(e.getValue(a*i++,n));let s=Number(e.getValue(a*i++,n));this.outputCount=Number(e.getValue(a*i++,n)),this.customDataOffset=Number(e.getValue(a*i++,"*")),this.customDataSize=Number(e.getValue(a*i++,n));let u=[];for(let d=0;d<s;d++){let c=Number(e.getValue(a*i++,n)),f=Number(e.getValue(a*i++,"*")),m=Number(e.getValue(a*i++,n)),g=[];for(let _=0;_<m;_++)g.push(Number(e.getValue(a*i++,n)));u.push(new Da(e,c,f,g))}this.inputs=u}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let r=t?.inputs?.map(s=>typeof s=="number"?this.inputs[s]:s)??this.inputs,a=t?.outputs??[],i=(s,u,d)=>new Da(this.module,u,this.output(s,d),d),n=(s,u)=>{let d=Zt(s,u);if(!d)throw new Error(`Unsupported data type: ${s}`);let c=d>0?this.backend.gpuDataManager.create(d).id:0;return new Da(this.module,s,c,u)};return this.backend.run(e,r,a,i,n,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let a=this.module.PTR_SIZE,i=a===4?"i32":"i64",n=this.module.stackAlloc((1+t.length)*a);this.module.setValue(n,t.length,i);for(let s=0;s<t.length;s++)this.module.setValue(n+a*(s+1),t[s],i);return this.module._JsepOutput(this.opKernelContext,e,n)}catch(a){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${a}`)}finally{this.module.stackRestore(r)}}},zg=async(e,t,r,a)=>{let i=t.jsepInit;if(!i)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let n=new Sg;await n.initialize(r,a),i("webgpu",[n,s=>n.alloc(Number(s)),s=>n.free(s),(s,u,d,c=!1)=>{if(c)we("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(s)}, dst=${Number(u)}, size=${Number(d)}`),n.memcpy(Number(s),Number(u));else{we("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(s)}, gpuDataId=${Number(u)}, size=${Number(d)}`);let f=t.HEAPU8.subarray(Number(s>>>0),Number(s>>>0)+Number(d));n.upload(Number(u),f)}},async(s,u,d)=>{we("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${s}, dataOffset=${u}, size=${d}`),await n.download(Number(s),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+d)>>>0))},(s,u,d)=>n.createKernel(s,Number(u),d,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),s=>n.releaseKernel(s),(s,u,d,c)=>{we("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${s}, contextDataOffset=${u}`);let f=new Cp(t,n,Number(u));return n.computeKernel(Number(s),f,c)},()=>n.captureBegin(),()=>n.captureEnd(),()=>n.replay()])}else{let n=new Ig(r);i("webnn",[n,()=>n.reserveTensorId(),s=>n.releaseTensorId(s),async(s,u,d,c,f)=>n.ensureTensor(s,u,d,c,f),(s,u)=>{n.uploadTensor(s,u)},async(s,u)=>n.downloadTensor(s,u)])}}}),Ip,zs,As,Bt,Ep,ii,Os,Rs,In,Ns,Bs,Ds,Og=L(()=>{Qw(),Jw(),se(),rr(),hs(),Dh(),Ip=(e,t)=>{De()._OrtInit(e,t)!==0&&ke("Can't initialize onnxruntime.")},zs=async e=>{Ip(e.wasm.numThreads,ei(e.logLevel))},As=async(e,t)=>{{let r=(F$(),Xa(Eg)).init;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");let a=e.webgpu.adapter;if(a){if(typeof a.limits!="object"||typeof a.features!="object"||typeof a.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let i=e.webgpu.powerPreference;if(i!==void 0&&i!=="low-power"&&i!=="high-performance")throw new Error(`Invalid powerPreference setting: "${i}"`);let n=e.webgpu.forceFallbackAdapter;if(n!==void 0&&typeof n!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${n}"`);if(a=await navigator.gpu.requestAdapter({powerPreference:i,forceFallbackAdapter:n}),!a)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}await r("webgpu",De(),e,a)}if(t==="webnn"){if(typeof navigator>"u"||!navigator.ml)throw new Error("WebNN is not supported in current environment");await r("webnn",De(),e)}}},Bt=new Map,Ep=e=>{let t=De(),r=t.stackSave();try{let a=t.PTR_SIZE,i=t.stackAlloc(2*a);t._OrtGetInputOutputCount(e,i,i+a)!==0&&ke("Can't get session input/output count.");let n=a===4?"i32":"i64";return[Number(t.getValue(i,n)),Number(t.getValue(i+a,n))]}finally{t.stackRestore(r)}},ii=e=>{let t=De(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Os=async(e,t)=>{let r,a,i=De();Array.isArray(e)?[r,a]=e:e.buffer===i.HEAPU8.buffer?[r,a]=[e.byteOffset,e.byteLength]:[r,a]=ii(e);let n=0,s=0,u=0,d=[],c=[],f=[];try{if([s,d]=Bh(t),t?.externalData&&i.mountExternalData){let w=[];for(let T of t.externalData){let S=typeof T=="string"?T:T.path;w.push(ys(typeof T=="string"?T:T.data).then(I=>{i.mountExternalData(S,I)}))}await Promise.all(w)}for(let w of t?.executionProviders??[])if((typeof w=="string"?w:w.name)==="webnn"){if(i.shouldTransferToMLTensor=!1,typeof w!="string"){let T=w,S=T?.context,I=T?.gpuDevice,A=T?.deviceType,E=T?.powerPreference;S?i.currentContext=S:I?i.currentContext=await i.jsepCreateMLContext(I):i.currentContext=await i.jsepCreateMLContext({deviceType:A,powerPreference:E})}else i.currentContext=await i.jsepCreateMLContext();break}n=await i._OrtCreateSession(r,a,s),n===0&&ke("Can't create a session."),i.jsepOnCreateSession?.(),i.currentContext&&(i.jsepRegisterMLContext(n,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[m,g]=Ep(n),_=!!t?.enableGraphCapture,v=[],b=[],x=[];for(let w=0;w<m;w++){let T=i._OrtGetInputName(n,w);T===0&&ke("Can't get an input name."),c.push(T),v.push(i.UTF8ToString(T))}for(let w=0;w<g;w++){let T=i._OrtGetOutputName(n,w);T===0&&ke("Can't get an output name."),f.push(T);let S=i.UTF8ToString(T);b.push(S);{if(_&&t?.preferredOutputLocation===void 0){x.push("gpu-buffer");continue}let I=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[S]??"cpu";if(I!=="cpu"&&I!=="cpu-pinned"&&I!=="gpu-buffer"&&I!=="ml-tensor")throw new Error(`Not supported preferred output location: ${I}.`);if(_&&I!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${I}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);x.push(I)}}let $=null;return x.some(w=>w==="gpu-buffer"||w==="ml-tensor")&&(u=i._OrtCreateBinding(n),u===0&&ke("Can't create IO binding."),$={handle:u,outputPreferredLocations:x,outputPreferredLocationsEncoded:x.map(w=>Wn(w))}),Bt.set(n,[n,c,f,$,_,!1]),[n,v,b]}catch(m){throw c.forEach(g=>i._OrtFree(g)),f.forEach(g=>i._OrtFree(g)),u!==0&&i._OrtReleaseBinding(u)!==0&&ke("Can't release IO binding."),n!==0&&i._OrtReleaseSession(n)!==0&&ke("Can't release session."),m}finally{i._free(r),s!==0&&i._OrtReleaseSessionOptions(s)!==0&&ke("Can't release session options."),d.forEach(m=>i._free(m)),i.unmountExternalData?.()}},Rs=e=>{let t=De(),r=Bt.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[a,i,n,s,u]=r;s&&(u&&t._OrtClearBoundOutputs(s.handle)!==0&&ke("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&ke("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),i.forEach(d=>t._OrtFree(d)),n.forEach(d=>t._OrtFree(d)),t._OrtReleaseSession(a)!==0&&ke("Can't release session."),Bt.delete(e)},In=async(e,t,r,a,i,n=!1)=>{if(!e){t.push(0);return}let s=De(),u=s.PTR_SIZE,d=e[0],c=e[1],f=e[3],m=f,g,_;if(d==="string"&&(f==="gpu-buffer"||f==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(n&&f!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${i} when enableGraphCapture is true.`);if(f==="gpu-buffer"){let x=e[2].gpuBuffer;_=Zt(ur(d),c);let $=s.jsepRegisterBuffer;if(!$)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');g=$(a,i,x,_)}else if(f==="ml-tensor"){let x=e[2].mlTensor;_=Zt(ur(d),c);let $=s.jsepRegisterMLTensor;if(!$)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');g=$(a,x,ur(d),c)}else{let x=e[2];if(Array.isArray(x)){_=u*x.length,g=s._malloc(_),r.push(g);for(let $=0;$<x.length;$++){if(typeof x[$]!="string")throw new TypeError(`tensor data at index ${$} is not a string`);s.setValue(g+$*u,We(x[$],r),"*")}}else{let $=s.jsepIsGraphInput;if(d!=="string"&&$){let w=s._OrtGetInputName(a,i),T=s.UTF8ToString(w);if($(a,T)){let S=ur(d);_=Zt(S,c),m="ml-tensor";let I=s.jsepCreateTemporaryTensor,A=s.jsepUploadTensor;if(!I||!A)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let E=await I(a,S,c);A(E,new Uint8Array(x.buffer,x.byteOffset,x.byteLength)),g=E}else _=x.byteLength,g=s._malloc(_),r.push(g),s.HEAPU8.set(new Uint8Array(x.buffer,x.byteOffset,_),g)}else _=x.byteLength,g=s._malloc(_),r.push(g),s.HEAPU8.set(new Uint8Array(x.buffer,x.byteOffset,_),g)}}let v=s.stackSave(),b=s.stackAlloc(4*c.length);try{c.forEach(($,w)=>s.setValue(b+w*u,$,u===4?"i32":"i64"));let x=s._OrtCreateTensor(ur(d),g,_,b,c.length,Wn(m));x===0&&ke(`Can't create tensor for input/output. session=${a}, index=${i}.`),t.push(x)}finally{s.stackRestore(v)}},Ns=async(e,t,r,a,i,n)=>{let s=De(),u=s.PTR_SIZE,d=Bt.get(e);if(!d)throw new Error(`cannot run inference. invalid session id: ${e}`);let c=d[0],f=d[1],m=d[2],g=d[3],_=d[4],v=d[5],b=t.length,x=a.length,$=0,w=[],T=[],S=[],I=[],A=s.stackSave(),E=s.stackAlloc(b*u),D=s.stackAlloc(b*u),W=s.stackAlloc(x*u),F=s.stackAlloc(x*u);try{[$,w]=Nh(n);for(let U=0;U<b;U++)await In(r[U],T,I,e,t[U],_);for(let U=0;U<x;U++)await In(i[U],S,I,e,b+a[U],_);for(let U=0;U<b;U++)s.setValue(E+U*u,T[U],"*"),s.setValue(D+U*u,f[t[U]],"*");for(let U=0;U<x;U++)s.setValue(W+U*u,S[U],"*"),s.setValue(F+U*u,m[a[U]],"*");if(g&&!v){let{handle:U,outputPreferredLocations:ne,outputPreferredLocationsEncoded:ge}=g;if(f.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${f.length}).`);for(let Q=0;Q<b;Q++){let me=t[Q];await s._OrtBindInput(U,f[me],T[Q])!==0&&ke(`Can't bind input[${Q}] for session=${e}.`)}for(let Q=0;Q<x;Q++){let me=a[Q];i[Q]?.[3]?s._OrtBindOutput(U,m[me],S[Q],0)!==0&&ke(`Can't bind pre-allocated output[${Q}] for session=${e}.`):s._OrtBindOutput(U,m[me],0,ge[me])!==0&&ke(`Can't bind output[${Q}] to ${ne[Q]} for session=${e}.`)}Bt.set(e,[c,f,m,g,_,!0])}s.jsepOnRunStart?.(c);let P;g?P=await s._OrtRunWithBinding(c,g.handle,x,W,$):P=await s._OrtRun(c,D,E,b,F,x,W,$),P!==0&&ke("failed to call OrtRun().");let G=[];for(let U=0;U<x;U++){let ne=Number(s.getValue(W+U*u,"*"));if(ne===S[U]){G.push(i[U]);continue}let ge=s.stackSave(),Q=s.stackAlloc(4*u),me=!1,_e,X=0;try{s._OrtGetTensorData(ne,Q,Q+u,Q+2*u,Q+3*u)!==0&&ke(`Can't access output tensor data on index ${U}.`);let be=u===4?"i32":"i64",j=Number(s.getValue(Q,be));X=s.getValue(Q+u,"*");let H=s.getValue(Q+u*2,"*"),N=Number(s.getValue(Q+u*3,be)),ie=[];for(let Be=0;Be<N;Be++)ie.push(Number(s.getValue(H+Be*u,be)));s._OrtFree(H)!==0&&ke("Can't free memory for tensor dims.");let Ae=ie.reduce((Be,Oe)=>Be*Oe,1);_e=Ht(j);let Fe=g?.outputPreferredLocations[a[U]];if(_e==="string"){if(Fe==="gpu-buffer"||Fe==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Be=[];for(let Oe=0;Oe<Ae;Oe++){let Pe=s.getValue(X+Oe*u,"*"),ha=s.getValue(X+(Oe+1)*u,"*"),br=Oe===Ae-1?void 0:ha-Pe;Be.push(s.UTF8ToString(Pe,br))}G.push([_e,ie,Be,"cpu"])}else if(Fe==="gpu-buffer"&&Ae>0){let Be=s.jsepGetBuffer;if(!Be)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let Oe=Be(X),Pe=Zt(j,Ae);if(Pe===void 0||!ms(_e))throw new Error(`Unsupported data type: ${_e}`);me=!0,G.push([_e,ie,{gpuBuffer:Oe,download:s.jsepCreateDownloader(Oe,Pe,_e),dispose:()=>{s._OrtReleaseTensor(ne)!==0&&ke("Can't release tensor.")}},"gpu-buffer"])}else if(Fe==="ml-tensor"&&Ae>0){let Be=s.jsepEnsureTensor;if(!Be)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Zt(j,Ae)===void 0||!gs(_e))throw new Error(`Unsupported data type: ${_e}`);let Oe=await Be(e,X,j,ie,!1);me=!0,G.push([_e,ie,{mlTensor:Oe,download:s.jsepCreateMLTensorDownloader(X,_e),dispose:()=>{s.jsepReleaseTensorId(X),s._OrtReleaseTensor(ne)}},"ml-tensor"])}else{let Be=fs(_e),Oe=new Be(Ae);new Uint8Array(Oe.buffer,Oe.byteOffset,Oe.byteLength).set(s.HEAPU8.subarray(X,X+Oe.byteLength)),G.push([_e,ie,Oe,"cpu"])}}finally{s.stackRestore(ge),_e==="string"&&X&&s._free(X),me||s._OrtReleaseTensor(ne),s.jsepOnRunEnd?.(c)}}return g&&!_&&(s._OrtClearBoundOutputs(g.handle)!==0&&ke("Can't clear bound outputs."),Bt.set(e,[c,f,m,g,_,!1])),G}finally{s.stackRestore(A),T.forEach(P=>s._OrtReleaseTensor(P)),S.forEach(P=>s._OrtReleaseTensor(P)),I.forEach(P=>s._free(P)),$!==0&&s._OrtReleaseRunOptions($),w.forEach(P=>s._free(P))}},Bs=e=>{let t=De(),r=Bt.get(e);if(!r)throw new Error("invalid session id");let a=r[0],i=t._OrtEndProfiling(a);i===0&&ke("Can't get an profile file name."),t._OrtFree(i)},Ds=e=>{let t=[];for(let r of e){let a=r[2];!Array.isArray(a)&&"buffer"in a&&t.push(a.buffer)}return t}}),Dt,Ye,sr,Mr,Pr,Ma,En,Pa,qt,Gt,zp,Rg,Ng,Bg,Dg,Mg,Pg,Ug,jg=L(()=>{ft(),Og(),rr(),cs(),Dt=()=>!!Ce.wasm.proxy&&typeof document<"u",sr=!1,Mr=!1,Pr=!1,Pa=new Map,qt=(e,t)=>{let r=Pa.get(e);r?r.push(t):Pa.set(e,[t])},Gt=()=>{if(sr||!Mr||Pr||!Ye)throw new Error("worker not ready")},zp=e=>{switch(e.data.type){case"init-wasm":sr=!1,e.data.err?(Pr=!0,En[1](e.data.err)):(Mr=!0,En[0]()),Ma&&(URL.revokeObjectURL(Ma),Ma=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=Pa.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},Rg=async()=>{if(!Mr){if(sr)throw new Error("multiple calls to 'initWasm()' detected.");if(Pr)throw new Error("previous call to 'initWasm()' failed.");if(sr=!0,Dt())return new Promise((e,t)=>{Ye?.terminate(),Oh().then(([r,a])=>{try{Ye=a,Ye.onerror=n=>t(n),Ye.onmessage=zp,En=[e,t];let i={type:"init-wasm",in:Ce};!i.in.wasm.wasmPaths&&(r||import.meta.url?.startsWith("file:"))&&(i.in.wasm.wasmPaths={wasm:new URL("/webutilio/_astro/ort-wasm-simd-threaded.jsep.D5Jk56-t.wasm",import.meta.url).href}),Ye.postMessage(i),Ma=r}catch(i){t(i)}},t)});try{await ps(Ce.wasm),await zs(Ce),Mr=!0}catch(e){throw Pr=!0,e}finally{sr=!1}}},Ng=async e=>{if(Dt())return Gt(),new Promise((t,r)=>{qt("init-ep",[t,r]);let a={type:"init-ep",in:{epName:e,env:Ce}};Ye.postMessage(a)});await As(Ce,e)},Bg=async e=>Dt()?(Gt(),new Promise((t,r)=>{qt("copy-from",[t,r]);let a={type:"copy-from",in:{buffer:e}};Ye.postMessage(a,[e.buffer])})):ii(e),Dg=async(e,t)=>{if(Dt()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Gt(),new Promise((r,a)=>{qt("create",[r,a]);let i={type:"create",in:{model:e,options:{...t}}},n=[];e instanceof Uint8Array&&n.push(e.buffer),Ye.postMessage(i,n)})}else return Os(e,t)},Mg=async e=>{if(Dt())return Gt(),new Promise((t,r)=>{qt("release",[t,r]);let a={type:"release",in:e};Ye.postMessage(a)});Rs(e)},Pg=async(e,t,r,a,i,n)=>{if(Dt()){if(r.some(s=>s[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(i.some(s=>s))throw new Error("pre-allocated output tensor is not supported for proxy.");return Gt(),new Promise((s,u)=>{qt("run",[s,u]);let d=r,c={type:"run",in:{sessionId:e,inputIndices:t,inputs:d,outputIndices:a,options:n}};Ye.postMessage(c,Ds(d))})}else return Ns(e,t,r,a,i,n)},Ug=async e=>{if(Dt())return Gt(),new Promise((t,r)=>{qt("end-profiling",[t,r]);let a={type:"end-profiling",in:e};Ye.postMessage(a)});Bs(e)}}),zn,Ap,Wg,H$=L(()=>{ft(),jg(),se(),ds(),Dh(),zn=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Ap=e=>{switch(e[3]){case"cpu":return new dt(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!ms(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:a,dispose:i}=e[2];return dt.fromGpuBuffer(r,{dataType:t,dims:e[1],download:a,dispose:i})}case"ml-tensor":{let t=e[0];if(!gs(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:a,dispose:i}=e[2];return dt.fromMLTensor(r,{dataType:t,dims:e[1],download:a,dispose:i})}default:throw new Error(`invalid data location: ${e[3]}`)}},Wg=class{async fetchModelAndCopyToWasmMemory(e){return Bg(await ys(e))}async loadModel(e,t){ht();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames]=await Dg(r,t),tt()}async dispose(){return Mg(this.sessionId)}async run(e,t,r){ht();let a=[],i=[];Object.entries(e).forEach(m=>{let g=m[0],_=m[1],v=this.inputNames.indexOf(g);if(v===-1)throw new Error(`invalid input '${g}'`);a.push(_),i.push(v)});let n=[],s=[];Object.entries(t).forEach(m=>{let g=m[0],_=m[1],v=this.outputNames.indexOf(g);if(v===-1)throw new Error(`invalid output '${g}'`);n.push(_),s.push(v)});let u=a.map((m,g)=>zn(m,()=>`input "${this.inputNames[i[g]]}"`)),d=n.map((m,g)=>m?zn(m,()=>`output "${this.outputNames[s[g]]}"`):null),c=await Pg(this.sessionId,i,u,s,d,r),f={};for(let m=0;m<c.length;m++)f[this.outputNames[s[m]]]=n[m]??Ap(c[m]);return tt(),f}startProfiling(){}endProfiling(){Ug(this.sessionId)}}}),Vg={};pa(Vg,{OnnxruntimeWebAssemblyBackend:()=>es,initializeFlags:()=>Yn,wasmBackend:()=>Lg});var Yn,es,Lg,Z$=L(()=>{ft(),jg(),H$(),Yn=()=>{if((typeof Ce.wasm.initTimeout!="number"||Ce.wasm.initTimeout<0)&&(Ce.wasm.initTimeout=0),Ce.wasm.simd===!1&&console.warn('Deprecated property "env.wasm.simd" is set to false. non-SIMD build is no longer provided, and this setting will be ignored.'),typeof Ce.wasm.proxy!="boolean"&&(Ce.wasm.proxy=!1),typeof Ce.wasm.trace!="boolean"&&(Ce.wasm.trace=!1),typeof Ce.wasm.numThreads!="number"||!Number.isInteger(Ce.wasm.numThreads)||Ce.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Ce.wasm.numThreads=1;else{let e=typeof navigator>"u"?Rw("node:os").cpus().length:navigator.hardwareConcurrency;Ce.wasm.numThreads=Math.min(4,Math.ceil((e||1)/2))}},es=class{async init(e){Yn(),await Rg(),await Ng(e)}async createInferenceSessionHandler(e,t){let r=new Wg;return await r.loadModel(e,t),Promise.resolve(r)}},Lg=new es});ft();ft();ft();var K$="1.21.0",Q$=Sh;{let e=(Z$(),Xa(Vg)).wasmBackend;Kt("webgpu",e,5),Kt("webnn",e,5),Kt("cpu",e,10),Kt("wasm",e,10)}Object.defineProperty(Ce.versions,"web",{value:K$,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const J$=Object.freeze(Object.defineProperty({__proto__:null,get InferenceSession(){return ls},get TRACE(){return la},get TRACE_FUNC_BEGIN(){return ht},get TRACE_FUNC_END(){return tt},get Tensor(){return dt},default:Q$,get env(){return Ce},get registerBackend(){return Kt}},Symbol.toStringTag,{value:"Module"}));Ce.wasm.wasmPath="/models/";const i1=({lang:e})=>{const t=ov(e),[r,a]=at.useState(null),[i,n]=at.useState(null),[s,u]=at.useState(null),[d,c]=at.useState(!1),[f,m]=at.useState(null),[g,_]=at.useState(!1),[v,b]=at.useState(null),x=at.useRef(null),$=t("components.backgroundRemover.loadingPhrases"),w=uv(d,$),T=at.useRef(null);at.useEffect(()=>{const G=T.current;return()=>{s&&URL.revokeObjectURL(s),G&&URL.revokeObjectURL(G)}},[s]);const S=at.useCallback(async G=>{if(!G)return;c(!0),u(null),m(null),T.current&&URL.revokeObjectURL(T.current);const U=URL.createObjectURL(G);n(U),T.current=U;try{const ne=await Ew(G,{onProgress:ge=>{b(ge.value/ge.total)}});ne?u(URL.createObjectURL(ne)):m(t("components.backgroundRemover.errorProcessing"))}catch(ne){m(`${t("components.backgroundRemover.errorProcessing")}: ${ne instanceof Error?ne.message:String(ne)}`)}finally{c(!1)}},[t,b]),I=G=>{G&&G.type.startsWith("image/")?(a(G),b(null),S(G)):(m(t("components.backgroundRemover.errorInvalidFile")),a(null),n(null),u(null),b(null))},A=G=>{I(G.target.files?.[0]||null)},E=G=>{G.preventDefault(),G.stopPropagation(),_(!1),I(G.dataTransfer.files?.[0]||null)},D=G=>{G.preventDefault(),G.stopPropagation(),_(!0)},W=G=>{G.preventDefault(),G.stopPropagation(),_(!1)},F=()=>{const G=t("components.backgroundRemover.downloadName");return r?`${r.name.substring(0,r.name.lastIndexOf("."))}-${G}.png`:`image-${G}.png`},P=()=>{a(null),n(null),u(null),m(null),b(null)};return Ne.jsxDEV("div",{className:"relative bg-white p-6 rounded-lg shadow-md dark:bg-gray-800",children:[d&&Ne.jsxDEV(sv,{text:w,progress:v},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:121,columnNumber:21},void 0),Ne.jsxDEV("input",{type:"file",accept:"image/*",onChange:A,className:"hidden",ref:x,disabled:d,"aria-label":t("components.backgroundRemover.selectImage")},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:123,columnNumber:7},void 0),!r&&Ne.jsxDEV("div",{onDrop:E,onDragOver:D,onDragLeave:W,className:`flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-lg transition-colors ${g?"border-purple-600 bg-purple-50 dark:bg-gray-700":"border-gray-300 dark:border-gray-600"}`,children:[Ne.jsxDEV("p",{className:"text-gray-500 dark:text-gray-400 mb-4",children:t("components.backgroundRemover.dragAndDrop")},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:139,columnNumber:11},void 0),Ne.jsxDEV("button",{onClick:()=>x.current?.click(),disabled:d,className:"w-auto bg-purple-600 text-white font-bold py-2 px-4 rounded-md hover:bg-purple-700 transition-colors disabled:bg-purple-400 dark:disabled:bg-purple-800",children:t("components.backgroundRemover.selectImage")},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:140,columnNumber:11},void 0)]},void 0,!0,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:134,columnNumber:10},void 0),f&&Ne.jsxDEV("p",{className:"mt-4 text-center text-red-500",children:f},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:150,columnNumber:17},void 0),r&&Ne.jsxDEV("div",{className:`mt-6 text-center ${d?"opacity-20":""}`,children:[Ne.jsxDEV("div",{className:"grid md:grid-cols-2 gap-6",children:[Ne.jsxDEV("div",{children:[Ne.jsxDEV("h3",{className:"text-lg font-semibold dark:text-gray-200",children:t("components.backgroundRemover.original")},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:156,columnNumber:17},void 0),Ne.jsxDEV("div",{className:"mt-2 flex items-center justify-center h-80 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden",children:i&&Ne.jsxDEV("img",{src:i,alt:t("components.backgroundRemover.original"),className:"max-h-full max-w-full"},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:158,columnNumber:35},void 0)},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:157,columnNumber:17},void 0)]},void 0,!0,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:155,columnNumber:15},void 0),Ne.jsxDEV("div",{children:[Ne.jsxDEV("h3",{className:"text-lg font-semibold dark:text-gray-200",children:t("components.backgroundRemover.result")},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:162,columnNumber:17},void 0),Ne.jsxDEV("div",{className:"mt-2 flex items-center justify-center h-80 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden",style:{backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Crect width='10' height='10' fill='%23eee'/%3E%3Crect x='10' y='10' width='10' height='10' fill='%23eee'/%3E%3C/svg%3E")`},children:s?Ne.jsxDEV("img",{src:s,alt:t("components.backgroundRemover.altResult"),className:"max-h-full max-w-full"},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:164,columnNumber:35},void 0):Ne.jsxDEV("p",{className:"text-gray-500 dark:text-gray-400",children:t("components.backgroundRemover.resultHere")},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:164,columnNumber:148},void 0)},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:163,columnNumber:17},void 0),s&&Ne.jsxDEV("a",{href:s,download:F(),className:"mt-4 inline-block bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-600 transition-colors",children:t("components.backgroundRemover.download")},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:167,columnNumber:19},void 0)]},void 0,!0,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:161,columnNumber:15},void 0)]},void 0,!0,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:154,columnNumber:13},void 0),Ne.jsxDEV("button",{onClick:P,className:"w-full mt-4 text-sm text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400",children:t("components.backgroundRemover.selectAnother")},void 0,!1,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:177,columnNumber:11},void 0)]},void 0,!0,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:153,columnNumber:9},void 0)]},void 0,!0,{fileName:"C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/tools/images/BackgroundRemover.tsx",lineNumber:120,columnNumber:5},void 0)};export{i1 as default};
