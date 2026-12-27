// Smaller textures for the spiral. Detail and video sources remain unchanged.
const spiralCards={"./media/bc4e8714e73206e81a491cf47872362b56248e21.webp":"./media/card-7e139c765268.webp","./media/e75469e0b83742c90a892e6636b62de3aa000caa.webp":"./media/card-7f6da2254d49.webp","./media/b9fb91b735599b809ebb018629a68e1a4007874f.webp":"./media/card-084633a108a1.webp","./media/b8913504c00cd207daf36c4e7546e05a23085729.webp":"./media/card-e6d81ef8e2ba.webp","./media/dd01387d114c4b1eddc461b6646f1d365e1e5758.webp":"./media/card-43f4268be863.webp","./media/25ea09ded43f2162755782bf4c4e23475de4df88.png":"./media/card-be894080f3e0.webp","./media/ea4407e662da0f772aa2734f7b91e4c53be4703e.png":"./media/card-36ceae0eb11c.webp","./media/eac3648e7f09d62be4053ffa15701c3ab6ccb478.png":"./media/card-87aaead7d22d.webp","./media/8bce99ad64f6161d072af93141d6623e1751db9c.png":"./media/card-24f3435fa1e6.webp","./media/52faa81db316cd6a737624f1c00d8becae243ba7.png":"./media/card-4a99754b5ce2.webp","./media/3cb2ce6772e7861e6da731bcbb5fe4ec40c141e1.png":"./media/card-911fe3a5d82e.webp","./media/9e9e251a725f7b05288d4ad121c1bbb4c11b883d.png":"./media/card-597d41a136b1.webp"};
(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var hh={exports:{}},Ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wv;function dM(){if(Wv)return Ml;Wv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return Ml.Fragment=n,Ml.jsx=a,Ml.jsxs=a,Ml}var Zv;function hM(){return Zv||(Zv=1,hh.exports=dM()),hh.exports}var Dn=hM(),ph={exports:{}},me={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jv;function pM(){if(jv)return me;jv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function A(I){return I===null||typeof I!="object"?null:(I=M&&I[M]||I["@@iterator"],typeof I=="function"?I:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function z(I,ht,et){this.props=I,this.context=ht,this.refs=S,this.updater=et||R}z.prototype.isReactComponent={},z.prototype.setState=function(I,ht){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ht,"setState")},z.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function P(){}P.prototype=z.prototype;function D(I,ht,et){this.props=I,this.context=ht,this.refs=S,this.updater=et||R}var G=D.prototype=new P;G.constructor=D,y(G,z.prototype),G.isPureReactComponent=!0;var F=Array.isArray;function L(){}var q={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function C(I,ht,et){var rt=et.ref;return{$$typeof:o,type:I,key:ht,ref:rt!==void 0?rt:null,props:et}}function X(I,ht){return C(I.type,ht,I.props)}function j(I){return typeof I=="object"&&I!==null&&I.$$typeof===o}function ut(I){var ht={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(et){return ht[et]})}var gt=/\/+/g;function ft(I,ht){return typeof I=="object"&&I!==null&&I.key!=null?ut(""+I.key):ht.toString(36)}function k(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(L,L):(I.status="pending",I.then(function(ht){I.status==="pending"&&(I.status="fulfilled",I.value=ht)},function(ht){I.status==="pending"&&(I.status="rejected",I.reason=ht)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function ot(I,ht,et,rt,Tt){var Ut=typeof I;(Ut==="undefined"||Ut==="boolean")&&(I=null);var Ct=!1;if(I===null)Ct=!0;else switch(Ut){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(I.$$typeof){case o:case n:Ct=!0;break;case v:return Ct=I._init,ot(Ct(I._payload),ht,et,rt,Tt)}}if(Ct)return Tt=Tt(I),Ct=rt===""?"."+ft(I,0):rt,F(Tt)?(et="",Ct!=null&&(et=Ct.replace(gt,"$&/")+"/"),ot(Tt,ht,et,"",function(O){return O})):Tt!=null&&(j(Tt)&&(Tt=X(Tt,et+(Tt.key==null||I&&I.key===Tt.key?"":(""+Tt.key).replace(gt,"$&/")+"/")+Ct)),ht.push(Tt)),1;Ct=0;var Rt=rt===""?".":rt+":";if(F(I))for(var Xt=0;Xt<I.length;Xt++)rt=I[Xt],Ut=Rt+ft(rt,Xt),Ct+=ot(rt,ht,et,Ut,Tt);else if(Xt=A(I),typeof Xt=="function")for(I=Xt.call(I),Xt=0;!(rt=I.next()).done;)rt=rt.value,Ut=Rt+ft(rt,Xt++),Ct+=ot(rt,ht,et,Ut,Tt);else if(Ut==="object"){if(typeof I.then=="function")return ot(k(I),ht,et,rt,Tt);throw ht=String(I),Error("Objects are not valid as a React child (found: "+(ht==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ht)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function $(I,ht,et){if(I==null)return I;var rt=[],Tt=0;return ot(I,rt,"","",function(Ut){return ht.call(et,Ut,Tt++)}),rt}function Mt(I){if(I._status===-1){var ht=I._result,et=ht();et.then(function(rt){(I._status===0||I._status===-1)&&(I._status=1,I._result=rt,et.status===void 0&&(et.status="fulfilled",et.value=rt))},function(rt){(I._status===0||I._status===-1)&&(I._status=2,I._result=rt,et.status===void 0&&(et.status="rejected",et.reason=rt))}),I._status===-1&&(I._status=0,I._result=et)}if(I._status===1)return I._result.default;throw I._result}var Et=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ht=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(ht))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)};function Yt(I){var ht=q.T,et={};et.types=ht!==null?ht.types:null,q.T=et;try{var rt=I(),Tt=q.S;Tt!==null&&Tt(et,rt),typeof rt=="object"&&rt!==null&&typeof rt.then=="function"&&rt.then(L,Et)}catch(Ut){Et(Ut)}finally{ht!==null&&et.types!==null&&(ht.types=et.types),q.T=ht}}function le(I){var ht=q.T;if(ht!==null){var et=ht.types;et===null?ht.types=[I]:et.indexOf(I)===-1&&et.push(I)}else Yt(le.bind(null,I))}var Te={map:$,forEach:function(I,ht,et){$(I,function(){ht.apply(this,arguments)},et)},count:function(I){var ht=0;return $(I,function(){ht++}),ht},toArray:function(I){return $(I,function(ht){return ht})||[]},only:function(I){if(!j(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return me.Activity=p,me.Children=Te,me.Component=z,me.Fragment=a,me.Profiler=u,me.PureComponent=D,me.StrictMode=s,me.Suspense=_,me.ViewTransition=x,me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=q,me.__COMPILER_RUNTIME={__proto__:null,c:function(I){return q.H.useMemoCache(I)}},me.addTransitionType=le,me.cache=function(I){return function(){return I.apply(null,arguments)}},me.cacheSignal=function(){return null},me.cloneElement=function(I,ht,et){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var rt=y({},I.props),Tt=I.key;if(ht!=null)for(Ut in ht.key!==void 0&&(Tt=""+ht.key),ht)!w.call(ht,Ut)||Ut==="key"||Ut==="__self"||Ut==="__source"||Ut==="ref"&&ht.ref===void 0||(rt[Ut]=ht[Ut]);var Ut=arguments.length-2;if(Ut===1)rt.children=et;else if(1<Ut){for(var Ct=Array(Ut),Rt=0;Rt<Ut;Rt++)Ct[Rt]=arguments[Rt+2];rt.children=Ct}return C(I.type,Tt,rt)},me.createContext=function(I){return I={$$typeof:d,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:f,_context:I},I},me.createElement=function(I,ht,et){var rt,Tt={},Ut=null;if(ht!=null)for(rt in ht.key!==void 0&&(Ut=""+ht.key),ht)w.call(ht,rt)&&rt!=="key"&&rt!=="__self"&&rt!=="__source"&&(Tt[rt]=ht[rt]);var Ct=arguments.length-2;if(Ct===1)Tt.children=et;else if(1<Ct){for(var Rt=Array(Ct),Xt=0;Xt<Ct;Xt++)Rt[Xt]=arguments[Xt+2];Tt.children=Rt}if(I&&I.defaultProps)for(rt in Ct=I.defaultProps,Ct)Tt[rt]===void 0&&(Tt[rt]=Ct[rt]);return C(I,Ut,Tt)},me.createRef=function(){return{current:null}},me.forwardRef=function(I){return{$$typeof:h,render:I}},me.isValidElement=j,me.lazy=function(I){return{$$typeof:v,_payload:{_status:-1,_result:I},_init:Mt}},me.memo=function(I,ht){return{$$typeof:g,type:I,compare:ht===void 0?null:ht}},me.startTransition=Yt,me.unstable_useCacheRefresh=function(){return q.H.useCacheRefresh()},me.use=function(I){return q.H.use(I)},me.useActionState=function(I,ht,et){return q.H.useActionState(I,ht,et)},me.useCallback=function(I,ht){return q.H.useCallback(I,ht)},me.useContext=function(I){return q.H.useContext(I)},me.useDebugValue=function(){},me.useDeferredValue=function(I,ht){return q.H.useDeferredValue(I,ht)},me.useEffect=function(I,ht){return q.H.useEffect(I,ht)},me.useEffectEvent=function(I){return q.H.useEffectEvent(I)},me.useId=function(){return q.H.useId()},me.useImperativeHandle=function(I,ht,et){return q.H.useImperativeHandle(I,ht,et)},me.useInsertionEffect=function(I,ht){return q.H.useInsertionEffect(I,ht)},me.useLayoutEffect=function(I,ht){return q.H.useLayoutEffect(I,ht)},me.useMemo=function(I,ht){return q.H.useMemo(I,ht)},me.useOptimistic=function(I,ht){return q.H.useOptimistic(I,ht)},me.useReducer=function(I,ht,et){return q.H.useReducer(I,ht,et)},me.useRef=function(I){return q.H.useRef(I)},me.useState=function(I){return q.H.useState(I)},me.useSyncExternalStore=function(I,ht,et){return q.H.useSyncExternalStore(I,ht,et)},me.useTransition=function(){return q.H.useTransition()},me.version="19.3.1",me}var Kv;function Ip(){return Kv||(Kv=1,ph.exports=pM()),ph.exports}var xn=Ip(),mh={exports:{}},El={},gh={exports:{}},_h={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qv;function mM(){return Qv||(Qv=1,(function(o){function n(k,ot){var $=k.length;k.push(ot);t:for(;0<$;){var Mt=$-1>>>1,Et=k[Mt];if(0<u(Et,ot))k[Mt]=ot,k[$]=Et,$=Mt;else break t}}function a(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var ot=k[0],$=k.pop();if($!==ot){k[0]=$;t:for(var Mt=0,Et=k.length,Yt=Et>>>1;Mt<Yt;){var le=2*(Mt+1)-1,Te=k[le],I=le+1,ht=k[I];if(0>u(Te,$))I<Et&&0>u(ht,Te)?(k[Mt]=ht,k[I]=$,Mt=I):(k[Mt]=Te,k[le]=$,Mt=le);else if(I<Et&&0>u(ht,$))k[Mt]=ht,k[I]=$,Mt=I;else break t}}return ot}function u(k,ot){var $=k.sortIndex-ot.sortIndex;return $!==0?$:k.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var _=[],g=[],v=1,p=null,x=3,M=!1,A=!1,R=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function D(k){for(var ot=a(g);ot!==null;){if(ot.callback===null)s(g);else if(ot.startTime<=k)s(g),ot.sortIndex=ot.expirationTime,n(_,ot);else break;ot=a(g)}}function G(k){if(R=!1,D(k),!A)if(a(_)!==null)A=!0,F||(F=!0,j());else{var ot=a(g);ot!==null&&ft(G,ot.startTime-k)}}var F=!1,L=-1,q=5,w=-1;function C(){return y?!0:!(o.unstable_now()-w<q)}function X(){if(y=!1,F){var k=o.unstable_now();w=k;var ot=!0;try{t:{A=!1,R&&(R=!1,z(L),L=-1),M=!0;var $=x;try{e:{for(D(k),p=a(_);p!==null&&!(p.expirationTime>k&&C());){var Mt=p.callback;if(typeof Mt=="function"){p.callback=null,x=p.priorityLevel;var Et=Mt(p.expirationTime<=k);if(k=o.unstable_now(),typeof Et=="function"){p.callback=Et,D(k),ot=!0;break e}p===a(_)&&s(_),D(k)}else s(_);p=a(_)}if(p!==null)ot=!0;else{var Yt=a(g);Yt!==null&&ft(G,Yt.startTime-k),ot=!1}}break t}finally{p=null,x=$,M=!1}ot=void 0}}finally{ot?j():F=!1}}}var j;if(typeof P=="function")j=function(){P(X)};else if(typeof MessageChannel<"u"){var ut=new MessageChannel,gt=ut.port2;ut.port1.onmessage=X,j=function(){gt.postMessage(null)}}else j=function(){S(X,0)};function ft(k,ot){L=S(function(){k(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(k){switch(x){case 1:case 2:case 3:var ot=3;break;default:ot=x}var $=x;x=ot;try{return k()}finally{x=$}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(k,ot){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var $=x;x=k;try{return ot()}finally{x=$}},o.unstable_scheduleCallback=function(k,ot,$){var Mt=o.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?Mt+$:Mt):$=Mt,k){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=$+Et,k={id:v++,callback:ot,priorityLevel:k,startTime:$,expirationTime:Et,sortIndex:-1},$>Mt?(k.sortIndex=$,n(g,k),a(_)===null&&k===a(g)&&(R?(z(L),L=-1):R=!0,ft(G,$-Mt))):(k.sortIndex=Et,n(_,k),A||M||(A=!0,F||(F=!0,j()))),k},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(k){var ot=x;return function(){var $=x;x=ot;try{return k.apply(this,arguments)}finally{x=$}}}})(_h)),_h}var Jv;function gM(){return Jv||(Jv=1,gh.exports=mM()),gh.exports}var vh={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $v;function _M(){if($v)return Bn;$v=1;var o=Ip();function n(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===d?d:""+M,children:v,containerInfo:p,implementation:x}}var _=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Bn.browser=function(v){return{$$typeof:f,_reason:v}},Bn.createPortal=function(v,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(n(299));return h(v,p,null,x)},Bn.flushSync=function(v){var p=_.T,x=s.p;try{if(_.T=null,s.p=2,v)return v()}finally{_.T=p,s.p=x,s.d.f()}},Bn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},Bn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Bn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var x=p.as,M=g(x,p.crossOrigin),A=typeof p.integrity=="string"?p.integrity:void 0,R=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:A,fetchPriority:R}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:A,fetchPriority:R,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Bn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=g(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},Bn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,M=g(x,p.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Bn.preloadModule=function(v,p){if(typeof v=="string")if(p){var x=g(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},Bn.requestFormReset=function(v){s.d.r(v)},Bn.unstable_batchedUpdates=function(v,p){return v(p)},Bn.useFormState=function(v,p,x){return _.H.useFormState(v,p,x)},Bn.useFormStatus=function(){return _.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var t0;function vM(){if(t0)return vh.exports;t0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),vh.exports=_M(),vh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e0;function xM(){if(e0)return El;e0=1;var o=gM(),n=Ip(),a=vM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function d(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function h(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function _(t){if(f(t)!==t)throw Error(s(188))}function g(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return _(l),t;if(c===r)return _(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var m=!1,E=l.child;E;){if(E===i){m=!0,i=l,r=c;break}if(E===r){m=!0,r=l,i=c;break}E=E.sibling}if(!m){for(E=c.child;E;){if(E===i){m=!0,i=c,r=l;break}if(E===r){m=!0,r=c,i=l;break}E=E.sibling}if(!m)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function v(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=v(t),e!==null)return e;t=t.sibling}return null}function p(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&p(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function A(t){var e=[null,null],i=x(t);return i===null||R(e,t,i.child,{foundSelf:!1}),e}function R(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&R(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,z=null;function P(t,e,i){return t===i?!0:t===e?(S=t,!0):!1}function D(t,e,i){return t===i?(z=t,!1):t===e?(z!==null&&(S=t),!0):!1}function G(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var L=Object.assign,q=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),X=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),ut=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),ft=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),$=Symbol.for("react.suspense_list"),Mt=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Yt=Symbol.for("react.activity"),le=Symbol.for("react.legacy_hidden"),Te=Symbol.for("react.memo_cache_sentinel"),I=Symbol.for("react.view_transition"),ht=Symbol.for("react.recoverable"),et=Symbol.iterator;function rt(t){return t===null||typeof t!="object"?null:(t=et&&t[et]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Ut(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case X:return"Fragment";case ut:return"Profiler";case j:return"StrictMode";case ot:return"Suspense";case $:return"SuspenseList";case Yt:return"Activity";case I:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ft:return t.displayName||"Context";case gt:return(t._context.displayName||"Context")+".Consumer";case k:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mt:return e=t.displayName||null,e!==null?e:Ut(t.type)||"Memo";case Et:e=t._payload,t=t._init;try{return Ut(t(e))}catch{}}return null}var Ct=Array.isArray,Rt=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O={pending:!1,data:null,method:null,action:null},Oe=[],oe=-1;function Vt(t){return{current:t}}function W(t){0>oe||(t.current=Oe[oe],Oe[oe]=null,oe--)}function se(t,e){oe++,Oe[oe]=t.current,t.current=e}var Ft=Vt(null),de=Vt(null),Pe=Vt(null),qe=Vt(null);function U(t,e){switch(se(Pe,e),se(de,t),se(Ft,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?nv(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=nv(e),t=iv(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}W(Ft),se(Ft,t)}function T(){W(Ft),W(de),W(Pe)}function it(t){var e=t.memoizedState;e!==null&&(Zs._currentValue=e.memoizedState,se(qe,t)),e=Ft.current;var i=iv(e,t.type);e!==i&&(se(de,t),se(Ft,i))}function mt(t){de.current===t&&(W(Ft),W(de)),qe.current===t&&(W(qe),Zs._currentValue=O)}var yt,pt;function Wt(t){if(yt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);yt=e&&e[1]||"",pt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+yt+t+pt}var Ot=!1;function Kt(t,e){if(!t||Ot)return"";Ot=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(It){var Z=It}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(It){Z=It}vt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(It){Z=It}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(It){if(It&&Z&&typeof It.stack=="string")return[It.stack,Z.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),m=c[0],E=c[1];if(m&&E){var N=m.split(`
`),Q=E.split(`
`);for(l=r=0;r<N.length&&!N[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Q.length&&!Q[l].includes("DetermineComponentFrameRoot");)l++;if(r===N.length||l===Q.length)for(r=N.length-1,l=Q.length-1;1<=r&&0<=l&&N[r]!==Q[l];)l--;for(;1<=r&&0<=l;r--,l--)if(N[r]!==Q[l]){if(r!==1||l!==1)do if(r--,l--,0>l||N[r]!==Q[l]){var st=`
`+N[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=l);break}}}finally{Ot=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Wt(i):""}function te(t,e){switch(t.tag){case 26:case 27:case 5:return Wt(t.type);case 16:return Wt("Lazy");case 13:return t.child!==e&&e!==null?Wt("Suspense Fallback"):Wt("Suspense");case 19:return Wt("SuspenseList");case 0:case 15:return Kt(t.type,!1);case 11:return Kt(t.type.render,!1);case 1:return Kt(t.type,!0);case 31:return Wt("Activity");case 30:return Wt("ViewTransition");default:return""}}function At(t){try{var e="",i=null;do e+=te(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var zt=Object.prototype.hasOwnProperty,ae=o.unstable_scheduleCallback,Qt=o.unstable_cancelCallback,Pt=o.unstable_shouldYield,pe=o.unstable_requestPaint,H=o.unstable_now,Nt=o.unstable_getCurrentPriorityLevel,Dt=o.unstable_ImmediatePriority,kt=o.unstable_UserBlockingPriority,bt=o.unstable_NormalPriority,xt=o.unstable_LowPriority,Gt=o.unstable_IdlePriority,he=o.log,ue=o.unstable_setDisableYieldValue,_e=null,en=null;function ee(t){if(typeof he=="function"&&ue(t),en&&typeof en.setStrictMode=="function")try{en.setStrictMode(_e,t)}catch{}}var hn=Math.clz32?Math.clz32:Tr,Jn=Math.log,fa=Math.LN2;function Tr(t){return t>>>=0,t===0?32:31-(Jn(t)/fa|0)|0}var da=256,Fn=262144,zi=4194304;function Nn(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Pi(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=Nn(r):(m&=E,m!==0?l=Nn(m):i||(i=E&~t,i!==0&&(l=Nn(i))))):(E=r&~c,E!==0?l=Nn(E):m!==0?l=Nn(m):i||(i=r&~t,i!==0&&(l=Nn(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Ii(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function br(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-hn(i),l=1<<r;e|=t[r],i&=~l}return e}function us(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ct(){var t=zi;return zi<<=1,(zi&62914560)===0&&(zi=4194304),t}function Ht(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function Jt(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ce(t,e,i,r,l,c){var m=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,N=t.expirationTimes,Q=t.hiddenUpdates;for(i=m&~i;0<i;){var st=31-hn(i),vt=1<<st;E[st]=0,N[st]=-1;var Z=Q[st];if(Z!==null)for(Q[st]=null,st=0;st<Z.length;st++){var at=Z[st];at!==null&&(at.lane&=-536870913)}i&=~vt}r!==0&&b(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(m&~e))}function b(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-hn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function V(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-hn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function tt(t,e){var i=e&-e;return i=(i&42)!==0?1:J(i),(i&(t.suspendedLanes|e))!==0?0:i}function J(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Y(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function dt(){var t=Xt.p;return t!==0?t:(t=window.event,t===void 0?32:Hv(t.type))}function St(t,e){var i=Xt.p;try{return Xt.p=t,e()}finally{Xt.p=i}}var Lt=Math.random().toString(36).slice(2),wt="__reactFiber$"+Lt,qt="__reactProps$"+Lt,ne="__reactContainer$"+Lt,jt="__reactEvents$"+Lt,Me="__reactListeners$"+Lt,Ie="__reactHandles$"+Lt,Ze="__reactResources$"+Lt,He="__reactMarker$"+Lt,Be="__reactLoad$"+Lt;function ie(t){delete t[wt],delete t[qt],delete t[Me],delete t[Ie]}function ze(t){var e;if(e=t[wt])return e;for(var i=t.parentNode;i;){if(e=i[ne]||i[wt]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=Sv(t);t!==null;){if(i=t[wt])return i;t=Sv(t)}return e}t=i,i=t.parentNode}return null}function ve(t){if(t=t[wt]||t[ne]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function un(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function bn(t){var e=t[Ze];return e||(e=t[Ze]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function De(t){t[He]=!0}function oi(t){t[Be]=void 0}var Ye=new Set,Ve={};function ge(t,e){xe(t,e),xe(t+"Capture",e)}function xe(t,e){for(Ve[t]=e,t=0;t<e.length;t++)Ye.add(e[t])}var yn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$n={},yi={};function Ar(t){return zt.call(yi,t)?!0:zt.call($n,t)?!1:yn.test(t)?yi[t]=!0:($n[t]=!0,!1)}var Re=!1;function Ha(){var t=Re;return Re=!1,t}function ti(t,e,i){if(Ar(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function cs(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function li(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function Xn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Gl(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Xl(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(m){i=""+m,c.call(this,m)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(m){i=""+m},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function fs(t){if(!t._valueTracker){var e=Gl(t)?"checked":"value";t._valueTracker=Xl(t,e,""+t[e])}}function kl(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Gl(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var qc=/[\n"\\]/g;function kn(t){return t.replace(qc,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Co(t,e,i,r,l,c,m,E){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),e!=null?m==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Xn(e)):t.value!==""+Xn(e)&&(t.value=""+Xn(e)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),e!=null?m==="number"&&t.value==e?ds(t,Xn(t.value)):ds(t,Xn(e)):i!=null?ds(t,Xn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+Xn(E):t.removeAttribute("name")}function wo(t,e,i,r,l,c,m,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){fs(t);return}i=i!=null?""+Xn(i):"",e=e!=null?""+Xn(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),fs(t)}function ds(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function ha(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+Xn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Do(t,e,i){if(e!=null&&(e=""+Xn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+Xn(i):""}function Va(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=Xn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),fs(t)}function Mi(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var pa=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ql(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||pa.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Yl(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Re=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(ql(t,l,r),Re=!0)}else for(var c in e)e.hasOwnProperty(c)&&ql(t,c,e[c])}function Uo(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Yc=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Wc=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function hs(t){return Wc.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ei(){}var No=null;function Lo(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ps=null,ms=null;function Kp(t){var e=ve(t);if(e&&(t=e.stateNode)){var i=t[qt]||null;t:switch(t=e.stateNode,e.type){case"input":if(Co(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+kn(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[qt]||null;if(!l)throw Error(s(90));Co(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&kl(r)}break t;case"textarea":Do(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&ha(t,!!i.multiple,e,!1)}}}var Zc=!1;function Qp(t,e,i){if(Zc)return t(e,i);Zc=!0;try{var r=t(e);return r}finally{if(Zc=!1,(ps!==null||ms!==null)&&(Yu(),ps&&(e=ps,t=ms,ms=ps=null,Kp(e),t)))for(e=0;e<t.length;e++)Kp(t[e])}}function Oo(t,e){var i=t.stateNode;if(i===null)return null;var r=i[qt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var ma=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),jc=!1;if(ma)try{var zo={};Object.defineProperty(zo,"passive",{get:function(){jc=!0}}),window.addEventListener("test",zo,zo),window.removeEventListener("test",zo,zo)}catch{jc=!1}var Ga=null,Kc=null,Wl=null;function Jp(){if(Wl)return Wl;var t,e=Kc,i=e.length,r,l="value"in Ga?Ga.value:Ga.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var m=i-t;for(r=1;r<=m&&e[i-r]===l[c-r];r++);return Wl=l.slice(t,1<r?1-r:void 0)}function Zl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function jl(){return!0}function $p(){return!1}function qn(t){function e(i,r,l,c,m){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?jl:$p,this.isPropagationStopped=$p,this}return L(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=jl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=jl)},persist:function(){},isPersistent:jl}),e}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kl=qn(Xa),Po=L({},Xa,{view:0,detail:0}),Ix=qn(Po),Qc,Jc,Io,Ql=L({},Po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Io&&(Io&&t.type==="mousemove"?(Qc=t.screenX-Io.screenX,Jc=t.screenY-Io.screenY):Jc=Qc=0,Io=t),Qc)},movementY:function(t){return"movementY"in t?t.movementY:Jc}}),tm=qn(Ql),Bx=L({},Ql,{dataTransfer:0}),Fx=qn(Bx),Hx=L({},Po,{relatedTarget:0}),$c=qn(Hx),Vx=L({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),Gx=qn(Vx),Xx=L({},Xa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),kx=qn(Xx),qx=L({},Xa,{data:0}),em=qn(qx),Yx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Zx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Zx[t])?!!e[t]:!1}function tf(){return jx}var Kx=L({},Po,{key:function(t){if(t.key){var e=Yx[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Zl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Wx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?Zl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Zl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Qx=qn(Kx),Jx=L({},Ql,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),nm=qn(Jx),$x=L({},Xa,{submitter:0}),tS=qn($x),eS=L({},Po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),nS=qn(eS),iS=L({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),aS=qn(iS),rS=L({},Ql,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),sS=qn(rS),oS=L({},Xa,{newState:0,oldState:0,source:0}),lS=qn(oS),uS=[9,13,27,32],ef=ma&&"CompositionEvent"in window,Bo=null;ma&&"documentMode"in document&&(Bo=document.documentMode);var cS=ma&&"TextEvent"in window&&!Bo,im=ma&&(!ef||Bo&&8<Bo&&11>=Bo),am=" ",rm=!1;function sm(t,e){switch(t){case"keyup":return uS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function om(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var gs=!1;function fS(t,e){switch(t){case"compositionend":return om(e);case"keypress":return e.which!==32?null:(rm=!0,am);case"textInput":return t=e.data,t===am&&rm?null:t;default:return null}}function dS(t,e){if(gs)return t==="compositionend"||!ef&&sm(t,e)?(t=Jp(),Wl=Kc=Ga=null,gs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return im&&e.locale!=="ko"?null:e.data;default:return null}}var hS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!hS[t.type]:e==="textarea"}function um(t,e,i,r){ps?ms?ms.push(r):ms=[r]:ps=r,e=Ju(e,"onChange"),0<e.length&&(i=new Kl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var Fo=null,Ho=null;function pS(t){K_(t,0)}function Jl(t){var e=un(t);if(kl(e))return t}function cm(t,e){if(t==="change")return e}var fm=!1;if(ma){var nf;if(ma){var af="oninput"in document;if(!af){var dm=document.createElement("div");dm.setAttribute("oninput","return;"),af=typeof dm.oninput=="function"}nf=af}else nf=!1;fm=nf&&(!document.documentMode||9<document.documentMode)}function hm(){Fo&&(Fo.detachEvent("onpropertychange",pm),Ho=Fo=null)}function pm(t){if(t.propertyName==="value"&&Jl(Ho)){var e=[];um(e,Ho,t,Lo(t)),Qp(pS,e)}}function mS(t,e,i){t==="focusin"?(hm(),Fo=e,Ho=i,Fo.attachEvent("onpropertychange",pm)):t==="focusout"&&hm()}function gS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Jl(Ho)}function _S(t,e){if(t==="click")return Jl(e)}function vS(t,e){if(t==="input"||t==="change")return Jl(e)}function xS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ui=typeof Object.is=="function"?Object.is:xS;function Vo(t,e){if(ui(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!zt.call(e,l)||!ui(t[l],e[l]))return!1}return!0}function rf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function mm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function gm(t,e){var i=mm(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=mm(i)}}function _m(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?_m(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function vm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=rf(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=rf(t.document)}return e}function sf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var SS=ma&&"documentMode"in document&&11>=document.documentMode,_s=null,of=null,Go=null,lf=!1;function xm(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;lf||_s==null||_s!==rf(r)||(r=_s,"selectionStart"in r&&sf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Go&&Vo(Go,r)||(Go=r,r=Ju(of,"onSelect"),0<r.length&&(e=new Kl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=_s)))}function Rr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var vs={animationend:Rr("Animation","AnimationEnd"),animationiteration:Rr("Animation","AnimationIteration"),animationstart:Rr("Animation","AnimationStart"),transitionrun:Rr("Transition","TransitionRun"),transitionstart:Rr("Transition","TransitionStart"),transitioncancel:Rr("Transition","TransitionCancel"),transitionend:Rr("Transition","TransitionEnd")},uf={},Sm={};ma&&(Sm=document.createElement("div").style,"AnimationEvent"in window||(delete vs.animationend.animation,delete vs.animationiteration.animation,delete vs.animationstart.animation),"TransitionEvent"in window||delete vs.transitionend.transition);function Cr(t){if(uf[t])return uf[t];if(!vs[t])return t;var e=vs[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in Sm)return uf[t]=e[i];return t}var ym=Cr("animationend"),Mm=Cr("animationiteration"),Em=Cr("animationstart"),yS=Cr("transitionrun"),MS=Cr("transitionstart"),ES=Cr("transitioncancel"),Tm=Cr("transitionend"),bm=new Map,cf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cf.push("scrollEnd");function Bi(t,e){bm.set(t,e),ge(e,[t])}var TS=0;function ga(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Gi.identifierPrefix;var i=TS++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function Am(t){if(t==null||typeof t=="string")return t;var e=null,i=Bs;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function _a(t,e){return t=Am(t),e=Am(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var $l=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ti=[],xs=0,ff=0;function tu(){for(var t=xs,e=ff=xs=0;e<t;){var i=Ti[e];Ti[e++]=null;var r=Ti[e];Ti[e++]=null;var l=Ti[e];Ti[e++]=null;var c=Ti[e];if(Ti[e++]=null,r!==null&&l!==null){var m=r.pending;m===null?l.next=l:(l.next=m.next,m.next=l),r.pending=l}c!==0&&Rm(i,l,c)}}function eu(t,e,i,r){Ti[xs++]=t,Ti[xs++]=e,Ti[xs++]=i,Ti[xs++]=r,ff|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function df(t,e,i,r){return eu(t,e,i,r),nu(t)}function wr(t,e){return eu(t,null,null,e),nu(t)}function Rm(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-hn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function nu(t){if(50<cl)throw cl=0,qu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Ss={};function bS(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(t,e,i,r){return new bS(t,e,i,r)}function hf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function va(t,e){var i=t.alternate;return i===null?(i=ei(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Cm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function iu(t,e,i,r,l,c){var m=0;if(r=t,typeof r=="function")hf(r)&&(m=1);else if(typeof r=="string")m=$y(t,i,Ft.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Yt:return t=ei(31,i,e,l),t.elementType=Yt,t.lanes=c,t;case X:return Dr(i.children,l,c,e);case j:m=8,l|=24;break;case ut:return t=ei(12,i,e,l|2),t.elementType=ut,t.lanes=c,t;case ot:return t=ei(13,i,e,l),t.elementType=ot,t.lanes=c,t;case $:return t=ei(19,i,e,l),t.elementType=$,t.lanes=c,t;case le:case I:return t=l|32,t=ei(30,i,e,t),t.elementType=I,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ft:m=10;break t;case gt:m=9;break t;case k:m=11;break t;case Mt:m=14;break t;case Et:m=16,r=null;break t}m=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=ei(m,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function Dr(t,e,i,r){return t=ei(7,t,r,e),t.lanes=i,t}function pf(t,e,i){return t=ei(6,t,null,e),t.lanes=i,t}function wm(t){var e=ei(18,null,null,0);return e.stateNode=t,e}function mf(t,e,i){return e=ei(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Dm=new WeakMap;function bi(t,e){if(typeof t=="object"&&t!==null){var i=Dm.get(t);return i!==void 0?i:(e={value:t,source:e,stack:At(e)},Dm.set(t,e),e)}return{value:t,source:e,stack:At(e)}}var ys=[],Ms=0,au=null,Xo=0,Ai=[],Ri=0,ka=null,Ki=1,Qi="";function xa(t,e){ys[Ms++]=Xo,ys[Ms++]=au,au=t,Xo=e}function Um(t,e,i){Ai[Ri++]=Ki,Ai[Ri++]=Qi,Ai[Ri++]=ka,ka=t;var r=Ki;t=Qi;var l=32-hn(r)-1;r&=~(1<<l),i+=1;var c=32-hn(e)+l;if(30<c){var m=l-l%5;c=(r&(1<<m)-1).toString(32),r>>=m,l-=m,Ki=1<<32-hn(e)+l|i<<l|r,Qi=c+t}else Ki=1<<c|i<<l|r,Qi=t}function ru(t){t.return!==null&&(xa(t,1),Um(t,1,0))}function gf(t){for(;t===au;)au=ys[--Ms],ys[Ms]=null,Xo=ys[--Ms],ys[Ms]=null;for(;t===ka;)ka=Ai[--Ri],Ai[Ri]=null,Qi=Ai[--Ri],Ai[Ri]=null,Ki=Ai[--Ri],Ai[Ri]=null}function Nm(t,e){Ai[Ri++]=Ki,Ai[Ri++]=Qi,Ai[Ri++]=ka,Ki=e.id,Qi=e.overflow,ka=t}var An=null,an=null,Ae=!1,qa=null,Ci=!1,_f=Error(s(519));function Ya(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ko(bi(e,t)),_f}function Lm(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[wt]=t,e[qt]=r,i){case"dialog":we("cancel",e),we("close",e);break;case"iframe":case"object":case"embed":we("load",e);break;case"video":case"audio":for(i=0;i<dl.length;i++)we(dl[i],e);break;case"source":we("error",e);break;case"img":case"image":case"link":we("error",e),we("load",e);break;case"details":we("toggle",e);break;case"input":we("invalid",e),wo(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":we("invalid",e);break;case"textarea":we("invalid",e),Va(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||tv(e.textContent,i)?(r.popover!=null&&(we("beforetoggle",e),we("toggle",e)),r.onScroll!=null&&we("scroll",e),r.onScrollEnd!=null&&we("scrollend",e),r.onClick!=null&&(e.onclick=Ei),e=!0):e=!1,e||Ya(t,!0)}function su(t){for(An=t.return;An;)switch(An.tag){case 5:case 31:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:An=An.return}}function Es(t){if(t!==An)return!1;if(!Ae)return su(t),Ae=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Wd(t.type,t.memoizedProps)),i=!i),i&&an&&Ya(t),su(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));an=xv(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));an=xv(t)}else e===27?(e=an,lr(t.type)?(t=nh,nh=null,an=t):an=e):an=An?Di(t.stateNode.nextSibling):null;return!0}function Ur(){an=An=null,Ae=!1}function vf(){var t=qa;return t!==null&&(ai===null?ai=t:ai.push.apply(ai,t),qa=null),t}function ko(t){qa===null?qa=[t]:qa.push(t)}var xf=Vt(null),Nr=null,Sa=null;function Wa(t,e,i){se(xf,e._currentValue),e._currentValue=i}function ya(t){t._currentValue=xf.current,W(xf)}function ou(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function Sf(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var m=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var N=0;N<e.length;N++)if(E.context===e[N]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),ou(c.return,i,t),r||(m=null);break t}c=E.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(s(341));m.lanes|=i,c=m.alternate,c!==null&&(c.lanes|=i),ou(m,i,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,m=l.alternate,m!==null&&(m.lanes|=i),ou(l.return,i,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function Lr(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(s(387));if(m=m.memoizedProps,m!==null){var E=l.type;ui(l.pendingProps.value,m.value)||(t!==null?t.push(E):t=[E])}}else if(l===qe.current){if(m=l.alternate,m===null)throw Error(s(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Zs):t=[Zs])}l=l.return}return t!==null&&Sf(e,t,i,r),e.flags|=262144,t!==null}function lu(t){for(t=t.firstContext;t!==null;){if(!ui(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Or(t){Nr=t,Sa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ln(t){return Om(Nr,t)}function uu(t,e){return Nr===null&&Or(t),Om(t,e)}function Om(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},Sa===null){if(t===null)throw Error(s(308));Sa=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Sa=Sa.next=e;return i}var AS=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},RS=o.unstable_scheduleCallback,CS=o.unstable_NormalPriority,pn={$$typeof:ft,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new AS,data:new Map,refCount:0}}function qo(t){t.refCount--,t.refCount===0&&RS(CS,function(){t.controller.abort()})}function zm(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var Yo=null;function wS(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Wo=null,Mf=0,zr=0,Ts=null;function DS(t,e){if(Wo===null){var i=Wo=[];Mf=0,zr=Bd(),Ts={status:"pending",value:void 0,then:function(r){i.push(r)}}}return Mf++,e.then(Pm,Pm),e}function Pm(){if(--Mf===0&&(Yo=null,Wo!==null)){Ts!==null&&(Ts.status="fulfilled");var t=Wo;Wo=null,zr=0,Ts=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function US(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Im=Rt.S;Rt.S=function(t,e){if(w_=H(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&DS(t,e),Yo!==null)for(var i=Gs;i!==null;)zm(i,Yo),i=i.next;if(i=t.types,i!==null){for(var r=Gs;r!==null;)zm(r,i),r=r.next;if(zr!==0){r=Yo,r===null&&(r=Yo=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Im!==null&&Im(t,e)};var Pr=Vt(null);function Ef(){var t=Pr.current;return t!==null?t:nn.pooledCache}function cu(t,e){e===null?se(Pr,Pr.current):se(Pr,e.pool)}function Bm(){var t=Ef();return t===null?null:{parent:pn._currentValue,pool:t}}var bs=Error(s(460)),Tf=Error(s(474)),fu=Error(s(542)),du={then:function(){}};function Fm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Hm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Ei,Ei),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Gm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Ei,Ei);else{if(t=nn,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Gm(t),t}throw Br=e,bs}}function Ir(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Br=i,bs):i}}var Br=null;function Vm(){if(Br===null)throw Error(s(459));var t=Br;return Br=null,t}function Gm(t){if(t===bs||t===fu)throw Error(s(483))}var As=null,Zo=0;function hu(t){var e=Zo;return Zo+=1,As===null&&(As=[]),Hm(As,t,e)}function Za(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function pu(t,e){throw e.$$typeof===q?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Xm(t){function e(K,B){if(t){var nt=K.deletions;nt===null?(K.deletions=[B],K.flags|=16):nt.push(B)}}function i(K,B){if(!t)return null;for(;B!==null;)e(K,B),B=B.sibling;return null}function r(K){for(var B=new Map;K!==null;)K.key===null?B.set(K.index,K):B.set(K.key,K),K=K.sibling;return B}function l(K,B){return K=va(K,B),K.index=0,K.sibling=null,K}function c(K,B,nt){return K.index=nt,t?(nt=K.alternate,nt!==null?(nt=nt.index,nt<B?(K.flags|=2,B):nt):(K.flags|=134217730,B)):(K.flags|=1048576,B)}function m(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function E(K,B,nt,_t){return B===null||B.tag!==6?(B=pf(nt,K.mode,_t),B.return=K,B):(B=l(B,nt),B.return=K,B)}function N(K,B,nt,_t){var Zt=nt.type;return Zt===X?(K=st(K,B,nt.props.children,_t,nt.key),Za(K,nt),K):B!==null&&(B.elementType===Zt||typeof Zt=="object"&&Zt!==null&&Zt.$$typeof===Et&&Ir(Zt)===B.type)?(B=l(B,nt.props),Za(B,nt),B.return=K,B):(B=iu(nt.type,nt.key,nt.props,null,K.mode,_t),Za(B,nt),B.return=K,B)}function Q(K,B,nt,_t){return B===null||B.tag!==4||B.stateNode.containerInfo!==nt.containerInfo||B.stateNode.implementation!==nt.implementation?(B=mf(nt,K.mode,_t),B.return=K,B):(B=l(B,nt.children||[]),B.return=K,B)}function st(K,B,nt,_t,Zt){return B===null||B.tag!==7?(B=Dr(nt,K.mode,_t,Zt),B.return=K,B):(B=l(B,nt),B.return=K,B)}function vt(K,B,nt){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return B=pf(""+B,K.mode,nt),B.return=K,B;if(typeof B=="object"&&B!==null){switch(B.$$typeof){case w:return nt=iu(B.type,B.key,B.props,null,K.mode,nt),Za(nt,B),nt.return=K,nt;case C:return B=mf(B,K.mode,nt),B.return=K,B;case Et:return B=Ir(B),vt(K,B,nt)}if(Ct(B)||rt(B))return B=Dr(B,K.mode,nt,null),B.return=K,B;if(typeof B.then=="function")return vt(K,hu(B),nt);if(B.$$typeof===ft)return vt(K,uu(K,B),nt);pu(K,B)}return null}function Z(K,B,nt,_t){var Zt=B!==null?B.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Zt!==null?null:E(K,B,""+nt,_t);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:return nt.key===Zt?N(K,B,nt,_t):null;case C:return nt.key===Zt?Q(K,B,nt,_t):null;case Et:return nt=Ir(nt),Z(K,B,nt,_t)}if(Ct(nt)||rt(nt))return Zt!==null?null:st(K,B,nt,_t,null);if(typeof nt.then=="function")return Z(K,B,hu(nt),_t);if(nt.$$typeof===ft)return Z(K,B,uu(K,nt),_t);pu(K,nt)}return null}function at(K,B,nt,_t,Zt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return K=K.get(nt)||null,E(B,K,""+_t,Zt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case w:return K=K.get(_t.key===null?nt:_t.key)||null,N(B,K,_t,Zt);case C:return K=K.get(_t.key===null?nt:_t.key)||null,Q(B,K,_t,Zt);case Et:return _t=Ir(_t),at(K,B,nt,_t,Zt)}if(Ct(_t)||rt(_t))return K=K.get(nt)||null,st(B,K,_t,Zt,null);if(typeof _t.then=="function")return at(K,B,nt,hu(_t),Zt);if(_t.$$typeof===ft)return at(K,B,nt,uu(B,_t),Zt);pu(B,_t)}return null}function It(K,B,nt,_t){for(var Zt=null,Ne=null,re=B,fe=B=0,_n=null;re!==null&&fe<nt.length;fe++){re.index>fe?(_n=re,re=null):_n=re.sibling;var Fe=Z(K,re,nt[fe],_t);if(Fe===null){re===null&&(re=_n);break}t&&re&&Fe.alternate===null&&e(K,re),B=c(Fe,B,fe),Ne===null?Zt=Fe:Ne.sibling=Fe,Ne=Fe,re=_n}if(fe===nt.length)return i(K,re),Ae&&xa(K,fe),Zt;if(re===null){for(;fe<nt.length;fe++)re=vt(K,nt[fe],_t),re!==null&&(B=c(re,B,fe),Ne===null?Zt=re:Ne.sibling=re,Ne=re);return Ae&&xa(K,fe),Zt}for(re=r(re);fe<nt.length;fe++)_n=at(re,K,fe,nt[fe],_t),_n!==null&&(t&&(Fe=_n.alternate,Fe!==null&&re.delete(Fe.key===null?fe:Fe.key)),B=c(_n,B,fe),Ne===null?Zt=_n:Ne.sibling=_n,Ne=_n);return t&&re.forEach(function(hr){return e(K,hr)}),Ae&&xa(K,fe),Zt}function $t(K,B,nt,_t){if(nt==null)throw Error(s(151));for(var Zt=null,Ne=null,re=B,fe=B=0,_n=null,Fe=nt.next();re!==null&&!Fe.done;fe++,Fe=nt.next()){re.index>fe?(_n=re,re=null):_n=re.sibling;var hr=Z(K,re,Fe.value,_t);if(hr===null){re===null&&(re=_n);break}t&&re&&hr.alternate===null&&e(K,re),B=c(hr,B,fe),Ne===null?Zt=hr:Ne.sibling=hr,Ne=hr,re=_n}if(Fe.done)return i(K,re),Ae&&xa(K,fe),Zt;if(re===null){for(;!Fe.done;fe++,Fe=nt.next())Fe=vt(K,Fe.value,_t),Fe!==null&&(B=c(Fe,B,fe),Ne===null?Zt=Fe:Ne.sibling=Fe,Ne=Fe);return Ae&&xa(K,fe),Zt}for(re=r(re);!Fe.done;fe++,Fe=nt.next())Fe=at(re,K,fe,Fe.value,_t),Fe!==null&&(t&&(_n=Fe.alternate,_n!==null&&re.delete(_n.key===null?fe:_n.key)),B=c(Fe,B,fe),Ne===null?Zt=Fe:Ne.sibling=Fe,Ne=Fe);return t&&re.forEach(function(fM){return e(K,fM)}),Ae&&xa(K,fe),Zt}function ye(K,B,nt,_t){if(typeof nt=="object"&&nt!==null&&nt.type===X&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:t:{for(var Zt=nt.key;B!==null;){if(B.key===Zt){if(Zt=nt.type,Zt===X){if(B.tag===7){i(K,B.sibling),_t=l(B,nt.props.children),Za(_t,nt),_t.return=K,K=_t;break t}}else if(B.elementType===Zt||typeof Zt=="object"&&Zt!==null&&Zt.$$typeof===Et&&Ir(Zt)===B.type){i(K,B.sibling),_t=l(B,nt.props),Za(_t,nt),_t.return=K,K=_t;break t}i(K,B);break}else e(K,B);B=B.sibling}nt.type===X?(_t=Dr(nt.props.children,K.mode,_t,nt.key),Za(_t,nt),_t.return=K,K=_t):(_t=iu(nt.type,nt.key,nt.props,null,K.mode,_t),Za(_t,nt),_t.return=K,K=_t)}return m(K);case C:t:{for(Zt=nt.key;B!==null;){if(B.key===Zt)if(B.tag===4&&B.stateNode.containerInfo===nt.containerInfo&&B.stateNode.implementation===nt.implementation){i(K,B.sibling),_t=l(B,nt.children||[]),_t.return=K,K=_t;break t}else{i(K,B);break}else e(K,B);B=B.sibling}_t=mf(nt,K.mode,_t),_t.return=K,K=_t}return m(K);case Et:return nt=Ir(nt),ye(K,B,nt,_t)}if(Ct(nt))return It(K,B,nt,_t);if(rt(nt)){if(Zt=rt(nt),typeof Zt!="function")throw Error(s(150));return nt=Zt.call(nt),$t(K,B,nt,_t)}if(typeof nt.then=="function")return ye(K,B,hu(nt),_t);if(nt.$$typeof===ft)return ye(K,B,uu(K,nt),_t);pu(K,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,B!==null&&B.tag===6?(i(K,B.sibling),_t=l(B,nt),_t.return=K,K=_t):(i(K,B),_t=pf(nt,K.mode,_t),_t.return=K,K=_t),m(K)):i(K,B)}return function(K,B,nt,_t){try{Zo=0;var Zt=ye(K,B,nt,_t);return As=null,Zt}catch(re){if(re===bs||re===fu)throw re;var Ne=ei(29,re,null,K.mode);return Ne.lanes=_t,Ne.return=K,Ne}finally{}}}var Fr=Xm(!0),km=Xm(!1),ja=!1;function bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ka(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Qa(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(ke&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=nu(t),Rm(t,null,i),e}return eu(t,r,e,i),nu(t)}function jo(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,V(t,i)}}function Rf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var m={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=m:c=c.next=m,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var Cf=!1;function Ko(){if(Cf){var t=Ts;if(t!==null)throw t}}function Qo(t,e,i,r){Cf=!1;var l=t.updateQueue;ja=!1;var c=l.firstBaseUpdate,m=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var N=E,Q=N.next;N.next=null,m===null?c=Q:m.next=Q,m=N;var st=t.alternate;st!==null&&(st=st.updateQueue,E=st.lastBaseUpdate,E!==m&&(E===null?st.firstBaseUpdate=Q:E.next=Q,st.lastBaseUpdate=N))}if(c!==null){var vt=l.baseState;m=0,st=Q=N=null,E=c;do{var Z=E.lane&-536870913,at=Z!==E.lane;if(at?(Ue&Z)===Z:(r&Z)===Z){Z!==0&&Z===zr&&(Cf=!0),st!==null&&(st=st.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var It=t,$t=E;Z=e;var ye=i;switch($t.tag){case 1:if(It=$t.payload,typeof It=="function"){vt=It.call(ye,vt,Z);break t}vt=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=$t.payload,Z=typeof It=="function"?It.call(ye,vt,Z):It,Z==null)break t;vt=L({},vt,Z);break t;case 2:ja=!0}}Z=E.callback,Z!==null&&(t.flags|=64,at&&(t.flags|=8192),at=l.callbacks,at===null?l.callbacks=[Z]:at.push(Z))}else at={lane:Z,tag:E.tag,payload:E.payload,callback:E.callback,next:null},st===null?(Q=st=at,N=vt):st=st.next=at,m|=Z;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;at=E,E=at.next,at.next=null,l.lastBaseUpdate=at,l.shared.pending=null}}while(!0);st===null&&(N=vt),l.baseState=N,l.firstBaseUpdate=Q,l.lastBaseUpdate=st,c===null&&(l.shared.lanes=0),ar|=m,t.lanes=m,t.memoizedState=vt}}function qm(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function Ym(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)qm(i[t],e)}var Ja=Vt(null),mu=Vt(0);function Wm(t,e){t=Aa,se(mu,t),se(Ja,e),Aa=t|e.baseLanes}function wf(){se(mu,Aa),se(Ja,Ja.current)}function Df(){Aa=mu.current,W(Ja),W(mu)}var On=Vt(null),Hn=null;function $a(t){var e=t.alternate;se(zn,zn.current&1),se(On,t),Hn===null&&(e===null||Ja.current!==null||e.memoizedState!==null)&&(Hn=t)}function Uf(t){se(zn,zn.current),se(On,t),Hn===null&&(Hn=t)}function Zm(t){t.tag===22?(se(zn,zn.current),se(On,t),Hn===null&&(Hn=t)):tr()}function tr(){se(zn,zn.current),se(On,On.current)}function ci(t){W(On),Hn===t&&(Hn=null),W(zn)}var zn=Vt(0);function Jo(t,e){se(On,On.current),se(zn,e)}function Nf(t){W(zn),W(On),Hn===t&&(Hn=null)}function gu(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||th(i)||eh(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ma=0,Se=null,Je=null,mn=null,_u=!1,Rs=!1,Hr=!1,vu=0,$o=0,Cs=null,NS=0;function cn(){throw Error(s(321))}function Lf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!ui(t[i],e[i]))return!1;return!0}function Of(t,e,i,r,l,c){return Ma=c,Se=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Rt.H=t===null||t.memoizedState===null?Ug:Ng,Hr=!1,c=i(r,l),Hr=!1,Rs&&(c=Km(e,i,r,l)),jm(t),c}function jm(t){Rt.H=bu;var e=Je!==null&&Je.next!==null;if(Ma=0,mn=Je=Se=null,_u=!1,$o=0,Cs=null,e)throw Error(s(300));t===null||gn||(t=t.dependencies,t!==null&&lu(t)&&(gn=!0))}function Km(t,e,i,r){Se=t;var l=0;do{if(Rs&&(Cs=null),$o=0,Rs=!1,25<=l)throw Error(s(301));if(l+=1,mn=Je=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Rt.H=HS,c=e(i,r)}while(Rs);return c}function LS(){var t=Rt.H,e=t.useState()[0];return e=typeof e.then=="function"?tl(e):e,t=t.useState()[0],(Je!==null?Je.memoizedState:null)!==t&&(Se.flags|=1024),e}function zf(){var t=vu!==0;return vu=0,t}function Pf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function If(t){if(_u){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}_u=!1}Ma=0,mn=Je=Se=null,Rs=!1,$o=vu=0,Cs=null}function Yn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?Se.memoizedState=mn=t:mn=mn.next=t,mn}function dn(){if(Je===null){var t=Se.alternate;t=t!==null?t.memoizedState:null}else t=Je.next;var e=mn===null?Se.memoizedState:mn.next;if(e!==null)mn=e,Je=t;else{if(t===null)throw Se.alternate===null?Error(s(467)):Error(s(310));Je=t,t={memoizedState:Je.memoizedState,baseState:Je.baseState,baseQueue:Je.baseQueue,queue:Je.queue,next:null},mn===null?Se.memoizedState=mn=t:mn=mn.next=t}return mn}function xu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function tl(t){var e=$o;return $o+=1,Cs===null&&(Cs=[]),t=Hm(Cs,t,e),e=Se,(mn===null?e.memoizedState:mn.next)===null&&(e=e.alternate,Rt.H=e===null||e.memoizedState===null?Ug:Ng),t}function Su(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return tl(t);if(t.$$typeof===ht)return;if(t.$$typeof===ft)return Ln(t)}throw Error(s(438,String(t)))}function Bf(t){var e=null,i=Se.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=Se.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=xu(),Se.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=Te;return e.index++,i}function Ea(t,e){return typeof e=="function"?e(t):e}function yu(t){var e=dn();return Ff(e,Je,t)}function Ff(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var m=l.next;l.next=c.next,c.next=m}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=m=null,N=null,Q=e,st=!1;do{var vt=Q.lane&-536870913;if(vt!==Q.lane?(Ue&vt)===vt:(Ma&vt)===vt){var Z=Q.revertLane;if(Z===0)N!==null&&(N=N.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),vt===zr&&(st=!0);else if((Ma&Z)===Z){Q=Q.next,Z===zr&&(st=!0);continue}else vt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},N===null?(E=N=vt,m=c):N=N.next=vt,Se.lanes|=Z,ar|=Z;vt=Q.action,Hr&&i(c,vt),c=Q.hasEagerState?Q.eagerState:i(c,vt)}else Z={lane:vt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},N===null?(E=N=Z,m=c):N=N.next=Z,Se.lanes|=vt,ar|=vt;Q=Q.next}while(Q!==null&&Q!==e);if(N===null?m=c:N.next=E,!ui(c,t.memoizedState)&&(gn=!0,st&&(i=Ts,i!==null)))throw i;t.memoizedState=c,t.baseState=m,t.baseQueue=N,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Hf(t){var e=dn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var m=l=l.next;do c=t(c,m.action),m=m.next;while(m!==l);ui(c,e.memoizedState)||(gn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function Qm(t,e,i){var r=Se,l=dn(),c=Ae;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var m=!ui((Je||l).memoizedState,i);if(m&&(l.memoizedState=i,gn=!0),l=l.queue,Xf(tg.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||m||mn!==null&&(mn.memoizedState.tag&1)!==0,ws(t?9:8,{destroy:void 0},$m.bind(null,r,l,i,e),null),t){if(r.flags|=2048,nn===null)throw Error(s(349));c||(Ma&127)!==0||Jm(r,e,i)}return i}function Jm(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=Se.updateQueue,e===null?(e=xu(),Se.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function $m(t,e,i,r){e.value=i,e.getSnapshot=r,eg(e)&&ng(t)}function tg(t,e,i){return i(function(){eg(e)&&ng(t)})}function eg(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!ui(t,i)}catch{return!0}}function ng(t){var e=wr(t,2);e!==null&&ri(e,t,2)}function Vf(t){var e=Yn();if(typeof t=="function"){var i=t;if(t=i(),Hr){ee(!0);try{i()}finally{ee(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:t},e}function ig(t,e,i,r){return t.baseState=i,Ff(t,Je,typeof r=="function"?r:Ea)}function OS(t,e,i,r,l){if(Tu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};Rt.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,ag(e,c)):(c.next=i.next,e.pending=i.next=c)}}function ag(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Rt.T,m={};m.types=c!==null?c.types:null,Rt.T=m;try{var E=i(l,r),N=Rt.S;N!==null&&N(m,E),rg(t,e,E)}catch(Q){Gf(t,e,Q)}finally{c!==null&&m.types!==null&&(c.types=m.types),Rt.T=c}}else try{c=i(l,r),rg(t,e,c)}catch(Q){Gf(t,e,Q)}}function rg(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){sg(t,e,r)},function(r){return Gf(t,e,r)}):sg(t,e,i)}function sg(t,e,i){e.status="fulfilled",e.value=i,og(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,ag(t,i)))}function Gf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,og(e),e=e.next;while(e!==r)}t.action=null}function og(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function lg(t,e){return e}function ug(t,e){if(Ae){var i=nn.formState;if(i!==null){t:{var r=Se;if(Ae){if(an){e:{for(var l=an,c=Ci;l.nodeType!==8;){if(!c){l=null;break e}if(l=Di(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){an=Di(l.nextSibling),r=l.data==="F!";break t}}Ya(r)}r=!1}r&&(e=i[0])}}return i=Yn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lg,lastRenderedState:e},i.queue=r,i=Cg.bind(null,Se,r),r.dispatch=i,r=Vf(!1),c=Zf.bind(null,Se,!1,r.queue),r=Yn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=OS.bind(null,Se,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function cg(t){var e=dn();return fg(e,Je,t)}function fg(t,e,i){if(e=Ff(t,e,lg)[0],t=yu(Ea)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=tl(e)}catch(m){throw m===bs?fu:m}else r=e;e=dn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(Se.flags|=2048,ws(9,{destroy:void 0},zS.bind(null,l,i),null)),[r,c,t]}function zS(t,e){t.action=e}function dg(t){var e=dn(),i=Je;if(i!==null)return fg(e,i,t);dn(),e=e.memoizedState,i=dn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function ws(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=Se.updateQueue,e===null&&(e=xu(),Se.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function hg(){return dn().memoizedState}function Mu(t,e,i,r){var l=Yn();Se.flags|=t,l.memoizedState=ws(1|e,{destroy:void 0},i,r===void 0?null:r)}function Eu(t,e,i,r){var l=dn();r=r===void 0?null:r;var c=l.memoizedState.inst;Je!==null&&r!==null&&Lf(r,Je.memoizedState.deps)?l.memoizedState=ws(e,c,i,r):(Se.flags|=t,l.memoizedState=ws(1|e,c,i,r))}function pg(t,e){Mu(8390656,8,t,e)}function Xf(t,e){Eu(2048,8,t,e)}function PS(t){Se.flags|=4;var e=Se.updateQueue;if(e===null)e=xu(),Se.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function mg(t){var e=dn().memoizedState;return PS({ref:e,nextImpl:t}),function(){if((ke&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function gg(t,e){return Eu(4,2,t,e)}function _g(t,e){return Eu(4,4,t,e)}function vg(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function xg(t,e,i){i=i!=null?i.concat([t]):null,Eu(4,4,vg.bind(null,e,t),i)}function kf(){}function Sg(t,e){var i=dn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&Lf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function yg(t,e){var i=dn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&Lf(e,r[1]))return r[0];if(r=t(),Hr){ee(!0);try{t()}finally{ee(!1)}}return i.memoizedState=[r,e],r}function qf(t,e,i){return i===void 0||(Ma&1073741824)!==0&&(Ue&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=U_(),Se.lanes|=t,ar|=t,i)}function Mg(t,e,i,r){return ui(i,e)?i:Ja.current!==null?(t=qf(t,i,r),ui(t,e)||(gn=!0),t):(Ma&106)===0||(Ma&1073741824)!==0&&(Ue&261930)===0?(gn=!0,t.memoizedState=i):(t=U_(),Se.lanes|=t,ar|=t,e)}function Eg(t,e,i,r,l){var c=Xt.p;Xt.p=c!==0&&8>c?c:8;var m=Rt.T,E={};E.types=m!==null?m.types:null,Rt.T=E,Zf(t,!1,e,i);try{var N=l(),Q=Rt.S;if(Q!==null&&Q(E,N),N!==null&&typeof N=="object"&&typeof N.then=="function"){var st=US(N,r);el(t,e,st,pi(t))}else el(t,e,r,pi(t))}catch(vt){el(t,e,{then:function(){},status:"rejected",reason:vt},pi())}finally{Xt.p=c,m!==null&&E.types!==null&&(m.types=E.types),Rt.T=m}}function IS(){}function Yf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=Tg(t).queue;Eg(t,l,e,O,i===null?IS:function(){return bg(t),i(r)})}function Tg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:O,baseState:O,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:O},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function bg(t){var e=Tg(t);e.next===null&&(e=t.alternate.memoizedState),el(t,e.next.queue,{},pi())}function Wf(){return Ln(Zs)}function Ag(){return dn().memoizedState}function Rg(){return dn().memoizedState}function BS(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=pi();t=Ka(i);var r=Qa(e,t,i);r!==null&&(ri(r,e,i),jo(r,e,i)),e={cache:yf()},t.payload=e;return}e=e.return}}function FS(t,e,i){var r=pi();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Tu(t)?wg(e,i):(i=df(t,e,i,r),i!==null&&(ri(i,t,r),Dg(i,e,r)))}function Cg(t,e,i){var r=pi();el(t,e,i,r)}function el(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Tu(t))wg(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var m=e.lastRenderedState,E=c(m,i);if(l.hasEagerState=!0,l.eagerState=E,ui(E,m))return eu(t,e,l,0),nn===null&&tu(),!1}catch{}finally{}if(i=df(t,e,l,r),i!==null)return ri(i,t,r),Dg(i,e,r),!0}return!1}function Zf(t,e,i,r){if(r={lane:2,revertLane:Bd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Tu(t)){if(e)throw Error(s(479))}else e=df(t,i,r,2),e!==null&&ri(e,t,2)}function Tu(t){var e=t.alternate;return t===Se||e!==null&&e===Se}function wg(t,e){Rs=_u=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function Dg(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,V(t,i)}}var bu={readContext:Ln,use:Su,useCallback:cn,useContext:cn,useEffect:cn,useImperativeHandle:cn,useLayoutEffect:cn,useInsertionEffect:cn,useMemo:cn,useReducer:cn,useRef:cn,useState:cn,useDebugValue:cn,useDeferredValue:cn,useTransition:cn,useSyncExternalStore:cn,useId:cn,useHostTransitionStatus:cn,useFormState:cn,useActionState:cn,useOptimistic:cn,useMemoCache:cn,useCacheRefresh:cn,useEffectEvent:cn},Ug={readContext:Ln,use:Su,useCallback:function(t,e){return Yn().memoizedState=[t,e===void 0?null:e],t},useContext:Ln,useEffect:pg,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,Mu(4194308,4,vg.bind(null,e,t),i)},useLayoutEffect:function(t,e){return Mu(4194308,4,t,e)},useInsertionEffect:function(t,e){Mu(4,2,t,e)},useMemo:function(t,e){var i=Yn();e=e===void 0?null:e;var r=t();if(Hr){ee(!0);try{t()}finally{ee(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Yn();if(i!==void 0){var l=i(e);if(Hr){ee(!0);try{i(e)}finally{ee(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=FS.bind(null,Se,t),[r.memoizedState,t]},useRef:function(t){var e=Yn();return t={current:t},e.memoizedState=t},useState:function(t){t=Vf(t);var e=t.queue,i=Cg.bind(null,Se,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:kf,useDeferredValue:function(t,e){var i=Yn();return qf(i,t,e)},useTransition:function(){var t=Vf(!1);return t=Eg.bind(null,Se,t.queue,!0,!1),Yn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=Se,l=Yn();if(Ae){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),nn===null)throw Error(s(349));(Ue&127)!==0||Jm(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,pg(tg.bind(null,r,c,t),[t]),r.flags|=2048,ws(9,{destroy:void 0},$m.bind(null,r,c,i,e),null),i},useId:function(){var t=Yn(),e=nn.identifierPrefix;if(Ae){var i=Qi,r=Ki;i=(r&~(1<<32-hn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=vu++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=NS++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Wf,useFormState:ug,useActionState:ug,useOptimistic:function(t){var e=Yn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Zf.bind(null,Se,!0,i),i.dispatch=e,[t,e]},useMemoCache:Bf,useCacheRefresh:function(){return Yn().memoizedState=BS.bind(null,Se)},useEffectEvent:function(t){var e=Yn(),i={impl:t};return e.memoizedState=i,function(){if((ke&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},Ng={readContext:Ln,use:Su,useCallback:Sg,useContext:Ln,useEffect:Xf,useImperativeHandle:xg,useInsertionEffect:gg,useLayoutEffect:_g,useMemo:yg,useReducer:yu,useRef:hg,useState:function(){return yu(Ea)},useDebugValue:kf,useDeferredValue:function(t,e){var i=dn();return Mg(i,Je.memoizedState,t,e)},useTransition:function(){var t=yu(Ea)[0],e=dn().memoizedState;return[typeof t=="boolean"?t:tl(t),e]},useSyncExternalStore:Qm,useId:Ag,useHostTransitionStatus:Wf,useFormState:cg,useActionState:cg,useOptimistic:function(t,e){var i=dn();return ig(i,Je,t,e)},useMemoCache:Bf,useCacheRefresh:Rg,useEffectEvent:mg},HS={readContext:Ln,use:Su,useCallback:Sg,useContext:Ln,useEffect:Xf,useImperativeHandle:xg,useInsertionEffect:gg,useLayoutEffect:_g,useMemo:yg,useReducer:Hf,useRef:hg,useState:function(){return Hf(Ea)},useDebugValue:kf,useDeferredValue:function(t,e){var i=dn();return Je===null?qf(i,t,e):Mg(i,Je.memoizedState,t,e)},useTransition:function(){var t=Hf(Ea)[0],e=dn().memoizedState;return[typeof t=="boolean"?t:tl(t),e]},useSyncExternalStore:Qm,useId:Ag,useHostTransitionStatus:Wf,useFormState:dg,useActionState:dg,useOptimistic:function(t,e){var i=dn();return Je!==null?ig(i,Je,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:Rg,useEffectEvent:mg};function jf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:L({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Kf={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=pi(),l=Ka(r);l.payload=e,i!=null&&(l.callback=i),e=Qa(t,l,r),e!==null&&(ri(e,t,r),jo(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=pi(),l=Ka(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Qa(t,l,r),e!==null&&(ri(e,t,r),jo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=pi(),r=Ka(i);r.tag=2,e!=null&&(r.callback=e),e=Qa(t,r,i),e!==null&&(ri(e,t,i),jo(e,t,i))}};function Lg(t,e,i,r,l,c,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,m):e.prototype&&e.prototype.isPureReactComponent?!Vo(i,r)||!Vo(l,c):!0}function Og(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Kf.enqueueReplaceState(e,e.state,null)}function Vr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=L({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function zg(t){$l(t)}function Pg(t){console.error(t)}function Ig(t){$l(t)}function Au(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Bg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Qf(t,e,i){return i=Ka(i),i.tag=3,i.payload={element:null},i.callback=function(){Au(t,e)},i}function Fg(t){return t=Ka(t),t.tag=3,t}function Hg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Bg(e,i,r)}}var m=i.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){Bg(e,i,r),typeof l!="function"&&(rr===null?rr=new Set([this]):rr.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function VS(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&Lr(e,i,l,!0),i=On.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Hn===null?Wu():i.alternate===null&&fn===0&&(fn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===du?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),zd(t,r,l)),!1;case 22:return i.flags|=65536,r===du?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),zd(t,r,l)),!1}throw Error(s(435,i.tag))}return zd(t,r,l),Wu(),!1}if(Ae)return e=On.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==_f&&(t=Error(s(422),{cause:r}),ko(bi(t,i)))):(r!==_f&&(e=Error(s(423),{cause:r}),ko(bi(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=bi(r,i),l=Qf(t.stateNode,r,l),Rf(t,l),fn!==4&&(fn=2)),!1;var c=Error(s(520),{cause:r});if(c=bi(c,i),ul===null?ul=[c]:ul.push(c),fn!==4&&(fn=2),e===null)return!0;r=bi(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Qf(i.stateNode,r,t),Rf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(rr===null||!rr.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Fg(l),Hg(l,t,i,r),Rf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Jf=Error(s(461)),gn=!1;function Mn(t,e,i,r){e.child=t===null?km(e,null,i,r):Fr(e,t.child,i,r)}function Vg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var m={};for(var E in r)E!=="ref"&&(m[E]=r[E])}else m=r;return Or(e),r=Of(t,e,i,m,c,l),E=zf(),t!==null&&!gn?(Pf(t,e,l),Ta(t,e,l)):(Ae&&E&&ru(e),e.flags|=1,Mn(t,e,r,l),e.child)}function Gg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!hf(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,Xg(t,e,c,r,l)):(t=iu(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!sd(t,l)){var m=c.memoizedProps;if(i=i.compare,i=i!==null?i:Vo,i(m,r)&&t.ref===e.ref)return Ta(t,e,l)}return e.flags|=1,t=va(c,r),t.ref=e.ref,t.return=e,e.child=t}function Xg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(Vo(c,r)&&t.ref===e.ref)if(gn=!1,e.pendingProps=r=c,sd(t,l))(t.flags&131072)!==0&&(gn=!0);else return e.lanes=t.lanes,Ta(t,e,l)}return $f(t,e,i,r,l)}function kg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return qg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&cu(e,c!==null?c.cachePool:null),c!==null?Wm(e,c):wf(),Zm(e);else return r=e.lanes=536870912,qg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(cu(e,c.cachePool),Wm(e,c),tr(),e.memoizedState=null):(t!==null&&cu(e,null),wf(),tr());return Mn(t,e,l,i),e.child}function nl(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function qg(t,e,i,r,l){var c=Ef();return c=c===null?null:{parent:pn._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&cu(e,null),wf(),Zm(e),t!==null&&Lr(t,e,r,!0),e.childLanes=l,null}function Ru(t,e){return e=Cu({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Yg(t,e,i){return Fr(e,t.child,null,i),t=Ru(e,e.pendingProps),t.flags|=2,ci(e),e.memoizedState=null,t}function GS(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Ae){if(r.mode==="hidden")return t=Ru(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},nl(null,t);if(Uf(e),(t=an)?(t=vv(t,Ci),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},i=wm(t),i.return=e,e.child=i,An=e,an=null)):t=null,t===null)throw Ya(e);return e.lanes=536870912,null}return Ru(e,r)}var c=t.memoizedState;if(c!==null){var m=c.dehydrated;if(Uf(e),l)if(e.flags&256)e.flags&=-257,e=Yg(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(gn||Lr(t,e,i,!1),l=(i&t.childLanes)!==0,gn||l){if(Ja.current===null){if(r=nn,r!==null&&(m=tt(r,i),m!==0&&m!==c.retryLane))throw c.retryLane=m,wr(t,m),ri(r,t,m),Jf;Wu()}e=Yg(t,e,i)}else t=c.treeContext,an=Di(m.nextSibling),An=e,Ae=!0,qa=null,Ci=!1,t!==null&&Nm(e,t),e=Ru(e,r),e.flags|=134221824;return e}return t=va(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Ds(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function $f(t,e,i,r,l){return Or(e),i=Of(t,e,i,r,void 0,l),r=zf(),t!==null&&!gn?(Pf(t,e,l),Ta(t,e,l)):(Ae&&r&&ru(e),e.flags|=1,Mn(t,e,i,l),e.child)}function Wg(t,e,i,r,l,c){return Or(e),e.updateQueue=null,i=Km(e,r,i,l),jm(t),r=zf(),t!==null&&!gn?(Pf(t,e,c),Ta(t,e,c)):(Ae&&r&&ru(e),e.flags|=1,Mn(t,e,i,c),e.child)}function Zg(t,e,i,r,l){if(Or(e),e.stateNode===null){var c=Ss,m=i.contextType;typeof m=="object"&&m!==null&&(c=Ln(m)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Kf,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},bf(e),m=i.contextType,c.context=typeof m=="object"&&m!==null?Ln(m):Ss,c.state=e.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(jf(e,i,m,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&Kf.enqueueReplaceState(c,c.state,null),Qo(e,r,c,l),Ko(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,N=Vr(i,E);c.props=N;var Q=c.context,st=i.contextType;m=Ss,typeof st=="object"&&st!==null&&(m=Ln(st));var vt=i.getDerivedStateFromProps;st=typeof vt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,st||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||Q!==m)&&Og(e,c,r,m),ja=!1;var Z=e.memoizedState;c.state=Z,Qo(e,r,c,l),Ko(),Q=e.memoizedState,E||Z!==Q||ja?(typeof vt=="function"&&(jf(e,i,vt,r),Q=e.memoizedState),(N=ja||Lg(e,i,N,r,Z,Q,m))?(st||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=Q),c.props=r,c.state=Q,c.context=m,r=N):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,Af(t,e),m=e.memoizedProps,st=Vr(i,m),c.props=st,vt=e.pendingProps,Z=c.context,Q=i.contextType,N=Ss,typeof Q=="object"&&Q!==null&&(N=Ln(Q)),E=i.getDerivedStateFromProps,(Q=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==vt||Z!==N)&&Og(e,c,r,N),ja=!1,Z=e.memoizedState,c.state=Z,Qo(e,r,c,l),Ko();var at=e.memoizedState;m!==vt||Z!==at||ja||t!==null&&t.dependencies!==null&&lu(t.dependencies)?(typeof E=="function"&&(jf(e,i,E,r),at=e.memoizedState),(st=ja||Lg(e,i,st,r,Z,at,N)||t!==null&&t.dependencies!==null&&lu(t.dependencies))?(Q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,at,N),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,at,N)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&Z===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&Z===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=at),c.props=r,c.state=at,c.context=N,r=st):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&Z===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&Z===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,Ds(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Fr(e,t.child,null,l),e.child=Fr(e,null,i,l)):Mn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=Ta(t,e,l),t}function jg(t,e,i,r){return Ur(),e.flags|=256,Mn(t,e,i,r),e.child}var td={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ed(t){return{baseLanes:t,cachePool:Bm()}}function nd(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=hi),t}function Kg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,m;if((m=c)||(m=t!==null&&t.memoizedState===null?!1:(zn.current&2)!==0),m&&(l=!0,e.flags&=-129),m=(e.flags&32)!==0,e.flags&=-33,t===null){if(Ae){if(l?$a(e):tr(),(t=an)?(t=vv(t,Ci),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},i=wm(t),i.return=e,e.child=i,An=e,an=null)):t=null,t===null)throw Ya(e);return eh(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(tr(),l=e.mode,c=Cu({mode:"hidden",children:c},l),r=Dr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=ed(i),r.childLanes=nd(t,m,i),e.memoizedState=td,nl(null,r)):($a(e),id(e,c))}var E=t.memoizedState;if(E!==null){var N=E.dehydrated;if(N!==null)return XS(t,e,c,m,r,N,E,i)}return l?(tr(),l=r.fallback,c=e.mode,E=t.child,N=E.sibling,r=va(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,N!==null?l=va(N,l):(l=Dr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,nl(null,r),r=e.child,l=t.child.memoizedState,l===null?l=ed(i):(c=l.cachePool,c!==null?(E=pn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Bm(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=nd(t,m,i),e.memoizedState=td,nl(t.child,r)):($a(e),i=t.child,t=i.sibling,i=va(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(m=e.deletions,m===null?(e.deletions=[t],e.flags|=16):m.push(t)),e.child=i,e.memoizedState=null,i)}function id(t,e){return e=Cu({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Cu(t,e){return t=ei(22,t,null,e),t.lanes=0,t}function wu(t,e,i){return Fr(e,t.child,null,i),t=id(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function XS(t,e,i,r,l,c,m,E){if(i)return e.flags&256?($a(e),e.flags&=-257,wu(t,e,E)):e.memoizedState!==null?(tr(),e.child=t.child,e.flags|=128,null):(tr(),c=l.fallback,m=e.mode,l=Cu({mode:"visible",children:l.children},m),c=Dr(c,m,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Fr(e,t.child,null,E),l=e.child,l.memoizedState=ed(E),l.childLanes=nd(t,r,E),e.memoizedState=td,nl(null,l));if($a(e),eh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var N=r.dgst;return r=N,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,ko({value:l,source:null,stack:null})),wu(t,e,E)}if(gn||Lr(t,e,E,!1),r=(E&t.childLanes)!==0,gn||r){if(Ja.current!==null)return wu(t,e,E);if(r=nn,r!==null&&(l=tt(r,E),l!==0&&l!==m.retryLane))throw m.retryLane=l,wr(t,l),ri(r,t,l),Jf;return th(c)||Wu(),wu(t,e,E)}return th(c)?(e.flags|=192,e.child=t.child,null):(t=m.treeContext,an=Di(c.nextSibling),An=e,Ae=!0,qa=null,Ci=!1,t!==null&&Nm(e,t),e=id(e,l.children),e.flags|=134221824,e)}function Qg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),ou(t.return,e,i)}function Jg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&gu(i)===null&&(e=t),t=t.sibling}return e}function Du(t,e,i,r,l,c){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(m.isBackwards=e,m.rendering=null,m.renderingStartTime=0,m.last=r,m.tail=i,m.tailMode=l,m.treeForkCount=c)}function ad(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function rd(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var m=zn.current;if(e.flags&128)return Jo(e,m),null;var E=(m&2)!==0;if(E?(m=m&1|2,e.flags|=128):m&=1,Jo(e,m),l==="backwards"&&t!==null?(ad(t),Mn(t,e,r,i),ad(t)):Mn(t,e,r,i),r=Ae?Xo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Qg(t,i,e);else if(t.tag===19)Qg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Jg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,ad(e)),Du(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&gu(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}Du(e,!0,i,null,c,r);break;case"together":Du(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Jg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),Du(e,!1,l,i,c,r)}return e.child}function $g(t,e,i){var r=e.pendingProps;return Wa(e,e.type,r.value),Mn(t,e,r.children,i),e.child}function Ta(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),ar|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(Lr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=va(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=va(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function sd(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&lu(t)))}function kS(t,e,i){switch(e.tag){case 3:U(e,e.stateNode.containerInfo),Wa(e,pn,t.memoizedState.cache),Ur();break;case 27:case 5:it(e);break;case 4:U(e,e.stateNode.containerInfo);break;case 10:Wa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Uf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return $a(e),e.flags|=128,null;r=Lr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Kg(t,e,i):($a(e),t=Ta(t,e,i),t!==null?t.sibling:null)}$a(e);break;case 19:if(e.flags&128)return rd(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(Lr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return rd(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Jo(e,zn.current),r)break;return null;case 22:return e.lanes=0,kg(t,e,i,e.pendingProps);case 24:Wa(e,pn,t.memoizedState.cache)}return Ta(t,e,i)}function t_(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)gn=!0;else{if(!sd(t,i)&&(e.flags&128)===0)return gn=!1,kS(t,e,i);gn=(t.flags&131072)!==0}else gn=!1,Ae&&(e.flags&1048576)!==0&&Um(e,Xo,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=Ir(e.elementType),e.type=t,typeof t=="function")hf(t)?(r=Vr(t,r),e.tag=1,e=Zg(null,e,t,r,i)):(e.tag=0,e=$f(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===k){e.tag=11,e=Vg(null,e,t,r,i);break t}else if(l===Mt){e.tag=14,e=Gg(null,e,t,r,i);break t}else if(l===ft){e.tag=10,e.type=t,e=$g(null,e,i);break t}}throw e=Ut(t)||t,Error(s(306,e,""))}}return e;case 0:return $f(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Vr(r,e.pendingProps),Zg(t,e,r,l,i);case 3:t:{if(U(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,Af(t,e),Qo(e,r,null,i);var m=e.memoizedState;if(r=m.cache,Wa(e,pn,r),r!==c.cache&&Sf(e,[pn],i,!0),Ko(),r=m.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:m.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=jg(t,e,r,i);break t}else if(r!==l){l=bi(Error(s(424)),e),ko(l),e=jg(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(an=Di(t.firstChild),An=e,Ae=!0,qa=null,Ci=!0,i=km(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(Ur(),r===l){e=Ta(t,e,i);break t}Mn(t,e,r,i)}e=e.child}return e;case 26:return Ds(t,e),t===null?(i=bv(e.type,null,e.pendingProps,null))?e.memoizedState=i:Ae||(e.stateNode=av(e.type,e.pendingProps,Pe.current,e)):e.memoizedState=bv(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return it(e),t===null&&Ae&&(r=e.stateNode=yv(e.type,e.pendingProps,Pe.current),An=e,Ci=!0,l=an,lr(e.type)?(nh=l,an=Di(r.firstChild)):an=l),Mn(t,e,e.pendingProps.children,i),Ds(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Ae&&((l=r=an)&&(r=By(r,e.type,e.pendingProps,Ci),r!==null?(e.stateNode=r,An=e,an=Di(r.firstChild),Ci=!1,l=!0):l=!1),l||Ya(e)),it(e),l=e.type,c=e.pendingProps,m=t!==null?t.memoizedProps:null,r=c.children,Wd(l,c)?r=null:m!==null&&Wd(l,m)&&(e.flags|=32),e.memoizedState!==null&&(l=Of(t,e,LS,null,null,i),Zs._currentValue=l),Ds(t,e),Mn(t,e,r,i),e.child;case 6:return t===null&&Ae&&((t=i=an)&&(i=Fy(i,e.pendingProps,Ci),i!==null?(e.stateNode=i,An=e,an=null,t=!0):t=!1),t||Ya(e)),null;case 13:return Kg(t,e,i);case 4:return U(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Fr(e,null,r,i):Mn(t,e,r,i),e.child;case 11:return Vg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,Ds(t,e),Mn(t,e,r,i),e.child;case 8:return Mn(t,e,e.pendingProps.children,i),e.child;case 12:return Mn(t,e,e.pendingProps.children,i),e.child;case 10:return $g(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Or(e),l=Ln(l),r=r(l),e.flags|=1,Mn(t,e,r,i),e.child;case 14:return Gg(t,e,e.type,e.pendingProps,i);case 15:return Xg(t,e,e.type,e.pendingProps,i);case 19:return rd(t,e,i);case 31:return GS(t,e,i);case 22:return kg(t,e,i,e.pendingProps);case 24:return Or(e),r=Ln(pn),t===null?(l=Ef(),l===null&&(l=nn,c=yf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},bf(e),Wa(e,pn,l)):((t.lanes&i)!==0&&(Af(t,e),Qo(e,null,null,i),Ko()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Wa(e,pn,r)):(r=c.cache,Wa(e,pn,r),r!==l.cache&&Sf(e,[pn],i,!0))),Mn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:Ae&&ru(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:Ds(t,e),Mn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function ba(t){t.flags|=4}function od(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?wv(e,r):wv(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(z_())t.flags|=8192;else throw Br=du,Tf}else t.flags&=-16777217}function e_(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Dv(e))if(z_())t.flags|=8192;else throw Br=du,Tf}function Uu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?ct():536870912,t.lanes|=e,zs|=e)}function il(t,e){if(!Ae)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function rn(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function qS(t,e,i){var r=e.pendingProps;switch(gf(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rn(e),null;case 1:return rn(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),ya(pn),T(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Es(e)?ba(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,vf())),rn(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(ba(e),c!==null?(rn(e),e_(e,c)):(rn(e),od(e,l,null,r,i))):c?c!==t.memoizedState?(ba(e),rn(e),e_(e,c)):(rn(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&ba(e),rn(e),od(e,l,t,r,i)),null;case 27:if(mt(e),i=Pe.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ba(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return rn(e),e.subtreeFlags&=-33554433,null}t=Ft.current,Es(e)?Lm(e):(t=yv(l,r,i),e.stateNode=t,ba(e))}return rn(e),e.subtreeFlags&=-33554433,null;case 5:if(mt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ba(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return rn(e),e.subtreeFlags&=-33554433,null}if(c=Ft.current,Es(e))Lm(e);else{var m=pl(Pe.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?m.createElement("select",{is:r.is}):m.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?m.createElement(l,{is:r.is}):m.createElement(l)}}c[wt]=e,c[qt]=r;t:for(m=e.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break t;for(;m.sibling===null;){if(m.return===null||m.return===e)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}e.stateNode=c;t:switch(In(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ba(e)}}return rn(e),e.subtreeFlags&=-33554433,od(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&ba(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=Pe.current,Es(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=An,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[wt]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||tv(t.nodeValue,i)),t||Ya(e,!0)}else t=pl(t).createTextNode(r),t[wt]=e,e.stateNode=t}return rn(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=Es(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[wt]=e}else Ur(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;rn(e),t=!1}else i=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(ci(e),e):(ci(e),null);if((e.flags&128)!==0)throw Error(s(558))}return rn(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Es(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[wt]=e}else Ur(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;rn(e),l=!1}else l=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ci(e),e):(ci(e),null)}return ci(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),Uu(e,e.updateQueue),rn(e),null);case 4:return T(),t===null&&Gd(e.stateNode.containerInfo),e.flags|=67108864,rn(e),null;case 10:return ya(e.type),rn(e),null;case 19:if(Nf(e),r=e.memoizedState,r===null)return rn(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)il(r,!1);else{if(fn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=gu(t),c!==null){for(e.flags|=128,il(r,!1),t=c.updateQueue,e.updateQueue=t,Uu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)Cm(i,t),i=i.sibling;return Jo(e,zn.current&1|2),Ae&&xa(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&H()>Xu&&(e.flags|=128,l=!0,il(r,!1),e.lanes=4194304)}else{if(!l)if(t=gu(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,Uu(e,t),il(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Ae)return rn(e),null}else 2*H()-r.renderingStartTime>Xu&&i!==536870912&&(e.flags|=128,l=!0,il(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=H(),t.sibling=null,c=zn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||Ae?Jo(e,c):(i=c,se(On,e),se(zn,i),Hn===null&&(Hn=e)),Ae&&xa(e,r.treeForkCount),t}return rn(e),null;case 22:case 23:return ci(e),Df(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(rn(e),e.subtreeFlags&6&&(e.flags|=8192)):rn(e),i=e.updateQueue,i!==null&&Uu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&W(Pr),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),ya(pn),rn(e),null;case 25:return null;case 30:return e.flags|=33554432,rn(e),null}throw Error(s(156,e.tag))}function YS(t,e){switch(gf(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ya(pn),T(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return mt(e),null;case 31:if(e.memoizedState!==null){if(ci(e),e.alternate===null)throw Error(s(340));Ur()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ci(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));Ur()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Nf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return T(),null;case 10:return ya(e.type),null;case 22:case 23:return ci(e),Df(),t!==null&&W(Pr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ya(pn),null;case 25:return null;default:return null}}function n_(t,e){switch(gf(e),e.tag){case 3:ya(pn),T();break;case 26:case 27:case 5:mt(e);break;case 4:T();break;case 31:e.memoizedState!==null&&ci(e);break;case 13:ci(e);break;case 19:Nf(e);break;case 10:ya(e.type);break;case 22:case 23:ci(e),Df(),t!==null&&W(Pr);break;case 24:ya(pn)}}function al(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,m=i.inst;r=c(),m.destroy=r}i=i.next}while(i!==l)}}catch(E){Ke(e,e.return,E)}}function er(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var m=r.inst,E=m.destroy;if(E!==void 0){m.destroy=void 0,l=e;var N=i,Q=E;try{Q()}catch(st){Ke(l,N,st)}}}r=r.next}while(r!==c)}}catch(st){Ke(e,e.return,st)}}function i_(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{Ym(e,i)}catch(r){Ke(t,t.return,r)}}}function a_(t,e,i){i.props=Vr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Ke(t,e,r)}}function Ji(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=ga(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=fv(c)),r=l.ref;break;case 7:if(t.stateNode===null){var m=new mi(t);p(t.child,!1,Py,m,void 0,void 0),t.stateNode=m}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){Ke(t,e,E)}}function Pn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Ke(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Ke(t,e,l)}else i.current=null}function Nu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)_v(t.stateNode,e[i])}function r_(t){for(var e=t.return;e!==null&&(ud(e)&&_v(t.stateNode,e.stateNode),!ld(e));)e=e.return}function rl(t){for(var e=t.return;e!==null&&(ud(e)&&Iy(t.stateNode,e.stateNode),!ld(e));)e=e.return}function ld(t){return t.tag===5||t.tag===3||t.tag===27}function ud(t){return t&&t.tag===7&&t.stateNode!==null}function cd(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Ke(t,t.return,l)}}function fd(t,e,i){try{var r=t.stateNode;vy(r,t.type,i,e),r[qt]=e}catch(l){Ke(t,t.return,l)}}function s_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&lr(t.type)||t.tag===4}function dd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||s_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&lr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function hd(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Ei)),Nu(t,r),Re=!0;else if(l!==4&&(l===27&&(Nu(t,r),r=null,lr(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(hd(t,e,i,r),t=t.sibling;t!==null;)hd(t,e,i,r),t=t.sibling}function Lu(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),Nu(t,r),Re=!0;else if(l!==4&&(l===27&&(Nu(t,r),r=null,lr(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(Lu(t,e,i,r),t=t.sibling;t!==null;)Lu(t,e,i,r),t=t.sibling}function o_(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);In(e,r,i),e[wt]=t,e[qt]=i}catch(c){Ke(t,t.return,c)}}var Ou=!1,fi=null;function l_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Ou=!0)}var $i=null;function u_(){var t=$i;return $i=null,t}var ni=0;function Us(t,e,i,r,l){return ni=0,c_(t.child,e,i,r,l)}function c_(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(r!==null){var E=Kd(m);r.push(E),E.view&&(c=!0)}else c||Kd(m).view&&(c=!0);Ou=!0,uv(m,ni===0?e:e+"_"+ni,i),ni++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||c_(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function ta(t,e){for(;t!==null;)t.tag===5?cv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||ta(t.child,e)),t=t.sibling}function zu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(zu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=_a(e.default,e.share),e!=="none"&&(Us(t,i,e,null,!1)||ta(t.child,!1))}t=t.sibling}}function pd(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=ga(r,i),c=_a(r.default,i.paired?r.share:r.enter);c!=="none"?Us(t,l,c,null,!1)?(zu(t),i.paired||e||Fs(t,r.onEnter)):ta(t.child,!1):zu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pd(t,e),t=t.sibling;else zu(t)}function md(t){if(fi!==null&&fi.size!==0){var e=fi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=_a(i.default,i.share);if(c!=="none"&&(Us(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Fs(t,i.onShare)):ta(t.child,!1)),e.delete(r),e.size===0)break}}}md(t)}t=t.sibling}}}function gd(t){if(t.tag===30){var e=t.memoizedProps,i=ga(e,t.stateNode),r=fi!==null?fi.get(i):void 0,l=_a(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(Us(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,fi.delete(i),Fs(t,e.onShare)):Fs(t,e.onExit):ta(t.child,!1)),fi!==null&&md(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gd(t),t=t.sibling;else fi!==null&&md(t)}function f_(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=ga(e,t.stateNode);e=_a(e.default,e.update),t.flags&=-5,e!=="none"&&Us(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&f_(t);t=t.sibling}}function _d(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,ta(t.child,!1))}_d(t)}t=t.sibling}}function Pu(t){if(t.tag===30)t.stateNode.paired=null,ta(t.child,!1),_d(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Pu(t),t=t.sibling;else _d(t)}function d_(t){for(t=t.child;t!==null;)t.tag===30?ta(t.child,!1):(t.subtreeFlags&33554432)!==0&&d_(t),t=t.sibling}function vd(t,e,i,r,l,c,m){for(var E=!1;e!==null;){if(e.tag===5){var N=e.stateNode;if(c!==null&&ni<c.length){var Q=c[ni],st=Kd(N);(Q.view||st.view)&&(E=!0);var vt;if(vt=(t.flags&4)===0)if(st.clip)vt=!0;else{vt=Q.rect;var Z=st.rect;vt=vt.y!==Z.y||vt.x!==Z.x||vt.height!==Z.height||vt.width!==Z.width}vt&&(t.flags|=4),st.abs?st=!Q.abs:(Q=Q.rect,st=st.rect,st=Q.height!==st.height||Q.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&uv(N,ni===0?i:i+"_"+ni,l),E&&(t.flags&4)!==0||($i===null&&($i=[]),$i.push(N,ni===0?r:r+"_"+ni,e.memoizedProps)),ni++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&m?t.flags|=e.flags&32:vd(t,e.child,i,r,l,c,m)&&(E=!0));e=e.sibling}return E}function h_(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=ga(i,r),c=_a(i.default,i.update),m;m=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;ni=0,l=vd(r,E,l,l,c,m,!1),(t.flags&4)!==0&&l&&Fs(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&h_(t);t=t.sibling}}var Rn=!1,We=!1,ea=!1,xd=!1,p_=typeof WeakSet=="function"?WeakSet:Set,Cn=null,na=!1,sl=!1,Iu=!1,Sd=!1;function WS(t,e,i){if(t=t.containerInfo,qd=js,t=vm(t),sf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{r.nodeType,m.nodeType}catch{r=null;break t}var E=0,N=-1,Q=-1,st=0,vt=0,Z=t,at=null;e:for(;;){for(var It;Z!==r||c!==0&&Z.nodeType!==3||(N=E+c),Z!==m||l!==0&&Z.nodeType!==3||(Q=E+l),Z.nodeType===3&&(E+=Z.nodeValue.length),(It=Z.firstChild)!==null;)at=Z,Z=It;for(;;){if(Z===t)break e;if(at===r&&++st===c&&(N=E),at===m&&++vt===l&&(Q=E),(It=Z.nextSibling)!==null)break;Z=at,at=Z.parentNode}Z=It}r=N===-1||Q===-1?null:{start:N,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(Yd={focusedElem:t,selectionRange:r},js=!1,i=(i&335544064)===i,Cn=e,e=i?9270:1024;Cn!==null;){if(t=Cn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&gd(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&l_(t),Bu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&gd(r),Bu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&l_(t),Bu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,Cn=r):(i&&f_(t),Bu(i))}}fi=null}function Bu(t){for(;Cn!==null;){var e=Cn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var m=Vr(e.type,l);i=c.getSnapshotBeforeUpdate(m,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){Ke(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)$d(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":$d(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ga(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=_a(l.default,l.update),l!=="none"&&Us(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,Cn=r;break}Cn=e.return}}function m_(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:ia(t,i),r&4&&al(5,i);break;case 1:if(ia(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(m){Ke(i,i.return,m)}else{var l=Vr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(m){Ke(i,i.return,m)}}r&64&&i_(i),r&512&&Ji(i,i.return);break;case 3:if(ia(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{Ym(t,e)}catch(m){Ke(i,i.return,m)}}break;case 27:e===null&&r&4&&o_(i);case 26:case 5:ia(t,i),e===null&&r&4&&cd(i),r&512&&Ji(i,i.return);break;case 12:ia(t,i);break;case 31:ia(t,i),r&4&&x_(t,i);break;case 13:ia(t,i),r&4&&S_(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=ry.bind(null,i),Hy(t,i))));break;case 22:if(r=i.memoizedState!==null||Rn,!r){var c=e!==null&&e.memoizedState!==null||We;e=Rn,l=We,Rn=r,(We=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Vi(t,i,r)):ia(t,i),Rn=e,We=l}break;case 30:ia(t,i),r&512&&Ji(i,i.return);break;case 7:r&512&&Ji(i,i.return);default:ia(t,i)}}function yd(t,e){for(t=t.child;t!==null;)g_(t,e),t=t.sibling}function g_(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,m=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(N){Ke(t,t.return,N)}Md(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Re=!0}catch(N){Ke(t,t.return,N)}break;case 18:try{var E=t.stateNode;e?lv(E,!0):lv(t.stateNode,!1)}catch(N){Ke(t,t.return,N)}break;case 22:case 23:t.memoizedState===null&&yd(t,e);break;default:yd(t,e)}}function Md(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:g_(i,r);break t;case 22:i.memoizedState===null&&Md(i,r);break t;default:Md(i,r)}}t=t.sibling}}function __(t){var e=t.alternate;e!==null&&(t.alternate=null,__(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&ie(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var on=null,ii=!1;function Fi(t,e,i){for(i=i.child;i!==null;)v_(t,e,i),i=i.sibling}function v_(t,e,i){if(en&&typeof en.onCommitFiberUnmount=="function")try{en.onCommitFiberUnmount(_e,i)}catch{}switch(i.tag){case 26:We||Pn(i,e),Fi(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!We&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:We||Pn(i,e),rl(i);var r=on,l=ii;lr(i.type)&&(on=i.stateNode,ii=!1),Fi(t,e,i),Mv(i.stateNode,i.type,i.memoizedProps),on=r,ii=l;break;case 5:We||Pn(i,e),rl(i);case 6:if(i.tag===6&&rl(i),r=on,l=ii,on=null,Fi(t,e,i),on=r,ii=l,on!==null)if(ii)try{(on.nodeType===9?on.body:on.nodeName==="HTML"?on.ownerDocument.body:on).removeChild(i.stateNode),Re=!0}catch(c){Ke(i,e,c)}else try{on.removeChild(i.stateNode),Re=!0}catch(c){Ke(i,e,c)}break;case 18:on!==null&&(ii?(t=on,ov(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Ks(t)):ov(on,i.stateNode));break;case 4:r=on,l=ii,on=i.stateNode.containerInfo,ii=!0,Fi(t,e,i),on=r,ii=l;break;case 0:case 11:case 14:case 15:er(2,i,e),We||er(4,i,e),Fi(t,e,i);break;case 1:We||(Pn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&a_(i,e,r)),Fi(t,e,i);break;case 21:Fi(t,e,i);break;case 22:We=(r=We)||i.memoizedState!==null,Fi(t,e,i),We=r;break;case 30:Pn(i,e),Fi(t,e,i);break;case 7:We||Pn(i,e),Fi(t,e,i);break;default:Fi(t,e,i)}}function x_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ks(t)}catch(i){Ke(e,e.return,i)}}}function S_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ks(t)}catch(i){Ke(e,e.return,i)}}function ZS(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new p_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new p_),e;default:throw Error(s(435,t.tag))}}function Fu(t,e){var i=ZS(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=sy.bind(null,t,r);r.then(l,l)}})}function Wn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],m=t,E=e,N=E;t:for(;N!==null;){switch(N.tag){case 27:if(lr(N.type)){on=N.stateNode,ii=!1;break t}break;case 5:on=N.stateNode,ii=!1;break t;case 3:case 4:on=N.stateNode.containerInfo,ii=!0;break t}N=N.return}if(on===null)throw Error(s(160));v_(m,E,c),on=null,ii=!1,m=c.alternate,m!==null&&(m.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)y_(e,t,i),e=e.sibling}var Hi=null;function y_(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var m=r[c];m.ref.impl=m.nextImpl}Wn(e,t,i),Zn(t),l&4&&(er(3,t,t.return),al(3,t),er(5,t,t.return));break;case 1:Wn(e,t,i),Zn(t),l&512&&(We||r===null||Pn(r,r.return)),l&64&&Rn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Hi,Wn(e,t,i),Zn(t),l&512&&(We||r===null||Pn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Rn)t.stateNode=av(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[He]||r[wt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),In(r,e,i),r[wt]=t,De(r),e=r;break t;case"link":if(c=Cv("link","href",l).get(e+(i.href||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(m,1);break e}}r=l.createElement(e),In(r,e,i),l.head.appendChild(r);break;case"meta":if(c=Cv("meta","content",l).get(e+(i.content||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(m,1);break e}}r=l.createElement(e),In(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[wt]=t,De(r),e=r}t.stateNode=e}else Rn||sh(c,t.type,t.stateNode);else t.stateNode=Rv(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||We||e.parentNode.removeChild(e)):l.count--,i===null?Rn||sh(c,t.type,t.stateNode):Rv(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&fd(t,t.memoizedProps,r.memoizedProps);break;case 27:Wn(e,t,i),Zn(t),l&512&&(We||r===null||Pn(r,r.return)),r!==null&&l&4&&fd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=ea,ea=!1,Wn(e,t,i),ea=c,Zn(t),l&512&&(We||r===null||Pn(r,r.return)),t.flags&32){e=t.stateNode;try{Mi(e,""),Re=!0}catch(st){Ke(t,t.return,st)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,fd(t,e,r!==null?r.memoizedProps:e)),l&1024&&(xd=!0);break;case 6:if(Wn(e,t,i),Zn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Re=!0}catch(st){Ke(t,t.return,st)}}break;case 3:if(Re=!1,tc=null,c=Hi,Hi=ml(e.containerInfo),Wn(e,t,i),Hi=c,Zn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Ks(e.containerInfo)}catch(st){Ke(t,t.return,st)}xd&&(xd=!1,M_(t)),Re=!1;break;case 4:l=ea,ea=Rn,r=Ha(),c=Hi,Hi=ml(t.stateNode.containerInfo),Wn(e,t,i),Zn(t),Hi=c,Re&&sl&&(Iu=!0),Re=r,ea=l;break;case 12:Wn(e,t,i),Zn(t);break;case 31:Wn(e,t,i),Zn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Fu(t,e)));break;case 13:Wn(e,t,i),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Gu=H()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Fu(t,e)));break;case 22:c=t.memoizedState!==null,m=r!==null&&r.memoizedState!==null;var E=Rn,N=We,Q=ea;Rn=E||c,ea=Q||c,We=N||m,Wn(e,t,i),We=N,ea=Q,Rn=E,Zn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||m||Rn||We||(e=m||We,i=Rn,r=We,Rn=c||Rn,We=e,nr(t,2),Rn=i,We=r),!c&&ea||yd(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,Fu(t,i))));break;case 19:Wn(e,t,i),Zn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Fu(t,e)));break;case 30:l&512&&(We||r===null||Pn(r,r.return)),l=Ha(),c=sl,m=(i&335544064)===i,E=t.memoizedProps,sl=m&&_a(E.default,E.update)!=="none",Wn(e,t,i),Zn(t),m&&r!==null&&Re&&(t.flags|=4),sl=c,Re=l;break;case 21:break;case 7:l&512&&(We||r===null||Pn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Wn(e,t,i),Zn(t)}}function Zn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(s_(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(ud(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(ld(l))break;l=l.return}var m=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,N=dd(t);Lu(t,N,E,m);break;case 5:var Q=i.stateNode;i.flags&32&&(Mi(Q,""),i.flags&=-33);var st=dd(t);Lu(t,st,Q,m);break;case 3:case 4:var vt=i.stateNode.containerInfo,Z=dd(t);hd(t,Z,vt,m);break;default:throw Error(s(161))}}catch(at){Ke(t,t.return,at)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function M_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;M_(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,js=!0,e.reset(),js=!1),t=t.sibling}}function Ns(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)E_(e,t),e=e.sibling;else h_(e)}function E_(t,e){var i=t.alternate;if(i===null)pd(t,!1);else switch(t.tag){case 3:if(Sd=na=!1,u_(),Ns(e,t),!na&&!Iu){if(t=$i,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];cv(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sd=!0}$i=null;break;case 5:Ns(e,t);break;case 4:r=na,na=!1,Ns(e,t),na&&(Iu=!0),na=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?pd(t,!1):Ns(e,t));break;case 30:r=na,l=u_(),na=!1,Ns(e,t),na&&(t.flags|=4);var c=t.memoizedProps,m=t.stateNode;e=ga(c,m),m=ga(i.memoizedProps,m);var E=_a(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,ni=0,e=vd(t,i,e,m,E,c,!0),ni!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Fs(t,t.memoizedProps.onUpdate),$i=l):l!==null&&(l.push.apply(l,$i),$i=l),na=(t.flags&32)!==0?!0:r;break;default:Ns(e,t)}}function ia(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)m_(t,e.alternate,e),e=e.sibling}function nr(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:er(4,i,i.return),nr(i,r);break;case 1:Pn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&a_(i,i.return,l),nr(i,r);break;case 27:(r&2)!==0&&Mv(i.stateNode,i.type,i.memoizedProps);case 5:Pn(i,i.return),i.tag!==5&&i.tag!==27||rl(i),nr(i,r);break;case 6:rl(i);break;case 26:Pn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||We||l.parentNode.removeChild(l),nr(i,r);break;case 22:i.memoizedState===null&&nr(i,r);break;case 30:Pn(i,i.return),nr(i,r);break;case 7:Pn(i,i.return);default:nr(i,r)}t=t.sibling}}function Vi(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,m=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Vi(l,c,i),al(4,c);break;case 1:if(Vi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Ke(r,r.return,st)}if(r=c,l=r.updateQueue,l!==null){var N=r.stateNode;try{var Q=l.shared.hiddenCallbacks;if(Q!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Q.length;l++)qm(Q[l],N)}catch(st){Ke(r,r.return,st)}}E&&m&64&&i_(c),Ji(c,c.return);break;case 27:(i&2)!==0&&o_(c);case 5:c.tag!==5&&c.tag!==27||r_(c),Vi(l,c,i),E&&r===null&&m&4&&cd(c),Ji(c,c.return);break;case 6:r_(c);break;case 26:N=c.stateNode,c.memoizedState!==null||N===null||Rn||sh(ml(N.ownerDocument),c.type,N),Vi(l,c,i),E&&r===null&&m&4&&cd(c),Ji(c,c.return);break;case 12:Vi(l,c,i);break;case 31:Vi(l,c,i),E&&m&4&&x_(l,c);break;case 13:Vi(l,c,i),E&&m&4&&S_(l,c);break;case 22:c.memoizedState===null&&Vi(l,c,i),Ji(c,c.return);break;case 30:Vi(l,c,i),Ji(c,c.return);break;case 7:Ji(c,c.return);default:Vi(l,c,i)}e=e.sibling}}function Ed(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&qo(i))}function Td(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&qo(t))}function wi(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)T_(t,e,i,r),e=e.sibling;else l&&d_(e)}function T_(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Pu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:wi(t,e,i,r),c&2048&&al(9,e);break;case 1:wi(t,e,i,r);break;case 3:wi(t,e,i,r),l&&Sd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&qo(c)));break;case 12:if(c&2048){wi(t,e,i,r),c=e.stateNode;try{var m=e.memoizedProps,E=m.id,N=m.onPostCommit;typeof N=="function"&&N(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Q){Ke(e,e.return,Q)}}else wi(t,e,i,r);break;case 31:wi(t,e,i,r);break;case 13:wi(t,e,i,r);break;case 23:break;case 22:m=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&Pu(E),m._visibility&2?wi(t,e,i,r):ol(t,e)):(l&&E!==null&&E.memoizedState!==null&&Pu(e),m._visibility&2?wi(t,e,i,r):(m._visibility|=2,Ls(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&Ed(E,e);break;case 24:wi(t,e,i,r),c&2048&&Td(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(ta(c.child,!0),ta(e.child,!0))),wi(t,e,i,r);break;default:wi(t,e,i,r)}}function Ls(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,m=e,E=i,N=r,Q=m.flags;switch(m.tag){case 0:case 11:case 15:Ls(c,m,E,N,l),al(8,m);break;case 23:break;case 22:var st=m.stateNode;m.memoizedState!==null?st._visibility&2?Ls(c,m,E,N,l):ol(c,m):(st._visibility|=2,Ls(c,m,E,N,l)),l&&Q&2048&&Ed(m.alternate,m);break;case 24:Ls(c,m,E,N,l),l&&Q&2048&&Td(m.alternate,m);break;default:Ls(c,m,E,N,l)}e=e.sibling}}function ol(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:ol(i,r),l&2048&&Ed(r.alternate,r);break;case 24:ol(i,r),l&2048&&Td(r.alternate,r);break;default:ol(i,r)}e=e.sibling}}var Gr=8192;function Xr(t,e,i){if(t.subtreeFlags&Gr)for(t=t.child;t!==null;)b_(t,e,i),t=t.sibling}function b_(t,e,i){switch(t.tag){case 26:Xr(t,e,i),t.flags&Gr&&(t.memoizedState!==null?tM(i,Hi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Nv(i,t)));break;case 5:Xr(t,e,i),t.flags&Gr&&(t=t.stateNode,(e&335544128)===e&&Nv(i,t));break;case 3:case 4:var r=Hi;Hi=ml(t.stateNode.containerInfo),Xr(t,e,i),Hi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Gr,Gr=16777216,Xr(t,e,i),Gr=r):Xr(t,e,i));break;case 30:if((t.flags&Gr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,fi===null&&(fi=new Map),fi.set(r,l)}Xr(t,e,i);break;default:Xr(t,e,i)}}function A_(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function ll(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];Cn=r,C_(r,t)}A_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)R_(t),t=t.sibling}function R_(t){switch(t.tag){case 0:case 11:case 15:ll(t),t.flags&2048&&er(9,t,t.return);break;case 3:ll(t);break;case 12:ll(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Hu(t)):ll(t);break;default:ll(t)}}function Hu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];Cn=r,C_(r,t)}A_(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:er(8,e,e.return),Hu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,Hu(e));break;default:Hu(e)}t=t.sibling}}function C_(t,e){for(;Cn!==null;){var i=Cn;switch(i.tag){case 0:case 11:case 15:er(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:qo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,Cn=r;else t:for(i=t;Cn!==null;){r=Cn;var l=r.sibling,c=r.return;if(__(r),r===i){Cn=null;break t}if(l!==null){l.return=c,Cn=l;break t}Cn=c}}}var jS={getCacheForType:function(t){var e=Ln(pn),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Ln(pn).controller.signal}},KS=typeof WeakMap=="function"?WeakMap:Map,ke=0,nn=null,Ce=null,Ue=0,je=0,di=null,ir=!1,Os=!1,bd=!1,Aa=0,fn=0,ar=0,kr=0,Vu=0,hi=0,zs=0,ul=null,ai=null,Ad=!1,Gu=0,w_=0,Xu=1/0,ku=null,rr=null,ln=0,Gi=null,qr=null,aa=0,Rd=0,Cd=null,D_=null,Ps=null,Is=null,Bs=null,cl=0,qu=null;function pi(){return(ke&2)!==0&&Ue!==0?Ue&-Ue:Rt.T!==null?Bd():dt()}function U_(){if(hi===0)if((Ue&536870912)===0||Ae){var t=Fn;Fn<<=1,(Fn&3932160)===0&&(Fn=262144),hi=t}else hi=536870912;return t=On.current,t!==null&&(t.flags|=32),hi}function Fs(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=fv(ga(t.memoizedProps,i))),Is===null&&(Is=[]),Is.push(e.bind(null,r))}}function ri(t,e,i){(t===nn&&(je===2||je===9)||t.cancelPendingCommit!==null)&&(Hs(t,0),sr(t,Ue,hi,!1)),Jt(t,i),((ke&2)===0||t!==nn)&&(t===nn&&((ke&2)===0&&(kr|=i),fn===4&&sr(t,Ue,hi,!1)),ra(t))}function N_(t,e,i){if((ke&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Ii(t,e),l=r?$S(t,e):Dd(t,e,!0),c=r;do{if(l===0){Os&&!r&&sr(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!QS(i)){l=Dd(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){e=m;t:{var E=t;l=ul;var N=E.current.memoizedState.isDehydrated;if(N&&(Hs(E,m).flags|=256),m=Dd(E,m,!1),m!==2&&m!==6){if(bd&&!N){E.errorRecoveryDisabledLanes|=c,kr|=c,l=4;break t}c=ai,ai=l,c!==null&&(ai===null?ai=c:ai.push.apply(ai,c))}l=m}if(c=!1,l!==2)continue}}if(l===1){Hs(t,0),sr(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:sr(r,e,hi,!ir);break t;case 2:ai=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=Gu+300-H(),10<l)){if(sr(r,e,hi,!ir),Pi(r,0,!0)!==0)break t;aa=e,r.timeoutHandle=jd(L_.bind(null,r,i,ai,ku,Ad,e,hi,kr,zs,ir,c,"Throttled",-0,0),l);break t}L_(r,i,ai,ku,Ad,e,hi,kr,zs,ir,c,null,-0,0)}}break}while(!0);ra(t)}function L_(t,e,i,r,l,c,m,E,N,Q,st,vt,Z,at){t.timeoutHandle=-1;var It=e.subtreeFlags,$t=(c&335544064)===c;if(vt=null,($t||It&8192||(It&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ei},fi=null,b_(e,c,vt),$t&&(It=vt,$t=t.containerInfo,$t=($t.nodeType===9?$t:$t.ownerDocument).__reactViewTransition,$t!=null&&(It.count++,It.waitingForViewTransition=!0,It=vl.bind(It),$t.finished.then(It,It))),It=(c&62914560)===c?Gu-H():(c&4194048)===c?w_-H():0,It=eM(vt,It),It!==null)){aa=c,t.cancelPendingCommit=It(V_.bind(null,t,e,c,i,r,l,m,E,N,Q,st,vt,null,Z,at)),sr(t,c,m,!Q);return}V_(t,e,c,i,r,l,m,E,N,Q,st,vt)}function QS(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!ui(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function sr(t,e,i,r){e=br(t,e),e&=~Vu,e&=~kr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-hn(l),m=1<<c;r[c]=-1,l&=~m}i!==0&&b(t,i,e)}function Yu(){return(ke&6)===0?(fl(0),!1):!0}function wd(){if(Ce!==null){if(je===0)var t=Ce.return;else t=Ce,Sa=Nr=null,If(t),As=null,Zo=0,t=Ce;for(;t!==null;)n_(t.alternate,t),t=t.return;Ce=null}}function Hs(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,yy(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),aa=0,wd(),nn=t,Ce=i=va(t.current,null),Ue=e,je=0,di=null,ir=!1,Os=Ii(t,e),bd=!1,zs=hi=Vu=kr=ar=fn=0,ai=ul=null,Ad=!1,Aa=br(t,e),tu(),i}function O_(t,e){Se=null,Rt.H=bu,e===bs||e===fu?(e=Vm(),je=3):e===Tf?(e=Vm(),je=4):je=e===Jf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,di=e,Ce===null&&(fn=1,Au(t,bi(e,t.current)))}function z_(){var t=On.current;return t===null?!0:(Ue&4194048)===Ue?Hn===null:(Ue&62914560)===Ue||(Ue&536870912)!==0?t===Hn:!1}function P_(){var t=Rt.H;return Rt.H=bu,t===null?bu:t}function I_(){var t=Rt.A;return Rt.A=jS,t}function Wu(){fn=4,ir||(Ue&4194048)!==Ue&&On.current!==null||(Os=!0),(ar&134217727)===0&&(kr&134217727)===0||nn===null||sr(nn,Ue,hi,!1)}function Dd(t,e,i){var r=ke;ke|=2;var l=P_(),c=I_();(nn!==t||Ue!==e)&&(ku=null,Hs(t,e)),e=!1;var m=fn;t:do try{if(je!==0&&Ce!==null){var E=Ce,N=di;switch(je){case 8:wd(),m=6;break t;case 3:case 2:case 9:case 6:On.current===null&&(e=!0);var Q=je;if(je=0,di=null,Vs(t,E,N,Q),i&&Os){m=0;break t}break;default:Q=je,je=0,di=null,Vs(t,E,N,Q)}}JS(),m=fn;break}catch(st){O_(t,st)}while(!0);return e&&t.shellSuspendCounter++,Sa=Nr=null,ke=r,Rt.H=l,Rt.A=c,Ce===null&&(nn=null,Ue=0,tu()),m}function JS(){for(;Ce!==null;)B_(Ce)}function $S(t,e){var i=ke;ke|=2;var r=P_(),l=I_();nn!==t||Ue!==e?(ku=null,Xu=H()+500,Hs(t,e)):Os=Ii(t,e);t:do try{if(je!==0&&Ce!==null){e=Ce;var c=di;e:switch(je){case 1:je=0,di=null,Vs(t,e,c,1);break;case 2:case 9:if(Fm(c)){je=0,di=null,F_(e);break}e=function(){je!==2&&je!==9||nn!==t||(je=7),ra(t)},c.then(e,e);break t;case 3:je=7;break t;case 4:je=5;break t;case 7:Fm(c)?(je=0,di=null,F_(e)):(je=0,di=null,Vs(t,e,c,7));break;case 5:var m=null;switch(Ce.tag){case 26:m=Ce.memoizedState;case 5:case 27:var E=Ce;if(m?Dv(m):E.stateNode.complete){je=0,di=null;var N=E.sibling;if(N!==null)Ce=N;else{var Q=E.return;Q!==null?(Ce=Q,Zu(Q)):Ce=null}break e}}je=0,di=null,Vs(t,e,c,5);break;case 6:je=0,di=null,Vs(t,e,c,6);break;case 8:wd(),fn=6;break t;default:throw Error(s(462))}}ty();break}catch(st){O_(t,st)}while(!0);return Sa=Nr=null,Rt.H=r,Rt.A=l,ke=i,Ce!==null?0:(nn=null,Ue=0,tu(),fn)}function ty(){for(;Ce!==null&&!Pt();)B_(Ce)}function B_(t){var e=t_(t.alternate,t,Aa);t.memoizedProps=t.pendingProps,e===null?Zu(t):Ce=e}function F_(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=Wg(i,e,e.pendingProps,e.type,void 0,Ue);break;case 11:e=Wg(i,e,e.pendingProps,e.type.render,e.ref,Ue);break;case 5:If(e);var r=e;r===An&&(Ae?(su(r),r.tag===5&&r.stateNode!=null&&(an=r.stateNode)):(su(r),Ae=!0));default:n_(i,e),e=Ce=Cm(e,Aa),e=t_(i,e,Aa)}t.memoizedProps=t.pendingProps,e===null?Zu(t):Ce=e}function Vs(t,e,i,r){Sa=Nr=null,If(e),As=null,Zo=0;var l=e.return;try{if(VS(t,l,e,i,Ue)){fn=1,Au(t,bi(i,t.current)),Ce=null;return}}catch(c){if(l!==null)throw Ce=l,c;fn=1,Au(t,bi(i,t.current)),Ce=null;return}e.flags&32768?(Ae||r===1?t=!0:Os||(Ue&536870912)!==0?t=!1:(ir=t=!0,(r===2||r===9||r===3||r===6)&&(r=On.current,r!==null&&r.tag===13&&(r.flags|=16384))),H_(e,t)):Zu(e)}function Zu(t){var e=t;do{if((e.flags&32768)!==0){H_(e,ir);return}t=e.return;var i=qS(e.alternate,e,Aa);if(i!==null){Ce=i;return}if(e=e.sibling,e!==null){Ce=e;return}Ce=e=t}while(e!==null);fn===0&&(fn=5)}function H_(t,e){do{var i=YS(t.alternate,t);if(i!==null){i.flags&=32767,Ce=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){Ce=t;return}Ce=t=i}while(t!==null);fn=6,Ce=null}function V_(t,e,i,r,l,c,m,E,N,Q,st,vt){t.cancelPendingCommit=null;do ju();while(ln!==0);if((ke&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===nn&&(Ce=nn=null,Ue=0),qr=e,Gi=t,aa=i,Cd=l,D_=r,ey(t,e,i,m,E,N,vt)}}function ey(t,e,i,r,l,c,m){var E=e.lanes|e.childLanes;if(Rd=E,E|=ff,ce(t,i,E,r,l,c),Is=null,(i&335544064)===i?(Bs=wS(t),r=10262):(Bs=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,oy(bt,function(){return Od(),null})):(t.callbackNode=null,t.callbackPriority=0),Ou=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null,l=Xt.p,Xt.p=2,c=ke,ke|=4;try{WS(t,e,i)}finally{ke=c,Xt.p=l,Rt.T=r}}ln=1,Ou?Ps=Ry(m,t.containerInfo,Bs,Ud,Nd,iy,Ld,Od,ny):(Ud(),Nd(),Ld())}function ny(t){if(ln!==0){var e=Gi.onRecoverableError;e(t,{componentStack:null})}}function iy(){ln===3&&(ln=0,E_(qr,Gi),ln=4)}function Ud(){if(ln===1){ln=0;var t=Gi,e=qr,i=aa,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null;var l=Xt.p;Xt.p=2;var c=ke;ke|=4;try{sl=Iu=!1,y_(e,t,i),i=Yd;var m=vm(t.containerInfo),E=i.focusedElem,N=i.selectionRange;if(m!==E&&E&&E.ownerDocument&&_m(E.ownerDocument.documentElement,E)){if(N!==null&&sf(E)){var Q=N.start,st=N.end;if(st===void 0&&(st=Q),"selectionStart"in E)E.selectionStart=Q,E.selectionEnd=Math.min(st,E.value.length);else{var vt=E.ownerDocument||document,Z=vt&&vt.defaultView||window;if(Z.getSelection){var at=Z.getSelection(),It=E.textContent.length,$t=Math.min(N.start,It),ye=N.end===void 0?$t:Math.min(N.end,It);!at.extend&&$t>ye&&(m=ye,ye=$t,$t=m);var K=gm(E,$t),B=gm(E,ye);if(K&&B&&(at.rangeCount!==1||at.anchorNode!==K.node||at.anchorOffset!==K.offset||at.focusNode!==B.node||at.focusOffset!==B.offset)){var nt=vt.createRange();nt.setStart(K.node,K.offset),at.removeAllRanges(),$t>ye?(at.addRange(nt),at.extend(B.node,B.offset)):(nt.setEnd(B.node,B.offset),at.addRange(nt))}}}}for(vt=[],at=E;at=at.parentNode;)at.nodeType===1&&vt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<vt.length;E++){var _t=vt[E];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}js=!!qd,Yd=qd=null}finally{ke=c,Xt.p=l,Rt.T=r}}t.current=e,ln=2}}function Nd(){if(ln===2){ln=0;var t=Gi,e=qr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Rt.T,Rt.T=null;var r=Xt.p;Xt.p=2;var l=ke;ke|=4;try{m_(t,e.alternate,e)}finally{ke=l,Xt.p=r,Rt.T=i}}ln=3}}function Ld(){if(ln===4||ln===3){ln=0;var t=Ps;Ps=null,pe();var e=Gi,i=qr,r=aa,l=D_,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?ln=5:(ln=0,qr=Gi=null,G_(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(rr=null),Y(r),i=i.stateNode,en&&typeof en.onCommitFiberRoot=="function")try{en.onCommitFiberRoot(_e,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Rt.T,c=Xt.p,Xt.p=2,Rt.T=null;try{for(var m=e.onRecoverableError,E=0;E<l.length;E++){var N=l[E];m(N.value,{componentStack:N.stack})}}finally{Rt.T=i,Xt.p=c}}if(l=Is,m=Bs,Bs=null,l!==null&&(Is=null,m===null&&(m=[]),t!==null))for(N=0;N<l.length;N++)i=(0,l[N])(m),i!==void 0&&t.finished.finally(i);(aa&3)!==0&&ju(),ra(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===qu?cl++:(cl=0,qu=e):(cl=0,qu=null),fl(0)}}function G_(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,qo(e)))}function ju(){return Ps!==null&&(Ps.skipTransition(),Ps=null),Ud(),Nd(),Ld(),Od()}function Od(){if(ln!==5)return!1;var t=Gi,e=Rd;Rd=0;var i=Y(aa),r=Rt.T,l=Xt.p;try{Xt.p=32>i?32:i,Rt.T=null,i=Cd,Cd=null;var c=Gi,m=aa;if(ln=0,qr=Gi=null,aa=0,(ke&6)!==0)throw Error(s(331));var E=ke;if(ke|=4,R_(c.current),T_(c,c.current,m,i),ke=E,fl(0,!1),en&&typeof en.onPostCommitFiberRoot=="function")try{en.onPostCommitFiberRoot(_e,c)}catch{}return!0}finally{Xt.p=l,Rt.T=r,G_(t,e)}}function X_(t,e,i){e=bi(i,e),e=Qf(t.stateNode,e,2),t=Qa(t,e,2),t!==null&&(Jt(t,2),ra(t))}function Ke(t,e,i){if(t.tag===3)X_(t,t,i);else for(;e!==null;){if(e.tag===3){X_(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(rr===null||!rr.has(r))){t=bi(i,t),i=Fg(2),r=Qa(e,i,2),r!==null&&(Hg(i,r,e,t),Jt(r,2),ra(r));break}}e=e.return}}function zd(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new KS;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(bd=!0,l.add(i),t=ay.bind(null,t,e,i),e.then(t,t))}function ay(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,nn===t&&(Ue&i)===i&&((fn===4||fn===3&&(Ue&62914560)===Ue&&300>H()-Gu)&&(ke&2)===0?Hs(t,0):Vu|=i,zs===Ue&&(zs=0)),ra(t)}function k_(t,e){e===0&&(e=ct()),t=wr(t,e),t!==null&&(Jt(t,e),ra(t))}function ry(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),k_(t,i)}function sy(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),k_(t,i)}function oy(t,e){return ae(t,e)}var Gs=null,Xs=null,Pd=!1,Ku=!1,Id=!1,or=0;function ra(t){t!==Xs&&t.next===null&&(Xs===null?Gs=Xs=t:Xs=Xs.next=t),Ku=!0,Pd||(Pd=!0,uy())}function fl(t,e){if(!Id&&Ku){Id=!0;do for(var i=!1,r=Gs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var m=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-hn(42|t)+1)-1,c&=l&~(m&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,Z_(r,c))}else c=Ue,c=Pi(r,r===nn?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ii(r,c)||(i=!0,Z_(r,c));r=r.next}while(i);Id=!1}}function ly(){q_()}function q_(){Ku=Pd=!1;var t=0;or!==0&&Sy()&&(t=or);for(var e=H(),i=null,r=Gs;r!==null;){var l=r.next,c=Y_(r,e);c===0?(r.next=null,i===null?Gs=l:i.next=l,l===null&&(Xs=i)):(i=r,(t!==0||(c&3)!==0)&&(Ku=!0)),r=l}ln!==0&&ln!==5||fl(t),or!==0&&(or=0)}function Y_(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var m=31-hn(c),E=1<<m,N=l[m];N===-1?((E&i)===0||(E&r)!==0)&&(l[m]=us(E,e)):N<=e&&(t.expiredLanes|=E),c&=~E}if(e=nn,i=Ue,i=Pi(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(je===2||je===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Qt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Ii(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&Qt(r),Y(i)){case 2:case 8:i=kt;break;case 32:i=bt;break;case 268435456:i=Gt;break;default:i=bt}return r=W_.bind(null,t),i=ae(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&Qt(r),t.callbackPriority=2,t.callbackNode=null,2}function W_(t,e){if(ln!==0&&ln!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(ju()&&t.callbackNode!==i)return null;var r=Ue;return r=Pi(t,t===nn?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(N_(t,r,e),Y_(t,H()),t.callbackNode!=null&&t.callbackNode===i?W_.bind(null,t):null)}function Z_(t,e){if(ju())return null;N_(t,e,!0)}function uy(){My(function(){(ke&6)!==0?ae(Dt,ly):q_()})}function Bd(){if(or===0){var t=zr;t===0&&(t=da,da<<=1,(da&261888)===0&&(da=256)),or=t}return or}function j_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:hs(t)}function cy(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=j_((l[qt]||null).action),m=r.submitter;m&&(e=(e=m[qt]||null)?j_(e.formAction):m.getAttribute("formAction"),e!==null&&(c=e,m=null));var E=new Kl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(or!==0){var N=new FormData(l,m);Yf(i,{pending:!0,data:N,method:l.method,action:c},null,N)}}else typeof c=="function"&&(E.preventDefault(),N=new FormData(l,m),Yf(i,{pending:!0,data:N,method:l.method,action:c},c,N))},currentTarget:l}]})}}for(var Fd=0;Fd<cf.length;Fd++){var Hd=cf[Fd],fy=Hd.toLowerCase(),dy=Hd[0].toUpperCase()+Hd.slice(1);Bi(fy,"on"+dy)}Bi(ym,"onAnimationEnd"),Bi(Mm,"onAnimationIteration"),Bi(Em,"onAnimationStart"),Bi("dblclick","onDoubleClick"),Bi("focusin","onFocus"),Bi("focusout","onBlur"),Bi(yS,"onTransitionRun"),Bi(MS,"onTransitionStart"),Bi(ES,"onTransitionCancel"),Bi(Tm,"onTransitionEnd"),xe("onMouseEnter",["mouseout","mouseover"]),xe("onMouseLeave",["mouseout","mouseover"]),xe("onPointerEnter",["pointerout","pointerover"]),xe("onPointerLeave",["pointerout","pointerover"]),ge("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ge("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ge("onBeforeInput",["compositionend","keypress","textInput","paste"]),ge("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ge("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ge("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var dl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(dl));function K_(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var m=r.length-1;0<=m;m--){var E=r[m],N=E.instance,Q=E.currentTarget;if(E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Q;try{c(l)}catch(st){$l(st)}l.currentTarget=null,c=N}else for(m=0;m<r.length;m++){if(E=r[m],N=E.instance,Q=E.currentTarget,E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Q;try{c(l)}catch(st){$l(st)}l.currentTarget=null,c=N}}}}function we(t,e){var i=e[jt];i===void 0&&(i=e[jt]=new Set);var r=t+"__bubble";i.has(r)||(Q_(e,t,2,!1),i.add(r))}function Vd(t,e,i){var r=0;e&&(r|=4),Q_(i,t,r,e)}var Qu="_reactListening"+Math.random().toString(36).slice(2);function Gd(t){if(!t[Qu]){t[Qu]=!0,Ye.forEach(function(i){i!=="selectionchange"&&(hy.has(i)||Vd(i,!1,t),Vd(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Qu]||(e[Qu]=!0,Vd("selectionchange",!1,e))}}function Q_(t,e,i,r){switch(Hv(e)){case 2:var l=rM;break;case 8:l=sM;break;default:l=lh}i=l.bind(null,e,i,t),l=void 0,!jc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Xd(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var m=r.tag;if(m===3||m===4){var E=r.stateNode.containerInfo;if(E===l)break;if(m===4)for(m=r.return;m!==null;){var N=m.tag;if((N===3||N===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;E!==null;){if(m=ze(E),m===null)return;if(N=m.tag,N===5||N===6||N===26||N===27){r=c=m;continue t}E=E.parentNode}}r=r.return}Qp(function(){var Q=c,st=Lo(i),vt=[];t:{var Z=bm.get(t);if(Z!==void 0){var at=Kl,It=t;switch(t){case"keypress":if(Zl(i)===0)break t;case"keydown":case"keyup":at=Qx;break;case"focusin":It="focus",at=$c;break;case"focusout":It="blur",at=$c;break;case"beforeblur":case"afterblur":at=$c;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=tm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=Fx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=nS;break;case ym:case Mm:case Em:at=Gx;break;case Tm:at=aS;break;case"scroll":case"scrollend":at=Ix;break;case"wheel":at=sS;break;case"copy":case"cut":case"paste":at=kx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=nm;break;case"submit":at=tS;break;case"toggle":case"beforetoggle":at=lS}var $t=(e&4)!==0,ye=!$t&&(t==="scroll"||t==="scrollend"),K=$t?Z!==null?Z+"Capture":null:Z;$t=[];for(var B=Q,nt;B!==null;){var _t=B;if(nt=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||nt===null||K===null||(_t=Oo(B,K),_t!=null&&$t.push(hl(B,_t,nt))),ye)break;B=B.return}0<$t.length&&(Z=new at(Z,It,null,i,st),vt.push({event:Z,listeners:$t}))}}if((e&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",at&&i!==No&&(It=i.relatedTarget||i.fromElement)&&(ze(It)||It[ne]))break t;(Z||at)&&(It=st.window===st?st:(at=st.ownerDocument)?at.defaultView||at.parentWindow:window,Z?(at=i.relatedTarget||i.toElement,Z=Q,at=at?ze(at):null,at!==null&&(ye=f(at),$t=at.tag,at!==ye||$t!==5&&$t!==27&&$t!==6)&&(at=null)):(Z=null,at=Q),Z!==at&&($t=tm,_t="onMouseLeave",K="onMouseEnter",B="mouse",(t==="pointerout"||t==="pointerover")&&($t=nm,_t="onPointerLeave",K="onPointerEnter",B="pointer"),ye=Z==null?It:un(Z),nt=at==null?It:un(at),It=new $t(_t,B+"leave",Z,i,st),It.target=ye,It.relatedTarget=nt,_t=null,ze(st)===Q&&($t=new $t(K,B+"enter",at,i,st),$t.target=nt,$t.relatedTarget=ye,_t=$t),ye=_t,$t=Z&&at?F(Z,at,py):null,Z!==null&&J_(vt,It,Z,$t,!1),at!==null&&ye!==null&&J_(vt,ye,at,$t,!0)))}t:{if(Z=Q?un(Q):window,at=Z.nodeName&&Z.nodeName.toLowerCase(),at==="select"||at==="input"&&Z.type==="file")var Zt=cm;else if(lm(Z))if(fm)Zt=vS;else{Zt=gS;var Ne=mS}else at=Z.nodeName,!at||at.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?Q&&Uo(Q.elementType)&&(Zt=cm):Zt=_S;if(Zt&&(Zt=Zt(t,Q))){um(vt,Zt,i,st);break t}Ne&&Ne(t,Z,Q)}switch(Ne=Q?un(Q):window,t){case"focusin":(lm(Ne)||Ne.contentEditable==="true")&&(_s=Ne,of=Q,Go=null);break;case"focusout":Go=of=_s=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,xm(vt,i,st);break;case"selectionchange":if(SS)break;case"keydown":case"keyup":xm(vt,i,st)}var re;if(ef)t:{switch(t){case"compositionstart":var fe="onCompositionStart";break t;case"compositionend":fe="onCompositionEnd";break t;case"compositionupdate":fe="onCompositionUpdate";break t}fe=void 0}else gs?sm(t,i)&&(fe="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(fe="onCompositionStart");fe&&(im&&i.locale!=="ko"&&(gs||fe!=="onCompositionStart"?fe==="onCompositionEnd"&&gs&&(re=Jp()):(Ga=st,Kc="value"in Ga?Ga.value:Ga.textContent,gs=!0)),Ne=Ju(Q,fe),0<Ne.length&&(fe=new em(fe,t,null,i,st),vt.push({event:fe,listeners:Ne}),re?fe.data=re:(re=om(i),re!==null&&(fe.data=re)))),(re=cS?fS(t,i):dS(t,i))&&(fe=Ju(Q,"onBeforeInput"),0<fe.length&&(Ne=new em("onBeforeInput","beforeinput",null,i,st),vt.push({event:Ne,listeners:fe}),Ne.data=re)),cy(vt,t,Q,i,st)}K_(vt,e)})}function hl(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Ju(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Oo(t,i),l!=null&&r.unshift(hl(t,l,c)),l=Oo(t,e),l!=null&&r.push(hl(t,l,c))),t.tag===3)return r;t=t.return}return[]}function py(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function J_(t,e,i,r,l){for(var c=e._reactName,m=[];i!==null&&i!==r;){var E=i,N=E.alternate,Q=E.stateNode;if(E=E.tag,N!==null&&N===r)break;E!==5&&E!==26&&E!==27||Q===null||(N=Q,l?(Q=Oo(i,c),Q!=null&&m.unshift(hl(i,Q,N))):l||(Q=Oo(i,c),Q!=null&&m.push(hl(i,Q,N)))),i=i.return}m.length!==0&&t.push({event:e,listeners:m})}var my=/\r\n?/g,gy=/\u0000|\uFFFD/g;function $_(t){return(typeof t=="string"?t:""+t).replace(my,`
`).replace(gy,"")}function tv(t,e){return e=$_(e),$_(t)===e}function Qe(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||Mi(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&Mi(t,""+r);else return;break;case"className":cs(t,"class",r);break;case"tabIndex":cs(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":cs(t,i,r);break;case"style":Yl(t,r,c);return;case"data":if(e!=="object"){cs(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=hs(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Qe(t,e,"name",l.name,l,null),Qe(t,e,"formEncType",l.formEncType,l,null),Qe(t,e,"formMethod",l.formMethod,l,null),Qe(t,e,"formTarget",l.formTarget,l,null)):(Qe(t,e,"encType",l.encType,l,null),Qe(t,e,"method",l.method,l,null),Qe(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=hs(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Ei);return;case"onScroll":r!=null&&we("scroll",t);return;case"onScrollEnd":r!=null&&we("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=hs(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":we("beforetoggle",t),we("toggle",t),ti(t,"popover",r);break;case"xlinkActuate":li(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":li(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":li(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":li(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":li(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":li(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":li(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":li(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":li(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ti(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=Yc.get(i)||i,ti(t,i,r);else return}Re=!0}function kd(t,e,i,r,l,c){switch(i){case"style":Yl(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")Mi(t,r);else if(typeof r=="number"||typeof r=="bigint")Mi(t,""+r);else return;break;case"onScroll":r!=null&&we("scroll",t);return;case"onScrollEnd":r!=null&&we("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ei);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ve.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[qt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}Re=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):ti(t,i,r)}return}Re=!0}function In(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":we("error",t),we("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var m=i[c];if(m!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Qe(t,e,c,m,i,null)}}l&&Qe(t,e,"srcSet",i.srcSet,i,null),r&&Qe(t,e,"src",i.src,i,null);return;case"input":we("invalid",t);var E=c=m=l=null,N=null,Q=null;for(r in i)if(i.hasOwnProperty(r)){var st=i[r];if(st!=null)switch(r){case"name":l=st;break;case"type":m=st;break;case"checked":N=st;break;case"defaultChecked":Q=st;break;case"value":c=st;break;case"defaultValue":E=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,e));break;default:Qe(t,e,r,st,i,null)}}wo(t,c,E,N,Q,m,l,!1);return;case"select":we("invalid",t),r=m=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":m=E;break;case"multiple":r=E;default:Qe(t,e,l,E,i,null)}e=c,i=m,t.multiple=!!r,e!=null?ha(t,!!r,e,!1):i!=null&&ha(t,!!r,i,!0);return;case"textarea":we("invalid",t),c=l=r=null;for(m in i)if(i.hasOwnProperty(m)&&(E=i[m],E!=null))switch(m){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Qe(t,e,m,E,i,null)}Va(t,r,l,c);return;case"option":for(N in i)if(i.hasOwnProperty(N)&&(r=i[N],r!=null))switch(N){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Qe(t,e,N,r,i,null)}return;case"dialog":we("beforetoggle",t),we("toggle",t),we("cancel",t),we("close",t);break;case"iframe":case"object":we("load",t);break;case"video":case"audio":for(r=0;r<dl.length;r++)we(dl[r],t);break;case"image":we("error",t),we("load",t);break;case"details":we("toggle",t);break;case"embed":case"source":case"link":we("error",t),we("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in i)if(i.hasOwnProperty(Q)&&(r=i[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Qe(t,e,Q,r,i,null)}return;default:if(Uo(e)){for(st in i)i.hasOwnProperty(st)&&(r=i[st],r!==void 0&&kd(t,e,st,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&Qe(t,e,E,r,i,null))}var _y={};function vy(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,m=null,E=null,N=null,Q=null,st=null;for(at in i){var vt=i[at];if(i.hasOwnProperty(at)&&vt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":N=vt;default:r.hasOwnProperty(at)||Qe(t,e,at,null,r,vt)}}for(var Z in r){var at=r[Z];if(vt=i[Z],r.hasOwnProperty(Z)&&(at!=null||vt!=null))switch(Z){case"type":at!==vt&&(Re=!0),c=at;break;case"name":at!==vt&&(Re=!0),l=at;break;case"checked":at!==vt&&(Re=!0),Q=at;break;case"defaultChecked":at!==vt&&(Re=!0),st=at;break;case"value":at!==vt&&(Re=!0),m=at;break;case"defaultValue":at!==vt&&(Re=!0),E=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,e));break;default:at!==vt&&Qe(t,e,Z,at,r,vt)}}Co(t,m,E,N,Q,st,c,l);return;case"select":at=m=E=Z=null;for(c in i)if(N=i[c],i.hasOwnProperty(c)&&N!=null)switch(c){case"value":break;case"multiple":at=N;default:r.hasOwnProperty(c)||Qe(t,e,c,null,r,N)}for(l in r)if(c=r[l],N=i[l],r.hasOwnProperty(l)&&(c!=null||N!=null))switch(l){case"value":c!==N&&(Re=!0),Z=c;break;case"defaultValue":c!==N&&(Re=!0),E=c;break;case"multiple":c!==N&&(Re=!0),m=c;default:c!==N&&Qe(t,e,l,c,r,N)}e=E,i=m,r=at,Z!=null?ha(t,!!i,Z,!1):!!r!=!!i&&(e!=null?ha(t,!!i,e,!0):ha(t,!!i,i?[]:"",!1));return;case"textarea":at=Z=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Qe(t,e,E,null,r,l)}for(m in r)if(l=r[m],c=i[m],r.hasOwnProperty(m)&&(l!=null||c!=null))switch(m){case"value":l!==c&&(Re=!0),Z=l;break;case"defaultValue":l!==c&&(Re=!0),at=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Qe(t,e,m,l,r,c)}Do(t,Z,at);return;case"option":for(var It in i)if(Z=i[It],i.hasOwnProperty(It)&&Z!=null&&!r.hasOwnProperty(It))switch(It){case"selected":t.selected=!1;break;default:Qe(t,e,It,null,r,Z)}for(N in r)if(Z=r[N],at=i[N],r.hasOwnProperty(N)&&Z!==at&&(Z!=null||at!=null))switch(N){case"selected":Z!==at&&(Re=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol";break;default:Qe(t,e,N,Z,r,at)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var $t in i)Z=i[$t],i.hasOwnProperty($t)&&Z!=null&&!r.hasOwnProperty($t)&&Qe(t,e,$t,null,r,Z);for(Q in r)if(Z=r[Q],at=i[Q],r.hasOwnProperty(Q)&&Z!==at&&(Z!=null||at!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(s(137,e));break;default:Qe(t,e,Q,Z,r,at)}return;default:if(Uo(e)){for(var ye in i)Z=i[ye],i.hasOwnProperty(ye)&&Z!==void 0&&!r.hasOwnProperty(ye)&&kd(t,e,ye,void 0,r,Z);for(st in r)Z=r[st],at=i[st],!r.hasOwnProperty(st)||Z===at||Z===void 0&&at===void 0||kd(t,e,st,Z,r,at);return}}for(var K in i)Z=i[K],i.hasOwnProperty(K)&&Z!=null&&!r.hasOwnProperty(K)&&Qe(t,e,K,null,r,Z);for(vt in r)Z=r[vt],at=i[vt],!r.hasOwnProperty(vt)||Z===at||Z==null&&at==null||Qe(t,e,vt,Z,r,at)}function ev(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function xy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,m=l.initiatorType,E=l.duration;if(c&&E&&ev(m)){for(m=0,E=l.responseEnd,r+=1;r<i.length;r++){var N=i[r],Q=N.startTime;if(Q>E)break;var st=N.transferSize,vt=N.initiatorType;st&&ev(vt)&&(N=N.responseEnd,m+=st*(N<E?1:(E-Q)/(N-Q)))}if(--r,e+=8*(c+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var qd=null,Yd=null;function pl(t){return t.nodeType===9?t:t.ownerDocument}function nv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function iv(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function av(t,e,i,r){return i=pl(i).createElement(t),i[wt]=r,i[qt]=e,In(i,t,e),De(i),i}function Wd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Zd=null;function Sy(){var t=window.event;return t&&t.type==="popstate"?t===Zd?!1:(Zd=t,!0):(Zd=null,!1)}var jd=typeof setTimeout=="function"?setTimeout:void 0,yy=typeof clearTimeout=="function"?clearTimeout:void 0,rv=typeof Promise=="function"?Promise:void 0,sv=typeof requestAnimationFrame=="function"?requestAnimationFrame:jd,My=typeof queueMicrotask=="function"?queueMicrotask:typeof rv<"u"?function(t){return rv.resolve(null).then(t).catch(Ey)}:jd;function Ey(t){setTimeout(function(){throw t})}function lr(t){return t==="head"}function ov(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Ks(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")ih(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,ih(i);for(var c=i.firstChild;c;){var m=c.nextSibling,E=c.nodeName;c[He]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=m}}else i==="body"&&ih(t.ownerDocument.body);i=l}while(i);Ks(e)}function lv(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function uv(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function cv(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function Ty(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Kd(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return Ty(e,i,t)}function by(t){return t.documentElement.clientHeight}function Ay(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Ry(t,e,i,r,l,c,m,E,N){var Q=e.nodeType===9?e:e.ownerDocument;try{var st=Q.startViewTransition({update:function(){var Z=Q.defaultView,at=Z.navigation&&Z.navigation.transition,It=Q.fonts.status;r();var $t=[];if(It==="loaded"&&(by(Q),Q.fonts.status==="loading"&&$t.push(Q.fonts.ready)),It=$t.length,t!==null)for(var ye=t.suspenseyImages,K=0,B=0;B<ye.length;B++){var nt=ye[B];if(!nt.complete){var _t=nt.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<Z.innerHeight&&_t.left<Z.innerWidth){if(K+=Uv(nt),K>ec){$t.length=It;break}nt=new Promise(Ay.bind(nt)),$t.push(nt)}}}if(0<$t.length)return Z=Promise.race([Promise.all($t),new Promise(function(Zt){return setTimeout(Zt,500)})]).then(l,l),(at?Promise.allSettled([at.finished,Z]):Z).then(c,c);if(l(),at)return at.finished.then(c,c);c()},types:i});Q.__reactViewTransition=st;var vt=[];return st.ready.then(function(){for(var Z=Q.documentElement.getAnimations({subtree:!0}),at=0;at<Z.length;at++){var It=Z[at],$t=It.effect,ye=$t.pseudoElement;if(ye!=null&&ye.startsWith("::view-transition")){vt.push(It),It=$t.getKeyframes();for(var K=ye=void 0,B=!0,nt=0;nt<It.length;nt++){var _t=It[nt],Zt=_t.width;if(ye===void 0)ye=Zt;else if(ye!==Zt){B=!1;break}if(Zt=_t.height,K===void 0)K=Zt;else if(K!==Zt){B=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}B&&ye!==void 0&&K!==void 0&&($t.setKeyframes(It),B=getComputedStyle($t.target,$t.pseudoElement),B.width!==ye||B.height!==K)&&(B=It[0],B.width=ye,B.height=K,B=It[It.length-1],B.width=ye,B.height=K,$t.setKeyframes(It))}}m()},function(Z){Q.__reactViewTransition===st&&(Q.__reactViewTransition=null);try{if(typeof Z=="object"&&Z!==null)switch(Z.name){case"InvalidStateError":(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null)}Z!==null&&N(Z)}finally{r(),l(),m()}}),st.finished.finally(function(){for(var Z=0;Z<vt.length;Z++)vt[Z].cancel();Q.__reactViewTransition===st&&(Q.__reactViewTransition=null),E()}),st}catch{return r(),l(),m(),null}}function Yr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Yr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:L({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Yr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Yr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function fv(t){return{name:t,group:new Yr("group",t),imagePair:new Yr("image-pair",t),old:new Yr("old",t),new:new Yr("new",t)}}function mi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}mi.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(hv(c,t,e,i)===-1){var m=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(N){m.removeEventListener(t,e,i),typeof e=="function"?e.call(this,N):e.handleEvent(N)}),r!==null&&(l=m.removeEventListener.bind(m,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=ks(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,Cy,t,E,r)}this._eventListeners=c}};function Cy(t,e,i,r){return y(t).addEventListener(e,i,r),!1}mi.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=hv(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=ks(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,wy,t,i,l),r.splice(e,1),c!==null&&c()}};function wy(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function ks(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function dv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function hv(t,e,i,r){if(t.length===0)return-1;r=dv(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&dv(c.optionsOrUseCapture)===r)return l}return-1}mi.prototype.dispatchEvent=function(t){var e=x(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,ks(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,ks(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},mi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,pv,t,void 0,void 0)};function pv(t,e){return t.tag===6?!1:(t=y(t),Vy(t,e))}mi.prototype.focusLast=function(t){var e=[];p(this._fragmentFiber.child,!0,Qd,e,void 0,void 0);for(var i=e.length-1;0<=i&&!pv(e[i],t);i--);};function Qd(t,e){return e.push(t),!1}mi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=pl(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,Dy,t,void 0,void 0))};function Dy(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}mi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,Uy,t,void 0,void 0)};function Uy(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}mi.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),p(this._fragmentFiber.child,!1,Ny,t,void 0,void 0);for(var i=e=0;i<Xi.length;i++){var r=Xi[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Xi[e++]=r}Xi.length=e}};function Ny(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Xi=[],Jd=!1;function Ly(t,e,i){Xi.push({fragmentInstance:t,observer:e,instance:i}),Jd||(Jd=!0,Gy(function(){Jd=!1;var r=Xi;Xi=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}mi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Oy,t,void 0,void 0),t};function Oy(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}mi.prototype.getRootNode=function(t){var e=x(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},mi.prototype.compareDocumentPosition=function(t){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Qd,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=A(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),N=m&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&m&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||N||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||zy(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function zy(t,e,i,r,l){var c=ze(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=x(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=F(i,c,G),e===null?e=!1:(p(e,!0,P,c,i),c=S,S=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=F(r,c,G),e===null?e=!1:(p(e,!0,D,c,r),c=S,z=S=null,e=c!==null)),e):!1}function mv(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}mi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];p(this._fragmentFiber.child,!1,Qd,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=A(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),mv(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),mv(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function Py(t,e){return t=y(t),gv(t,e),!1}function gv(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function _v(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,ks(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var m=0,E=0;E<Xi.length;E++){var N=Xi[E];(N.fragmentInstance!==e||N.observer!==c||N.instance!==t)&&(Xi[m++]=N)}Xi.length=m,c.observe(t)}),gv(t,e))}function Iy(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,ks(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Ly(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function $d(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":$d(i),ie(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function By(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[He])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Di(t.nextSibling),t===null)break}return null}function Fy(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=Di(t.nextSibling),t===null))return null;return t}function vv(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Di(t.nextSibling),t===null))return null;return t}function th(t){return t.data==="$?"||t.data==="$~"}function eh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Hy(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Di(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var nh=null;function xv(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return Di(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function Sv(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Vy(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function Gy(t){sv(function(){sv(function(e){return t(e)})})}function yv(t,e,i){switch(e=pl(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Mv(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Qe(t,e,r,null,_y,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ei&&(t.onclick=null),ie(t)}function ih(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);ie(t)}var Ui=new Map,Ev=new Set;function ml(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Ra=Xt.d;Xt.d={f:Xy,r:ky,D:qy,C:Yy,L:Wy,m:Zy,X:Ky,S:jy,M:Qy};function Xy(){var t=Ra.f(),e=Yu();return t||e}function ky(t){var e=ve(t);e!==null&&e.tag===5&&e.type==="form"?bg(e):Ra.r(t)}var qs=typeof document>"u"?null:document;function Tv(t,e,i){var r=qs;if(r&&typeof e=="string"&&e){var l=kn(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),Ev.has(l)||(Ev.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),In(e,"link",t),De(e),r.head.appendChild(e)))}}function qy(t){Ra.D(t),Tv("dns-prefetch",t,null)}function Yy(t,e){Ra.C(t,e),Tv("preconnect",t,e)}function Wy(t,e,i){Ra.L(t,e,i);var r=qs;if(r&&t&&e){var l='link[rel="preload"][as="'+kn(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+kn(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+kn(i.imageSizes)+'"]')):l+='[href="'+kn(t)+'"]';var c=l;switch(e){case"style":c=Ys(t);break;case"script":c=Ws(t)}if(!(Ui.has(c)||(t=L({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),Ui.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(gl(c))||e==="script"&&r.querySelector(_l(c))))){var m=r.createElement("link");In(m,"link",t),e==="style"&&(m[Be]=!0,m.onload=m.onerror=function(){oi(m)}),De(m),r.head.appendChild(m)}}}function Zy(t,e){Ra.m(t,e);var i=qs;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+kn(r)+'"][href="'+kn(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ws(t)}if(!Ui.has(c)&&(t=L({rel:"modulepreload",href:t},e),Ui.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(_l(c)))return}r=i.createElement("link"),In(r,"link",t),De(r),i.head.appendChild(r)}}}function jy(t,e,i){Ra.S(t,e,i);var r=qs;if(r&&t){var l=bn(r).hoistableStyles,c=Ys(t);e=e||"default";var m=l.get(c);if(!m){var E={loading:0,preload:null};if(m=r.querySelector(gl(c)))E.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":e},i),(i=Ui.get(c))&&ah(t,i);var N=m=r.createElement("link");De(N),In(N,"link",t),N._p=new Promise(function(Q,st){N.onload=Q,N.onerror=st}),N.addEventListener("load",function(){E.loading|=1}),N.addEventListener("error",function(){E.loading|=2}),E.loading|=4,$u(m,e,r)}m={type:"stylesheet",instance:m,count:1,state:E},l.set(c,m)}}}function Ky(t,e){Ra.X(t,e);var i=qs;if(i&&t){var r=bn(i).hoistableScripts,l=Ws(t),c=r.get(l);c||(c=i.querySelector(_l(l)),c||(t=L({src:t,async:!0},e),(e=Ui.get(l))&&rh(t,e),c=i.createElement("script"),De(c),In(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Qy(t,e){Ra.M(t,e);var i=qs;if(i&&t){var r=bn(i).hoistableScripts,l=Ws(t),c=r.get(l);c||(c=i.querySelector(_l(l)),c||(t=L({src:t,async:!0,type:"module"},e),(e=Ui.get(l))&&rh(t,e),c=i.createElement("script"),De(c),In(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function bv(t,e,i,r){var l=(l=Pe.current)?ml(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Ys(i.href),e=bn(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Ys(i.href);var c=bn(l).hoistableStyles,m=c.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,m),(c=l.querySelector(gl(t)))?c._p||(m.instance=c,m.state.loading=5):(c=Ui.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},Ui.set(t,c)),Jy(l,t,c,m.state))),e&&r===null)throw Error(s(528,""));return m}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Ws(i),e=bn(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ys(t){return'href="'+kn(t)+'"'}function gl(t){return'link[rel="stylesheet"]['+t+"]"}function Av(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function Jy(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Be]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[Be]=!0,e.onload=e.onerror=oi.bind(null,e),In(e,"link",i),De(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Ws(t){return'[src="'+kn(t)+'"]'}function _l(t){return"script[async]"+t}function Rv(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+kn(i.href)+'"]');if(r)return e.instance=r,De(r),r;var l=L({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),De(r),In(r,"style",l),$u(r,i.precedence,t),e.instance=r;case"stylesheet":l=Ys(i.href);var c=t.querySelector(gl(l));if(c)return e.state.loading|=4,e.instance=c,De(c),c;r=Av(i),(l=Ui.get(l))&&ah(r,l),c=(t.ownerDocument||t).createElement("link"),De(c);var m=c;return m._p=new Promise(function(E,N){m.onload=E,m.onerror=N}),In(c,"link",r),e.state.loading|=4,$u(c,i.precedence,t),e.instance=c;case"script":return c=Ws(i.src),(l=t.querySelector(_l(c)))?(e.instance=l,De(l),l):(r=i,(l=Ui.get(c))&&(r=L({},i),rh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),De(l),In(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,$u(r,i.precedence,t));return e.instance}function $u(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,m=0;m<r.length;m++){var E=r[m];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function ah(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function rh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var tc=null;function Cv(t,e,i){if(tc===null){var r=new Map,l=tc=new Map;l.set(i,r)}else l=tc,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[He]||c[wt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(e)||"";m=t+m;var E=r.get(m);E?E.push(c):r.set(m,[c])}}return r}function sh(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function $y(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function wv(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function Dv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Uv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Nv(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=Uv(e),t.suspenseyImages.push(e)),t=nM.bind(t),e.decode().then(t,t))}function tM(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Ys(r.href),c=e.querySelector(gl(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=vl.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,De(c);return}c=e.ownerDocument||e,r=Av(r),(l=Ui.get(l))&&ah(r,l),c=c.createElement("link"),De(c);var m=c;m._p=new Promise(function(E,N){m.onload=E,m.onerror=N}),In(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=vl.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var ec=0;function eM(t,e){return t.stylesheets&&t.count===0&&ic(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&ec===0&&(ec=62500*xy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>ec?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Lv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ic(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function vl(){this.count--,Lv(this)}function nM(){this.imgCount--,Lv(this)}var nc=null;function ic(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,nc=new Map,e.forEach(iM,t),nc=null,vl.call(t))}function iM(t,e){if(!(e.state.loading&4)){var i=nc.get(t);if(i)var r=i.get(null);else{i=new Map,nc.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var m=l[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(i.set(m.dataset.precedence,m),r=m)}r&&i.set(null,r)}l=e.instance,m=l.getAttribute("data-precedence"),c=i.get(m)||r,c===r&&i.set(null,l),i.set(m,l),this.count++,r=vl.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Zs={$$typeof:ft,Provider:null,Consumer:null,_currentValue:O,_currentValue2:O,_threadCount:0};function aM(t,e,i,r,l,c,m,E,N){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ht(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ht(0),this.hiddenUpdates=Ht(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=N,this.transitionTypes=null,this.incompleteTransitions=new Map}function Ov(t,e,i,r,l,c,m,E,N,Q,st,vt){return t=new aM(t,e,i,m,N,Q,st,vt,E),e=1,c===!0&&(e|=24),c=ei(3,null,null,e),t.current=c,c.stateNode=t,e=yf(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},bf(c),t}function zv(t){return t?(t=Ss,t):Ss}function Pv(t,e,i,r,l,c){l=zv(l),r.context===null?r.context=l:r.pendingContext=l,r=Ka(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Qa(t,r,e),i!==null&&(ri(i,t,e),jo(i,t,e))}function Iv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function oh(t,e){Iv(t,e),(t=t.alternate)&&Iv(t,e)}function Bv(t){if(t.tag===13||t.tag===31){var e=wr(t,67108864);e!==null&&ri(e,t,67108864),oh(t,67108864)}}function Fv(t){if(t.tag===13||t.tag===31){var e=pi();e=J(e);var i=wr(t,e);i!==null&&ri(i,t,e),oh(t,e)}}var js=!0;function rM(t,e,i,r){var l=Rt.T;Rt.T=null;var c=Xt.p;try{Xt.p=2,lh(t,e,i,r)}finally{Xt.p=c,Rt.T=l}}function sM(t,e,i,r){var l=Rt.T;Rt.T=null;var c=Xt.p;try{Xt.p=8,lh(t,e,i,r)}finally{Xt.p=c,Rt.T=l}}function lh(t,e,i,r){if(js){var l=uh(r);if(l===null)Xd(t,e,r,ac,i),Vv(t,r);else if(lM(l,t,e,i,r))r.stopPropagation();else if(Vv(t,r),e&4&&-1<oM.indexOf(t)){for(;l!==null;){var c=ve(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=Nn(c.pendingLanes);if(m!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;m;){var N=1<<31-hn(m);E.entanglements[1]|=N,m&=~N}ra(c),(ke&6)===0&&(Xu=H()+500,fl(0))}}break;case 31:case 13:E=wr(c,2),E!==null&&ri(E,c,2),Yu(),oh(c,2)}if(c=uh(r),c===null&&Xd(t,e,r,ac,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Xd(t,e,r,null,i)}}function uh(t){return t=Lo(t),ch(t)}var ac=null;function ch(t){if(ac=null,t=ze(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=d(e),t!==null)return t;t=null}else if(i===31){if(t=h(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return ac=t,null}function Hv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Nt()){case Dt:return 2;case kt:return 8;case bt:case xt:return 32;case Gt:return 268435456;default:return 32}default:return 32}}var fh=!1,ur=null,cr=null,fr=null,xl=new Map,Sl=new Map,dr=[],oM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Vv(t,e){switch(t){case"focusin":case"focusout":ur=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":fr=null;break;case"pointerover":case"pointerout":xl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Sl.delete(e.pointerId)}}function yl(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=ve(e),e!==null&&Bv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function lM(t,e,i,r,l){switch(e){case"focusin":return ur=yl(ur,t,e,i,r,l),!0;case"dragenter":return cr=yl(cr,t,e,i,r,l),!0;case"mouseover":return fr=yl(fr,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return xl.set(c,yl(xl.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,Sl.set(c,yl(Sl.get(c)||null,t,e,i,r,l)),!0}return!1}function Gv(t){var e=ze(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=d(i),e!==null){t.blockedOn=e,St(t.priority,function(){Fv(i)});return}}else if(e===31){if(e=h(i),e!==null){t.blockedOn=e,St(t.priority,function(){Fv(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function rc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=uh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);No=r,i.target.dispatchEvent(r),No=null}else return e=ve(i),e!==null&&Bv(e),t.blockedOn=i,!1;e.shift()}return!0}function Xv(t,e,i){rc(t)&&i.delete(e)}function uM(){fh=!1,ur!==null&&rc(ur)&&(ur=null),cr!==null&&rc(cr)&&(cr=null),fr!==null&&rc(fr)&&(fr=null),xl.forEach(Xv),Sl.forEach(Xv)}function sc(t,e){t.blockedOn===e&&(t.blockedOn=null,fh||(fh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,uM)))}var oc=null;function kv(t){oc!==t&&(oc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){oc===t&&(oc=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(ch(r||i)===null)continue;break}var c=ve(i);c!==null&&(t.splice(e,3),e-=3,Yf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Ks(t){function e(N){return sc(N,t)}ur!==null&&sc(ur,t),cr!==null&&sc(cr,t),fr!==null&&sc(fr,t),xl.forEach(e),Sl.forEach(e);for(var i=0;i<dr.length;i++){var r=dr[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<dr.length&&(i=dr[0],i.blockedOn===null);)Gv(i),i.blockedOn===null&&dr.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],m=l[qt]||null;if(typeof c=="function")m||kv(i);else if(m){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,m=c[qt]||null)E=m.formAction;else if(ch(l)!==null)continue}else E=m.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),kv(i)}}}function qv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function dh(t){this._internalRoot=t}lc.prototype.render=dh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=pi();Pv(i,r,t,e,null,null)},lc.prototype.unmount=dh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Pv(t.current,2,null,t,null,null),Yu(),e[ne]=null}};function lc(t){this._internalRoot=t}lc.prototype.unstable_scheduleHydration=function(t){if(t){var e=dt();t={blockedOn:null,target:t,priority:e};for(var i=0;i<dr.length&&e!==0&&e<dr[i].priority;i++);dr.splice(i,0,t),i===0&&Gv(t)}};var Yv=n.version;if(Yv!=="19.3.1")throw Error(s(527,Yv,"19.3.1"));Xt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(e),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var cM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{_e=uc.inject(cM),en=uc}catch{}}return El.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=zg,c=Pg,m=Ig;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(m=e.onRecoverableError)),e=Ov(t,1,!1,null,null,i,r,null,l,c,m,qv),t[ne]=e.current,Gd(t),new dh(e)},El.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=zg,m=Pg,E=Ig,N=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(m=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(N=i.formState)),e=Ov(t,1,!0,e,i??null,r,l,N,c,m,E,qv),e.context=zv(null),i=e.current,r=pi(),r=J(r),l=Ka(r),l.callback=null,Qa(i,l,r),i=r,e.current.lanes=i,Jt(e,i),ra(e),t[ne]=e.current,Gd(t),new lc(e)},El.version="19.3.1",El}var n0;function SM(){if(n0)return mh.exports;n0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),mh.exports=xM(),mh.exports}var yM=SM();const MM={turns:.5,speed:1,fade:1.4};function EM({turns:o,speed:n,fade:a}){return o?3.3/n:a}const i0={light:19,blur:50,opacity:50,size:100};function rx(o){const n=Math.min(o.naturalWidth,1024),a=Math.min(o.naturalHeight,1400),s=document.createElement("canvas");s.width=n,s.height=a;const u=s.getContext("2d",{willReadFrequently:!0});u.drawImage(o,0,0,n,a);const f=u.getImageData(0,0,n,a).data,d=(x,M)=>f[(M*n+x)*4+3]>=215;function h(x,M){for(let A=0;A<x*.18;A++){let R=0;for(let y=1;y<10;y++)M(A,y/10)&&R++;if(R>=7)return A}return-1}const _=h(n,(x,M)=>d(x,Math.floor(M*a))),g=h(n,(x,M)=>d(n-1-x,Math.floor(M*a))),v=h(a,(x,M)=>d(Math.floor(M*n),x)),p=h(a,(x,M)=>d(Math.floor(M*n),a-1-x));return Math.min(_,g,v,p)<0?[0,0,1,1]:[_/n,p/a,1-(_+g)/n,1-(v+p)/a]}function TM(o){const n=o.currentTarget,[a,s,u,f]=rx(n),d=[1-s-f,1-a-u,s,a].map(h=>Math.max(0,100*h)+"%").join(" ");n.style.clipPath="inset("+d+" round "+6.5*u+"% / "+6.5*u*n.naturalWidth/n.naturalHeight+"%)"}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bp="180",bM=0,a0=1,AM=2,sx=1,RM=2,La=3,Mr=0,si=1,oa=2,yr=0,mo=1,r0=2,s0=3,o0=4,CM=5,is=100,wM=101,DM=102,UM=103,NM=104,LM=200,OM=201,zM=202,PM=203,Zh=204,jh=205,IM=206,BM=207,FM=208,HM=209,VM=210,GM=211,XM=212,kM=213,qM=214,Kh=0,Qh=1,Jh=2,vo=3,$h=4,tp=5,ep=6,np=7,ox=0,YM=1,WM=2,Pa=0,ZM=1,jM=2,KM=3,QM=4,JM=5,$M=6,tE=7,lx=300,xo=301,So=302,ip=303,ap=304,Gc=306,rp=1e3,rs=1001,sp=1002,xi=1003,eE=1004,cc=1005,vi=1006,xh=1007,Sr=1008,Ba=1009,ux=1010,cx=1011,Ll=1012,Fp=1013,os=1014,za=1015,Fl=1016,Hp=1017,Vp=1018,Ol=1020,fx=35902,dx=35899,hx=1021,px=1022,Zi=1023,zl=1026,Pl=1027,mx=1028,Gp=1029,gx=1030,Xp=1031,kp=1033,Lc=33776,Oc=33777,zc=33778,Pc=33779,op=35840,lp=35841,up=35842,cp=35843,fp=36196,dp=37492,hp=37496,pp=37808,mp=37809,gp=37810,_p=37811,vp=37812,xp=37813,Sp=37814,yp=37815,Mp=37816,Ep=37817,Tp=37818,bp=37819,Ap=37820,Rp=37821,Cp=36492,wp=36494,Dp=36495,Up=36283,Np=36284,Lp=36285,Op=36286,nE=3200,iE=3201,aE=0,rE=1,Oa="",Li="srgb",yo="srgb-linear",Fc="linear",$e="srgb",Qs=7680,l0=519,sE=512,oE=513,lE=514,_x=515,uE=516,cE=517,fE=518,dE=519,u0=35044,c0="300 es",la=2e3,Hc=2001;class Eo{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,n);n.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let f0=1234567;const Ul=Math.PI/180,Il=180/Math.PI;function To(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[n&255]+Vn[n>>8&255]+"-"+Vn[n>>16&15|64]+Vn[n>>24&255]+"-"+Vn[a&63|128]+Vn[a>>8&255]+"-"+Vn[a>>16&255]+Vn[a>>24&255]+Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]).toLowerCase()}function Le(o,n,a){return Math.max(n,Math.min(a,o))}function qp(o,n){return(o%n+n)%n}function hE(o,n,a,s,u){return s+(o-n)*(u-s)/(a-n)}function pE(o,n,a){return o!==n?(a-o)/(n-o):0}function Nl(o,n,a){return(1-a)*o+a*n}function mE(o,n,a,s){return Nl(o,n,1-Math.exp(-a*s))}function gE(o,n=1){return n-Math.abs(qp(o,n*2)-n)}function _E(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*(3-2*o))}function vE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*o*(o*(o*6-15)+10))}function xE(o,n){return o+Math.floor(Math.random()*(n-o+1))}function SE(o,n){return o+Math.random()*(n-o)}function yE(o){return o*(.5-Math.random())}function ME(o){o!==void 0&&(f0=o);let n=f0+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function EE(o){return o*Ul}function TE(o){return o*Il}function bE(o){return(o&o-1)===0&&o!==0}function AE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function RE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function CE(o,n,a,s,u){const f=Math.cos,d=Math.sin,h=f(a/2),_=d(a/2),g=f((n+s)/2),v=d((n+s)/2),p=f((n-s)/2),x=d((n-s)/2),M=f((s-n)/2),A=d((s-n)/2);switch(u){case"XYX":o.set(h*v,_*p,_*x,h*g);break;case"YZY":o.set(_*x,h*v,_*p,h*g);break;case"ZXZ":o.set(_*p,_*x,h*v,h*g);break;case"XZX":o.set(h*v,_*A,_*M,h*g);break;case"YXY":o.set(_*M,h*v,_*A,h*g);break;case"ZYZ":o.set(_*A,_*M,h*v,h*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function fo(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Kn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const jn={DEG2RAD:Ul,RAD2DEG:Il,generateUUID:To,clamp:Le,euclideanModulo:qp,mapLinear:hE,inverseLerp:pE,lerp:Nl,damp:mE,pingpong:gE,smoothstep:_E,smootherstep:vE,randInt:xE,randFloat:SE,randFloatSpread:yE,seededRandom:ME,degToRad:EE,radToDeg:TE,isPowerOfTwo:bE,ceilPowerOfTwo:AE,floorPowerOfTwo:RE,setQuaternionFromProperEuler:CE,normalize:Kn,denormalize:fo};class Ge{constructor(n=0,a=0){Ge.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Le(this.x,n.x,a.x),this.y=Le(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Le(this.x,n,a),this.y=Le(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Le(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Le(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,d=this.y-n.y;return this.x=f*s-d*u+n.x,this.y=f*u+d*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bo{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,d,h){let _=s[u+0],g=s[u+1],v=s[u+2],p=s[u+3];const x=f[d+0],M=f[d+1],A=f[d+2],R=f[d+3];if(h===0){n[a+0]=_,n[a+1]=g,n[a+2]=v,n[a+3]=p;return}if(h===1){n[a+0]=x,n[a+1]=M,n[a+2]=A,n[a+3]=R;return}if(p!==R||_!==x||g!==M||v!==A){let y=1-h;const S=_*x+g*M+v*A+p*R,z=S>=0?1:-1,P=1-S*S;if(P>Number.EPSILON){const G=Math.sqrt(P),F=Math.atan2(G,S*z);y=Math.sin(y*F)/G,h=Math.sin(h*F)/G}const D=h*z;if(_=_*y+x*D,g=g*y+M*D,v=v*y+A*D,p=p*y+R*D,y===1-h){const G=1/Math.sqrt(_*_+g*g+v*v+p*p);_*=G,g*=G,v*=G,p*=G}}n[a]=_,n[a+1]=g,n[a+2]=v,n[a+3]=p}static multiplyQuaternionsFlat(n,a,s,u,f,d){const h=s[u],_=s[u+1],g=s[u+2],v=s[u+3],p=f[d],x=f[d+1],M=f[d+2],A=f[d+3];return n[a]=h*A+v*p+_*M-g*x,n[a+1]=_*A+v*x+g*p-h*M,n[a+2]=g*A+v*M+h*x-_*p,n[a+3]=v*A-h*p-_*x-g*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,d=n._order,h=Math.cos,_=Math.sin,g=h(s/2),v=h(u/2),p=h(f/2),x=_(s/2),M=_(u/2),A=_(f/2);switch(d){case"XYZ":this._x=x*v*p+g*M*A,this._y=g*M*p-x*v*A,this._z=g*v*A+x*M*p,this._w=g*v*p-x*M*A;break;case"YXZ":this._x=x*v*p+g*M*A,this._y=g*M*p-x*v*A,this._z=g*v*A-x*M*p,this._w=g*v*p+x*M*A;break;case"ZXY":this._x=x*v*p-g*M*A,this._y=g*M*p+x*v*A,this._z=g*v*A+x*M*p,this._w=g*v*p-x*M*A;break;case"ZYX":this._x=x*v*p-g*M*A,this._y=g*M*p+x*v*A,this._z=g*v*A-x*M*p,this._w=g*v*p+x*M*A;break;case"YZX":this._x=x*v*p+g*M*A,this._y=g*M*p+x*v*A,this._z=g*v*A-x*M*p,this._w=g*v*p-x*M*A;break;case"XZY":this._x=x*v*p-g*M*A,this._y=g*M*p-x*v*A,this._z=g*v*A+x*M*p,this._w=g*v*p+x*M*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],d=a[1],h=a[5],_=a[9],g=a[2],v=a[6],p=a[10],x=s+h+p;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-_)*M,this._y=(f-g)*M,this._z=(d-u)*M}else if(s>h&&s>p){const M=2*Math.sqrt(1+s-h-p);this._w=(v-_)/M,this._x=.25*M,this._y=(u+d)/M,this._z=(f+g)/M}else if(h>p){const M=2*Math.sqrt(1+h-s-p);this._w=(f-g)/M,this._x=(u+d)/M,this._y=.25*M,this._z=(_+v)/M}else{const M=2*Math.sqrt(1+p-s-h);this._w=(d-u)/M,this._x=(f+g)/M,this._y=(_+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Le(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,d=n._w,h=a._x,_=a._y,g=a._z,v=a._w;return this._x=s*v+d*h+u*g-f*_,this._y=u*v+d*_+f*h-s*g,this._z=f*v+d*g+s*_-u*h,this._w=d*v-s*h-u*_-f*g,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,d=this._w;let h=d*n._w+s*n._x+u*n._y+f*n._z;if(h<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,h=-h):this.copy(n),h>=1)return this._w=d,this._x=s,this._y=u,this._z=f,this;const _=1-h*h;if(_<=Number.EPSILON){const M=1-a;return this._w=M*d+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const g=Math.sqrt(_),v=Math.atan2(g,h),p=Math.sin((1-a)*v)/g,x=Math.sin(a*v)/g;return this._w=d*p+this._w*x,this._x=s*p+this._x*x,this._y=u*p+this._y*x,this._z=f*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(n=0,a=0,s=0){lt.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(d0.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(d0.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,d=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,d=n.y,h=n.z,_=n.w,g=2*(d*u-h*s),v=2*(h*a-f*u),p=2*(f*s-d*a);return this.x=a+_*g+d*p-h*v,this.y=s+_*v+h*g-f*p,this.z=u+_*p+f*v-d*g,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Le(this.x,n.x,a.x),this.y=Le(this.y,n.y,a.y),this.z=Le(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Le(this.x,n,a),this.y=Le(this.y,n,a),this.z=Le(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Le(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,d=a.x,h=a.y,_=a.z;return this.x=u*_-f*h,this.y=f*d-s*_,this.z=s*h-u*d,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return Sh.copy(this).projectOnVector(n),this.sub(Sh)}reflect(n){return this.sub(Sh.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Le(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sh=new lt,d0=new bo;class Ee{constructor(n,a,s,u,f,d,h,_,g){Ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,_,g)}set(n,a,s,u,f,d,h,_,g){const v=this.elements;return v[0]=n,v[1]=u,v[2]=h,v[3]=a,v[4]=f,v[5]=_,v[6]=s,v[7]=d,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[3],_=s[6],g=s[1],v=s[4],p=s[7],x=s[2],M=s[5],A=s[8],R=u[0],y=u[3],S=u[6],z=u[1],P=u[4],D=u[7],G=u[2],F=u[5],L=u[8];return f[0]=d*R+h*z+_*G,f[3]=d*y+h*P+_*F,f[6]=d*S+h*D+_*L,f[1]=g*R+v*z+p*G,f[4]=g*y+v*P+p*F,f[7]=g*S+v*D+p*L,f[2]=x*R+M*z+A*G,f[5]=x*y+M*P+A*F,f[8]=x*S+M*D+A*L,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],_=n[6],g=n[7],v=n[8];return a*d*v-a*h*g-s*f*v+s*h*_+u*f*g-u*d*_}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],_=n[6],g=n[7],v=n[8],p=v*d-h*g,x=h*_-v*f,M=g*f-d*_,A=a*p+s*x+u*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/A;return n[0]=p*R,n[1]=(u*g-v*s)*R,n[2]=(h*s-u*d)*R,n[3]=x*R,n[4]=(v*a-u*_)*R,n[5]=(u*f-h*a)*R,n[6]=M*R,n[7]=(s*_-g*a)*R,n[8]=(d*a-s*f)*R,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,d,h){const _=Math.cos(f),g=Math.sin(f);return this.set(s*_,s*g,-s*(_*d+g*h)+d+n,-u*g,u*_,-u*(-g*d+_*h)+h+a,0,0,1),this}scale(n,a){return this.premultiply(yh.makeScale(n,a)),this}rotate(n){return this.premultiply(yh.makeRotation(-n)),this}translate(n,a){return this.premultiply(yh.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const yh=new Ee;function vx(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function Vc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function wE(){const o=Vc("canvas");return o.style.display="block",o}const h0={};function Bl(o){o in h0||(h0[o]=!0,console.warn(o))}function DE(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const p0=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),m0=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function UE(){const o={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===$e&&(u.r=Ia(u.r),u.g=Ia(u.g),u.b=Ia(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===$e&&(u.r=go(u.r),u.g=go(u.g),u.b=go(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Oa?Fc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return Bl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return Bl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[yo]:{primaries:n,whitePoint:s,transfer:Fc,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Li},outputColorSpaceConfig:{drawingBufferColorSpace:Li}},[Li]:{primaries:n,whitePoint:s,transfer:$e,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Li}}}),o}const Xe=UE();function Ia(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function go(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Js;class NE{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Js===void 0&&(Js=Vc("canvas")),Js.width=n.width,Js.height=n.height;const u=Js.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Js}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=Vc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Ia(f[d]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Ia(a[s]/255)*255):a[s]=Ia(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let LE=0;class Yp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:LE++}),this.uuid=To(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(Mh(u[d].image)):f.push(Mh(u[d]))}else f=Mh(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function Mh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?NE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let OE=0;const Eh=new lt;class Un extends Eo{constructor(n=Un.DEFAULT_IMAGE,a=Un.DEFAULT_MAPPING,s=rs,u=rs,f=vi,d=Sr,h=Zi,_=Ba,g=Un.DEFAULT_ANISOTROPY,v=Oa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=To(),this.name="",this.source=new Yp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=_,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==lx)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case rp:n.x=n.x-Math.floor(n.x);break;case rs:n.x=n.x<0?0:1;break;case sp:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case rp:n.y=n.y-Math.floor(n.y);break;case rs:n.y=n.y<0?0:1;break;case sp:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=lx;Un.DEFAULT_ANISOTROPY=1;class sn{constructor(n=0,a=0,s=0,u=1){sn.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,d=n.elements;return this.x=d[0]*a+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*u+d[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const _=n.elements,g=_[0],v=_[4],p=_[8],x=_[1],M=_[5],A=_[9],R=_[2],y=_[6],S=_[10];if(Math.abs(v-x)<.01&&Math.abs(p-R)<.01&&Math.abs(A-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(p+R)<.1&&Math.abs(A+y)<.1&&Math.abs(g+M+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const P=(g+1)/2,D=(M+1)/2,G=(S+1)/2,F=(v+x)/4,L=(p+R)/4,q=(A+y)/4;return P>D&&P>G?P<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(P),u=F/s,f=L/s):D>G?D<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),s=F/u,f=q/u):G<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(G),s=L/f,u=q/f),this.set(s,u,f,a),this}let z=Math.sqrt((y-A)*(y-A)+(p-R)*(p-R)+(x-v)*(x-v));return Math.abs(z)<.001&&(z=1),this.x=(y-A)/z,this.y=(p-R)/z,this.z=(x-v)/z,this.w=Math.acos((g+M+S-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Le(this.x,n.x,a.x),this.y=Le(this.y,n.y,a.y),this.z=Le(this.z,n.z,a.z),this.w=Le(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Le(this.x,n,a),this.y=Le(this.y,n,a),this.z=Le(this.z,n,a),this.w=Le(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Le(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zE extends Eo{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new sn(0,0,n,a),this.scissorTest=!1,this.viewport=new sn(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new Un(u);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new Yp(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Er extends zE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class xx extends Un{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=xi,this.minFilter=xi,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class PE extends Un{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=xi,this.minFilter=xi,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hl{constructor(n=new lt(1/0,1/0,1/0),a=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(ki.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(ki.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=ki.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)n.isMesh===!0?n.getVertexPosition(d,ki):ki.fromBufferAttribute(f,d),ki.applyMatrix4(n.matrixWorld),this.expandByPoint(ki);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),fc.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),fc.copy(s.boundingBox)),fc.applyMatrix4(n.matrixWorld),this.union(fc)}const u=n.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,ki),ki.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(Tl),dc.subVectors(this.max,Tl),$s.subVectors(n.a,Tl),to.subVectors(n.b,Tl),eo.subVectors(n.c,Tl),pr.subVectors(to,$s),mr.subVectors(eo,to),Wr.subVectors($s,eo);let a=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Wr.z,Wr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Wr.z,0,-Wr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Wr.y,Wr.x,0];return!Th(a,$s,to,eo,dc)||(a=[1,0,0,0,1,0,0,0,1],!Th(a,$s,to,eo,dc))?!1:(hc.crossVectors(pr,mr),a=[hc.x,hc.y,hc.z],Th(a,$s,to,eo,dc))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,ki).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(ki).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(Ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),Ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),Ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),Ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),Ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),Ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),Ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),Ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(Ca),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const Ca=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],ki=new lt,fc=new Hl,$s=new lt,to=new lt,eo=new lt,pr=new lt,mr=new lt,Wr=new lt,Tl=new lt,dc=new lt,hc=new lt,Zr=new lt;function Th(o,n,a,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Zr.fromArray(o,f);const h=u.x*Math.abs(Zr.x)+u.y*Math.abs(Zr.y)+u.z*Math.abs(Zr.z),_=n.dot(Zr),g=a.dot(Zr),v=s.dot(Zr);if(Math.max(-Math.max(_,g,v),Math.min(_,g,v))>h)return!1}return!0}const IE=new Hl,bl=new lt,bh=new lt;class Wp{constructor(n=new lt,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):IE.setFromPoints(n).getCenter(s);let u=0;for(let f=0,d=n.length;f<d;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;bl.subVectors(n,this.center);const a=bl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(bl,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(bh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(bl.copy(n.center).add(bh)),this.expandByPoint(bl.copy(n.center).sub(bh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const wa=new lt,Ah=new lt,pc=new lt,gr=new lt,Rh=new lt,mc=new lt,Ch=new lt;class Sx{constructor(n=new lt,a=new lt(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,wa)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=wa.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(wa.copy(this.origin).addScaledVector(this.direction,a),wa.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){Ah.copy(n).add(a).multiplyScalar(.5),pc.copy(a).sub(n).normalize(),gr.copy(this.origin).sub(Ah);const f=n.distanceTo(a)*.5,d=-this.direction.dot(pc),h=gr.dot(this.direction),_=-gr.dot(pc),g=gr.lengthSq(),v=Math.abs(1-d*d);let p,x,M,A;if(v>0)if(p=d*_-h,x=d*h-_,A=f*v,p>=0)if(x>=-A)if(x<=A){const R=1/v;p*=R,x*=R,M=p*(p+d*x+2*h)+x*(d*p+x+2*_)+g}else x=f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*_)+g;else x=-f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*_)+g;else x<=-A?(p=Math.max(0,-(-d*f+h)),x=p>0?-f:Math.min(Math.max(-f,-_),f),M=-p*p+x*(x+2*_)+g):x<=A?(p=0,x=Math.min(Math.max(-f,-_),f),M=x*(x+2*_)+g):(p=Math.max(0,-(d*f+h)),x=p>0?f:Math.min(Math.max(-f,-_),f),M=-p*p+x*(x+2*_)+g);else x=d>0?-f:f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*_)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(Ah).addScaledVector(pc,x),M}intersectSphere(n,a){wa.subVectors(n.center,this.origin);const s=wa.dot(this.direction),u=wa.dot(wa)-s*s,f=n.radius*n.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,_=s+d;return _<0?null:h<0?this.at(_,a):this.at(h,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,d,h,_;const g=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,x=this.origin;return g>=0?(s=(n.min.x-x.x)*g,u=(n.max.x-x.x)*g):(s=(n.max.x-x.x)*g,u=(n.min.x-x.x)*g),v>=0?(f=(n.min.y-x.y)*v,d=(n.max.y-x.y)*v):(f=(n.max.y-x.y)*v,d=(n.min.y-x.y)*v),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),p>=0?(h=(n.min.z-x.z)*p,_=(n.max.z-x.z)*p):(h=(n.max.z-x.z)*p,_=(n.min.z-x.z)*p),s>_||h>u)||((h>s||s!==s)&&(s=h),(_<u||u!==u)&&(u=_),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,wa)!==null}intersectTriangle(n,a,s,u,f){Rh.subVectors(a,n),mc.subVectors(s,n),Ch.crossVectors(Rh,mc);let d=this.direction.dot(Ch),h;if(d>0){if(u)return null;h=1}else if(d<0)h=-1,d=-d;else return null;gr.subVectors(this.origin,n);const _=h*this.direction.dot(mc.crossVectors(gr,mc));if(_<0)return null;const g=h*this.direction.dot(Rh.cross(gr));if(g<0||_+g>d)return null;const v=-h*gr.dot(Ch);return v<0?null:this.at(v/d,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Sn{constructor(n,a,s,u,f,d,h,_,g,v,p,x,M,A,R,y){Sn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,_,g,v,p,x,M,A,R,y)}set(n,a,s,u,f,d,h,_,g,v,p,x,M,A,R,y){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=d,S[9]=h,S[13]=_,S[2]=g,S[6]=v,S[10]=p,S[14]=x,S[3]=M,S[7]=A,S[11]=R,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/no.setFromMatrixColumn(n,0).length(),f=1/no.setFromMatrixColumn(n,1).length(),d=1/no.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,d=Math.cos(s),h=Math.sin(s),_=Math.cos(u),g=Math.sin(u),v=Math.cos(f),p=Math.sin(f);if(n.order==="XYZ"){const x=d*v,M=d*p,A=h*v,R=h*p;a[0]=_*v,a[4]=-_*p,a[8]=g,a[1]=M+A*g,a[5]=x-R*g,a[9]=-h*_,a[2]=R-x*g,a[6]=A+M*g,a[10]=d*_}else if(n.order==="YXZ"){const x=_*v,M=_*p,A=g*v,R=g*p;a[0]=x+R*h,a[4]=A*h-M,a[8]=d*g,a[1]=d*p,a[5]=d*v,a[9]=-h,a[2]=M*h-A,a[6]=R+x*h,a[10]=d*_}else if(n.order==="ZXY"){const x=_*v,M=_*p,A=g*v,R=g*p;a[0]=x-R*h,a[4]=-d*p,a[8]=A+M*h,a[1]=M+A*h,a[5]=d*v,a[9]=R-x*h,a[2]=-d*g,a[6]=h,a[10]=d*_}else if(n.order==="ZYX"){const x=d*v,M=d*p,A=h*v,R=h*p;a[0]=_*v,a[4]=A*g-M,a[8]=x*g+R,a[1]=_*p,a[5]=R*g+x,a[9]=M*g-A,a[2]=-g,a[6]=h*_,a[10]=d*_}else if(n.order==="YZX"){const x=d*_,M=d*g,A=h*_,R=h*g;a[0]=_*v,a[4]=R-x*p,a[8]=A*p+M,a[1]=p,a[5]=d*v,a[9]=-h*v,a[2]=-g*v,a[6]=M*p+A,a[10]=x-R*p}else if(n.order==="XZY"){const x=d*_,M=d*g,A=h*_,R=h*g;a[0]=_*v,a[4]=-p,a[8]=g*v,a[1]=x*p+R,a[5]=d*v,a[9]=M*p-A,a[2]=A*p-M,a[6]=h*v,a[10]=R*p+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(BE,n,FE)}lookAt(n,a,s){const u=this.elements;return gi.subVectors(n,a),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),_r.crossVectors(s,gi),_r.lengthSq()===0&&(Math.abs(s.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),_r.crossVectors(s,gi)),_r.normalize(),gc.crossVectors(gi,_r),u[0]=_r.x,u[4]=gc.x,u[8]=gi.x,u[1]=_r.y,u[5]=gc.y,u[9]=gi.y,u[2]=_r.z,u[6]=gc.z,u[10]=gi.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[4],_=s[8],g=s[12],v=s[1],p=s[5],x=s[9],M=s[13],A=s[2],R=s[6],y=s[10],S=s[14],z=s[3],P=s[7],D=s[11],G=s[15],F=u[0],L=u[4],q=u[8],w=u[12],C=u[1],X=u[5],j=u[9],ut=u[13],gt=u[2],ft=u[6],k=u[10],ot=u[14],$=u[3],Mt=u[7],Et=u[11],Yt=u[15];return f[0]=d*F+h*C+_*gt+g*$,f[4]=d*L+h*X+_*ft+g*Mt,f[8]=d*q+h*j+_*k+g*Et,f[12]=d*w+h*ut+_*ot+g*Yt,f[1]=v*F+p*C+x*gt+M*$,f[5]=v*L+p*X+x*ft+M*Mt,f[9]=v*q+p*j+x*k+M*Et,f[13]=v*w+p*ut+x*ot+M*Yt,f[2]=A*F+R*C+y*gt+S*$,f[6]=A*L+R*X+y*ft+S*Mt,f[10]=A*q+R*j+y*k+S*Et,f[14]=A*w+R*ut+y*ot+S*Yt,f[3]=z*F+P*C+D*gt+G*$,f[7]=z*L+P*X+D*ft+G*Mt,f[11]=z*q+P*j+D*k+G*Et,f[15]=z*w+P*ut+D*ot+G*Yt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],d=n[1],h=n[5],_=n[9],g=n[13],v=n[2],p=n[6],x=n[10],M=n[14],A=n[3],R=n[7],y=n[11],S=n[15];return A*(+f*_*p-u*g*p-f*h*x+s*g*x+u*h*M-s*_*M)+R*(+a*_*M-a*g*x+f*d*x-u*d*M+u*g*v-f*_*v)+y*(+a*g*p-a*h*M-f*d*p+s*d*M+f*h*v-s*g*v)+S*(-u*h*v-a*_*p+a*h*x+u*d*p-s*d*x+s*_*v)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],_=n[6],g=n[7],v=n[8],p=n[9],x=n[10],M=n[11],A=n[12],R=n[13],y=n[14],S=n[15],z=p*y*g-R*x*g+R*_*M-h*y*M-p*_*S+h*x*S,P=A*x*g-v*y*g-A*_*M+d*y*M+v*_*S-d*x*S,D=v*R*g-A*p*g+A*h*M-d*R*M-v*h*S+d*p*S,G=A*p*_-v*R*_-A*h*x+d*R*x+v*h*y-d*p*y,F=a*z+s*P+u*D+f*G;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/F;return n[0]=z*L,n[1]=(R*x*f-p*y*f-R*u*M+s*y*M+p*u*S-s*x*S)*L,n[2]=(h*y*f-R*_*f+R*u*g-s*y*g-h*u*S+s*_*S)*L,n[3]=(p*_*f-h*x*f-p*u*g+s*x*g+h*u*M-s*_*M)*L,n[4]=P*L,n[5]=(v*y*f-A*x*f+A*u*M-a*y*M-v*u*S+a*x*S)*L,n[6]=(A*_*f-d*y*f-A*u*g+a*y*g+d*u*S-a*_*S)*L,n[7]=(d*x*f-v*_*f+v*u*g-a*x*g-d*u*M+a*_*M)*L,n[8]=D*L,n[9]=(A*p*f-v*R*f-A*s*M+a*R*M+v*s*S-a*p*S)*L,n[10]=(d*R*f-A*h*f+A*s*g-a*R*g-d*s*S+a*h*S)*L,n[11]=(v*h*f-d*p*f-v*s*g+a*p*g+d*s*M-a*h*M)*L,n[12]=G*L,n[13]=(v*R*u-A*p*u+A*s*x-a*R*x-v*s*y+a*p*y)*L,n[14]=(A*h*u-d*R*u-A*s*_+a*R*_+d*s*y-a*h*y)*L,n[15]=(d*p*u-v*h*u+v*s*_-a*p*_-d*s*x+a*h*x)*L,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,d=n.x,h=n.y,_=n.z,g=f*d,v=f*h;return this.set(g*d+s,g*h-u*_,g*_+u*h,0,g*h+u*_,v*h+s,v*_-u*d,0,g*_-u*h,v*_+u*d,f*_*_+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,d){return this.set(1,s,f,0,n,1,d,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,d=a._y,h=a._z,_=a._w,g=f+f,v=d+d,p=h+h,x=f*g,M=f*v,A=f*p,R=d*v,y=d*p,S=h*p,z=_*g,P=_*v,D=_*p,G=s.x,F=s.y,L=s.z;return u[0]=(1-(R+S))*G,u[1]=(M+D)*G,u[2]=(A-P)*G,u[3]=0,u[4]=(M-D)*F,u[5]=(1-(x+S))*F,u[6]=(y+z)*F,u[7]=0,u[8]=(A+P)*L,u[9]=(y-z)*L,u[10]=(1-(x+R))*L,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=no.set(u[0],u[1],u[2]).length();const d=no.set(u[4],u[5],u[6]).length(),h=no.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],qi.copy(this);const g=1/f,v=1/d,p=1/h;return qi.elements[0]*=g,qi.elements[1]*=g,qi.elements[2]*=g,qi.elements[4]*=v,qi.elements[5]*=v,qi.elements[6]*=v,qi.elements[8]*=p,qi.elements[9]*=p,qi.elements[10]*=p,a.setFromRotationMatrix(qi),s.x=f,s.y=d,s.z=h,this}makePerspective(n,a,s,u,f,d,h=la,_=!1){const g=this.elements,v=2*f/(a-n),p=2*f/(s-u),x=(a+n)/(a-n),M=(s+u)/(s-u);let A,R;if(_)A=f/(d-f),R=d*f/(d-f);else if(h===la)A=-(d+f)/(d-f),R=-2*d*f/(d-f);else if(h===Hc)A=-d/(d-f),R=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return g[0]=v,g[4]=0,g[8]=x,g[12]=0,g[1]=0,g[5]=p,g[9]=M,g[13]=0,g[2]=0,g[6]=0,g[10]=A,g[14]=R,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(n,a,s,u,f,d,h=la,_=!1){const g=this.elements,v=2/(a-n),p=2/(s-u),x=-(a+n)/(a-n),M=-(s+u)/(s-u);let A,R;if(_)A=1/(d-f),R=d/(d-f);else if(h===la)A=-2/(d-f),R=-(d+f)/(d-f);else if(h===Hc)A=-1/(d-f),R=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return g[0]=v,g[4]=0,g[8]=0,g[12]=x,g[1]=0,g[5]=p,g[9]=0,g[13]=M,g[2]=0,g[6]=0,g[10]=A,g[14]=R,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const no=new lt,qi=new Sn,BE=new lt(0,0,0),FE=new lt(1,1,1),_r=new lt,gc=new lt,gi=new lt,g0=new Sn,_0=new bo;class Fa{constructor(n=0,a=0,s=0,u=Fa.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],d=u[4],h=u[8],_=u[1],g=u[5],v=u[9],p=u[2],x=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(Le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(_,g)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Le(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(_,f));break;case"ZYX":this._y=Math.asin(-Le(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(_,f)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Le(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return g0.makeRotationFromQuaternion(n),this.setFromRotationMatrix(g0,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return _0.setFromEuler(this),this.setFromQuaternion(_0,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fa.DEFAULT_ORDER="XYZ";class Zp{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let HE=0;const v0=new lt,io=new bo,Da=new Sn,_c=new lt,Al=new lt,VE=new lt,GE=new bo,x0=new lt(1,0,0),S0=new lt(0,1,0),y0=new lt(0,0,1),M0={type:"added"},XE={type:"removed"},ao={type:"childadded",child:null},wh={type:"childremoved",child:null};class Si extends Eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:HE++}),this.uuid=To(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Si.DEFAULT_UP.clone();const n=new lt,a=new Fa,s=new bo,u=new lt(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new Sn},normalMatrix:{value:new Ee}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=Si.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return io.setFromAxisAngle(n,a),this.quaternion.multiply(io),this}rotateOnWorldAxis(n,a){return io.setFromAxisAngle(n,a),this.quaternion.premultiply(io),this}rotateX(n){return this.rotateOnAxis(x0,n)}rotateY(n){return this.rotateOnAxis(S0,n)}rotateZ(n){return this.rotateOnAxis(y0,n)}translateOnAxis(n,a){return v0.copy(n).applyQuaternion(this.quaternion),this.position.add(v0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(x0,n)}translateY(n){return this.translateOnAxis(S0,n)}translateZ(n){return this.translateOnAxis(y0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(Da.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?_c.copy(n):_c.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),Al.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Da.lookAt(Al,_c,this.up):Da.lookAt(_c,Al,this.up),this.quaternion.setFromRotationMatrix(Da),u&&(Da.extractRotation(u.matrixWorld),io.setFromRotationMatrix(Da),this.quaternion.premultiply(io.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(M0),ao.child=n,this.dispatchEvent(ao),ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(XE),wh.child=n,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),Da.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),Da.multiply(n.parent.matrixWorld)),n.applyMatrix4(Da),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(M0),ao.child=n,this.dispatchEvent(ao),ao.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(n,a);if(d!==void 0)return d}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,n,VE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,GE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,_){return h[_.uuid]===void 0&&(h[_.uuid]=_.toJSON(n)),_.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const _=h.shapes;if(Array.isArray(_))for(let g=0,v=_.length;g<v;g++){const p=_[g];f(n.shapes,p)}else f(n.shapes,_)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let _=0,g=this.material.length;_<g;_++)h.push(f(n.materials,this.material[_]));u.material=h}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const _=this.animations[h];u.animations.push(f(n.animations,_))}}if(a){const h=d(n.geometries),_=d(n.materials),g=d(n.textures),v=d(n.images),p=d(n.shapes),x=d(n.skeletons),M=d(n.animations),A=d(n.nodes);h.length>0&&(s.geometries=h),_.length>0&&(s.materials=_),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),A.length>0&&(s.nodes=A)}return s.object=u,s;function d(h){const _=[];for(const g in h){const v=h[g];delete v.metadata,_.push(v)}return _}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}Si.DEFAULT_UP=new lt(0,1,0);Si.DEFAULT_MATRIX_AUTO_UPDATE=!0;Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yi=new lt,Ua=new lt,Dh=new lt,Na=new lt,ro=new lt,so=new lt,E0=new lt,Uh=new lt,Nh=new lt,Lh=new lt,Oh=new sn,zh=new sn,Ph=new sn;class Wi{constructor(n=new lt,a=new lt,s=new lt){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),Yi.subVectors(n,a),u.cross(Yi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){Yi.subVectors(u,a),Ua.subVectors(s,a),Dh.subVectors(n,a);const d=Yi.dot(Yi),h=Yi.dot(Ua),_=Yi.dot(Dh),g=Ua.dot(Ua),v=Ua.dot(Dh),p=d*g-h*h;if(p===0)return f.set(0,0,0),null;const x=1/p,M=(g*_-h*v)*x,A=(d*v-h*_)*x;return f.set(1-M-A,A,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,Na)===null?!1:Na.x>=0&&Na.y>=0&&Na.x+Na.y<=1}static getInterpolation(n,a,s,u,f,d,h,_){return this.getBarycoord(n,a,s,u,Na)===null?(_.x=0,_.y=0,"z"in _&&(_.z=0),"w"in _&&(_.w=0),null):(_.setScalar(0),_.addScaledVector(f,Na.x),_.addScaledVector(d,Na.y),_.addScaledVector(h,Na.z),_)}static getInterpolatedAttribute(n,a,s,u,f,d){return Oh.setScalar(0),zh.setScalar(0),Ph.setScalar(0),Oh.fromBufferAttribute(n,a),zh.fromBufferAttribute(n,s),Ph.fromBufferAttribute(n,u),d.setScalar(0),d.addScaledVector(Oh,f.x),d.addScaledVector(zh,f.y),d.addScaledVector(Ph,f.z),d}static isFrontFacing(n,a,s,u){return Yi.subVectors(s,a),Ua.subVectors(n,a),Yi.cross(Ua).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Yi.subVectors(this.c,this.b),Ua.subVectors(this.a,this.b),Yi.cross(Ua).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Wi.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Wi.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return Wi.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Wi.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Wi.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let d,h;ro.subVectors(u,s),so.subVectors(f,s),Uh.subVectors(n,s);const _=ro.dot(Uh),g=so.dot(Uh);if(_<=0&&g<=0)return a.copy(s);Nh.subVectors(n,u);const v=ro.dot(Nh),p=so.dot(Nh);if(v>=0&&p<=v)return a.copy(u);const x=_*p-v*g;if(x<=0&&_>=0&&v<=0)return d=_/(_-v),a.copy(s).addScaledVector(ro,d);Lh.subVectors(n,f);const M=ro.dot(Lh),A=so.dot(Lh);if(A>=0&&M<=A)return a.copy(f);const R=M*g-_*A;if(R<=0&&g>=0&&A<=0)return h=g/(g-A),a.copy(s).addScaledVector(so,h);const y=v*A-M*p;if(y<=0&&p-v>=0&&M-A>=0)return E0.subVectors(f,u),h=(p-v)/(p-v+(M-A)),a.copy(u).addScaledVector(E0,h);const S=1/(y+R+x);return d=R*S,h=x*S,a.copy(s).addScaledVector(ro,d).addScaledVector(so,h)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const yx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},vc={h:0,s:0,l:0};function Ih(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class tn{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=Li){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Xe.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=Xe.workingColorSpace){return this.r=n,this.g=a,this.b=s,Xe.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=Xe.workingColorSpace){if(n=qp(n,1),a=Le(a,0,1),s=Le(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=Ih(d,f,n+1/3),this.g=Ih(d,f,n),this.b=Ih(d,f,n-1/3)}return Xe.colorSpaceToWorking(this,u),this}setStyle(n,a=Li){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=Li){const s=yx[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Ia(n.r),this.g=Ia(n.g),this.b=Ia(n.b),this}copyLinearToSRGB(n){return this.r=go(n.r),this.g=go(n.g),this.b=go(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=Li){return Xe.workingToColorSpace(Gn.copy(this),n),Math.round(Le(Gn.r*255,0,255))*65536+Math.round(Le(Gn.g*255,0,255))*256+Math.round(Le(Gn.b*255,0,255))}getHexString(n=Li){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Xe.workingColorSpace){Xe.workingToColorSpace(Gn.copy(this),a);const s=Gn.r,u=Gn.g,f=Gn.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let _,g;const v=(h+d)/2;if(h===d)_=0,g=0;else{const p=d-h;switch(g=v<=.5?p/(d+h):p/(2-d-h),d){case s:_=(u-f)/p+(u<f?6:0);break;case u:_=(f-s)/p+2;break;case f:_=(s-u)/p+4;break}_/=6}return n.h=_,n.s=g,n.l=v,n}getRGB(n,a=Xe.workingColorSpace){return Xe.workingToColorSpace(Gn.copy(this),a),n.r=Gn.r,n.g=Gn.g,n.b=Gn.b,n}getStyle(n=Li){Xe.workingToColorSpace(Gn.copy(this),n);const a=Gn.r,s=Gn.g,u=Gn.b;return n!==Li?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(vr),this.setHSL(vr.h+n,vr.s+a,vr.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(vr),n.getHSL(vc);const s=Nl(vr.h,vc.h,a),u=Nl(vr.s,vc.s,a),f=Nl(vr.l,vc.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new tn;tn.NAMES=yx;let kE=0;class Xc extends Eo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kE++}),this.uuid=To(),this.name="",this.type="Material",this.blending=mo,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=jh,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tn(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=l0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==mo&&(s.blending=this.blending),this.side!==Mr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Zh&&(s.blendSrc=this.blendSrc),this.blendDst!==jh&&(s.blendDst=this.blendDst),this.blendEquation!==is&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==vo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==l0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const _=f[h];delete _.metadata,d.push(_)}return d}if(a){const f=u(n.textures),d=u(n.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class Mx extends Xc{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fa,this.combine=ox,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const vn=new lt,xc=new Ge;let qE=0;class ua{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qE++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=u0,this.updateRanges=[],this.gpuType=za,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)xc.fromBufferAttribute(this,a),xc.applyMatrix3(n),this.setXY(a,xc.x,xc.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)vn.fromBufferAttribute(this,a),vn.applyMatrix3(n),this.setXYZ(a,vn.x,vn.y,vn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)vn.fromBufferAttribute(this,a),vn.applyMatrix4(n),this.setXYZ(a,vn.x,vn.y,vn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)vn.fromBufferAttribute(this,a),vn.applyNormalMatrix(n),this.setXYZ(a,vn.x,vn.y,vn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)vn.fromBufferAttribute(this,a),vn.transformDirection(n),this.setXYZ(a,vn.x,vn.y,vn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=fo(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Kn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=fo(a,this.array)),a}setX(n,a){return this.normalized&&(a=Kn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=fo(a,this.array)),a}setY(n,a){return this.normalized&&(a=Kn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=fo(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Kn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=fo(a,this.array)),a}setW(n,a){return this.normalized&&(a=Kn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Kn(a,this.array),s=Kn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=Kn(a,this.array),s=Kn(s,this.array),u=Kn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=Kn(a,this.array),s=Kn(s,this.array),u=Kn(u,this.array),f=Kn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==u0&&(n.usage=this.usage),n}}class Ex extends ua{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class Tx extends ua{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class ss extends ua{constructor(n,a,s){super(new Float32Array(n),a,s)}}let YE=0;const Ni=new Sn,Bh=new Si,oo=new lt,_i=new Hl,Rl=new Hl,wn=new lt;class ls extends Eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=To(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(vx(n)?Tx:Ex)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new Ee().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return Ni.makeRotationFromQuaternion(n),this.applyMatrix4(Ni),this}rotateX(n){return Ni.makeRotationX(n),this.applyMatrix4(Ni),this}rotateY(n){return Ni.makeRotationY(n),this.applyMatrix4(Ni),this}rotateZ(n){return Ni.makeRotationZ(n),this.applyMatrix4(Ni),this}translate(n,a,s){return Ni.makeTranslation(n,a,s),this.applyMatrix4(Ni),this}scale(n,a,s){return Ni.makeScale(n,a,s),this.applyMatrix4(Ni),this}lookAt(n){return Bh.lookAt(n),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const d=n[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new ss(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];_i.setFromBufferAttribute(f),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wp);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(n){const s=this.boundingSphere.center;if(_i.setFromBufferAttribute(n),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];Rl.setFromBufferAttribute(h),this.morphTargetsRelative?(wn.addVectors(_i.min,Rl.min),_i.expandByPoint(wn),wn.addVectors(_i.max,Rl.max),_i.expandByPoint(wn)):(_i.expandByPoint(Rl.min),_i.expandByPoint(Rl.max))}_i.getCenter(s);let u=0;for(let f=0,d=n.count;f<d;f++)wn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(wn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],_=this.morphTargetsRelative;for(let g=0,v=h.count;g<v;g++)wn.fromBufferAttribute(h,g),_&&(oo.fromBufferAttribute(n,g),wn.add(oo)),u=Math.max(u,s.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ua(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],_=[];for(let q=0;q<s.count;q++)h[q]=new lt,_[q]=new lt;const g=new lt,v=new lt,p=new lt,x=new Ge,M=new Ge,A=new Ge,R=new lt,y=new lt;function S(q,w,C){g.fromBufferAttribute(s,q),v.fromBufferAttribute(s,w),p.fromBufferAttribute(s,C),x.fromBufferAttribute(f,q),M.fromBufferAttribute(f,w),A.fromBufferAttribute(f,C),v.sub(g),p.sub(g),M.sub(x),A.sub(x);const X=1/(M.x*A.y-A.x*M.y);isFinite(X)&&(R.copy(v).multiplyScalar(A.y).addScaledVector(p,-M.y).multiplyScalar(X),y.copy(p).multiplyScalar(M.x).addScaledVector(v,-A.x).multiplyScalar(X),h[q].add(R),h[w].add(R),h[C].add(R),_[q].add(y),_[w].add(y),_[C].add(y))}let z=this.groups;z.length===0&&(z=[{start:0,count:n.count}]);for(let q=0,w=z.length;q<w;++q){const C=z[q],X=C.start,j=C.count;for(let ut=X,gt=X+j;ut<gt;ut+=3)S(n.getX(ut+0),n.getX(ut+1),n.getX(ut+2))}const P=new lt,D=new lt,G=new lt,F=new lt;function L(q){G.fromBufferAttribute(u,q),F.copy(G);const w=h[q];P.copy(w),P.sub(G.multiplyScalar(G.dot(w))).normalize(),D.crossVectors(F,w);const X=D.dot(_[q])<0?-1:1;d.setXYZW(q,P.x,P.y,P.z,X)}for(let q=0,w=z.length;q<w;++q){const C=z[q],X=C.start,j=C.count;for(let ut=X,gt=X+j;ut<gt;ut+=3)L(n.getX(ut+0)),L(n.getX(ut+1)),L(n.getX(ut+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ua(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const u=new lt,f=new lt,d=new lt,h=new lt,_=new lt,g=new lt,v=new lt,p=new lt;if(n)for(let x=0,M=n.count;x<M;x+=3){const A=n.getX(x+0),R=n.getX(x+1),y=n.getX(x+2);u.fromBufferAttribute(a,A),f.fromBufferAttribute(a,R),d.fromBufferAttribute(a,y),v.subVectors(d,f),p.subVectors(u,f),v.cross(p),h.fromBufferAttribute(s,A),_.fromBufferAttribute(s,R),g.fromBufferAttribute(s,y),h.add(v),_.add(v),g.add(v),s.setXYZ(A,h.x,h.y,h.z),s.setXYZ(R,_.x,_.y,_.z),s.setXYZ(y,g.x,g.y,g.z)}else for(let x=0,M=a.count;x<M;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),d.fromBufferAttribute(a,x+2),v.subVectors(d,f),p.subVectors(u,f),v.cross(p),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)wn.fromBufferAttribute(n,a),wn.normalize(),n.setXYZ(a,wn.x,wn.y,wn.z)}toNonIndexed(){function n(h,_){const g=h.array,v=h.itemSize,p=h.normalized,x=new g.constructor(_.length*v);let M=0,A=0;for(let R=0,y=_.length;R<y;R++){h.isInterleavedBufferAttribute?M=_[R]*h.data.stride+h.offset:M=_[R]*v;for(let S=0;S<v;S++)x[A++]=g[M++]}return new ua(x,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new ls,s=this.index.array,u=this.attributes;for(const h in u){const _=u[h],g=n(_,s);a.setAttribute(h,g)}const f=this.morphAttributes;for(const h in f){const _=[],g=f[h];for(let v=0,p=g.length;v<p;v++){const x=g[v],M=n(x,s);_.push(M)}a.morphAttributes[h]=_}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,_=d.length;h<_;h++){const g=d[h];a.addGroup(g.start,g.count,g.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const _=this.parameters;for(const g in _)_[g]!==void 0&&(n[g]=_[g]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const _ in s){const g=s[_];n.data.attributes[_]=g.toJSON(n.data)}const u={};let f=!1;for(const _ in this.morphAttributes){const g=this.morphAttributes[_],v=[];for(let p=0,x=g.length;p<x;p++){const M=g[p];v.push(M.toJSON(n.data))}v.length>0&&(u[_]=v,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(n.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(n.data.boundingSphere=h.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const g in u){const v=u[g];this.setAttribute(g,v.clone(a))}const f=n.morphAttributes;for(const g in f){const v=[],p=f[g];for(let x=0,M=p.length;x<M;x++)v.push(p[x].clone(a));this.morphAttributes[g]=v}this.morphTargetsRelative=n.morphTargetsRelative;const d=n.groups;for(let g=0,v=d.length;g<v;g++){const p=d[g];this.addGroup(p.start,p.count,p.materialIndex)}const h=n.boundingBox;h!==null&&(this.boundingBox=h.clone());const _=n.boundingSphere;return _!==null&&(this.boundingSphere=_.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const T0=new Sn,jr=new Sx,Sc=new Wp,b0=new lt,yc=new lt,Mc=new lt,Ec=new lt,Fh=new lt,Tc=new lt,A0=new lt,bc=new lt;class ji extends Si{constructor(n=new ls,a=new Mx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const h=this.morphTargetInfluences;if(f&&h){Tc.set(0,0,0);for(let _=0,g=f.length;_<g;_++){const v=h[_],p=f[_];v!==0&&(Fh.fromBufferAttribute(p,n),d?Tc.addScaledVector(Fh,v):Tc.addScaledVector(Fh.sub(a),v))}a.add(Tc)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Sc.copy(s.boundingSphere),Sc.applyMatrix4(f),jr.copy(n.ray).recast(n.near),!(Sc.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Sc,b0)===null||jr.origin.distanceToSquared(b0)>(n.far-n.near)**2))&&(T0.copy(f).invert(),jr.copy(n.ray).applyMatrix4(T0),!(s.boundingBox!==null&&jr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,jr)))}_computeIntersections(n,a,s){let u;const f=this.geometry,d=this.material,h=f.index,_=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,x=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let A=0,R=x.length;A<R;A++){const y=x[A],S=d[y.materialIndex],z=Math.max(y.start,M.start),P=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let D=z,G=P;D<G;D+=3){const F=h.getX(D),L=h.getX(D+1),q=h.getX(D+2);u=Ac(this,S,n,s,g,v,p,F,L,q),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const A=Math.max(0,M.start),R=Math.min(h.count,M.start+M.count);for(let y=A,S=R;y<S;y+=3){const z=h.getX(y),P=h.getX(y+1),D=h.getX(y+2);u=Ac(this,d,n,s,g,v,p,z,P,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(_!==void 0)if(Array.isArray(d))for(let A=0,R=x.length;A<R;A++){const y=x[A],S=d[y.materialIndex],z=Math.max(y.start,M.start),P=Math.min(_.count,Math.min(y.start+y.count,M.start+M.count));for(let D=z,G=P;D<G;D+=3){const F=D,L=D+1,q=D+2;u=Ac(this,S,n,s,g,v,p,F,L,q),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const A=Math.max(0,M.start),R=Math.min(_.count,M.start+M.count);for(let y=A,S=R;y<S;y+=3){const z=y,P=y+1,D=y+2;u=Ac(this,d,n,s,g,v,p,z,P,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function WE(o,n,a,s,u,f,d,h){let _;if(n.side===si?_=s.intersectTriangle(d,f,u,!0,h):_=s.intersectTriangle(u,f,d,n.side===Mr,h),_===null)return null;bc.copy(h),bc.applyMatrix4(o.matrixWorld);const g=a.ray.origin.distanceTo(bc);return g<a.near||g>a.far?null:{distance:g,point:bc.clone(),object:o}}function Ac(o,n,a,s,u,f,d,h,_,g){o.getVertexPosition(h,yc),o.getVertexPosition(_,Mc),o.getVertexPosition(g,Ec);const v=WE(o,n,a,s,yc,Mc,Ec,A0);if(v){const p=new lt;Wi.getBarycoord(A0,yc,Mc,Ec,p),u&&(v.uv=Wi.getInterpolatedAttribute(u,h,_,g,p,new Ge)),f&&(v.uv1=Wi.getInterpolatedAttribute(f,h,_,g,p,new Ge)),d&&(v.normal=Wi.getInterpolatedAttribute(d,h,_,g,p,new lt),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:h,b:_,c:g,normal:new lt,materialIndex:0};Wi.getNormal(yc,Mc,Ec,x.normal),v.face=x,v.barycoord=p}return v}class Vl extends ls{constructor(n=1,a=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const _=[],g=[],v=[],p=[];let x=0,M=0;A("z","y","x",-1,-1,s,a,n,d,f,0),A("z","y","x",1,-1,s,a,-n,d,f,1),A("x","z","y",1,1,n,s,a,u,d,2),A("x","z","y",1,-1,n,s,-a,u,d,3),A("x","y","z",1,-1,n,a,s,u,f,4),A("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(_),this.setAttribute("position",new ss(g,3)),this.setAttribute("normal",new ss(v,3)),this.setAttribute("uv",new ss(p,2));function A(R,y,S,z,P,D,G,F,L,q,w){const C=D/L,X=G/q,j=D/2,ut=G/2,gt=F/2,ft=L+1,k=q+1;let ot=0,$=0;const Mt=new lt;for(let Et=0;Et<k;Et++){const Yt=Et*X-ut;for(let le=0;le<ft;le++){const Te=le*C-j;Mt[R]=Te*z,Mt[y]=Yt*P,Mt[S]=gt,g.push(Mt.x,Mt.y,Mt.z),Mt[R]=0,Mt[y]=0,Mt[S]=F>0?1:-1,v.push(Mt.x,Mt.y,Mt.z),p.push(le/L),p.push(1-Et/q),ot+=1}}for(let Et=0;Et<q;Et++)for(let Yt=0;Yt<L;Yt++){const le=x+Yt+ft*Et,Te=x+Yt+ft*(Et+1),I=x+(Yt+1)+ft*(Et+1),ht=x+(Yt+1)+ft*Et;_.push(le,Te,ht),_.push(Te,I,ht),$+=6}h.addGroup(M,$,w),M+=$,x+=ot}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Vl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function Mo(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Qn(o){const n={};for(let a=0;a<o.length;a++){const s=Mo(o[a]);for(const u in s)n[u]=s[u]}return n}function ZE(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function bx(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Xe.workingColorSpace}const jE={clone:Mo,merge:Qn};var KE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,QE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ca extends Xc{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=KE,this.fragmentShader=QE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=Mo(n.uniforms),this.uniformsGroups=ZE(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?a.uniforms[u]={type:"t",value:d.toJSON(n).uuid}:d&&d.isColor?a.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[u]={type:"m4",value:d.toArray()}:a.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class Ax extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=la,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xr=new lt,R0=new Ge,C0=new Ge;class Oi extends Ax{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=Il*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(Ul*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(Ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(xr.x,xr.y).multiplyScalar(-n/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(xr.x,xr.y).multiplyScalar(-n/xr.z)}getViewSize(n,a){return this.getViewBounds(n,R0,C0),a.subVectors(C0,R0)}setViewOffset(n,a,s,u,f,d){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(Ul*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const _=d.fullWidth,g=d.fullHeight;f+=d.offsetX*u/_,a-=d.offsetY*s/g,u*=d.width/_,s*=d.height/g}const h=this.filmOffset;h!==0&&(f+=n*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const lo=-90,uo=1;class JE extends Si{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Oi(lo,uo,n,a);u.layers=this.layers,this.add(u);const f=new Oi(lo,uo,n,a);f.layers=this.layers,this.add(f);const d=new Oi(lo,uo,n,a);d.layers=this.layers,this.add(d);const h=new Oi(lo,uo,n,a);h.layers=this.layers,this.add(h);const _=new Oi(lo,uo,n,a);_.layers=this.layers,this.add(_);const g=new Oi(lo,uo,n,a);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,d,h,_]=a;for(const g of a)this.remove(g);if(n===la)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),_.up.set(0,1,0),_.lookAt(0,0,-1);else if(n===Hc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),_.up.set(0,-1,0),_.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const g of a)this.add(g),g.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,_,g,v]=this.children,p=n.getRenderTarget(),x=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),A=n.xr.enabled;n.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,d),n.setRenderTarget(s,2,u),n.render(a,h),n.setRenderTarget(s,3,u),n.render(a,_),n.setRenderTarget(s,4,u),n.render(a,g),s.texture.generateMipmaps=R,n.setRenderTarget(s,5,u),n.render(a,v),n.setRenderTarget(p,x,M),n.xr.enabled=A,s.texture.needsPMREMUpdate=!0}}class Rx extends Un{constructor(n=[],a=xo,s,u,f,d,h,_,g,v){super(n,a,s,u,f,d,h,_,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class $E extends Er{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new Rx(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Vl(5,5,5),f=new ca({name:"CubemapFromEquirect",uniforms:Mo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:si,blending:yr});f.uniforms.tEquirect.value=a;const d=new ji(u,f),h=a.minFilter;return a.minFilter===Sr&&(a.minFilter=vi),new JE(1,10,this).update(n,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(a,s,u);n.setRenderTarget(f)}}class wl extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tT={type:"move"};class Hh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,d=null;const h=this._targetRay,_=this._grip,g=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(g&&n.hand){d=!0;for(const R of n.hand.values()){const y=a.getJointPose(R,s),S=this._getHandJoint(g,R);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=g.joints["index-finger-tip"],p=g.joints["thumb-tip"],x=v.position.distanceTo(p.position),M=.02,A=.005;g.inputState.pinching&&x>M+A?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!g.inputState.pinching&&x<=M-A&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else _!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,f.linearVelocity?(_.hasLinearVelocity=!0,_.linearVelocity.copy(f.linearVelocity)):_.hasLinearVelocity=!1,f.angularVelocity?(_.hasAngularVelocity=!0,_.angularVelocity.copy(f.angularVelocity)):_.hasAngularVelocity=!1));h!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(tT)))}return h!==null&&(h.visible=u!==null),_!==null&&(_.visible=f!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new wl;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class eT extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fa,this.environmentIntensity=1,this.environmentRotation=new Fa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class nT extends Un{constructor(n=null,a=1,s=1,u,f,d,h,_,g=xi,v=xi,p,x){super(null,d,h,_,g,v,u,f,p,x),this.isDataTexture=!0,this.image={data:n,width:a,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vh=new lt,iT=new lt,aT=new Ee;class es{constructor(n=new lt(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Vh.subVectors(s,a).cross(iT.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Vh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||aT.getNormalMatrix(n),u=this.coplanarPoint(Vh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kr=new Wp,rT=new Ge(.5,.5),Rc=new lt;class Cx{constructor(n=new es,a=new es,s=new es,u=new es,f=new es,d=new es){this.planes=[n,a,s,u,f,d]}set(n,a,s,u,f,d){const h=this.planes;return h[0].copy(n),h[1].copy(a),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=la,s=!1){const u=this.planes,f=n.elements,d=f[0],h=f[1],_=f[2],g=f[3],v=f[4],p=f[5],x=f[6],M=f[7],A=f[8],R=f[9],y=f[10],S=f[11],z=f[12],P=f[13],D=f[14],G=f[15];if(u[0].setComponents(g-d,M-v,S-A,G-z).normalize(),u[1].setComponents(g+d,M+v,S+A,G+z).normalize(),u[2].setComponents(g+h,M+p,S+R,G+P).normalize(),u[3].setComponents(g-h,M-p,S-R,G-P).normalize(),s)u[4].setComponents(_,x,y,D).normalize(),u[5].setComponents(g-_,M-x,S-y,G-D).normalize();else if(u[4].setComponents(g-_,M-x,S-y,G-D).normalize(),a===la)u[5].setComponents(g+_,M+x,S+y,G+D).normalize();else if(a===Hc)u[5].setComponents(_,x,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Kr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(n){Kr.center.set(0,0,0);const a=rT.distanceTo(n.center);return Kr.radius=.7071067811865476+a,Kr.applyMatrix4(n.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(Rc.x=u.normal.x>0?n.max.x:n.min.x,Rc.y=u.normal.y>0?n.max.y:n.min.y,Rc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(Rc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sT extends Un{constructor(n,a,s,u,f=vi,d=vi,h,_,g){super(n,a,s,u,f,d,h,_,g),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const v=this;function p(){v.needsUpdate=!0,v._requestVideoFrameCallbackId=n.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in n&&(this._requestVideoFrameCallbackId=n.requestVideoFrameCallback(p))}clone(){return new this.constructor(this.image).copy(this)}update(){const n=this.image;"requestVideoFrameCallback"in n===!1&&n.readyState>=n.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}}class wx extends Un{constructor(n,a,s=os,u,f,d,h=xi,_=xi,g,v=zl,p=1){if(v!==zl&&v!==Pl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:n,height:a,depth:p};super(x,u,f,d,h,_,v,s,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new Yp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Dx extends Un{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class Ao extends ls{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,d=a/2,h=Math.floor(s),_=Math.floor(u),g=h+1,v=_+1,p=n/h,x=a/_,M=[],A=[],R=[],y=[];for(let S=0;S<v;S++){const z=S*x-d;for(let P=0;P<g;P++){const D=P*p-f;A.push(D,-z,0),R.push(0,0,1),y.push(P/h),y.push(1-S/_)}}for(let S=0;S<_;S++)for(let z=0;z<h;z++){const P=z+g*S,D=z+g*(S+1),G=z+1+g*(S+1),F=z+1+g*S;M.push(P,D,F),M.push(D,G,F)}this.setIndex(M),this.setAttribute("position",new ss(A,3)),this.setAttribute("normal",new ss(R,3)),this.setAttribute("uv",new ss(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Ao(n.width,n.height,n.widthSegments,n.heightSegments)}}class oT extends Xc{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class lT extends Xc{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class uT extends Ax{constructor(n=-1,a=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,d=s+n,h=u+a,_=u-a;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,d=f+g*this.view.width,h-=v*this.view.offsetY,_=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,_,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class cT extends Oi{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}const w0=new Sn;class fT{constructor(n,a,s=0,u=1/0){this.ray=new Sx(n,a),this.near=s,this.far=u,this.camera=null,this.layers=new Zp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(n,a){this.ray.set(n,a)}setFromCamera(n,a){a.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(a.matrixWorld),this.ray.direction.set(n.x,n.y,.5).unproject(a).sub(this.ray.origin).normalize(),this.camera=a):a.isOrthographicCamera?(this.ray.origin.set(n.x,n.y,(a.near+a.far)/(a.near-a.far)).unproject(a),this.ray.direction.set(0,0,-1).transformDirection(a.matrixWorld),this.camera=a):console.error("THREE.Raycaster: Unsupported camera type: "+a.type)}setFromXRController(n){return w0.identity().extractRotation(n.matrixWorld),this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(w0),this}intersectObject(n,a=!0,s=[]){return zp(n,this,s,a),s.sort(D0),s}intersectObjects(n,a=!0,s=[]){for(let u=0,f=n.length;u<f;u++)zp(n[u],this,s,a);return s.sort(D0),s}}function D0(o,n){return o.distance-n.distance}function zp(o,n,a,s){let u=!0;if(o.layers.test(n.layers)&&o.raycast(n,a)===!1&&(u=!1),u===!0&&s===!0){const f=o.children;for(let d=0,h=f.length;d<h;d++)zp(f[d],n,a,!0)}}function U0(o,n,a,s){const u=dT(s);switch(a){case hx:return o*n;case mx:return o*n/u.components*u.byteLength;case Gp:return o*n/u.components*u.byteLength;case gx:return o*n*2/u.components*u.byteLength;case Xp:return o*n*2/u.components*u.byteLength;case px:return o*n*3/u.components*u.byteLength;case Zi:return o*n*4/u.components*u.byteLength;case kp:return o*n*4/u.components*u.byteLength;case Lc:case Oc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case zc:case Pc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case lp:case cp:return Math.max(o,16)*Math.max(n,8)/4;case op:case up:return Math.max(o,8)*Math.max(n,8)/2;case fp:case dp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case hp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case pp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case mp:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case gp:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case _p:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case vp:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case xp:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case yp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case Mp:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case bp:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case Ap:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case Rp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case Cp:case wp:case Dp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case Up:case Np:return Math.ceil(o/4)*Math.ceil(n/4)*8;case Lp:case Op:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function dT(o){switch(o){case Ba:case ux:return{byteLength:1,components:1};case Ll:case cx:case Fl:return{byteLength:2,components:1};case Hp:case Vp:return{byteLength:2,components:4};case os:case Fp:case za:return{byteLength:4,components:1};case fx:case dx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ux(){let o=null,n=!1,a=null,s=null;function u(f,d){a(f,d),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function hT(o){const n=new WeakMap;function a(h,_){const g=h.array,v=h.usage,p=g.byteLength,x=o.createBuffer();o.bindBuffer(_,x),o.bufferData(_,g,v),h.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)M=o.HALF_FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,_,g){const v=_.array,p=_.updateRanges;if(o.bindBuffer(g,h),p.length===0)o.bufferSubData(g,0,v);else{p.sort((M,A)=>M.start-A.start);let x=0;for(let M=1;M<p.length;M++){const A=p[x],R=p[M];R.start<=A.start+A.count+1?A.count=Math.max(A.count,R.start+R.count-A.start):(++x,p[x]=R)}p.length=x+1;for(let M=0,A=p.length;M<A;M++){const R=p[M];o.bufferSubData(g,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}_.clearUpdateRanges()}_.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const _=n.get(h);_&&(o.deleteBuffer(_.buffer),n.delete(h))}function d(h,_){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=n.get(h);(!v||v.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=n.get(h);if(g===void 0)n.set(h,a(h,_));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,h,_),g.version=h.version}}return{get:u,remove:f,update:d}}var pT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mT=`#ifdef USE_ALPHAHASH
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
#endif`,gT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_T=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ST=`#ifdef USE_AOMAP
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
#endif`,yT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,MT=`#ifdef USE_BATCHING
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
#endif`,ET=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,TT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,AT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,RT=`#ifdef USE_IRIDESCENCE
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
#endif`,CT=`#ifdef USE_BUMPMAP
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
#endif`,wT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,DT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,UT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,LT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,OT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,PT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,IT=`#define PI 3.141592653589793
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
} // validated`,BT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,FT=`vec3 transformedNormal = objectNormal;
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
#endif`,HT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,GT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,XT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kT="gl_FragColor = linearToOutputTexel( gl_FragColor );",qT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,YT=`#ifdef USE_ENVMAP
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
#endif`,WT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ZT=`#ifdef USE_ENVMAP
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
#endif`,jT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,KT=`#ifdef USE_ENVMAP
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
#endif`,QT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,JT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$T=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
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
}`,n1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r1=`uniform bool receiveShadow;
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
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,o1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f1=`PhysicalMaterial material;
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
#endif`,d1=`struct PhysicalMaterial {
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
}`,h1=`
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E1=`#if defined( USE_POINTS_UV )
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
#endif`,T1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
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
#endif`,D1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P1=`#ifdef USE_NORMALMAP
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
#endif`,I1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J1=`float getShadowMask() {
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
}`,$1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tb=`#ifdef USE_SKINNING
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
#endif`,eb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nb=`#ifdef USE_SKINNING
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
#endif`,ib=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ab=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#ifdef USE_TRANSMISSION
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,db=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pb=`uniform sampler2D t2D;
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
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`#include <common>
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
}`,Sb=`#if DEPTH_PACKING == 3200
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
}`,yb=`#define DISTANCE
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
}`,Mb=`#define DISTANCE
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
}`,Eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bb=`uniform float scale;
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
}`,Ab=`uniform vec3 diffuse;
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
}`,Rb=`#include <common>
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
}`,Cb=`uniform vec3 diffuse;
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
}`,wb=`#define LAMBERT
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
}`,Db=`#define LAMBERT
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
}`,Ub=`#define MATCAP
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
}`,Nb=`#define MATCAP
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
}`,Lb=`#define NORMAL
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
}`,Ob=`#define NORMAL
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
}`,zb=`#define PHONG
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
}`,Pb=`#define PHONG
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
}`,Ib=`#define STANDARD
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
}`,Bb=`#define STANDARD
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
}`,Fb=`#define TOON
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
}`,Hb=`#define TOON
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
}`,Vb=`uniform float size;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Xb=`#include <common>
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
}`,kb=`uniform vec3 color;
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
}`,qb=`uniform float rotation;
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
}`,Yb=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:pT,alphahash_pars_fragment:mT,alphamap_fragment:gT,alphamap_pars_fragment:_T,alphatest_fragment:vT,alphatest_pars_fragment:xT,aomap_fragment:ST,aomap_pars_fragment:yT,batching_pars_vertex:MT,batching_vertex:ET,begin_vertex:TT,beginnormal_vertex:bT,bsdfs:AT,iridescence_fragment:RT,bumpmap_pars_fragment:CT,clipping_planes_fragment:wT,clipping_planes_pars_fragment:DT,clipping_planes_pars_vertex:UT,clipping_planes_vertex:NT,color_fragment:LT,color_pars_fragment:OT,color_pars_vertex:zT,color_vertex:PT,common:IT,cube_uv_reflection_fragment:BT,defaultnormal_vertex:FT,displacementmap_pars_vertex:HT,displacementmap_vertex:VT,emissivemap_fragment:GT,emissivemap_pars_fragment:XT,colorspace_fragment:kT,colorspace_pars_fragment:qT,envmap_fragment:YT,envmap_common_pars_fragment:WT,envmap_pars_fragment:ZT,envmap_pars_vertex:jT,envmap_physical_pars_fragment:s1,envmap_vertex:KT,fog_vertex:QT,fog_pars_vertex:JT,fog_fragment:$T,fog_pars_fragment:t1,gradientmap_pars_fragment:e1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:a1,lights_pars_begin:r1,lights_toon_fragment:o1,lights_toon_pars_fragment:l1,lights_phong_fragment:u1,lights_phong_pars_fragment:c1,lights_physical_fragment:f1,lights_physical_pars_fragment:d1,lights_fragment_begin:h1,lights_fragment_maps:p1,lights_fragment_end:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:_1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:x1,map_fragment:S1,map_pars_fragment:y1,map_particle_fragment:M1,map_particle_pars_fragment:E1,metalnessmap_fragment:T1,metalnessmap_pars_fragment:b1,morphinstance_vertex:A1,morphcolor_vertex:R1,morphnormal_vertex:C1,morphtarget_pars_vertex:w1,morphtarget_vertex:D1,normal_fragment_begin:U1,normal_fragment_maps:N1,normal_pars_fragment:L1,normal_pars_vertex:O1,normal_vertex:z1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:B1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:H1,opaque_fragment:V1,packing:G1,premultiplied_alpha_fragment:X1,project_vertex:k1,dithering_fragment:q1,dithering_pars_fragment:Y1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:Z1,shadowmap_pars_fragment:j1,shadowmap_pars_vertex:K1,shadowmap_vertex:Q1,shadowmask_pars_fragment:J1,skinbase_vertex:$1,skinning_pars_vertex:tb,skinning_vertex:eb,skinnormal_vertex:nb,specularmap_fragment:ib,specularmap_pars_fragment:ab,tonemapping_fragment:rb,tonemapping_pars_fragment:sb,transmission_fragment:ob,transmission_pars_fragment:lb,uv_pars_fragment:ub,uv_pars_vertex:cb,uv_vertex:fb,worldpos_vertex:db,background_vert:hb,background_frag:pb,backgroundCube_vert:mb,backgroundCube_frag:gb,cube_vert:_b,cube_frag:vb,depth_vert:xb,depth_frag:Sb,distanceRGBA_vert:yb,distanceRGBA_frag:Mb,equirect_vert:Eb,equirect_frag:Tb,linedashed_vert:bb,linedashed_frag:Ab,meshbasic_vert:Rb,meshbasic_frag:Cb,meshlambert_vert:wb,meshlambert_frag:Db,meshmatcap_vert:Ub,meshmatcap_frag:Nb,meshnormal_vert:Lb,meshnormal_frag:Ob,meshphong_vert:zb,meshphong_frag:Pb,meshphysical_vert:Ib,meshphysical_frag:Bb,meshtoon_vert:Fb,meshtoon_frag:Hb,points_vert:Vb,points_frag:Gb,shadow_vert:Xb,shadow_frag:kb,sprite_vert:qb,sprite_frag:Yb},Bt={common:{diffuse:{value:new tn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new tn(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},sa={basic:{uniforms:Qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new tn(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new tn(0)},specular:{value:new tn(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Qn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new tn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Qn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new tn(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Qn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Qn([Bt.points,Bt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Qn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Qn([Bt.common,Bt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Qn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Qn([Bt.sprite,Bt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:Qn([Bt.common,Bt.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:Qn([Bt.lights,Bt.fog,{color:{value:new tn(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};sa.physical={uniforms:Qn([sa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new tn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new tn(0)},specularColor:{value:new tn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};const Cc={r:0,b:0,g:0},Qr=new Fa,Wb=new Sn;function Zb(o,n,a,s,u,f,d){const h=new tn(0);let _=f===!0?0:1,g,v,p=null,x=0,M=null;function A(P){let D=P.isScene===!0?P.background:null;return D&&D.isTexture&&(D=(P.backgroundBlurriness>0?a:n).get(D)),D}function R(P){let D=!1;const G=A(P);G===null?S(h,_):G&&G.isColor&&(S(G,1),D=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?s.buffers.color.setClear(0,0,0,1,d):F==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(P,D){const G=A(D);G&&(G.isCubeTexture||G.mapping===Gc)?(v===void 0&&(v=new ji(new Vl(1,1,1),new ca({name:"BackgroundCubeMaterial",uniforms:Mo(sa.backgroundCube.uniforms),vertexShader:sa.backgroundCube.vertexShader,fragmentShader:sa.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(F,L,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),Qr.copy(D.backgroundRotation),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),v.material.uniforms.envMap.value=G,v.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(Wb.makeRotationFromEuler(Qr)),v.material.toneMapped=Xe.getTransfer(G.colorSpace)!==$e,(p!==G||x!==G.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,p=G,x=G.version,M=o.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null)):G&&G.isTexture&&(g===void 0&&(g=new ji(new Ao(2,2),new ca({name:"BackgroundMaterial",uniforms:Mo(sa.background.uniforms),vertexShader:sa.background.vertexShader,fragmentShader:sa.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(g)),g.material.uniforms.t2D.value=G,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.toneMapped=Xe.getTransfer(G.colorSpace)!==$e,G.matrixAutoUpdate===!0&&G.updateMatrix(),g.material.uniforms.uvTransform.value.copy(G.matrix),(p!==G||x!==G.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,p=G,x=G.version,M=o.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null))}function S(P,D){P.getRGB(Cc,bx(o)),s.buffers.color.setClear(Cc.r,Cc.g,Cc.b,D,d)}function z(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return h},setClearColor:function(P,D=1){h.set(P),_=D,S(h,_)},getClearAlpha:function(){return _},setClearAlpha:function(P){_=P,S(h,_)},render:R,addToRenderList:y,dispose:z}}function jb(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,d=!1;function h(C,X,j,ut,gt){let ft=!1;const k=p(ut,j,X);f!==k&&(f=k,g(f.object)),ft=M(C,ut,j,gt),ft&&A(C,ut,j,gt),gt!==null&&n.update(gt,o.ELEMENT_ARRAY_BUFFER),(ft||d)&&(d=!1,D(C,X,j,ut),gt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(gt).buffer))}function _(){return o.createVertexArray()}function g(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function p(C,X,j){const ut=j.wireframe===!0;let gt=s[C.id];gt===void 0&&(gt={},s[C.id]=gt);let ft=gt[X.id];ft===void 0&&(ft={},gt[X.id]=ft);let k=ft[ut];return k===void 0&&(k=x(_()),ft[ut]=k),k}function x(C){const X=[],j=[],ut=[];for(let gt=0;gt<a;gt++)X[gt]=0,j[gt]=0,ut[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:j,attributeDivisors:ut,object:C,attributes:{},index:null}}function M(C,X,j,ut){const gt=f.attributes,ft=X.attributes;let k=0;const ot=j.getAttributes();for(const $ in ot)if(ot[$].location>=0){const Et=gt[$];let Yt=ft[$];if(Yt===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(Yt=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(Yt=C.instanceColor)),Et===void 0||Et.attribute!==Yt||Yt&&Et.data!==Yt.data)return!0;k++}return f.attributesNum!==k||f.index!==ut}function A(C,X,j,ut){const gt={},ft=X.attributes;let k=0;const ot=j.getAttributes();for(const $ in ot)if(ot[$].location>=0){let Et=ft[$];Et===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(Et=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(Et=C.instanceColor));const Yt={};Yt.attribute=Et,Et&&Et.data&&(Yt.data=Et.data),gt[$]=Yt,k++}f.attributes=gt,f.attributesNum=k,f.index=ut}function R(){const C=f.newAttributes;for(let X=0,j=C.length;X<j;X++)C[X]=0}function y(C){S(C,0)}function S(C,X){const j=f.newAttributes,ut=f.enabledAttributes,gt=f.attributeDivisors;j[C]=1,ut[C]===0&&(o.enableVertexAttribArray(C),ut[C]=1),gt[C]!==X&&(o.vertexAttribDivisor(C,X),gt[C]=X)}function z(){const C=f.newAttributes,X=f.enabledAttributes;for(let j=0,ut=X.length;j<ut;j++)X[j]!==C[j]&&(o.disableVertexAttribArray(j),X[j]=0)}function P(C,X,j,ut,gt,ft,k){k===!0?o.vertexAttribIPointer(C,X,j,gt,ft):o.vertexAttribPointer(C,X,j,ut,gt,ft)}function D(C,X,j,ut){R();const gt=ut.attributes,ft=j.getAttributes(),k=X.defaultAttributeValues;for(const ot in ft){const $=ft[ot];if($.location>=0){let Mt=gt[ot];if(Mt===void 0&&(ot==="instanceMatrix"&&C.instanceMatrix&&(Mt=C.instanceMatrix),ot==="instanceColor"&&C.instanceColor&&(Mt=C.instanceColor)),Mt!==void 0){const Et=Mt.normalized,Yt=Mt.itemSize,le=n.get(Mt);if(le===void 0)continue;const Te=le.buffer,I=le.type,ht=le.bytesPerElement,et=I===o.INT||I===o.UNSIGNED_INT||Mt.gpuType===Fp;if(Mt.isInterleavedBufferAttribute){const rt=Mt.data,Tt=rt.stride,Ut=Mt.offset;if(rt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<$.locationSize;Ct++)S($.location+Ct,rt.meshPerAttribute);C.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ct=0;Ct<$.locationSize;Ct++)y($.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let Ct=0;Ct<$.locationSize;Ct++)P($.location+Ct,Yt/$.locationSize,I,Et,Tt*ht,(Ut+Yt/$.locationSize*Ct)*ht,et)}else{if(Mt.isInstancedBufferAttribute){for(let rt=0;rt<$.locationSize;rt++)S($.location+rt,Mt.meshPerAttribute);C.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let rt=0;rt<$.locationSize;rt++)y($.location+rt);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let rt=0;rt<$.locationSize;rt++)P($.location+rt,Yt/$.locationSize,I,Et,Yt*ht,Yt/$.locationSize*rt*ht,et)}}else if(k!==void 0){const Et=k[ot];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv($.location,Et);break;case 3:o.vertexAttrib3fv($.location,Et);break;case 4:o.vertexAttrib4fv($.location,Et);break;default:o.vertexAttrib1fv($.location,Et)}}}}z()}function G(){q();for(const C in s){const X=s[C];for(const j in X){const ut=X[j];for(const gt in ut)v(ut[gt].object),delete ut[gt];delete X[j]}delete s[C]}}function F(C){if(s[C.id]===void 0)return;const X=s[C.id];for(const j in X){const ut=X[j];for(const gt in ut)v(ut[gt].object),delete ut[gt];delete X[j]}delete s[C.id]}function L(C){for(const X in s){const j=s[X];if(j[C.id]===void 0)continue;const ut=j[C.id];for(const gt in ut)v(ut[gt].object),delete ut[gt];delete j[C.id]}}function q(){w(),d=!0,f!==u&&(f=u,g(f.object))}function w(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:q,resetDefaultState:w,dispose:G,releaseStatesOfGeometry:F,releaseStatesOfProgram:L,initAttributes:R,enableAttribute:y,disableUnusedAttributes:z}}function Kb(o,n,a){let s;function u(g){s=g}function f(g,v){o.drawArrays(s,g,v),a.update(v,s,1)}function d(g,v,p){p!==0&&(o.drawArraysInstanced(s,g,v,p),a.update(v,s,p))}function h(g,v,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,v,0,p);let M=0;for(let A=0;A<p;A++)M+=v[A];a.update(M,s,1)}function _(g,v,p,x){if(p===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let A=0;A<g.length;A++)d(g[A],v[A],x[A]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,v,0,x,0,p);let A=0;for(let R=0;R<p;R++)A+=v[R]*x[R];a.update(A,s,1)}}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=_}function Qb(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const L=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(L){return!(L!==Zi&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(L){const q=L===Fl&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(L!==Ba&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==za&&!q)}function _(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=a.precision!==void 0?a.precision:"highp";const v=_(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const p=a.logarithmicDepthBuffer===!0,x=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),z=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),G=A>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:_,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:p,reversedDepthBuffer:x,maxTextures:M,maxVertexTextures:A,maxTextureSize:R,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:z,maxVaryings:P,maxFragmentUniforms:D,vertexTextures:G,maxSamples:F}}function Jb(o){const n=this;let a=null,s=0,u=!1,f=!1;const d=new es,h=new Ee,_={value:null,needsUpdate:!1};this.uniform=_,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const M=p.length!==0||x||s!==0||u;return u=x,s=p.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,x){a=v(p,x,0)},this.setState=function(p,x,M){const A=p.clippingPlanes,R=p.clipIntersection,y=p.clipShadows,S=o.get(p);if(!u||A===null||A.length===0||f&&!y)f?v(null):g();else{const z=f?0:s,P=z*4;let D=S.clippingState||null;_.value=D,D=v(A,x,P,M);for(let G=0;G!==P;++G)D[G]=a[G];S.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=z}};function g(){_.value!==a&&(_.value=a,_.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function v(p,x,M,A){const R=p!==null?p.length:0;let y=null;if(R!==0){if(y=_.value,A!==!0||y===null){const S=M+R*4,z=x.matrixWorldInverse;h.getNormalMatrix(z),(y===null||y.length<S)&&(y=new Float32Array(S));for(let P=0,D=M;P!==R;++P,D+=4)d.copy(p[P]).applyMatrix4(z,h),d.normal.toArray(y,D),y[D+3]=d.constant}_.value=y,_.needsUpdate=!0}return n.numPlanes=R,n.numIntersection=0,y}}function $b(o){let n=new WeakMap;function a(d,h){return h===ip?d.mapping=xo:h===ap&&(d.mapping=So),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===ip||h===ap)if(n.has(d)){const _=n.get(d).texture;return a(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const g=new $E(_.height);return g.fromEquirectangularTexture(o,d),n.set(d,g),d.addEventListener("dispose",u),a(g.texture,d.mapping)}else return null}}return d}function u(d){const h=d.target;h.removeEventListener("dispose",u);const _=n.get(h);_!==void 0&&(n.delete(h),_.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const ho=4,N0=[.125,.215,.35,.446,.526,.582],as=20,Gh=new uT,L0=new tn;let Xh=null,kh=0,qh=0,Yh=!1;const ns=(1+Math.sqrt(5))/2,co=1/ns,O0=[new lt(-ns,co,0),new lt(ns,co,0),new lt(-co,0,ns),new lt(co,0,ns),new lt(0,ns,-co),new lt(0,ns,co),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)],tA=new lt;class z0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100,f={}){const{size:d=256,position:h=tA}=f;Xh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const _=this._allocateTargets();return _.depthBuffer=!0,this._sceneToCubeUV(n,s,u,_,h),a>0&&this._blur(_,0,0,a),this._applyPMREM(_),this._cleanup(_),_}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=I0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Xh,kh,qh),this._renderer.xr.enabled=Yh,n.scissorTest=!1,wc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===xo||n.mapping===So?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Xh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:Fl,format:Zi,colorSpace:yo,depthBuffer:!1},u=P0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=P0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eA(f)),this._blurMaterial=nA(f,n,a)}return u}_compileMaterial(n){const a=new ji(this._lodPlanes[0],n);this._renderer.compile(a,Gh)}_sceneToCubeUV(n,a,s,u,f){const _=new Oi(90,1,a,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,x=p.autoClear,M=p.toneMapping;p.getClearColor(L0),p.toneMapping=Pa,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null));const R=new Mx({name:"PMREM.Background",side:si,depthWrite:!1,depthTest:!1}),y=new ji(new Vl,R);let S=!1;const z=n.background;z?z.isColor&&(R.color.copy(z),n.background=null,S=!0):(R.color.copy(L0),S=!0);for(let P=0;P<6;P++){const D=P%3;D===0?(_.up.set(0,g[P],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x+v[P],f.y,f.z)):D===1?(_.up.set(0,0,g[P]),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y+v[P],f.z)):(_.up.set(0,g[P],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y,f.z+v[P]));const G=this._cubeSize;wc(u,D*G,P>2?G:0,G,G),p.setRenderTarget(u),S&&p.render(y,_),p.render(n,_)}y.geometry.dispose(),y.material.dispose(),p.toneMapping=M,p.autoClear=x,n.background=z}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===xo||n.mapping===So;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=B0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=I0());const f=u?this._cubemapMaterial:this._equirectMaterial,d=new ji(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=n;const _=this._cubeSize;wc(a,0,0,3*_,2*_),s.setRenderTarget(a),s.render(d,Gh)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=O0[(u-f-1)%O0.length];this._blur(n,f-1,f,d,h)}a.autoClear=s}_blur(n,a,s,u,f){const d=this._pingPongRenderTarget;this._halfBlur(n,d,a,s,u,"latitudinal",f),this._halfBlur(d,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,d,h){const _=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new ji(this._lodPlanes[u],g),x=g.uniforms,M=this._sizeLods[s]-1,A=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*as-1),R=f/A,y=isFinite(f)?1+Math.floor(v*R):as;y>as&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${as}`);const S=[];let z=0;for(let L=0;L<as;++L){const q=L/R,w=Math.exp(-q*q/2);S.push(w),L===0?z+=w:L<y&&(z+=2*w)}for(let L=0;L<S.length;L++)S[L]=S[L]/z;x.envMap.value=n.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:P}=this;x.dTheta.value=A,x.mipInt.value=P-s;const D=this._sizeLods[u],G=3*D*(u>P-ho?u-P+ho:0),F=4*(this._cubeSize-D);wc(a,G,F,3*D,2*D),_.setRenderTarget(a),_.render(p,Gh)}}function eA(o){const n=[],a=[],s=[];let u=o;const f=o-ho+1+N0.length;for(let d=0;d<f;d++){const h=Math.pow(2,u);a.push(h);let _=1/h;d>o-ho?_=N0[d-o+ho-1]:d===0&&(_=0),s.push(_);const g=1/(h-2),v=-g,p=1+g,x=[v,v,p,v,p,p,v,v,p,p,v,p],M=6,A=6,R=3,y=2,S=1,z=new Float32Array(R*A*M),P=new Float32Array(y*A*M),D=new Float32Array(S*A*M);for(let F=0;F<M;F++){const L=F%3*2/3-1,q=F>2?0:-1,w=[L,q,0,L+2/3,q,0,L+2/3,q+1,0,L,q,0,L+2/3,q+1,0,L,q+1,0];z.set(w,R*A*F),P.set(x,y*A*F);const C=[F,F,F,F,F,F];D.set(C,S*A*F)}const G=new ls;G.setAttribute("position",new ua(z,R)),G.setAttribute("uv",new ua(P,y)),G.setAttribute("faceIndex",new ua(D,S)),n.push(G),u>ho&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function P0(o,n,a){const s=new Er(o,n,a);return s.texture.mapping=Gc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function wc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function nA(o,n,a){const s=new Float32Array(as),u=new lt(0,1,0);return new ca({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:jp(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function I0(){return new ca({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jp(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function B0(){return new ca({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function jp(){return`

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
	`}function iA(o){let n=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const _=h.mapping,g=_===ip||_===ap,v=_===xo||_===So;if(g||v){let p=n.get(h);const x=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return a===null&&(a=new z0(o)),p=g?a.fromEquirectangular(h,p):a.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture;if(p!==void 0)return p.texture;{const M=h.image;return g&&M&&M.height>0||v&&M&&u(M)?(a===null&&(a=new z0(o)),p=g?a.fromEquirectangular(h):a.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function u(h){let _=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&_++;return _===g}function f(h){const _=h.target;_.removeEventListener("dispose",f);const g=n.get(_);g!==void 0&&(n.delete(_),g.dispose())}function d(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function aA(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&Bl("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function rA(o,n,a,s){const u={},f=new WeakMap;function d(p){const x=p.target;x.index!==null&&n.remove(x.index);for(const A in x.attributes)n.remove(x.attributes[A]);x.removeEventListener("dispose",d),delete u[x.id];const M=f.get(x);M&&(n.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function h(p,x){return u[x.id]===!0||(x.addEventListener("dispose",d),u[x.id]=!0,a.memory.geometries++),x}function _(p){const x=p.attributes;for(const M in x)n.update(x[M],o.ARRAY_BUFFER)}function g(p){const x=[],M=p.index,A=p.attributes.position;let R=0;if(M!==null){const z=M.array;R=M.version;for(let P=0,D=z.length;P<D;P+=3){const G=z[P+0],F=z[P+1],L=z[P+2];x.push(G,F,F,L,L,G)}}else if(A!==void 0){const z=A.array;R=A.version;for(let P=0,D=z.length/3-1;P<D;P+=3){const G=P+0,F=P+1,L=P+2;x.push(G,F,F,L,L,G)}}else return;const y=new(vx(x)?Tx:Ex)(x,1);y.version=R;const S=f.get(p);S&&n.remove(S),f.set(p,y)}function v(p){const x=f.get(p);if(x){const M=p.index;M!==null&&x.version<M.version&&g(p)}else g(p);return f.get(p)}return{get:h,update:_,getWireframeAttribute:v}}function sA(o,n,a){let s;function u(x){s=x}let f,d;function h(x){f=x.type,d=x.bytesPerElement}function _(x,M){o.drawElements(s,M,f,x*d),a.update(M,s,1)}function g(x,M,A){A!==0&&(o.drawElementsInstanced(s,M,f,x*d,A),a.update(M,s,A))}function v(x,M,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,A);let y=0;for(let S=0;S<A;S++)y+=M[S];a.update(y,s,1)}function p(x,M,A,R){if(A===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<x.length;S++)g(x[S]/d,M[S],R[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,R,0,A);let S=0;for(let z=0;z<A;z++)S+=M[z]*R[z];a.update(S,s,1)}}this.setMode=u,this.setIndex=h,this.render=_,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function oA(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function lA(o,n,a){const s=new WeakMap,u=new sn;function f(d,h,_){const g=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let x=s.get(h);if(x===void 0||x.count!==p){let C=function(){q.dispose(),s.delete(h),h.removeEventListener("dispose",C)};var M=C;x!==void 0&&x.texture.dispose();const A=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],z=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let D=0;A===!0&&(D=1),R===!0&&(D=2),y===!0&&(D=3);let G=h.attributes.position.count*D,F=1;G>n.maxTextureSize&&(F=Math.ceil(G/n.maxTextureSize),G=n.maxTextureSize);const L=new Float32Array(G*F*4*p),q=new xx(L,G,F,p);q.type=za,q.needsUpdate=!0;const w=D*4;for(let X=0;X<p;X++){const j=S[X],ut=z[X],gt=P[X],ft=G*F*4*X;for(let k=0;k<j.count;k++){const ot=k*w;A===!0&&(u.fromBufferAttribute(j,k),L[ft+ot+0]=u.x,L[ft+ot+1]=u.y,L[ft+ot+2]=u.z,L[ft+ot+3]=0),R===!0&&(u.fromBufferAttribute(ut,k),L[ft+ot+4]=u.x,L[ft+ot+5]=u.y,L[ft+ot+6]=u.z,L[ft+ot+7]=0),y===!0&&(u.fromBufferAttribute(gt,k),L[ft+ot+8]=u.x,L[ft+ot+9]=u.y,L[ft+ot+10]=u.z,L[ft+ot+11]=gt.itemSize===4?u.w:1)}}x={count:p,texture:q,size:new Ge(G,F)},s.set(h,x),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)_.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let A=0;for(let y=0;y<g.length;y++)A+=g[y];const R=h.morphTargetsRelative?1:1-A;_.getUniforms().setValue(o,"morphTargetBaseInfluence",R),_.getUniforms().setValue(o,"morphTargetInfluences",g)}_.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),_.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function uA(o,n,a,s){let u=new WeakMap;function f(_){const g=s.render.frame,v=_.geometry,p=n.get(_,v);if(u.get(p)!==g&&(n.update(p),u.set(p,g)),_.isInstancedMesh&&(_.hasEventListener("dispose",h)===!1&&_.addEventListener("dispose",h),u.get(_)!==g&&(a.update(_.instanceMatrix,o.ARRAY_BUFFER),_.instanceColor!==null&&a.update(_.instanceColor,o.ARRAY_BUFFER),u.set(_,g))),_.isSkinnedMesh){const x=_.skeleton;u.get(x)!==g&&(x.update(),u.set(x,g))}return p}function d(){u=new WeakMap}function h(_){const g=_.target;g.removeEventListener("dispose",h),a.remove(g.instanceMatrix),g.instanceColor!==null&&a.remove(g.instanceColor)}return{update:f,dispose:d}}const Nx=new Un,F0=new wx(1,1),Lx=new xx,Ox=new PE,zx=new Rx,H0=[],V0=[],G0=new Float32Array(16),X0=new Float32Array(9),k0=new Float32Array(4);function Ro(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=H0[u];if(f===void 0&&(f=new Float32Array(u),H0[u]=f),n!==0){s.toArray(f,0);for(let d=1,h=0;d!==n;++d)h+=a,o[d].toArray(f,h)}return f}function En(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function Tn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function kc(o,n){let a=V0[n];a===void 0&&(a=new Int32Array(n),V0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function cA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function fA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(En(a,n))return;o.uniform2fv(this.addr,n),Tn(a,n)}}function dA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(En(a,n))return;o.uniform3fv(this.addr,n),Tn(a,n)}}function hA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(En(a,n))return;o.uniform4fv(this.addr,n),Tn(a,n)}}function pA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(En(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),Tn(a,n)}else{if(En(a,s))return;k0.set(s),o.uniformMatrix2fv(this.addr,!1,k0),Tn(a,s)}}function mA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(En(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),Tn(a,n)}else{if(En(a,s))return;X0.set(s),o.uniformMatrix3fv(this.addr,!1,X0),Tn(a,s)}}function gA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(En(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),Tn(a,n)}else{if(En(a,s))return;G0.set(s),o.uniformMatrix4fv(this.addr,!1,G0),Tn(a,s)}}function _A(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function vA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(En(a,n))return;o.uniform2iv(this.addr,n),Tn(a,n)}}function xA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(En(a,n))return;o.uniform3iv(this.addr,n),Tn(a,n)}}function SA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(En(a,n))return;o.uniform4iv(this.addr,n),Tn(a,n)}}function yA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function MA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(En(a,n))return;o.uniform2uiv(this.addr,n),Tn(a,n)}}function EA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(En(a,n))return;o.uniform3uiv(this.addr,n),Tn(a,n)}}function TA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(En(a,n))return;o.uniform4uiv(this.addr,n),Tn(a,n)}}function bA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(F0.compareFunction=_x,f=F0):f=Nx,a.setTexture2D(n||f,u)}function AA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||Ox,u)}function RA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||zx,u)}function CA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||Lx,u)}function wA(o){switch(o){case 5126:return cA;case 35664:return fA;case 35665:return dA;case 35666:return hA;case 35674:return pA;case 35675:return mA;case 35676:return gA;case 5124:case 35670:return _A;case 35667:case 35671:return vA;case 35668:case 35672:return xA;case 35669:case 35673:return SA;case 5125:return yA;case 36294:return MA;case 36295:return EA;case 36296:return TA;case 35678:case 36198:case 36298:case 36306:case 35682:return bA;case 35679:case 36299:case 36307:return AA;case 35680:case 36300:case 36308:case 36293:return RA;case 36289:case 36303:case 36311:case 36292:return CA}}function DA(o,n){o.uniform1fv(this.addr,n)}function UA(o,n){const a=Ro(n,this.size,2);o.uniform2fv(this.addr,a)}function NA(o,n){const a=Ro(n,this.size,3);o.uniform3fv(this.addr,a)}function LA(o,n){const a=Ro(n,this.size,4);o.uniform4fv(this.addr,a)}function OA(o,n){const a=Ro(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function zA(o,n){const a=Ro(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function PA(o,n){const a=Ro(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function IA(o,n){o.uniform1iv(this.addr,n)}function BA(o,n){o.uniform2iv(this.addr,n)}function FA(o,n){o.uniform3iv(this.addr,n)}function HA(o,n){o.uniform4iv(this.addr,n)}function VA(o,n){o.uniform1uiv(this.addr,n)}function GA(o,n){o.uniform2uiv(this.addr,n)}function XA(o,n){o.uniform3uiv(this.addr,n)}function kA(o,n){o.uniform4uiv(this.addr,n)}function qA(o,n,a){const s=this.cache,u=n.length,f=kc(a,u);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let d=0;d!==u;++d)a.setTexture2D(n[d]||Nx,f[d])}function YA(o,n,a){const s=this.cache,u=n.length,f=kc(a,u);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let d=0;d!==u;++d)a.setTexture3D(n[d]||Ox,f[d])}function WA(o,n,a){const s=this.cache,u=n.length,f=kc(a,u);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let d=0;d!==u;++d)a.setTextureCube(n[d]||zx,f[d])}function ZA(o,n,a){const s=this.cache,u=n.length,f=kc(a,u);En(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let d=0;d!==u;++d)a.setTexture2DArray(n[d]||Lx,f[d])}function jA(o){switch(o){case 5126:return DA;case 35664:return UA;case 35665:return NA;case 35666:return LA;case 35674:return OA;case 35675:return zA;case 35676:return PA;case 5124:case 35670:return IA;case 35667:case 35671:return BA;case 35668:case 35672:return FA;case 35669:case 35673:return HA;case 5125:return VA;case 36294:return GA;case 36295:return XA;case 36296:return kA;case 35678:case 36198:case 36298:case 36306:case 35682:return qA;case 35679:case 36299:case 36307:return YA;case 35680:case 36300:case 36308:case 36293:return WA;case 36289:case 36303:case 36311:case 36292:return ZA}}class KA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=wA(a.type)}}class QA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=jA(a.type)}}class JA{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(n,a[h.id],s)}}}const Wh=/(\w+)(\])?(\[|\.)?/g;function q0(o,n){o.seq.push(n),o.map[n.id]=n}function $A(o,n,a){const s=o.name,u=s.length;for(Wh.lastIndex=0;;){const f=Wh.exec(s),d=Wh.lastIndex;let h=f[1];const _=f[2]==="]",g=f[3];if(_&&(h=h|0),g===void 0||g==="["&&d+2===u){q0(a,g===void 0?new KA(h,o,n):new QA(h,o,n));break}else{let p=a.map[h];p===void 0&&(p=new JA(h),q0(a,p)),a=p}}}class Ic{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),d=n.getUniformLocation(a,f.name);$A(f,d,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,d=a.length;f!==d;++f){const h=a[f],_=s[h.id];_.needsUpdate!==!1&&h.setValue(n,_.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const d=n[u];d.id in a&&s.push(d)}return s}}function Y0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const tR=37297;let eR=0;function nR(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===n?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const W0=new Ee;function iR(o){Xe._getMatrix(W0,Xe.workingColorSpace,o);const n=`mat3( ${W0.elements.map(a=>a.toFixed(4))} )`;switch(Xe.getTransfer(o)){case Fc:return[n,"LinearTransferOETF"];case $e:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function Z0(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+nR(o.getShaderSource(n),h)}else return f}function aR(o,n){const a=iR(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function rR(o,n){let a;switch(n){case ZM:a="Linear";break;case jM:a="Reinhard";break;case KM:a="Cineon";break;case QM:a="ACESFilmic";break;case $M:a="AgX";break;case tE:a="Neutral";break;case JM:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const Dc=new lt;function sR(){Xe.getLuminanceCoefficients(Dc);const o=Dc.x.toFixed(4),n=Dc.y.toFixed(4),a=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dl).join(`
`)}function lR(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function uR(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(n,d),locationSize:h}}return a}function Dl(o){return o!==""}function j0(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function K0(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const cR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pp(o){return o.replace(cR,dR)}const fR=new Map;function dR(o,n){let a=be[n];if(a===void 0){const s=fR.get(n);if(s!==void 0)a=be[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Pp(a)}const hR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q0(o){return o.replace(hR,pR)}function pR(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function J0(o){let n=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function mR(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===sx?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===RM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===La&&(n="SHADOWMAP_TYPE_VSM"),n}function gR(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case xo:case So:n="ENVMAP_TYPE_CUBE";break;case Gc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function _R(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case So:n="ENVMAP_MODE_REFRACTION";break}return n}function vR(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case ox:n="ENVMAP_BLENDING_MULTIPLY";break;case YM:n="ENVMAP_BLENDING_MIX";break;case WM:n="ENVMAP_BLENDING_ADD";break}return n}function xR(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function SR(o,n,a,s){const u=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const _=mR(a),g=gR(a),v=_R(a),p=vR(a),x=xR(a),M=oR(a),A=lR(f),R=u.createProgram();let y,S,z=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(Dl).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(Dl).join(`
`),S.length>0&&(S+=`
`)):(y=[J0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dl).join(`
`),S=[J0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+g:"",a.envMap?"#define "+v:"",a.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Pa?"#define TONE_MAPPING":"",a.toneMapping!==Pa?be.tonemapping_pars_fragment:"",a.toneMapping!==Pa?rR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,aR("linearToOutputTexel",a.outputColorSpace),sR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Dl).join(`
`)),d=Pp(d),d=j0(d,a),d=K0(d,a),h=Pp(h),h=j0(h,a),h=K0(h,a),d=Q0(d),h=Q0(h),a.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",a.glslVersion===c0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===c0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const P=z+y+d,D=z+S+h,G=Y0(u,u.VERTEX_SHADER,P),F=Y0(u,u.FRAGMENT_SHADER,D);u.attachShader(R,G),u.attachShader(R,F),a.index0AttributeName!==void 0?u.bindAttribLocation(R,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function L(X){if(o.debug.checkShaderErrors){const j=u.getProgramInfoLog(R)||"",ut=u.getShaderInfoLog(G)||"",gt=u.getShaderInfoLog(F)||"",ft=j.trim(),k=ut.trim(),ot=gt.trim();let $=!0,Mt=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if($=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,G,F);else{const Et=Z0(u,G,"vertex"),Yt=Z0(u,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+ft+`
`+Et+`
`+Yt)}else ft!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ft):(k===""||ot==="")&&(Mt=!1);Mt&&(X.diagnostics={runnable:$,programLog:ft,vertexShader:{log:k,prefix:y},fragmentShader:{log:ot,prefix:S}})}u.deleteShader(G),u.deleteShader(F),q=new Ic(u,R),w=uR(u,R)}let q;this.getUniforms=function(){return q===void 0&&L(this),q};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=u.getProgramParameter(R,tR)),C},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=eR++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=G,this.fragmentShader=F,this}let yR=0;class MR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(n);return d.has(u)===!1&&(d.add(u),u.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new ER(n),a.set(n,s)),s}}class ER{constructor(n){this.id=yR++,this.code=n,this.usedTimes=0}}function TR(o,n,a,s,u,f,d){const h=new Zp,_=new MR,g=new Set,v=[],p=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(w){return g.add(w),w===0?"uv":`uv${w}`}function y(w,C,X,j,ut){const gt=j.fog,ft=ut.geometry,k=w.isMeshStandardMaterial?j.environment:null,ot=(w.isMeshStandardMaterial?a:n).get(w.envMap||k),$=ot&&ot.mapping===Gc?ot.image.height:null,Mt=A[w.type];w.precision!==null&&(M=u.getMaxPrecision(w.precision),M!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const Et=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Yt=Et!==void 0?Et.length:0;let le=0;ft.morphAttributes.position!==void 0&&(le=1),ft.morphAttributes.normal!==void 0&&(le=2),ft.morphAttributes.color!==void 0&&(le=3);let Te,I,ht,et;if(Mt){const _e=sa[Mt];Te=_e.vertexShader,I=_e.fragmentShader}else Te=w.vertexShader,I=w.fragmentShader,_.update(w),ht=_.getVertexShaderID(w),et=_.getFragmentShaderID(w);const rt=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Ut=ut.isInstancedMesh===!0,Ct=ut.isBatchedMesh===!0,Rt=!!w.map,Xt=!!w.matcap,O=!!ot,Oe=!!w.aoMap,oe=!!w.lightMap,Vt=!!w.bumpMap,W=!!w.normalMap,se=!!w.displacementMap,Ft=!!w.emissiveMap,de=!!w.metalnessMap,Pe=!!w.roughnessMap,qe=w.anisotropy>0,U=w.clearcoat>0,T=w.dispersion>0,it=w.iridescence>0,mt=w.sheen>0,yt=w.transmission>0,pt=qe&&!!w.anisotropyMap,Wt=U&&!!w.clearcoatMap,Ot=U&&!!w.clearcoatNormalMap,Kt=U&&!!w.clearcoatRoughnessMap,te=it&&!!w.iridescenceMap,At=it&&!!w.iridescenceThicknessMap,zt=mt&&!!w.sheenColorMap,ae=mt&&!!w.sheenRoughnessMap,Qt=!!w.specularMap,Pt=!!w.specularColorMap,pe=!!w.specularIntensityMap,H=yt&&!!w.transmissionMap,Nt=yt&&!!w.thicknessMap,Dt=!!w.gradientMap,kt=!!w.alphaMap,bt=w.alphaTest>0,xt=!!w.alphaHash,Gt=!!w.extensions;let he=Pa;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(he=o.toneMapping);const ue={shaderID:Mt,shaderType:w.type,shaderName:w.name,vertexShader:Te,fragmentShader:I,defines:w.defines,customVertexShaderID:ht,customFragmentShaderID:et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:Ct,batchingColor:Ct&&ut._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&ut.instanceColor!==null,instancingMorph:Ut&&ut.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:rt===null?o.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:yo,alphaToCoverage:!!w.alphaToCoverage,map:Rt,matcap:Xt,envMap:O,envMapMode:O&&ot.mapping,envMapCubeUVHeight:$,aoMap:Oe,lightMap:oe,bumpMap:Vt,normalMap:W,displacementMap:x&&se,emissiveMap:Ft,normalMapObjectSpace:W&&w.normalMapType===rE,normalMapTangentSpace:W&&w.normalMapType===aE,metalnessMap:de,roughnessMap:Pe,anisotropy:qe,anisotropyMap:pt,clearcoat:U,clearcoatMap:Wt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:Kt,dispersion:T,iridescence:it,iridescenceMap:te,iridescenceThicknessMap:At,sheen:mt,sheenColorMap:zt,sheenRoughnessMap:ae,specularMap:Qt,specularColorMap:Pt,specularIntensityMap:pe,transmission:yt,transmissionMap:H,thicknessMap:Nt,gradientMap:Dt,opaque:w.transparent===!1&&w.blending===mo&&w.alphaToCoverage===!1,alphaMap:kt,alphaTest:bt,alphaHash:xt,combine:w.combine,mapUv:Rt&&R(w.map.channel),aoMapUv:Oe&&R(w.aoMap.channel),lightMapUv:oe&&R(w.lightMap.channel),bumpMapUv:Vt&&R(w.bumpMap.channel),normalMapUv:W&&R(w.normalMap.channel),displacementMapUv:se&&R(w.displacementMap.channel),emissiveMapUv:Ft&&R(w.emissiveMap.channel),metalnessMapUv:de&&R(w.metalnessMap.channel),roughnessMapUv:Pe&&R(w.roughnessMap.channel),anisotropyMapUv:pt&&R(w.anisotropyMap.channel),clearcoatMapUv:Wt&&R(w.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&R(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&R(w.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&R(w.iridescenceMap.channel),iridescenceThicknessMapUv:At&&R(w.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&R(w.sheenColorMap.channel),sheenRoughnessMapUv:ae&&R(w.sheenRoughnessMap.channel),specularMapUv:Qt&&R(w.specularMap.channel),specularColorMapUv:Pt&&R(w.specularColorMap.channel),specularIntensityMapUv:pe&&R(w.specularIntensityMap.channel),transmissionMapUv:H&&R(w.transmissionMap.channel),thicknessMapUv:Nt&&R(w.thicknessMap.channel),alphaMapUv:kt&&R(w.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(W||qe),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:ut.isPoints===!0&&!!ft.attributes.uv&&(Rt||kt),fog:!!gt,useFog:w.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Tt,skinning:ut.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:Yt,morphTextureStride:le,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&X.length>0,shadowMapType:o.shadowMap.type,toneMapping:he,decodeVideoTexture:Rt&&w.map.isVideoTexture===!0&&Xe.getTransfer(w.map.colorSpace)===$e,decodeVideoTextureEmissive:Ft&&w.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(w.emissiveMap.colorSpace)===$e,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===oa,flipSided:w.side===si,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Gt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&w.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ue.vertexUv1s=g.has(1),ue.vertexUv2s=g.has(2),ue.vertexUv3s=g.has(3),g.clear(),ue}function S(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const X in w.defines)C.push(X),C.push(w.defines[X]);return w.isRawShaderMaterial===!1&&(z(C,w),P(C,w),C.push(o.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function z(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function P(w,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),w.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),w.push(h.mask)}function D(w){const C=A[w.type];let X;if(C){const j=sa[C];X=jE.clone(j.uniforms)}else X=w.uniforms;return X}function G(w,C){let X;for(let j=0,ut=v.length;j<ut;j++){const gt=v[j];if(gt.cacheKey===C){X=gt,++X.usedTimes;break}}return X===void 0&&(X=new SR(o,C,w,f),v.push(X)),X}function F(w){if(--w.usedTimes===0){const C=v.indexOf(w);v[C]=v[v.length-1],v.pop(),w.destroy()}}function L(w){_.remove(w)}function q(){_.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:D,acquireProgram:G,releaseProgram:F,releaseShaderCache:L,programs:v,dispose:q}}function bR(){let o=new WeakMap;function n(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,_){o.get(d)[h]=_}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function AR(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function $0(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function tx(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function d(p,x,M,A,R,y){let S=o[n];return S===void 0?(S={id:p.id,object:p,geometry:x,material:M,groupOrder:A,renderOrder:p.renderOrder,z:R,group:y},o[n]=S):(S.id=p.id,S.object=p,S.geometry=x,S.material=M,S.groupOrder=A,S.renderOrder=p.renderOrder,S.z=R,S.group=y),n++,S}function h(p,x,M,A,R,y){const S=d(p,x,M,A,R,y);M.transmission>0?s.push(S):M.transparent===!0?u.push(S):a.push(S)}function _(p,x,M,A,R,y){const S=d(p,x,M,A,R,y);M.transmission>0?s.unshift(S):M.transparent===!0?u.unshift(S):a.unshift(S)}function g(p,x){a.length>1&&a.sort(p||AR),s.length>1&&s.sort(x||$0),u.length>1&&u.sort(x||$0)}function v(){for(let p=n,x=o.length;p<x;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:h,unshift:_,finish:v,sort:g}}function RR(){let o=new WeakMap;function n(s,u){const f=o.get(s);let d;return f===void 0?(d=new tx,o.set(s,[d])):u>=f.length?(d=new tx,f.push(d)):d=f[u],d}function a(){o=new WeakMap}return{get:n,dispose:a}}function CR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new lt,color:new tn};break;case"SpotLight":a={position:new lt,direction:new lt,color:new tn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new lt,color:new tn,distance:0,decay:0};break;case"HemisphereLight":a={direction:new lt,skyColor:new tn,groundColor:new tn};break;case"RectAreaLight":a={color:new tn,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return o[n.id]=a,a}}}function wR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let DR=0;function UR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function NR(o){const n=new CR,a=wR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new lt);const u=new lt,f=new Sn,d=new Sn;function h(g){let v=0,p=0,x=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let M=0,A=0,R=0,y=0,S=0,z=0,P=0,D=0,G=0,F=0,L=0;g.sort(UR);for(let w=0,C=g.length;w<C;w++){const X=g[w],j=X.color,ut=X.intensity,gt=X.distance,ft=X.shadow&&X.shadow.map?X.shadow.map.texture:null;if(X.isAmbientLight)v+=j.r*ut,p+=j.g*ut,x+=j.b*ut;else if(X.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(X.sh.coefficients[k],ut);L++}else if(X.isDirectionalLight){const k=n.get(X);if(k.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const ot=X.shadow,$=a.get(X);$.shadowIntensity=ot.intensity,$.shadowBias=ot.bias,$.shadowNormalBias=ot.normalBias,$.shadowRadius=ot.radius,$.shadowMapSize=ot.mapSize,s.directionalShadow[M]=$,s.directionalShadowMap[M]=ft,s.directionalShadowMatrix[M]=X.shadow.matrix,z++}s.directional[M]=k,M++}else if(X.isSpotLight){const k=n.get(X);k.position.setFromMatrixPosition(X.matrixWorld),k.color.copy(j).multiplyScalar(ut),k.distance=gt,k.coneCos=Math.cos(X.angle),k.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),k.decay=X.decay,s.spot[R]=k;const ot=X.shadow;if(X.map&&(s.spotLightMap[G]=X.map,G++,ot.updateMatrices(X),X.castShadow&&F++),s.spotLightMatrix[R]=ot.matrix,X.castShadow){const $=a.get(X);$.shadowIntensity=ot.intensity,$.shadowBias=ot.bias,$.shadowNormalBias=ot.normalBias,$.shadowRadius=ot.radius,$.shadowMapSize=ot.mapSize,s.spotShadow[R]=$,s.spotShadowMap[R]=ft,D++}R++}else if(X.isRectAreaLight){const k=n.get(X);k.color.copy(j).multiplyScalar(ut),k.halfWidth.set(X.width*.5,0,0),k.halfHeight.set(0,X.height*.5,0),s.rectArea[y]=k,y++}else if(X.isPointLight){const k=n.get(X);if(k.color.copy(X.color).multiplyScalar(X.intensity),k.distance=X.distance,k.decay=X.decay,X.castShadow){const ot=X.shadow,$=a.get(X);$.shadowIntensity=ot.intensity,$.shadowBias=ot.bias,$.shadowNormalBias=ot.normalBias,$.shadowRadius=ot.radius,$.shadowMapSize=ot.mapSize,$.shadowCameraNear=ot.camera.near,$.shadowCameraFar=ot.camera.far,s.pointShadow[A]=$,s.pointShadowMap[A]=ft,s.pointShadowMatrix[A]=X.shadow.matrix,P++}s.point[A]=k,A++}else if(X.isHemisphereLight){const k=n.get(X);k.skyColor.copy(X.color).multiplyScalar(ut),k.groundColor.copy(X.groundColor).multiplyScalar(ut),s.hemi[S]=k,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Bt.LTC_FLOAT_1,s.rectAreaLTC2=Bt.LTC_FLOAT_2):(s.rectAreaLTC1=Bt.LTC_HALF_1,s.rectAreaLTC2=Bt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=x;const q=s.hash;(q.directionalLength!==M||q.pointLength!==A||q.spotLength!==R||q.rectAreaLength!==y||q.hemiLength!==S||q.numDirectionalShadows!==z||q.numPointShadows!==P||q.numSpotShadows!==D||q.numSpotMaps!==G||q.numLightProbes!==L)&&(s.directional.length=M,s.spot.length=R,s.rectArea.length=y,s.point.length=A,s.hemi.length=S,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=z,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=D+G-F,s.spotLightMap.length=G,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=L,q.directionalLength=M,q.pointLength=A,q.spotLength=R,q.rectAreaLength=y,q.hemiLength=S,q.numDirectionalShadows=z,q.numPointShadows=P,q.numSpotShadows=D,q.numSpotMaps=G,q.numLightProbes=L,s.version=DR++)}function _(g,v){let p=0,x=0,M=0,A=0,R=0;const y=v.matrixWorldInverse;for(let S=0,z=g.length;S<z;S++){const P=g[S];if(P.isDirectionalLight){const D=s.directional[p];D.direction.setFromMatrixPosition(P.matrixWorld),u.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),p++}else if(P.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(P.matrixWorld),u.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),M++}else if(P.isRectAreaLight){const D=s.rectArea[A];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(y),d.identity(),f.copy(P.matrixWorld),f.premultiply(y),d.extractRotation(f),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),A++}else if(P.isPointLight){const D=s.point[x];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(y),x++}else if(P.isHemisphereLight){const D=s.hemi[R];D.direction.setFromMatrixPosition(P.matrixWorld),D.direction.transformDirection(y),R++}}}return{setup:h,setupView:_,state:s}}function ex(o){const n=new NR(o),a=[],s=[];function u(v){g.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function d(v){s.push(v)}function h(){n.setup(a)}function _(v){n.setupView(a,v)}const g={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:g,setupLights:h,setupLightsView:_,pushLight:f,pushShadow:d}}function LR(o){let n=new WeakMap;function a(u,f=0){const d=n.get(u);let h;return d===void 0?(h=new ex(o),n.set(u,[h])):f>=d.length?(h=new ex(o),d.push(h)):h=d[f],h}function s(){n=new WeakMap}return{get:a,dispose:s}}const OR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zR=`uniform sampler2D shadow_pass;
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
}`;function PR(o,n,a){let s=new Cx;const u=new Ge,f=new Ge,d=new sn,h=new oT({depthPacking:iE}),_=new lT,g={},v=a.maxTextureSize,p={[Mr]:si,[si]:Mr,[oa]:oa},x=new ca({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:OR,fragmentShader:zR}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const A=new ls;A.setAttribute("position",new ua(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new ji(A,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sx;let S=this.type;this.render=function(F,L,q){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;const w=o.getRenderTarget(),C=o.getActiveCubeFace(),X=o.getActiveMipmapLevel(),j=o.state;j.setBlending(yr),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const ut=S!==La&&this.type===La,gt=S===La&&this.type!==La;for(let ft=0,k=F.length;ft<k;ft++){const ot=F[ft],$=ot.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;u.copy($.mapSize);const Mt=$.getFrameExtents();if(u.multiply(Mt),f.copy($.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/Mt.x),u.x=f.x*Mt.x,$.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/Mt.y),u.y=f.y*Mt.y,$.mapSize.y=f.y)),$.map===null||ut===!0||gt===!0){const Yt=this.type!==La?{minFilter:xi,magFilter:xi}:{};$.map!==null&&$.map.dispose(),$.map=new Er(u.x,u.y,Yt),$.map.texture.name=ot.name+".shadowMap",$.camera.updateProjectionMatrix()}o.setRenderTarget($.map),o.clear();const Et=$.getViewportCount();for(let Yt=0;Yt<Et;Yt++){const le=$.getViewport(Yt);d.set(f.x*le.x,f.y*le.y,f.x*le.z,f.y*le.w),j.viewport(d),$.updateMatrices(ot,Yt),s=$.getFrustum(),D(L,q,$.camera,ot,this.type)}$.isPointLightShadow!==!0&&this.type===La&&z($,q),$.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(w,C,X)};function z(F,L){const q=n.update(R);x.defines.VSM_SAMPLES!==F.blurSamples&&(x.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Er(u.x,u.y)),x.uniforms.shadow_pass.value=F.map.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(L,null,q,x,R,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(L,null,q,M,R,null)}function P(F,L,q,w){let C=null;const X=q.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(X!==void 0)C=X;else if(C=q.isPointLight===!0?_:h,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const j=C.uuid,ut=L.uuid;let gt=g[j];gt===void 0&&(gt={},g[j]=gt);let ft=gt[ut];ft===void 0&&(ft=C.clone(),gt[ut]=ft,L.addEventListener("dispose",G)),C=ft}if(C.visible=L.visible,C.wireframe=L.wireframe,w===La?C.side=L.shadowSide!==null?L.shadowSide:L.side:C.side=L.shadowSide!==null?L.shadowSide:p[L.side],C.alphaMap=L.alphaMap,C.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,C.map=L.map,C.clipShadows=L.clipShadows,C.clippingPlanes=L.clippingPlanes,C.clipIntersection=L.clipIntersection,C.displacementMap=L.displacementMap,C.displacementScale=L.displacementScale,C.displacementBias=L.displacementBias,C.wireframeLinewidth=L.wireframeLinewidth,C.linewidth=L.linewidth,q.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const j=o.properties.get(C);j.light=q}return C}function D(F,L,q,w,C){if(F.visible===!1)return;if(F.layers.test(L.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===La)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,F.matrixWorld);const ut=n.update(F),gt=F.material;if(Array.isArray(gt)){const ft=ut.groups;for(let k=0,ot=ft.length;k<ot;k++){const $=ft[k],Mt=gt[$.materialIndex];if(Mt&&Mt.visible){const Et=P(F,Mt,w,C);F.onBeforeShadow(o,F,L,q,ut,Et,$),o.renderBufferDirect(q,null,ut,Et,F,$),F.onAfterShadow(o,F,L,q,ut,Et,$)}}}else if(gt.visible){const ft=P(F,gt,w,C);F.onBeforeShadow(o,F,L,q,ut,ft,null),o.renderBufferDirect(q,null,ut,ft,F,null),F.onAfterShadow(o,F,L,q,ut,ft,null)}}const j=F.children;for(let ut=0,gt=j.length;ut<gt;ut++)D(j[ut],L,q,w,C)}function G(F){F.target.removeEventListener("dispose",G);for(const q in g){const w=g[q],C=F.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}const IR={[Kh]:Qh,[Jh]:ep,[$h]:np,[vo]:tp,[Qh]:Kh,[ep]:Jh,[np]:$h,[tp]:vo};function BR(o,n){function a(){let H=!1;const Nt=new sn;let Dt=null;const kt=new sn(0,0,0,0);return{setMask:function(bt){Dt!==bt&&!H&&(o.colorMask(bt,bt,bt,bt),Dt=bt)},setLocked:function(bt){H=bt},setClear:function(bt,xt,Gt,he,ue){ue===!0&&(bt*=he,xt*=he,Gt*=he),Nt.set(bt,xt,Gt,he),kt.equals(Nt)===!1&&(o.clearColor(bt,xt,Gt,he),kt.copy(Nt))},reset:function(){H=!1,Dt=null,kt.set(-1,0,0,0)}}}function s(){let H=!1,Nt=!1,Dt=null,kt=null,bt=null;return{setReversed:function(xt){if(Nt!==xt){const Gt=n.get("EXT_clip_control");xt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Nt=xt;const he=bt;bt=null,this.setClear(he)}},getReversed:function(){return Nt},setTest:function(xt){xt?rt(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(xt){Dt!==xt&&!H&&(o.depthMask(xt),Dt=xt)},setFunc:function(xt){if(Nt&&(xt=IR[xt]),kt!==xt){switch(xt){case Kh:o.depthFunc(o.NEVER);break;case Qh:o.depthFunc(o.ALWAYS);break;case Jh:o.depthFunc(o.LESS);break;case vo:o.depthFunc(o.LEQUAL);break;case $h:o.depthFunc(o.EQUAL);break;case tp:o.depthFunc(o.GEQUAL);break;case ep:o.depthFunc(o.GREATER);break;case np:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}kt=xt}},setLocked:function(xt){H=xt},setClear:function(xt){bt!==xt&&(Nt&&(xt=1-xt),o.clearDepth(xt),bt=xt)},reset:function(){H=!1,Dt=null,kt=null,bt=null,Nt=!1}}}function u(){let H=!1,Nt=null,Dt=null,kt=null,bt=null,xt=null,Gt=null,he=null,ue=null;return{setTest:function(_e){H||(_e?rt(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(_e){Nt!==_e&&!H&&(o.stencilMask(_e),Nt=_e)},setFunc:function(_e,en,ee){(Dt!==_e||kt!==en||bt!==ee)&&(o.stencilFunc(_e,en,ee),Dt=_e,kt=en,bt=ee)},setOp:function(_e,en,ee){(xt!==_e||Gt!==en||he!==ee)&&(o.stencilOp(_e,en,ee),xt=_e,Gt=en,he=ee)},setLocked:function(_e){H=_e},setClear:function(_e){ue!==_e&&(o.clearStencil(_e),ue=_e)},reset:function(){H=!1,Nt=null,Dt=null,kt=null,bt=null,xt=null,Gt=null,he=null,ue=null}}}const f=new a,d=new s,h=new u,_=new WeakMap,g=new WeakMap;let v={},p={},x=new WeakMap,M=[],A=null,R=!1,y=null,S=null,z=null,P=null,D=null,G=null,F=null,L=new tn(0,0,0),q=0,w=!1,C=null,X=null,j=null,ut=null,gt=null;const ft=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ot=0;const $=o.getParameter(o.VERSION);$.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec($)[1]),k=ot>=1):$.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=ot>=2);let Mt=null,Et={};const Yt=o.getParameter(o.SCISSOR_BOX),le=o.getParameter(o.VIEWPORT),Te=new sn().fromArray(Yt),I=new sn().fromArray(le);function ht(H,Nt,Dt,kt){const bt=new Uint8Array(4),xt=o.createTexture();o.bindTexture(H,xt),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Gt=0;Gt<Dt;Gt++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(Nt,0,o.RGBA,1,1,kt,0,o.RGBA,o.UNSIGNED_BYTE,bt):o.texImage2D(Nt+Gt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,bt);return xt}const et={};et[o.TEXTURE_2D]=ht(o.TEXTURE_2D,o.TEXTURE_2D,1),et[o.TEXTURE_CUBE_MAP]=ht(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[o.TEXTURE_2D_ARRAY]=ht(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),et[o.TEXTURE_3D]=ht(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),rt(o.DEPTH_TEST),d.setFunc(vo),Vt(!1),W(a0),rt(o.CULL_FACE),Oe(yr);function rt(H){v[H]!==!0&&(o.enable(H),v[H]=!0)}function Tt(H){v[H]!==!1&&(o.disable(H),v[H]=!1)}function Ut(H,Nt){return p[H]!==Nt?(o.bindFramebuffer(H,Nt),p[H]=Nt,H===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Nt),H===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Nt),!0):!1}function Ct(H,Nt){let Dt=M,kt=!1;if(H){Dt=x.get(Nt),Dt===void 0&&(Dt=[],x.set(Nt,Dt));const bt=H.textures;if(Dt.length!==bt.length||Dt[0]!==o.COLOR_ATTACHMENT0){for(let xt=0,Gt=bt.length;xt<Gt;xt++)Dt[xt]=o.COLOR_ATTACHMENT0+xt;Dt.length=bt.length,kt=!0}}else Dt[0]!==o.BACK&&(Dt[0]=o.BACK,kt=!0);kt&&o.drawBuffers(Dt)}function Rt(H){return A!==H?(o.useProgram(H),A=H,!0):!1}const Xt={[is]:o.FUNC_ADD,[wM]:o.FUNC_SUBTRACT,[DM]:o.FUNC_REVERSE_SUBTRACT};Xt[UM]=o.MIN,Xt[NM]=o.MAX;const O={[LM]:o.ZERO,[OM]:o.ONE,[zM]:o.SRC_COLOR,[Zh]:o.SRC_ALPHA,[VM]:o.SRC_ALPHA_SATURATE,[FM]:o.DST_COLOR,[IM]:o.DST_ALPHA,[PM]:o.ONE_MINUS_SRC_COLOR,[jh]:o.ONE_MINUS_SRC_ALPHA,[HM]:o.ONE_MINUS_DST_COLOR,[BM]:o.ONE_MINUS_DST_ALPHA,[GM]:o.CONSTANT_COLOR,[XM]:o.ONE_MINUS_CONSTANT_COLOR,[kM]:o.CONSTANT_ALPHA,[qM]:o.ONE_MINUS_CONSTANT_ALPHA};function Oe(H,Nt,Dt,kt,bt,xt,Gt,he,ue,_e){if(H===yr){R===!0&&(Tt(o.BLEND),R=!1);return}if(R===!1&&(rt(o.BLEND),R=!0),H!==CM){if(H!==y||_e!==w){if((S!==is||D!==is)&&(o.blendEquation(o.FUNC_ADD),S=is,D=is),_e)switch(H){case mo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case r0:o.blendFunc(o.ONE,o.ONE);break;case s0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case o0:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case mo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case r0:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case s0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case o0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}z=null,P=null,G=null,F=null,L.set(0,0,0),q=0,y=H,w=_e}return}bt=bt||Nt,xt=xt||Dt,Gt=Gt||kt,(Nt!==S||bt!==D)&&(o.blendEquationSeparate(Xt[Nt],Xt[bt]),S=Nt,D=bt),(Dt!==z||kt!==P||xt!==G||Gt!==F)&&(o.blendFuncSeparate(O[Dt],O[kt],O[xt],O[Gt]),z=Dt,P=kt,G=xt,F=Gt),(he.equals(L)===!1||ue!==q)&&(o.blendColor(he.r,he.g,he.b,ue),L.copy(he),q=ue),y=H,w=!1}function oe(H,Nt){H.side===oa?Tt(o.CULL_FACE):rt(o.CULL_FACE);let Dt=H.side===si;Nt&&(Dt=!Dt),Vt(Dt),H.blending===mo&&H.transparent===!1?Oe(yr):Oe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),d.setFunc(H.depthFunc),d.setTest(H.depthTest),d.setMask(H.depthWrite),f.setMask(H.colorWrite);const kt=H.stencilWrite;h.setTest(kt),kt&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ft(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?rt(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(H){C!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),C=H)}function W(H){H!==bM?(rt(o.CULL_FACE),H!==X&&(H===a0?o.cullFace(o.BACK):H===AM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),X=H}function se(H){H!==j&&(k&&o.lineWidth(H),j=H)}function Ft(H,Nt,Dt){H?(rt(o.POLYGON_OFFSET_FILL),(ut!==Nt||gt!==Dt)&&(o.polygonOffset(Nt,Dt),ut=Nt,gt=Dt)):Tt(o.POLYGON_OFFSET_FILL)}function de(H){H?rt(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function Pe(H){H===void 0&&(H=o.TEXTURE0+ft-1),Mt!==H&&(o.activeTexture(H),Mt=H)}function qe(H,Nt,Dt){Dt===void 0&&(Mt===null?Dt=o.TEXTURE0+ft-1:Dt=Mt);let kt=Et[Dt];kt===void 0&&(kt={type:void 0,texture:void 0},Et[Dt]=kt),(kt.type!==H||kt.texture!==Nt)&&(Mt!==Dt&&(o.activeTexture(Dt),Mt=Dt),o.bindTexture(H,Nt||et[H]),kt.type=H,kt.texture=Nt)}function U(){const H=Et[Mt];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{o.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{o.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{o.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{o.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Wt(){try{o.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ot(){try{o.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Kt(){try{o.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{o.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(){try{o.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(H){Te.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),Te.copy(H))}function ae(H){I.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),I.copy(H))}function Qt(H,Nt){let Dt=g.get(Nt);Dt===void 0&&(Dt=new WeakMap,g.set(Nt,Dt));let kt=Dt.get(H);kt===void 0&&(kt=o.getUniformBlockIndex(Nt,H.name),Dt.set(H,kt))}function Pt(H,Nt){const kt=g.get(Nt).get(H);_.get(Nt)!==kt&&(o.uniformBlockBinding(Nt,kt,H.__bindingPointIndex),_.set(Nt,kt))}function pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},Mt=null,Et={},p={},x=new WeakMap,M=[],A=null,R=!1,y=null,S=null,z=null,P=null,D=null,G=null,F=null,L=new tn(0,0,0),q=0,w=!1,C=null,X=null,j=null,ut=null,gt=null,Te.set(0,0,o.canvas.width,o.canvas.height),I.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:rt,disable:Tt,bindFramebuffer:Ut,drawBuffers:Ct,useProgram:Rt,setBlending:Oe,setMaterial:oe,setFlipSided:Vt,setCullFace:W,setLineWidth:se,setPolygonOffset:Ft,setScissorTest:de,activeTexture:Pe,bindTexture:qe,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:it,texImage2D:te,texImage3D:At,updateUBOMapping:Qt,uniformBlockBinding:Pt,texStorage2D:Ot,texStorage3D:Kt,texSubImage2D:mt,texSubImage3D:yt,compressedTexSubImage2D:pt,compressedTexSubImage3D:Wt,scissor:zt,viewport:ae,reset:pe}}function FR(o,n,a,s,u,f,d){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Ge,v=new WeakMap;let p;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(U,T){return M?new OffscreenCanvas(U,T):Vc("canvas")}function R(U,T,it){let mt=1;const yt=qe(U);if((yt.width>it||yt.height>it)&&(mt=it/Math.max(yt.width,yt.height)),mt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const pt=Math.floor(mt*yt.width),Wt=Math.floor(mt*yt.height);p===void 0&&(p=A(pt,Wt));const Ot=T?A(pt,Wt):p;return Ot.width=pt,Ot.height=Wt,Ot.getContext("2d").drawImage(U,0,0,pt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+pt+"x"+Wt+")."),Ot}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),U;return U}function y(U){return U.generateMipmaps}function S(U){o.generateMipmap(U)}function z(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(U,T,it,mt,yt=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let pt=T;if(T===o.RED&&(it===o.FLOAT&&(pt=o.R32F),it===o.HALF_FLOAT&&(pt=o.R16F),it===o.UNSIGNED_BYTE&&(pt=o.R8)),T===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.R8UI),it===o.UNSIGNED_SHORT&&(pt=o.R16UI),it===o.UNSIGNED_INT&&(pt=o.R32UI),it===o.BYTE&&(pt=o.R8I),it===o.SHORT&&(pt=o.R16I),it===o.INT&&(pt=o.R32I)),T===o.RG&&(it===o.FLOAT&&(pt=o.RG32F),it===o.HALF_FLOAT&&(pt=o.RG16F),it===o.UNSIGNED_BYTE&&(pt=o.RG8)),T===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RG8UI),it===o.UNSIGNED_SHORT&&(pt=o.RG16UI),it===o.UNSIGNED_INT&&(pt=o.RG32UI),it===o.BYTE&&(pt=o.RG8I),it===o.SHORT&&(pt=o.RG16I),it===o.INT&&(pt=o.RG32I)),T===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),it===o.UNSIGNED_INT&&(pt=o.RGB32UI),it===o.BYTE&&(pt=o.RGB8I),it===o.SHORT&&(pt=o.RGB16I),it===o.INT&&(pt=o.RGB32I)),T===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),it===o.UNSIGNED_INT&&(pt=o.RGBA32UI),it===o.BYTE&&(pt=o.RGBA8I),it===o.SHORT&&(pt=o.RGBA16I),it===o.INT&&(pt=o.RGBA32I)),T===o.RGB&&(it===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),it===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),T===o.RGBA){const Wt=yt?Fc:Xe.getTransfer(mt);it===o.FLOAT&&(pt=o.RGBA32F),it===o.HALF_FLOAT&&(pt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(pt=Wt===$e?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&n.get("EXT_color_buffer_float"),pt}function D(U,T){let it;return U?T===null||T===os||T===Ol?it=o.DEPTH24_STENCIL8:T===za?it=o.DEPTH32F_STENCIL8:T===Ll&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===os||T===Ol?it=o.DEPTH_COMPONENT24:T===za?it=o.DEPTH_COMPONENT32F:T===Ll&&(it=o.DEPTH_COMPONENT16),it}function G(U,T){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==xi&&U.minFilter!==vi?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function F(U){const T=U.target;T.removeEventListener("dispose",F),q(T),T.isVideoTexture&&v.delete(T)}function L(U){const T=U.target;T.removeEventListener("dispose",L),C(T)}function q(U){const T=s.get(U);if(T.__webglInit===void 0)return;const it=U.source,mt=x.get(it);if(mt){const yt=mt[T.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&w(U),Object.keys(mt).length===0&&x.delete(it)}s.remove(U)}function w(U){const T=s.get(U);o.deleteTexture(T.__webglTexture);const it=U.source,mt=x.get(it);delete mt[T.__cacheKey],d.memory.textures--}function C(U){const T=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let yt=0;yt<T.__webglFramebuffer[mt].length;yt++)o.deleteFramebuffer(T.__webglFramebuffer[mt][yt]);else o.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)o.deleteFramebuffer(T.__webglFramebuffer[mt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const it=U.textures;for(let mt=0,yt=it.length;mt<yt;mt++){const pt=s.get(it[mt]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),d.memory.textures--),s.remove(it[mt])}s.remove(U)}let X=0;function j(){X=0}function ut(){const U=X;return U>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+u.maxTextures),X+=1,U}function gt(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function ft(U,T){const it=s.get(U);if(U.isVideoTexture&&de(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&it.__version!==U.version){const mt=U.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(it,U,T);return}}else U.isExternalTexture&&(it.__webglTexture=U.sourceTexture?U.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+T)}function k(U,T){const it=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&it.__version!==U.version){et(it,U,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+T)}function ot(U,T){const it=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&it.__version!==U.version){et(it,U,T);return}a.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+T)}function $(U,T){const it=s.get(U);if(U.version>0&&it.__version!==U.version){rt(it,U,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+T)}const Mt={[rp]:o.REPEAT,[rs]:o.CLAMP_TO_EDGE,[sp]:o.MIRRORED_REPEAT},Et={[xi]:o.NEAREST,[eE]:o.NEAREST_MIPMAP_NEAREST,[cc]:o.NEAREST_MIPMAP_LINEAR,[vi]:o.LINEAR,[xh]:o.LINEAR_MIPMAP_NEAREST,[Sr]:o.LINEAR_MIPMAP_LINEAR},Yt={[sE]:o.NEVER,[dE]:o.ALWAYS,[oE]:o.LESS,[_x]:o.LEQUAL,[lE]:o.EQUAL,[fE]:o.GEQUAL,[uE]:o.GREATER,[cE]:o.NOTEQUAL};function le(U,T){if(T.type===za&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===vi||T.magFilter===xh||T.magFilter===cc||T.magFilter===Sr||T.minFilter===vi||T.minFilter===xh||T.minFilter===cc||T.minFilter===Sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,Mt[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,Mt[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,Mt[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,Et[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,Et[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Yt[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xi||T.minFilter!==cc&&T.minFilter!==Sr||T.type===za&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const it=n.get("EXT_texture_filter_anisotropic");o.texParameterf(U,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Te(U,T){let it=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",F));const mt=T.source;let yt=x.get(mt);yt===void 0&&(yt={},x.set(mt,yt));const pt=gt(T);if(pt!==U.__cacheKey){yt[pt]===void 0&&(yt[pt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,it=!0),yt[pt].usedTimes++;const Wt=yt[U.__cacheKey];Wt!==void 0&&(yt[U.__cacheKey].usedTimes--,Wt.usedTimes===0&&w(T)),U.__cacheKey=pt,U.__webglTexture=yt[pt].texture}return it}function I(U,T,it){return Math.floor(Math.floor(U/it)/T)}function ht(U,T,it,mt){const pt=U.updateRanges;if(pt.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,it,mt,T.data);else{pt.sort((At,zt)=>At.start-zt.start);let Wt=0;for(let At=1;At<pt.length;At++){const zt=pt[Wt],ae=pt[At],Qt=zt.start+zt.count,Pt=I(ae.start,T.width,4),pe=I(zt.start,T.width,4);ae.start<=Qt+1&&Pt===pe&&I(ae.start+ae.count-1,T.width,4)===Pt?zt.count=Math.max(zt.count,ae.start+ae.count-zt.start):(++Wt,pt[Wt]=ae)}pt.length=Wt+1;const Ot=o.getParameter(o.UNPACK_ROW_LENGTH),Kt=o.getParameter(o.UNPACK_SKIP_PIXELS),te=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let At=0,zt=pt.length;At<zt;At++){const ae=pt[At],Qt=Math.floor(ae.start/4),Pt=Math.ceil(ae.count/4),pe=Qt%T.width,H=Math.floor(Qt/T.width),Nt=Pt,Dt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,pe),o.pixelStorei(o.UNPACK_SKIP_ROWS,H),a.texSubImage2D(o.TEXTURE_2D,0,pe,H,Nt,Dt,it,mt,T.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ot),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,te)}}function et(U,T,it){let mt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=o.TEXTURE_3D);const yt=Te(U,T),pt=T.source;a.bindTexture(mt,U.__webglTexture,o.TEXTURE0+it);const Wt=s.get(pt);if(pt.version!==Wt.__version||yt===!0){a.activeTexture(o.TEXTURE0+it);const Ot=Xe.getPrimaries(Xe.workingColorSpace),Kt=T.colorSpace===Oa?null:Xe.getPrimaries(T.colorSpace),te=T.colorSpace===Oa||Ot===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let At=R(T.image,!1,u.maxTextureSize);At=Pe(T,At);const zt=f.convert(T.format,T.colorSpace),ae=f.convert(T.type);let Qt=P(T.internalFormat,zt,ae,T.colorSpace,T.isVideoTexture);le(mt,T);let Pt;const pe=T.mipmaps,H=T.isVideoTexture!==!0,Nt=Wt.__version===void 0||yt===!0,Dt=pt.dataReady,kt=G(T,At);if(T.isDepthTexture)Qt=D(T.format===Pl,T.type),Nt&&(H?a.texStorage2D(o.TEXTURE_2D,1,Qt,At.width,At.height):a.texImage2D(o.TEXTURE_2D,0,Qt,At.width,At.height,0,zt,ae,null));else if(T.isDataTexture)if(pe.length>0){H&&Nt&&a.texStorage2D(o.TEXTURE_2D,kt,Qt,pe[0].width,pe[0].height);for(let bt=0,xt=pe.length;bt<xt;bt++)Pt=pe[bt],H?Dt&&a.texSubImage2D(o.TEXTURE_2D,bt,0,0,Pt.width,Pt.height,zt,ae,Pt.data):a.texImage2D(o.TEXTURE_2D,bt,Qt,Pt.width,Pt.height,0,zt,ae,Pt.data);T.generateMipmaps=!1}else H?(Nt&&a.texStorage2D(o.TEXTURE_2D,kt,Qt,At.width,At.height),Dt&&ht(T,At,zt,ae)):a.texImage2D(o.TEXTURE_2D,0,Qt,At.width,At.height,0,zt,ae,At.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){H&&Nt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Qt,pe[0].width,pe[0].height,At.depth);for(let bt=0,xt=pe.length;bt<xt;bt++)if(Pt=pe[bt],T.format!==Zi)if(zt!==null)if(H){if(Dt)if(T.layerUpdates.size>0){const Gt=U0(Pt.width,Pt.height,T.format,T.type);for(const he of T.layerUpdates){const ue=Pt.data.subarray(he*Gt/Pt.data.BYTES_PER_ELEMENT,(he+1)*Gt/Pt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,he,Pt.width,Pt.height,1,zt,ue)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Pt.width,Pt.height,At.depth,zt,Pt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,bt,Qt,Pt.width,Pt.height,At.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Dt&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Pt.width,Pt.height,At.depth,zt,ae,Pt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,bt,Qt,Pt.width,Pt.height,At.depth,0,zt,ae,Pt.data)}else{H&&Nt&&a.texStorage2D(o.TEXTURE_2D,kt,Qt,pe[0].width,pe[0].height);for(let bt=0,xt=pe.length;bt<xt;bt++)Pt=pe[bt],T.format!==Zi?zt!==null?H?Dt&&a.compressedTexSubImage2D(o.TEXTURE_2D,bt,0,0,Pt.width,Pt.height,zt,Pt.data):a.compressedTexImage2D(o.TEXTURE_2D,bt,Qt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Dt&&a.texSubImage2D(o.TEXTURE_2D,bt,0,0,Pt.width,Pt.height,zt,ae,Pt.data):a.texImage2D(o.TEXTURE_2D,bt,Qt,Pt.width,Pt.height,0,zt,ae,Pt.data)}else if(T.isDataArrayTexture)if(H){if(Nt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Qt,At.width,At.height,At.depth),Dt)if(T.layerUpdates.size>0){const bt=U0(At.width,At.height,T.format,T.type);for(const xt of T.layerUpdates){const Gt=At.data.subarray(xt*bt/At.data.BYTES_PER_ELEMENT,(xt+1)*bt/At.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,At.width,At.height,1,zt,ae,Gt)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,zt,ae,At.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Qt,At.width,At.height,At.depth,0,zt,ae,At.data);else if(T.isData3DTexture)H?(Nt&&a.texStorage3D(o.TEXTURE_3D,kt,Qt,At.width,At.height,At.depth),Dt&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,zt,ae,At.data)):a.texImage3D(o.TEXTURE_3D,0,Qt,At.width,At.height,At.depth,0,zt,ae,At.data);else if(T.isFramebufferTexture){if(Nt)if(H)a.texStorage2D(o.TEXTURE_2D,kt,Qt,At.width,At.height);else{let bt=At.width,xt=At.height;for(let Gt=0;Gt<kt;Gt++)a.texImage2D(o.TEXTURE_2D,Gt,Qt,bt,xt,0,zt,ae,null),bt>>=1,xt>>=1}}else if(pe.length>0){if(H&&Nt){const bt=qe(pe[0]);a.texStorage2D(o.TEXTURE_2D,kt,Qt,bt.width,bt.height)}for(let bt=0,xt=pe.length;bt<xt;bt++)Pt=pe[bt],H?Dt&&a.texSubImage2D(o.TEXTURE_2D,bt,0,0,zt,ae,Pt):a.texImage2D(o.TEXTURE_2D,bt,Qt,zt,ae,Pt);T.generateMipmaps=!1}else if(H){if(Nt){const bt=qe(At);a.texStorage2D(o.TEXTURE_2D,kt,Qt,bt.width,bt.height)}Dt&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,zt,ae,At)}else a.texImage2D(o.TEXTURE_2D,0,Qt,zt,ae,At);y(T)&&S(mt),Wt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function rt(U,T,it){if(T.image.length!==6)return;const mt=Te(U,T),yt=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+it);const pt=s.get(yt);if(yt.version!==pt.__version||mt===!0){a.activeTexture(o.TEXTURE0+it);const Wt=Xe.getPrimaries(Xe.workingColorSpace),Ot=T.colorSpace===Oa?null:Xe.getPrimaries(T.colorSpace),Kt=T.colorSpace===Oa||Wt===Ot?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const te=T.isCompressedTexture||T.image[0].isCompressedTexture,At=T.image[0]&&T.image[0].isDataTexture,zt=[];for(let xt=0;xt<6;xt++)!te&&!At?zt[xt]=R(T.image[xt],!0,u.maxCubemapSize):zt[xt]=At?T.image[xt].image:T.image[xt],zt[xt]=Pe(T,zt[xt]);const ae=zt[0],Qt=f.convert(T.format,T.colorSpace),Pt=f.convert(T.type),pe=P(T.internalFormat,Qt,Pt,T.colorSpace),H=T.isVideoTexture!==!0,Nt=pt.__version===void 0||mt===!0,Dt=yt.dataReady;let kt=G(T,ae);le(o.TEXTURE_CUBE_MAP,T);let bt;if(te){H&&Nt&&a.texStorage2D(o.TEXTURE_CUBE_MAP,kt,pe,ae.width,ae.height);for(let xt=0;xt<6;xt++){bt=zt[xt].mipmaps;for(let Gt=0;Gt<bt.length;Gt++){const he=bt[Gt];T.format!==Zi?Qt!==null?H?Dt&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt,0,0,he.width,he.height,Qt,he.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt,pe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt,0,0,he.width,he.height,Qt,Pt,he.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt,pe,he.width,he.height,0,Qt,Pt,he.data)}}}else{if(bt=T.mipmaps,H&&Nt){bt.length>0&&kt++;const xt=qe(zt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,kt,pe,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(At){H?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,zt[xt].width,zt[xt].height,Qt,Pt,zt[xt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pe,zt[xt].width,zt[xt].height,0,Qt,Pt,zt[xt].data);for(let Gt=0;Gt<bt.length;Gt++){const ue=bt[Gt].image[xt].image;H?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt+1,0,0,ue.width,ue.height,Qt,Pt,ue.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt+1,pe,ue.width,ue.height,0,Qt,Pt,ue.data)}}else{H?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Qt,Pt,zt[xt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pe,Qt,Pt,zt[xt]);for(let Gt=0;Gt<bt.length;Gt++){const he=bt[Gt];H?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt+1,0,0,Qt,Pt,he.image[xt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt+1,pe,Qt,Pt,he.image[xt])}}}y(T)&&S(o.TEXTURE_CUBE_MAP),pt.__version=yt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Tt(U,T,it,mt,yt,pt){const Wt=f.convert(it.format,it.colorSpace),Ot=f.convert(it.type),Kt=P(it.internalFormat,Wt,Ot,it.colorSpace),te=s.get(T),At=s.get(it);if(At.__renderTarget=T,!te.__hasExternalTextures){const zt=Math.max(1,T.width>>pt),ae=Math.max(1,T.height>>pt);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?a.texImage3D(yt,pt,Kt,zt,ae,T.depth,0,Wt,Ot,null):a.texImage2D(yt,pt,Kt,zt,ae,0,Wt,Ot,null)}a.bindFramebuffer(o.FRAMEBUFFER,U),Ft(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,yt,At.__webglTexture,0,se(T)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,yt,At.__webglTexture,pt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ut(U,T,it){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const mt=T.depthTexture,yt=mt&&mt.isDepthTexture?mt.type:null,pt=D(T.stencilBuffer,yt),Wt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=se(T);Ft(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot,pt,T.width,T.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot,pt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,pt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Wt,o.RENDERBUFFER,U)}else{const mt=T.textures;for(let yt=0;yt<mt.length;yt++){const pt=mt[yt],Wt=f.convert(pt.format,pt.colorSpace),Ot=f.convert(pt.type),Kt=P(pt.internalFormat,Wt,Ot,pt.colorSpace),te=se(T);it&&Ft(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Kt,T.width,T.height):Ft(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,te,Kt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Kt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(T.depthTexture);mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ft(T.depthTexture,0);const yt=mt.__webglTexture,pt=se(T);if(T.depthTexture.format===zl)Ft(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(T.depthTexture.format===Pl)Ft(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Rt(U){const T=s.get(U),it=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const mt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){const yt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",yt)};mt.addEventListener("dispose",yt),T.__depthDisposeCallback=yt}T.__boundDepthTexture=mt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");const mt=U.texture.mipmaps;mt&&mt.length>0?Ct(T.__webglFramebuffer[0],U):Ct(T.__webglFramebuffer,U)}else if(it){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=o.createRenderbuffer(),Ut(T.__webglDepthbuffer[mt],U,!1);else{const yt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,pt)}}else{const mt=U.texture.mipmaps;if(mt&&mt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Ut(T.__webglDepthbuffer,U,!1);else{const yt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,pt)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Xt(U,T,it){const mt=s.get(U);T!==void 0&&Tt(mt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&Rt(U)}function O(U){const T=U.texture,it=s.get(U),mt=s.get(T);U.addEventListener("dispose",L);const yt=U.textures,pt=U.isWebGLCubeRenderTarget===!0,Wt=yt.length>1;if(Wt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=T.version,d.memory.textures++),pt){it.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0){it.__webglFramebuffer[Ot]=[];for(let Kt=0;Kt<T.mipmaps.length;Kt++)it.__webglFramebuffer[Ot][Kt]=o.createFramebuffer()}else it.__webglFramebuffer[Ot]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ot=0;Ot<T.mipmaps.length;Ot++)it.__webglFramebuffer[Ot]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(Wt)for(let Ot=0,Kt=yt.length;Ot<Kt;Ot++){const te=s.get(yt[Ot]);te.__webglTexture===void 0&&(te.__webglTexture=o.createTexture(),d.memory.textures++)}if(U.samples>0&&Ft(U)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ot=0;Ot<yt.length;Ot++){const Kt=yt[Ot];it.__webglColorRenderbuffer[Ot]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Ot]);const te=f.convert(Kt.format,Kt.colorSpace),At=f.convert(Kt.type),zt=P(Kt.internalFormat,te,At,Kt.colorSpace,U.isXRRenderTarget===!0),ae=se(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ae,zt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,it.__webglColorRenderbuffer[Ot])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),Ut(it.__webglDepthRenderbuffer,U,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){a.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),le(o.TEXTURE_CUBE_MAP,T);for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0)for(let Kt=0;Kt<T.mipmaps.length;Kt++)Tt(it.__webglFramebuffer[Ot][Kt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Kt);else Tt(it.__webglFramebuffer[Ot],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);y(T)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Wt){for(let Ot=0,Kt=yt.length;Ot<Kt;Ot++){const te=yt[Ot],At=s.get(te);let zt=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(zt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(zt,At.__webglTexture),le(zt,te),Tt(it.__webglFramebuffer,U,te,o.COLOR_ATTACHMENT0+Ot,zt,0),y(te)&&S(zt)}a.unbindTexture()}else{let Ot=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ot=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ot,mt.__webglTexture),le(Ot,T),T.mipmaps&&T.mipmaps.length>0)for(let Kt=0;Kt<T.mipmaps.length;Kt++)Tt(it.__webglFramebuffer[Kt],U,T,o.COLOR_ATTACHMENT0,Ot,Kt);else Tt(it.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,Ot,0);y(T)&&S(Ot),a.unbindTexture()}U.depthBuffer&&Rt(U)}function Oe(U){const T=U.textures;for(let it=0,mt=T.length;it<mt;it++){const yt=T[it];if(y(yt)){const pt=z(U),Wt=s.get(yt).__webglTexture;a.bindTexture(pt,Wt),S(pt),a.unbindTexture()}}}const oe=[],Vt=[];function W(U){if(U.samples>0){if(Ft(U)===!1){const T=U.textures,it=U.width,mt=U.height;let yt=o.COLOR_BUFFER_BIT;const pt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Wt=s.get(U),Ot=T.length>1;if(Ot)for(let te=0;te<T.length;te++)a.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);const Kt=U.texture.mipmaps;Kt&&Kt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let te=0;te<T.length;te++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Ot){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Wt.__webglColorRenderbuffer[te]);const At=s.get(T[te]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,At,0)}o.blitFramebuffer(0,0,it,mt,0,0,it,mt,yt,o.NEAREST),_===!0&&(oe.length=0,Vt.length=0,oe.push(o.COLOR_ATTACHMENT0+te),U.depthBuffer&&U.resolveDepthBuffer===!1&&(oe.push(pt),Vt.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Vt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,oe))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ot)for(let te=0;te<T.length;te++){a.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.RENDERBUFFER,Wt.__webglColorRenderbuffer[te]);const At=s.get(T[te]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.TEXTURE_2D,At,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&_){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function se(U){return Math.min(u.maxSamples,U.samples)}function Ft(U){const T=s.get(U);return U.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function de(U){const T=d.render.frame;v.get(U)!==T&&(v.set(U,T),U.update())}function Pe(U,T){const it=U.colorSpace,mt=U.format,yt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||it!==yo&&it!==Oa&&(Xe.getTransfer(it)===$e?(mt!==Zi||yt!==Ba)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),T}function qe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(g.width=U.naturalWidth||U.width,g.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(g.width=U.displayWidth,g.height=U.displayHeight):(g.width=U.width,g.height=U.height),g}this.allocateTextureUnit=ut,this.resetTextureUnits=j,this.setTexture2D=ft,this.setTexture2DArray=k,this.setTexture3D=ot,this.setTextureCube=$,this.rebindTextures=Xt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Ft}function HR(o,n){function a(s,u=Oa){let f;const d=Xe.getTransfer(u);if(s===Ba)return o.UNSIGNED_BYTE;if(s===Hp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Vp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===fx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===dx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===ux)return o.BYTE;if(s===cx)return o.SHORT;if(s===Ll)return o.UNSIGNED_SHORT;if(s===Fp)return o.INT;if(s===os)return o.UNSIGNED_INT;if(s===za)return o.FLOAT;if(s===Fl)return o.HALF_FLOAT;if(s===hx)return o.ALPHA;if(s===px)return o.RGB;if(s===Zi)return o.RGBA;if(s===zl)return o.DEPTH_COMPONENT;if(s===Pl)return o.DEPTH_STENCIL;if(s===mx)return o.RED;if(s===Gp)return o.RED_INTEGER;if(s===gx)return o.RG;if(s===Xp)return o.RG_INTEGER;if(s===kp)return o.RGBA_INTEGER;if(s===Lc||s===Oc||s===zc||s===Pc)if(d===$e)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Lc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Oc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===zc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Pc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Lc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Oc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===zc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Pc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===op||s===lp||s===up||s===cp)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===op)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===lp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===up)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===cp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===fp||s===dp||s===hp)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===fp||s===dp)return d===$e?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===hp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===pp||s===mp||s===gp||s===_p||s===vp||s===xp||s===Sp||s===yp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===pp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===mp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===gp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===_p)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===vp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===xp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Sp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===yp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Mp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ep)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Tp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===bp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ap)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Rp)return d===$e?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Cp||s===wp||s===Dp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===Cp)return d===$e?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===wp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Dp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Up||s===Np||s===Lp||s===Op)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===Up)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Np)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Lp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Op)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ol?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const VR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GR=`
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

}`;class XR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new Dx(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new ca({vertexShader:VR,fragmentShader:GR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new ji(new Ao(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kR extends Eo{constructor(n,a){super();const s=this;let u=null,f=1,d=null,h="local-floor",_=1,g=null,v=null,p=null,x=null,M=null,A=null;const R=typeof XRWebGLBinding<"u",y=new XR,S={},z=a.getContextAttributes();let P=null,D=null;const G=[],F=[],L=new Ge;let q=null;const w=new Oi;w.viewport=new sn;const C=new Oi;C.viewport=new sn;const X=[w,C],j=new cT;let ut=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let rt=G[et];return rt===void 0&&(rt=new Hh,G[et]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(et){let rt=G[et];return rt===void 0&&(rt=new Hh,G[et]=rt),rt.getGripSpace()},this.getHand=function(et){let rt=G[et];return rt===void 0&&(rt=new Hh,G[et]=rt),rt.getHandSpace()};function ft(et){const rt=F.indexOf(et.inputSource);if(rt===-1)return;const Tt=G[rt];Tt!==void 0&&(Tt.update(et.inputSource,et.frame,g||d),Tt.dispatchEvent({type:et.type,data:et.inputSource}))}function k(){u.removeEventListener("select",ft),u.removeEventListener("selectstart",ft),u.removeEventListener("selectend",ft),u.removeEventListener("squeeze",ft),u.removeEventListener("squeezestart",ft),u.removeEventListener("squeezeend",ft),u.removeEventListener("end",k),u.removeEventListener("inputsourceschange",ot);for(let et=0;et<G.length;et++){const rt=F[et];rt!==null&&(F[et]=null,G[et].disconnect(rt))}ut=null,gt=null,y.reset();for(const et in S)delete S[et];n.setRenderTarget(P),M=null,x=null,p=null,u=null,D=null,ht.stop(),s.isPresenting=!1,n.setPixelRatio(q),n.setSize(L.width,L.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){f=et,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){h=et,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(et){g=et},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(u,a)),p},this.getFrame=function(){return A},this.getSession=function(){return u},this.setSession=async function(et){if(u=et,u!==null){if(P=n.getRenderTarget(),u.addEventListener("select",ft),u.addEventListener("selectstart",ft),u.addEventListener("selectend",ft),u.addEventListener("squeeze",ft),u.addEventListener("squeezestart",ft),u.addEventListener("squeezeend",ft),u.addEventListener("end",k),u.addEventListener("inputsourceschange",ot),z.xrCompatible!==!0&&await a.makeXRCompatible(),q=n.getPixelRatio(),n.getSize(L),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ut=null,Ct=null;z.depth&&(Ct=z.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Tt=z.stencil?Pl:zl,Ut=z.stencil?Ol:os);const Rt={colorFormat:a.RGBA8,depthFormat:Ct,scaleFactor:f};p=this.getBinding(),x=p.createProjectionLayer(Rt),u.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),D=new Er(x.textureWidth,x.textureHeight,{format:Zi,type:Ba,depthTexture:new wx(x.textureWidth,x.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:z.stencil,colorSpace:n.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const Tt={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,Tt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),D=new Er(M.framebufferWidth,M.framebufferHeight,{format:Zi,type:Ba,colorSpace:n.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(_),g=null,d=await u.requestReferenceSpace(h),ht.setContext(u),ht.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ot(et){for(let rt=0;rt<et.removed.length;rt++){const Tt=et.removed[rt],Ut=F.indexOf(Tt);Ut>=0&&(F[Ut]=null,G[Ut].disconnect(Tt))}for(let rt=0;rt<et.added.length;rt++){const Tt=et.added[rt];let Ut=F.indexOf(Tt);if(Ut===-1){for(let Rt=0;Rt<G.length;Rt++)if(Rt>=F.length){F.push(Tt),Ut=Rt;break}else if(F[Rt]===null){F[Rt]=Tt,Ut=Rt;break}if(Ut===-1)break}const Ct=G[Ut];Ct&&Ct.connect(Tt)}}const $=new lt,Mt=new lt;function Et(et,rt,Tt){$.setFromMatrixPosition(rt.matrixWorld),Mt.setFromMatrixPosition(Tt.matrixWorld);const Ut=$.distanceTo(Mt),Ct=rt.projectionMatrix.elements,Rt=Tt.projectionMatrix.elements,Xt=Ct[14]/(Ct[10]-1),O=Ct[14]/(Ct[10]+1),Oe=(Ct[9]+1)/Ct[5],oe=(Ct[9]-1)/Ct[5],Vt=(Ct[8]-1)/Ct[0],W=(Rt[8]+1)/Rt[0],se=Xt*Vt,Ft=Xt*W,de=Ut/(-Vt+W),Pe=de*-Vt;if(rt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Pe),et.translateZ(de),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Ct[10]===-1)et.projectionMatrix.copy(rt.projectionMatrix),et.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const qe=Xt+de,U=O+de,T=se-Pe,it=Ft+(Ut-Pe),mt=Oe*O/U*qe,yt=oe*O/U*qe;et.projectionMatrix.makePerspective(T,it,mt,yt,qe,U),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function Yt(et,rt){rt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(rt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(u===null)return;let rt=et.near,Tt=et.far;y.texture!==null&&(y.depthNear>0&&(rt=y.depthNear),y.depthFar>0&&(Tt=y.depthFar)),j.near=C.near=w.near=rt,j.far=C.far=w.far=Tt,(ut!==j.near||gt!==j.far)&&(u.updateRenderState({depthNear:j.near,depthFar:j.far}),ut=j.near,gt=j.far),j.layers.mask=et.layers.mask|6,w.layers.mask=j.layers.mask&3,C.layers.mask=j.layers.mask&5;const Ut=et.parent,Ct=j.cameras;Yt(j,Ut);for(let Rt=0;Rt<Ct.length;Rt++)Yt(Ct[Rt],Ut);Ct.length===2?Et(j,w,C):j.projectionMatrix.copy(w.projectionMatrix),le(et,j,Ut)};function le(et,rt,Tt){Tt===null?et.matrix.copy(rt.matrixWorld):(et.matrix.copy(Tt.matrixWorld),et.matrix.invert(),et.matrix.multiply(rt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(rt.projectionMatrix),et.projectionMatrixInverse.copy(rt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Il*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(x===null&&M===null))return _},this.setFoveation=function(et){_=et,x!==null&&(x.fixedFoveation=et),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=et)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(j)},this.getCameraTexture=function(et){return S[et]};let Te=null;function I(et,rt){if(v=rt.getViewerPose(g||d),A=rt,v!==null){const Tt=v.views;M!==null&&(n.setRenderTargetFramebuffer(D,M.framebuffer),n.setRenderTarget(D));let Ut=!1;Tt.length!==j.cameras.length&&(j.cameras.length=0,Ut=!0);for(let O=0;O<Tt.length;O++){const Oe=Tt[O];let oe=null;if(M!==null)oe=M.getViewport(Oe);else{const W=p.getViewSubImage(x,Oe);oe=W.viewport,O===0&&(n.setRenderTargetTextures(D,W.colorTexture,W.depthStencilTexture),n.setRenderTarget(D))}let Vt=X[O];Vt===void 0&&(Vt=new Oi,Vt.layers.enable(O),Vt.viewport=new sn,X[O]=Vt),Vt.matrix.fromArray(Oe.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Oe.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(oe.x,oe.y,oe.width,oe.height),O===0&&(j.matrix.copy(Vt.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),Ut===!0&&j.cameras.push(Vt)}const Ct=u.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&R){p=s.getBinding();const O=p.getDepthInformation(Tt[0]);O&&O.isValid&&O.texture&&y.init(O,u.renderState)}if(Ct&&Ct.includes("camera-access")&&R){n.state.unbindTexture(),p=s.getBinding();for(let O=0;O<Tt.length;O++){const Oe=Tt[O].camera;if(Oe){let oe=S[Oe];oe||(oe=new Dx,S[Oe]=oe);const Vt=p.getCameraImage(Oe);oe.sourceTexture=Vt}}}}for(let Tt=0;Tt<G.length;Tt++){const Ut=F[Tt],Ct=G[Tt];Ut!==null&&Ct!==void 0&&Ct.update(Ut,rt,g||d)}Te&&Te(et,rt),rt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:rt}),A=null}const ht=new Ux;ht.setAnimationLoop(I),this.setAnimationLoop=function(et){Te=et},this.dispose=function(){}}}const Jr=new Fa,qR=new Sn;function YR(o,n){function a(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,bx(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,z,P,D){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),p(y,S)):S.isMeshPhongMaterial?(f(y,S),v(y,S)):S.isMeshStandardMaterial?(f(y,S),x(y,S),S.isMeshPhysicalMaterial&&M(y,S,D)):S.isMeshMatcapMaterial?(f(y,S),A(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),R(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(d(y,S),S.isLineDashedMaterial&&h(y,S)):S.isPointsMaterial?_(y,S,z,P):S.isSpriteMaterial?g(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,a(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===si&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,a(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===si&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,a(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,a(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const z=n.get(S),P=z.envMap,D=z.envMapRotation;P&&(y.envMap.value=P,Jr.copy(D),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),y.envMapRotation.value.setFromMatrix4(qR.makeRotationFromEuler(Jr)),y.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,y.aoMapTransform))}function d(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform))}function h(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function _(y,S,z,P){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*z,y.scale.value=P*.5,S.map&&(y.map.value=S.map,a(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function g(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function p(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,z){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===si&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=z.texture,y.transmissionSamplerSize.value.set(z.width,z.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,y.specularIntensityMapTransform))}function A(y,S){S.matcap&&(y.matcap.value=S.matcap)}function R(y,S){const z=n.get(S).light;y.referencePosition.value.setFromMatrixPosition(z.matrixWorld),y.nearDistance.value=z.shadow.camera.near,y.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function WR(o,n,a,s){let u={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function _(z,P){const D=P.program;s.uniformBlockBinding(z,D)}function g(z,P){let D=u[z.id];D===void 0&&(A(z),D=v(z),u[z.id]=D,z.addEventListener("dispose",y));const G=P.program;s.updateUBOMapping(z,G);const F=n.render.frame;f[z.id]!==F&&(x(z),f[z.id]=F)}function v(z){const P=p();z.__bindingPointIndex=P;const D=o.createBuffer(),G=z.__size,F=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,G,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,D),D}function p(){for(let z=0;z<h;z++)if(d.indexOf(z)===-1)return d.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(z){const P=u[z.id],D=z.uniforms,G=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let F=0,L=D.length;F<L;F++){const q=Array.isArray(D[F])?D[F]:[D[F]];for(let w=0,C=q.length;w<C;w++){const X=q[w];if(M(X,F,w,G)===!0){const j=X.__offset,ut=Array.isArray(X.value)?X.value:[X.value];let gt=0;for(let ft=0;ft<ut.length;ft++){const k=ut[ft],ot=R(k);typeof k=="number"||typeof k=="boolean"?(X.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,j+gt,X.__data)):k.isMatrix3?(X.__data[0]=k.elements[0],X.__data[1]=k.elements[1],X.__data[2]=k.elements[2],X.__data[3]=0,X.__data[4]=k.elements[3],X.__data[5]=k.elements[4],X.__data[6]=k.elements[5],X.__data[7]=0,X.__data[8]=k.elements[6],X.__data[9]=k.elements[7],X.__data[10]=k.elements[8],X.__data[11]=0):(k.toArray(X.__data,gt),gt+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,j,X.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(z,P,D,G){const F=z.value,L=P+"_"+D;if(G[L]===void 0)return typeof F=="number"||typeof F=="boolean"?G[L]=F:G[L]=F.clone(),!0;{const q=G[L];if(typeof F=="number"||typeof F=="boolean"){if(q!==F)return G[L]=F,!0}else if(q.equals(F)===!1)return q.copy(F),!0}return!1}function A(z){const P=z.uniforms;let D=0;const G=16;for(let L=0,q=P.length;L<q;L++){const w=Array.isArray(P[L])?P[L]:[P[L]];for(let C=0,X=w.length;C<X;C++){const j=w[C],ut=Array.isArray(j.value)?j.value:[j.value];for(let gt=0,ft=ut.length;gt<ft;gt++){const k=ut[gt],ot=R(k),$=D%G,Mt=$%ot.boundary,Et=$+Mt;D+=Mt,Et!==0&&G-Et<ot.storage&&(D+=G-Et),j.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=D,D+=ot.storage}}}const F=D%G;return F>0&&(D+=G-F),z.__size=D,z.__cache={},this}function R(z){const P={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(P.boundary=4,P.storage=4):z.isVector2?(P.boundary=8,P.storage=8):z.isVector3||z.isColor?(P.boundary=16,P.storage=12):z.isVector4?(P.boundary=16,P.storage=16):z.isMatrix3?(P.boundary=48,P.storage=48):z.isMatrix4?(P.boundary=64,P.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),P}function y(z){const P=z.target;P.removeEventListener("dispose",y);const D=d.indexOf(P.__bindingPointIndex);d.splice(D,1),o.deleteBuffer(u[P.id]),delete u[P.id],delete f[P.id]}function S(){for(const z in u)o.deleteBuffer(u[z]);d=[],u={},f={}}return{bind:_,update:g,dispose:S}}class ZR{constructor(n={}){const{canvas:a=wE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:_=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:x=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const A=new Uint32Array(4),R=new Int32Array(4);let y=null,S=null;const z=[],P=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let G=!1;this._outputColorSpace=Li;let F=0,L=0,q=null,w=-1,C=null;const X=new sn,j=new sn;let ut=null;const gt=new tn(0);let ft=0,k=a.width,ot=a.height,$=1,Mt=null,Et=null;const Yt=new sn(0,0,k,ot),le=new sn(0,0,k,ot);let Te=!1;const I=new Cx;let ht=!1,et=!1;const rt=new Sn,Tt=new lt,Ut=new sn,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function Xt(){return q===null?$:1}let O=s;function Oe(b,V){return a.getContext(b,V)}try{const b={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:_,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Bp}`),a.addEventListener("webglcontextlost",Dt,!1),a.addEventListener("webglcontextrestored",kt,!1),a.addEventListener("webglcontextcreationerror",bt,!1),O===null){const V="webgl2";if(O=Oe(V,b),O===null)throw Oe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let oe,Vt,W,se,Ft,de,Pe,qe,U,T,it,mt,yt,pt,Wt,Ot,Kt,te,At,zt,ae,Qt,Pt,pe;function H(){oe=new aA(O),oe.init(),Qt=new HR(O,oe),Vt=new Qb(O,oe,n,Qt),W=new BR(O,oe),Vt.reversedDepthBuffer&&x&&W.buffers.depth.setReversed(!0),se=new oA(O),Ft=new bR,de=new FR(O,oe,W,Ft,Vt,Qt,se),Pe=new $b(D),qe=new iA(D),U=new hT(O),Pt=new jb(O,U),T=new rA(O,U,se,Pt),it=new uA(O,T,U,se),At=new lA(O,Vt,de),Ot=new Jb(Ft),mt=new TR(D,Pe,qe,oe,Vt,Pt,Ot),yt=new YR(D,Ft),pt=new RR,Wt=new LR(oe),te=new Zb(D,Pe,qe,W,it,M,_),Kt=new PR(D,it,Vt),pe=new WR(O,se,Vt,W),zt=new Kb(O,oe,se),ae=new sA(O,oe,se),se.programs=mt.programs,D.capabilities=Vt,D.extensions=oe,D.properties=Ft,D.renderLists=pt,D.shadowMap=Kt,D.state=W,D.info=se}H();const Nt=new kR(D,O);this.xr=Nt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=oe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=oe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(b){b!==void 0&&($=b,this.setSize(k,ot,!1))},this.getSize=function(b){return b.set(k,ot)},this.setSize=function(b,V,tt=!0){if(Nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,ot=V,a.width=Math.floor(b*$),a.height=Math.floor(V*$),tt===!0&&(a.style.width=b+"px",a.style.height=V+"px"),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(k*$,ot*$).floor()},this.setDrawingBufferSize=function(b,V,tt){k=b,ot=V,$=tt,a.width=Math.floor(b*tt),a.height=Math.floor(V*tt),this.setViewport(0,0,b,V)},this.getCurrentViewport=function(b){return b.copy(X)},this.getViewport=function(b){return b.copy(Yt)},this.setViewport=function(b,V,tt,J){b.isVector4?Yt.set(b.x,b.y,b.z,b.w):Yt.set(b,V,tt,J),W.viewport(X.copy(Yt).multiplyScalar($).round())},this.getScissor=function(b){return b.copy(le)},this.setScissor=function(b,V,tt,J){b.isVector4?le.set(b.x,b.y,b.z,b.w):le.set(b,V,tt,J),W.scissor(j.copy(le).multiplyScalar($).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(b){W.setScissorTest(Te=b)},this.setOpaqueSort=function(b){Mt=b},this.setTransparentSort=function(b){Et=b},this.getClearColor=function(b){return b.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,tt=!0){let J=0;if(b){let Y=!1;if(q!==null){const dt=q.texture.format;Y=dt===kp||dt===Xp||dt===Gp}if(Y){const dt=q.texture.type,St=dt===Ba||dt===os||dt===Ll||dt===Ol||dt===Hp||dt===Vp,Lt=te.getClearColor(),wt=te.getClearAlpha(),qt=Lt.r,ne=Lt.g,jt=Lt.b;St?(A[0]=qt,A[1]=ne,A[2]=jt,A[3]=wt,O.clearBufferuiv(O.COLOR,0,A)):(R[0]=qt,R[1]=ne,R[2]=jt,R[3]=wt,O.clearBufferiv(O.COLOR,0,R))}else J|=O.COLOR_BUFFER_BIT}V&&(J|=O.DEPTH_BUFFER_BIT),tt&&(J|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Dt,!1),a.removeEventListener("webglcontextrestored",kt,!1),a.removeEventListener("webglcontextcreationerror",bt,!1),te.dispose(),pt.dispose(),Wt.dispose(),Ft.dispose(),Pe.dispose(),qe.dispose(),it.dispose(),Pt.dispose(),pe.dispose(),mt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",ee),Nt.removeEventListener("sessionend",hn),Jn.stop()};function Dt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const b=se.autoReset,V=Kt.enabled,tt=Kt.autoUpdate,J=Kt.needsUpdate,Y=Kt.type;H(),se.autoReset=b,Kt.enabled=V,Kt.autoUpdate=tt,Kt.needsUpdate=J,Kt.type=Y}function bt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function xt(b){const V=b.target;V.removeEventListener("dispose",xt),Gt(V)}function Gt(b){he(b),Ft.remove(b)}function he(b){const V=Ft.get(b).programs;V!==void 0&&(V.forEach(function(tt){mt.releaseProgram(tt)}),b.isShaderMaterial&&mt.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,tt,J,Y,dt){V===null&&(V=Ct);const St=Y.isMesh&&Y.matrixWorld.determinant()<0,Lt=br(b,V,tt,J,Y);W.setMaterial(J,St);let wt=tt.index,qt=1;if(J.wireframe===!0){if(wt=T.getWireframeAttribute(tt),wt===void 0)return;qt=2}const ne=tt.drawRange,jt=tt.attributes.position;let Me=ne.start*qt,Ie=(ne.start+ne.count)*qt;dt!==null&&(Me=Math.max(Me,dt.start*qt),Ie=Math.min(Ie,(dt.start+dt.count)*qt)),wt!==null?(Me=Math.max(Me,0),Ie=Math.min(Ie,wt.count)):jt!=null&&(Me=Math.max(Me,0),Ie=Math.min(Ie,jt.count));const Ze=Ie-Me;if(Ze<0||Ze===1/0)return;Pt.setup(Y,J,Lt,tt,wt);let He,Be=zt;if(wt!==null&&(He=U.get(wt),Be=ae,Be.setIndex(He)),Y.isMesh)J.wireframe===!0?(W.setLineWidth(J.wireframeLinewidth*Xt()),Be.setMode(O.LINES)):Be.setMode(O.TRIANGLES);else if(Y.isLine){let ie=J.linewidth;ie===void 0&&(ie=1),W.setLineWidth(ie*Xt()),Y.isLineSegments?Be.setMode(O.LINES):Y.isLineLoop?Be.setMode(O.LINE_LOOP):Be.setMode(O.LINE_STRIP)}else Y.isPoints?Be.setMode(O.POINTS):Y.isSprite&&Be.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Bl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Be.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Be.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const ie=Y._multiDrawStarts,ze=Y._multiDrawCounts,ve=Y._multiDrawCount,un=wt?U.get(wt).bytesPerElement:1,bn=Ft.get(J).currentProgram.getUniforms();for(let De=0;De<ve;De++)bn.setValue(O,"_gl_DrawID",De),Be.render(ie[De]/un,ze[De])}else if(Y.isInstancedMesh)Be.renderInstances(Me,Ze,Y.count);else if(tt.isInstancedBufferGeometry){const ie=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,ze=Math.min(tt.instanceCount,ie);Be.renderInstances(Me,Ze,ze)}else Be.render(Me,Ze)};function ue(b,V,tt){b.transparent===!0&&b.side===oa&&b.forceSinglePass===!1?(b.side=si,b.needsUpdate=!0,Nn(b,V,tt),b.side=Mr,b.needsUpdate=!0,Nn(b,V,tt),b.side=oa):Nn(b,V,tt)}this.compile=function(b,V,tt=null){tt===null&&(tt=b),S=Wt.get(tt),S.init(V),P.push(S),tt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),b!==tt&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights();const J=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const dt=Y.material;if(dt)if(Array.isArray(dt))for(let St=0;St<dt.length;St++){const Lt=dt[St];ue(Lt,tt,Y),J.add(Lt)}else ue(dt,tt,Y),J.add(dt)}),S=P.pop(),J},this.compileAsync=function(b,V,tt=null){const J=this.compile(b,V,tt);return new Promise(Y=>{function dt(){if(J.forEach(function(St){Ft.get(St).currentProgram.isReady()&&J.delete(St)}),J.size===0){Y(b);return}setTimeout(dt,10)}oe.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let _e=null;function en(b){_e&&_e(b)}function ee(){Jn.stop()}function hn(){Jn.start()}const Jn=new Ux;Jn.setAnimationLoop(en),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(b){_e=b,Nt.setAnimationLoop(b),b===null?Jn.stop():Jn.start()},Nt.addEventListener("sessionstart",ee),Nt.addEventListener("sessionend",hn),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(V),V=Nt.getCamera()),b.isScene===!0&&b.onBeforeRender(D,b,V,q),S=Wt.get(b,P.length),S.init(V),P.push(S),rt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),I.setFromProjectionMatrix(rt,la,V.reversedDepth),et=this.localClippingEnabled,ht=Ot.init(this.clippingPlanes,et),y=pt.get(b,z.length),y.init(),z.push(y),Nt.enabled===!0&&Nt.isPresenting===!0){const dt=D.xr.getDepthSensingMesh();dt!==null&&fa(dt,V,-1/0,D.sortObjects)}fa(b,V,0,D.sortObjects),y.finish(),D.sortObjects===!0&&y.sort(Mt,Et),Rt=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,Rt&&te.addToRenderList(y,b),this.info.render.frame++,ht===!0&&Ot.beginShadows();const tt=S.state.shadowsArray;Kt.render(tt,b,V),ht===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=y.opaque,Y=y.transmissive;if(S.setupLights(),V.isArrayCamera){const dt=V.cameras;if(Y.length>0)for(let St=0,Lt=dt.length;St<Lt;St++){const wt=dt[St];da(J,Y,b,wt)}Rt&&te.render(b);for(let St=0,Lt=dt.length;St<Lt;St++){const wt=dt[St];Tr(y,b,wt,wt.viewport)}}else Y.length>0&&da(J,Y,b,V),Rt&&te.render(b),Tr(y,b,V);q!==null&&L===0&&(de.updateMultisampleRenderTarget(q),de.updateRenderTargetMipmap(q)),b.isScene===!0&&b.onAfterRender(D,b,V),Pt.resetDefaultState(),w=-1,C=null,P.pop(),P.length>0?(S=P[P.length-1],ht===!0&&Ot.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,z.pop(),z.length>0?y=z[z.length-1]:y=null};function fa(b,V,tt,J){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)tt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||I.intersectsSprite(b)){J&&Ut.setFromMatrixPosition(b.matrixWorld).applyMatrix4(rt);const St=it.update(b),Lt=b.material;Lt.visible&&y.push(b,St,Lt,tt,Ut.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||I.intersectsObject(b))){const St=it.update(b),Lt=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ut.copy(b.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ut.copy(St.boundingSphere.center)),Ut.applyMatrix4(b.matrixWorld).applyMatrix4(rt)),Array.isArray(Lt)){const wt=St.groups;for(let qt=0,ne=wt.length;qt<ne;qt++){const jt=wt[qt],Me=Lt[jt.materialIndex];Me&&Me.visible&&y.push(b,St,Me,tt,Ut.z,jt)}}else Lt.visible&&y.push(b,St,Lt,tt,Ut.z,null)}}const dt=b.children;for(let St=0,Lt=dt.length;St<Lt;St++)fa(dt[St],V,tt,J)}function Tr(b,V,tt,J){const Y=b.opaque,dt=b.transmissive,St=b.transparent;S.setupLightsView(tt),ht===!0&&Ot.setGlobalState(D.clippingPlanes,tt),J&&W.viewport(X.copy(J)),Y.length>0&&Fn(Y,V,tt),dt.length>0&&Fn(dt,V,tt),St.length>0&&Fn(St,V,tt),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function da(b,V,tt,J){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[J.id]===void 0&&(S.state.transmissionRenderTarget[J.id]=new Er(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Fl:Ba,minFilter:Sr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));const dt=S.state.transmissionRenderTarget[J.id],St=J.viewport||X;dt.setSize(St.z*D.transmissionResolutionScale,St.w*D.transmissionResolutionScale);const Lt=D.getRenderTarget(),wt=D.getActiveCubeFace(),qt=D.getActiveMipmapLevel();D.setRenderTarget(dt),D.getClearColor(gt),ft=D.getClearAlpha(),ft<1&&D.setClearColor(16777215,.5),D.clear(),Rt&&te.render(tt);const ne=D.toneMapping;D.toneMapping=Pa;const jt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),ht===!0&&Ot.setGlobalState(D.clippingPlanes,J),Fn(b,tt,J),de.updateMultisampleRenderTarget(dt),de.updateRenderTargetMipmap(dt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Ie=0,Ze=V.length;Ie<Ze;Ie++){const He=V[Ie],Be=He.object,ie=He.geometry,ze=He.material,ve=He.group;if(ze.side===oa&&Be.layers.test(J.layers)){const un=ze.side;ze.side=si,ze.needsUpdate=!0,zi(Be,tt,J,ie,ze,ve),ze.side=un,ze.needsUpdate=!0,Me=!0}}Me===!0&&(de.updateMultisampleRenderTarget(dt),de.updateRenderTargetMipmap(dt))}D.setRenderTarget(Lt,wt,qt),D.setClearColor(gt,ft),jt!==void 0&&(J.viewport=jt),D.toneMapping=ne}function Fn(b,V,tt){const J=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,dt=b.length;Y<dt;Y++){const St=b[Y],Lt=St.object,wt=St.geometry,qt=St.group;let ne=St.material;ne.allowOverride===!0&&J!==null&&(ne=J),Lt.layers.test(tt.layers)&&zi(Lt,V,tt,wt,ne,qt)}}function zi(b,V,tt,J,Y,dt){b.onBeforeRender(D,V,tt,J,Y,dt),b.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(D,V,tt,J,b,dt),Y.transparent===!0&&Y.side===oa&&Y.forceSinglePass===!1?(Y.side=si,Y.needsUpdate=!0,D.renderBufferDirect(tt,V,J,Y,b,dt),Y.side=Mr,Y.needsUpdate=!0,D.renderBufferDirect(tt,V,J,Y,b,dt),Y.side=oa):D.renderBufferDirect(tt,V,J,Y,b,dt),b.onAfterRender(D,V,tt,J,Y,dt)}function Nn(b,V,tt){V.isScene!==!0&&(V=Ct);const J=Ft.get(b),Y=S.state.lights,dt=S.state.shadowsArray,St=Y.state.version,Lt=mt.getParameters(b,Y.state,dt,V,tt),wt=mt.getProgramCacheKey(Lt);let qt=J.programs;J.environment=b.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(b.isMeshStandardMaterial?qe:Pe).get(b.envMap||J.environment),J.envMapRotation=J.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,qt===void 0&&(b.addEventListener("dispose",xt),qt=new Map,J.programs=qt);let ne=qt.get(wt);if(ne!==void 0){if(J.currentProgram===ne&&J.lightsStateVersion===St)return Ii(b,Lt),ne}else Lt.uniforms=mt.getUniforms(b),b.onBeforeCompile(Lt,D),ne=mt.acquireProgram(Lt,wt),qt.set(wt,ne),J.uniforms=Lt.uniforms;const jt=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(jt.clippingPlanes=Ot.uniform),Ii(b,Lt),J.needsLights=ct(b),J.lightsStateVersion=St,J.needsLights&&(jt.ambientLightColor.value=Y.state.ambient,jt.lightProbe.value=Y.state.probe,jt.directionalLights.value=Y.state.directional,jt.directionalLightShadows.value=Y.state.directionalShadow,jt.spotLights.value=Y.state.spot,jt.spotLightShadows.value=Y.state.spotShadow,jt.rectAreaLights.value=Y.state.rectArea,jt.ltc_1.value=Y.state.rectAreaLTC1,jt.ltc_2.value=Y.state.rectAreaLTC2,jt.pointLights.value=Y.state.point,jt.pointLightShadows.value=Y.state.pointShadow,jt.hemisphereLights.value=Y.state.hemi,jt.directionalShadowMap.value=Y.state.directionalShadowMap,jt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,jt.spotShadowMap.value=Y.state.spotShadowMap,jt.spotLightMatrix.value=Y.state.spotLightMatrix,jt.spotLightMap.value=Y.state.spotLightMap,jt.pointShadowMap.value=Y.state.pointShadowMap,jt.pointShadowMatrix.value=Y.state.pointShadowMatrix),J.currentProgram=ne,J.uniformsList=null,ne}function Pi(b){if(b.uniformsList===null){const V=b.currentProgram.getUniforms();b.uniformsList=Ic.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function Ii(b,V){const tt=Ft.get(b);tt.outputColorSpace=V.outputColorSpace,tt.batching=V.batching,tt.batchingColor=V.batchingColor,tt.instancing=V.instancing,tt.instancingColor=V.instancingColor,tt.instancingMorph=V.instancingMorph,tt.skinning=V.skinning,tt.morphTargets=V.morphTargets,tt.morphNormals=V.morphNormals,tt.morphColors=V.morphColors,tt.morphTargetsCount=V.morphTargetsCount,tt.numClippingPlanes=V.numClippingPlanes,tt.numIntersection=V.numClipIntersection,tt.vertexAlphas=V.vertexAlphas,tt.vertexTangents=V.vertexTangents,tt.toneMapping=V.toneMapping}function br(b,V,tt,J,Y){V.isScene!==!0&&(V=Ct),de.resetTextureUnits();const dt=V.fog,St=J.isMeshStandardMaterial?V.environment:null,Lt=q===null?D.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:yo,wt=(J.isMeshStandardMaterial?qe:Pe).get(J.envMap||St),qt=J.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ne=!!tt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),jt=!!tt.morphAttributes.position,Me=!!tt.morphAttributes.normal,Ie=!!tt.morphAttributes.color;let Ze=Pa;J.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ze=D.toneMapping);const He=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Be=He!==void 0?He.length:0,ie=Ft.get(J),ze=S.state.lights;if(ht===!0&&(et===!0||b!==C)){const xe=b===C&&J.id===w;Ot.setState(J,b,xe)}let ve=!1;J.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==ze.state.version||ie.outputColorSpace!==Lt||Y.isBatchedMesh&&ie.batching===!1||!Y.isBatchedMesh&&ie.batching===!0||Y.isBatchedMesh&&ie.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ie.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ie.instancing===!1||!Y.isInstancedMesh&&ie.instancing===!0||Y.isSkinnedMesh&&ie.skinning===!1||!Y.isSkinnedMesh&&ie.skinning===!0||Y.isInstancedMesh&&ie.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ie.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ie.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ie.instancingMorph===!1&&Y.morphTexture!==null||ie.envMap!==wt||J.fog===!0&&ie.fog!==dt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Ot.numPlanes||ie.numIntersection!==Ot.numIntersection)||ie.vertexAlphas!==qt||ie.vertexTangents!==ne||ie.morphTargets!==jt||ie.morphNormals!==Me||ie.morphColors!==Ie||ie.toneMapping!==Ze||ie.morphTargetsCount!==Be)&&(ve=!0):(ve=!0,ie.__version=J.version);let un=ie.currentProgram;ve===!0&&(un=Nn(J,V,Y));let bn=!1,De=!1,oi=!1;const Ye=un.getUniforms(),Ve=ie.uniforms;if(W.useProgram(un.program)&&(bn=!0,De=!0,oi=!0),J.id!==w&&(w=J.id,De=!0),bn||C!==b){W.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ye.setValue(O,"projectionMatrix",b.projectionMatrix),Ye.setValue(O,"viewMatrix",b.matrixWorldInverse);const yn=Ye.map.cameraPosition;yn!==void 0&&yn.setValue(O,Tt.setFromMatrixPosition(b.matrixWorld)),Vt.logarithmicDepthBuffer&&Ye.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ye.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),C!==b&&(C=b,De=!0,oi=!0)}if(Y.isSkinnedMesh){Ye.setOptional(O,Y,"bindMatrix"),Ye.setOptional(O,Y,"bindMatrixInverse");const xe=Y.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),Ye.setValue(O,"boneTexture",xe.boneTexture,de))}Y.isBatchedMesh&&(Ye.setOptional(O,Y,"batchingTexture"),Ye.setValue(O,"batchingTexture",Y._matricesTexture,de),Ye.setOptional(O,Y,"batchingIdTexture"),Ye.setValue(O,"batchingIdTexture",Y._indirectTexture,de),Ye.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ye.setValue(O,"batchingColorTexture",Y._colorsTexture,de));const ge=tt.morphAttributes;if((ge.position!==void 0||ge.normal!==void 0||ge.color!==void 0)&&At.update(Y,tt,un),(De||ie.receiveShadow!==Y.receiveShadow)&&(ie.receiveShadow=Y.receiveShadow,Ye.setValue(O,"receiveShadow",Y.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Ve.envMap.value=wt,Ve.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Ve.envMapIntensity.value=V.environmentIntensity),De&&(Ye.setValue(O,"toneMappingExposure",D.toneMappingExposure),ie.needsLights&&us(Ve,oi),dt&&J.fog===!0&&yt.refreshFogUniforms(Ve,dt),yt.refreshMaterialUniforms(Ve,J,$,ot,S.state.transmissionRenderTarget[b.id]),Ic.upload(O,Pi(ie),Ve,de)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ic.upload(O,Pi(ie),Ve,de),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ye.setValue(O,"center",Y.center),Ye.setValue(O,"modelViewMatrix",Y.modelViewMatrix),Ye.setValue(O,"normalMatrix",Y.normalMatrix),Ye.setValue(O,"modelMatrix",Y.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const xe=J.uniformsGroups;for(let yn=0,$n=xe.length;yn<$n;yn++){const yi=xe[yn];pe.update(yi,un),pe.bind(yi,un)}}return un}function us(b,V){b.ambientLightColor.needsUpdate=V,b.lightProbe.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function ct(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(b,V,tt){const J=Ft.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ft.get(b.texture).__webglTexture=V,Ft.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:tt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){const tt=Ft.get(b);tt.__webglFramebuffer=V,tt.__useDefaultFramebuffer=V===void 0};const Ht=O.createFramebuffer();this.setRenderTarget=function(b,V=0,tt=0){q=b,F=V,L=tt;let J=!0,Y=null,dt=!1,St=!1;if(b){const wt=Ft.get(b);if(wt.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(O.FRAMEBUFFER,null),J=!1;else if(wt.__webglFramebuffer===void 0)de.setupRenderTarget(b);else if(wt.__hasExternalTextures)de.rebindTextures(b,Ft.get(b.texture).__webglTexture,Ft.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const jt=b.depthTexture;if(wt.__boundDepthTexture!==jt){if(jt!==null&&Ft.has(jt)&&(b.width!==jt.image.width||b.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(b)}}const qt=b.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(St=!0);const ne=Ft.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ne[V])?Y=ne[V][tt]:Y=ne[V],dt=!0):b.samples>0&&de.useMultisampledRTT(b)===!1?Y=Ft.get(b).__webglMultisampledFramebuffer:Array.isArray(ne)?Y=ne[tt]:Y=ne,X.copy(b.viewport),j.copy(b.scissor),ut=b.scissorTest}else X.copy(Yt).multiplyScalar($).floor(),j.copy(le).multiplyScalar($).floor(),ut=Te;if(tt!==0&&(Y=Ht),W.bindFramebuffer(O.FRAMEBUFFER,Y)&&J&&W.drawBuffers(b,Y),W.viewport(X),W.scissor(j),W.setScissorTest(ut),dt){const wt=Ft.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+V,wt.__webglTexture,tt)}else if(St){const wt=V;for(let qt=0;qt<b.textures.length;qt++){const ne=Ft.get(b.textures[qt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+qt,ne.__webglTexture,tt,wt)}}else if(b!==null&&tt!==0){const wt=Ft.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wt.__webglTexture,tt)}w=-1},this.readRenderTargetPixels=function(b,V,tt,J,Y,dt,St,Lt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(wt=wt[St]),wt){W.bindFramebuffer(O.FRAMEBUFFER,wt);try{const qt=b.textures[Lt],ne=qt.format,jt=qt.type;if(!Vt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-J&&tt>=0&&tt<=b.height-Y&&(b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Lt),O.readPixels(V,tt,J,Y,Qt.convert(ne),Qt.convert(jt),dt))}finally{const qt=q!==null?Ft.get(q).__webglFramebuffer:null;W.bindFramebuffer(O.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(b,V,tt,J,Y,dt,St,Lt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(wt=wt[St]),wt)if(V>=0&&V<=b.width-J&&tt>=0&&tt<=b.height-Y){W.bindFramebuffer(O.FRAMEBUFFER,wt);const qt=b.textures[Lt],ne=qt.format,jt=qt.type;if(!Vt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Me),O.bufferData(O.PIXEL_PACK_BUFFER,dt.byteLength,O.STREAM_READ),b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Lt),O.readPixels(V,tt,J,Y,Qt.convert(ne),Qt.convert(jt),0);const Ie=q!==null?Ft.get(q).__webglFramebuffer:null;W.bindFramebuffer(O.FRAMEBUFFER,Ie);const Ze=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await DE(O,Ze,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Me),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,dt),O.deleteBuffer(Me),O.deleteSync(Ze),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,tt=0){const J=Math.pow(2,-tt),Y=Math.floor(b.image.width*J),dt=Math.floor(b.image.height*J),St=V!==null?V.x:0,Lt=V!==null?V.y:0;de.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,tt,0,0,St,Lt,Y,dt),W.unbindTexture()};const Jt=O.createFramebuffer(),ce=O.createFramebuffer();this.copyTextureToTexture=function(b,V,tt=null,J=null,Y=0,dt=null){dt===null&&(Y!==0?(Bl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=Y,Y=0):dt=0);let St,Lt,wt,qt,ne,jt,Me,Ie,Ze;const He=b.isCompressedTexture?b.mipmaps[dt]:b.image;if(tt!==null)St=tt.max.x-tt.min.x,Lt=tt.max.y-tt.min.y,wt=tt.isBox3?tt.max.z-tt.min.z:1,qt=tt.min.x,ne=tt.min.y,jt=tt.isBox3?tt.min.z:0;else{const ge=Math.pow(2,-Y);St=Math.floor(He.width*ge),Lt=Math.floor(He.height*ge),b.isDataArrayTexture?wt=He.depth:b.isData3DTexture?wt=Math.floor(He.depth*ge):wt=1,qt=0,ne=0,jt=0}J!==null?(Me=J.x,Ie=J.y,Ze=J.z):(Me=0,Ie=0,Ze=0);const Be=Qt.convert(V.format),ie=Qt.convert(V.type);let ze;V.isData3DTexture?(de.setTexture3D(V,0),ze=O.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(de.setTexture2DArray(V,0),ze=O.TEXTURE_2D_ARRAY):(de.setTexture2D(V,0),ze=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,V.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,V.unpackAlignment);const ve=O.getParameter(O.UNPACK_ROW_LENGTH),un=O.getParameter(O.UNPACK_IMAGE_HEIGHT),bn=O.getParameter(O.UNPACK_SKIP_PIXELS),De=O.getParameter(O.UNPACK_SKIP_ROWS),oi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,He.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,He.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,qt),O.pixelStorei(O.UNPACK_SKIP_ROWS,ne),O.pixelStorei(O.UNPACK_SKIP_IMAGES,jt);const Ye=b.isDataArrayTexture||b.isData3DTexture,Ve=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){const ge=Ft.get(b),xe=Ft.get(V),yn=Ft.get(ge.__renderTarget),$n=Ft.get(xe.__renderTarget);W.bindFramebuffer(O.READ_FRAMEBUFFER,yn.__webglFramebuffer),W.bindFramebuffer(O.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let yi=0;yi<wt;yi++)Ye&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.get(b).__webglTexture,Y,jt+yi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ft.get(V).__webglTexture,dt,Ze+yi)),O.blitFramebuffer(qt,ne,St,Lt,Me,Ie,St,Lt,O.DEPTH_BUFFER_BIT,O.NEAREST);W.bindFramebuffer(O.READ_FRAMEBUFFER,null),W.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||Ft.has(b)){const ge=Ft.get(b),xe=Ft.get(V);W.bindFramebuffer(O.READ_FRAMEBUFFER,Jt),W.bindFramebuffer(O.DRAW_FRAMEBUFFER,ce);for(let yn=0;yn<wt;yn++)Ye?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ge.__webglTexture,Y,jt+yn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ge.__webglTexture,Y),Ve?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.__webglTexture,dt,Ze+yn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,dt),Y!==0?O.blitFramebuffer(qt,ne,St,Lt,Me,Ie,St,Lt,O.COLOR_BUFFER_BIT,O.NEAREST):Ve?O.copyTexSubImage3D(ze,dt,Me,Ie,Ze+yn,qt,ne,St,Lt):O.copyTexSubImage2D(ze,dt,Me,Ie,qt,ne,St,Lt);W.bindFramebuffer(O.READ_FRAMEBUFFER,null),W.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ve?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(ze,dt,Me,Ie,Ze,St,Lt,wt,Be,ie,He.data):V.isCompressedArrayTexture?O.compressedTexSubImage3D(ze,dt,Me,Ie,Ze,St,Lt,wt,Be,He.data):O.texSubImage3D(ze,dt,Me,Ie,Ze,St,Lt,wt,Be,ie,He):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,dt,Me,Ie,St,Lt,Be,ie,He.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,dt,Me,Ie,He.width,He.height,Be,He.data):O.texSubImage2D(O.TEXTURE_2D,dt,Me,Ie,St,Lt,Be,ie,He);O.pixelStorei(O.UNPACK_ROW_LENGTH,ve),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,un),O.pixelStorei(O.UNPACK_SKIP_PIXELS,bn),O.pixelStorei(O.UNPACK_SKIP_ROWS,De),O.pixelStorei(O.UNPACK_SKIP_IMAGES,oi),dt===0&&V.generateMipmaps&&O.generateMipmap(ze),W.unbindTexture()},this.initRenderTarget=function(b){Ft.get(b).__webglFramebuffer===void 0&&de.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?de.setTextureCube(b,0):b.isData3DTexture?de.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?de.setTexture2DArray(b,0):de.setTexture2D(b,0),W.unbindTexture()},this.resetState=function(){F=0,L=0,q=null,W.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return la}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(n),a.unpackColorSpace=Xe._getUnpackColorSpace()}}const jR=`
  varying vec2 vUv;
  uniform vec4 region;
  void main() {
    vUv = uv;
    gl_Position = vec4(region.xy + position.xy * region.zw, 0., 1.);
  }
`,KR=`
  varying vec2 vUv;
  uniform sampler2D source;
  uniform vec2 stepUV;
  void main() {
    // Keep premultiplied RGB and alpha together to avoid dark fringes.
    vec4 sum = texture2D(source, vUv) * 0.09990836;
    sum += (texture2D(source, vUv + 1.476580 * stepUV)
          + texture2D(source, vUv - 1.476580 * stepUV)) * 0.18500332;
    sum += (texture2D(source, vUv + 3.445530 * stepUV)
          + texture2D(source, vUv - 3.445530 * stepUV)) * 0.13601227;
    sum += (texture2D(source, vUv + 5.414899 * stepUV)
          + texture2D(source, vUv - 5.414899 * stepUV)) * 0.07817687;
    sum += (texture2D(source, vUv + 7.384912 * stepUV)
          + texture2D(source, vUv - 7.384912 * stepUV)) * 0.03512782;
    sum += (texture2D(source, vUv + 9.355775 * stepUV)
          + texture2D(source, vUv - 9.355775 * stepUV)) * 0.01233833;
    sum += (texture2D(source, vUv + 11.327668 * stepUV)
          + texture2D(source, vUv - 11.327668 * stepUV)) * 0.00338721;
    gl_FragColor = sum;
  }
`;function QR(o,n,a){const u=()=>new Er(256,256,{depthBuffer:!1}),f=u(),d=u(),h=n.clone(),_=new lt,g=new Ge,v=new Ao(2,2);function p(y,S){const z=new ca({vertexShader:jR,fragmentShader:KR,depthWrite:!1,depthTest:!1,transparent:S,premultipliedAlpha:!0,uniforms:{source:{value:y.texture},stepUV:{value:new Ge},region:{value:new sn(0,0,1,1)}}}),P=new ji(v,z);return P.frustumCulled=!1,P}const x=p(f,!1),M=p(d,!0),A=[];function R(y,S){if(S<.045){o.render(y,n);return}const{x:z,y:P}=g;_.setFromMatrixPosition(y.matrixWorld).applyMatrix4(n.matrixWorldInverse);const G=.5*P*n.projectionMatrix.elements[5]/-_.z*Math.max(y.scale.x,y.scale.y*.64)*4.25;_.applyMatrix4(n.projectionMatrix);const F=(_.x+1)*z/2-G/2,L=(1-_.y)*P/2-G/2;if(F>=z||L>=P||F+G<0||L+G<0)return;h.setViewOffset(z,P,F,L,G,G),o.setRenderTarget(f),o.clear(),o.render(y,h);const q=S/256;x.material.uniforms.stepUV.value.set(q,0),o.setRenderTarget(d),o.render(x,n),M.material.uniforms.stepUV.value.set(0,q),M.material.uniforms.region.value.set(_.x,_.y,G/z,G/P),o.setRenderTarget(null),o.render(M,n)}return{render(y){o.getSize(g),n.updateMatrixWorld(),h.position.copy(n.position),h.quaternion.copy(n.quaternion),a.updateMatrixWorld(!0),A.length=0;for(const z of y)z.material.uniforms.uOpacity.value>.001&&A.push(z);A.sort((z,P)=>z.renderOrder-P.renderOrder);const S=o.autoClear;o.autoClear=!1;try{o.clear();for(const z of A)R(z,z.userData.defocus)}finally{o.setRenderTarget(null),o.autoClear=S}},dispose(){f.dispose(),d.dispose(),v.dispose(),x.material.dispose(),M.material.dispose()}}}function nx(o){const n=document.createElement("canvas");n.width=32,n.height=18;const a=n.getContext("2d");a.drawImage(o,0,0,32,18);const s=a.getImageData(0,0,32,18).data,u=Array.from({length:12},()=>[0,0,0,0]);for(let v=0;v<s.length;v+=4){const p=s[v],x=s[v+1],M=s[v+2],A=Math.max(p,x,M),R=A-Math.min(p,x,M);if(R<12||A<34||s[v+3]<140)continue;const y=A===p?(x-M)/R:A===x?2+(M-p)/R:4+(p-x)/R,S=u[(Math.round(y*2)+12)%12],z=R*(R/A);S[0]+=z*p,S[1]+=z*x,S[2]+=z*M,S[3]+=z}const[f,d,h,_]=u.sort((v,p)=>p[3]-v[3])[0];if(!_)return"rgb(142 151 165)";const g=Math.max(f,d,h);return"rgb("+[f,d,h].map(v=>Math.round(255*v/g)).join(" ")+")"}const Px=[{id:"work-01",title:"作品 01",imageUrl:"/images/work-01.webp"},{id:"work-02",title:"作品 02",imageUrl:"/images/work-02.webp"},{id:"work-03",title:"作品 03",imageUrl:"/images/work-03.webp"},{id:"work-04",title:"作品 04",imageUrl:"/images/work-04.webp"},{id:"work-05",title:"作品 05",imageUrl:"/images/work-05.webp"},{id:"work-06",title:"作品 06",imageUrl:"/images/work-06.webp"},{id:"work-07",title:"作品 07",imageUrl:"/images/work-07.webp"},{id:"work-08",title:"作品 08",imageUrl:"/images/work-08.webp"},{id:"work-09",title:"作品 09",imageUrl:"/images/work-09.webp"},{id:"work-10",title:"作品 10",imageUrl:"/images/work-10.webp"},{id:"work-11",title:"作品 11",imageUrl:"/images/work-11.webp"},{id:"work-12",title:"作品 12",imageUrl:"/images/work-12.webp"}],JR="_stage_1qqes_1",$R="_canvasHost_1qqes_13",t2="_bottomFade_1qqes_31",e2="_fallbackStrip_1qqes_46",n2="_fallbackCard_1qqes_57",i2="_badge_1qqes_74",a2="_light_1qqes_113",$r={stage:JR,canvasHost:$R,bottomFade:t2,fallbackStrip:e2,fallbackCard:n2,badge:i2,light:a2},_o=2.64,po=_o*694/1180,Uc=_o/po,r2=`
  uniform float uCurve;
  uniform float uAxis;
  uniform float uVelocity;
  uniform float uBendDir;
  uniform vec2 uTrail;
  varying vec2 vUv;

  void main() {
    // Grow the mesh on the trailing side only. Keep the artwork at its original scale.
    vUv = uv + min(uTrail, vec2(0.0)) + uv * abs(uTrail);
    vec3 pos = position;
    pos.xy += (vUv - uv) * vec2(${_o}, ${po});
    float nx = (vUv.x - 0.5) * 2.0;
    float ny = (vUv.y - 0.5) * 2.0;

    // 沿圆柱弧面自然弯曲
    float radial = mix(nx, ny, uAxis);
    pos.z -= radial * radial * uCurve;

    // 拖拽甩动时的柔性惯性倾斜
    float vel = clamp(uVelocity, -1.6, 1.6);
    pos.y += (1.0 - nx * nx) * vel * 0.12 * (1.0-uAxis);
    pos.z -= radial * vel * 0.14 * uBendDir;
    pos.x += ny * vel * 0.04;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,s2=`
  uniform sampler2D uTexture;
  uniform sampler2D uNext;
  uniform float uNextAspect;
  uniform float uMix;
  uniform vec4 uBounds;
  uniform vec4 uNextBounds;
  uniform float uHasTexture;
  uniform float uTexAspect;
  uniform float uPlaneAspect;
  uniform float uOpacity;
  uniform float uBrightness;
  uniform float uBlur;
  uniform float uCornerRadius;
  uniform float uAxis;
  uniform vec2 uTrail;
  varying vec2 vUv;

  vec2 coverUv(vec2 uv, float texAspect, float planeAspect) {
    vec2 s = vec2(1.0);
    if (texAspect > planeAspect) {
      s.x = planeAspect / max(texAspect, 0.001);
    } else {
      s.y = texAspect / max(planeAspect, 0.001);
    }
    return (uv - 0.5) * s + 0.5;
  }

  float roundedBoxSDF(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  vec4 sampleCard(sampler2D source, vec4 bounds, float aspect, vec2 uv, float blurAmt) {
    // 卡片绕到螺旋后侧露出背面时自动水平翻转 UV，避免画面与文字左右镜像
    vec2 orientedUv = gl_FrontFacing ? uv : (aspect >= 1.0 ? vec2(1.0 - uv.x, uv.y) : vec2(uv.x, 1.0 - uv.y));
    vec2 cUv = bounds.xy + bounds.zw * coverUv(orientedUv, aspect, uPlaneAspect);
    if (blurAmt < 0.0008) {
      return texture2D(source, clamp(cUv, 0.002, 0.998));
    }
    vec2 dir = vec2(blurAmt, blurAmt * 0.35);
    vec4 col = vec4(0.0);
    col += texture2D(source, clamp(cUv - dir * 1.6, 0.002, 0.998)) * 0.15;
    col += texture2D(source, clamp(cUv - dir * 0.8, 0.002, 0.998)) * 0.22;
    col += texture2D(source, clamp(cUv, 0.002, 0.998)) * 0.26;
    col += texture2D(source, clamp(cUv + dir * 0.8, 0.002, 0.998)) * 0.22;
    col += texture2D(source, clamp(cUv + dir * 1.6, 0.002, 0.998)) * 0.15;
    return col;
  }

  void main() {
    // 宽高比感知的平滑圆角裁切（SDF + fwidth 抗锯齿）
    vec2 p = (vUv - 0.5) * vec2(uPlaneAspect, 1.0);
    vec2 halfSize = vec2(uPlaneAspect * 0.5, 0.5);
    float dist = roundedBoxSDF(p, halfSize, uCornerRadius);
    float aa = max(fwidth(dist), 0.002);
    float mask = 1.0 - smoothstep(-aa, aa, dist);
    if (uHasTexture < 0.5) discard;
    // The offset SDF bounds the afterimage to the same rounded silhouette.
    // Only fragments behind the trailing edge pay for the chromatic samples.
    if (mask < 1.0 && dot(uTrail, uTrail) > 0.000004) {
      vec2 shift = uTrail * vec2(uPlaneAspect, 1.0);
      float endDist = roundedBoxSDF(p - shift, halfSize, uCornerRadius);
      float span = dist - endDist;
      if (span > aa && endDist < aa) {
        float t = clamp(dist / span, 0.0, 1.0);
        vec4 edge = sampleCard(uTexture, uBounds, uTexAspect, vUv - uTrail * (0.2 + t), 0.);
        float light = dot(edge.rgb, vec3(0.25, 0.6, 0.15));
        vec3 prism = mix(vec3(.12,.92,1.),vec3(.64,.37,1.),smoothstep(.0,.54,t));
        prism = mix(prism, vec3(1.,.28,.44), smoothstep(.42,.72,t));
        vec3 tint = mix(prism * (.68 + .32 * light), edge.rgb, .20);
        float fade = (1.0 - smoothstep(.0,1.,t)) * smoothstep(aa,5.0*aa,span);
        float alpha = .56 * fade * edge.a * uOpacity;
        gl_FragColor = vec4(tint, 1.) * alpha * (1.0 - mask);
        if (mask < .001) return;
        vec4 body = sampleCard(uTexture, uBounds, uTexAspect, vUv, uBlur);
        gl_FragColor += vec4(body.rgb*uBrightness,body.a) * (mask * uOpacity);
        return;
      }
    }
    if (mask <= 0.001) discard;
    // 100% 原始 sRGB 直出，无任何色彩滤镜或暗色蒙版
    // Images are premultiplied before filtering, including the mip levels.
    // Video frames are opaque. Preserve PNG alpha through the depth blur pass.
    vec4 texel = sampleCard(uTexture, uBounds, uTexAspect, vUv, uBlur);
    if (uMix > 0.0) {
      vec4 next = sampleCard(uNext, uNextBounds, uNextAspect, vUv, uBlur);
      texel = mix(texel, next, uMix);
    }
    gl_FragColor = vec4(texel.rgb * uBrightness, texel.a) * (mask * uOpacity);
  }
`,Bc=new Map,Cl=new Map;let ts=0;function o2(o){if(Bc.has(o))return Promise.resolve(Bc.get(o));if(Cl.has(o))return Cl.get(o);const n=new Promise(a=>{const s=new Image;s.crossOrigin="anonymous",s.decoding="async";const u=()=>{o.startsWith("blob:")||Bc.set(o,s),Cl.delete(o),a(s)};s.onload=()=>{typeof s.decode=="function"?s.decode().then(u,u):u()},s.onerror=()=>{Cl.delete(o),a(null)},s.src=o});return Cl.set(o,n),n}function ix(o){const n=(o||[]).filter(s=>s==null?void 0:s.imageUrl);if(n.length===0)return[];if(n.length>=10)return n;const a=[];for(let s=0;s<Math.ceil(12/n.length)*n.length;s+=1){const u=n[s%n.length];a.push({...u,id:`${u.id||s}-${s}`})}return a}function l2(o){const n=o.findIndex(s=>s.portrait);if(n<=0){const s=ix(o);return{items:s,count:s.length,split:-1}}const a=o.slice();for(const[s,u]of[[0,n],[n,o.length]]){const f=ix(o.slice(s,u));f.forEach((d,h)=>{const _={...d,workIndex:s+h%(u-s),offset:h,cycle:f.length};h<u-s?a[s+h]=_:a.push(_)})}return{items:a,count:o.length,split:n}}function u2(o,n,a,s){if(!o||!n||!a)return 0;const u=Math.min(.26,.25*n/Math.max(1,o)),f=Math.min(s,o/n),d=(o-f*u/2)/(n-u/2),h=Math.min(1,a/u),_=u*(h-h**3+.5*h**4);return d*a-(d-f)*_}function Nc(o,n){let a=(o%n+n)%n;return a>n/2&&(a-=n),a}function c2(o){var a;const n=(a=window.matchMedia)==null?void 0:a.call(window,"(prefers-reduced-motion: reduce)");return n?(n.addEventListener("change",o),()=>n.removeEventListener("change",o)):()=>{}}function f2(){var o,n;return!!((n=(o=window.matchMedia)==null?void 0:o.call(window,"(prefers-reduced-motion: reduce)"))!=null&&n.matches)}function d2({items:o=Px,entrance:n,appearance:a,autoRotateSpeed:s=.22,radiusX:u=3.25,radiusZ:f=2.4,verticalStep:d=.74,angleStep:h=1.06,cornerRadius:_=.065,showBottomFade:g=!0,backgroundOnly:v=!1,onCardClick:p}){const{items:x,count:M,split:A}=xn.useMemo(()=>l2(o),[o]),R=xn.useSyncExternalStore(c2,f2,()=>!1),[y,S]=xn.useState(!1),[z,P]=xn.useState(!1),D=!R&&!z,G=xn.useRef(null),F=xn.useRef(null),L=xn.useMemo(()=>{const j=new URLSearchParams(location.search);if(j.get("section")==="posters")return o.findIndex(k=>k.portrait);const ut=j.get("work");if(!ut)return-1;const gt=k=>(k==null?void 0:k.imageUrl.split("/").pop())===ut,ft=Number(j.get("item"));return gt(o[ft])?ft:o.findIndex(gt)},[o]),q=xn.useRef(!1),w=xn.useRef(null),C=xn.useRef(null),X=xn.useRef(p);return xn.useEffect(()=>{X.current=p},[p]),xn.useEffect(()=>{var br,us;if(!D){L>=0&&((us=(br=G.current)==null?void 0:br.querySelectorAll("[data-work]")[L])==null||us.scrollIntoView({block:"nearest",inline:"center"}));return}const j=C.current,ut=G.current;if(!j||!ut||x.length===0)return;let gt;try{gt=new ZR({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{queueMicrotask(()=>P(!0));return}gt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),gt.setClearColor(0,0),gt.toneMapping=Pa,j.appendChild(gt.domElement);const ft=new eT,k=new Oi(42,1,.1,100);k.position.set(0,0,8.2);const ot=new wl;ft.add(ot);const $=QR(gt,k,ot),Mt=new Ao(_o,po,32,20),Et=new nT(new Uint8Array([0,0,0,0]),1,1);Et.needsUpdate=!0;const Yt=Math.min(4,gt.capabilities.getMaxAnisotropy()),le=[Et];let Te=!1;const I=new Map,ht=new Map,et=(ct,Ht,Jt)=>{if(ht.has(Jt)){ct.uniforms.uTexture.value=ht.get(Jt),ct.uniforms.uHasTexture.value=1;const tt=ct.uniforms.uTexture.value.userData.bounds;ct.uniforms.uBounds.value=tt,ct.uniforms.uTexAspect.value=Ht.naturalWidth*tt.z/(Ht.naturalHeight*tt.w);return}I.has(Jt)||I.set(Jt,nx(Ht));const ce=new Un(Ht);ce.colorSpace=Oa,ce.premultiplyAlpha=!0,ce.minFilter=Sr,ce.magFilter=vi,ce.anisotropy=Yt,ce.needsUpdate=!0,ce.userData.bounds=ct.uniforms.uPlaneAspect.value<1?new sn(...rx(Ht)):new sn(0,0,1,1),ct.uniforms.uBounds.value=ce.userData.bounds,ht.set(Jt,ce),le.push(ce);const b=Ht.naturalWidth||Ht.width,V=Ht.naturalHeight||Ht.height;b&&V&&(ct.uniforms.uTexAspect.value=b*ce.userData.bounds.z/(V*ce.userData.bounds.w)),ct.uniforms.uTexture.value=ce,ct.uniforms.uHasTexture.value=1},rt=new Map,Tt=x.some(ct=>ct.video||ct.portrait);Tt&&(ts=0);const Ut=x.map((ct,Ht)=>{const Jt=new ca({vertexShader:r2,fragmentShader:s2,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:oa,uniforms:{uTexture:{value:Et},uHasTexture:{value:0},uBounds:{value:new sn(0,0,1,1)},uNextBounds:{value:new sn(0,0,1,1)},uNext:{value:Et},uNextAspect:{value:Uc},uMix:{value:0},uTexAspect:{value:Uc},uPlaneAspect:{value:ct.portrait?ct.aspect:Uc},uCurve:{value:.24},uAxis:{value:0},uTrail:{value:new Ge},uVelocity:{value:0},uBendDir:{value:1},uOpacity:{value:0},uBrightness:{value:1},uBlur:{value:0},uCornerRadius:{value:ct.portrait?_*ct.aspect:_}}}),ce=new ji(Mt,Jt),b=Bc.get(ct.imageUrl);if(ct.video){let V=rt.get(ct.imageUrl);if(!V){const tt=document.createElement("video");tt.muted=tt.playsInline=!0,tt.loop=!1,tt.preload=Ht>0&&ct.cover?"none":"auto";const J=new sT(tt);le.push(J),V={v:tt,texture:J,cards:[]},rt.set(ct.imageUrl,V);const Y=St=>{if(!(Te||V.cover)){I.set(ct.imageUrl,nx(St)),V.cover=new Un(St),V.cover.premultiplyAlpha=!0,V.cover.needsUpdate=!0,le.push(V.cover),V.aspect=St.width/St.height;for(const Lt of V.cards)Lt.userData.ready=!0,Lt!==ue&&Jn(Lt)}},dt=()=>{if(Te||V.cover||!tt.videoWidth)return;const St=document.createElement("canvas");St.width=tt.videoWidth,St.height=tt.videoHeight,St.getContext("2d").drawImage(tt,0,0),Y(St)};if(ct.cover){const St=new Image;St.onload=()=>Y(St),St.onerror=()=>tt.readyState>=2?dt():tt.addEventListener("loadeddata",dt,{once:!0}),St.src=spiralCards[ct.cover]||ct.cover}else tt.addEventListener("loadeddata",dt,{once:!0});tt.src=ct.imageUrl}V.cards.push(ce),ce.userData={index:Ht,reveal:0,ready:!1,entry:V}}else b?(et(Jt,b,ct.imageUrl),ce.userData={index:Ht,reveal:1,ready:!0}):(ce.userData={index:Ht,reveal:0,ready:!1},o2(spiralCards[ct.imageUrl]||ct.imageUrl).then(V=>{Te||!V||(et(Jt,V,ct.imageUrl),ce.userData.ready=!0)}));return ot.add(ce),ce}),Ct=M,Rt=new fT,Xt=w.current,O=new lt,Oe=new Ge(99,99);L>=0&&(ts=L,q.current=!0);let oe=!1;Tt&&(n==null?void 0:n.current.startIndex)!=null&&(ts=n.current.startIndex,delete n.current.startIndex,oe=ts>0,q.current=oe);const Vt=.115,W={progress:v?0:ts-(oe?.885:L>=0?Vt:0),target:v?0:ts,velocity:0,autoResumeAt:0,dragging:!1,dragMoved:!1,pointerId:null,lastX:0,lastY:0,mouseX:0,mouseY:0,camX:0,camY:0,hoveredIndex:-1,inView:!0,disposed:!1,lastScrollY:window.scrollY},se=()=>{const ct=Math.max(1,j.clientWidth),Ht=Math.max(1,j.clientHeight);gt.setSize(ct,Ht,!1),k.aspect=ct/Ht,k.position.z=Math.max(8.2,6.22/k.aspect),k.updateProjectionMatrix()};se();const Ft=new ResizeObserver(se);Ft.observe(j);const de=new IntersectionObserver(ct=>{W.inView=ct.some(Ht=>Ht.isIntersecting)},{threshold:.02});de.observe(ut);const Pe=(ct=2400)=>{W.autoResumeAt=performance.now()+ct},qe=ct=>{ee!=null&&ee.swap||(W.target=Math.round(W.target)+ct,Pe(2600))},U=(ct,Ht)=>{const Jt=j.getBoundingClientRect();if(Jt.width<=0||Jt.height<=0)return-1;Oe.x=(ct-Jt.left)/Jt.width*2-1,Oe.y=-((Ht-Jt.top)/Jt.height)*2+1,Rt.setFromCamera(Oe,k);const b=Rt.intersectObjects(Ut,!1).find(V=>V.object.material.uniforms.uOpacity.value>.035);return b?b.object.userData.index:-1},T=ct=>{if(!(ee!=null&&ee.swap)&&!(ct.button!==0&&ct.pointerType==="mouse")){W.dragging=!0,W.dragMoved=!1,W.startX=ct.clientX,W.startY=ct.clientY,W.pointerId=ct.pointerId,W.lastX=ct.clientX,W.lastY=ct.clientY,S(!0),Pe(3600);try{j.setPointerCapture(ct.pointerId)}catch{}}},it=ct=>{const Ht=j.getBoundingClientRect();if(Ht.width>0&&Ht.height>0&&(W.mouseX=((ct.clientX-Ht.left)/Ht.width-.5)*2,W.mouseY=((ct.clientY-Ht.top)/Ht.height-.5)*2),W.dragging&&W.pointerId===ct.pointerId){const Jt=ct.clientX-W.lastX,ce=ct.clientY-W.lastY;W.lastX=ct.clientX,W.lastY=ct.clientY,Math.abs(ct.clientX-W.startX)+Math.abs(ct.clientY-W.startY)>3&&(W.dragMoved=!0);const V=x[Dt(Math.round(W.progress))].portrait?-ce*.0055+Jt*.002:-Jt*.0052+ce*.0024;W.target+=V,Pe(3200);return}ct.pointerType==="mouse"&&(W.hoveredIndex=U(ct.clientX,ct.clientY))},mt=ct=>{var Jt;if(!W.dragging||W.pointerId!==ct.pointerId)return;const Ht=W.dragMoved;W.dragging=!1,W.pointerId=null,S(!1);try{j.releasePointerCapture(ct.pointerId)}catch{}if(!Ht){const ce=U(ct.clientX,ct.clientY);if(ce>=0){const b=Nc((x[ce].workIndex??ce)-W.progress,Ct);Math.abs(b)>.28?(A>=0?(Jt=F.current)==null||Jt.call(F,x[ce].workIndex):W.target=W.progress+b,Pe(2600)):typeof X.current=="function"&&X.current(x[ce],ce)}}},yt=()=>{Oe.set(99,99),W.mouseX=0,W.mouseY=0,W.hoveredIndex=-1},pt=ct=>{if(Tt){const Ht=Math.abs(ct.deltaY)>Math.abs(ct.deltaX)?ct.deltaY:ct.deltaX;performance.now()>=zi&&Math.abs(Ht)>2&&qe(Math.sign(Ht)),zi=performance.now()+180;return}Math.abs(ct.deltaX)>Math.abs(ct.deltaY)&&Math.abs(ct.deltaX)>3&&(ct.preventDefault(),W.target+=ct.deltaX*.0038,Pe(2200))},Wt=()=>{const ct=window.scrollY,Ht=ct-W.lastScrollY;W.lastScrollY=ct,W.inView&&!W.dragging&&Math.abs(Ht)<220&&(W.target+=Ht*.0022)},Ot=ct=>{var Ht,Jt;!W.inView||document.querySelector("dialog[open]")||(Jt=(Ht=ct.target)==null?void 0:Ht.closest)!=null&&Jt.call(Ht,"input, textarea, select, [contenteditable]")||(ct.key==="ArrowRight"||ct.key==="ArrowDown"?qe(1):(ct.key==="ArrowLeft"||ct.key==="ArrowUp")&&qe(-1))};v||(j.addEventListener("pointerdown",T),j.addEventListener("pointermove",it),j.addEventListener("pointerup",mt),j.addEventListener("pointercancel",mt),j.addEventListener("pointerleave",yt),j.addEventListener("wheel",pt,{passive:!1}),window.addEventListener("scroll",Wt,{passive:!0}),window.addEventListener("keydown",Ot));let Kt=0,te=performance.now();const At=n==null?void 0:n.current;let zt=(At==null?void 0:At.settings)||MM,ae=0,Qt=q.current?1:0,Pt=null,pe=-1,H=null,Nt=null;const Dt=ct=>(ct%Ct+Ct)%Ct,kt=new lt,bt=new lt,xt=new bo,Gt=new Ge,he=ct=>{k.position.x=W.camX,k.position.y=W.camY,k.lookAt(0,0,-.45);const{light:Ht,blur:Jt,size:ce,opacity:b=i0.opacity}=(a==null?void 0:a.current)||i0;Ht!==Nt&&(ut.style.setProperty("--light-strength",Ht/100),Nt=Ht);const V=ce/100,tt=1-jn.smoothstep(k.aspect,.78,1.05),J=Math.round(W.progress),Y=Dt(J),dt=ee!=null&&ee.swap?ee:null,St=dt?dt.from:W.progress,Lt=Dt(Math.round(St)),wt=!!x[Lt].portrait,qt=wt?-1:1,ne=(dt==null?void 0:dt.mix)??0,jt=wt?1-ne:ne,Me=jt*Math.PI/2,Ie=Math.cos(Me),Ze=Math.sin(Me);kt.set(-Ze,Ie,0);const He=Math.min(1.6,Math.abs(W.velocity)),Be=Lt-(wt?A:0),ie=wt?0:A,ze=wt?A:Ct-A,ve=qt*(Math.round(St)-St);let un=ve;if(dt){const Ve=dt.elapsed/dt.duration,ge=s*dt.duration*Ve*(1-Ve)*(wt?1-Ve:-Ve);un=jn.lerp(ve,-qt*Vt,ne)*(1-.78*Math.sin(Math.PI*ne))+ge}for(let Ve=0;Ve<Ut.length;Ve+=1){const ge=Ut[Ve],xe=ge.material.uniforms;if(ge.userData.ready&&ge.userData.reveal<1&&(ge.userData.reveal=ct>0?Math.min(1,ge.userData.reveal+ct*5.2):1),!!x[Ve].portrait!==wt){xe.uOpacity.value=0;continue}const yn=A<0?Nc(Ve-Lt,Ct):Nc(x[Ve].offset-Be,x[Ve].cycle),$n=qt*yn+un+qt*ae,yi=dt?ie+((Dt(dt.slot)-ie-yn)%ze+ze)%ze:Ve,Ar=Ut[yi].material.uniforms;xe.uMix.value=dt&&Ar.uHasTexture.value?jn.smoothstep(ne,.1,.9):0,xe.uNext.value=Ar.uTexture.value,xe.uNextAspect.value=Ar.uTexAspect.value,xe.uNextBounds.value=Ar.uBounds.value;const Re=Math.abs($n),Ha=$n*h,ti=Math.exp(-($n*$n)*.9),cs=$n*d+Math.sign($n)*(1-ti)*.24,li=jn.smoothstep(Re,.22,3.05),Xn=tt*Math.max(0,V-1)*3.4*ti**6,Gl=jn.lerp(u,3.38+tt*.69,jt),Xl=Math.sin(Ha)*Gl*(1-Xn),fs=cs*(1+jt*(.48-tt*.54)),kl=Ie*Xl+Ze*fs-W.camX*.13*ti,qc=Ze*Xl-Ie*fs-W.camY*.13*ti,kn=Math.cos(Ha)*f-f;bt.copy(ge.position),ge.position.set(kl,qc,kn),ge.quaternion.setFromAxisAngle(kt,Ha*.96),ge.rotateX($n*.04*(1-jt)),ge.rotateZ(-Math.sin(Ha)*.09-W.velocity*.025);const Co=W.hoveredIndex===Ve?.04:0,wo=.71+.6*ti**1.5+1.31*(V-1)*ti**4+Co*.5,ds=wt?xe:Ar,ha=ds.uHasTexture.value?ds.uTexAspect.value:.75,Do=Math.min(2.27+tt*.92,(2.36-tt*.12)/ha),Va=jn.lerp(_o,Do*ha,jt),Mi=jn.lerp(po,Do,jt);ge.scale.set(wo*Va/_o,wo*Mi/po,1);const pa=xe.uTrail.value;if(Gt.set(0,0),W.dragging&&W.dragMoved&&ct>0&&Re<2.1&&!dt){bt.sub(ge.position).applyQuaternion(xt.copy(ge.quaternion).invert());const No=Math.hypot(bt.x,bt.y)/ct,Lo=jn.smoothstep(No,.24,12)*(.25+.75*ti);Gt.set(bt.x,bt.y).setLength(.105*Lo*Math.min(Va,Mi)),Gt.x/=Va,Gt.y/=Mi}dt||Re>2.2?pa.set(0,0):(pa.lengthSq()||Gt.lengthSq())&&(pa.dot(Gt)<0&&pa.set(0,0),pa.lerp(Gt,1-Math.exp(-ct*(W.dragging?34:24))),pa.lengthSq()<4e-6&&pa.set(0,0)),xe.uPlaneAspect.value=Va/Mi,xe.uCornerRadius.value=_*Math.min(1,Va/Mi);const ql=ge.userData.ready?ge.userData.reveal:0,Yl=1-jn.smoothstep(Re,4.1,5.5),Uo=jn.lerp(1,b/100,li),Yc=Yl*ql*Qt*Uo,Wc=.89+.11*ti-.16*li,hs=.14+(1-ti)*.34,Ei=Math.max(0,He-.35)*(W.dragging?.0035:.008);ge.userData.defocus=Jt/100*li,xe.uAxis.value=jt,xe.uCurve.value=hs,xe.uVelocity.value=W.velocity,xe.uBendDir.value=Math.sign(Math.sin(Ha)||1),xe.uOpacity.value=Yc,xe.uBrightness.value=Wc,xe.uBlur.value=Math.min(.018,Ei),ge.renderOrder=Math.round((kn+10)*100)}Jt>0?$.render(Ut):gt.render(ft,k);const bn=Ut[Y],De=Y%o.length;De!==pe&&(pe=De,ut.setAttribute("aria-label",o[De].title||"3D 螺旋作品展示"));const oi=I.get(x[Y].imageUrl);oi&&oi!==H&&(ut.style.setProperty("--cover-light",oi),H=oi);let Ye=!1;if(q.current&&!W.dragging&&Math.abs(Oe.x)<=1&&(Tt?ue===bn:Math.abs(J-W.progress)<.32)&&(Rt.setFromCamera(Oe,k),Ye=Rt.intersectObject(bn,!1).length>0),Ye){const Ve=jn.clamp(W.velocity,-1.6,1.6);O.set(-Ve*.04,-po/2+Ve*.12*(1-jt),-bn.material.uniforms.uCurve.value*jt*jt).applyMatrix4(bn.matrixWorld).project(k);const ge=Xt.lastElementChild;ge.textContent!==x[Y].title&&(ge.textContent=x[Y].title);const xe=Xt.offsetWidth/2+8;Xt.style.left=jn.clamp((1+O.x)*j.clientWidth/2,xe,j.clientWidth-xe)+"px",Xt.style.top=(1-O.y)*j.clientHeight/2+"px"}Xt.dataset.visible=String(Ye)};let ue=null,_e=null,en=!1,ee=null,hn=0;function Jn(ct){const{entry:Ht}=ct.userData,Jt=ct.material.uniforms;Jt.uTexture.value=Ht.cover||Et,Jt.uTexAspect.value=Ht.aspect||Uc,Jt.uHasTexture.value=Ht.cover?1:0}const fa=document.createElement("canvas");fa.width=fa.height=12;const Tr=fa.getContext("2d",{willReadFrequently:!0});function da(ct){const{v:Ht,texture:Jt,cover:ce}=ct.userData.entry,b=ct.material.uniforms;!ct.userData.videoReady||b.uTexture.value===Jt||Ht.readyState<2||ce&&Ht.currentTime<Math.min(.6,Ht.duration/2)&&(Tr.drawImage(Ht,0,0,12,12),!Tr.getImageData(0,0,12,12).data.some((tt,J)=>J%4!==3&&tt>12))||(b.uTexture.value=Jt,b.uHasTexture.value=1,b.uTexAspect.value=Ht.videoWidth/Ht.videoHeight,ct.userData.ready=!0)}function Fn(ct){if(ue===ct)return;if(ue!=null&&ue.userData.entry){const{v:Jt}=ue.userData.entry;Jt.pause(),ue.userData.videoReady=!1,Jt.ended?_e=ue:(Jt.currentTime=0,Jn(ue))}if(_e&&ct&&(Jn(_e),_e.userData.entry.v.currentTime=0,_e=null),ue=ct,en=!1,!(ct!=null&&ct.userData.entry))return;const{v:Ht}=ct.userData.entry;Ht.play().then(()=>{var Jt;if(!(Te||ue!==ct)){{const ce=(Jt=Ut[(ct.userData.index+1)%Ct].userData.entry)==null?void 0:Jt.v;(ce==null?void 0:ce.preload)==="none"&&(ce.preload="auto")}ct.userData.videoReady=!0}}).catch(()=>{ue===ct&&(en=!0,Jn(ct))})}let zi=0,Nn=0,Pi=0;At&&(At.replay=()=>{zt=At.settings,Fn(null),ee=null,q.current=!1,Pt=null,Nn=Pi=zi=0,W.progress=W.target=W.velocity=W.autoResumeAt=0,W.camX=W.camY=0,yt()}),F.current=ct=>{const Ht=Math.round(W.progress),Jt=Dt(Ht),ce=A>=0&&!!x[ct].portrait==!!x[Jt].portrait?ct-Jt:Nc(ct-Ht,o.length);!ce&&q.current&&Math.round(W.target)===Ht||(q.current=!0,ae=0,Qt=1,ee=null,W.target=Ht+ce,Pe())};const Ii=ct=>{var tt;if(W.disposed)return;Kt=requestAnimationFrame(Ii);const Ht=Math.max(0,(ct-te)/1e3),Jt=Math.min(.05,Math.max(.001,Ht));if(te=ct,!W.inView||document.hidden){ue!=null&&ue.userData.entry&&Fn(null);return}if(!q.current){if(Pi+=Jt,!Ut[0].userData.ready&&Pi<1.5)return;Nn+=Jt;const J=EM(zt),Y=Math.max(0,J-Nn);q.current=Y<=Jt/2;const dt=Tt?Vt:0;if(Pt===null){const Lt=(tt=Ut[0].userData.entry)==null?void 0:tt.v.duration;Pt=x[0].video?2*Vt*1.45/Math.max(.5,Lt||4):s}const St=zt.turns*2*Math.PI/h;if(ae=dt+u2(St,J,Y,Pt),Qt=zt.fade?jn.smoothstep(Nn,0,zt.fade):1,q.current&&(Qt=1),!q.current){he(Jt);return}W.progress-=dt,ae=0,Tt||(W.target=W.progress+Pt/5.33)}const ce=W.progress;if(Tt)if(W.dragging){if(ee=null,W.dragMoved){Fn(null);const J=Math.round(W.progress),Y=J+Math.sign(W.target-J),dt=!!x[Dt(J)].portrait!=!!x[Dt(Y)].portrait,St=J+Math.sign(Y-J)*Vt,Lt=dt&&Math.abs(W.target-J)>Vt?St:W.target;W.progress+=(Lt-W.progress)*(1-Math.pow(.78,Jt*60))}}else{const J=Math.round(W.target);W.target=J;const Y=Ut[(J%Ct+Ct)%Ct];if(ue!==Y){if(Fn(null),(ee==null?void 0:ee.slot)===J||Math.abs(J-W.progress)>Vt+.001){if((ee==null?void 0:ee.slot)!==J){const St=W.progress,Lt=!!x[Dt(J)].portrait,wt=!!x[Dt(Math.round(St))].portrait!==Lt;ee={slot:J,from:St,elapsed:0,mix:0,swap:wt,wait:0,duration:wt?1.86:Lt?1.12:.85}}ee.swap&&(!Y.userData.ready||!Ut[Dt(Math.round(ee.from))].userData.ready)&&ee.wait<1.5?ee.wait+=Jt:ee.elapsed+=Jt;const dt=Math.min(1,ee.elapsed/ee.duration);if(ee.mix=dt*dt*(3-2*dt),ee.swap)W.progress=ee.mix<.5?ee.from:J-Vt;else{const St=Y.userData.entry?0:s*ee.duration;W.progress=jn.lerp(ee.from,J-Vt,ee.mix)-St*dt*dt*(1-dt)}dt===1&&(ee=null)}else ee=null;ee||(hn=W.progress,Fn(Y))}if(ue&&!ue.userData.entry){const dt=Dt(J+1);W.progress+=s*Math.min(Ht,.12);const St=!!x[dt].portrait!=!!x[Dt(J)].portrait,Lt=Ut[dt].userData.entry,wt=St?Vt:Lt?1-Vt:.5;W.progress>=J+wt&&(W.target=J+1,St||(hn=W.progress,Fn(Ut[dt])))}else if(ue){da(ue);const{v:dt}=ue.userData.entry,St=dt.duration>0?Math.min(1,dt.currentTime/dt.duration):0,Lt=St+.45*Math.sin(2*Math.PI*St)/(2*Math.PI);W.progress=jn.lerp(hn,J+Vt,Lt),(dt.ended||dt.error||en)&&(W.target=J+1)}}else{if(!W.dragging&&ct>=W.autoResumeAt&&s>0){const Y=W.hoveredIndex>=0?s*.36:s;W.target+=Jt*Y}const J=W.dragging?.22:.085;W.progress+=(W.target-W.progress)*(1-Math.pow(1-J,Jt*60))}const b=ee!=null&&ee.swap?0:(W.progress-ce)/Jt;W.velocity+=(b-W.velocity)*.16;const V=1-Math.exp(-4.2*Jt);W.camX+=(W.mouseX*.65-W.camX)*V,W.camY+=(-W.mouseY*.39-W.camY)*V,he(Jt)};return he(0),Kt=requestAnimationFrame(Ii),()=>{F.current=null,At&&(At.replay=null),Te=!0,ue=null,rt.forEach(({v:ct})=>{ct.pause(),ct.removeAttribute("src"),ct.load()}),W.disposed=!0,v||(ts=W.progress),cancelAnimationFrame(Kt),Ft.disconnect(),de.disconnect(),v||(j.removeEventListener("pointerdown",T),j.removeEventListener("pointermove",it),j.removeEventListener("pointerup",mt),j.removeEventListener("pointercancel",mt),j.removeEventListener("pointerleave",yt),j.removeEventListener("wheel",pt),window.removeEventListener("scroll",Wt),window.removeEventListener("keydown",Ot)),$.dispose(),Mt.dispose(),Ut.forEach(ct=>ct.material.dispose()),le.forEach(ct=>ct.dispose()),gt.dispose(),gt.domElement.remove()}},[a,n,x,M,A,L,D,s,u,f,d,h,_,v]),Dn.jsx("div",{ref:G,className:$r.stage,"aria-label":"3D 螺旋作品展示",children:D?Dn.jsxs(Dn.Fragment,{children:[Dn.jsx("div",{className:$r.light,"aria-hidden":"true"}),!1,Dn.jsx("div",{ref:C,className:$r.canvasHost,"data-dragging":y}),Dn.jsxs("div",{ref:w,className:$r.badge,children:[Dn.jsx("span",{children:Dn.jsx("img",{src:"./banner-arrow.svg",alt:""})}),Dn.jsx("strong",{})]}),g?Dn.jsx("div",{className:$r.bottomFade,"aria-hidden":"true"}):null]}):Dn.jsx("div",{className:$r.fallbackStrip,children:o.map(j=>Dn.jsx("div",{"data-work":"",className:$r.fallbackCard,style:j.portrait?{background:"transparent",border:"none",aspectRatio:j.aspect,flexBasis:"min(68vw,"+j.aspect*62+"svh)"}:void 0,children:j.video?Dn.jsx("video",{src:j.imageUrl,poster:j.cover,preload:"none",controls:!0,muted:!0,playsInline:!0,style:{width:"100%"}}):Dn.jsx("img",{onLoad:j.portrait?TM:void 0,src:j.imageUrl,alt:j.title||"",loading:"lazy",decoding:"async"})},j.id))})})}const h2=[{id:"work-0",title:"嫁金钗 联名Banner",menuTitle:"Jia Jin Chai Collab Banner",imageUrl:"./media/jiajinchai.mp4",video:!0,cover:"./media/bc4e8714e73206e81a491cf47872362b56248e21.webp"},{id:"work-1",title:"NCT WISH 联名Banner",menuTitle:"NCT WISH Collab Banner",imageUrl:"./media/nct.mp4",video:!0,cover:"./media/e75469e0b83742c90a892e6636b62de3aa000caa.webp"},{id:"work-2",title:"AND2BLE 联名Banner",menuTitle:"AND2BLE Collab Banner",imageUrl:"./media/and2ble.mp4",video:!0,cover:"./media/b9fb91b735599b809ebb018629a68e1a4007874f.webp"},{id:"work-3",title:"H2H 联名Banner",menuTitle:"H2H Collab Banner",imageUrl:"./media/h2h.mp4",video:!0,cover:"./media/b8913504c00cd207daf36c4e7546e05a23085729.webp"},{id:"work-4",title:"泡泡玛特 联名Banner",menuTitle:"POP MART Collab Banner",imageUrl:"./media/popmart.mp4",video:!0,cover:"./media/dd01387d114c4b1eddc461b6646f1d365e1e5758.webp"},{id:"work-5",title:"多邻国 · 活动海报",menuTitle:"多邻国 · 活动海报",imageUrl:"./media/25ea09ded43f2162755782bf4c4e23475de4df88.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-6",title:"剪映 · 活动海报",menuTitle:"剪映 · 活动海报",imageUrl:"./media/ea4407e662da0f772aa2734f7b91e4c53be4703e.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-7",title:"瑞幸咖啡 · 活动海报",menuTitle:"瑞幸咖啡 · 活动海报",imageUrl:"./media/eac3648e7f09d62be4053ffa15701c3ab6ccb478.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-8",title:"淘宝 · 活动海报",menuTitle:"淘宝 · 活动海报",imageUrl:"./media/8bce99ad64f6161d072af93141d6623e1751db9c.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-9",title:"卫龙 · 活动海报",menuTitle:"卫龙 · 活动海报",imageUrl:"./media/52faa81db316cd6a737624f1c00d8becae243ba7.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-10",title:"闲鱼 · 活动海报",menuTitle:"闲鱼 · 活动海报",imageUrl:"./media/3cb2ce6772e7861e6da731bcbb5fe4ec40c141e1.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-11",title:"Keep · 活动海报",menuTitle:"Keep · 活动海报",imageUrl:"./media/9e9e251a725f7b05288d4ad121c1bbb4c11b883d.png",video:!1,portrait:!0,aspect:.7692307692307693}],p2={light:5,blur:0,opacity:80,size:100},m2={turns:.2,speed:.95,fade:2.2},g2="in-play-index-theme";function ax(){try{const o=localStorage.getItem(g2);if(o)return o}catch{}return matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function _2(){const o=xn.useRef(null);o.current||(o.current=p2);const n=xn.useRef(null);n.current||(n.current={settings:m2});const[a,s]=xn.useState(h2),[u,f]=xn.useState(ax);return xn.useEffect(()=>{function d(v){parent.postMessage(v.type==="pointerdown"?"gallery:press":"gallery:drag",location.origin)}const h=["pointerdown","wheel","touchmove"];h.forEach(v=>window.addEventListener(v,d,{passive:!0}));const _=matchMedia("(prefers-color-scheme: dark)"),g=()=>f(ax());return _.addEventListener("change",g),window.addEventListener("pageshow",g),window.addEventListener("storage",g),()=>{h.forEach(v=>window.removeEventListener(v,d)),_.removeEventListener("change",g),window.removeEventListener("pageshow",g),window.removeEventListener("storage",g)}},[]),xn.useEffect(()=>{document.documentElement.dataset.theme=u},[u]),Dn.jsxs("main",{className:"hero-shell",children:[!1,a&&Dn.jsx(d2,{appearance:o,entrance:n,items:a.length?a:Px}),!1]})}yM.createRoot(document.getElementById("root")).render(Dn.jsx(xn.StrictMode,{children:Dn.jsx(_2,{})}));
