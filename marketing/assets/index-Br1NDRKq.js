(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var Zd={exports:{}},il={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gv;function cM(){if(Gv)return il;Gv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return il.Fragment=n,il.jsx=a,il.jsxs=a,il}var Xv;function fM(){return Xv||(Xv=1,Zd.exports=cM()),Zd.exports}var he=fM(),Kd={exports:{}},de={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kv;function dM(){if(kv)return de;kv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(B){return B===null||typeof B!="object"?null:(B=M&&B[M]||B["@@iterator"],typeof B=="function"?B:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function P(B,ct,K){this.props=B,this.context=ct,this.refs=S,this.updater=K||C}P.prototype.isReactComponent={},P.prototype.setState=function(B,ct){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,ct,"setState")},P.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function O(){}O.prototype=P.prototype;function U(B,ct,K){this.props=B,this.context=ct,this.refs=S,this.updater=K||C}var V=U.prototype=new O;V.constructor=U,y(V,P.prototype),V.isPureReactComponent=!0;var G=Array.isArray;function z(){}var k={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function w(B,ct,K){var $=K.ref;return{$$typeof:o,type:B,key:ct,ref:$!==void 0?$:null,props:K}}function I(B,ct){return w(B.type,ct,B.props)}function nt(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function lt(B){var ct={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(K){return ct[K]})}var _t=/\/+/g;function st(B,ct){return typeof B=="object"&&B!==null&&B.key!=null?lt(""+B.key):ct.toString(36)}function Y(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(z,z):(B.status="pending",B.then(function(ct){B.status==="pending"&&(B.status="fulfilled",B.value=ct)},function(ct){B.status==="pending"&&(B.status="rejected",B.reason=ct)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function at(B,ct,K,$,xt){var Lt=typeof B;(Lt==="undefined"||Lt==="boolean")&&(B=null);var Rt=!1;if(B===null)Rt=!0;else switch(Lt){case"bigint":case"string":case"number":Rt=!0;break;case"object":switch(B.$$typeof){case o:case n:Rt=!0;break;case v:return Rt=B._init,at(Rt(B._payload),ct,K,$,xt)}}if(Rt)return xt=xt(B),Rt=$===""?"."+st(B,0):$,G(xt)?(K="",Rt!=null&&(K=Rt.replace(_t,"$&/")+"/"),at(xt,ct,K,"",function(R){return R})):xt!=null&&(nt(xt)&&(xt=I(xt,K+(xt.key==null||B&&B.key===xt.key?"":(""+xt.key).replace(_t,"$&/")+"/")+Rt)),ct.push(xt)),1;Rt=0;var Tt=$===""?".":$+":";if(G(B))for(var kt=0;kt<B.length;kt++)$=B[kt],Lt=Tt+st($,kt),Rt+=at($,ct,K,Lt,xt);else if(kt=b(B),typeof kt=="function")for(B=kt.call(B),kt=0;!($=B.next()).done;)$=$.value,Lt=Tt+st($,kt++),Rt+=at($,ct,K,Lt,xt);else if(Lt==="object"){if(typeof B.then=="function")return at(Y(B),ct,K,$,xt);throw ct=String(B),Error("Objects are not valid as a React child (found: "+(ct==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":ct)+"). If you meant to render a collection of children, use an array instead.")}return Rt}function Z(B,ct,K){if(B==null)return B;var $=[],xt=0;return at(B,$,"","",function(Lt){return ct.call(K,Lt,xt++)}),$}function vt(B){if(B._status===-1){var ct=B._result,K=ct();K.then(function($){(B._status===0||B._status===-1)&&(B._status=1,B._result=$,K.status===void 0&&(K.status="fulfilled",K.value=$))},function($){(B._status===0||B._status===-1)&&(B._status=2,B._result=$,K.status===void 0&&(K.status="rejected",K.reason=$))}),B._status===-1&&(B._status=0,B._result=K)}if(B._status===1)return B._result.default;throw B._result}var Et=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ct=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(ct))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function Xt(B){var ct=k.T,K={};K.types=ct!==null?ct.types:null,k.T=K;try{var $=B(),xt=k.S;xt!==null&&xt(K,$),typeof $=="object"&&$!==null&&typeof $.then=="function"&&$.then(z,Et)}catch(Lt){Et(Lt)}finally{ct!==null&&K.types!==null&&(ct.types=K.types),k.T=ct}}function oe(B){var ct=k.T;if(ct!==null){var K=ct.types;K===null?ct.types=[B]:K.indexOf(B)===-1&&K.push(B)}else Xt(oe.bind(null,B))}var ye={map:Z,forEach:function(B,ct,K){Z(B,function(){ct.apply(this,arguments)},K)},count:function(B){var ct=0;return Z(B,function(){ct++}),ct},toArray:function(B){return Z(B,function(ct){return ct})||[]},only:function(B){if(!nt(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return de.Activity=p,de.Children=ye,de.Component=P,de.Fragment=a,de.Profiler=u,de.PureComponent=U,de.StrictMode=s,de.Suspense=_,de.ViewTransition=x,de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=k,de.__COMPILER_RUNTIME={__proto__:null,c:function(B){return k.H.useMemoCache(B)}},de.addTransitionType=oe,de.cache=function(B){return function(){return B.apply(null,arguments)}},de.cacheSignal=function(){return null},de.cloneElement=function(B,ct,K){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var $=y({},B.props),xt=B.key;if(ct!=null)for(Lt in ct.key!==void 0&&(xt=""+ct.key),ct)!D.call(ct,Lt)||Lt==="key"||Lt==="__self"||Lt==="__source"||Lt==="ref"&&ct.ref===void 0||($[Lt]=ct[Lt]);var Lt=arguments.length-2;if(Lt===1)$.children=K;else if(1<Lt){for(var Rt=Array(Lt),Tt=0;Tt<Lt;Tt++)Rt[Tt]=arguments[Tt+2];$.children=Rt}return w(B.type,xt,$)},de.createContext=function(B){return B={$$typeof:d,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:f,_context:B},B},de.createElement=function(B,ct,K){var $,xt={},Lt=null;if(ct!=null)for($ in ct.key!==void 0&&(Lt=""+ct.key),ct)D.call(ct,$)&&$!=="key"&&$!=="__self"&&$!=="__source"&&(xt[$]=ct[$]);var Rt=arguments.length-2;if(Rt===1)xt.children=K;else if(1<Rt){for(var Tt=Array(Rt),kt=0;kt<Rt;kt++)Tt[kt]=arguments[kt+2];xt.children=Tt}if(B&&B.defaultProps)for($ in Rt=B.defaultProps,Rt)xt[$]===void 0&&(xt[$]=Rt[$]);return w(B,Lt,xt)},de.createRef=function(){return{current:null}},de.forwardRef=function(B){return{$$typeof:h,render:B}},de.isValidElement=nt,de.lazy=function(B){return{$$typeof:v,_payload:{_status:-1,_result:B},_init:vt}},de.memo=function(B,ct){return{$$typeof:m,type:B,compare:ct===void 0?null:ct}},de.startTransition=Xt,de.unstable_useCacheRefresh=function(){return k.H.useCacheRefresh()},de.use=function(B){return k.H.use(B)},de.useActionState=function(B,ct,K){return k.H.useActionState(B,ct,K)},de.useCallback=function(B,ct){return k.H.useCallback(B,ct)},de.useContext=function(B){return k.H.useContext(B)},de.useDebugValue=function(){},de.useDeferredValue=function(B,ct){return k.H.useDeferredValue(B,ct)},de.useEffect=function(B,ct){return k.H.useEffect(B,ct)},de.useEffectEvent=function(B){return k.H.useEffectEvent(B)},de.useId=function(){return k.H.useId()},de.useImperativeHandle=function(B,ct,K){return k.H.useImperativeHandle(B,ct,K)},de.useInsertionEffect=function(B,ct){return k.H.useInsertionEffect(B,ct)},de.useLayoutEffect=function(B,ct){return k.H.useLayoutEffect(B,ct)},de.useMemo=function(B,ct){return k.H.useMemo(B,ct)},de.useOptimistic=function(B,ct){return k.H.useOptimistic(B,ct)},de.useReducer=function(B,ct,K){return k.H.useReducer(B,ct,K)},de.useRef=function(B){return k.H.useRef(B)},de.useState=function(B){return k.H.useState(B)},de.useSyncExternalStore=function(B,ct,K){return k.H.useSyncExternalStore(B,ct,K)},de.useTransition=function(){return k.H.useTransition()},de.version="19.3.1",de}var Yv;function Ep(){return Yv||(Yv=1,Kd.exports=dM()),Kd.exports}var on=Ep(),Qd={exports:{}},al={},Jd={exports:{}},$d={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qv;function hM(){return qv||(qv=1,(function(o){function n(Y,at){var Z=Y.length;Y.push(at);t:for(;0<Z;){var vt=Z-1>>>1,Et=Y[vt];if(0<u(Et,at))Y[vt]=at,Y[Z]=Et,Z=vt;else break t}}function a(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var at=Y[0],Z=Y.pop();if(Z!==at){Y[0]=Z;t:for(var vt=0,Et=Y.length,Xt=Et>>>1;vt<Xt;){var oe=2*(vt+1)-1,ye=Y[oe],B=oe+1,ct=Y[B];if(0>u(ye,Z))B<Et&&0>u(ct,ye)?(Y[vt]=ct,Y[B]=Z,vt=B):(Y[vt]=ye,Y[oe]=Z,vt=oe);else if(B<Et&&0>u(ct,Z))Y[vt]=ct,Y[B]=Z,vt=B;else break t}}return at}function u(Y,at){var Z=Y.sortIndex-at.sortIndex;return Z!==0?Z:Y.id-at.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var _=[],m=[],v=1,p=null,x=3,M=!1,b=!1,C=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function U(Y){for(var at=a(m);at!==null;){if(at.callback===null)s(m);else if(at.startTime<=Y)s(m),at.sortIndex=at.expirationTime,n(_,at);else break;at=a(m)}}function V(Y){if(C=!1,U(Y),!b)if(a(_)!==null)b=!0,G||(G=!0,nt());else{var at=a(m);at!==null&&st(V,at.startTime-Y)}}var G=!1,z=-1,k=5,D=-1;function w(){return y?!0:!(o.unstable_now()-D<k)}function I(){if(y=!1,G){var Y=o.unstable_now();D=Y;var at=!0;try{t:{b=!1,C&&(C=!1,P(z),z=-1),M=!0;var Z=x;try{e:{for(U(Y),p=a(_);p!==null&&!(p.expirationTime>Y&&w());){var vt=p.callback;if(typeof vt=="function"){p.callback=null,x=p.priorityLevel;var Et=vt(p.expirationTime<=Y);if(Y=o.unstable_now(),typeof Et=="function"){p.callback=Et,U(Y),at=!0;break e}p===a(_)&&s(_),U(Y)}else s(_);p=a(_)}if(p!==null)at=!0;else{var Xt=a(m);Xt!==null&&st(V,Xt.startTime-Y),at=!1}}break t}finally{p=null,x=Z,M=!1}at=void 0}}finally{at?nt():G=!1}}}var nt;if(typeof O=="function")nt=function(){O(I)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,_t=lt.port2;lt.port1.onmessage=I,nt=function(){_t.postMessage(null)}}else nt=function(){S(I,0)};function st(Y,at){z=S(function(){Y(o.unstable_now())},at)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(Y){switch(x){case 1:case 2:case 3:var at=3;break;default:at=x}var Z=x;x=at;try{return Y()}finally{x=Z}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(Y,at){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var Z=x;x=Y;try{return at()}finally{x=Z}},o.unstable_scheduleCallback=function(Y,at,Z){var vt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?vt+Z:vt):Z=vt,Y){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=Z+Et,Y={id:v++,callback:at,priorityLevel:Y,startTime:Z,expirationTime:Et,sortIndex:-1},Z>vt?(Y.sortIndex=Z,n(m,Y),a(_)===null&&Y===a(m)&&(C?(P(z),z=-1):C=!0,st(V,Z-vt))):(Y.sortIndex=Et,n(_,Y),b||M||(b=!0,G||(G=!0,nt()))),Y},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(Y){var at=x;return function(){var Z=x;x=at;try{return Y.apply(this,arguments)}finally{x=Z}}}})($d)),$d}var Wv;function pM(){return Wv||(Wv=1,Jd.exports=hM()),Jd.exports}var th={exports:{}},Vn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jv;function mM(){if(jv)return Vn;jv=1;var o=Ep();function n(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===d?d:""+M,children:v,containerInfo:p,implementation:x}}var _=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Vn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Vn.browser=function(v){return{$$typeof:f,_reason:v}},Vn.createPortal=function(v,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(n(299));return h(v,p,null,x)},Vn.flushSync=function(v){var p=_.T,x=s.p;try{if(_.T=null,s.p=2,v)return v()}finally{_.T=p,s.p=x,s.d.f()}},Vn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},Vn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Vn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var x=p.as,M=m(x,p.crossOrigin),b=typeof p.integrity=="string"?p.integrity:void 0,C=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:C}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:b,fetchPriority:C,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Vn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=m(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},Vn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,M=m(x,p.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Vn.preloadModule=function(v,p){if(typeof v=="string")if(p){var x=m(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},Vn.requestFormReset=function(v){s.d.r(v)},Vn.unstable_batchedUpdates=function(v,p){return v(p)},Vn.useFormState=function(v,p,x){return _.H.useFormState(v,p,x)},Vn.useFormStatus=function(){return _.H.useHostTransitionStatus()},Vn.version="19.3.1",Vn}var Zv;function gM(){if(Zv)return th.exports;Zv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),th.exports=mM(),th.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kv;function _M(){if(Kv)return al;Kv=1;var o=pM(),n=Ep(),a=gM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function d(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function h(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function _(t){if(f(t)!==t)throw Error(s(188))}function m(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return _(l),t;if(c===r)return _(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var g=!1,E=l.child;E;){if(E===i){g=!0,i=l,r=c;break}if(E===r){g=!0,r=l,i=c;break}E=E.sibling}if(!g){for(E=c.child;E;){if(E===i){g=!0,i=c,r=l;break}if(E===r){g=!0,r=c,i=l;break}E=E.sibling}if(!g)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function v(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=v(t),e!==null)return e;t=t.sibling}return null}function p(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&p(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function b(t){var e=[null,null],i=x(t);return i===null||C(e,t,i.child,{foundSelf:!1}),e}function C(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&C(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,P=null;function O(t,e,i){return t===i?!0:t===e?(S=t,!0):!1}function U(t,e,i){return t===i?(P=t,!1):t===e?(P!==null&&(S=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function G(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var z=Object.assign,k=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),nt=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),_t=Symbol.for("react.consumer"),st=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),at=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Xt=Symbol.for("react.activity"),oe=Symbol.for("react.legacy_hidden"),ye=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),ct=Symbol.for("react.recoverable"),K=Symbol.iterator;function $(t){return t===null||typeof t!="object"?null:(t=K&&t[K]||t["@@iterator"],typeof t=="function"?t:null)}var xt=Symbol.for("react.client.reference");function Lt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===xt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case I:return"Fragment";case lt:return"Profiler";case nt:return"StrictMode";case at:return"Suspense";case Z:return"SuspenseList";case Xt:return"Activity";case B:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case st:return t.displayName||"Context";case _t:return(t._context.displayName||"Context")+".Consumer";case Y:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return e=t.displayName||null,e!==null?e:Lt(t.type)||"Memo";case Et:e=t._payload,t=t._init;try{return Lt(t(e))}catch{}}return null}var Rt=Array.isArray,Tt=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,kt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,R={pending:!1,data:null,method:null,action:null},Be=[],le=-1;function $t(t){return{current:t}}function Nt(t){0>le||(t.current=Be[le],Be[le]=null,le--)}function ae(t,e){le++,Be[le]=t.current,t.current=e}var Vt=$t(null),fe=$t(null),ke=$t(null),Fe=$t(null);function N(t,e){switch(ae(ke,e),ae(fe,t),ae(Vt,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Q_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Q_(e),t=J_(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Nt(Vt),ae(Vt,t)}function T(){Nt(Vt),Nt(fe),Nt(ke)}function tt(t){var e=t.memoizedState;e!==null&&(Bs._currentValue=e.memoizedState,ae(Fe,t)),e=Vt.current;var i=J_(e,t.type);e!==i&&(ae(fe,t),ae(Vt,i))}function dt(t){fe.current===t&&(Nt(Vt),Nt(fe)),Fe.current===t&&(Nt(Fe),Bs._currentValue=R)}var yt,ft;function Ft(t){if(yt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);yt=e&&e[1]||"",ft=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+yt+t+ft}var Ct=!1;function qt(t,e){if(!t||Ct)return"";Ct=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Ot){var X=Ot}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Ot){X=Ot}pt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){X=Ot}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Ot){if(Ot&&X&&typeof Ot.stack=="string")return[Ot.stack,X.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],E=c[1];if(g&&E){var L=g.split(`
`),j=E.split(`
`);for(l=r=0;r<L.length&&!L[r].includes("DetermineComponentFrameRoot");)r++;for(;l<j.length&&!j[l].includes("DetermineComponentFrameRoot");)l++;if(r===L.length||l===j.length)for(r=L.length-1,l=j.length-1;1<=r&&0<=l&&L[r]!==j[l];)l--;for(;1<=r&&0<=l;r--,l--)if(L[r]!==j[l]){if(r!==1||l!==1)do if(r--,l--,0>l||L[r]!==j[l]){var it=`
`+L[r].replace(" at new "," at ");return t.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",t.displayName)),it}while(1<=r&&0<=l);break}}}finally{Ct=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Ft(i):""}function Qt(t,e){switch(t.tag){case 26:case 27:case 5:return Ft(t.type);case 16:return Ft("Lazy");case 13:return t.child!==e&&e!==null?Ft("Suspense Fallback"):Ft("Suspense");case 19:return Ft("SuspenseList");case 0:case 15:return qt(t.type,!1);case 11:return qt(t.type.render,!1);case 1:return qt(t.type,!0);case 31:return Ft("Activity");case 30:return Ft("ViewTransition");default:return""}}function bt(t){try{var e="",i=null;do e+=Qt(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Pt=Object.prototype.hasOwnProperty,re=o.unstable_scheduleCallback,Zt=o.unstable_cancelCallback,zt=o.unstable_shouldYield,ee=o.unstable_requestPaint,H=o.unstable_now,St=o.unstable_getCurrentPriorityLevel,wt=o.unstable_ImmediatePriority,Gt=o.unstable_UserBlockingPriority,Mt=o.unstable_NormalPriority,gt=o.unstable_LowPriority,Wt=o.unstable_IdlePriority,ue=o.log,Le=o.unstable_setDisableYieldValue,Me=null,mt=null;function Dt(t){if(typeof ue=="function"&&Le(t),mt&&typeof mt.setStrictMode=="function")try{mt.setStrictMode(Me,t)}catch{}}var se=Math.clz32?Math.clz32:qe,pe=Math.log,gn=Math.LN2;function qe(t){return t>>>=0,t===0?32:31-(pe(t)/gn|0)|0}var ve=256,un=262144,tn=4194304;function Ke(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function He(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=Ke(r):(g&=E,g!==0?l=Ke(g):i||(i=E&~t,i!==0&&(l=Ke(i))))):(E=r&~c,E!==0?l=Ke(E):g!==0?l=Ke(g):i||(i=r&~t,i!==0&&(l=Ke(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function bn(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Ni(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-se(i),l=1<<r;e|=t[r],i&=~l}return e}function la(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ri(){var t=tn;return tn<<=1,(tn&62914560)===0&&(tn=4194304),t}function cn(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function Dn(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ts(t,e,i,r,l,c){var g=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,L=t.expirationTimes,j=t.hiddenUpdates;for(i=g&~i;0<i;){var it=31-se(i),pt=1<<it;E[it]=0,L[it]=-1;var X=j[it];if(X!==null)for(j[it]=null,it=0;it<X.length;it++){var et=X[it];et!==null&&(et.lane&=-536870913)}i&=~pt}r!==0&&A(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~e))}function A(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-se(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function q(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-se(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function ot(t,e){var i=e&-e;return i=(i&42)!==0?1:rt(i),(i&(t.suspendedLanes|e))!==0?0:i}function rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Q(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function At(){var t=kt.p;return t!==0?t:(t=window.event,t===void 0?32:zv(t.type))}function It(t,e){var i=kt.p;try{return kt.p=t,e()}finally{kt.p=i}}var Ht=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Ht,jt="__reactProps$"+Ht,ie="__reactContainer$"+Ht,te="__reactEvents$"+Ht,Se="__reactListeners$"+Ht,Oe="__reactHandles$"+Ht,en="__reactResources$"+Ht,Ne="__reactMarker$"+Ht,De="__reactLoad$"+Ht;function Jt(t){delete t[Ut],delete t[jt],delete t[Se],delete t[Oe]}function Ve(t){var e;if(e=t[Ut])return e;for(var i=t.parentNode;i;){if(e=i[ie]||i[Ut]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=mv(t);t!==null;){if(i=t[Ut])return i;t=mv(t)}return e}t=i,i=t.parentNode}return null}function Ee(t){if(t=t[Ut]||t[ie]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function An(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function si(t){var e=t[en];return e||(e=t[en]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ze(t){t[Ne]=!0}function Ia(t){t[De]=void 0}var an=new Set,qn={};function vn(t,e){dn(t,e),dn(t+"Capture",e)}function dn(t,e){for(qn[t]=e,t=0;t<e.length;t++)an.add(e[t])}var Gn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),es={},Yi={};function wS(t){return Pt.call(Yi,t)?!0:Pt.call(es,t)?!1:Gn.test(t)?Yi[t]=!0:(es[t]=!0,!1)}var Pe=!1;function Ip(){var t=Pe;return Pe=!1,t}function Tl(t,e,i){if(wS(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function bl(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function ua(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function oi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Bp(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function DS(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(g){i=""+g,c.call(this,g)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(g){i=""+g},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Tc(t){if(!t._valueTracker){var e=Bp(t)?"checked":"value";t._valueTracker=DS(t,e,""+t[e])}}function Fp(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Bp(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var US=/[\n"\\]/g;function xi(t){return t.replace(US,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function bc(t,e,i,r,l,c,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),e!=null?g==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+oi(e)):t.value!==""+oi(e)&&(t.value=""+oi(e)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),e!=null?g==="number"&&t.value==e?Ac(t,oi(t.value)):Ac(t,oi(e)):i!=null?Ac(t,oi(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+oi(E):t.removeAttribute("name")}function Hp(t,e,i,r,l,c,g,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Tc(t);return}i=i!=null?""+oi(i):"",e=e!=null?""+oi(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Tc(t)}function Ac(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function ns(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+oi(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Vp(t,e,i){if(e!=null&&(e=""+oi(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+oi(i):""}function Gp(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(Rt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=oi(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Tc(t)}function is(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var NS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Xp(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||NS.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function kp(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Pe=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Xp(t,l,r),Pe=!0)}else for(var c in e)e.hasOwnProperty(c)&&Xp(t,c,e[c])}function Rc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var LS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),OS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Al(t){return OS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function qi(){}var Cc=null;function wc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var as=null,rs=null;function Yp(t){var e=Ee(t);if(e&&(t=e.stateNode)){var i=t[jt]||null;t:switch(t=e.stateNode,e.type){case"input":if(bc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+xi(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[jt]||null;if(!l)throw Error(s(90));bc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Fp(r)}break t;case"textarea":Vp(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&ns(t,!!i.multiple,e,!1)}}}var Dc=!1;function qp(t,e,i){if(Dc)return t(e,i);Dc=!0;try{var r=t(e);return r}finally{if(Dc=!1,(as!==null||rs!==null)&&(Au(),as&&(e=as,t=rs,rs=as=null,Yp(e),t)))for(e=0;e<t.length;e++)Yp(t[e])}}function mo(t,e){var i=t.stateNode;if(i===null)return null;var r=i[jt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var ca=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Uc=!1;if(ca)try{var go={};Object.defineProperty(go,"passive",{get:function(){Uc=!0}}),window.addEventListener("test",go,go),window.removeEventListener("test",go,go)}catch{Uc=!1}var Ba=null,Nc=null,Rl=null;function Wp(){if(Rl)return Rl;var t,e=Nc,i=e.length,r,l="value"in Ba?Ba.value:Ba.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var g=i-t;for(r=1;r<=g&&e[i-r]===l[c-r];r++);return Rl=l.slice(t,1<r?1-r:void 0)}function Cl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function wl(){return!0}function jp(){return!1}function Wn(t){function e(i,r,l,c,g){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?wl:jp,this.isPropagationStopped=jp,this}return z(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),e}var Fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Dl=Wn(Fa),_o=z({},Fa,{view:0,detail:0}),zS=Wn(_o),Lc,Oc,vo,Ul=z({},_o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==vo&&(vo&&t.type==="mousemove"?(Lc=t.screenX-vo.screenX,Oc=t.screenY-vo.screenY):Oc=Lc=0,vo=t),Lc)},movementY:function(t){return"movementY"in t?t.movementY:Oc}}),Zp=Wn(Ul),PS=z({},Ul,{dataTransfer:0}),IS=Wn(PS),BS=z({},_o,{relatedTarget:0}),zc=Wn(BS),FS=z({},Fa,{animationName:0,elapsedTime:0,pseudoElement:0}),HS=Wn(FS),VS=z({},Fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),GS=Wn(VS),XS=z({},Fa,{data:0}),Kp=Wn(XS),kS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},YS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function WS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=qS[t])?!!e[t]:!1}function Pc(){return WS}var jS=z({},_o,{key:function(t){if(t.key){var e=kS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Cl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?YS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pc,charCode:function(t){return t.type==="keypress"?Cl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Cl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ZS=Wn(jS),KS=z({},Ul,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qp=Wn(KS),QS=z({},Fa,{submitter:0}),JS=Wn(QS),$S=z({},_o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pc}),tx=Wn($S),ex=z({},Fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),nx=Wn(ex),ix=z({},Ul,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ax=Wn(ix),rx=z({},Fa,{newState:0,oldState:0,source:0}),sx=Wn(rx),ox=[9,13,27,32],Ic=ca&&"CompositionEvent"in window,So=null;ca&&"documentMode"in document&&(So=document.documentMode);var lx=ca&&"TextEvent"in window&&!So,Jp=ca&&(!Ic||So&&8<So&&11>=So),$p=" ",tm=!1;function em(t,e){switch(t){case"keyup":return ox.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function nm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ss=!1;function ux(t,e){switch(t){case"compositionend":return nm(e);case"keypress":return e.which!==32?null:(tm=!0,$p);case"textInput":return t=e.data,t===$p&&tm?null:t;default:return null}}function cx(t,e){if(ss)return t==="compositionend"||!Ic&&em(t,e)?(t=Wp(),Rl=Nc=Ba=null,ss=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Jp&&e.locale!=="ko"?null:e.data;default:return null}}var fx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function im(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!fx[t.type]:e==="textarea"}function am(t,e,i,r){as?rs?rs.push(r):rs=[r]:as=r,e=Nu(e,"onChange"),0<e.length&&(i=new Dl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var xo=null,yo=null;function dx(t){Y_(t,0)}function Nl(t){var e=An(t);if(Fp(e))return t}function rm(t,e){if(t==="change")return e}var sm=!1;if(ca){var Bc;if(ca){var Fc="oninput"in document;if(!Fc){var om=document.createElement("div");om.setAttribute("oninput","return;"),Fc=typeof om.oninput=="function"}Bc=Fc}else Bc=!1;sm=Bc&&(!document.documentMode||9<document.documentMode)}function lm(){xo&&(xo.detachEvent("onpropertychange",um),yo=xo=null)}function um(t){if(t.propertyName==="value"&&Nl(yo)){var e=[];am(e,yo,t,wc(t)),qp(dx,e)}}function hx(t,e,i){t==="focusin"?(lm(),xo=e,yo=i,xo.attachEvent("onpropertychange",um)):t==="focusout"&&lm()}function px(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Nl(yo)}function mx(t,e){if(t==="click")return Nl(e)}function gx(t,e){if(t==="input"||t==="change")return Nl(e)}function _x(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var li=typeof Object.is=="function"?Object.is:_x;function Mo(t,e){if(li(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Pt.call(e,l)||!li(t[l],e[l]))return!1}return!0}function Hc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function cm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function fm(t,e){var i=cm(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=cm(i)}}function dm(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?dm(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function hm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Hc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Hc(t.document)}return e}function Vc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var vx=ca&&"documentMode"in document&&11>=document.documentMode,os=null,Gc=null,Eo=null,Xc=!1;function pm(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Xc||os==null||os!==Hc(r)||(r=os,"selectionStart"in r&&Vc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Eo&&Mo(Eo,r)||(Eo=r,r=Nu(Gc,"onSelect"),0<r.length&&(e=new Dl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=os)))}function xr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var ls={animationend:xr("Animation","AnimationEnd"),animationiteration:xr("Animation","AnimationIteration"),animationstart:xr("Animation","AnimationStart"),transitionrun:xr("Transition","TransitionRun"),transitionstart:xr("Transition","TransitionStart"),transitioncancel:xr("Transition","TransitionCancel"),transitionend:xr("Transition","TransitionEnd")},kc={},mm={};ca&&(mm=document.createElement("div").style,"AnimationEvent"in window||(delete ls.animationend.animation,delete ls.animationiteration.animation,delete ls.animationstart.animation),"TransitionEvent"in window||delete ls.transitionend.transition);function yr(t){if(kc[t])return kc[t];if(!ls[t])return t;var e=ls[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in mm)return kc[t]=e[i];return t}var gm=yr("animationend"),_m=yr("animationiteration"),vm=yr("animationstart"),Sx=yr("transitionrun"),xx=yr("transitionstart"),yx=yr("transitioncancel"),Sm=yr("transitionend"),xm=new Map,Yc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Yc.push("scrollEnd");function Li(t,e){xm.set(t,e),vn(e,[t])}var Mx=0;function fa(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ii.identifierPrefix;var i=Mx++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function ym(t){if(t==null||typeof t=="string")return t;var e=null,i=Cs;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function da(t,e){return t=ym(t),e=ym(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Ll=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},yi=[],us=0,qc=0;function Ol(){for(var t=us,e=qc=us=0;e<t;){var i=yi[e];yi[e++]=null;var r=yi[e];yi[e++]=null;var l=yi[e];yi[e++]=null;var c=yi[e];if(yi[e++]=null,r!==null&&l!==null){var g=r.pending;g===null?l.next=l:(l.next=g.next,g.next=l),r.pending=l}c!==0&&Mm(i,l,c)}}function zl(t,e,i,r){yi[us++]=t,yi[us++]=e,yi[us++]=i,yi[us++]=r,qc|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Wc(t,e,i,r){return zl(t,e,i,r),Pl(t)}function Mr(t,e){return zl(t,null,null,e),Pl(t)}function Mm(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-se(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function Pl(t){if(50<Yo)throw Yo=0,bu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var cs={};function Ex(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,e,i,r){return new Ex(t,e,i,r)}function jc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ha(t,e){var i=t.alternate;return i===null?(i=$n(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Em(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Il(t,e,i,r,l,c){var g=0;if(r=t,typeof r=="function")jc(r)&&(g=1);else if(typeof r=="string")g=Qy(t,i,Vt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Xt:return t=$n(31,i,e,l),t.elementType=Xt,t.lanes=c,t;case I:return Er(i.children,l,c,e);case nt:g=8,l|=24;break;case lt:return t=$n(12,i,e,l|2),t.elementType=lt,t.lanes=c,t;case at:return t=$n(13,i,e,l),t.elementType=at,t.lanes=c,t;case Z:return t=$n(19,i,e,l),t.elementType=Z,t.lanes=c,t;case oe:case B:return t=l|32,t=$n(30,i,e,t),t.elementType=B,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case st:g=10;break t;case _t:g=9;break t;case Y:g=11;break t;case vt:g=14;break t;case Et:g=16,r=null;break t}g=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=$n(g,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function Er(t,e,i,r){return t=$n(7,t,r,e),t.lanes=i,t}function Zc(t,e,i){return t=$n(6,t,null,e),t.lanes=i,t}function Tm(t){var e=$n(18,null,null,0);return e.stateNode=t,e}function Kc(t,e,i){return e=$n(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var bm=new WeakMap;function Mi(t,e){if(typeof t=="object"&&t!==null){var i=bm.get(t);return i!==void 0?i:(e={value:t,source:e,stack:bt(e)},bm.set(t,e),e)}return{value:t,source:e,stack:bt(e)}}var fs=[],ds=0,Bl=null,To=0,Ei=[],Ti=0,Ha=null,Wi=1,ji="";function pa(t,e){fs[ds++]=To,fs[ds++]=Bl,Bl=t,To=e}function Am(t,e,i){Ei[Ti++]=Wi,Ei[Ti++]=ji,Ei[Ti++]=Ha,Ha=t;var r=Wi;t=ji;var l=32-se(r)-1;r&=~(1<<l),i+=1;var c=32-se(e)+l;if(30<c){var g=l-l%5;c=(r&(1<<g)-1).toString(32),r>>=g,l-=g,Wi=1<<32-se(e)+l|i<<l|r,ji=c+t}else Wi=1<<c|i<<l|r,ji=t}function Fl(t){t.return!==null&&(pa(t,1),Am(t,1,0))}function Qc(t){for(;t===Bl;)Bl=fs[--ds],fs[ds]=null,To=fs[--ds],fs[ds]=null;for(;t===Ha;)Ha=Ei[--Ti],Ei[Ti]=null,ji=Ei[--Ti],Ei[Ti]=null,Wi=Ei[--Ti],Ei[Ti]=null}function Rm(t,e){Ei[Ti++]=Wi,Ei[Ti++]=ji,Ei[Ti++]=Ha,Wi=e.id,ji=e.overflow,Ha=t}var Un=null,rn=null,Te=!1,Va=null,bi=!1,Jc=Error(s(519));function Ga(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw bo(Mi(e,t)),Jc}function Cm(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Ut]=t,e[jt]=r,i){case"dialog":Ae("cancel",e),Ae("close",e);break;case"iframe":case"object":case"embed":Ae("load",e);break;case"video":case"audio":for(i=0;i<Wo.length;i++)Ae(Wo[i],e);break;case"source":Ae("error",e);break;case"img":case"image":case"link":Ae("error",e),Ae("load",e);break;case"details":Ae("toggle",e);break;case"input":Ae("invalid",e),Hp(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ae("invalid",e);break;case"textarea":Ae("invalid",e),Gp(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||Z_(e.textContent,i)?(r.popover!=null&&(Ae("beforetoggle",e),Ae("toggle",e)),r.onScroll!=null&&Ae("scroll",e),r.onScrollEnd!=null&&Ae("scrollend",e),r.onClick!=null&&(e.onclick=qi),e=!0):e=!1,e||Ga(t,!0)}function Hl(t){for(Un=t.return;Un;)switch(Un.tag){case 5:case 31:case 13:bi=!1;return;case 27:case 3:bi=!0;return;default:Un=Un.return}}function hs(t){if(t!==Un)return!1;if(!Te)return Hl(t),Te=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||wd(t.type,t.memoizedProps)),i=!i),i&&rn&&Ga(t),Hl(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));rn=pv(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));rn=pv(t)}else e===27?(e=rn,ar(t.type)?(t=Bd,Bd=null,rn=t):rn=e):rn=Un?Ri(t.stateNode.nextSibling):null;return!0}function Tr(){rn=Un=null,Te=!1}function $c(){var t=Va;return t!==null&&(ni===null?ni=t:ni.push.apply(ni,t),Va=null),t}function bo(t){Va===null?Va=[t]:Va.push(t)}var tf=$t(null),br=null,ma=null;function Xa(t,e,i){ae(tf,e._currentValue),e._currentValue=i}function ga(t){t._currentValue=tf.current,Nt(tf)}function Vl(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function ef(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var L=0;L<e.length;L++)if(E.context===e[L]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),Vl(c.return,i,t),r||(g=null);break t}c=E.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(s(341));g.lanes|=i,c=g.alternate,c!==null&&(c.lanes|=i),Vl(g,i,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,g=l.alternate,g!==null&&(g.lanes|=i),Vl(l.return,i,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Ar(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var E=l.type;li(l.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(l===Fe.current){if(g=l.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Bs):t=[Bs])}l=l.return}return t!==null&&ef(e,t,i,r),e.flags|=262144,t!==null}function Gl(t){for(t=t.firstContext;t!==null;){if(!li(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Rr(t){br=t,ma=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Pn(t){return wm(br,t)}function Xl(t,e){return br===null&&Rr(t),wm(t,e)}function wm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},ma===null){if(t===null)throw Error(s(308));ma=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ma=ma.next=e;return i}var Tx=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},bx=o.unstable_scheduleCallback,Ax=o.unstable_NormalPriority,Sn={$$typeof:st,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function nf(){return{controller:new Tx,data:new Map,refCount:0}}function Ao(t){t.refCount--,t.refCount===0&&bx(Ax,function(){t.controller.abort()})}function Dm(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var Ro=null;function Rx(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Co=null,af=0,Cr=0,ps=null;function Cx(t,e){if(Co===null){var i=Co=[];af=0,Cr=xd(),ps={status:"pending",value:void 0,then:function(r){i.push(r)}}}return af++,e.then(Um,Um),e}function Um(){if(--af===0&&(Ro=null,Co!==null)){ps!==null&&(ps.status="fulfilled");var t=Co;Co=null,Cr=0,ps=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function wx(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Nm=Tt.S;Tt.S=function(t,e){if(T_=H(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Cx(t,e),Ro!==null)for(var i=Ns;i!==null;)Dm(i,Ro),i=i.next;if(i=t.types,i!==null){for(var r=Ns;r!==null;)Dm(r,i),r=r.next;if(Cr!==0){r=Ro,r===null&&(r=Ro=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Nm!==null&&Nm(t,e)};var wr=$t(null);function rf(){var t=wr.current;return t!==null?t:nn.pooledCache}function kl(t,e){e===null?ae(wr,wr.current):ae(wr,e.pool)}function Lm(){var t=rf();return t===null?null:{parent:Sn._currentValue,pool:t}}var ms=Error(s(460)),sf=Error(s(474)),Yl=Error(s(542)),ql={then:function(){}};function Om(t){return t=t.status,t==="fulfilled"||t==="rejected"}function zm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(qi,qi),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Im(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(qi,qi);else{if(t=nn,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Im(t),t}throw Ur=e,ms}}function Dr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Ur=i,ms):i}}var Ur=null;function Pm(){if(Ur===null)throw Error(s(459));var t=Ur;return Ur=null,t}function Im(t){if(t===ms||t===Yl)throw Error(s(483))}var gs=null,wo=0;function Wl(t){var e=wo;return wo+=1,gs===null&&(gs=[]),zm(gs,t,e)}function ka(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function jl(t,e){throw e.$$typeof===k?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Bm(t){function e(W,F){if(t){var J=W.deletions;J===null?(W.deletions=[F],W.flags|=16):J.push(F)}}function i(W,F){if(!t)return null;for(;F!==null;)e(W,F),F=F.sibling;return null}function r(W){for(var F=new Map;W!==null;)W.key===null?F.set(W.index,W):F.set(W.key,W),W=W.sibling;return F}function l(W,F){return W=ha(W,F),W.index=0,W.sibling=null,W}function c(W,F,J){return W.index=J,t?(J=W.alternate,J!==null?(J=J.index,J<F?(W.flags|=2,F):J):(W.flags|=134217730,F)):(W.flags|=1048576,F)}function g(W){return t&&W.alternate===null&&(W.flags|=134217730),W}function E(W,F,J,ht){return F===null||F.tag!==6?(F=Zc(J,W.mode,ht),F.return=W,F):(F=l(F,J),F.return=W,F)}function L(W,F,J,ht){var Yt=J.type;return Yt===I?(W=it(W,F,J.props.children,ht,J.key),ka(W,J),W):F!==null&&(F.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===Et&&Dr(Yt)===F.type)?(F=l(F,J.props),ka(F,J),F.return=W,F):(F=Il(J.type,J.key,J.props,null,W.mode,ht),ka(F,J),F.return=W,F)}function j(W,F,J,ht){return F===null||F.tag!==4||F.stateNode.containerInfo!==J.containerInfo||F.stateNode.implementation!==J.implementation?(F=Kc(J,W.mode,ht),F.return=W,F):(F=l(F,J.children||[]),F.return=W,F)}function it(W,F,J,ht,Yt){return F===null||F.tag!==7?(F=Er(J,W.mode,ht,Yt),F.return=W,F):(F=l(F,J),F.return=W,F)}function pt(W,F,J){if(typeof F=="string"&&F!==""||typeof F=="number"||typeof F=="bigint")return F=Zc(""+F,W.mode,J),F.return=W,F;if(typeof F=="object"&&F!==null){switch(F.$$typeof){case D:return J=Il(F.type,F.key,F.props,null,W.mode,J),ka(J,F),J.return=W,J;case w:return F=Kc(F,W.mode,J),F.return=W,F;case Et:return F=Dr(F),pt(W,F,J)}if(Rt(F)||$(F))return F=Er(F,W.mode,J,null),F.return=W,F;if(typeof F.then=="function")return pt(W,Wl(F),J);if(F.$$typeof===st)return pt(W,Xl(W,F),J);jl(W,F)}return null}function X(W,F,J,ht){var Yt=F!==null?F.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Yt!==null?null:E(W,F,""+J,ht);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case D:return J.key===Yt?L(W,F,J,ht):null;case w:return J.key===Yt?j(W,F,J,ht):null;case Et:return J=Dr(J),X(W,F,J,ht)}if(Rt(J)||$(J))return Yt!==null?null:it(W,F,J,ht,null);if(typeof J.then=="function")return X(W,F,Wl(J),ht);if(J.$$typeof===st)return X(W,F,Xl(W,J),ht);jl(W,J)}return null}function et(W,F,J,ht,Yt){if(typeof ht=="string"&&ht!==""||typeof ht=="number"||typeof ht=="bigint")return W=W.get(J)||null,E(F,W,""+ht,Yt);if(typeof ht=="object"&&ht!==null){switch(ht.$$typeof){case D:return W=W.get(ht.key===null?J:ht.key)||null,L(F,W,ht,Yt);case w:return W=W.get(ht.key===null?J:ht.key)||null,j(F,W,ht,Yt);case Et:return ht=Dr(ht),et(W,F,J,ht,Yt)}if(Rt(ht)||$(ht))return W=W.get(J)||null,it(F,W,ht,Yt,null);if(typeof ht.then=="function")return et(W,F,J,Wl(ht),Yt);if(ht.$$typeof===st)return et(W,F,J,Xl(F,ht),Yt);jl(F,ht)}return null}function Ot(W,F,J,ht){for(var Yt=null,Ce=null,ne=F,ce=F=0,Mn=null;ne!==null&&ce<J.length;ce++){ne.index>ce?(Mn=ne,ne=null):Mn=ne.sibling;var Ue=X(W,ne,J[ce],ht);if(Ue===null){ne===null&&(ne=Mn);break}t&&ne&&Ue.alternate===null&&e(W,ne),F=c(Ue,F,ce),Ce===null?Yt=Ue:Ce.sibling=Ue,Ce=Ue,ne=Mn}if(ce===J.length)return i(W,ne),Te&&pa(W,ce),Yt;if(ne===null){for(;ce<J.length;ce++)ne=pt(W,J[ce],ht),ne!==null&&(F=c(ne,F,ce),Ce===null?Yt=ne:Ce.sibling=ne,Ce=ne);return Te&&pa(W,ce),Yt}for(ne=r(ne);ce<J.length;ce++)Mn=et(ne,W,ce,J[ce],ht),Mn!==null&&(t&&(Ue=Mn.alternate,Ue!==null&&ne.delete(Ue.key===null?ce:Ue.key)),F=c(Mn,F,ce),Ce===null?Yt=Mn:Ce.sibling=Mn,Ce=Mn);return t&&ne.forEach(function(ur){return e(W,ur)}),Te&&pa(W,ce),Yt}function Kt(W,F,J,ht){if(J==null)throw Error(s(151));for(var Yt=null,Ce=null,ne=F,ce=F=0,Mn=null,Ue=J.next();ne!==null&&!Ue.done;ce++,Ue=J.next()){ne.index>ce?(Mn=ne,ne=null):Mn=ne.sibling;var ur=X(W,ne,Ue.value,ht);if(ur===null){ne===null&&(ne=Mn);break}t&&ne&&ur.alternate===null&&e(W,ne),F=c(ur,F,ce),Ce===null?Yt=ur:Ce.sibling=ur,Ce=ur,ne=Mn}if(Ue.done)return i(W,ne),Te&&pa(W,ce),Yt;if(ne===null){for(;!Ue.done;ce++,Ue=J.next())Ue=pt(W,Ue.value,ht),Ue!==null&&(F=c(Ue,F,ce),Ce===null?Yt=Ue:Ce.sibling=Ue,Ce=Ue);return Te&&pa(W,ce),Yt}for(ne=r(ne);!Ue.done;ce++,Ue=J.next())Ue=et(ne,W,ce,Ue.value,ht),Ue!==null&&(t&&(Mn=Ue.alternate,Mn!==null&&ne.delete(Mn.key===null?ce:Mn.key)),F=c(Ue,F,ce),Ce===null?Yt=Ue:Ce.sibling=Ue,Ce=Ue);return t&&ne.forEach(function(uM){return e(W,uM)}),Te&&pa(W,ce),Yt}function ge(W,F,J,ht){if(typeof J=="object"&&J!==null&&J.type===I&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case D:t:{for(var Yt=J.key;F!==null;){if(F.key===Yt){if(Yt=J.type,Yt===I){if(F.tag===7){i(W,F.sibling),ht=l(F,J.props.children),ka(ht,J),ht.return=W,W=ht;break t}}else if(F.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===Et&&Dr(Yt)===F.type){i(W,F.sibling),ht=l(F,J.props),ka(ht,J),ht.return=W,W=ht;break t}i(W,F);break}else e(W,F);F=F.sibling}J.type===I?(ht=Er(J.props.children,W.mode,ht,J.key),ka(ht,J),ht.return=W,W=ht):(ht=Il(J.type,J.key,J.props,null,W.mode,ht),ka(ht,J),ht.return=W,W=ht)}return g(W);case w:t:{for(Yt=J.key;F!==null;){if(F.key===Yt)if(F.tag===4&&F.stateNode.containerInfo===J.containerInfo&&F.stateNode.implementation===J.implementation){i(W,F.sibling),ht=l(F,J.children||[]),ht.return=W,W=ht;break t}else{i(W,F);break}else e(W,F);F=F.sibling}ht=Kc(J,W.mode,ht),ht.return=W,W=ht}return g(W);case Et:return J=Dr(J),ge(W,F,J,ht)}if(Rt(J))return Ot(W,F,J,ht);if($(J)){if(Yt=$(J),typeof Yt!="function")throw Error(s(150));return J=Yt.call(J),Kt(W,F,J,ht)}if(typeof J.then=="function")return ge(W,F,Wl(J),ht);if(J.$$typeof===st)return ge(W,F,Xl(W,J),ht);jl(W,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,F!==null&&F.tag===6?(i(W,F.sibling),ht=l(F,J),ht.return=W,W=ht):(i(W,F),ht=Zc(J,W.mode,ht),ht.return=W,W=ht),g(W)):i(W,F)}return function(W,F,J,ht){try{wo=0;var Yt=ge(W,F,J,ht);return gs=null,Yt}catch(ne){if(ne===ms||ne===Yl)throw ne;var Ce=$n(29,ne,null,W.mode);return Ce.lanes=ht,Ce.return=W,Ce}finally{}}}var Nr=Bm(!0),Fm=Bm(!1),Ya=!1;function of(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function lf(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function qa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Wa(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ge&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=Pl(t),Mm(t,null,i),e}return zl(t,r,e,i),Pl(t)}function Do(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,q(t,i)}}function uf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var g={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var cf=!1;function Uo(){if(cf){var t=ps;if(t!==null)throw t}}function No(t,e,i,r){cf=!1;var l=t.updateQueue;Ya=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var L=E,j=L.next;L.next=null,g===null?c=j:g.next=j,g=L;var it=t.alternate;it!==null&&(it=it.updateQueue,E=it.lastBaseUpdate,E!==g&&(E===null?it.firstBaseUpdate=j:E.next=j,it.lastBaseUpdate=L))}if(c!==null){var pt=l.baseState;g=0,it=j=L=null,E=c;do{var X=E.lane&-536870913,et=X!==E.lane;if(et?(Re&X)===X:(r&X)===X){X!==0&&X===Cr&&(cf=!0),it!==null&&(it=it.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ot=t,Kt=E;X=e;var ge=i;switch(Kt.tag){case 1:if(Ot=Kt.payload,typeof Ot=="function"){pt=Ot.call(ge,pt,X);break t}pt=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Kt.payload,X=typeof Ot=="function"?Ot.call(ge,pt,X):Ot,X==null)break t;pt=z({},pt,X);break t;case 2:Ya=!0}}X=E.callback,X!==null&&(t.flags|=64,et&&(t.flags|=8192),et=l.callbacks,et===null?l.callbacks=[X]:et.push(X))}else et={lane:X,tag:E.tag,payload:E.payload,callback:E.callback,next:null},it===null?(j=it=et,L=pt):it=it.next=et,g|=X;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;et=E,E=et.next,et.next=null,l.lastBaseUpdate=et,l.shared.pending=null}}while(!0);it===null&&(L=pt),l.baseState=L,l.firstBaseUpdate=j,l.lastBaseUpdate=it,c===null&&(l.shared.lanes=0),tr|=g,t.lanes=g,t.memoizedState=pt}}function Hm(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function Vm(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Hm(i[t],e)}var ja=$t(null),Zl=$t(0);function Gm(t,e){t=ya,ae(Zl,t),ae(ja,e),ya=t|e.baseLanes}function ff(){ae(Zl,ya),ae(ja,ja.current)}function df(){ya=Zl.current,Nt(ja),Nt(Zl)}var In=$t(null),Xn=null;function Za(t){var e=t.alternate;ae(Bn,Bn.current&1),ae(In,t),Xn===null&&(e===null||ja.current!==null||e.memoizedState!==null)&&(Xn=t)}function hf(t){ae(Bn,Bn.current),ae(In,t),Xn===null&&(Xn=t)}function Xm(t){t.tag===22?(ae(Bn,Bn.current),ae(In,t),Xn===null&&(Xn=t)):Ka()}function Ka(){ae(Bn,Bn.current),ae(In,In.current)}function ui(t){Nt(In),Xn===t&&(Xn=null),Nt(Bn)}var Bn=$t(0);function Lo(t,e){ae(In,In.current),ae(Bn,e)}function pf(t){Nt(Bn),Nt(In),Xn===t&&(Xn=null)}function Kl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Pd(i)||Id(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var _a=0,me=null,Qe=null,xn=null,Ql=!1,_s=!1,Lr=!1,Jl=0,Oo=0,vs=null,Dx=0;function hn(){throw Error(s(321))}function mf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!li(t[i],e[i]))return!1;return!0}function gf(t,e,i,r,l,c){return _a=c,me=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Tt.H=t===null||t.memoizedState===null?Ag:Rg,Lr=!1,c=i(r,l),Lr=!1,_s&&(c=Ym(e,i,r,l)),km(t),c}function km(t){Tt.H=ru;var e=Qe!==null&&Qe.next!==null;if(_a=0,xn=Qe=me=null,Ql=!1,Oo=0,vs=null,e)throw Error(s(300));t===null||yn||(t=t.dependencies,t!==null&&Gl(t)&&(yn=!0))}function Ym(t,e,i,r){me=t;var l=0;do{if(_s&&(vs=null),Oo=0,_s=!1,25<=l)throw Error(s(301));if(l+=1,xn=Qe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Tt.H=Bx,c=e(i,r)}while(_s);return c}function Ux(){var t=Tt.H,e=t.useState()[0];return e=typeof e.then=="function"?zo(e):e,t=t.useState()[0],(Qe!==null?Qe.memoizedState:null)!==t&&(me.flags|=1024),e}function _f(){var t=Jl!==0;return Jl=0,t}function vf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function Sf(t){if(Ql){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Ql=!1}_a=0,xn=Qe=me=null,_s=!1,Oo=Jl=0,vs=null}function jn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?me.memoizedState=xn=t:xn=xn.next=t,xn}function _n(){if(Qe===null){var t=me.alternate;t=t!==null?t.memoizedState:null}else t=Qe.next;var e=xn===null?me.memoizedState:xn.next;if(e!==null)xn=e,Qe=t;else{if(t===null)throw me.alternate===null?Error(s(467)):Error(s(310));Qe=t,t={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},xn===null?me.memoizedState=xn=t:xn=xn.next=t}return xn}function $l(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zo(t){var e=Oo;return Oo+=1,vs===null&&(vs=[]),t=zm(vs,t,e),e=me,(xn===null?e.memoizedState:xn.next)===null&&(e=e.alternate,Tt.H=e===null||e.memoizedState===null?Ag:Rg),t}function tu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return zo(t);if(t.$$typeof===ct)return;if(t.$$typeof===st)return Pn(t)}throw Error(s(438,String(t)))}function xf(t){var e=null,i=me.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=me.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=$l(),me.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=ye;return e.index++,i}function va(t,e){return typeof e=="function"?e(t):e}function eu(t){var e=_n();return yf(e,Qe,t)}function yf(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=g=null,L=null,j=e,it=!1;do{var pt=j.lane&-536870913;if(pt!==j.lane?(Re&pt)===pt:(_a&pt)===pt){var X=j.revertLane;if(X===0)L!==null&&(L=L.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),pt===Cr&&(it=!0);else if((_a&X)===X){j=j.next,X===Cr&&(it=!0);continue}else pt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},L===null?(E=L=pt,g=c):L=L.next=pt,me.lanes|=X,tr|=X;pt=j.action,Lr&&i(c,pt),c=j.hasEagerState?j.eagerState:i(c,pt)}else X={lane:pt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},L===null?(E=L=X,g=c):L=L.next=X,me.lanes|=pt,tr|=pt;j=j.next}while(j!==null&&j!==e);if(L===null?g=c:L.next=E,!li(c,t.memoizedState)&&(yn=!0,it&&(i=ps,i!==null)))throw i;t.memoizedState=c,t.baseState=g,t.baseQueue=L,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Mf(t){var e=_n(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);li(c,e.memoizedState)||(yn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function qm(t,e,i){var r=me,l=_n(),c=Te;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var g=!li((Qe||l).memoizedState,i);if(g&&(l.memoizedState=i,yn=!0),l=l.queue,bf(Zm.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||g||xn!==null&&(xn.memoizedState.tag&1)!==0,Ss(t?9:8,{destroy:void 0},jm.bind(null,r,l,i,e),null),t){if(r.flags|=2048,nn===null)throw Error(s(349));c||(_a&127)!==0||Wm(r,e,i)}return i}function Wm(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=me.updateQueue,e===null?(e=$l(),me.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function jm(t,e,i,r){e.value=i,e.getSnapshot=r,Km(e)&&Qm(t)}function Zm(t,e,i){return i(function(){Km(e)&&Qm(t)})}function Km(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!li(t,i)}catch{return!0}}function Qm(t){var e=Mr(t,2);e!==null&&ii(e,t,2)}function Ef(t){var e=jn();if(typeof t=="function"){var i=t;if(t=i(),Lr){Dt(!0);try{i()}finally{Dt(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:va,lastRenderedState:t},e}function Jm(t,e,i,r){return t.baseState=i,yf(t,Qe,typeof r=="function"?r:va)}function Nx(t,e,i,r,l){if(au(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};Tt.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,$m(e,c)):(c.next=i.next,e.pending=i.next=c)}}function $m(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Tt.T,g={};g.types=c!==null?c.types:null,Tt.T=g;try{var E=i(l,r),L=Tt.S;L!==null&&L(g,E),tg(t,e,E)}catch(j){Tf(t,e,j)}finally{c!==null&&g.types!==null&&(c.types=g.types),Tt.T=c}}else try{c=i(l,r),tg(t,e,c)}catch(j){Tf(t,e,j)}}function tg(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){eg(t,e,r)},function(r){return Tf(t,e,r)}):eg(t,e,i)}function eg(t,e,i){e.status="fulfilled",e.value=i,ng(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,$m(t,i)))}function Tf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,ng(e),e=e.next;while(e!==r)}t.action=null}function ng(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function ig(t,e){return e}function ag(t,e){if(Te){var i=nn.formState;if(i!==null){t:{var r=me;if(Te){if(rn){e:{for(var l=rn,c=bi;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ri(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){rn=Ri(l.nextSibling),r=l.data==="F!";break t}}Ga(r)}r=!1}r&&(e=i[0])}}return i=jn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ig,lastRenderedState:e},i.queue=r,i=Eg.bind(null,me,r),r.dispatch=i,r=Ef(!1),c=Df.bind(null,me,!1,r.queue),r=jn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=Nx.bind(null,me,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function rg(t){var e=_n();return sg(e,Qe,t)}function sg(t,e,i){if(e=yf(t,e,ig)[0],t=eu(va)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=zo(e)}catch(g){throw g===ms?Yl:g}else r=e;e=_n();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(me.flags|=2048,Ss(9,{destroy:void 0},Lx.bind(null,l,i),null)),[r,c,t]}function Lx(t,e){t.action=e}function og(t){var e=_n(),i=Qe;if(i!==null)return sg(e,i,t);_n(),e=e.memoizedState,i=_n();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function Ss(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=me.updateQueue,e===null&&(e=$l(),me.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function lg(){return _n().memoizedState}function nu(t,e,i,r){var l=jn();me.flags|=t,l.memoizedState=Ss(1|e,{destroy:void 0},i,r===void 0?null:r)}function iu(t,e,i,r){var l=_n();r=r===void 0?null:r;var c=l.memoizedState.inst;Qe!==null&&r!==null&&mf(r,Qe.memoizedState.deps)?l.memoizedState=Ss(e,c,i,r):(me.flags|=t,l.memoizedState=Ss(1|e,c,i,r))}function ug(t,e){nu(8390656,8,t,e)}function bf(t,e){iu(2048,8,t,e)}function Ox(t){me.flags|=4;var e=me.updateQueue;if(e===null)e=$l(),me.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function cg(t){var e=_n().memoizedState;return Ox({ref:e,nextImpl:t}),function(){if((Ge&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function fg(t,e){return iu(4,2,t,e)}function dg(t,e){return iu(4,4,t,e)}function hg(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function pg(t,e,i){i=i!=null?i.concat([t]):null,iu(4,4,hg.bind(null,e,t),i)}function Af(){}function mg(t,e){var i=_n();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&mf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function gg(t,e){var i=_n();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&mf(e,r[1]))return r[0];if(r=t(),Lr){Dt(!0);try{t()}finally{Dt(!1)}}return i.memoizedState=[r,e],r}function Rf(t,e,i){return i===void 0||(_a&1073741824)!==0&&(Re&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=A_(),me.lanes|=t,tr|=t,i)}function _g(t,e,i,r){return li(i,e)?i:ja.current!==null?(t=Rf(t,i,r),li(t,e)||(yn=!0),t):(_a&106)===0||(_a&1073741824)!==0&&(Re&261930)===0?(yn=!0,t.memoizedState=i):(t=A_(),me.lanes|=t,tr|=t,e)}function vg(t,e,i,r,l){var c=kt.p;kt.p=c!==0&&8>c?c:8;var g=Tt.T,E={};E.types=g!==null?g.types:null,Tt.T=E,Df(t,!1,e,i);try{var L=l(),j=Tt.S;if(j!==null&&j(E,L),L!==null&&typeof L=="object"&&typeof L.then=="function"){var it=wx(L,r);Po(t,e,it,hi(t))}else Po(t,e,r,hi(t))}catch(pt){Po(t,e,{then:function(){},status:"rejected",reason:pt},hi())}finally{kt.p=c,g!==null&&E.types!==null&&(g.types=E.types),Tt.T=g}}function zx(){}function Cf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=Sg(t).queue;vg(t,l,e,R,i===null?zx:function(){return xg(t),i(r)})}function Sg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:R,baseState:R,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:va,lastRenderedState:R},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:va,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function xg(t){var e=Sg(t);e.next===null&&(e=t.alternate.memoizedState),Po(t,e.next.queue,{},hi())}function wf(){return Pn(Bs)}function yg(){return _n().memoizedState}function Mg(){return _n().memoizedState}function Px(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=hi();t=qa(i);var r=Wa(e,t,i);r!==null&&(ii(r,e,i),Do(r,e,i)),e={cache:nf()},t.payload=e;return}e=e.return}}function Ix(t,e,i){var r=hi();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},au(t)?Tg(e,i):(i=Wc(t,e,i,r),i!==null&&(ii(i,t,r),bg(i,e,r)))}function Eg(t,e,i){var r=hi();Po(t,e,i,r)}function Po(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(au(t))Tg(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var g=e.lastRenderedState,E=c(g,i);if(l.hasEagerState=!0,l.eagerState=E,li(E,g))return zl(t,e,l,0),nn===null&&Ol(),!1}catch{}finally{}if(i=Wc(t,e,l,r),i!==null)return ii(i,t,r),bg(i,e,r),!0}return!1}function Df(t,e,i,r){if(r={lane:2,revertLane:xd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},au(t)){if(e)throw Error(s(479))}else e=Wc(t,i,r,2),e!==null&&ii(e,t,2)}function au(t){var e=t.alternate;return t===me||e!==null&&e===me}function Tg(t,e){_s=Ql=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function bg(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,q(t,i)}}var ru={readContext:Pn,use:tu,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useLayoutEffect:hn,useInsertionEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useSyncExternalStore:hn,useId:hn,useHostTransitionStatus:hn,useFormState:hn,useActionState:hn,useOptimistic:hn,useMemoCache:hn,useCacheRefresh:hn,useEffectEvent:hn},Ag={readContext:Pn,use:tu,useCallback:function(t,e){return jn().memoizedState=[t,e===void 0?null:e],t},useContext:Pn,useEffect:ug,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,nu(4194308,4,hg.bind(null,e,t),i)},useLayoutEffect:function(t,e){return nu(4194308,4,t,e)},useInsertionEffect:function(t,e){nu(4,2,t,e)},useMemo:function(t,e){var i=jn();e=e===void 0?null:e;var r=t();if(Lr){Dt(!0);try{t()}finally{Dt(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=jn();if(i!==void 0){var l=i(e);if(Lr){Dt(!0);try{i(e)}finally{Dt(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=Ix.bind(null,me,t),[r.memoizedState,t]},useRef:function(t){var e=jn();return t={current:t},e.memoizedState=t},useState:function(t){t=Ef(t);var e=t.queue,i=Eg.bind(null,me,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:Af,useDeferredValue:function(t,e){var i=jn();return Rf(i,t,e)},useTransition:function(){var t=Ef(!1);return t=vg.bind(null,me,t.queue,!0,!1),jn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=me,l=jn();if(Te){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),nn===null)throw Error(s(349));(Re&127)!==0||Wm(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,ug(Zm.bind(null,r,c,t),[t]),r.flags|=2048,Ss(9,{destroy:void 0},jm.bind(null,r,c,i,e),null),i},useId:function(){var t=jn(),e=nn.identifierPrefix;if(Te){var i=ji,r=Wi;i=(r&~(1<<32-se(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=Jl++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=Dx++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:wf,useFormState:ag,useActionState:ag,useOptimistic:function(t){var e=jn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Df.bind(null,me,!0,i),i.dispatch=e,[t,e]},useMemoCache:xf,useCacheRefresh:function(){return jn().memoizedState=Px.bind(null,me)},useEffectEvent:function(t){var e=jn(),i={impl:t};return e.memoizedState=i,function(){if((Ge&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},Rg={readContext:Pn,use:tu,useCallback:mg,useContext:Pn,useEffect:bf,useImperativeHandle:pg,useInsertionEffect:fg,useLayoutEffect:dg,useMemo:gg,useReducer:eu,useRef:lg,useState:function(){return eu(va)},useDebugValue:Af,useDeferredValue:function(t,e){var i=_n();return _g(i,Qe.memoizedState,t,e)},useTransition:function(){var t=eu(va)[0],e=_n().memoizedState;return[typeof t=="boolean"?t:zo(t),e]},useSyncExternalStore:qm,useId:yg,useHostTransitionStatus:wf,useFormState:rg,useActionState:rg,useOptimistic:function(t,e){var i=_n();return Jm(i,Qe,t,e)},useMemoCache:xf,useCacheRefresh:Mg,useEffectEvent:cg},Bx={readContext:Pn,use:tu,useCallback:mg,useContext:Pn,useEffect:bf,useImperativeHandle:pg,useInsertionEffect:fg,useLayoutEffect:dg,useMemo:gg,useReducer:Mf,useRef:lg,useState:function(){return Mf(va)},useDebugValue:Af,useDeferredValue:function(t,e){var i=_n();return Qe===null?Rf(i,t,e):_g(i,Qe.memoizedState,t,e)},useTransition:function(){var t=Mf(va)[0],e=_n().memoizedState;return[typeof t=="boolean"?t:zo(t),e]},useSyncExternalStore:qm,useId:yg,useHostTransitionStatus:wf,useFormState:og,useActionState:og,useOptimistic:function(t,e){var i=_n();return Qe!==null?Jm(i,Qe,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:xf,useCacheRefresh:Mg,useEffectEvent:cg};function Uf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:z({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Nf={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=hi(),l=qa(r);l.payload=e,i!=null&&(l.callback=i),e=Wa(t,l,r),e!==null&&(ii(e,t,r),Do(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=hi(),l=qa(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Wa(t,l,r),e!==null&&(ii(e,t,r),Do(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=hi(),r=qa(i);r.tag=2,e!=null&&(r.callback=e),e=Wa(t,r,i),e!==null&&(ii(e,t,i),Do(e,t,i))}};function Cg(t,e,i,r,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,g):e.prototype&&e.prototype.isPureReactComponent?!Mo(i,r)||!Mo(l,c):!0}function wg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Nf.enqueueReplaceState(e,e.state,null)}function Or(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=z({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Dg(t){Ll(t)}function Ug(t){console.error(t)}function Ng(t){Ll(t)}function su(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Lg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Lf(t,e,i){return i=qa(i),i.tag=3,i.payload={element:null},i.callback=function(){su(t,e)},i}function Og(t){return t=qa(t),t.tag=3,t}function zg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Lg(e,i,r)}}var g=i.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Lg(e,i,r),typeof l!="function"&&(er===null?er=new Set([this]):er.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function Fx(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&Ar(e,i,l,!0),i=In.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Xn===null?Ru():i.alternate===null&&pn===0&&(pn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===ql?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),_d(t,r,l)),!1;case 22:return i.flags|=65536,r===ql?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),_d(t,r,l)),!1}throw Error(s(435,i.tag))}return _d(t,r,l),Ru(),!1}if(Te)return e=In.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==Jc&&(t=Error(s(422),{cause:r}),bo(Mi(t,i)))):(r!==Jc&&(e=Error(s(423),{cause:r}),bo(Mi(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=Mi(r,i),l=Lf(t.stateNode,r,l),uf(t,l),pn!==4&&(pn=2)),!1;var c=Error(s(520),{cause:r});if(c=Mi(c,i),ko===null?ko=[c]:ko.push(c),pn!==4&&(pn=2),e===null)return!0;r=Mi(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Lf(i.stateNode,r,t),uf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(er===null||!er.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Og(l),zg(l,t,i,r),uf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Of=Error(s(461)),yn=!1;function Rn(t,e,i,r){e.child=t===null?Fm(e,null,i,r):Nr(e,t.child,i,r)}function Pg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var g={};for(var E in r)E!=="ref"&&(g[E]=r[E])}else g=r;return Rr(e),r=gf(t,e,i,g,c,l),E=_f(),t!==null&&!yn?(vf(t,e,l),Sa(t,e,l)):(Te&&E&&Fl(e),e.flags|=1,Rn(t,e,r,l),e.child)}function Ig(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!jc(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,Bg(t,e,c,r,l)):(t=Il(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!Gf(t,l)){var g=c.memoizedProps;if(i=i.compare,i=i!==null?i:Mo,i(g,r)&&t.ref===e.ref)return Sa(t,e,l)}return e.flags|=1,t=ha(c,r),t.ref=e.ref,t.return=e,e.child=t}function Bg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(Mo(c,r)&&t.ref===e.ref)if(yn=!1,e.pendingProps=r=c,Gf(t,l))(t.flags&131072)!==0&&(yn=!0);else return e.lanes=t.lanes,Sa(t,e,l)}return zf(t,e,i,r,l)}function Fg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return Hg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&kl(e,c!==null?c.cachePool:null),c!==null?Gm(e,c):ff(),Xm(e);else return r=e.lanes=536870912,Hg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(kl(e,c.cachePool),Gm(e,c),Ka(),e.memoizedState=null):(t!==null&&kl(e,null),ff(),Ka());return Rn(t,e,l,i),e.child}function Io(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Hg(t,e,i,r,l){var c=rf();return c=c===null?null:{parent:Sn._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&kl(e,null),ff(),Xm(e),t!==null&&Ar(t,e,r,!0),e.childLanes=l,null}function ou(t,e){return e=lu({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Vg(t,e,i){return Nr(e,t.child,null,i),t=ou(e,e.pendingProps),t.flags|=2,ui(e),e.memoizedState=null,t}function Hx(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Te){if(r.mode==="hidden")return t=ou(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Io(null,t);if(hf(e),(t=rn)?(t=hv(t,bi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Wi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},i=Tm(t),i.return=e,e.child=i,Un=e,rn=null)):t=null,t===null)throw Ga(e);return e.lanes=536870912,null}return ou(e,r)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(hf(e),l)if(e.flags&256)e.flags&=-257,e=Vg(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(yn||Ar(t,e,i,!1),l=(i&t.childLanes)!==0,yn||l){if(ja.current===null){if(r=nn,r!==null&&(g=ot(r,i),g!==0&&g!==c.retryLane))throw c.retryLane=g,Mr(t,g),ii(r,t,g),Of;Ru()}e=Vg(t,e,i)}else t=c.treeContext,rn=Ri(g.nextSibling),Un=e,Te=!0,Va=null,bi=!1,t!==null&&Rm(e,t),e=ou(e,r),e.flags|=134221824;return e}return t=ha(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function xs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function zf(t,e,i,r,l){return Rr(e),i=gf(t,e,i,r,void 0,l),r=_f(),t!==null&&!yn?(vf(t,e,l),Sa(t,e,l)):(Te&&r&&Fl(e),e.flags|=1,Rn(t,e,i,l),e.child)}function Gg(t,e,i,r,l,c){return Rr(e),e.updateQueue=null,i=Ym(e,r,i,l),km(t),r=_f(),t!==null&&!yn?(vf(t,e,c),Sa(t,e,c)):(Te&&r&&Fl(e),e.flags|=1,Rn(t,e,i,c),e.child)}function Xg(t,e,i,r,l){if(Rr(e),e.stateNode===null){var c=cs,g=i.contextType;typeof g=="object"&&g!==null&&(c=Pn(g)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Nf,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},of(e),g=i.contextType,c.context=typeof g=="object"&&g!==null?Pn(g):cs,c.state=e.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Uf(e,i,g,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&Nf.enqueueReplaceState(c,c.state,null),No(e,r,c,l),Uo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,L=Or(i,E);c.props=L;var j=c.context,it=i.contextType;g=cs,typeof it=="object"&&it!==null&&(g=Pn(it));var pt=i.getDerivedStateFromProps;it=typeof pt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,it||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||j!==g)&&wg(e,c,r,g),Ya=!1;var X=e.memoizedState;c.state=X,No(e,r,c,l),Uo(),j=e.memoizedState,E||X!==j||Ya?(typeof pt=="function"&&(Uf(e,i,pt,r),j=e.memoizedState),(L=Ya||Cg(e,i,L,r,X,j,g))?(it||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=j),c.props=r,c.state=j,c.context=g,r=L):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,lf(t,e),g=e.memoizedProps,it=Or(i,g),c.props=it,pt=e.pendingProps,X=c.context,j=i.contextType,L=cs,typeof j=="object"&&j!==null&&(L=Pn(j)),E=i.getDerivedStateFromProps,(j=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==pt||X!==L)&&wg(e,c,r,L),Ya=!1,X=e.memoizedState,c.state=X,No(e,r,c,l),Uo();var et=e.memoizedState;g!==pt||X!==et||Ya||t!==null&&t.dependencies!==null&&Gl(t.dependencies)?(typeof E=="function"&&(Uf(e,i,E,r),et=e.memoizedState),(it=Ya||Cg(e,i,it,r,X,et,L)||t!==null&&t.dependencies!==null&&Gl(t.dependencies))?(j||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,et,L),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,et,L)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=et),c.props=r,c.state=et,c.context=L,r=it):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,xs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Nr(e,t.child,null,l),e.child=Nr(e,null,i,l)):Rn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=Sa(t,e,l),t}function kg(t,e,i,r){return Tr(),e.flags|=256,Rn(t,e,i,r),e.child}var Pf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function If(t){return{baseLanes:t,cachePool:Lm()}}function Bf(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=di),t}function Yg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(Bn.current&2)!==0),g&&(l=!0,e.flags&=-129),g=(e.flags&32)!==0,e.flags&=-33,t===null){if(Te){if(l?Za(e):Ka(),(t=rn)?(t=hv(t,bi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Wi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},i=Tm(t),i.return=e,e.child=i,Un=e,rn=null)):t=null,t===null)throw Ga(e);return Id(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Ka(),l=e.mode,c=lu({mode:"hidden",children:c},l),r=Er(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=If(i),r.childLanes=Bf(t,g,i),e.memoizedState=Pf,Io(null,r)):(Za(e),Ff(e,c))}var E=t.memoizedState;if(E!==null){var L=E.dehydrated;if(L!==null)return Vx(t,e,c,g,r,L,E,i)}return l?(Ka(),l=r.fallback,c=e.mode,E=t.child,L=E.sibling,r=ha(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,L!==null?l=ha(L,l):(l=Er(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Io(null,r),r=e.child,l=t.child.memoizedState,l===null?l=If(i):(c=l.cachePool,c!==null?(E=Sn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Lm(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=Bf(t,g,i),e.memoizedState=Pf,Io(t.child,r)):(Za(e),i=t.child,t=i.sibling,i=ha(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(g=e.deletions,g===null?(e.deletions=[t],e.flags|=16):g.push(t)),e.child=i,e.memoizedState=null,i)}function Ff(t,e){return e=lu({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function lu(t,e){return t=$n(22,t,null,e),t.lanes=0,t}function uu(t,e,i){return Nr(e,t.child,null,i),t=Ff(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Vx(t,e,i,r,l,c,g,E){if(i)return e.flags&256?(Za(e),e.flags&=-257,uu(t,e,E)):e.memoizedState!==null?(Ka(),e.child=t.child,e.flags|=128,null):(Ka(),c=l.fallback,g=e.mode,l=lu({mode:"visible",children:l.children},g),c=Er(c,g,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Nr(e,t.child,null,E),l=e.child,l.memoizedState=If(E),l.childLanes=Bf(t,r,E),e.memoizedState=Pf,Io(null,l));if(Za(e),Id(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var L=r.dgst;return r=L,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,bo({value:l,source:null,stack:null})),uu(t,e,E)}if(yn||Ar(t,e,E,!1),r=(E&t.childLanes)!==0,yn||r){if(ja.current!==null)return uu(t,e,E);if(r=nn,r!==null&&(l=ot(r,E),l!==0&&l!==g.retryLane))throw g.retryLane=l,Mr(t,l),ii(r,t,l),Of;return Pd(c)||Ru(),uu(t,e,E)}return Pd(c)?(e.flags|=192,e.child=t.child,null):(t=g.treeContext,rn=Ri(c.nextSibling),Un=e,Te=!0,Va=null,bi=!1,t!==null&&Rm(e,t),e=Ff(e,l.children),e.flags|=134221824,e)}function qg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Vl(t.return,e,i)}function Wg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&Kl(i)===null&&(e=t),t=t.sibling}return e}function cu(t,e,i,r,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(g.isBackwards=e,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=i,g.tailMode=l,g.treeForkCount=c)}function Hf(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function Vf(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var g=Bn.current;if(e.flags&128)return Lo(e,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,e.flags|=128):g&=1,Lo(e,g),l==="backwards"&&t!==null?(Hf(t),Rn(t,e,r,i),Hf(t)):Rn(t,e,r,i),r=Te?To:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&qg(t,i,e);else if(t.tag===19)qg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Wg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Hf(e)),cu(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&Kl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}cu(e,!0,i,null,c,r);break;case"together":cu(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Wg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),cu(e,!1,l,i,c,r)}return e.child}function jg(t,e,i){var r=e.pendingProps;return Xa(e,e.type,r.value),Rn(t,e,r.children,i),e.child}function Sa(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),tr|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(Ar(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=ha(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=ha(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function Gf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Gl(t)))}function Gx(t,e,i){switch(e.tag){case 3:N(e,e.stateNode.containerInfo),Xa(e,Sn,t.memoizedState.cache),Tr();break;case 27:case 5:tt(e);break;case 4:N(e,e.stateNode.containerInfo);break;case 10:Xa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,hf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Za(e),e.flags|=128,null;r=Ar(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Yg(t,e,i):(Za(e),t=Sa(t,e,i),t!==null?t.sibling:null)}Za(e);break;case 19:if(e.flags&128)return Vf(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(Ar(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return Vf(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Lo(e,Bn.current),r)break;return null;case 22:return e.lanes=0,Fg(t,e,i,e.pendingProps);case 24:Xa(e,Sn,t.memoizedState.cache)}return Sa(t,e,i)}function Zg(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)yn=!0;else{if(!Gf(t,i)&&(e.flags&128)===0)return yn=!1,Gx(t,e,i);yn=(t.flags&131072)!==0}else yn=!1,Te&&(e.flags&1048576)!==0&&Am(e,To,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=Dr(e.elementType),e.type=t,typeof t=="function")jc(t)?(r=Or(t,r),e.tag=1,e=Xg(null,e,t,r,i)):(e.tag=0,e=zf(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===Y){e.tag=11,e=Pg(null,e,t,r,i);break t}else if(l===vt){e.tag=14,e=Ig(null,e,t,r,i);break t}else if(l===st){e.tag=10,e.type=t,e=jg(null,e,i);break t}}throw e=Lt(t)||t,Error(s(306,e,""))}}return e;case 0:return zf(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Or(r,e.pendingProps),Xg(t,e,r,l,i);case 3:t:{if(N(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,lf(t,e),No(e,r,null,i);var g=e.memoizedState;if(r=g.cache,Xa(e,Sn,r),r!==c.cache&&ef(e,[Sn],i,!0),Uo(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=kg(t,e,r,i);break t}else if(r!==l){l=Mi(Error(s(424)),e),bo(l),e=kg(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(rn=Ri(t.firstChild),Un=e,Te=!0,Va=null,bi=!0,i=Fm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(Tr(),r===l){e=Sa(t,e,i);break t}Rn(t,e,r,i)}e=e.child}return e;case 26:return xs(t,e),t===null?(i=xv(e.type,null,e.pendingProps,null))?e.memoizedState=i:Te||(e.stateNode=$_(e.type,e.pendingProps,ke.current,e)):e.memoizedState=xv(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return tt(e),t===null&&Te&&(r=e.stateNode=gv(e.type,e.pendingProps,ke.current),Un=e,bi=!0,l=rn,ar(e.type)?(Bd=l,rn=Ri(r.firstChild)):rn=l),Rn(t,e,e.pendingProps.children,i),xs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Te&&((l=r=rn)&&(r=Py(r,e.type,e.pendingProps,bi),r!==null?(e.stateNode=r,Un=e,rn=Ri(r.firstChild),bi=!1,l=!0):l=!1),l||Ga(e)),tt(e),l=e.type,c=e.pendingProps,g=t!==null?t.memoizedProps:null,r=c.children,wd(l,c)?r=null:g!==null&&wd(l,g)&&(e.flags|=32),e.memoizedState!==null&&(l=gf(t,e,Ux,null,null,i),Bs._currentValue=l),xs(t,e),Rn(t,e,r,i),e.child;case 6:return t===null&&Te&&((t=i=rn)&&(i=Iy(i,e.pendingProps,bi),i!==null?(e.stateNode=i,Un=e,rn=null,t=!0):t=!1),t||Ga(e)),null;case 13:return Yg(t,e,i);case 4:return N(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Nr(e,null,r,i):Rn(t,e,r,i),e.child;case 11:return Pg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,xs(t,e),Rn(t,e,r,i),e.child;case 8:return Rn(t,e,e.pendingProps.children,i),e.child;case 12:return Rn(t,e,e.pendingProps.children,i),e.child;case 10:return jg(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Rr(e),l=Pn(l),r=r(l),e.flags|=1,Rn(t,e,r,i),e.child;case 14:return Ig(t,e,e.type,e.pendingProps,i);case 15:return Bg(t,e,e.type,e.pendingProps,i);case 19:return Vf(t,e,i);case 31:return Hx(t,e,i);case 22:return Fg(t,e,i,e.pendingProps);case 24:return Rr(e),r=Pn(Sn),t===null?(l=rf(),l===null&&(l=nn,c=nf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},of(e),Xa(e,Sn,l)):((t.lanes&i)!==0&&(lf(t,e),No(e,null,null,i),Uo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Xa(e,Sn,r)):(r=c.cache,Xa(e,Sn,r),r!==l.cache&&ef(e,[Sn],i,!0))),Rn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:Te&&Fl(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:xs(t,e),Rn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function xa(t){t.flags|=4}function Xf(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?Tv(e,r):Tv(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(D_())t.flags|=8192;else throw Ur=ql,sf}else t.flags&=-16777217}function Kg(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!bv(e))if(D_())t.flags|=8192;else throw Ur=ql,sf}function fu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?ri():536870912,t.lanes|=e,bs|=e)}function Bo(t,e){if(!Te)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function sn(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function Xx(t,e,i){var r=e.pendingProps;switch(Qc(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return sn(e),null;case 1:return sn(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),ga(Sn),T(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(hs(e)?xa(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,$c())),sn(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(xa(e),c!==null?(sn(e),Kg(e,c)):(sn(e),Xf(e,l,null,r,i))):c?c!==t.memoizedState?(xa(e),sn(e),Kg(e,c)):(sn(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&xa(e),sn(e),Xf(e,l,t,r,i)),null;case 27:if(dt(e),i=ke.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&xa(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return sn(e),e.subtreeFlags&=-33554433,null}t=Vt.current,hs(e)?Cm(e):(t=gv(l,r,i),e.stateNode=t,xa(e))}return sn(e),e.subtreeFlags&=-33554433,null;case 5:if(dt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&xa(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return sn(e),e.subtreeFlags&=-33554433,null}if(c=Vt.current,hs(e))Cm(e);else{var g=Zo(ke.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(l,{is:r.is}):g.createElement(l)}}c[Ut]=e,c[jt]=r;t:for(g=e.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break t;for(;g.sibling===null;){if(g.return===null||g.return===e)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}e.stateNode=c;t:switch(Hn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&xa(e)}}return sn(e),e.subtreeFlags&=-33554433,Xf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&xa(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=ke.current,hs(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=Un,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Ut]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||Z_(t.nodeValue,i)),t||Ga(e,!0)}else t=Zo(t).createTextNode(r),t[Ut]=e,e.stateNode=t}return sn(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=hs(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=e}else Tr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;sn(e),t=!1}else i=$c(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(ui(e),e):(ui(e),null);if((e.flags&128)!==0)throw Error(s(558))}return sn(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=hs(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Ut]=e}else Tr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;sn(e),l=!1}else l=$c(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ui(e),e):(ui(e),null)}return ui(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),fu(e,e.updateQueue),sn(e),null);case 4:return T(),t===null&&Td(e.stateNode.containerInfo),e.flags|=67108864,sn(e),null;case 10:return ga(e.type),sn(e),null;case 19:if(pf(e),r=e.memoizedState,r===null)return sn(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Bo(r,!1);else{if(pn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=Kl(t),c!==null){for(e.flags|=128,Bo(r,!1),t=c.updateQueue,e.updateQueue=t,fu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)Em(i,t),i=i.sibling;return Lo(e,Bn.current&1|2),Te&&pa(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&H()>Eu&&(e.flags|=128,l=!0,Bo(r,!1),e.lanes=4194304)}else{if(!l)if(t=Kl(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,fu(e,t),Bo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Te)return sn(e),null}else 2*H()-r.renderingStartTime>Eu&&i!==536870912&&(e.flags|=128,l=!0,Bo(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=H(),t.sibling=null,c=Bn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||Te?Lo(e,c):(i=c,ae(In,e),ae(Bn,i),Xn===null&&(Xn=e)),Te&&pa(e,r.treeForkCount),t}return sn(e),null;case 22:case 23:return ui(e),df(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(sn(e),e.subtreeFlags&6&&(e.flags|=8192)):sn(e),i=e.updateQueue,i!==null&&fu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&Nt(wr),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),ga(Sn),sn(e),null;case 25:return null;case 30:return e.flags|=33554432,sn(e),null}throw Error(s(156,e.tag))}function kx(t,e){switch(Qc(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ga(Sn),T(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return dt(e),null;case 31:if(e.memoizedState!==null){if(ui(e),e.alternate===null)throw Error(s(340));Tr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ui(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));Tr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return pf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return T(),null;case 10:return ga(e.type),null;case 22:case 23:return ui(e),df(),t!==null&&Nt(wr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ga(Sn),null;case 25:return null;default:return null}}function Qg(t,e){switch(Qc(e),e.tag){case 3:ga(Sn),T();break;case 26:case 27:case 5:dt(e);break;case 4:T();break;case 31:e.memoizedState!==null&&ui(e);break;case 13:ui(e);break;case 19:pf(e);break;case 10:ga(e.type);break;case 22:case 23:ui(e),df(),t!==null&&Nt(wr);break;case 24:ga(Sn)}}function Fo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,g=i.inst;r=c(),g.destroy=r}i=i.next}while(i!==l)}}catch(E){je(e,e.return,E)}}function Qa(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var g=r.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,l=e;var L=i,j=E;try{j()}catch(it){je(l,L,it)}}}r=r.next}while(r!==c)}}catch(it){je(e,e.return,it)}}function Jg(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{Vm(e,i)}catch(r){je(t,t.return,r)}}}function $g(t,e,i){i.props=Or(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){je(t,e,r)}}function Zi(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=fa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=sv(c)),r=l.ref;break;case 7:if(t.stateNode===null){var g=new pi(t);p(t.child,!1,Oy,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){je(t,e,E)}}function Fn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){je(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){je(t,e,l)}else i.current=null}function du(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)dv(t.stateNode,e[i])}function t_(t){for(var e=t.return;e!==null&&(Yf(e)&&dv(t.stateNode,e.stateNode),!kf(e));)e=e.return}function Ho(t){for(var e=t.return;e!==null&&(Yf(e)&&zy(t.stateNode,e.stateNode),!kf(e));)e=e.return}function kf(t){return t.tag===5||t.tag===3||t.tag===27}function Yf(t){return t&&t.tag===7&&t.stateNode!==null}function qf(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){je(t,t.return,l)}}function Wf(t,e,i){try{var r=t.stateNode;gy(r,t.type,i,e),r[jt]=e}catch(l){je(t,t.return,l)}}function e_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ar(t.type)||t.tag===4}function jf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||e_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ar(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Zf(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=qi)),du(t,r),Pe=!0;else if(l!==4&&(l===27&&(du(t,r),r=null,ar(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(Zf(t,e,i,r),t=t.sibling;t!==null;)Zf(t,e,i,r),t=t.sibling}function hu(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),du(t,r),Pe=!0;else if(l!==4&&(l===27&&(du(t,r),r=null,ar(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(hu(t,e,i,r),t=t.sibling;t!==null;)hu(t,e,i,r),t=t.sibling}function n_(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Hn(e,r,i),e[Ut]=t,e[jt]=i}catch(c){je(t,t.return,c)}}var pu=!1,ci=null;function i_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(pu=!0)}var Ki=null;function a_(){var t=Ki;return Ki=null,t}var ti=0;function ys(t,e,i,r,l){return ti=0,r_(t.child,e,i,r,l)}function r_(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var E=Nd(g);r.push(E),E.view&&(c=!0)}else c||Nd(g).view&&(c=!0);pu=!0,av(g,ti===0?e:e+"_"+ti,i),ti++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||r_(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Qi(t,e){for(;t!==null;)t.tag===5?rv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Qi(t.child,e)),t=t.sibling}function mu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(mu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=da(e.default,e.share),e!=="none"&&(ys(t,i,e,null,!1)||Qi(t.child,!1))}t=t.sibling}}function Kf(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=fa(r,i),c=da(r.default,i.paired?r.share:r.enter);c!=="none"?ys(t,l,c,null,!1)?(mu(t),i.paired||e||ws(t,r.onEnter)):Qi(t.child,!1):mu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Kf(t,e),t=t.sibling;else mu(t)}function Qf(t){if(ci!==null&&ci.size!==0){var e=ci;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=da(i.default,i.share);if(c!=="none"&&(ys(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,ws(t,i.onShare)):Qi(t.child,!1)),e.delete(r),e.size===0)break}}}Qf(t)}t=t.sibling}}}function Jf(t){if(t.tag===30){var e=t.memoizedProps,i=fa(e,t.stateNode),r=ci!==null?ci.get(i):void 0,l=da(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(ys(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ci.delete(i),ws(t,e.onShare)):ws(t,e.onExit):Qi(t.child,!1)),ci!==null&&Qf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Jf(t),t=t.sibling;else ci!==null&&Qf(t)}function s_(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=fa(e,t.stateNode);e=da(e.default,e.update),t.flags&=-5,e!=="none"&&ys(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&s_(t);t=t.sibling}}function $f(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Qi(t.child,!1))}$f(t)}t=t.sibling}}function gu(t){if(t.tag===30)t.stateNode.paired=null,Qi(t.child,!1),$f(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gu(t),t=t.sibling;else $f(t)}function o_(t){for(t=t.child;t!==null;)t.tag===30?Qi(t.child,!1):(t.subtreeFlags&33554432)!==0&&o_(t),t=t.sibling}function td(t,e,i,r,l,c,g){for(var E=!1;e!==null;){if(e.tag===5){var L=e.stateNode;if(c!==null&&ti<c.length){var j=c[ti],it=Nd(L);(j.view||it.view)&&(E=!0);var pt;if(pt=(t.flags&4)===0)if(it.clip)pt=!0;else{pt=j.rect;var X=it.rect;pt=pt.y!==X.y||pt.x!==X.x||pt.height!==X.height||pt.width!==X.width}pt&&(t.flags|=4),it.abs?it=!j.abs:(j=j.rect,it=it.rect,it=j.height!==it.height||j.width!==it.width),it&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&av(L,ti===0?i:i+"_"+ti,l),E&&(t.flags&4)!==0||(Ki===null&&(Ki=[]),Ki.push(L,ti===0?r:r+"_"+ti,e.memoizedProps)),ti++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&g?t.flags|=e.flags&32:td(t,e.child,i,r,l,c,g)&&(E=!0));e=e.sibling}return E}function l_(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=fa(i,r),c=da(i.default,i.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;ti=0,l=td(r,E,l,l,c,g,!1),(t.flags&4)!==0&&l&&ws(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&l_(t);t=t.sibling}}var Nn=!1,Ye=!1,Ji=!1,ed=!1,u_=typeof WeakSet=="function"?WeakSet:Set,Ln=null,$i=!1,Vo=!1,_u=!1,nd=!1;function Yx(t,e,i){if(t=t.containerInfo,Rd=Fs,t=hm(t),Vc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var E=0,L=-1,j=-1,it=0,pt=0,X=t,et=null;e:for(;;){for(var Ot;X!==r||c!==0&&X.nodeType!==3||(L=E+c),X!==g||l!==0&&X.nodeType!==3||(j=E+l),X.nodeType===3&&(E+=X.nodeValue.length),(Ot=X.firstChild)!==null;)et=X,X=Ot;for(;;){if(X===t)break e;if(et===r&&++it===c&&(L=E),et===g&&++pt===l&&(j=E),(Ot=X.nextSibling)!==null)break;X=et,et=X.parentNode}X=Ot}r=L===-1||j===-1?null:{start:L,end:j}}else r=null}r=r||{start:0,end:0}}else r=null;for(Cd={focusedElem:t,selectionRange:r},Fs=!1,i=(i&335544064)===i,Ln=e,e=i?9270:1024;Ln!==null;){if(t=Ln,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&Jf(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&i_(t),vu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&Jf(r),vu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&i_(t),vu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,Ln=r):(i&&s_(t),vu(i))}}ci=null}function vu(t){for(;Ln!==null;){var e=Ln,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var g=Or(e.type,l);i=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){je(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)zd(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":zd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=fa(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=da(l.default,l.update),l!=="none"&&ys(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,Ln=r;break}Ln=e.return}}function c_(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:ta(t,i),r&4&&Fo(5,i);break;case 1:if(ta(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(g){je(i,i.return,g)}else{var l=Or(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(g){je(i,i.return,g)}}r&64&&Jg(i),r&512&&Zi(i,i.return);break;case 3:if(ta(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{Vm(t,e)}catch(g){je(i,i.return,g)}}break;case 27:e===null&&r&4&&n_(i);case 26:case 5:ta(t,i),e===null&&r&4&&qf(i),r&512&&Zi(i,i.return);break;case 12:ta(t,i);break;case 31:ta(t,i),r&4&&p_(t,i);break;case 13:ta(t,i),r&4&&m_(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=iy.bind(null,i),By(t,i))));break;case 22:if(r=i.memoizedState!==null||Nn,!r){var c=e!==null&&e.memoizedState!==null||Ye;e=Nn,l=Ye,Nn=r,(Ye=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Pi(t,i,r)):ta(t,i),Nn=e,Ye=l}break;case 30:ta(t,i),r&512&&Zi(i,i.return);break;case 7:r&512&&Zi(i,i.return);default:ta(t,i)}}function id(t,e){for(t=t.child;t!==null;)f_(t,e),t=t.sibling}function f_(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(L){je(t,t.return,L)}ad(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Pe=!0}catch(L){je(t,t.return,L)}break;case 18:try{var E=t.stateNode;e?iv(E,!0):iv(t.stateNode,!1)}catch(L){je(t,t.return,L)}break;case 22:case 23:t.memoizedState===null&&id(t,e);break;default:id(t,e)}}function ad(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:f_(i,r);break t;case 22:i.memoizedState===null&&ad(i,r);break t;default:ad(i,r)}}t=t.sibling}}function d_(t){var e=t.alternate;e!==null&&(t.alternate=null,d_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Jt(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var ln=null,ei=!1;function Oi(t,e,i){for(i=i.child;i!==null;)h_(t,e,i),i=i.sibling}function h_(t,e,i){if(mt&&typeof mt.onCommitFiberUnmount=="function")try{mt.onCommitFiberUnmount(Me,i)}catch{}switch(i.tag){case 26:Ye||Fn(i,e),Oi(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Ye&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Ye||Fn(i,e),Ho(i);var r=ln,l=ei;ar(i.type)&&(ln=i.stateNode,ei=!1),Oi(t,e,i),_v(i.stateNode,i.type,i.memoizedProps),ln=r,ei=l;break;case 5:Ye||Fn(i,e),Ho(i);case 6:if(i.tag===6&&Ho(i),r=ln,l=ei,ln=null,Oi(t,e,i),ln=r,ei=l,ln!==null)if(ei)try{(ln.nodeType===9?ln.body:ln.nodeName==="HTML"?ln.ownerDocument.body:ln).removeChild(i.stateNode),Pe=!0}catch(c){je(i,e,c)}else try{ln.removeChild(i.stateNode),Pe=!0}catch(c){je(i,e,c)}break;case 18:ln!==null&&(ei?(t=ln,nv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Hs(t)):nv(ln,i.stateNode));break;case 4:r=ln,l=ei,ln=i.stateNode.containerInfo,ei=!0,Oi(t,e,i),ln=r,ei=l;break;case 0:case 11:case 14:case 15:Qa(2,i,e),Ye||Qa(4,i,e),Oi(t,e,i);break;case 1:Ye||(Fn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&$g(i,e,r)),Oi(t,e,i);break;case 21:Oi(t,e,i);break;case 22:Ye=(r=Ye)||i.memoizedState!==null,Oi(t,e,i),Ye=r;break;case 30:Fn(i,e),Oi(t,e,i);break;case 7:Ye||Fn(i,e),Oi(t,e,i);break;default:Oi(t,e,i)}}function p_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Hs(t)}catch(i){je(e,e.return,i)}}}function m_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Hs(t)}catch(i){je(e,e.return,i)}}function qx(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new u_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new u_),e;default:throw Error(s(435,t.tag))}}function Su(t,e){var i=qx(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=ay.bind(null,t,r);r.then(l,l)}})}function Zn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],g=t,E=e,L=E;t:for(;L!==null;){switch(L.tag){case 27:if(ar(L.type)){ln=L.stateNode,ei=!1;break t}break;case 5:ln=L.stateNode,ei=!1;break t;case 3:case 4:ln=L.stateNode.containerInfo,ei=!0;break t}L=L.return}if(ln===null)throw Error(s(160));h_(g,E,c),ln=null,ei=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)g_(e,t,i),e=e.sibling}var zi=null;function g_(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}Zn(e,t,i),Kn(t),l&4&&(Qa(3,t,t.return),Fo(3,t),Qa(5,t,t.return));break;case 1:Zn(e,t,i),Kn(t),l&512&&(Ye||r===null||Fn(r,r.return)),l&64&&Nn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=zi,Zn(e,t,i),Kn(t),l&512&&(Ye||r===null||Fn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Nn)t.stateNode=$_(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Ne]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Hn(r,e,i),r[Ut]=t,ze(r),e=r;break t;case"link":if(c=Ev("link","href",l).get(e+(i.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(g,1);break e}}r=l.createElement(e),Hn(r,e,i),l.head.appendChild(r);break;case"meta":if(c=Ev("meta","content",l).get(e+(i.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(g,1);break e}}r=l.createElement(e),Hn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Ut]=t,ze(r),e=r}t.stateNode=e}else Nn||Gd(c,t.type,t.stateNode);else t.stateNode=Mv(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Ye||e.parentNode.removeChild(e)):l.count--,i===null?Nn||Gd(c,t.type,t.stateNode):Mv(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Wf(t,t.memoizedProps,r.memoizedProps);break;case 27:Zn(e,t,i),Kn(t),l&512&&(Ye||r===null||Fn(r,r.return)),r!==null&&l&4&&Wf(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Ji,Ji=!1,Zn(e,t,i),Ji=c,Kn(t),l&512&&(Ye||r===null||Fn(r,r.return)),t.flags&32){e=t.stateNode;try{is(e,""),Pe=!0}catch(it){je(t,t.return,it)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,Wf(t,e,r!==null?r.memoizedProps:e)),l&1024&&(ed=!0);break;case 6:if(Zn(e,t,i),Kn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Pe=!0}catch(it){je(t,t.return,it)}}break;case 3:if(Pe=!1,Ou=null,c=zi,zi=Ko(e.containerInfo),Zn(e,t,i),zi=c,Kn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Hs(e.containerInfo)}catch(it){je(t,t.return,it)}ed&&(ed=!1,__(t)),Pe=!1;break;case 4:l=Ji,Ji=Nn,r=Ip(),c=zi,zi=Ko(t.stateNode.containerInfo),Zn(e,t,i),Kn(t),zi=c,Pe&&Vo&&(_u=!0),Pe=r,Ji=l;break;case 12:Zn(e,t,i),Kn(t);break;case 31:Zn(e,t,i),Kn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Su(t,e)));break;case 13:Zn(e,t,i),Kn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Mu=H()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Su(t,e)));break;case 22:c=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var E=Nn,L=Ye,j=Ji;Nn=E||c,Ji=j||c,Ye=L||g,Zn(e,t,i),Ye=L,Ji=j,Nn=E,Kn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||g||Nn||Ye||(e=g||Ye,i=Nn,r=Ye,Nn=c||Nn,Ye=e,Ja(t,2),Nn=i,Ye=r),!c&&Ji||id(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,Su(t,i))));break;case 19:Zn(e,t,i),Kn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Su(t,e)));break;case 30:l&512&&(Ye||r===null||Fn(r,r.return)),l=Ip(),c=Vo,g=(i&335544064)===i,E=t.memoizedProps,Vo=g&&da(E.default,E.update)!=="none",Zn(e,t,i),Kn(t),g&&r!==null&&Pe&&(t.flags|=4),Vo=c,Pe=l;break;case 21:break;case 7:l&512&&(Ye||r===null||Fn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Zn(e,t,i),Kn(t)}}function Kn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(e_(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Yf(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(kf(l))break;l=l.return}var g=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,L=jf(t);hu(t,L,E,g);break;case 5:var j=i.stateNode;i.flags&32&&(is(j,""),i.flags&=-33);var it=jf(t);hu(t,it,j,g);break;case 3:case 4:var pt=i.stateNode.containerInfo,X=jf(t);Zf(t,X,pt,g);break;default:throw Error(s(161))}}catch(et){je(t,t.return,et)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function __(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;__(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Fs=!0,e.reset(),Fs=!1),t=t.sibling}}function Ms(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)v_(e,t),e=e.sibling;else l_(e)}function v_(t,e){var i=t.alternate;if(i===null)Kf(t,!1);else switch(t.tag){case 3:if(nd=$i=!1,a_(),Ms(e,t),!$i&&!_u){if(t=Ki,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];rv(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),nd=!0}Ki=null;break;case 5:Ms(e,t);break;case 4:r=$i,$i=!1,Ms(e,t),$i&&(_u=!0),$i=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?Kf(t,!1):Ms(e,t));break;case 30:r=$i,l=a_(),$i=!1,Ms(e,t),$i&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;e=fa(c,g),g=fa(i.memoizedProps,g);var E=da(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,ti=0,e=td(t,i,e,g,E,c,!0),ti!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(ws(t,t.memoizedProps.onUpdate),Ki=l):l!==null&&(l.push.apply(l,Ki),Ki=l),$i=(t.flags&32)!==0?!0:r;break;default:Ms(e,t)}}function ta(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)c_(t,e.alternate,e),e=e.sibling}function Ja(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Qa(4,i,i.return),Ja(i,r);break;case 1:Fn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&$g(i,i.return,l),Ja(i,r);break;case 27:(r&2)!==0&&_v(i.stateNode,i.type,i.memoizedProps);case 5:Fn(i,i.return),i.tag!==5&&i.tag!==27||Ho(i),Ja(i,r);break;case 6:Ho(i);break;case 26:Fn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Ye||l.parentNode.removeChild(l),Ja(i,r);break;case 22:i.memoizedState===null&&Ja(i,r);break;case 30:Fn(i,i.return),Ja(i,r);break;case 7:Fn(i,i.return);default:Ja(i,r)}t=t.sibling}}function Pi(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,g=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Pi(l,c,i),Fo(4,c);break;case 1:if(Pi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(it){je(r,r.return,it)}if(r=c,l=r.updateQueue,l!==null){var L=r.stateNode;try{var j=l.shared.hiddenCallbacks;if(j!==null)for(l.shared.hiddenCallbacks=null,l=0;l<j.length;l++)Hm(j[l],L)}catch(it){je(r,r.return,it)}}E&&g&64&&Jg(c),Zi(c,c.return);break;case 27:(i&2)!==0&&n_(c);case 5:c.tag!==5&&c.tag!==27||t_(c),Pi(l,c,i),E&&r===null&&g&4&&qf(c),Zi(c,c.return);break;case 6:t_(c);break;case 26:L=c.stateNode,c.memoizedState!==null||L===null||Nn||Gd(Ko(L.ownerDocument),c.type,L),Pi(l,c,i),E&&r===null&&g&4&&qf(c),Zi(c,c.return);break;case 12:Pi(l,c,i);break;case 31:Pi(l,c,i),E&&g&4&&p_(l,c);break;case 13:Pi(l,c,i),E&&g&4&&m_(l,c);break;case 22:c.memoizedState===null&&Pi(l,c,i),Zi(c,c.return);break;case 30:Pi(l,c,i),Zi(c,c.return);break;case 7:Zi(c,c.return);default:Pi(l,c,i)}e=e.sibling}}function rd(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Ao(i))}function sd(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ao(t))}function Ai(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)S_(t,e,i,r),e=e.sibling;else l&&o_(e)}function S_(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&gu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:Ai(t,e,i,r),c&2048&&Fo(9,e);break;case 1:Ai(t,e,i,r);break;case 3:Ai(t,e,i,r),l&&nd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&Ao(c)));break;case 12:if(c&2048){Ai(t,e,i,r),c=e.stateNode;try{var g=e.memoizedProps,E=g.id,L=g.onPostCommit;typeof L=="function"&&L(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(j){je(e,e.return,j)}}else Ai(t,e,i,r);break;case 31:Ai(t,e,i,r);break;case 13:Ai(t,e,i,r);break;case 23:break;case 22:g=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&gu(E),g._visibility&2?Ai(t,e,i,r):Go(t,e)):(l&&E!==null&&E.memoizedState!==null&&gu(e),g._visibility&2?Ai(t,e,i,r):(g._visibility|=2,Es(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&rd(E,e);break;case 24:Ai(t,e,i,r),c&2048&&sd(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Qi(c.child,!0),Qi(e.child,!0))),Ai(t,e,i,r);break;default:Ai(t,e,i,r)}}function Es(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,g=e,E=i,L=r,j=g.flags;switch(g.tag){case 0:case 11:case 15:Es(c,g,E,L,l),Fo(8,g);break;case 23:break;case 22:var it=g.stateNode;g.memoizedState!==null?it._visibility&2?Es(c,g,E,L,l):Go(c,g):(it._visibility|=2,Es(c,g,E,L,l)),l&&j&2048&&rd(g.alternate,g);break;case 24:Es(c,g,E,L,l),l&&j&2048&&sd(g.alternate,g);break;default:Es(c,g,E,L,l)}e=e.sibling}}function Go(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:Go(i,r),l&2048&&rd(r.alternate,r);break;case 24:Go(i,r),l&2048&&sd(r.alternate,r);break;default:Go(i,r)}e=e.sibling}}var zr=8192;function Pr(t,e,i){if(t.subtreeFlags&zr)for(t=t.child;t!==null;)x_(t,e,i),t=t.sibling}function x_(t,e,i){switch(t.tag){case 26:Pr(t,e,i),t.flags&zr&&(t.memoizedState!==null?Jy(i,zi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Rv(i,t)));break;case 5:Pr(t,e,i),t.flags&zr&&(t=t.stateNode,(e&335544128)===e&&Rv(i,t));break;case 3:case 4:var r=zi;zi=Ko(t.stateNode.containerInfo),Pr(t,e,i),zi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=zr,zr=16777216,Pr(t,e,i),zr=r):Pr(t,e,i));break;case 30:if((t.flags&zr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ci===null&&(ci=new Map),ci.set(r,l)}Pr(t,e,i);break;default:Pr(t,e,i)}}function y_(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Xo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];Ln=r,E_(r,t)}y_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)M_(t),t=t.sibling}function M_(t){switch(t.tag){case 0:case 11:case 15:Xo(t),t.flags&2048&&Qa(9,t,t.return);break;case 3:Xo(t);break;case 12:Xo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,xu(t)):Xo(t);break;default:Xo(t)}}function xu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];Ln=r,E_(r,t)}y_(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Qa(8,e,e.return),xu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,xu(e));break;default:xu(e)}t=t.sibling}}function E_(t,e){for(;Ln!==null;){var i=Ln;switch(i.tag){case 0:case 11:case 15:Qa(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ao(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,Ln=r;else t:for(i=t;Ln!==null;){r=Ln;var l=r.sibling,c=r.return;if(d_(r),r===i){Ln=null;break t}if(l!==null){l.return=c,Ln=l;break t}Ln=c}}}var Wx={getCacheForType:function(t){var e=Pn(Sn),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Pn(Sn).controller.signal}},jx=typeof WeakMap=="function"?WeakMap:Map,Ge=0,nn=null,be=null,Re=0,We=0,fi=null,$a=!1,Ts=!1,od=!1,ya=0,pn=0,tr=0,Ir=0,yu=0,di=0,bs=0,ko=null,ni=null,ld=!1,Mu=0,T_=0,Eu=1/0,Tu=null,er=null,fn=0,Ii=null,Br=null,ea=0,ud=0,cd=null,b_=null,As=null,Rs=null,Cs=null,Yo=0,bu=null;function hi(){return(Ge&2)!==0&&Re!==0?Re&-Re:Tt.T!==null?xd():At()}function A_(){if(di===0)if((Re&536870912)===0||Te){var t=un;un<<=1,(un&3932160)===0&&(un=262144),di=t}else di=536870912;return t=In.current,t!==null&&(t.flags|=32),di}function ws(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=sv(fa(t.memoizedProps,i))),Rs===null&&(Rs=[]),Rs.push(e.bind(null,r))}}function ii(t,e,i){(t===nn&&(We===2||We===9)||t.cancelPendingCommit!==null)&&(Ds(t,0),nr(t,Re,di,!1)),Dn(t,i),((Ge&2)===0||t!==nn)&&(t===nn&&((Ge&2)===0&&(Ir|=i),pn===4&&nr(t,Re,di,!1)),na(t))}function R_(t,e,i){if((Ge&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||bn(t,e),l=r?Qx(t,e):dd(t,e,!0),c=r;do{if(l===0){Ts&&!r&&nr(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!Zx(i)){l=dd(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){e=g;t:{var E=t;l=ko;var L=E.current.memoizedState.isDehydrated;if(L&&(Ds(E,g).flags|=256),g=dd(E,g,!1),g!==2&&g!==6){if(od&&!L){E.errorRecoveryDisabledLanes|=c,Ir|=c,l=4;break t}c=ni,ni=l,c!==null&&(ni===null?ni=c:ni.push.apply(ni,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){Ds(t,0),nr(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:nr(r,e,di,!$a);break t;case 2:ni=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=Mu+300-H(),10<l)){if(nr(r,e,di,!$a),He(r,0,!0)!==0)break t;ea=e,r.timeoutHandle=Ud(C_.bind(null,r,i,ni,Tu,ld,e,di,Ir,bs,$a,c,"Throttled",-0,0),l);break t}C_(r,i,ni,Tu,ld,e,di,Ir,bs,$a,c,null,-0,0)}}break}while(!0);na(t)}function C_(t,e,i,r,l,c,g,E,L,j,it,pt,X,et){t.timeoutHandle=-1;var Ot=e.subtreeFlags,Kt=(c&335544064)===c;if(pt=null,(Kt||Ot&8192||(Ot&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},ci=null,x_(e,c,pt),Kt&&(Ot=pt,Kt=t.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=$o.bind(Ot),Kt.finished.then(Ot,Ot))),Ot=(c&62914560)===c?Mu-H():(c&4194048)===c?T_-H():0,Ot=$y(pt,Ot),Ot!==null)){ea=c,t.cancelPendingCommit=Ot(P_.bind(null,t,e,c,i,r,l,g,E,L,j,it,pt,null,X,et)),nr(t,c,g,!j);return}P_(t,e,c,i,r,l,g,E,L,j,it,pt)}function Zx(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!li(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function nr(t,e,i,r){e=Ni(t,e),e&=~yu,e&=~Ir,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-se(l),g=1<<c;r[c]=-1,l&=~g}i!==0&&A(t,i,e)}function Au(){return(Ge&6)===0?(qo(0),!1):!0}function fd(){if(be!==null){if(We===0)var t=be.return;else t=be,ma=br=null,Sf(t),gs=null,wo=0,t=be;for(;t!==null;)Qg(t.alternate,t),t=t.return;be=null}}function Ds(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,Sy(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),ea=0,fd(),nn=t,be=i=ha(t.current,null),Re=e,We=0,fi=null,$a=!1,Ts=bn(t,e),od=!1,bs=di=yu=Ir=tr=pn=0,ni=ko=null,ld=!1,ya=Ni(t,e),Ol(),i}function w_(t,e){me=null,Tt.H=ru,e===ms||e===Yl?(e=Pm(),We=3):e===sf?(e=Pm(),We=4):We=e===Of?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,fi=e,be===null&&(pn=1,su(t,Mi(e,t.current)))}function D_(){var t=In.current;return t===null?!0:(Re&4194048)===Re?Xn===null:(Re&62914560)===Re||(Re&536870912)!==0?t===Xn:!1}function U_(){var t=Tt.H;return Tt.H=ru,t===null?ru:t}function N_(){var t=Tt.A;return Tt.A=Wx,t}function Ru(){pn=4,$a||(Re&4194048)!==Re&&In.current!==null||(Ts=!0),(tr&134217727)===0&&(Ir&134217727)===0||nn===null||nr(nn,Re,di,!1)}function dd(t,e,i){var r=Ge;Ge|=2;var l=U_(),c=N_();(nn!==t||Re!==e)&&(Tu=null,Ds(t,e)),e=!1;var g=pn;t:do try{if(We!==0&&be!==null){var E=be,L=fi;switch(We){case 8:fd(),g=6;break t;case 3:case 2:case 9:case 6:In.current===null&&(e=!0);var j=We;if(We=0,fi=null,Us(t,E,L,j),i&&Ts){g=0;break t}break;default:j=We,We=0,fi=null,Us(t,E,L,j)}}Kx(),g=pn;break}catch(it){w_(t,it)}while(!0);return e&&t.shellSuspendCounter++,ma=br=null,Ge=r,Tt.H=l,Tt.A=c,be===null&&(nn=null,Re=0,Ol()),g}function Kx(){for(;be!==null;)L_(be)}function Qx(t,e){var i=Ge;Ge|=2;var r=U_(),l=N_();nn!==t||Re!==e?(Tu=null,Eu=H()+500,Ds(t,e)):Ts=bn(t,e);t:do try{if(We!==0&&be!==null){e=be;var c=fi;e:switch(We){case 1:We=0,fi=null,Us(t,e,c,1);break;case 2:case 9:if(Om(c)){We=0,fi=null,O_(e);break}e=function(){We!==2&&We!==9||nn!==t||(We=7),na(t)},c.then(e,e);break t;case 3:We=7;break t;case 4:We=5;break t;case 7:Om(c)?(We=0,fi=null,O_(e)):(We=0,fi=null,Us(t,e,c,7));break;case 5:var g=null;switch(be.tag){case 26:g=be.memoizedState;case 5:case 27:var E=be;if(g?bv(g):E.stateNode.complete){We=0,fi=null;var L=E.sibling;if(L!==null)be=L;else{var j=E.return;j!==null?(be=j,Cu(j)):be=null}break e}}We=0,fi=null,Us(t,e,c,5);break;case 6:We=0,fi=null,Us(t,e,c,6);break;case 8:fd(),pn=6;break t;default:throw Error(s(462))}}Jx();break}catch(it){w_(t,it)}while(!0);return ma=br=null,Tt.H=r,Tt.A=l,Ge=i,be!==null?0:(nn=null,Re=0,Ol(),pn)}function Jx(){for(;be!==null&&!zt();)L_(be)}function L_(t){var e=Zg(t.alternate,t,ya);t.memoizedProps=t.pendingProps,e===null?Cu(t):be=e}function O_(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=Gg(i,e,e.pendingProps,e.type,void 0,Re);break;case 11:e=Gg(i,e,e.pendingProps,e.type.render,e.ref,Re);break;case 5:Sf(e);var r=e;r===Un&&(Te?(Hl(r),r.tag===5&&r.stateNode!=null&&(rn=r.stateNode)):(Hl(r),Te=!0));default:Qg(i,e),e=be=Em(e,ya),e=Zg(i,e,ya)}t.memoizedProps=t.pendingProps,e===null?Cu(t):be=e}function Us(t,e,i,r){ma=br=null,Sf(e),gs=null,wo=0;var l=e.return;try{if(Fx(t,l,e,i,Re)){pn=1,su(t,Mi(i,t.current)),be=null;return}}catch(c){if(l!==null)throw be=l,c;pn=1,su(t,Mi(i,t.current)),be=null;return}e.flags&32768?(Te||r===1?t=!0:Ts||(Re&536870912)!==0?t=!1:($a=t=!0,(r===2||r===9||r===3||r===6)&&(r=In.current,r!==null&&r.tag===13&&(r.flags|=16384))),z_(e,t)):Cu(e)}function Cu(t){var e=t;do{if((e.flags&32768)!==0){z_(e,$a);return}t=e.return;var i=Xx(e.alternate,e,ya);if(i!==null){be=i;return}if(e=e.sibling,e!==null){be=e;return}be=e=t}while(e!==null);pn===0&&(pn=5)}function z_(t,e){do{var i=kx(t.alternate,t);if(i!==null){i.flags&=32767,be=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){be=t;return}be=t=i}while(t!==null);pn=6,be=null}function P_(t,e,i,r,l,c,g,E,L,j,it,pt){t.cancelPendingCommit=null;do wu();while(fn!==0);if((Ge&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===nn&&(be=nn=null,Re=0),Br=e,Ii=t,ea=i,cd=l,b_=r,$x(t,e,i,g,E,L,pt)}}function $x(t,e,i,r,l,c,g){var E=e.lanes|e.childLanes;if(ud=E,E|=qc,ts(t,i,E,r,l,c),Rs=null,(i&335544064)===i?(Cs=Rx(t),r=10262):(Cs=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,ry(Mt,function(){return gd(),null})):(t.callbackNode=null,t.callbackPriority=0),pu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null,l=kt.p,kt.p=2,c=Ge,Ge|=4;try{Yx(t,e,i)}finally{Ge=c,kt.p=l,Tt.T=r}}fn=1,pu?As=by(g,t.containerInfo,Cs,hd,pd,ey,md,gd,ty):(hd(),pd(),md())}function ty(t){if(fn!==0){var e=Ii.onRecoverableError;e(t,{componentStack:null})}}function ey(){fn===3&&(fn=0,v_(Br,Ii),fn=4)}function hd(){if(fn===1){fn=0;var t=Ii,e=Br,i=ea,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null;var l=kt.p;kt.p=2;var c=Ge;Ge|=4;try{Vo=_u=!1,g_(e,t,i),i=Cd;var g=hm(t.containerInfo),E=i.focusedElem,L=i.selectionRange;if(g!==E&&E&&E.ownerDocument&&dm(E.ownerDocument.documentElement,E)){if(L!==null&&Vc(E)){var j=L.start,it=L.end;if(it===void 0&&(it=j),"selectionStart"in E)E.selectionStart=j,E.selectionEnd=Math.min(it,E.value.length);else{var pt=E.ownerDocument||document,X=pt&&pt.defaultView||window;if(X.getSelection){var et=X.getSelection(),Ot=E.textContent.length,Kt=Math.min(L.start,Ot),ge=L.end===void 0?Kt:Math.min(L.end,Ot);!et.extend&&Kt>ge&&(g=ge,ge=Kt,Kt=g);var W=fm(E,Kt),F=fm(E,ge);if(W&&F&&(et.rangeCount!==1||et.anchorNode!==W.node||et.anchorOffset!==W.offset||et.focusNode!==F.node||et.focusOffset!==F.offset)){var J=pt.createRange();J.setStart(W.node,W.offset),et.removeAllRanges(),Kt>ge?(et.addRange(J),et.extend(F.node,F.offset)):(J.setEnd(F.node,F.offset),et.addRange(J))}}}}for(pt=[],et=E;et=et.parentNode;)et.nodeType===1&&pt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<pt.length;E++){var ht=pt[E];ht.element.scrollLeft=ht.left,ht.element.scrollTop=ht.top}}Fs=!!Rd,Cd=Rd=null}finally{Ge=c,kt.p=l,Tt.T=r}}t.current=e,fn=2}}function pd(){if(fn===2){fn=0;var t=Ii,e=Br,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Tt.T,Tt.T=null;var r=kt.p;kt.p=2;var l=Ge;Ge|=4;try{c_(t,e.alternate,e)}finally{Ge=l,kt.p=r,Tt.T=i}}fn=3}}function md(){if(fn===4||fn===3){fn=0;var t=As;As=null,ee();var e=Ii,i=Br,r=ea,l=b_,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?fn=5:(fn=0,Br=Ii=null,I_(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(er=null),Q(r),i=i.stateNode,mt&&typeof mt.onCommitFiberRoot=="function")try{mt.onCommitFiberRoot(Me,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Tt.T,c=kt.p,kt.p=2,Tt.T=null;try{for(var g=e.onRecoverableError,E=0;E<l.length;E++){var L=l[E];g(L.value,{componentStack:L.stack})}}finally{Tt.T=i,kt.p=c}}if(l=Rs,g=Cs,Cs=null,l!==null&&(Rs=null,g===null&&(g=[]),t!==null))for(L=0;L<l.length;L++)i=(0,l[L])(g),i!==void 0&&t.finished.finally(i);(ea&3)!==0&&wu(),na(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===bu?Yo++:(Yo=0,bu=e):(Yo=0,bu=null),qo(0)}}function I_(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Ao(e)))}function wu(){return As!==null&&(As.skipTransition(),As=null),hd(),pd(),md(),gd()}function gd(){if(fn!==5)return!1;var t=Ii,e=ud;ud=0;var i=Q(ea),r=Tt.T,l=kt.p;try{kt.p=32>i?32:i,Tt.T=null,i=cd,cd=null;var c=Ii,g=ea;if(fn=0,Br=Ii=null,ea=0,(Ge&6)!==0)throw Error(s(331));var E=Ge;if(Ge|=4,M_(c.current),S_(c,c.current,g,i),Ge=E,qo(0,!1),mt&&typeof mt.onPostCommitFiberRoot=="function")try{mt.onPostCommitFiberRoot(Me,c)}catch{}return!0}finally{kt.p=l,Tt.T=r,I_(t,e)}}function B_(t,e,i){e=Mi(i,e),e=Lf(t.stateNode,e,2),t=Wa(t,e,2),t!==null&&(Dn(t,2),na(t))}function je(t,e,i){if(t.tag===3)B_(t,t,i);else for(;e!==null;){if(e.tag===3){B_(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(er===null||!er.has(r))){t=Mi(i,t),i=Og(2),r=Wa(e,i,2),r!==null&&(zg(i,r,e,t),Dn(r,2),na(r));break}}e=e.return}}function _d(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new jx;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(od=!0,l.add(i),t=ny.bind(null,t,e,i),e.then(t,t))}function ny(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,nn===t&&(Re&i)===i&&((pn===4||pn===3&&(Re&62914560)===Re&&300>H()-Mu)&&(Ge&2)===0?Ds(t,0):yu|=i,bs===Re&&(bs=0)),na(t)}function F_(t,e){e===0&&(e=ri()),t=Mr(t,e),t!==null&&(Dn(t,e),na(t))}function iy(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),F_(t,i)}function ay(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),F_(t,i)}function ry(t,e){return re(t,e)}var Ns=null,Ls=null,vd=!1,Du=!1,Sd=!1,ir=0;function na(t){t!==Ls&&t.next===null&&(Ls===null?Ns=Ls=t:Ls=Ls.next=t),Du=!0,vd||(vd=!0,oy())}function qo(t,e){if(!Sd&&Du){Sd=!0;do for(var i=!1,r=Ns;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var g=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-se(42|t)+1)-1,c&=l&~(g&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,X_(r,c))}else c=Re,c=He(r,r===nn?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||bn(r,c)||(i=!0,X_(r,c));r=r.next}while(i);Sd=!1}}function sy(){H_()}function H_(){Du=vd=!1;var t=0;ir!==0&&vy()&&(t=ir);for(var e=H(),i=null,r=Ns;r!==null;){var l=r.next,c=V_(r,e);c===0?(r.next=null,i===null?Ns=l:i.next=l,l===null&&(Ls=i)):(i=r,(t!==0||(c&3)!==0)&&(Du=!0)),r=l}fn!==0&&fn!==5||qo(t),ir!==0&&(ir=0)}function V_(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-se(c),E=1<<g,L=l[g];L===-1?((E&i)===0||(E&r)!==0)&&(l[g]=la(E,e)):L<=e&&(t.expiredLanes|=E),c&=~E}if(e=nn,i=Re,i=He(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(We===2||We===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Zt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||bn(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&Zt(r),Q(i)){case 2:case 8:i=Gt;break;case 32:i=Mt;break;case 268435456:i=Wt;break;default:i=Mt}return r=G_.bind(null,t),i=re(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&Zt(r),t.callbackPriority=2,t.callbackNode=null,2}function G_(t,e){if(fn!==0&&fn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(wu()&&t.callbackNode!==i)return null;var r=Re;return r=He(t,t===nn?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(R_(t,r,e),V_(t,H()),t.callbackNode!=null&&t.callbackNode===i?G_.bind(null,t):null)}function X_(t,e){if(wu())return null;R_(t,e,!0)}function oy(){xy(function(){(Ge&6)!==0?re(wt,sy):H_()})}function xd(){if(ir===0){var t=Cr;t===0&&(t=ve,ve<<=1,(ve&261888)===0&&(ve=256)),ir=t}return ir}function k_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Al(t)}function ly(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=k_((l[jt]||null).action),g=r.submitter;g&&(e=(e=g[jt]||null)?k_(e.formAction):g.getAttribute("formAction"),e!==null&&(c=e,g=null));var E=new Dl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ir!==0){var L=new FormData(l,g);Cf(i,{pending:!0,data:L,method:l.method,action:c},null,L)}}else typeof c=="function"&&(E.preventDefault(),L=new FormData(l,g),Cf(i,{pending:!0,data:L,method:l.method,action:c},c,L))},currentTarget:l}]})}}for(var yd=0;yd<Yc.length;yd++){var Md=Yc[yd],uy=Md.toLowerCase(),cy=Md[0].toUpperCase()+Md.slice(1);Li(uy,"on"+cy)}Li(gm,"onAnimationEnd"),Li(_m,"onAnimationIteration"),Li(vm,"onAnimationStart"),Li("dblclick","onDoubleClick"),Li("focusin","onFocus"),Li("focusout","onBlur"),Li(Sx,"onTransitionRun"),Li(xx,"onTransitionStart"),Li(yx,"onTransitionCancel"),Li(Sm,"onTransitionEnd"),dn("onMouseEnter",["mouseout","mouseover"]),dn("onMouseLeave",["mouseout","mouseover"]),dn("onPointerEnter",["pointerout","pointerover"]),dn("onPointerLeave",["pointerout","pointerover"]),vn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),vn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),vn("onBeforeInput",["compositionend","keypress","textInput","paste"]),vn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),vn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),vn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wo));function Y_(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var g=r.length-1;0<=g;g--){var E=r[g],L=E.instance,j=E.currentTarget;if(E=E.listener,L!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=j;try{c(l)}catch(it){Ll(it)}l.currentTarget=null,c=L}else for(g=0;g<r.length;g++){if(E=r[g],L=E.instance,j=E.currentTarget,E=E.listener,L!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=j;try{c(l)}catch(it){Ll(it)}l.currentTarget=null,c=L}}}}function Ae(t,e){var i=e[te];i===void 0&&(i=e[te]=new Set);var r=t+"__bubble";i.has(r)||(q_(e,t,2,!1),i.add(r))}function Ed(t,e,i){var r=0;e&&(r|=4),q_(i,t,r,e)}var Uu="_reactListening"+Math.random().toString(36).slice(2);function Td(t){if(!t[Uu]){t[Uu]=!0,an.forEach(function(i){i!=="selectionchange"&&(fy.has(i)||Ed(i,!1,t),Ed(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Uu]||(e[Uu]=!0,Ed("selectionchange",!1,e))}}function q_(t,e,i,r){switch(zv(e)){case 2:var l=iM;break;case 8:l=aM;break;default:l=kd}i=l.bind(null,e,i,t),l=void 0,!Uc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function bd(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var E=r.stateNode.containerInfo;if(E===l)break;if(g===4)for(g=r.return;g!==null;){var L=g.tag;if((L===3||L===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;E!==null;){if(g=Ve(E),g===null)return;if(L=g.tag,L===5||L===6||L===26||L===27){r=c=g;continue t}E=E.parentNode}}r=r.return}qp(function(){var j=c,it=wc(i),pt=[];t:{var X=xm.get(t);if(X!==void 0){var et=Dl,Ot=t;switch(t){case"keypress":if(Cl(i)===0)break t;case"keydown":case"keyup":et=ZS;break;case"focusin":Ot="focus",et=zc;break;case"focusout":Ot="blur",et=zc;break;case"beforeblur":case"afterblur":et=zc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=Zp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=IS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=tx;break;case gm:case _m:case vm:et=HS;break;case Sm:et=nx;break;case"scroll":case"scrollend":et=zS;break;case"wheel":et=ax;break;case"copy":case"cut":case"paste":et=GS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=Qp;break;case"submit":et=JS;break;case"toggle":case"beforetoggle":et=sx}var Kt=(e&4)!==0,ge=!Kt&&(t==="scroll"||t==="scrollend"),W=Kt?X!==null?X+"Capture":null:X;Kt=[];for(var F=j,J;F!==null;){var ht=F;if(J=ht.stateNode,ht=ht.tag,ht!==5&&ht!==26&&ht!==27||J===null||W===null||(ht=mo(F,W),ht!=null&&Kt.push(jo(F,ht,J))),ge)break;F=F.return}0<Kt.length&&(X=new et(X,Ot,null,i,it),pt.push({event:X,listeners:Kt}))}}if((e&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",X=t==="mouseout"||t==="pointerout",et&&i!==Cc&&(Ot=i.relatedTarget||i.fromElement)&&(Ve(Ot)||Ot[ie]))break t;(X||et)&&(Ot=it.window===it?it:(et=it.ownerDocument)?et.defaultView||et.parentWindow:window,X?(et=i.relatedTarget||i.toElement,X=j,et=et?Ve(et):null,et!==null&&(ge=f(et),Kt=et.tag,et!==ge||Kt!==5&&Kt!==27&&Kt!==6)&&(et=null)):(X=null,et=j),X!==et&&(Kt=Zp,ht="onMouseLeave",W="onMouseEnter",F="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=Qp,ht="onPointerLeave",W="onPointerEnter",F="pointer"),ge=X==null?Ot:An(X),J=et==null?Ot:An(et),Ot=new Kt(ht,F+"leave",X,i,it),Ot.target=ge,Ot.relatedTarget=J,ht=null,Ve(it)===j&&(Kt=new Kt(W,F+"enter",et,i,it),Kt.target=J,Kt.relatedTarget=ge,ht=Kt),ge=ht,Kt=X&&et?G(X,et,dy):null,X!==null&&W_(pt,Ot,X,Kt,!1),et!==null&&ge!==null&&W_(pt,ge,et,Kt,!0)))}t:{if(X=j?An(j):window,et=X.nodeName&&X.nodeName.toLowerCase(),et==="select"||et==="input"&&X.type==="file")var Yt=rm;else if(im(X))if(sm)Yt=gx;else{Yt=px;var Ce=hx}else et=X.nodeName,!et||et.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?j&&Rc(j.elementType)&&(Yt=rm):Yt=mx;if(Yt&&(Yt=Yt(t,j))){am(pt,Yt,i,it);break t}Ce&&Ce(t,X,j)}switch(Ce=j?An(j):window,t){case"focusin":(im(Ce)||Ce.contentEditable==="true")&&(os=Ce,Gc=j,Eo=null);break;case"focusout":Eo=Gc=os=null;break;case"mousedown":Xc=!0;break;case"contextmenu":case"mouseup":case"dragend":Xc=!1,pm(pt,i,it);break;case"selectionchange":if(vx)break;case"keydown":case"keyup":pm(pt,i,it)}var ne;if(Ic)t:{switch(t){case"compositionstart":var ce="onCompositionStart";break t;case"compositionend":ce="onCompositionEnd";break t;case"compositionupdate":ce="onCompositionUpdate";break t}ce=void 0}else ss?em(t,i)&&(ce="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ce="onCompositionStart");ce&&(Jp&&i.locale!=="ko"&&(ss||ce!=="onCompositionStart"?ce==="onCompositionEnd"&&ss&&(ne=Wp()):(Ba=it,Nc="value"in Ba?Ba.value:Ba.textContent,ss=!0)),Ce=Nu(j,ce),0<Ce.length&&(ce=new Kp(ce,t,null,i,it),pt.push({event:ce,listeners:Ce}),ne?ce.data=ne:(ne=nm(i),ne!==null&&(ce.data=ne)))),(ne=lx?ux(t,i):cx(t,i))&&(ce=Nu(j,"onBeforeInput"),0<ce.length&&(Ce=new Kp("onBeforeInput","beforeinput",null,i,it),pt.push({event:Ce,listeners:ce}),Ce.data=ne)),ly(pt,t,j,i,it)}Y_(pt,e)})}function jo(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Nu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=mo(t,i),l!=null&&r.unshift(jo(t,l,c)),l=mo(t,e),l!=null&&r.push(jo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function dy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function W_(t,e,i,r,l){for(var c=e._reactName,g=[];i!==null&&i!==r;){var E=i,L=E.alternate,j=E.stateNode;if(E=E.tag,L!==null&&L===r)break;E!==5&&E!==26&&E!==27||j===null||(L=j,l?(j=mo(i,c),j!=null&&g.unshift(jo(i,j,L))):l||(j=mo(i,c),j!=null&&g.push(jo(i,j,L)))),i=i.return}g.length!==0&&t.push({event:e,listeners:g})}var hy=/\r\n?/g,py=/\u0000|\uFFFD/g;function j_(t){return(typeof t=="string"?t:""+t).replace(hy,`
`).replace(py,"")}function Z_(t,e){return e=j_(e),j_(t)===e}function Ze(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||is(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&is(t,""+r);else return;break;case"className":bl(t,"class",r);break;case"tabIndex":bl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":bl(t,i,r);break;case"style":kp(t,r,c);return;case"data":if(e!=="object"){bl(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Al(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Ze(t,e,"name",l.name,l,null),Ze(t,e,"formEncType",l.formEncType,l,null),Ze(t,e,"formMethod",l.formMethod,l,null),Ze(t,e,"formTarget",l.formTarget,l,null)):(Ze(t,e,"encType",l.encType,l,null),Ze(t,e,"method",l.method,l,null),Ze(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Al(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=qi);return;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=Al(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),Tl(t,"popover",r);break;case"xlinkActuate":ua(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ua(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ua(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ua(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ua(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ua(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ua(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ua(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ua(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Tl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=LS.get(i)||i,Tl(t,i,r);else return}Pe=!0}function Ad(t,e,i,r,l,c){switch(i){case"style":kp(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")is(t,r);else if(typeof r=="number"||typeof r=="bigint")is(t,""+r);else return;break;case"onScroll":r!=null&&Ae("scroll",t);return;case"onScrollEnd":r!=null&&Ae("scrollend",t);return;case"onClick":r!=null&&(t.onclick=qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!qn.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[jt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}Pe=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):Tl(t,i,r)}return}Pe=!0}function Hn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var g=i[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ze(t,e,c,g,i,null)}}l&&Ze(t,e,"srcSet",i.srcSet,i,null),r&&Ze(t,e,"src",i.src,i,null);return;case"input":Ae("invalid",t);var E=c=g=l=null,L=null,j=null;for(r in i)if(i.hasOwnProperty(r)){var it=i[r];if(it!=null)switch(r){case"name":l=it;break;case"type":g=it;break;case"checked":L=it;break;case"defaultChecked":j=it;break;case"value":c=it;break;case"defaultValue":E=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,e));break;default:Ze(t,e,r,it,i,null)}}Hp(t,c,E,L,j,g,l,!1);return;case"select":Ae("invalid",t),r=g=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":g=E;break;case"multiple":r=E;default:Ze(t,e,l,E,i,null)}e=c,i=g,t.multiple=!!r,e!=null?ns(t,!!r,e,!1):i!=null&&ns(t,!!r,i,!0);return;case"textarea":Ae("invalid",t),c=l=r=null;for(g in i)if(i.hasOwnProperty(g)&&(E=i[g],E!=null))switch(g){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ze(t,e,g,E,i,null)}Gp(t,r,l,c);return;case"option":for(L in i)if(i.hasOwnProperty(L)&&(r=i[L],r!=null))switch(L){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ze(t,e,L,r,i,null)}return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(r=0;r<Wo.length;r++)Ae(Wo[r],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in i)if(i.hasOwnProperty(j)&&(r=i[j],r!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ze(t,e,j,r,i,null)}return;default:if(Rc(e)){for(it in i)i.hasOwnProperty(it)&&(r=i[it],r!==void 0&&Ad(t,e,it,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&Ze(t,e,E,r,i,null))}var my={};function gy(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,E=null,L=null,j=null,it=null;for(et in i){var pt=i[et];if(i.hasOwnProperty(et)&&pt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":L=pt;default:r.hasOwnProperty(et)||Ze(t,e,et,null,r,pt)}}for(var X in r){var et=r[X];if(pt=i[X],r.hasOwnProperty(X)&&(et!=null||pt!=null))switch(X){case"type":et!==pt&&(Pe=!0),c=et;break;case"name":et!==pt&&(Pe=!0),l=et;break;case"checked":et!==pt&&(Pe=!0),j=et;break;case"defaultChecked":et!==pt&&(Pe=!0),it=et;break;case"value":et!==pt&&(Pe=!0),g=et;break;case"defaultValue":et!==pt&&(Pe=!0),E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,e));break;default:et!==pt&&Ze(t,e,X,et,r,pt)}}bc(t,g,E,L,j,it,c,l);return;case"select":et=g=E=X=null;for(c in i)if(L=i[c],i.hasOwnProperty(c)&&L!=null)switch(c){case"value":break;case"multiple":et=L;default:r.hasOwnProperty(c)||Ze(t,e,c,null,r,L)}for(l in r)if(c=r[l],L=i[l],r.hasOwnProperty(l)&&(c!=null||L!=null))switch(l){case"value":c!==L&&(Pe=!0),X=c;break;case"defaultValue":c!==L&&(Pe=!0),E=c;break;case"multiple":c!==L&&(Pe=!0),g=c;default:c!==L&&Ze(t,e,l,c,r,L)}e=E,i=g,r=et,X!=null?ns(t,!!i,X,!1):!!r!=!!i&&(e!=null?ns(t,!!i,e,!0):ns(t,!!i,i?[]:"",!1));return;case"textarea":et=X=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ze(t,e,E,null,r,l)}for(g in r)if(l=r[g],c=i[g],r.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(Pe=!0),X=l;break;case"defaultValue":l!==c&&(Pe=!0),et=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ze(t,e,g,l,r,c)}Vp(t,X,et);return;case"option":for(var Ot in i)if(X=i[Ot],i.hasOwnProperty(Ot)&&X!=null&&!r.hasOwnProperty(Ot))switch(Ot){case"selected":t.selected=!1;break;default:Ze(t,e,Ot,null,r,X)}for(L in r)if(X=r[L],et=i[L],r.hasOwnProperty(L)&&X!==et&&(X!=null||et!=null))switch(L){case"selected":X!==et&&(Pe=!0),t.selected=X&&typeof X!="function"&&typeof X!="symbol";break;default:Ze(t,e,L,X,r,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in i)X=i[Kt],i.hasOwnProperty(Kt)&&X!=null&&!r.hasOwnProperty(Kt)&&Ze(t,e,Kt,null,r,X);for(j in r)if(X=r[j],et=i[j],r.hasOwnProperty(j)&&X!==et&&(X!=null||et!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(s(137,e));break;default:Ze(t,e,j,X,r,et)}return;default:if(Rc(e)){for(var ge in i)X=i[ge],i.hasOwnProperty(ge)&&X!==void 0&&!r.hasOwnProperty(ge)&&Ad(t,e,ge,void 0,r,X);for(it in r)X=r[it],et=i[it],!r.hasOwnProperty(it)||X===et||X===void 0&&et===void 0||Ad(t,e,it,X,r,et);return}}for(var W in i)X=i[W],i.hasOwnProperty(W)&&X!=null&&!r.hasOwnProperty(W)&&Ze(t,e,W,null,r,X);for(pt in r)X=r[pt],et=i[pt],!r.hasOwnProperty(pt)||X===et||X==null&&et==null||Ze(t,e,pt,X,r,et)}function K_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function _y(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,g=l.initiatorType,E=l.duration;if(c&&E&&K_(g)){for(g=0,E=l.responseEnd,r+=1;r<i.length;r++){var L=i[r],j=L.startTime;if(j>E)break;var it=L.transferSize,pt=L.initiatorType;it&&K_(pt)&&(L=L.responseEnd,g+=it*(L<E?1:(E-j)/(L-j)))}if(--r,e+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Rd=null,Cd=null;function Zo(t){return t.nodeType===9?t:t.ownerDocument}function Q_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function J_(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function $_(t,e,i,r){return i=Zo(i).createElement(t),i[Ut]=r,i[jt]=e,Hn(i,t,e),ze(i),i}function wd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Dd=null;function vy(){var t=window.event;return t&&t.type==="popstate"?t===Dd?!1:(Dd=t,!0):(Dd=null,!1)}var Ud=typeof setTimeout=="function"?setTimeout:void 0,Sy=typeof clearTimeout=="function"?clearTimeout:void 0,tv=typeof Promise=="function"?Promise:void 0,ev=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ud,xy=typeof queueMicrotask=="function"?queueMicrotask:typeof tv<"u"?function(t){return tv.resolve(null).then(t).catch(yy)}:Ud;function yy(t){setTimeout(function(){throw t})}function ar(t){return t==="head"}function nv(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Hs(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Fd(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Fd(i);for(var c=i.firstChild;c;){var g=c.nextSibling,E=c.nodeName;c[Ne]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=g}}else i==="body"&&Fd(t.ownerDocument.body);i=l}while(i);Hs(e)}function iv(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function av(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function rv(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function My(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Nd(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return My(e,i,t)}function Ey(t){return t.documentElement.clientHeight}function Ty(t){this.addEventListener("load",t),this.addEventListener("error",t)}function by(t,e,i,r,l,c,g,E,L){var j=e.nodeType===9?e:e.ownerDocument;try{var it=j.startViewTransition({update:function(){var X=j.defaultView,et=X.navigation&&X.navigation.transition,Ot=j.fonts.status;r();var Kt=[];if(Ot==="loaded"&&(Ey(j),j.fonts.status==="loading"&&Kt.push(j.fonts.ready)),Ot=Kt.length,t!==null)for(var ge=t.suspenseyImages,W=0,F=0;F<ge.length;F++){var J=ge[F];if(!J.complete){var ht=J.getBoundingClientRect();if(0<ht.bottom&&0<ht.right&&ht.top<X.innerHeight&&ht.left<X.innerWidth){if(W+=Av(J),W>zu){Kt.length=Ot;break}J=new Promise(Ty.bind(J)),Kt.push(J)}}}if(0<Kt.length)return X=Promise.race([Promise.all(Kt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(l,l),(et?Promise.allSettled([et.finished,X]):X).then(c,c);if(l(),et)return et.finished.then(c,c);c()},types:i});j.__reactViewTransition=it;var pt=[];return it.ready.then(function(){for(var X=j.documentElement.getAnimations({subtree:!0}),et=0;et<X.length;et++){var Ot=X[et],Kt=Ot.effect,ge=Kt.pseudoElement;if(ge!=null&&ge.startsWith("::view-transition")){pt.push(Ot),Ot=Kt.getKeyframes();for(var W=ge=void 0,F=!0,J=0;J<Ot.length;J++){var ht=Ot[J],Yt=ht.width;if(ge===void 0)ge=Yt;else if(ge!==Yt){F=!1;break}if(Yt=ht.height,W===void 0)W=Yt;else if(W!==Yt){F=!1;break}delete ht.width,delete ht.height,ht.transform==="none"&&delete ht.transform}F&&ge!==void 0&&W!==void 0&&(Kt.setKeyframes(Ot),F=getComputedStyle(Kt.target,Kt.pseudoElement),F.width!==ge||F.height!==W)&&(F=Ot[0],F.width=ge,F.height=W,F=Ot[Ot.length-1],F.width=ge,F.height=W,Kt.setKeyframes(Ot))}}g()},function(X){j.__reactViewTransition===it&&(j.__reactViewTransition=null);try{if(typeof X=="object"&&X!==null)switch(X.name){case"InvalidStateError":(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null)}X!==null&&L(X)}finally{r(),l(),g()}}),it.finished.finally(function(){for(var X=0;X<pt.length;X++)pt[X].cancel();j.__reactViewTransition===it&&(j.__reactViewTransition=null),E()}),it}catch{return r(),l(),g(),null}}function Fr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Fr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:z({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Fr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Fr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function sv(t){return{name:t,group:new Fr("group",t),imagePair:new Fr("image-pair",t),old:new Fr("old",t),new:new Fr("new",t)}}function pi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}pi.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(lv(c,t,e,i)===-1){var g=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(L){g.removeEventListener(t,e,i),typeof e=="function"?e.call(this,L):e.handleEvent(L)}),r!==null&&(l=g.removeEventListener.bind(g,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Os(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,Ay,t,E,r)}this._eventListeners=c}};function Ay(t,e,i,r){return y(t).addEventListener(e,i,r),!1}pi.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=lv(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Os(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Ry,t,i,l),r.splice(e,1),c!==null&&c()}};function Ry(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function Os(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function ov(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function lv(t,e,i,r){if(t.length===0)return-1;r=ov(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&ov(c.optionsOrUseCapture)===r)return l}return-1}pi.prototype.dispatchEvent=function(t){var e=x(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Os(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Os(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},pi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,uv,t,void 0,void 0)};function uv(t,e){return t.tag===6?!1:(t=y(t),Fy(t,e))}pi.prototype.focusLast=function(t){var e=[];p(this._fragmentFiber.child,!0,Ld,e,void 0,void 0);for(var i=e.length-1;0<=i&&!uv(e[i],t);i--);};function Ld(t,e){return e.push(t),!1}pi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=Zo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,Cy,t,void 0,void 0))};function Cy(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}pi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,wy,t,void 0,void 0)};function wy(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}pi.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),p(this._fragmentFiber.child,!1,Dy,t,void 0,void 0);for(var i=e=0;i<Bi.length;i++){var r=Bi[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Bi[e++]=r}Bi.length=e}};function Dy(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Bi=[],Od=!1;function Uy(t,e,i){Bi.push({fragmentInstance:t,observer:e,instance:i}),Od||(Od=!0,Hy(function(){Od=!1;var r=Bi;Bi=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}pi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Ny,t,void 0,void 0),t};function Ny(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}pi.prototype.getRootNode=function(t){var e=x(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},pi.prototype.compareDocumentPosition=function(t){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Ld,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=b(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),L=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||L||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ly(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ly(t,e,i,r,l){var c=Ve(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=x(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=G(i,c,V),e===null?e=!1:(p(e,!0,O,c,i),c=S,S=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=G(r,c,V),e===null?e=!1:(p(e,!0,U,c,r),c=S,P=S=null,e=c!==null)),e):!1}function cv(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}pi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];p(this._fragmentFiber.child,!1,Ld,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=b(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),cv(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),cv(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function Oy(t,e){return t=y(t),fv(t,e),!1}function fv(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function dv(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Os(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var g=0,E=0;E<Bi.length;E++){var L=Bi[E];(L.fragmentInstance!==e||L.observer!==c||L.instance!==t)&&(Bi[g++]=L)}Bi.length=g,c.observe(t)}),fv(t,e))}function zy(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Os(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Uy(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function zd(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":zd(i),Jt(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function Py(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ne])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ri(t.nextSibling),t===null)break}return null}function Iy(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=Ri(t.nextSibling),t===null))return null;return t}function hv(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Ri(t.nextSibling),t===null))return null;return t}function Pd(t){return t.data==="$?"||t.data==="$~"}function Id(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function By(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ri(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Bd=null;function pv(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return Ri(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function mv(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Fy(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function Hy(t){ev(function(){ev(function(e){return t(e)})})}function gv(t,e,i){switch(e=Zo(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function _v(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Ze(t,e,r,null,my,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===qi&&(t.onclick=null),Jt(t)}function Fd(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Jt(t)}var Ci=new Map,vv=new Set;function Ko(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Ma=kt.d;kt.d={f:Vy,r:Gy,D:Xy,C:ky,L:Yy,m:qy,X:jy,S:Wy,M:Zy};function Vy(){var t=Ma.f(),e=Au();return t||e}function Gy(t){var e=Ee(t);e!==null&&e.tag===5&&e.type==="form"?xg(e):Ma.r(t)}var zs=typeof document>"u"?null:document;function Sv(t,e,i){var r=zs;if(r&&typeof e=="string"&&e){var l=xi(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),vv.has(l)||(vv.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Hn(e,"link",t),ze(e),r.head.appendChild(e)))}}function Xy(t){Ma.D(t),Sv("dns-prefetch",t,null)}function ky(t,e){Ma.C(t,e),Sv("preconnect",t,e)}function Yy(t,e,i){Ma.L(t,e,i);var r=zs;if(r&&t&&e){var l='link[rel="preload"][as="'+xi(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+xi(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+xi(i.imageSizes)+'"]')):l+='[href="'+xi(t)+'"]';var c=l;switch(e){case"style":c=Ps(t);break;case"script":c=Is(t)}if(!(Ci.has(c)||(t=z({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),Ci.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(Qo(c))||e==="script"&&r.querySelector(Jo(c))))){var g=r.createElement("link");Hn(g,"link",t),e==="style"&&(g[De]=!0,g.onload=g.onerror=function(){Ia(g)}),ze(g),r.head.appendChild(g)}}}function qy(t,e){Ma.m(t,e);var i=zs;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+xi(r)+'"][href="'+xi(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Is(t)}if(!Ci.has(c)&&(t=z({rel:"modulepreload",href:t},e),Ci.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Jo(c)))return}r=i.createElement("link"),Hn(r,"link",t),ze(r),i.head.appendChild(r)}}}function Wy(t,e,i){Ma.S(t,e,i);var r=zs;if(r&&t){var l=si(r).hoistableStyles,c=Ps(t);e=e||"default";var g=l.get(c);if(!g){var E={loading:0,preload:null};if(g=r.querySelector(Qo(c)))E.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":e},i),(i=Ci.get(c))&&Hd(t,i);var L=g=r.createElement("link");ze(L),Hn(L,"link",t),L._p=new Promise(function(j,it){L.onload=j,L.onerror=it}),L.addEventListener("load",function(){E.loading|=1}),L.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Lu(g,e,r)}g={type:"stylesheet",instance:g,count:1,state:E},l.set(c,g)}}}function jy(t,e){Ma.X(t,e);var i=zs;if(i&&t){var r=si(i).hoistableScripts,l=Is(t),c=r.get(l);c||(c=i.querySelector(Jo(l)),c||(t=z({src:t,async:!0},e),(e=Ci.get(l))&&Vd(t,e),c=i.createElement("script"),ze(c),Hn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Zy(t,e){Ma.M(t,e);var i=zs;if(i&&t){var r=si(i).hoistableScripts,l=Is(t),c=r.get(l);c||(c=i.querySelector(Jo(l)),c||(t=z({src:t,async:!0,type:"module"},e),(e=Ci.get(l))&&Vd(t,e),c=i.createElement("script"),ze(c),Hn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function xv(t,e,i,r){var l=(l=ke.current)?Ko(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Ps(i.href),e=si(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Ps(i.href);var c=si(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector(Qo(t)))?c._p||(g.instance=c,g.state.loading=5):(c=Ci.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},Ci.set(t,c)),Ky(l,t,c,g.state))),e&&r===null)throw Error(s(528,""));return g}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Is(i),e=si(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ps(t){return'href="'+xi(t)+'"'}function Qo(t){return'link[rel="stylesheet"]['+t+"]"}function yv(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function Ky(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[De]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[De]=!0,e.onload=e.onerror=Ia.bind(null,e),Hn(e,"link",i),ze(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Is(t){return'[src="'+xi(t)+'"]'}function Jo(t){return"script[async]"+t}function Mv(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+xi(i.href)+'"]');if(r)return e.instance=r,ze(r),r;var l=z({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),ze(r),Hn(r,"style",l),Lu(r,i.precedence,t),e.instance=r;case"stylesheet":l=Ps(i.href);var c=t.querySelector(Qo(l));if(c)return e.state.loading|=4,e.instance=c,ze(c),c;r=yv(i),(l=Ci.get(l))&&Hd(r,l),c=(t.ownerDocument||t).createElement("link"),ze(c);var g=c;return g._p=new Promise(function(E,L){g.onload=E,g.onerror=L}),Hn(c,"link",r),e.state.loading|=4,Lu(c,i.precedence,t),e.instance=c;case"script":return c=Is(i.src),(l=t.querySelector(Jo(c)))?(e.instance=l,ze(l),l):(r=i,(l=Ci.get(c))&&(r=z({},i),Vd(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),ze(l),Hn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Lu(r,i.precedence,t));return e.instance}function Lu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,g=0;g<r.length;g++){var E=r[g];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Hd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Vd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Ou=null;function Ev(t,e,i){if(Ou===null){var r=new Map,l=Ou=new Map;l.set(i,r)}else l=Ou,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[Ne]||c[Ut]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(e)||"";g=t+g;var E=r.get(g);E?E.push(c):r.set(g,[c])}}return r}function Gd(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function Qy(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Tv(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function bv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Av(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Rv(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=Av(e),t.suspenseyImages.push(e)),t=tM.bind(t),e.decode().then(t,t))}function Jy(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Ps(r.href),c=e.querySelector(Qo(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=$o.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,ze(c);return}c=e.ownerDocument||e,r=yv(r),(l=Ci.get(l))&&Hd(r,l),c=c.createElement("link"),ze(c);var g=c;g._p=new Promise(function(E,L){g.onload=E,g.onerror=L}),Hn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=$o.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var zu=0;function $y(t,e){return t.stylesheets&&t.count===0&&Iu(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Iu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&zu===0&&(zu=62500*_y());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Iu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>zu?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Cv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Iu(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function $o(){this.count--,Cv(this)}function tM(){this.imgCount--,Cv(this)}var Pu=null;function Iu(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Pu=new Map,e.forEach(eM,t),Pu=null,$o.call(t))}function eM(t,e){if(!(e.state.loading&4)){var i=Pu.get(t);if(i)var r=i.get(null);else{i=new Map,Pu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(i.set(g.dataset.precedence,g),r=g)}r&&i.set(null,r)}l=e.instance,g=l.getAttribute("data-precedence"),c=i.get(g)||r,c===r&&i.set(null,l),i.set(g,l),this.count++,r=$o.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Bs={$$typeof:st,Provider:null,Consumer:null,_currentValue:R,_currentValue2:R,_threadCount:0};function nM(t,e,i,r,l,c,g,E,L){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=cn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=cn(0),this.hiddenUpdates=cn(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=L,this.transitionTypes=null,this.incompleteTransitions=new Map}function wv(t,e,i,r,l,c,g,E,L,j,it,pt){return t=new nM(t,e,i,g,L,j,it,pt,E),e=1,c===!0&&(e|=24),c=$n(3,null,null,e),t.current=c,c.stateNode=t,e=nf(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},of(c),t}function Dv(t){return t?(t=cs,t):cs}function Uv(t,e,i,r,l,c){l=Dv(l),r.context===null?r.context=l:r.pendingContext=l,r=qa(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Wa(t,r,e),i!==null&&(ii(i,t,e),Do(i,t,e))}function Nv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Xd(t,e){Nv(t,e),(t=t.alternate)&&Nv(t,e)}function Lv(t){if(t.tag===13||t.tag===31){var e=Mr(t,67108864);e!==null&&ii(e,t,67108864),Xd(t,67108864)}}function Ov(t){if(t.tag===13||t.tag===31){var e=hi();e=rt(e);var i=Mr(t,e);i!==null&&ii(i,t,e),Xd(t,e)}}var Fs=!0;function iM(t,e,i,r){var l=Tt.T;Tt.T=null;var c=kt.p;try{kt.p=2,kd(t,e,i,r)}finally{kt.p=c,Tt.T=l}}function aM(t,e,i,r){var l=Tt.T;Tt.T=null;var c=kt.p;try{kt.p=8,kd(t,e,i,r)}finally{kt.p=c,Tt.T=l}}function kd(t,e,i,r){if(Fs){var l=Yd(r);if(l===null)bd(t,e,r,Bu,i),Pv(t,r);else if(sM(l,t,e,i,r))r.stopPropagation();else if(Pv(t,r),e&4&&-1<rM.indexOf(t)){for(;l!==null;){var c=Ee(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Ke(c.pendingLanes);if(g!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var L=1<<31-se(g);E.entanglements[1]|=L,g&=~L}na(c),(Ge&6)===0&&(Eu=H()+500,qo(0))}}break;case 31:case 13:E=Mr(c,2),E!==null&&ii(E,c,2),Au(),Xd(c,2)}if(c=Yd(r),c===null&&bd(t,e,r,Bu,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else bd(t,e,r,null,i)}}function Yd(t){return t=wc(t),qd(t)}var Bu=null;function qd(t){if(Bu=null,t=Ve(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=d(e),t!==null)return t;t=null}else if(i===31){if(t=h(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Bu=t,null}function zv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(St()){case wt:return 2;case Gt:return 8;case Mt:case gt:return 32;case Wt:return 268435456;default:return 32}default:return 32}}var Wd=!1,rr=null,sr=null,or=null,tl=new Map,el=new Map,lr=[],rM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Pv(t,e){switch(t){case"focusin":case"focusout":rr=null;break;case"dragenter":case"dragleave":sr=null;break;case"mouseover":case"mouseout":or=null;break;case"pointerover":case"pointerout":tl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":el.delete(e.pointerId)}}function nl(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=Ee(e),e!==null&&Lv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function sM(t,e,i,r,l){switch(e){case"focusin":return rr=nl(rr,t,e,i,r,l),!0;case"dragenter":return sr=nl(sr,t,e,i,r,l),!0;case"mouseover":return or=nl(or,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return tl.set(c,nl(tl.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,el.set(c,nl(el.get(c)||null,t,e,i,r,l)),!0}return!1}function Iv(t){var e=Ve(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=d(i),e!==null){t.blockedOn=e,It(t.priority,function(){Ov(i)});return}}else if(e===31){if(e=h(i),e!==null){t.blockedOn=e,It(t.priority,function(){Ov(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Fu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=Yd(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Cc=r,i.target.dispatchEvent(r),Cc=null}else return e=Ee(i),e!==null&&Lv(e),t.blockedOn=i,!1;e.shift()}return!0}function Bv(t,e,i){Fu(t)&&i.delete(e)}function oM(){Wd=!1,rr!==null&&Fu(rr)&&(rr=null),sr!==null&&Fu(sr)&&(sr=null),or!==null&&Fu(or)&&(or=null),tl.forEach(Bv),el.forEach(Bv)}function Hu(t,e){t.blockedOn===e&&(t.blockedOn=null,Wd||(Wd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,oM)))}var Vu=null;function Fv(t){Vu!==t&&(Vu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Vu===t&&(Vu=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(qd(r||i)===null)continue;break}var c=Ee(i);c!==null&&(t.splice(e,3),e-=3,Cf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Hs(t){function e(L){return Hu(L,t)}rr!==null&&Hu(rr,t),sr!==null&&Hu(sr,t),or!==null&&Hu(or,t),tl.forEach(e),el.forEach(e);for(var i=0;i<lr.length;i++){var r=lr[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<lr.length&&(i=lr[0],i.blockedOn===null);)Iv(i),i.blockedOn===null&&lr.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],g=l[jt]||null;if(typeof c=="function")g||Fv(i);else if(g){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[jt]||null)E=g.formAction;else if(qd(l)!==null)continue}else E=g.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),Fv(i)}}}function Hv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function jd(t){this._internalRoot=t}Gu.prototype.render=jd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=hi();Uv(i,r,t,e,null,null)},Gu.prototype.unmount=jd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Uv(t.current,2,null,t,null,null),Au(),e[ie]=null}};function Gu(t){this._internalRoot=t}Gu.prototype.unstable_scheduleHydration=function(t){if(t){var e=At();t={blockedOn:null,target:t,priority:e};for(var i=0;i<lr.length&&e!==0&&e<lr[i].priority;i++);lr.splice(i,0,t),i===0&&Iv(t)}};var Vv=n.version;if(Vv!=="19.3.1")throw Error(s(527,Vv,"19.3.1"));kt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(e),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var lM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xu.isDisabled&&Xu.supportsFiber)try{Me=Xu.inject(lM),mt=Xu}catch{}}return al.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Dg,c=Ug,g=Ng;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(g=e.onRecoverableError)),e=wv(t,1,!1,null,null,i,r,null,l,c,g,Hv),t[ie]=e.current,Td(t),new jd(e)},al.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Dg,g=Ug,E=Ng,L=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(g=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(L=i.formState)),e=wv(t,1,!0,e,i??null,r,l,L,c,g,E,Hv),e.context=Dv(null),i=e.current,r=hi(),r=rt(r),l=qa(r),l.callback=null,Wa(i,l,r),i=r,e.current.lanes=i,Dn(e,i),na(e),t[ie]=e.current,Td(t),new Gu(e)},al.version="19.3.1",al}var Qv;function vM(){if(Qv)return Qd.exports;Qv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),Qd.exports=_M(),Qd.exports}var SM=vM();const xM={turns:.5,speed:1,fade:1.4};function yM({turns:o,speed:n,fade:a}){return o?3.3/n:a}const Jv={light:19,blur:50,opacity:50,size:100};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tp="180",MM=0,$v=1,EM=2,J0=1,TM=2,wa=3,vr=0,ai=1,aa=2,_r=0,io=1,t0=2,e0=3,n0=4,bM=5,jr=100,AM=101,RM=102,CM=103,wM=104,DM=200,UM=201,NM=202,LM=203,Lh=204,Oh=205,OM=206,zM=207,PM=208,IM=209,BM=210,FM=211,HM=212,VM=213,GM=214,zh=0,Ph=1,Ih=2,ro=3,Bh=4,Fh=5,Hh=6,Vh=7,$0=0,XM=1,kM=2,La=0,YM=1,qM=2,WM=3,jM=4,ZM=5,KM=6,QM=7,tS=300,so=301,oo=302,Gh=303,Xh=304,yc=306,kh=1e3,Kr=1001,Yh=1002,vi=1003,JM=1004,ku=1005,_i=1006,eh=1007,gr=1008,za=1009,eS=1010,nS=1011,pl=1012,bp=1013,Jr=1014,Na=1015,xl=1016,Ap=1017,Rp=1018,ml=1020,iS=35902,aS=35899,rS=1021,sS=1022,Xi=1023,gl=1026,_l=1027,oS=1028,Cp=1029,lS=1030,wp=1031,Dp=1033,dc=33776,hc=33777,pc=33778,mc=33779,qh=35840,Wh=35841,jh=35842,Zh=35843,Kh=36196,Qh=37492,Jh=37496,$h=37808,tp=37809,ep=37810,np=37811,ip=37812,ap=37813,rp=37814,sp=37815,op=37816,lp=37817,up=37818,cp=37819,fp=37820,dp=37821,hp=36492,pp=36494,mp=36495,gp=36283,_p=36284,vp=36285,Sp=36286,$M=3200,tE=3201,eE=0,nE=1,Ua="",Di="srgb",lo="srgb-linear",vc="linear",Je="srgb",Vs=7680,i0=519,iE=512,aE=513,rE=514,uS=515,sE=516,oE=517,lE=518,uE=519,a0=35044,r0="300 es",ra=2e3,Sc=2001;class co{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,n);n.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let s0=1234567;const dl=Math.PI/180,vl=180/Math.PI;function fo(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(kn[o&255]+kn[o>>8&255]+kn[o>>16&255]+kn[o>>24&255]+"-"+kn[n&255]+kn[n>>8&255]+"-"+kn[n>>16&15|64]+kn[n>>24&255]+"-"+kn[a&63|128]+kn[a>>8&255]+"-"+kn[a>>16&255]+kn[a>>24&255]+kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]).toLowerCase()}function we(o,n,a){return Math.max(n,Math.min(a,o))}function Up(o,n){return(o%n+n)%n}function cE(o,n,a,s,u){return s+(o-n)*(u-s)/(a-n)}function fE(o,n,a){return o!==n?(a-o)/(n-o):0}function hl(o,n,a){return(1-a)*o+a*n}function dE(o,n,a,s){return hl(o,n,1-Math.exp(-a*s))}function hE(o,n=1){return n-Math.abs(Up(o,n*2)-n)}function pE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*(3-2*o))}function mE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*o*(o*(o*6-15)+10))}function gE(o,n){return o+Math.floor(Math.random()*(n-o+1))}function _E(o,n){return o+Math.random()*(n-o)}function vE(o){return o*(.5-Math.random())}function SE(o){o!==void 0&&(s0=o);let n=s0+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function xE(o){return o*dl}function yE(o){return o*vl}function ME(o){return(o&o-1)===0&&o!==0}function EE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function TE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function bE(o,n,a,s,u){const f=Math.cos,d=Math.sin,h=f(a/2),_=d(a/2),m=f((n+s)/2),v=d((n+s)/2),p=f((n-s)/2),x=d((n-s)/2),M=f((s-n)/2),b=d((s-n)/2);switch(u){case"XYX":o.set(h*v,_*p,_*x,h*m);break;case"YZY":o.set(_*x,h*v,_*p,h*m);break;case"ZXZ":o.set(_*p,_*x,h*v,h*m);break;case"XZX":o.set(h*v,_*b,_*M,h*m);break;case"YXY":o.set(_*M,h*v,_*b,h*m);break;case"ZYZ":o.set(_*b,_*M,h*v,h*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function eo(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Qn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Ea={DEG2RAD:dl,RAD2DEG:vl,generateUUID:fo,clamp:we,euclideanModulo:Up,mapLinear:cE,inverseLerp:fE,lerp:hl,damp:dE,pingpong:hE,smoothstep:pE,smootherstep:mE,randInt:gE,randFloat:_E,randFloatSpread:vE,seededRandom:SE,degToRad:xE,radToDeg:yE,isPowerOfTwo:ME,ceilPowerOfTwo:EE,floorPowerOfTwo:TE,setQuaternionFromProperEuler:bE,normalize:Qn,denormalize:eo};class Xe{constructor(n=0,a=0){Xe.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=we(this.x,n.x,a.x),this.y=we(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=we(this.x,n,a),this.y=we(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(we(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,d=this.y-n.y;return this.x=f*s-d*u+n.x,this.y=f*u+d*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yl{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,d,h){let _=s[u+0],m=s[u+1],v=s[u+2],p=s[u+3];const x=f[d+0],M=f[d+1],b=f[d+2],C=f[d+3];if(h===0){n[a+0]=_,n[a+1]=m,n[a+2]=v,n[a+3]=p;return}if(h===1){n[a+0]=x,n[a+1]=M,n[a+2]=b,n[a+3]=C;return}if(p!==C||_!==x||m!==M||v!==b){let y=1-h;const S=_*x+m*M+v*b+p*C,P=S>=0?1:-1,O=1-S*S;if(O>Number.EPSILON){const V=Math.sqrt(O),G=Math.atan2(V,S*P);y=Math.sin(y*G)/V,h=Math.sin(h*G)/V}const U=h*P;if(_=_*y+x*U,m=m*y+M*U,v=v*y+b*U,p=p*y+C*U,y===1-h){const V=1/Math.sqrt(_*_+m*m+v*v+p*p);_*=V,m*=V,v*=V,p*=V}}n[a]=_,n[a+1]=m,n[a+2]=v,n[a+3]=p}static multiplyQuaternionsFlat(n,a,s,u,f,d){const h=s[u],_=s[u+1],m=s[u+2],v=s[u+3],p=f[d],x=f[d+1],M=f[d+2],b=f[d+3];return n[a]=h*b+v*p+_*M-m*x,n[a+1]=_*b+v*x+m*p-h*M,n[a+2]=m*b+v*M+h*x-_*p,n[a+3]=v*b-h*p-_*x-m*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,d=n._order,h=Math.cos,_=Math.sin,m=h(s/2),v=h(u/2),p=h(f/2),x=_(s/2),M=_(u/2),b=_(f/2);switch(d){case"XYZ":this._x=x*v*p+m*M*b,this._y=m*M*p-x*v*b,this._z=m*v*b+x*M*p,this._w=m*v*p-x*M*b;break;case"YXZ":this._x=x*v*p+m*M*b,this._y=m*M*p-x*v*b,this._z=m*v*b-x*M*p,this._w=m*v*p+x*M*b;break;case"ZXY":this._x=x*v*p-m*M*b,this._y=m*M*p+x*v*b,this._z=m*v*b+x*M*p,this._w=m*v*p-x*M*b;break;case"ZYX":this._x=x*v*p-m*M*b,this._y=m*M*p+x*v*b,this._z=m*v*b-x*M*p,this._w=m*v*p+x*M*b;break;case"YZX":this._x=x*v*p+m*M*b,this._y=m*M*p+x*v*b,this._z=m*v*b-x*M*p,this._w=m*v*p-x*M*b;break;case"XZY":this._x=x*v*p-m*M*b,this._y=m*M*p-x*v*b,this._z=m*v*b+x*M*p,this._w=m*v*p+x*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],d=a[1],h=a[5],_=a[9],m=a[2],v=a[6],p=a[10],x=s+h+p;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-_)*M,this._y=(f-m)*M,this._z=(d-u)*M}else if(s>h&&s>p){const M=2*Math.sqrt(1+s-h-p);this._w=(v-_)/M,this._x=.25*M,this._y=(u+d)/M,this._z=(f+m)/M}else if(h>p){const M=2*Math.sqrt(1+h-s-p);this._w=(f-m)/M,this._x=(u+d)/M,this._y=.25*M,this._z=(_+v)/M}else{const M=2*Math.sqrt(1+p-s-h);this._w=(d-u)/M,this._x=(f+m)/M,this._y=(_+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(we(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,d=n._w,h=a._x,_=a._y,m=a._z,v=a._w;return this._x=s*v+d*h+u*m-f*_,this._y=u*v+d*_+f*h-s*m,this._z=f*v+d*m+s*_-u*h,this._w=d*v-s*h-u*_-f*m,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,d=this._w;let h=d*n._w+s*n._x+u*n._y+f*n._z;if(h<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,h=-h):this.copy(n),h>=1)return this._w=d,this._x=s,this._y=u,this._z=f,this;const _=1-h*h;if(_<=Number.EPSILON){const M=1-a;return this._w=M*d+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const m=Math.sqrt(_),v=Math.atan2(m,h),p=Math.sin((1-a)*v)/m,x=Math.sin(a*v)/m;return this._w=d*p+this._w*x,this._x=s*p+this._x*x,this._y=u*p+this._y*x,this._z=f*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ut{constructor(n=0,a=0,s=0){ut.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(o0.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(o0.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,d=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,d=n.y,h=n.z,_=n.w,m=2*(d*u-h*s),v=2*(h*a-f*u),p=2*(f*s-d*a);return this.x=a+_*m+d*p-h*v,this.y=s+_*v+h*m-f*p,this.z=u+_*p+f*v-d*m,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=we(this.x,n.x,a.x),this.y=we(this.y,n.y,a.y),this.z=we(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=we(this.x,n,a),this.y=we(this.y,n,a),this.z=we(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,d=a.x,h=a.y,_=a.z;return this.x=u*_-f*h,this.y=f*d-s*_,this.z=s*h-u*d,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return nh.copy(this).projectOnVector(n),this.sub(nh)}reflect(n){return this.sub(nh.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(we(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nh=new ut,o0=new yl;class _e{constructor(n,a,s,u,f,d,h,_,m){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,_,m)}set(n,a,s,u,f,d,h,_,m){const v=this.elements;return v[0]=n,v[1]=u,v[2]=h,v[3]=a,v[4]=f,v[5]=_,v[6]=s,v[7]=d,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[3],_=s[6],m=s[1],v=s[4],p=s[7],x=s[2],M=s[5],b=s[8],C=u[0],y=u[3],S=u[6],P=u[1],O=u[4],U=u[7],V=u[2],G=u[5],z=u[8];return f[0]=d*C+h*P+_*V,f[3]=d*y+h*O+_*G,f[6]=d*S+h*U+_*z,f[1]=m*C+v*P+p*V,f[4]=m*y+v*O+p*G,f[7]=m*S+v*U+p*z,f[2]=x*C+M*P+b*V,f[5]=x*y+M*O+b*G,f[8]=x*S+M*U+b*z,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],_=n[6],m=n[7],v=n[8];return a*d*v-a*h*m-s*f*v+s*h*_+u*f*m-u*d*_}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],_=n[6],m=n[7],v=n[8],p=v*d-h*m,x=h*_-v*f,M=m*f-d*_,b=a*p+s*x+u*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/b;return n[0]=p*C,n[1]=(u*m-v*s)*C,n[2]=(h*s-u*d)*C,n[3]=x*C,n[4]=(v*a-u*_)*C,n[5]=(u*f-h*a)*C,n[6]=M*C,n[7]=(s*_-m*a)*C,n[8]=(d*a-s*f)*C,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,d,h){const _=Math.cos(f),m=Math.sin(f);return this.set(s*_,s*m,-s*(_*d+m*h)+d+n,-u*m,u*_,-u*(-m*d+_*h)+h+a,0,0,1),this}scale(n,a){return this.premultiply(ih.makeScale(n,a)),this}rotate(n){return this.premultiply(ih.makeRotation(-n)),this}translate(n,a){return this.premultiply(ih.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const ih=new _e;function cS(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function xc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function AE(){const o=xc("canvas");return o.style.display="block",o}const l0={};function Sl(o){o in l0||(l0[o]=!0,console.warn(o))}function RE(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const u0=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),c0=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function CE(){const o={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Je&&(u.r=Oa(u.r),u.g=Oa(u.g),u.b=Oa(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Je&&(u.r=ao(u.r),u.g=ao(u.g),u.b=ao(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Ua?vc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return Sl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return Sl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[lo]:{primaries:n,whitePoint:s,transfer:vc,toXYZ:u0,fromXYZ:c0,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:n,whitePoint:s,transfer:Je,toXYZ:u0,fromXYZ:c0,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),o}const Ie=CE();function Oa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ao(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Gs;class wE{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Gs===void 0&&(Gs=xc("canvas")),Gs.width=n.width,Gs.height=n.height;const u=Gs.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Gs}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=xc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Oa(f[d]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Oa(a[s]/255)*255):a[s]=Oa(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let DE=0;class Np{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:DE++}),this.uuid=fo(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(ah(u[d].image)):f.push(ah(u[d]))}else f=ah(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function ah(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?wE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let UE=0;const rh=new ut;class zn extends co{constructor(n=zn.DEFAULT_IMAGE,a=zn.DEFAULT_MAPPING,s=Kr,u=Kr,f=_i,d=gr,h=Xi,_=za,m=zn.DEFAULT_ANISOTROPY,v=Ua){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:UE++}),this.uuid=fo(),this.name="",this.source=new Np(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=_,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==tS)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case kh:n.x=n.x-Math.floor(n.x);break;case Kr:n.x=n.x<0?0:1;break;case Yh:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case kh:n.y=n.y-Math.floor(n.y);break;case Kr:n.y=n.y<0?0:1;break;case Yh:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=tS;zn.DEFAULT_ANISOTROPY=1;class mn{constructor(n=0,a=0,s=0,u=1){mn.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,d=n.elements;return this.x=d[0]*a+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*u+d[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const _=n.elements,m=_[0],v=_[4],p=_[8],x=_[1],M=_[5],b=_[9],C=_[2],y=_[6],S=_[10];if(Math.abs(v-x)<.01&&Math.abs(p-C)<.01&&Math.abs(b-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(p+C)<.1&&Math.abs(b+y)<.1&&Math.abs(m+M+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const O=(m+1)/2,U=(M+1)/2,V=(S+1)/2,G=(v+x)/4,z=(p+C)/4,k=(b+y)/4;return O>U&&O>V?O<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(O),u=G/s,f=z/s):U>V?U<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(U),s=G/u,f=k/u):V<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(V),s=z/f,u=k/f),this.set(s,u,f,a),this}let P=Math.sqrt((y-b)*(y-b)+(p-C)*(p-C)+(x-v)*(x-v));return Math.abs(P)<.001&&(P=1),this.x=(y-b)/P,this.y=(p-C)/P,this.z=(x-v)/P,this.w=Math.acos((m+M+S-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=we(this.x,n.x,a.x),this.y=we(this.y,n.y,a.y),this.z=we(this.z,n.z,a.z),this.w=we(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=we(this.x,n,a),this.y=we(this.y,n,a),this.z=we(this.z,n,a),this.w=we(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(we(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class NE extends co{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new mn(0,0,n,a),this.scissorTest=!1,this.viewport=new mn(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new zn(u);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:_i,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new Np(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sr extends NE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class fS extends zn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=vi,this.minFilter=vi,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class LE extends zn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=vi,this.minFilter=vi,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ml{constructor(n=new ut(1/0,1/0,1/0),a=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Fi.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Fi.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Fi.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)n.isMesh===!0?n.getVertexPosition(d,Fi):Fi.fromBufferAttribute(f,d),Fi.applyMatrix4(n.matrixWorld),this.expandByPoint(Fi);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),Yu.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Yu.copy(s.boundingBox)),Yu.applyMatrix4(n.matrixWorld),this.union(Yu)}const u=n.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Fi),Fi.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(rl),qu.subVectors(this.max,rl),Xs.subVectors(n.a,rl),ks.subVectors(n.b,rl),Ys.subVectors(n.c,rl),cr.subVectors(ks,Xs),fr.subVectors(Ys,ks),Hr.subVectors(Xs,Ys);let a=[0,-cr.z,cr.y,0,-fr.z,fr.y,0,-Hr.z,Hr.y,cr.z,0,-cr.x,fr.z,0,-fr.x,Hr.z,0,-Hr.x,-cr.y,cr.x,0,-fr.y,fr.x,0,-Hr.y,Hr.x,0];return!sh(a,Xs,ks,Ys,qu)||(a=[1,0,0,0,1,0,0,0,1],!sh(a,Xs,ks,Ys,qu))?!1:(Wu.crossVectors(cr,fr),a=[Wu.x,Wu.y,Wu.z],sh(a,Xs,ks,Ys,qu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Fi).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Fi).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(Ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),Ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),Ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),Ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),Ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),Ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),Ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),Ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(Ta),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const Ta=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],Fi=new ut,Yu=new Ml,Xs=new ut,ks=new ut,Ys=new ut,cr=new ut,fr=new ut,Hr=new ut,rl=new ut,qu=new ut,Wu=new ut,Vr=new ut;function sh(o,n,a,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Vr.fromArray(o,f);const h=u.x*Math.abs(Vr.x)+u.y*Math.abs(Vr.y)+u.z*Math.abs(Vr.z),_=n.dot(Vr),m=a.dot(Vr),v=s.dot(Vr);if(Math.max(-Math.max(_,m,v),Math.min(_,m,v))>h)return!1}return!0}const OE=new Ml,sl=new ut,oh=new ut;class Lp{constructor(n=new ut,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):OE.setFromPoints(n).getCenter(s);let u=0;for(let f=0,d=n.length;f<d;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;sl.subVectors(n,this.center);const a=sl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(sl,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(oh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(sl.copy(n.center).add(oh)),this.expandByPoint(sl.copy(n.center).sub(oh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const ba=new ut,lh=new ut,ju=new ut,dr=new ut,uh=new ut,Zu=new ut,ch=new ut;class dS{constructor(n=new ut,a=new ut(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,ba)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=ba.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(ba.copy(this.origin).addScaledVector(this.direction,a),ba.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){lh.copy(n).add(a).multiplyScalar(.5),ju.copy(a).sub(n).normalize(),dr.copy(this.origin).sub(lh);const f=n.distanceTo(a)*.5,d=-this.direction.dot(ju),h=dr.dot(this.direction),_=-dr.dot(ju),m=dr.lengthSq(),v=Math.abs(1-d*d);let p,x,M,b;if(v>0)if(p=d*_-h,x=d*h-_,b=f*v,p>=0)if(x>=-b)if(x<=b){const C=1/v;p*=C,x*=C,M=p*(p+d*x+2*h)+x*(d*p+x+2*_)+m}else x=f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*_)+m;else x=-f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*_)+m;else x<=-b?(p=Math.max(0,-(-d*f+h)),x=p>0?-f:Math.min(Math.max(-f,-_),f),M=-p*p+x*(x+2*_)+m):x<=b?(p=0,x=Math.min(Math.max(-f,-_),f),M=x*(x+2*_)+m):(p=Math.max(0,-(d*f+h)),x=p>0?f:Math.min(Math.max(-f,-_),f),M=-p*p+x*(x+2*_)+m);else x=d>0?-f:f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*_)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(lh).addScaledVector(ju,x),M}intersectSphere(n,a){ba.subVectors(n.center,this.origin);const s=ba.dot(this.direction),u=ba.dot(ba)-s*s,f=n.radius*n.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,_=s+d;return _<0?null:h<0?this.at(_,a):this.at(h,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,d,h,_;const m=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,x=this.origin;return m>=0?(s=(n.min.x-x.x)*m,u=(n.max.x-x.x)*m):(s=(n.max.x-x.x)*m,u=(n.min.x-x.x)*m),v>=0?(f=(n.min.y-x.y)*v,d=(n.max.y-x.y)*v):(f=(n.max.y-x.y)*v,d=(n.min.y-x.y)*v),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),p>=0?(h=(n.min.z-x.z)*p,_=(n.max.z-x.z)*p):(h=(n.max.z-x.z)*p,_=(n.min.z-x.z)*p),s>_||h>u)||((h>s||s!==s)&&(s=h),(_<u||u!==u)&&(u=_),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,ba)!==null}intersectTriangle(n,a,s,u,f){uh.subVectors(a,n),Zu.subVectors(s,n),ch.crossVectors(uh,Zu);let d=this.direction.dot(ch),h;if(d>0){if(u)return null;h=1}else if(d<0)h=-1,d=-d;else return null;dr.subVectors(this.origin,n);const _=h*this.direction.dot(Zu.crossVectors(dr,Zu));if(_<0)return null;const m=h*this.direction.dot(uh.cross(dr));if(m<0||_+m>d)return null;const v=-h*dr.dot(ch);return v<0?null:this.at(v/d,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tn{constructor(n,a,s,u,f,d,h,_,m,v,p,x,M,b,C,y){Tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,_,m,v,p,x,M,b,C,y)}set(n,a,s,u,f,d,h,_,m,v,p,x,M,b,C,y){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=d,S[9]=h,S[13]=_,S[2]=m,S[6]=v,S[10]=p,S[14]=x,S[3]=M,S[7]=b,S[11]=C,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/qs.setFromMatrixColumn(n,0).length(),f=1/qs.setFromMatrixColumn(n,1).length(),d=1/qs.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,d=Math.cos(s),h=Math.sin(s),_=Math.cos(u),m=Math.sin(u),v=Math.cos(f),p=Math.sin(f);if(n.order==="XYZ"){const x=d*v,M=d*p,b=h*v,C=h*p;a[0]=_*v,a[4]=-_*p,a[8]=m,a[1]=M+b*m,a[5]=x-C*m,a[9]=-h*_,a[2]=C-x*m,a[6]=b+M*m,a[10]=d*_}else if(n.order==="YXZ"){const x=_*v,M=_*p,b=m*v,C=m*p;a[0]=x+C*h,a[4]=b*h-M,a[8]=d*m,a[1]=d*p,a[5]=d*v,a[9]=-h,a[2]=M*h-b,a[6]=C+x*h,a[10]=d*_}else if(n.order==="ZXY"){const x=_*v,M=_*p,b=m*v,C=m*p;a[0]=x-C*h,a[4]=-d*p,a[8]=b+M*h,a[1]=M+b*h,a[5]=d*v,a[9]=C-x*h,a[2]=-d*m,a[6]=h,a[10]=d*_}else if(n.order==="ZYX"){const x=d*v,M=d*p,b=h*v,C=h*p;a[0]=_*v,a[4]=b*m-M,a[8]=x*m+C,a[1]=_*p,a[5]=C*m+x,a[9]=M*m-b,a[2]=-m,a[6]=h*_,a[10]=d*_}else if(n.order==="YZX"){const x=d*_,M=d*m,b=h*_,C=h*m;a[0]=_*v,a[4]=C-x*p,a[8]=b*p+M,a[1]=p,a[5]=d*v,a[9]=-h*v,a[2]=-m*v,a[6]=M*p+b,a[10]=x-C*p}else if(n.order==="XZY"){const x=d*_,M=d*m,b=h*_,C=h*m;a[0]=_*v,a[4]=-p,a[8]=m*v,a[1]=x*p+C,a[5]=d*v,a[9]=M*p-b,a[2]=b*p-M,a[6]=h*v,a[10]=C*p+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(zE,n,PE)}lookAt(n,a,s){const u=this.elements;return mi.subVectors(n,a),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),hr.crossVectors(s,mi),hr.lengthSq()===0&&(Math.abs(s.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),hr.crossVectors(s,mi)),hr.normalize(),Ku.crossVectors(mi,hr),u[0]=hr.x,u[4]=Ku.x,u[8]=mi.x,u[1]=hr.y,u[5]=Ku.y,u[9]=mi.y,u[2]=hr.z,u[6]=Ku.z,u[10]=mi.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[4],_=s[8],m=s[12],v=s[1],p=s[5],x=s[9],M=s[13],b=s[2],C=s[6],y=s[10],S=s[14],P=s[3],O=s[7],U=s[11],V=s[15],G=u[0],z=u[4],k=u[8],D=u[12],w=u[1],I=u[5],nt=u[9],lt=u[13],_t=u[2],st=u[6],Y=u[10],at=u[14],Z=u[3],vt=u[7],Et=u[11],Xt=u[15];return f[0]=d*G+h*w+_*_t+m*Z,f[4]=d*z+h*I+_*st+m*vt,f[8]=d*k+h*nt+_*Y+m*Et,f[12]=d*D+h*lt+_*at+m*Xt,f[1]=v*G+p*w+x*_t+M*Z,f[5]=v*z+p*I+x*st+M*vt,f[9]=v*k+p*nt+x*Y+M*Et,f[13]=v*D+p*lt+x*at+M*Xt,f[2]=b*G+C*w+y*_t+S*Z,f[6]=b*z+C*I+y*st+S*vt,f[10]=b*k+C*nt+y*Y+S*Et,f[14]=b*D+C*lt+y*at+S*Xt,f[3]=P*G+O*w+U*_t+V*Z,f[7]=P*z+O*I+U*st+V*vt,f[11]=P*k+O*nt+U*Y+V*Et,f[15]=P*D+O*lt+U*at+V*Xt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],d=n[1],h=n[5],_=n[9],m=n[13],v=n[2],p=n[6],x=n[10],M=n[14],b=n[3],C=n[7],y=n[11],S=n[15];return b*(+f*_*p-u*m*p-f*h*x+s*m*x+u*h*M-s*_*M)+C*(+a*_*M-a*m*x+f*d*x-u*d*M+u*m*v-f*_*v)+y*(+a*m*p-a*h*M-f*d*p+s*d*M+f*h*v-s*m*v)+S*(-u*h*v-a*_*p+a*h*x+u*d*p-s*d*x+s*_*v)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],_=n[6],m=n[7],v=n[8],p=n[9],x=n[10],M=n[11],b=n[12],C=n[13],y=n[14],S=n[15],P=p*y*m-C*x*m+C*_*M-h*y*M-p*_*S+h*x*S,O=b*x*m-v*y*m-b*_*M+d*y*M+v*_*S-d*x*S,U=v*C*m-b*p*m+b*h*M-d*C*M-v*h*S+d*p*S,V=b*p*_-v*C*_-b*h*x+d*C*x+v*h*y-d*p*y,G=a*P+s*O+u*U+f*V;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/G;return n[0]=P*z,n[1]=(C*x*f-p*y*f-C*u*M+s*y*M+p*u*S-s*x*S)*z,n[2]=(h*y*f-C*_*f+C*u*m-s*y*m-h*u*S+s*_*S)*z,n[3]=(p*_*f-h*x*f-p*u*m+s*x*m+h*u*M-s*_*M)*z,n[4]=O*z,n[5]=(v*y*f-b*x*f+b*u*M-a*y*M-v*u*S+a*x*S)*z,n[6]=(b*_*f-d*y*f-b*u*m+a*y*m+d*u*S-a*_*S)*z,n[7]=(d*x*f-v*_*f+v*u*m-a*x*m-d*u*M+a*_*M)*z,n[8]=U*z,n[9]=(b*p*f-v*C*f-b*s*M+a*C*M+v*s*S-a*p*S)*z,n[10]=(d*C*f-b*h*f+b*s*m-a*C*m-d*s*S+a*h*S)*z,n[11]=(v*h*f-d*p*f-v*s*m+a*p*m+d*s*M-a*h*M)*z,n[12]=V*z,n[13]=(v*C*u-b*p*u+b*s*x-a*C*x-v*s*y+a*p*y)*z,n[14]=(b*h*u-d*C*u-b*s*_+a*C*_+d*s*y-a*h*y)*z,n[15]=(d*p*u-v*h*u+v*s*_-a*p*_-d*s*x+a*h*x)*z,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,d=n.x,h=n.y,_=n.z,m=f*d,v=f*h;return this.set(m*d+s,m*h-u*_,m*_+u*h,0,m*h+u*_,v*h+s,v*_-u*d,0,m*_-u*h,v*_+u*d,f*_*_+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,d){return this.set(1,s,f,0,n,1,d,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,d=a._y,h=a._z,_=a._w,m=f+f,v=d+d,p=h+h,x=f*m,M=f*v,b=f*p,C=d*v,y=d*p,S=h*p,P=_*m,O=_*v,U=_*p,V=s.x,G=s.y,z=s.z;return u[0]=(1-(C+S))*V,u[1]=(M+U)*V,u[2]=(b-O)*V,u[3]=0,u[4]=(M-U)*G,u[5]=(1-(x+S))*G,u[6]=(y+P)*G,u[7]=0,u[8]=(b+O)*z,u[9]=(y-P)*z,u[10]=(1-(x+C))*z,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=qs.set(u[0],u[1],u[2]).length();const d=qs.set(u[4],u[5],u[6]).length(),h=qs.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Hi.copy(this);const m=1/f,v=1/d,p=1/h;return Hi.elements[0]*=m,Hi.elements[1]*=m,Hi.elements[2]*=m,Hi.elements[4]*=v,Hi.elements[5]*=v,Hi.elements[6]*=v,Hi.elements[8]*=p,Hi.elements[9]*=p,Hi.elements[10]*=p,a.setFromRotationMatrix(Hi),s.x=f,s.y=d,s.z=h,this}makePerspective(n,a,s,u,f,d,h=ra,_=!1){const m=this.elements,v=2*f/(a-n),p=2*f/(s-u),x=(a+n)/(a-n),M=(s+u)/(s-u);let b,C;if(_)b=f/(d-f),C=d*f/(d-f);else if(h===ra)b=-(d+f)/(d-f),C=-2*d*f/(d-f);else if(h===Sc)b=-d/(d-f),C=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=p,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=C,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(n,a,s,u,f,d,h=ra,_=!1){const m=this.elements,v=2/(a-n),p=2/(s-u),x=-(a+n)/(a-n),M=-(s+u)/(s-u);let b,C;if(_)b=1/(d-f),C=d/(d-f);else if(h===ra)b=-2/(d-f),C=-(d+f)/(d-f);else if(h===Sc)b=-1/(d-f),C=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=v,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=p,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=b,m[14]=C,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const qs=new ut,Hi=new Tn,zE=new ut(0,0,0),PE=new ut(1,1,1),hr=new ut,Ku=new ut,mi=new ut,f0=new Tn,d0=new yl;class Pa{constructor(n=0,a=0,s=0,u=Pa.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],d=u[4],h=u[8],_=u[1],m=u[5],v=u[9],p=u[2],x=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-we(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(_,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(we(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(_,f));break;case"ZYX":this._y=Math.asin(-we(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(_,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(we(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return f0.makeRotationFromQuaternion(n),this.setFromRotationMatrix(f0,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return d0.setFromEuler(this),this.setFromQuaternion(d0,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pa.DEFAULT_ORDER="XYZ";class Op{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let IE=0;const h0=new ut,Ws=new yl,Aa=new Tn,Qu=new ut,ol=new ut,BE=new ut,FE=new yl,p0=new ut(1,0,0),m0=new ut(0,1,0),g0=new ut(0,0,1),_0={type:"added"},HE={type:"removed"},js={type:"childadded",child:null},fh={type:"childremoved",child:null};class Si extends co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:IE++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Si.DEFAULT_UP.clone();const n=new ut,a=new Pa,s=new yl,u=new ut(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new Tn},normalMatrix:{value:new _e}}),this.matrix=new Tn,this.matrixWorld=new Tn,this.matrixAutoUpdate=Si.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Op,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Ws.setFromAxisAngle(n,a),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(n,a){return Ws.setFromAxisAngle(n,a),this.quaternion.premultiply(Ws),this}rotateX(n){return this.rotateOnAxis(p0,n)}rotateY(n){return this.rotateOnAxis(m0,n)}rotateZ(n){return this.rotateOnAxis(g0,n)}translateOnAxis(n,a){return h0.copy(n).applyQuaternion(this.quaternion),this.position.add(h0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(p0,n)}translateY(n){return this.translateOnAxis(m0,n)}translateZ(n){return this.translateOnAxis(g0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(Aa.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?Qu.copy(n):Qu.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Aa.lookAt(ol,Qu,this.up):Aa.lookAt(Qu,ol,this.up),this.quaternion.setFromRotationMatrix(Aa),u&&(Aa.extractRotation(u.matrixWorld),Ws.setFromRotationMatrix(Aa),this.quaternion.premultiply(Ws.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(_0),js.child=n,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(HE),fh.child=n,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),Aa.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),Aa.multiply(n.parent.matrixWorld)),n.applyMatrix4(Aa),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(_0),js.child=n,this.dispatchEvent(js),js.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(n,a);if(d!==void 0)return d}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,n,BE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,FE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,_){return h[_.uuid]===void 0&&(h[_.uuid]=_.toJSON(n)),_.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const _=h.shapes;if(Array.isArray(_))for(let m=0,v=_.length;m<v;m++){const p=_[m];f(n.shapes,p)}else f(n.shapes,_)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let _=0,m=this.material.length;_<m;_++)h.push(f(n.materials,this.material[_]));u.material=h}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const _=this.animations[h];u.animations.push(f(n.animations,_))}}if(a){const h=d(n.geometries),_=d(n.materials),m=d(n.textures),v=d(n.images),p=d(n.shapes),x=d(n.skeletons),M=d(n.animations),b=d(n.nodes);h.length>0&&(s.geometries=h),_.length>0&&(s.materials=_),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=u,s;function d(h){const _=[];for(const m in h){const v=h[m];delete v.metadata,_.push(v)}return _}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}Si.DEFAULT_UP=new ut(0,1,0);Si.DEFAULT_MATRIX_AUTO_UPDATE=!0;Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vi=new ut,Ra=new ut,dh=new ut,Ca=new ut,Zs=new ut,Ks=new ut,v0=new ut,hh=new ut,ph=new ut,mh=new ut,gh=new mn,_h=new mn,vh=new mn;class Gi{constructor(n=new ut,a=new ut,s=new ut){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),Vi.subVectors(n,a),u.cross(Vi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){Vi.subVectors(u,a),Ra.subVectors(s,a),dh.subVectors(n,a);const d=Vi.dot(Vi),h=Vi.dot(Ra),_=Vi.dot(dh),m=Ra.dot(Ra),v=Ra.dot(dh),p=d*m-h*h;if(p===0)return f.set(0,0,0),null;const x=1/p,M=(m*_-h*v)*x,b=(d*v-h*_)*x;return f.set(1-M-b,b,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,Ca)===null?!1:Ca.x>=0&&Ca.y>=0&&Ca.x+Ca.y<=1}static getInterpolation(n,a,s,u,f,d,h,_){return this.getBarycoord(n,a,s,u,Ca)===null?(_.x=0,_.y=0,"z"in _&&(_.z=0),"w"in _&&(_.w=0),null):(_.setScalar(0),_.addScaledVector(f,Ca.x),_.addScaledVector(d,Ca.y),_.addScaledVector(h,Ca.z),_)}static getInterpolatedAttribute(n,a,s,u,f,d){return gh.setScalar(0),_h.setScalar(0),vh.setScalar(0),gh.fromBufferAttribute(n,a),_h.fromBufferAttribute(n,s),vh.fromBufferAttribute(n,u),d.setScalar(0),d.addScaledVector(gh,f.x),d.addScaledVector(_h,f.y),d.addScaledVector(vh,f.z),d}static isFrontFacing(n,a,s,u){return Vi.subVectors(s,a),Ra.subVectors(n,a),Vi.cross(Ra).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Vi.subVectors(this.c,this.b),Ra.subVectors(this.a,this.b),Vi.cross(Ra).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Gi.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Gi.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return Gi.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Gi.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Gi.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let d,h;Zs.subVectors(u,s),Ks.subVectors(f,s),hh.subVectors(n,s);const _=Zs.dot(hh),m=Ks.dot(hh);if(_<=0&&m<=0)return a.copy(s);ph.subVectors(n,u);const v=Zs.dot(ph),p=Ks.dot(ph);if(v>=0&&p<=v)return a.copy(u);const x=_*p-v*m;if(x<=0&&_>=0&&v<=0)return d=_/(_-v),a.copy(s).addScaledVector(Zs,d);mh.subVectors(n,f);const M=Zs.dot(mh),b=Ks.dot(mh);if(b>=0&&M<=b)return a.copy(f);const C=M*m-_*b;if(C<=0&&m>=0&&b<=0)return h=m/(m-b),a.copy(s).addScaledVector(Ks,h);const y=v*b-M*p;if(y<=0&&p-v>=0&&M-b>=0)return v0.subVectors(f,u),h=(p-v)/(p-v+(M-b)),a.copy(u).addScaledVector(v0,h);const S=1/(y+C+x);return d=C*S,h=x*S,a.copy(s).addScaledVector(Zs,d).addScaledVector(Ks,h)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const hS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},Ju={h:0,s:0,l:0};function Sh(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class $e{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=Di){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Ie.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=Ie.workingColorSpace){return this.r=n,this.g=a,this.b=s,Ie.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=Ie.workingColorSpace){if(n=Up(n,1),a=we(a,0,1),s=we(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=Sh(d,f,n+1/3),this.g=Sh(d,f,n),this.b=Sh(d,f,n-1/3)}return Ie.colorSpaceToWorking(this,u),this}setStyle(n,a=Di){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=Di){const s=hS[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Oa(n.r),this.g=Oa(n.g),this.b=Oa(n.b),this}copyLinearToSRGB(n){return this.r=ao(n.r),this.g=ao(n.g),this.b=ao(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=Di){return Ie.workingToColorSpace(Yn.copy(this),n),Math.round(we(Yn.r*255,0,255))*65536+Math.round(we(Yn.g*255,0,255))*256+Math.round(we(Yn.b*255,0,255))}getHexString(n=Di){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Ie.workingColorSpace){Ie.workingToColorSpace(Yn.copy(this),a);const s=Yn.r,u=Yn.g,f=Yn.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let _,m;const v=(h+d)/2;if(h===d)_=0,m=0;else{const p=d-h;switch(m=v<=.5?p/(d+h):p/(2-d-h),d){case s:_=(u-f)/p+(u<f?6:0);break;case u:_=(f-s)/p+2;break;case f:_=(s-u)/p+4;break}_/=6}return n.h=_,n.s=m,n.l=v,n}getRGB(n,a=Ie.workingColorSpace){return Ie.workingToColorSpace(Yn.copy(this),a),n.r=Yn.r,n.g=Yn.g,n.b=Yn.b,n}getStyle(n=Di){Ie.workingToColorSpace(Yn.copy(this),n);const a=Yn.r,s=Yn.g,u=Yn.b;return n!==Di?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(pr),this.setHSL(pr.h+n,pr.s+a,pr.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(pr),n.getHSL(Ju);const s=hl(pr.h,Ju.h,a),u=hl(pr.s,Ju.s,a),f=hl(pr.l,Ju.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yn=new $e;$e.NAMES=hS;let VE=0;class Mc extends co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:VE++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=io,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Oh,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=i0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==io&&(s.blending=this.blending),this.side!==vr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Lh&&(s.blendSrc=this.blendSrc),this.blendDst!==Oh&&(s.blendDst=this.blendDst),this.blendEquation!==jr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==i0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const _=f[h];delete _.metadata,d.push(_)}return d}if(a){const f=u(n.textures),d=u(n.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class pS extends Mc{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pa,this.combine=$0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const En=new ut,$u=new Xe;let GE=0;class sa{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:GE++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=a0,this.updateRanges=[],this.gpuType=Na,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)$u.fromBufferAttribute(this,a),$u.applyMatrix3(n),this.setXY(a,$u.x,$u.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)En.fromBufferAttribute(this,a),En.applyMatrix3(n),this.setXYZ(a,En.x,En.y,En.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)En.fromBufferAttribute(this,a),En.applyMatrix4(n),this.setXYZ(a,En.x,En.y,En.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)En.fromBufferAttribute(this,a),En.applyNormalMatrix(n),this.setXYZ(a,En.x,En.y,En.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)En.fromBufferAttribute(this,a),En.transformDirection(n),this.setXYZ(a,En.x,En.y,En.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=eo(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Qn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=eo(a,this.array)),a}setX(n,a){return this.normalized&&(a=Qn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=eo(a,this.array)),a}setY(n,a){return this.normalized&&(a=Qn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=eo(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Qn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=eo(a,this.array)),a}setW(n,a){return this.normalized&&(a=Qn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Qn(a,this.array),s=Qn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=Qn(a,this.array),s=Qn(s,this.array),u=Qn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=Qn(a,this.array),s=Qn(s,this.array),u=Qn(u,this.array),f=Qn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==a0&&(n.usage=this.usage),n}}class mS extends sa{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class gS extends sa{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class Qr extends sa{constructor(n,a,s){super(new Float32Array(n),a,s)}}let XE=0;const wi=new Tn,xh=new Si,Qs=new ut,gi=new Ml,ll=new Ml,On=new ut;class $r extends co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XE++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(cS(n)?gS:mS)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new _e().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return wi.makeRotationFromQuaternion(n),this.applyMatrix4(wi),this}rotateX(n){return wi.makeRotationX(n),this.applyMatrix4(wi),this}rotateY(n){return wi.makeRotationY(n),this.applyMatrix4(wi),this}rotateZ(n){return wi.makeRotationZ(n),this.applyMatrix4(wi),this}translate(n,a,s){return wi.makeTranslation(n,a,s),this.applyMatrix4(wi),this}scale(n,a,s){return wi.makeScale(n,a,s),this.applyMatrix4(wi),this}lookAt(n){return xh.lookAt(n),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const d=n[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Qr(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ml);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];gi.setFromBufferAttribute(f),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lp);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(n){const s=this.boundingSphere.center;if(gi.setFromBufferAttribute(n),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];ll.setFromBufferAttribute(h),this.morphTargetsRelative?(On.addVectors(gi.min,ll.min),gi.expandByPoint(On),On.addVectors(gi.max,ll.max),gi.expandByPoint(On)):(gi.expandByPoint(ll.min),gi.expandByPoint(ll.max))}gi.getCenter(s);let u=0;for(let f=0,d=n.count;f<d;f++)On.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(On));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],_=this.morphTargetsRelative;for(let m=0,v=h.count;m<v;m++)On.fromBufferAttribute(h,m),_&&(Qs.fromBufferAttribute(n,m),On.add(Qs)),u=Math.max(u,s.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sa(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],_=[];for(let k=0;k<s.count;k++)h[k]=new ut,_[k]=new ut;const m=new ut,v=new ut,p=new ut,x=new Xe,M=new Xe,b=new Xe,C=new ut,y=new ut;function S(k,D,w){m.fromBufferAttribute(s,k),v.fromBufferAttribute(s,D),p.fromBufferAttribute(s,w),x.fromBufferAttribute(f,k),M.fromBufferAttribute(f,D),b.fromBufferAttribute(f,w),v.sub(m),p.sub(m),M.sub(x),b.sub(x);const I=1/(M.x*b.y-b.x*M.y);isFinite(I)&&(C.copy(v).multiplyScalar(b.y).addScaledVector(p,-M.y).multiplyScalar(I),y.copy(p).multiplyScalar(M.x).addScaledVector(v,-b.x).multiplyScalar(I),h[k].add(C),h[D].add(C),h[w].add(C),_[k].add(y),_[D].add(y),_[w].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:n.count}]);for(let k=0,D=P.length;k<D;++k){const w=P[k],I=w.start,nt=w.count;for(let lt=I,_t=I+nt;lt<_t;lt+=3)S(n.getX(lt+0),n.getX(lt+1),n.getX(lt+2))}const O=new ut,U=new ut,V=new ut,G=new ut;function z(k){V.fromBufferAttribute(u,k),G.copy(V);const D=h[k];O.copy(D),O.sub(V.multiplyScalar(V.dot(D))).normalize(),U.crossVectors(G,D);const I=U.dot(_[k])<0?-1:1;d.setXYZW(k,O.x,O.y,O.z,I)}for(let k=0,D=P.length;k<D;++k){const w=P[k],I=w.start,nt=w.count;for(let lt=I,_t=I+nt;lt<_t;lt+=3)z(n.getX(lt+0)),z(n.getX(lt+1)),z(n.getX(lt+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new sa(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const u=new ut,f=new ut,d=new ut,h=new ut,_=new ut,m=new ut,v=new ut,p=new ut;if(n)for(let x=0,M=n.count;x<M;x+=3){const b=n.getX(x+0),C=n.getX(x+1),y=n.getX(x+2);u.fromBufferAttribute(a,b),f.fromBufferAttribute(a,C),d.fromBufferAttribute(a,y),v.subVectors(d,f),p.subVectors(u,f),v.cross(p),h.fromBufferAttribute(s,b),_.fromBufferAttribute(s,C),m.fromBufferAttribute(s,y),h.add(v),_.add(v),m.add(v),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(C,_.x,_.y,_.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let x=0,M=a.count;x<M;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),d.fromBufferAttribute(a,x+2),v.subVectors(d,f),p.subVectors(u,f),v.cross(p),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)On.fromBufferAttribute(n,a),On.normalize(),n.setXYZ(a,On.x,On.y,On.z)}toNonIndexed(){function n(h,_){const m=h.array,v=h.itemSize,p=h.normalized,x=new m.constructor(_.length*v);let M=0,b=0;for(let C=0,y=_.length;C<y;C++){h.isInterleavedBufferAttribute?M=_[C]*h.data.stride+h.offset:M=_[C]*v;for(let S=0;S<v;S++)x[b++]=m[M++]}return new sa(x,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new $r,s=this.index.array,u=this.attributes;for(const h in u){const _=u[h],m=n(_,s);a.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const _=[],m=f[h];for(let v=0,p=m.length;v<p;v++){const x=m[v],M=n(x,s);_.push(M)}a.morphAttributes[h]=_}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,_=d.length;h<_;h++){const m=d[h];a.addGroup(m.start,m.count,m.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const _=this.parameters;for(const m in _)_[m]!==void 0&&(n[m]=_[m]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const _ in s){const m=s[_];n.data.attributes[_]=m.toJSON(n.data)}const u={};let f=!1;for(const _ in this.morphAttributes){const m=this.morphAttributes[_],v=[];for(let p=0,x=m.length;p<x;p++){const M=m[p];v.push(M.toJSON(n.data))}v.length>0&&(u[_]=v,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(n.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(n.data.boundingSphere=h.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const m in u){const v=u[m];this.setAttribute(m,v.clone(a))}const f=n.morphAttributes;for(const m in f){const v=[],p=f[m];for(let x=0,M=p.length;x<M;x++)v.push(p[x].clone(a));this.morphAttributes[m]=v}this.morphTargetsRelative=n.morphTargetsRelative;const d=n.groups;for(let m=0,v=d.length;m<v;m++){const p=d[m];this.addGroup(p.start,p.count,p.materialIndex)}const h=n.boundingBox;h!==null&&(this.boundingBox=h.clone());const _=n.boundingSphere;return _!==null&&(this.boundingSphere=_.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const S0=new Tn,Gr=new dS,tc=new Lp,x0=new ut,ec=new ut,nc=new ut,ic=new ut,yh=new ut,ac=new ut,y0=new ut,rc=new ut;class ki extends Si{constructor(n=new $r,a=new pS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const h=this.morphTargetInfluences;if(f&&h){ac.set(0,0,0);for(let _=0,m=f.length;_<m;_++){const v=h[_],p=f[_];v!==0&&(yh.fromBufferAttribute(p,n),d?ac.addScaledVector(yh,v):ac.addScaledVector(yh.sub(a),v))}a.add(ac)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),tc.copy(s.boundingSphere),tc.applyMatrix4(f),Gr.copy(n.ray).recast(n.near),!(tc.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(tc,x0)===null||Gr.origin.distanceToSquared(x0)>(n.far-n.near)**2))&&(S0.copy(f).invert(),Gr.copy(n.ray).applyMatrix4(S0),!(s.boundingBox!==null&&Gr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Gr)))}_computeIntersections(n,a,s){let u;const f=this.geometry,d=this.material,h=f.index,_=f.attributes.position,m=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,x=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,C=x.length;b<C;b++){const y=x[b],S=d[y.materialIndex],P=Math.max(y.start,M.start),O=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let U=P,V=O;U<V;U+=3){const G=h.getX(U),z=h.getX(U+1),k=h.getX(U+2);u=sc(this,S,n,s,m,v,p,G,z,k),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),C=Math.min(h.count,M.start+M.count);for(let y=b,S=C;y<S;y+=3){const P=h.getX(y),O=h.getX(y+1),U=h.getX(y+2);u=sc(this,d,n,s,m,v,p,P,O,U),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(_!==void 0)if(Array.isArray(d))for(let b=0,C=x.length;b<C;b++){const y=x[b],S=d[y.materialIndex],P=Math.max(y.start,M.start),O=Math.min(_.count,Math.min(y.start+y.count,M.start+M.count));for(let U=P,V=O;U<V;U+=3){const G=U,z=U+1,k=U+2;u=sc(this,S,n,s,m,v,p,G,z,k),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),C=Math.min(_.count,M.start+M.count);for(let y=b,S=C;y<S;y+=3){const P=y,O=y+1,U=y+2;u=sc(this,d,n,s,m,v,p,P,O,U),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function kE(o,n,a,s,u,f,d,h){let _;if(n.side===ai?_=s.intersectTriangle(d,f,u,!0,h):_=s.intersectTriangle(u,f,d,n.side===vr,h),_===null)return null;rc.copy(h),rc.applyMatrix4(o.matrixWorld);const m=a.ray.origin.distanceTo(rc);return m<a.near||m>a.far?null:{distance:m,point:rc.clone(),object:o}}function sc(o,n,a,s,u,f,d,h,_,m){o.getVertexPosition(h,ec),o.getVertexPosition(_,nc),o.getVertexPosition(m,ic);const v=kE(o,n,a,s,ec,nc,ic,y0);if(v){const p=new ut;Gi.getBarycoord(y0,ec,nc,ic,p),u&&(v.uv=Gi.getInterpolatedAttribute(u,h,_,m,p,new Xe)),f&&(v.uv1=Gi.getInterpolatedAttribute(f,h,_,m,p,new Xe)),d&&(v.normal=Gi.getInterpolatedAttribute(d,h,_,m,p,new ut),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:h,b:_,c:m,normal:new ut,materialIndex:0};Gi.getNormal(ec,nc,ic,x.normal),v.face=x,v.barycoord=p}return v}class El extends $r{constructor(n=1,a=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const _=[],m=[],v=[],p=[];let x=0,M=0;b("z","y","x",-1,-1,s,a,n,d,f,0),b("z","y","x",1,-1,s,a,-n,d,f,1),b("x","z","y",1,1,n,s,a,u,d,2),b("x","z","y",1,-1,n,s,-a,u,d,3),b("x","y","z",1,-1,n,a,s,u,f,4),b("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(_),this.setAttribute("position",new Qr(m,3)),this.setAttribute("normal",new Qr(v,3)),this.setAttribute("uv",new Qr(p,2));function b(C,y,S,P,O,U,V,G,z,k,D){const w=U/z,I=V/k,nt=U/2,lt=V/2,_t=G/2,st=z+1,Y=k+1;let at=0,Z=0;const vt=new ut;for(let Et=0;Et<Y;Et++){const Xt=Et*I-lt;for(let oe=0;oe<st;oe++){const ye=oe*w-nt;vt[C]=ye*P,vt[y]=Xt*O,vt[S]=_t,m.push(vt.x,vt.y,vt.z),vt[C]=0,vt[y]=0,vt[S]=G>0?1:-1,v.push(vt.x,vt.y,vt.z),p.push(oe/z),p.push(1-Et/k),at+=1}}for(let Et=0;Et<k;Et++)for(let Xt=0;Xt<z;Xt++){const oe=x+Xt+st*Et,ye=x+Xt+st*(Et+1),B=x+(Xt+1)+st*(Et+1),ct=x+(Xt+1)+st*Et;_.push(oe,ye,ct),_.push(ye,B,ct),Z+=6}h.addGroup(M,Z,D),M+=Z,x+=at}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new El(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function uo(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Jn(o){const n={};for(let a=0;a<o.length;a++){const s=uo(o[a]);for(const u in s)n[u]=s[u]}return n}function YE(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function _S(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Ie.workingColorSpace}const qE={clone:uo,merge:Jn};var WE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oa extends Mc{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=WE,this.fragmentShader=jE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=uo(n.uniforms),this.uniformsGroups=YE(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?a.uniforms[u]={type:"t",value:d.toJSON(n).uuid}:d&&d.isColor?a.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[u]={type:"m4",value:d.toArray()}:a.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class vS extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tn,this.projectionMatrix=new Tn,this.projectionMatrixInverse=new Tn,this.coordinateSystem=ra,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mr=new ut,M0=new Xe,E0=new Xe;class Ui extends vS{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=vl*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(dl*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(mr.x,mr.y).multiplyScalar(-n/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(mr.x,mr.y).multiplyScalar(-n/mr.z)}getViewSize(n,a){return this.getViewBounds(n,M0,E0),a.subVectors(E0,M0)}setViewOffset(n,a,s,u,f,d){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(dl*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const _=d.fullWidth,m=d.fullHeight;f+=d.offsetX*u/_,a-=d.offsetY*s/m,u*=d.width/_,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=n*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Js=-90,$s=1;class ZE extends Si{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ui(Js,$s,n,a);u.layers=this.layers,this.add(u);const f=new Ui(Js,$s,n,a);f.layers=this.layers,this.add(f);const d=new Ui(Js,$s,n,a);d.layers=this.layers,this.add(d);const h=new Ui(Js,$s,n,a);h.layers=this.layers,this.add(h);const _=new Ui(Js,$s,n,a);_.layers=this.layers,this.add(_);const m=new Ui(Js,$s,n,a);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,d,h,_]=a;for(const m of a)this.remove(m);if(n===ra)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),_.up.set(0,1,0),_.lookAt(0,0,-1);else if(n===Sc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),_.up.set(0,-1,0),_.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const m of a)this.add(m),m.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,_,m,v]=this.children,p=n.getRenderTarget(),x=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),b=n.xr.enabled;n.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,d),n.setRenderTarget(s,2,u),n.render(a,h),n.setRenderTarget(s,3,u),n.render(a,_),n.setRenderTarget(s,4,u),n.render(a,m),s.texture.generateMipmaps=C,n.setRenderTarget(s,5,u),n.render(a,v),n.setRenderTarget(p,x,M),n.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class SS extends zn{constructor(n=[],a=so,s,u,f,d,h,_,m,v){super(n,a,s,u,f,d,h,_,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class KE extends Sr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new SS(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new El(5,5,5),f=new oa({name:"CubemapFromEquirect",uniforms:uo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ai,blending:_r});f.uniforms.tEquirect.value=a;const d=new ki(u,f),h=a.minFilter;return a.minFilter===gr&&(a.minFilter=_i),new ZE(1,10,this).update(n,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(a,s,u);n.setRenderTarget(f)}}class cl extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}}const QE={type:"move"};class Mh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,d=null;const h=this._targetRay,_=this._grip,m=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(m&&n.hand){d=!0;for(const C of n.hand.values()){const y=a.getJointPose(C,s),S=this._getHandJoint(m,C);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],x=v.position.distanceTo(p.position),M=.02,b=.005;m.inputState.pinching&&x>M+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!m.inputState.pinching&&x<=M-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else _!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,f.linearVelocity?(_.hasLinearVelocity=!0,_.linearVelocity.copy(f.linearVelocity)):_.hasLinearVelocity=!1,f.angularVelocity?(_.hasAngularVelocity=!0,_.angularVelocity.copy(f.angularVelocity)):_.hasAngularVelocity=!1));h!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(QE)))}return h!==null&&(h.visible=u!==null),_!==null&&(_.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new cl;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class JE extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pa,this.environmentIntensity=1,this.environmentRotation=new Pa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class $E extends zn{constructor(n=null,a=1,s=1,u,f,d,h,_,m=vi,v=vi,p,x){super(null,d,h,_,m,v,u,f,p,x),this.isDataTexture=!0,this.image={data:n,width:a,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Eh=new ut,tT=new ut,eT=new _e;class qr{constructor(n=new ut(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Eh.subVectors(s,a).cross(tT.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Eh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||eT.getNormalMatrix(n),u=this.coplanarPoint(Eh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xr=new Lp,nT=new Xe(.5,.5),oc=new ut;class xS{constructor(n=new qr,a=new qr,s=new qr,u=new qr,f=new qr,d=new qr){this.planes=[n,a,s,u,f,d]}set(n,a,s,u,f,d){const h=this.planes;return h[0].copy(n),h[1].copy(a),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=ra,s=!1){const u=this.planes,f=n.elements,d=f[0],h=f[1],_=f[2],m=f[3],v=f[4],p=f[5],x=f[6],M=f[7],b=f[8],C=f[9],y=f[10],S=f[11],P=f[12],O=f[13],U=f[14],V=f[15];if(u[0].setComponents(m-d,M-v,S-b,V-P).normalize(),u[1].setComponents(m+d,M+v,S+b,V+P).normalize(),u[2].setComponents(m+h,M+p,S+C,V+O).normalize(),u[3].setComponents(m-h,M-p,S-C,V-O).normalize(),s)u[4].setComponents(_,x,y,U).normalize(),u[5].setComponents(m-_,M-x,S-y,V-U).normalize();else if(u[4].setComponents(m-_,M-x,S-y,V-U).normalize(),a===ra)u[5].setComponents(m+_,M+x,S+y,V+U).normalize();else if(a===Sc)u[5].setComponents(_,x,y,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Xr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(n){Xr.center.set(0,0,0);const a=nT.distanceTo(n.center);return Xr.radius=.7071067811865476+a,Xr.applyMatrix4(n.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(oc.x=u.normal.x>0?n.max.x:n.min.x,oc.y=u.normal.y>0?n.max.y:n.min.y,oc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(oc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class iT extends zn{constructor(n,a,s,u,f=_i,d=_i,h,_,m){super(n,a,s,u,f,d,h,_,m),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const v=this;function p(){v.needsUpdate=!0,v._requestVideoFrameCallbackId=n.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in n&&(this._requestVideoFrameCallbackId=n.requestVideoFrameCallback(p))}clone(){return new this.constructor(this.image).copy(this)}update(){const n=this.image;"requestVideoFrameCallback"in n===!1&&n.readyState>=n.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}}class yS extends zn{constructor(n,a,s=Jr,u,f,d,h=vi,_=vi,m,v=gl,p=1){if(v!==gl&&v!==_l)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:n,height:a,depth:p};super(x,u,f,d,h,_,v,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new Np(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class MS extends zn{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class ho extends $r{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,d=a/2,h=Math.floor(s),_=Math.floor(u),m=h+1,v=_+1,p=n/h,x=a/_,M=[],b=[],C=[],y=[];for(let S=0;S<v;S++){const P=S*x-d;for(let O=0;O<m;O++){const U=O*p-f;b.push(U,-P,0),C.push(0,0,1),y.push(O/h),y.push(1-S/_)}}for(let S=0;S<_;S++)for(let P=0;P<h;P++){const O=P+m*S,U=P+m*(S+1),V=P+1+m*(S+1),G=P+1+m*S;M.push(O,U,G),M.push(U,V,G)}this.setIndex(M),this.setAttribute("position",new Qr(b,3)),this.setAttribute("normal",new Qr(C,3)),this.setAttribute("uv",new Qr(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new ho(n.width,n.height,n.widthSegments,n.heightSegments)}}class aT extends Mc{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$M,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class rT extends Mc{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class sT extends vS{constructor(n=-1,a=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,d=s+n,h=u+a,_=u-a;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=v*this.view.offsetY,_=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,_,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class oT extends Ui{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}const T0=new Tn;class lT{constructor(n,a,s=0,u=1/0){this.ray=new dS(n,a),this.near=s,this.far=u,this.camera=null,this.layers=new Op,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(n,a){this.ray.set(n,a)}setFromCamera(n,a){a.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(a.matrixWorld),this.ray.direction.set(n.x,n.y,.5).unproject(a).sub(this.ray.origin).normalize(),this.camera=a):a.isOrthographicCamera?(this.ray.origin.set(n.x,n.y,(a.near+a.far)/(a.near-a.far)).unproject(a),this.ray.direction.set(0,0,-1).transformDirection(a.matrixWorld),this.camera=a):console.error("THREE.Raycaster: Unsupported camera type: "+a.type)}setFromXRController(n){return T0.identity().extractRotation(n.matrixWorld),this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(T0),this}intersectObject(n,a=!0,s=[]){return xp(n,this,s,a),s.sort(b0),s}intersectObjects(n,a=!0,s=[]){for(let u=0,f=n.length;u<f;u++)xp(n[u],this,s,a);return s.sort(b0),s}}function b0(o,n){return o.distance-n.distance}function xp(o,n,a,s){let u=!0;if(o.layers.test(n.layers)&&o.raycast(n,a)===!1&&(u=!1),u===!0&&s===!0){const f=o.children;for(let d=0,h=f.length;d<h;d++)xp(f[d],n,a,!0)}}function A0(o,n,a,s){const u=uT(s);switch(a){case rS:return o*n;case oS:return o*n/u.components*u.byteLength;case Cp:return o*n/u.components*u.byteLength;case lS:return o*n*2/u.components*u.byteLength;case wp:return o*n*2/u.components*u.byteLength;case sS:return o*n*3/u.components*u.byteLength;case Xi:return o*n*4/u.components*u.byteLength;case Dp:return o*n*4/u.components*u.byteLength;case dc:case hc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case pc:case mc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Wh:case Zh:return Math.max(o,16)*Math.max(n,8)/4;case qh:case jh:return Math.max(o,8)*Math.max(n,8)/2;case Kh:case Qh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Jh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case $h:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case tp:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case ep:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case np:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case ip:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case ap:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case rp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case sp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case op:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case lp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case up:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case cp:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case fp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case dp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case hp:case pp:case mp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case gp:case _p:return Math.ceil(o/4)*Math.ceil(n/4)*8;case vp:case Sp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function uT(o){switch(o){case za:case eS:return{byteLength:1,components:1};case pl:case nS:case xl:return{byteLength:2,components:1};case Ap:case Rp:return{byteLength:2,components:4};case Jr:case bp:case Na:return{byteLength:4,components:1};case iS:case aS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ES(){let o=null,n=!1,a=null,s=null;function u(f,d){a(f,d),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function cT(o){const n=new WeakMap;function a(h,_){const m=h.array,v=h.usage,p=m.byteLength,x=o.createBuffer();o.bindBuffer(_,x),o.bufferData(_,m,v),h.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,_,m){const v=_.array,p=_.updateRanges;if(o.bindBuffer(m,h),p.length===0)o.bufferSubData(m,0,v);else{p.sort((M,b)=>M.start-b.start);let x=0;for(let M=1;M<p.length;M++){const b=p[x],C=p[M];C.start<=b.start+b.count+1?b.count=Math.max(b.count,C.start+C.count-b.start):(++x,p[x]=C)}p.length=x+1;for(let M=0,b=p.length;M<b;M++){const C=p[M];o.bufferSubData(m,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}_.clearUpdateRanges()}_.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const _=n.get(h);_&&(o.deleteBuffer(_.buffer),n.delete(h))}function d(h,_){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=n.get(h);(!v||v.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=n.get(h);if(m===void 0)n.set(h,a(h,_));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,_),m.version=h.version}}return{get:u,remove:f,update:d}}var fT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dT=`#ifdef USE_ALPHAHASH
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
#endif`,hT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_T=`#ifdef USE_AOMAP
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
#endif`,vT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ST=`#ifdef USE_BATCHING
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
#endif`,xT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,MT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ET=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,TT=`#ifdef USE_IRIDESCENCE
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
#endif`,bT=`#ifdef USE_BUMPMAP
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
#endif`,AT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,RT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,CT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,DT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,UT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,NT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,LT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,OT=`#define PI 3.141592653589793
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
} // validated`,zT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,PT=`vec3 transformedNormal = objectNormal;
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
#endif`,IT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,BT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,FT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,HT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VT="gl_FragColor = linearToOutputTexel( gl_FragColor );",GT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,XT=`#ifdef USE_ENVMAP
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
#endif`,kT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,YT=`#ifdef USE_ENVMAP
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
#endif`,qT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WT=`#ifdef USE_ENVMAP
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
#endif`,jT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ZT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,KT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,QT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,JT=`#ifdef USE_GRADIENTMAP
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
}`,$T=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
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
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l1=`PhysicalMaterial material;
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
#endif`,u1=`struct PhysicalMaterial {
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
}`,c1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x1=`#if defined( USE_POINTS_UV )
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
#endif`,y1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`#ifdef USE_MORPHTARGETS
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
#endif`,R1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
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
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,J1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,tb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ib=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ab=`#ifdef USE_TRANSMISSION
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
#endif`,rb=`#ifdef USE_TRANSMISSION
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
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fb=`uniform sampler2D t2D;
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
}`,db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gb=`#include <common>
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
}`,_b=`#if DEPTH_PACKING == 3200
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
}`,vb=`#define DISTANCE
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
}`,Sb=`#define DISTANCE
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
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mb=`uniform float scale;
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
}`,Eb=`uniform vec3 diffuse;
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
}`,Tb=`#include <common>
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
}`,bb=`uniform vec3 diffuse;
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
}`,Ab=`#define LAMBERT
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
}`,Rb=`#define LAMBERT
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
}`,Cb=`#define MATCAP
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
}`,wb=`#define MATCAP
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
}`,Db=`#define NORMAL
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
}`,Ub=`#define NORMAL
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
}`,Nb=`#define PHONG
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
}`,Lb=`#define PHONG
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
}`,Ob=`#define STANDARD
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
}`,zb=`#define STANDARD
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
}`,Pb=`#define TOON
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
}`,Ib=`#define TOON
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
}`,Bb=`uniform float size;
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
}`,Fb=`uniform vec3 diffuse;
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
}`,Hb=`#include <common>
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
}`,Vb=`uniform vec3 color;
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
}`,Gb=`uniform float rotation;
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
}`,Xb=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:fT,alphahash_pars_fragment:dT,alphamap_fragment:hT,alphamap_pars_fragment:pT,alphatest_fragment:mT,alphatest_pars_fragment:gT,aomap_fragment:_T,aomap_pars_fragment:vT,batching_pars_vertex:ST,batching_vertex:xT,begin_vertex:yT,beginnormal_vertex:MT,bsdfs:ET,iridescence_fragment:TT,bumpmap_pars_fragment:bT,clipping_planes_fragment:AT,clipping_planes_pars_fragment:RT,clipping_planes_pars_vertex:CT,clipping_planes_vertex:wT,color_fragment:DT,color_pars_fragment:UT,color_pars_vertex:NT,color_vertex:LT,common:OT,cube_uv_reflection_fragment:zT,defaultnormal_vertex:PT,displacementmap_pars_vertex:IT,displacementmap_vertex:BT,emissivemap_fragment:FT,emissivemap_pars_fragment:HT,colorspace_fragment:VT,colorspace_pars_fragment:GT,envmap_fragment:XT,envmap_common_pars_fragment:kT,envmap_pars_fragment:YT,envmap_pars_vertex:qT,envmap_physical_pars_fragment:i1,envmap_vertex:WT,fog_vertex:jT,fog_pars_vertex:ZT,fog_fragment:KT,fog_pars_fragment:QT,gradientmap_pars_fragment:JT,lightmap_pars_fragment:$T,lights_lambert_fragment:t1,lights_lambert_pars_fragment:e1,lights_pars_begin:n1,lights_toon_fragment:a1,lights_toon_pars_fragment:r1,lights_phong_fragment:s1,lights_phong_pars_fragment:o1,lights_physical_fragment:l1,lights_physical_pars_fragment:u1,lights_fragment_begin:c1,lights_fragment_maps:f1,lights_fragment_end:d1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:_1,map_pars_fragment:v1,map_particle_fragment:S1,map_particle_pars_fragment:x1,metalnessmap_fragment:y1,metalnessmap_pars_fragment:M1,morphinstance_vertex:E1,morphcolor_vertex:T1,morphnormal_vertex:b1,morphtarget_pars_vertex:A1,morphtarget_vertex:R1,normal_fragment_begin:C1,normal_fragment_maps:w1,normal_pars_fragment:D1,normal_pars_vertex:U1,normal_vertex:N1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:z1,clearcoat_pars_fragment:P1,iridescence_pars_fragment:I1,opaque_fragment:B1,packing:F1,premultiplied_alpha_fragment:H1,project_vertex:V1,dithering_fragment:G1,dithering_pars_fragment:X1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:Y1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:W1,shadowmap_vertex:j1,shadowmask_pars_fragment:Z1,skinbase_vertex:K1,skinning_pars_vertex:Q1,skinning_vertex:J1,skinnormal_vertex:$1,specularmap_fragment:tb,specularmap_pars_fragment:eb,tonemapping_fragment:nb,tonemapping_pars_fragment:ib,transmission_fragment:ab,transmission_pars_fragment:rb,uv_pars_fragment:sb,uv_pars_vertex:ob,uv_vertex:lb,worldpos_vertex:ub,background_vert:cb,background_frag:fb,backgroundCube_vert:db,backgroundCube_frag:hb,cube_vert:pb,cube_frag:mb,depth_vert:gb,depth_frag:_b,distanceRGBA_vert:vb,distanceRGBA_frag:Sb,equirect_vert:xb,equirect_frag:yb,linedashed_vert:Mb,linedashed_frag:Eb,meshbasic_vert:Tb,meshbasic_frag:bb,meshlambert_vert:Ab,meshlambert_frag:Rb,meshmatcap_vert:Cb,meshmatcap_frag:wb,meshnormal_vert:Db,meshnormal_frag:Ub,meshphong_vert:Nb,meshphong_frag:Lb,meshphysical_vert:Ob,meshphysical_frag:zb,meshtoon_vert:Pb,meshtoon_frag:Ib,points_vert:Bb,points_frag:Fb,shadow_vert:Hb,shadow_frag:Vb,sprite_vert:Gb,sprite_frag:Xb},Bt={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},ia={basic:{uniforms:Jn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Jn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new $e(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Jn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Jn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Jn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new $e(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Jn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Jn([Bt.points,Bt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Jn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Jn([Bt.common,Bt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Jn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Jn([Bt.sprite,Bt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Jn([Bt.common,Bt.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Jn([Bt.lights,Bt.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ia.physical={uniforms:Jn([ia.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const lc={r:0,b:0,g:0},kr=new Pa,kb=new Tn;function Yb(o,n,a,s,u,f,d){const h=new $e(0);let _=f===!0?0:1,m,v,p=null,x=0,M=null;function b(O){let U=O.isScene===!0?O.background:null;return U&&U.isTexture&&(U=(O.backgroundBlurriness>0?a:n).get(U)),U}function C(O){let U=!1;const V=b(O);V===null?S(h,_):V&&V.isColor&&(S(V,1),U=!0);const G=o.xr.getEnvironmentBlendMode();G==="additive"?s.buffers.color.setClear(0,0,0,1,d):G==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||U)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(O,U){const V=b(U);V&&(V.isCubeTexture||V.mapping===yc)?(v===void 0&&(v=new ki(new El(1,1,1),new oa({name:"BackgroundCubeMaterial",uniforms:uo(ia.backgroundCube.uniforms),vertexShader:ia.backgroundCube.vertexShader,fragmentShader:ia.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(G,z,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),kr.copy(U.backgroundRotation),kr.x*=-1,kr.y*=-1,kr.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),v.material.uniforms.envMap.value=V,v.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(kb.makeRotationFromEuler(kr)),v.material.toneMapped=Ie.getTransfer(V.colorSpace)!==Je,(p!==V||x!==V.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,p=V,x=V.version,M=o.toneMapping),v.layers.enableAll(),O.unshift(v,v.geometry,v.material,0,0,null)):V&&V.isTexture&&(m===void 0&&(m=new ki(new ho(2,2),new oa({name:"BackgroundMaterial",uniforms:uo(ia.background.uniforms),vertexShader:ia.background.vertexShader,fragmentShader:ia.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(m)),m.material.uniforms.t2D.value=V,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.toneMapped=Ie.getTransfer(V.colorSpace)!==Je,V.matrixAutoUpdate===!0&&V.updateMatrix(),m.material.uniforms.uvTransform.value.copy(V.matrix),(p!==V||x!==V.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,p=V,x=V.version,M=o.toneMapping),m.layers.enableAll(),O.unshift(m,m.geometry,m.material,0,0,null))}function S(O,U){O.getRGB(lc,_S(o)),s.buffers.color.setClear(lc.r,lc.g,lc.b,U,d)}function P(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(O,U=1){h.set(O),_=U,S(h,_)},getClearAlpha:function(){return _},setClearAlpha:function(O){_=O,S(h,_)},render:C,addToRenderList:y,dispose:P}}function qb(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,d=!1;function h(w,I,nt,lt,_t){let st=!1;const Y=p(lt,nt,I);f!==Y&&(f=Y,m(f.object)),st=M(w,lt,nt,_t),st&&b(w,lt,nt,_t),_t!==null&&n.update(_t,o.ELEMENT_ARRAY_BUFFER),(st||d)&&(d=!1,U(w,I,nt,lt),_t!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(_t).buffer))}function _(){return o.createVertexArray()}function m(w){return o.bindVertexArray(w)}function v(w){return o.deleteVertexArray(w)}function p(w,I,nt){const lt=nt.wireframe===!0;let _t=s[w.id];_t===void 0&&(_t={},s[w.id]=_t);let st=_t[I.id];st===void 0&&(st={},_t[I.id]=st);let Y=st[lt];return Y===void 0&&(Y=x(_()),st[lt]=Y),Y}function x(w){const I=[],nt=[],lt=[];for(let _t=0;_t<a;_t++)I[_t]=0,nt[_t]=0,lt[_t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:nt,attributeDivisors:lt,object:w,attributes:{},index:null}}function M(w,I,nt,lt){const _t=f.attributes,st=I.attributes;let Y=0;const at=nt.getAttributes();for(const Z in at)if(at[Z].location>=0){const Et=_t[Z];let Xt=st[Z];if(Xt===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(Xt=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(Xt=w.instanceColor)),Et===void 0||Et.attribute!==Xt||Xt&&Et.data!==Xt.data)return!0;Y++}return f.attributesNum!==Y||f.index!==lt}function b(w,I,nt,lt){const _t={},st=I.attributes;let Y=0;const at=nt.getAttributes();for(const Z in at)if(at[Z].location>=0){let Et=st[Z];Et===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(Et=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(Et=w.instanceColor));const Xt={};Xt.attribute=Et,Et&&Et.data&&(Xt.data=Et.data),_t[Z]=Xt,Y++}f.attributes=_t,f.attributesNum=Y,f.index=lt}function C(){const w=f.newAttributes;for(let I=0,nt=w.length;I<nt;I++)w[I]=0}function y(w){S(w,0)}function S(w,I){const nt=f.newAttributes,lt=f.enabledAttributes,_t=f.attributeDivisors;nt[w]=1,lt[w]===0&&(o.enableVertexAttribArray(w),lt[w]=1),_t[w]!==I&&(o.vertexAttribDivisor(w,I),_t[w]=I)}function P(){const w=f.newAttributes,I=f.enabledAttributes;for(let nt=0,lt=I.length;nt<lt;nt++)I[nt]!==w[nt]&&(o.disableVertexAttribArray(nt),I[nt]=0)}function O(w,I,nt,lt,_t,st,Y){Y===!0?o.vertexAttribIPointer(w,I,nt,_t,st):o.vertexAttribPointer(w,I,nt,lt,_t,st)}function U(w,I,nt,lt){C();const _t=lt.attributes,st=nt.getAttributes(),Y=I.defaultAttributeValues;for(const at in st){const Z=st[at];if(Z.location>=0){let vt=_t[at];if(vt===void 0&&(at==="instanceMatrix"&&w.instanceMatrix&&(vt=w.instanceMatrix),at==="instanceColor"&&w.instanceColor&&(vt=w.instanceColor)),vt!==void 0){const Et=vt.normalized,Xt=vt.itemSize,oe=n.get(vt);if(oe===void 0)continue;const ye=oe.buffer,B=oe.type,ct=oe.bytesPerElement,K=B===o.INT||B===o.UNSIGNED_INT||vt.gpuType===bp;if(vt.isInterleavedBufferAttribute){const $=vt.data,xt=$.stride,Lt=vt.offset;if($.isInstancedInterleavedBuffer){for(let Rt=0;Rt<Z.locationSize;Rt++)S(Z.location+Rt,$.meshPerAttribute);w.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Rt=0;Rt<Z.locationSize;Rt++)y(Z.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let Rt=0;Rt<Z.locationSize;Rt++)O(Z.location+Rt,Xt/Z.locationSize,B,Et,xt*ct,(Lt+Xt/Z.locationSize*Rt)*ct,K)}else{if(vt.isInstancedBufferAttribute){for(let $=0;$<Z.locationSize;$++)S(Z.location+$,vt.meshPerAttribute);w.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let $=0;$<Z.locationSize;$++)y(Z.location+$);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let $=0;$<Z.locationSize;$++)O(Z.location+$,Xt/Z.locationSize,B,Et,Xt*ct,Xt/Z.locationSize*$*ct,K)}}else if(Y!==void 0){const Et=Y[at];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(Z.location,Et);break;case 3:o.vertexAttrib3fv(Z.location,Et);break;case 4:o.vertexAttrib4fv(Z.location,Et);break;default:o.vertexAttrib1fv(Z.location,Et)}}}}P()}function V(){k();for(const w in s){const I=s[w];for(const nt in I){const lt=I[nt];for(const _t in lt)v(lt[_t].object),delete lt[_t];delete I[nt]}delete s[w]}}function G(w){if(s[w.id]===void 0)return;const I=s[w.id];for(const nt in I){const lt=I[nt];for(const _t in lt)v(lt[_t].object),delete lt[_t];delete I[nt]}delete s[w.id]}function z(w){for(const I in s){const nt=s[I];if(nt[w.id]===void 0)continue;const lt=nt[w.id];for(const _t in lt)v(lt[_t].object),delete lt[_t];delete nt[w.id]}}function k(){D(),d=!0,f!==u&&(f=u,m(f.object))}function D(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:k,resetDefaultState:D,dispose:V,releaseStatesOfGeometry:G,releaseStatesOfProgram:z,initAttributes:C,enableAttribute:y,disableUnusedAttributes:P}}function Wb(o,n,a){let s;function u(m){s=m}function f(m,v){o.drawArrays(s,m,v),a.update(v,s,1)}function d(m,v,p){p!==0&&(o.drawArraysInstanced(s,m,v,p),a.update(v,s,p))}function h(m,v,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,v,0,p);let M=0;for(let b=0;b<p;b++)M+=v[b];a.update(M,s,1)}function _(m,v,p,x){if(p===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<m.length;b++)d(m[b],v[b],x[b]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,v,0,x,0,p);let b=0;for(let C=0;C<p;C++)b+=v[C]*x[C];a.update(b,s,1)}}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=_}function jb(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const z=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(z){return!(z!==Xi&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(z){const k=z===xl&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(z!==za&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Na&&!k)}function _(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=a.precision!==void 0?a.precision:"highp";const v=_(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const p=a.logarithmicDepthBuffer===!0,x=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=b>0,G=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:_,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:x,maxTextures:M,maxVertexTextures:b,maxTextureSize:C,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:P,maxVaryings:O,maxFragmentUniforms:U,vertexTextures:V,maxSamples:G}}function Zb(o){const n=this;let a=null,s=0,u=!1,f=!1;const d=new qr,h=new _e,_={value:null,needsUpdate:!1};this.uniform=_,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const M=p.length!==0||x||s!==0||u;return u=x,s=p.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,x){a=v(p,x,0)},this.setState=function(p,x,M){const b=p.clippingPlanes,C=p.clipIntersection,y=p.clipShadows,S=o.get(p);if(!u||b===null||b.length===0||f&&!y)f?v(null):m();else{const P=f?0:s,O=P*4;let U=S.clippingState||null;_.value=U,U=v(b,x,O,M);for(let V=0;V!==O;++V)U[V]=a[V];S.clippingState=U,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=P}};function m(){_.value!==a&&(_.value=a,_.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function v(p,x,M,b){const C=p!==null?p.length:0;let y=null;if(C!==0){if(y=_.value,b!==!0||y===null){const S=M+C*4,P=x.matrixWorldInverse;h.getNormalMatrix(P),(y===null||y.length<S)&&(y=new Float32Array(S));for(let O=0,U=M;O!==C;++O,U+=4)d.copy(p[O]).applyMatrix4(P,h),d.normal.toArray(y,U),y[U+3]=d.constant}_.value=y,_.needsUpdate=!0}return n.numPlanes=C,n.numIntersection=0,y}}function Kb(o){let n=new WeakMap;function a(d,h){return h===Gh?d.mapping=so:h===Xh&&(d.mapping=oo),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Gh||h===Xh)if(n.has(d)){const _=n.get(d).texture;return a(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const m=new KE(_.height);return m.fromEquirectangularTexture(o,d),n.set(d,m),d.addEventListener("dispose",u),a(m.texture,d.mapping)}else return null}}return d}function u(d){const h=d.target;h.removeEventListener("dispose",u);const _=n.get(h);_!==void 0&&(n.delete(h),_.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const no=4,R0=[.125,.215,.35,.446,.526,.582],Zr=20,Th=new sT,C0=new $e;let bh=null,Ah=0,Rh=0,Ch=!1;const Wr=(1+Math.sqrt(5))/2,to=1/Wr,w0=[new ut(-Wr,to,0),new ut(Wr,to,0),new ut(-to,0,Wr),new ut(to,0,Wr),new ut(0,Wr,-to),new ut(0,Wr,to),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)],Qb=new ut;class D0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100,f={}){const{size:d=256,position:h=Qb}=f;bh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const _=this._allocateTargets();return _.depthBuffer=!0,this._sceneToCubeUV(n,s,u,_,h),a>0&&this._blur(_,0,0,a),this._applyPMREM(_),this._cleanup(_),_}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=N0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(bh,Ah,Rh),this._renderer.xr.enabled=Ch,n.scissorTest=!1,uc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===so||n.mapping===oo?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),bh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:xl,format:Xi,colorSpace:lo,depthBuffer:!1},u=U0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=U0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jb(f)),this._blurMaterial=$b(f,n,a)}return u}_compileMaterial(n){const a=new ki(this._lodPlanes[0],n);this._renderer.compile(a,Th)}_sceneToCubeUV(n,a,s,u,f){const _=new Ui(90,1,a,s),m=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,x=p.autoClear,M=p.toneMapping;p.getClearColor(C0),p.toneMapping=La,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null));const C=new pS({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1}),y=new ki(new El,C);let S=!1;const P=n.background;P?P.isColor&&(C.color.copy(P),n.background=null,S=!0):(C.color.copy(C0),S=!0);for(let O=0;O<6;O++){const U=O%3;U===0?(_.up.set(0,m[O],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x+v[O],f.y,f.z)):U===1?(_.up.set(0,0,m[O]),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y+v[O],f.z)):(_.up.set(0,m[O],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y,f.z+v[O]));const V=this._cubeSize;uc(u,U*V,O>2?V:0,V,V),p.setRenderTarget(u),S&&p.render(y,_),p.render(n,_)}y.geometry.dispose(),y.material.dispose(),p.toneMapping=M,p.autoClear=x,n.background=P}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===so||n.mapping===oo;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=L0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=N0());const f=u?this._cubemapMaterial:this._equirectMaterial,d=new ki(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=n;const _=this._cubeSize;uc(a,0,0,3*_,2*_),s.setRenderTarget(a),s.render(d,Th)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=w0[(u-f-1)%w0.length];this._blur(n,f-1,f,d,h)}a.autoClear=s}_blur(n,a,s,u,f){const d=this._pingPongRenderTarget;this._halfBlur(n,d,a,s,u,"latitudinal",f),this._halfBlur(d,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,d,h){const _=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new ki(this._lodPlanes[u],m),x=m.uniforms,M=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Zr-1),C=f/b,y=isFinite(f)?1+Math.floor(v*C):Zr;y>Zr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Zr}`);const S=[];let P=0;for(let z=0;z<Zr;++z){const k=z/C,D=Math.exp(-k*k/2);S.push(D),z===0?P+=D:z<y&&(P+=2*D)}for(let z=0;z<S.length;z++)S[z]=S[z]/P;x.envMap.value=n.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:O}=this;x.dTheta.value=b,x.mipInt.value=O-s;const U=this._sizeLods[u],V=3*U*(u>O-no?u-O+no:0),G=4*(this._cubeSize-U);uc(a,V,G,3*U,2*U),_.setRenderTarget(a),_.render(p,Th)}}function Jb(o){const n=[],a=[],s=[];let u=o;const f=o-no+1+R0.length;for(let d=0;d<f;d++){const h=Math.pow(2,u);a.push(h);let _=1/h;d>o-no?_=R0[d-o+no-1]:d===0&&(_=0),s.push(_);const m=1/(h-2),v=-m,p=1+m,x=[v,v,p,v,p,p,v,v,p,p,v,p],M=6,b=6,C=3,y=2,S=1,P=new Float32Array(C*b*M),O=new Float32Array(y*b*M),U=new Float32Array(S*b*M);for(let G=0;G<M;G++){const z=G%3*2/3-1,k=G>2?0:-1,D=[z,k,0,z+2/3,k,0,z+2/3,k+1,0,z,k,0,z+2/3,k+1,0,z,k+1,0];P.set(D,C*b*G),O.set(x,y*b*G);const w=[G,G,G,G,G,G];U.set(w,S*b*G)}const V=new $r;V.setAttribute("position",new sa(P,C)),V.setAttribute("uv",new sa(O,y)),V.setAttribute("faceIndex",new sa(U,S)),n.push(V),u>no&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function U0(o,n,a){const s=new Sr(o,n,a);return s.texture.mapping=yc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function uc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function $b(o,n,a){const s=new Float32Array(Zr),u=new ut(0,1,0);return new oa({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:zp(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function N0(){return new oa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zp(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function L0(){return new oa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function zp(){return`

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
	`}function tA(o){let n=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const _=h.mapping,m=_===Gh||_===Xh,v=_===so||_===oo;if(m||v){let p=n.get(h);const x=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return a===null&&(a=new D0(o)),p=m?a.fromEquirectangular(h,p):a.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture;if(p!==void 0)return p.texture;{const M=h.image;return m&&M&&M.height>0||v&&M&&u(M)?(a===null&&(a=new D0(o)),p=m?a.fromEquirectangular(h):a.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function u(h){let _=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&_++;return _===m}function f(h){const _=h.target;_.removeEventListener("dispose",f);const m=n.get(_);m!==void 0&&(n.delete(_),m.dispose())}function d(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function eA(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&Sl("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function nA(o,n,a,s){const u={},f=new WeakMap;function d(p){const x=p.target;x.index!==null&&n.remove(x.index);for(const b in x.attributes)n.remove(x.attributes[b]);x.removeEventListener("dispose",d),delete u[x.id];const M=f.get(x);M&&(n.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function h(p,x){return u[x.id]===!0||(x.addEventListener("dispose",d),u[x.id]=!0,a.memory.geometries++),x}function _(p){const x=p.attributes;for(const M in x)n.update(x[M],o.ARRAY_BUFFER)}function m(p){const x=[],M=p.index,b=p.attributes.position;let C=0;if(M!==null){const P=M.array;C=M.version;for(let O=0,U=P.length;O<U;O+=3){const V=P[O+0],G=P[O+1],z=P[O+2];x.push(V,G,G,z,z,V)}}else if(b!==void 0){const P=b.array;C=b.version;for(let O=0,U=P.length/3-1;O<U;O+=3){const V=O+0,G=O+1,z=O+2;x.push(V,G,G,z,z,V)}}else return;const y=new(cS(x)?gS:mS)(x,1);y.version=C;const S=f.get(p);S&&n.remove(S),f.set(p,y)}function v(p){const x=f.get(p);if(x){const M=p.index;M!==null&&x.version<M.version&&m(p)}else m(p);return f.get(p)}return{get:h,update:_,getWireframeAttribute:v}}function iA(o,n,a){let s;function u(x){s=x}let f,d;function h(x){f=x.type,d=x.bytesPerElement}function _(x,M){o.drawElements(s,M,f,x*d),a.update(M,s,1)}function m(x,M,b){b!==0&&(o.drawElementsInstanced(s,M,f,x*d,b),a.update(M,s,b))}function v(x,M,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,b);let y=0;for(let S=0;S<b;S++)y+=M[S];a.update(y,s,1)}function p(x,M,b,C){if(b===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<x.length;S++)m(x[S]/d,M[S],C[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,C,0,b);let S=0;for(let P=0;P<b;P++)S+=M[P]*C[P];a.update(S,s,1)}}this.setMode=u,this.setIndex=h,this.render=_,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function aA(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function rA(o,n,a){const s=new WeakMap,u=new mn;function f(d,h,_){const m=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let x=s.get(h);if(x===void 0||x.count!==p){let w=function(){k.dispose(),s.delete(h),h.removeEventListener("dispose",w)};var M=w;x!==void 0&&x.texture.dispose();const b=h.morphAttributes.position!==void 0,C=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let U=0;b===!0&&(U=1),C===!0&&(U=2),y===!0&&(U=3);let V=h.attributes.position.count*U,G=1;V>n.maxTextureSize&&(G=Math.ceil(V/n.maxTextureSize),V=n.maxTextureSize);const z=new Float32Array(V*G*4*p),k=new fS(z,V,G,p);k.type=Na,k.needsUpdate=!0;const D=U*4;for(let I=0;I<p;I++){const nt=S[I],lt=P[I],_t=O[I],st=V*G*4*I;for(let Y=0;Y<nt.count;Y++){const at=Y*D;b===!0&&(u.fromBufferAttribute(nt,Y),z[st+at+0]=u.x,z[st+at+1]=u.y,z[st+at+2]=u.z,z[st+at+3]=0),C===!0&&(u.fromBufferAttribute(lt,Y),z[st+at+4]=u.x,z[st+at+5]=u.y,z[st+at+6]=u.z,z[st+at+7]=0),y===!0&&(u.fromBufferAttribute(_t,Y),z[st+at+8]=u.x,z[st+at+9]=u.y,z[st+at+10]=u.z,z[st+at+11]=_t.itemSize===4?u.w:1)}}x={count:p,texture:k,size:new Xe(V,G)},s.set(h,x),h.addEventListener("dispose",w)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)_.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let b=0;for(let y=0;y<m.length;y++)b+=m[y];const C=h.morphTargetsRelative?1:1-b;_.getUniforms().setValue(o,"morphTargetBaseInfluence",C),_.getUniforms().setValue(o,"morphTargetInfluences",m)}_.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),_.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function sA(o,n,a,s){let u=new WeakMap;function f(_){const m=s.render.frame,v=_.geometry,p=n.get(_,v);if(u.get(p)!==m&&(n.update(p),u.set(p,m)),_.isInstancedMesh&&(_.hasEventListener("dispose",h)===!1&&_.addEventListener("dispose",h),u.get(_)!==m&&(a.update(_.instanceMatrix,o.ARRAY_BUFFER),_.instanceColor!==null&&a.update(_.instanceColor,o.ARRAY_BUFFER),u.set(_,m))),_.isSkinnedMesh){const x=_.skeleton;u.get(x)!==m&&(x.update(),u.set(x,m))}return p}function d(){u=new WeakMap}function h(_){const m=_.target;m.removeEventListener("dispose",h),a.remove(m.instanceMatrix),m.instanceColor!==null&&a.remove(m.instanceColor)}return{update:f,dispose:d}}const TS=new zn,O0=new yS(1,1),bS=new fS,AS=new LE,RS=new SS,z0=[],P0=[],I0=new Float32Array(16),B0=new Float32Array(9),F0=new Float32Array(4);function po(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=z0[u];if(f===void 0&&(f=new Float32Array(u),z0[u]=f),n!==0){s.toArray(f,0);for(let d=1,h=0;d!==n;++d)h+=a,o[d].toArray(f,h)}return f}function Cn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function wn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Ec(o,n){let a=P0[n];a===void 0&&(a=new Int32Array(n),P0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function oA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function lA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Cn(a,n))return;o.uniform2fv(this.addr,n),wn(a,n)}}function uA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(Cn(a,n))return;o.uniform3fv(this.addr,n),wn(a,n)}}function cA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Cn(a,n))return;o.uniform4fv(this.addr,n),wn(a,n)}}function fA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Cn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),wn(a,n)}else{if(Cn(a,s))return;F0.set(s),o.uniformMatrix2fv(this.addr,!1,F0),wn(a,s)}}function dA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Cn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),wn(a,n)}else{if(Cn(a,s))return;B0.set(s),o.uniformMatrix3fv(this.addr,!1,B0),wn(a,s)}}function hA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Cn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),wn(a,n)}else{if(Cn(a,s))return;I0.set(s),o.uniformMatrix4fv(this.addr,!1,I0),wn(a,s)}}function pA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function mA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Cn(a,n))return;o.uniform2iv(this.addr,n),wn(a,n)}}function gA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(Cn(a,n))return;o.uniform3iv(this.addr,n),wn(a,n)}}function _A(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Cn(a,n))return;o.uniform4iv(this.addr,n),wn(a,n)}}function vA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function SA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Cn(a,n))return;o.uniform2uiv(this.addr,n),wn(a,n)}}function xA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(Cn(a,n))return;o.uniform3uiv(this.addr,n),wn(a,n)}}function yA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Cn(a,n))return;o.uniform4uiv(this.addr,n),wn(a,n)}}function MA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(O0.compareFunction=uS,f=O0):f=TS,a.setTexture2D(n||f,u)}function EA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||AS,u)}function TA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||RS,u)}function bA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||bS,u)}function AA(o){switch(o){case 5126:return oA;case 35664:return lA;case 35665:return uA;case 35666:return cA;case 35674:return fA;case 35675:return dA;case 35676:return hA;case 5124:case 35670:return pA;case 35667:case 35671:return mA;case 35668:case 35672:return gA;case 35669:case 35673:return _A;case 5125:return vA;case 36294:return SA;case 36295:return xA;case 36296:return yA;case 35678:case 36198:case 36298:case 36306:case 35682:return MA;case 35679:case 36299:case 36307:return EA;case 35680:case 36300:case 36308:case 36293:return TA;case 36289:case 36303:case 36311:case 36292:return bA}}function RA(o,n){o.uniform1fv(this.addr,n)}function CA(o,n){const a=po(n,this.size,2);o.uniform2fv(this.addr,a)}function wA(o,n){const a=po(n,this.size,3);o.uniform3fv(this.addr,a)}function DA(o,n){const a=po(n,this.size,4);o.uniform4fv(this.addr,a)}function UA(o,n){const a=po(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function NA(o,n){const a=po(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function LA(o,n){const a=po(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function OA(o,n){o.uniform1iv(this.addr,n)}function zA(o,n){o.uniform2iv(this.addr,n)}function PA(o,n){o.uniform3iv(this.addr,n)}function IA(o,n){o.uniform4iv(this.addr,n)}function BA(o,n){o.uniform1uiv(this.addr,n)}function FA(o,n){o.uniform2uiv(this.addr,n)}function HA(o,n){o.uniform3uiv(this.addr,n)}function VA(o,n){o.uniform4uiv(this.addr,n)}function GA(o,n,a){const s=this.cache,u=n.length,f=Ec(a,u);Cn(s,f)||(o.uniform1iv(this.addr,f),wn(s,f));for(let d=0;d!==u;++d)a.setTexture2D(n[d]||TS,f[d])}function XA(o,n,a){const s=this.cache,u=n.length,f=Ec(a,u);Cn(s,f)||(o.uniform1iv(this.addr,f),wn(s,f));for(let d=0;d!==u;++d)a.setTexture3D(n[d]||AS,f[d])}function kA(o,n,a){const s=this.cache,u=n.length,f=Ec(a,u);Cn(s,f)||(o.uniform1iv(this.addr,f),wn(s,f));for(let d=0;d!==u;++d)a.setTextureCube(n[d]||RS,f[d])}function YA(o,n,a){const s=this.cache,u=n.length,f=Ec(a,u);Cn(s,f)||(o.uniform1iv(this.addr,f),wn(s,f));for(let d=0;d!==u;++d)a.setTexture2DArray(n[d]||bS,f[d])}function qA(o){switch(o){case 5126:return RA;case 35664:return CA;case 35665:return wA;case 35666:return DA;case 35674:return UA;case 35675:return NA;case 35676:return LA;case 5124:case 35670:return OA;case 35667:case 35671:return zA;case 35668:case 35672:return PA;case 35669:case 35673:return IA;case 5125:return BA;case 36294:return FA;case 36295:return HA;case 36296:return VA;case 35678:case 36198:case 36298:case 36306:case 35682:return GA;case 35679:case 36299:case 36307:return XA;case 35680:case 36300:case 36308:case 36293:return kA;case 36289:case 36303:case 36311:case 36292:return YA}}class WA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=AA(a.type)}}class jA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=qA(a.type)}}class ZA{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(n,a[h.id],s)}}}const wh=/(\w+)(\])?(\[|\.)?/g;function H0(o,n){o.seq.push(n),o.map[n.id]=n}function KA(o,n,a){const s=o.name,u=s.length;for(wh.lastIndex=0;;){const f=wh.exec(s),d=wh.lastIndex;let h=f[1];const _=f[2]==="]",m=f[3];if(_&&(h=h|0),m===void 0||m==="["&&d+2===u){H0(a,m===void 0?new WA(h,o,n):new jA(h,o,n));break}else{let p=a.map[h];p===void 0&&(p=new ZA(h),H0(a,p)),a=p}}}class gc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),d=n.getUniformLocation(a,f.name);KA(f,d,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,d=a.length;f!==d;++f){const h=a[f],_=s[h.id];_.needsUpdate!==!1&&h.setValue(n,_.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const d=n[u];d.id in a&&s.push(d)}return s}}function V0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const QA=37297;let JA=0;function $A(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===n?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const G0=new _e;function tR(o){Ie._getMatrix(G0,Ie.workingColorSpace,o);const n=`mat3( ${G0.elements.map(a=>a.toFixed(4))} )`;switch(Ie.getTransfer(o)){case vc:return[n,"LinearTransferOETF"];case Je:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function X0(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+$A(o.getShaderSource(n),h)}else return f}function eR(o,n){const a=tR(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function nR(o,n){let a;switch(n){case YM:a="Linear";break;case qM:a="Reinhard";break;case WM:a="Cineon";break;case jM:a="ACESFilmic";break;case KM:a="AgX";break;case QM:a="Neutral";break;case ZM:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const cc=new ut;function iR(){Ie.getLuminanceCoefficients(cc);const o=cc.x.toFixed(4),n=cc.y.toFixed(4),a=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}function rR(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function sR(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(n,d),locationSize:h}}return a}function fl(o){return o!==""}function k0(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Y0(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const oR=/^[ \t]*#include +<([\w\d./]+)>/gm;function yp(o){return o.replace(oR,uR)}const lR=new Map;function uR(o,n){let a=xe[n];if(a===void 0){const s=lR.get(n);if(s!==void 0)a=xe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return yp(a)}const cR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q0(o){return o.replace(cR,fR)}function fR(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function W0(o){let n=`precision ${o.precision} float;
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
#define LOW_PRECISION`),n}function dR(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===J0?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===TM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===wa&&(n="SHADOWMAP_TYPE_VSM"),n}function hR(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case so:case oo:n="ENVMAP_TYPE_CUBE";break;case yc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function pR(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case oo:n="ENVMAP_MODE_REFRACTION";break}return n}function mR(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case $0:n="ENVMAP_BLENDING_MULTIPLY";break;case XM:n="ENVMAP_BLENDING_MIX";break;case kM:n="ENVMAP_BLENDING_ADD";break}return n}function gR(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function _R(o,n,a,s){const u=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const _=dR(a),m=hR(a),v=pR(a),p=mR(a),x=gR(a),M=aR(a),b=rR(f),C=u.createProgram();let y,S,P=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(fl).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(fl).join(`
`),S.length>0&&(S+=`
`)):(y=[W0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),S=[W0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+m:"",a.envMap?"#define "+v:"",a.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==La?"#define TONE_MAPPING":"",a.toneMapping!==La?xe.tonemapping_pars_fragment:"",a.toneMapping!==La?nR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,eR("linearToOutputTexel",a.outputColorSpace),iR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(fl).join(`
`)),d=yp(d),d=k0(d,a),d=Y0(d,a),h=yp(h),h=k0(h,a),h=Y0(h,a),d=q0(d),h=q0(h),a.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",a.glslVersion===r0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===r0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const O=P+y+d,U=P+S+h,V=V0(u,u.VERTEX_SHADER,O),G=V0(u,u.FRAGMENT_SHADER,U);u.attachShader(C,V),u.attachShader(C,G),a.index0AttributeName!==void 0?u.bindAttribLocation(C,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(C,0,"position"),u.linkProgram(C);function z(I){if(o.debug.checkShaderErrors){const nt=u.getProgramInfoLog(C)||"",lt=u.getShaderInfoLog(V)||"",_t=u.getShaderInfoLog(G)||"",st=nt.trim(),Y=lt.trim(),at=_t.trim();let Z=!0,vt=!0;if(u.getProgramParameter(C,u.LINK_STATUS)===!1)if(Z=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,C,V,G);else{const Et=X0(u,V,"vertex"),Xt=X0(u,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(C,u.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+st+`
`+Et+`
`+Xt)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(Y===""||at==="")&&(vt=!1);vt&&(I.diagnostics={runnable:Z,programLog:st,vertexShader:{log:Y,prefix:y},fragmentShader:{log:at,prefix:S}})}u.deleteShader(V),u.deleteShader(G),k=new gc(u,C),D=sR(u,C)}let k;this.getUniforms=function(){return k===void 0&&z(this),k};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let w=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=u.getProgramParameter(C,QA)),w},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(C),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=JA++,this.cacheKey=n,this.usedTimes=1,this.program=C,this.vertexShader=V,this.fragmentShader=G,this}let vR=0;class SR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(n);return d.has(u)===!1&&(d.add(u),u.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new xR(n),a.set(n,s)),s}}class xR{constructor(n){this.id=vR++,this.code=n,this.usedTimes=0}}function yR(o,n,a,s,u,f,d){const h=new Op,_=new SR,m=new Set,v=[],p=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(D){return m.add(D),D===0?"uv":`uv${D}`}function y(D,w,I,nt,lt){const _t=nt.fog,st=lt.geometry,Y=D.isMeshStandardMaterial?nt.environment:null,at=(D.isMeshStandardMaterial?a:n).get(D.envMap||Y),Z=at&&at.mapping===yc?at.image.height:null,vt=b[D.type];D.precision!==null&&(M=u.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const Et=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Xt=Et!==void 0?Et.length:0;let oe=0;st.morphAttributes.position!==void 0&&(oe=1),st.morphAttributes.normal!==void 0&&(oe=2),st.morphAttributes.color!==void 0&&(oe=3);let ye,B,ct,K;if(vt){const Me=ia[vt];ye=Me.vertexShader,B=Me.fragmentShader}else ye=D.vertexShader,B=D.fragmentShader,_.update(D),ct=_.getVertexShaderID(D),K=_.getFragmentShaderID(D);const $=o.getRenderTarget(),xt=o.state.buffers.depth.getReversed(),Lt=lt.isInstancedMesh===!0,Rt=lt.isBatchedMesh===!0,Tt=!!D.map,kt=!!D.matcap,R=!!at,Be=!!D.aoMap,le=!!D.lightMap,$t=!!D.bumpMap,Nt=!!D.normalMap,ae=!!D.displacementMap,Vt=!!D.emissiveMap,fe=!!D.metalnessMap,ke=!!D.roughnessMap,Fe=D.anisotropy>0,N=D.clearcoat>0,T=D.dispersion>0,tt=D.iridescence>0,dt=D.sheen>0,yt=D.transmission>0,ft=Fe&&!!D.anisotropyMap,Ft=N&&!!D.clearcoatMap,Ct=N&&!!D.clearcoatNormalMap,qt=N&&!!D.clearcoatRoughnessMap,Qt=tt&&!!D.iridescenceMap,bt=tt&&!!D.iridescenceThicknessMap,Pt=dt&&!!D.sheenColorMap,re=dt&&!!D.sheenRoughnessMap,Zt=!!D.specularMap,zt=!!D.specularColorMap,ee=!!D.specularIntensityMap,H=yt&&!!D.transmissionMap,St=yt&&!!D.thicknessMap,wt=!!D.gradientMap,Gt=!!D.alphaMap,Mt=D.alphaTest>0,gt=!!D.alphaHash,Wt=!!D.extensions;let ue=La;D.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ue=o.toneMapping);const Le={shaderID:vt,shaderType:D.type,shaderName:D.name,vertexShader:ye,fragmentShader:B,defines:D.defines,customVertexShaderID:ct,customFragmentShaderID:K,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Rt,batchingColor:Rt&&lt._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&lt.instanceColor!==null,instancingMorph:Lt&&lt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:$===null?o.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:lo,alphaToCoverage:!!D.alphaToCoverage,map:Tt,matcap:kt,envMap:R,envMapMode:R&&at.mapping,envMapCubeUVHeight:Z,aoMap:Be,lightMap:le,bumpMap:$t,normalMap:Nt,displacementMap:x&&ae,emissiveMap:Vt,normalMapObjectSpace:Nt&&D.normalMapType===nE,normalMapTangentSpace:Nt&&D.normalMapType===eE,metalnessMap:fe,roughnessMap:ke,anisotropy:Fe,anisotropyMap:ft,clearcoat:N,clearcoatMap:Ft,clearcoatNormalMap:Ct,clearcoatRoughnessMap:qt,dispersion:T,iridescence:tt,iridescenceMap:Qt,iridescenceThicknessMap:bt,sheen:dt,sheenColorMap:Pt,sheenRoughnessMap:re,specularMap:Zt,specularColorMap:zt,specularIntensityMap:ee,transmission:yt,transmissionMap:H,thicknessMap:St,gradientMap:wt,opaque:D.transparent===!1&&D.blending===io&&D.alphaToCoverage===!1,alphaMap:Gt,alphaTest:Mt,alphaHash:gt,combine:D.combine,mapUv:Tt&&C(D.map.channel),aoMapUv:Be&&C(D.aoMap.channel),lightMapUv:le&&C(D.lightMap.channel),bumpMapUv:$t&&C(D.bumpMap.channel),normalMapUv:Nt&&C(D.normalMap.channel),displacementMapUv:ae&&C(D.displacementMap.channel),emissiveMapUv:Vt&&C(D.emissiveMap.channel),metalnessMapUv:fe&&C(D.metalnessMap.channel),roughnessMapUv:ke&&C(D.roughnessMap.channel),anisotropyMapUv:ft&&C(D.anisotropyMap.channel),clearcoatMapUv:Ft&&C(D.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&C(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&C(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&C(D.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&C(D.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&C(D.sheenColorMap.channel),sheenRoughnessMapUv:re&&C(D.sheenRoughnessMap.channel),specularMapUv:Zt&&C(D.specularMap.channel),specularColorMapUv:zt&&C(D.specularColorMap.channel),specularIntensityMapUv:ee&&C(D.specularIntensityMap.channel),transmissionMapUv:H&&C(D.transmissionMap.channel),thicknessMapUv:St&&C(D.thicknessMap.channel),alphaMapUv:Gt&&C(D.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(Nt||Fe),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:lt.isPoints===!0&&!!st.attributes.uv&&(Tt||Gt),fog:!!_t,useFog:D.fog===!0,fogExp2:!!_t&&_t.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:xt,skinning:lt.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Xt,morphTextureStride:oe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:Tt&&D.map.isVideoTexture===!0&&Ie.getTransfer(D.map.colorSpace)===Je,decodeVideoTextureEmissive:Vt&&D.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(D.emissiveMap.colorSpace)===Je,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===aa,flipSided:D.side===ai,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Wt&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&D.extensions.multiDraw===!0||Rt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Le.vertexUv1s=m.has(1),Le.vertexUv2s=m.has(2),Le.vertexUv3s=m.has(3),m.clear(),Le}function S(D){const w=[];if(D.shaderID?w.push(D.shaderID):(w.push(D.customVertexShaderID),w.push(D.customFragmentShaderID)),D.defines!==void 0)for(const I in D.defines)w.push(I),w.push(D.defines[I]);return D.isRawShaderMaterial===!1&&(P(w,D),O(w,D),w.push(o.outputColorSpace)),w.push(D.customProgramCacheKey),w.join()}function P(D,w){D.push(w.precision),D.push(w.outputColorSpace),D.push(w.envMapMode),D.push(w.envMapCubeUVHeight),D.push(w.mapUv),D.push(w.alphaMapUv),D.push(w.lightMapUv),D.push(w.aoMapUv),D.push(w.bumpMapUv),D.push(w.normalMapUv),D.push(w.displacementMapUv),D.push(w.emissiveMapUv),D.push(w.metalnessMapUv),D.push(w.roughnessMapUv),D.push(w.anisotropyMapUv),D.push(w.clearcoatMapUv),D.push(w.clearcoatNormalMapUv),D.push(w.clearcoatRoughnessMapUv),D.push(w.iridescenceMapUv),D.push(w.iridescenceThicknessMapUv),D.push(w.sheenColorMapUv),D.push(w.sheenRoughnessMapUv),D.push(w.specularMapUv),D.push(w.specularColorMapUv),D.push(w.specularIntensityMapUv),D.push(w.transmissionMapUv),D.push(w.thicknessMapUv),D.push(w.combine),D.push(w.fogExp2),D.push(w.sizeAttenuation),D.push(w.morphTargetsCount),D.push(w.morphAttributeCount),D.push(w.numDirLights),D.push(w.numPointLights),D.push(w.numSpotLights),D.push(w.numSpotLightMaps),D.push(w.numHemiLights),D.push(w.numRectAreaLights),D.push(w.numDirLightShadows),D.push(w.numPointLightShadows),D.push(w.numSpotLightShadows),D.push(w.numSpotLightShadowsWithMaps),D.push(w.numLightProbes),D.push(w.shadowMapType),D.push(w.toneMapping),D.push(w.numClippingPlanes),D.push(w.numClipIntersection),D.push(w.depthPacking)}function O(D,w){h.disableAll(),w.supportsVertexTextures&&h.enable(0),w.instancing&&h.enable(1),w.instancingColor&&h.enable(2),w.instancingMorph&&h.enable(3),w.matcap&&h.enable(4),w.envMap&&h.enable(5),w.normalMapObjectSpace&&h.enable(6),w.normalMapTangentSpace&&h.enable(7),w.clearcoat&&h.enable(8),w.iridescence&&h.enable(9),w.alphaTest&&h.enable(10),w.vertexColors&&h.enable(11),w.vertexAlphas&&h.enable(12),w.vertexUv1s&&h.enable(13),w.vertexUv2s&&h.enable(14),w.vertexUv3s&&h.enable(15),w.vertexTangents&&h.enable(16),w.anisotropy&&h.enable(17),w.alphaHash&&h.enable(18),w.batching&&h.enable(19),w.dispersion&&h.enable(20),w.batchingColor&&h.enable(21),w.gradientMap&&h.enable(22),D.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reversedDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),D.push(h.mask)}function U(D){const w=b[D.type];let I;if(w){const nt=ia[w];I=qE.clone(nt.uniforms)}else I=D.uniforms;return I}function V(D,w){let I;for(let nt=0,lt=v.length;nt<lt;nt++){const _t=v[nt];if(_t.cacheKey===w){I=_t,++I.usedTimes;break}}return I===void 0&&(I=new _R(o,w,D,f),v.push(I)),I}function G(D){if(--D.usedTimes===0){const w=v.indexOf(D);v[w]=v[v.length-1],v.pop(),D.destroy()}}function z(D){_.remove(D)}function k(){_.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:U,acquireProgram:V,releaseProgram:G,releaseShaderCache:z,programs:v,dispose:k}}function MR(){let o=new WeakMap;function n(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,_){o.get(d)[h]=_}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function ER(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function j0(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function Z0(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function d(p,x,M,b,C,y){let S=o[n];return S===void 0?(S={id:p.id,object:p,geometry:x,material:M,groupOrder:b,renderOrder:p.renderOrder,z:C,group:y},o[n]=S):(S.id=p.id,S.object=p,S.geometry=x,S.material=M,S.groupOrder=b,S.renderOrder=p.renderOrder,S.z=C,S.group=y),n++,S}function h(p,x,M,b,C,y){const S=d(p,x,M,b,C,y);M.transmission>0?s.push(S):M.transparent===!0?u.push(S):a.push(S)}function _(p,x,M,b,C,y){const S=d(p,x,M,b,C,y);M.transmission>0?s.unshift(S):M.transparent===!0?u.unshift(S):a.unshift(S)}function m(p,x){a.length>1&&a.sort(p||ER),s.length>1&&s.sort(x||j0),u.length>1&&u.sort(x||j0)}function v(){for(let p=n,x=o.length;p<x;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:h,unshift:_,finish:v,sort:m}}function TR(){let o=new WeakMap;function n(s,u){const f=o.get(s);let d;return f===void 0?(d=new Z0,o.set(s,[d])):u>=f.length?(d=new Z0,f.push(d)):d=f[u],d}function a(){o=new WeakMap}return{get:n,dispose:a}}function bR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ut,color:new $e};break;case"SpotLight":a={position:new ut,direction:new ut,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ut,color:new $e,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ut,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":a={color:new $e,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return o[n.id]=a,a}}}function AR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let RR=0;function CR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function wR(o){const n=new bR,a=AR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ut);const u=new ut,f=new Tn,d=new Tn;function h(m){let v=0,p=0,x=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,b=0,C=0,y=0,S=0,P=0,O=0,U=0,V=0,G=0,z=0;m.sort(CR);for(let D=0,w=m.length;D<w;D++){const I=m[D],nt=I.color,lt=I.intensity,_t=I.distance,st=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)v+=nt.r*lt,p+=nt.g*lt,x+=nt.b*lt;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(I.sh.coefficients[Y],lt);z++}else if(I.isDirectionalLight){const Y=n.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const at=I.shadow,Z=a.get(I);Z.shadowIntensity=at.intensity,Z.shadowBias=at.bias,Z.shadowNormalBias=at.normalBias,Z.shadowRadius=at.radius,Z.shadowMapSize=at.mapSize,s.directionalShadow[M]=Z,s.directionalShadowMap[M]=st,s.directionalShadowMatrix[M]=I.shadow.matrix,P++}s.directional[M]=Y,M++}else if(I.isSpotLight){const Y=n.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(nt).multiplyScalar(lt),Y.distance=_t,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,s.spot[C]=Y;const at=I.shadow;if(I.map&&(s.spotLightMap[V]=I.map,V++,at.updateMatrices(I),I.castShadow&&G++),s.spotLightMatrix[C]=at.matrix,I.castShadow){const Z=a.get(I);Z.shadowIntensity=at.intensity,Z.shadowBias=at.bias,Z.shadowNormalBias=at.normalBias,Z.shadowRadius=at.radius,Z.shadowMapSize=at.mapSize,s.spotShadow[C]=Z,s.spotShadowMap[C]=st,U++}C++}else if(I.isRectAreaLight){const Y=n.get(I);Y.color.copy(nt).multiplyScalar(lt),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),s.rectArea[y]=Y,y++}else if(I.isPointLight){const Y=n.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){const at=I.shadow,Z=a.get(I);Z.shadowIntensity=at.intensity,Z.shadowBias=at.bias,Z.shadowNormalBias=at.normalBias,Z.shadowRadius=at.radius,Z.shadowMapSize=at.mapSize,Z.shadowCameraNear=at.camera.near,Z.shadowCameraFar=at.camera.far,s.pointShadow[b]=Z,s.pointShadowMap[b]=st,s.pointShadowMatrix[b]=I.shadow.matrix,O++}s.point[b]=Y,b++}else if(I.isHemisphereLight){const Y=n.get(I);Y.skyColor.copy(I.color).multiplyScalar(lt),Y.groundColor.copy(I.groundColor).multiplyScalar(lt),s.hemi[S]=Y,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Bt.LTC_FLOAT_1,s.rectAreaLTC2=Bt.LTC_FLOAT_2):(s.rectAreaLTC1=Bt.LTC_HALF_1,s.rectAreaLTC2=Bt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=x;const k=s.hash;(k.directionalLength!==M||k.pointLength!==b||k.spotLength!==C||k.rectAreaLength!==y||k.hemiLength!==S||k.numDirectionalShadows!==P||k.numPointShadows!==O||k.numSpotShadows!==U||k.numSpotMaps!==V||k.numLightProbes!==z)&&(s.directional.length=M,s.spot.length=C,s.rectArea.length=y,s.point.length=b,s.hemi.length=S,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=U+V-G,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=z,k.directionalLength=M,k.pointLength=b,k.spotLength=C,k.rectAreaLength=y,k.hemiLength=S,k.numDirectionalShadows=P,k.numPointShadows=O,k.numSpotShadows=U,k.numSpotMaps=V,k.numLightProbes=z,s.version=RR++)}function _(m,v){let p=0,x=0,M=0,b=0,C=0;const y=v.matrixWorldInverse;for(let S=0,P=m.length;S<P;S++){const O=m[S];if(O.isDirectionalLight){const U=s.directional[p];U.direction.setFromMatrixPosition(O.matrixWorld),u.setFromMatrixPosition(O.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(y),p++}else if(O.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(y),U.direction.setFromMatrixPosition(O.matrixWorld),u.setFromMatrixPosition(O.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(y),M++}else if(O.isRectAreaLight){const U=s.rectArea[b];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(y),d.identity(),f.copy(O.matrixWorld),f.premultiply(y),d.extractRotation(f),U.halfWidth.set(O.width*.5,0,0),U.halfHeight.set(0,O.height*.5,0),U.halfWidth.applyMatrix4(d),U.halfHeight.applyMatrix4(d),b++}else if(O.isPointLight){const U=s.point[x];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(y),x++}else if(O.isHemisphereLight){const U=s.hemi[C];U.direction.setFromMatrixPosition(O.matrixWorld),U.direction.transformDirection(y),C++}}}return{setup:h,setupView:_,state:s}}function K0(o){const n=new wR(o),a=[],s=[];function u(v){m.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function d(v){s.push(v)}function h(){n.setup(a)}function _(v){n.setupView(a,v)}const m={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:m,setupLights:h,setupLightsView:_,pushLight:f,pushShadow:d}}function DR(o){let n=new WeakMap;function a(u,f=0){const d=n.get(u);let h;return d===void 0?(h=new K0(o),n.set(u,[h])):f>=d.length?(h=new K0(o),d.push(h)):h=d[f],h}function s(){n=new WeakMap}return{get:a,dispose:s}}const UR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NR=`uniform sampler2D shadow_pass;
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
}`;function LR(o,n,a){let s=new xS;const u=new Xe,f=new Xe,d=new mn,h=new aT({depthPacking:tE}),_=new rT,m={},v=a.maxTextureSize,p={[vr]:ai,[ai]:vr,[aa]:aa},x=new oa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:UR,fragmentShader:NR}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const b=new $r;b.setAttribute("position",new sa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new ki(b,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=J0;let S=this.type;this.render=function(G,z,k){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||G.length===0)return;const D=o.getRenderTarget(),w=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),nt=o.state;nt.setBlending(_r),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);const lt=S!==wa&&this.type===wa,_t=S===wa&&this.type!==wa;for(let st=0,Y=G.length;st<Y;st++){const at=G[st],Z=at.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;u.copy(Z.mapSize);const vt=Z.getFrameExtents();if(u.multiply(vt),f.copy(Z.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/vt.x),u.x=f.x*vt.x,Z.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/vt.y),u.y=f.y*vt.y,Z.mapSize.y=f.y)),Z.map===null||lt===!0||_t===!0){const Xt=this.type!==wa?{minFilter:vi,magFilter:vi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Sr(u.x,u.y,Xt),Z.map.texture.name=at.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const Et=Z.getViewportCount();for(let Xt=0;Xt<Et;Xt++){const oe=Z.getViewport(Xt);d.set(f.x*oe.x,f.y*oe.y,f.x*oe.z,f.y*oe.w),nt.viewport(d),Z.updateMatrices(at,Xt),s=Z.getFrustum(),U(z,k,Z.camera,at,this.type)}Z.isPointLightShadow!==!0&&this.type===wa&&P(Z,k),Z.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(D,w,I)};function P(G,z){const k=n.update(C);x.defines.VSM_SAMPLES!==G.blurSamples&&(x.defines.VSM_SAMPLES=G.blurSamples,M.defines.VSM_SAMPLES=G.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new Sr(u.x,u.y)),x.uniforms.shadow_pass.value=G.map.texture,x.uniforms.resolution.value=G.mapSize,x.uniforms.radius.value=G.radius,o.setRenderTarget(G.mapPass),o.clear(),o.renderBufferDirect(z,null,k,x,C,null),M.uniforms.shadow_pass.value=G.mapPass.texture,M.uniforms.resolution.value=G.mapSize,M.uniforms.radius.value=G.radius,o.setRenderTarget(G.map),o.clear(),o.renderBufferDirect(z,null,k,M,C,null)}function O(G,z,k,D){let w=null;const I=k.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(I!==void 0)w=I;else if(w=k.isPointLight===!0?_:h,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const nt=w.uuid,lt=z.uuid;let _t=m[nt];_t===void 0&&(_t={},m[nt]=_t);let st=_t[lt];st===void 0&&(st=w.clone(),_t[lt]=st,z.addEventListener("dispose",V)),w=st}if(w.visible=z.visible,w.wireframe=z.wireframe,D===wa?w.side=z.shadowSide!==null?z.shadowSide:z.side:w.side=z.shadowSide!==null?z.shadowSide:p[z.side],w.alphaMap=z.alphaMap,w.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,w.map=z.map,w.clipShadows=z.clipShadows,w.clippingPlanes=z.clippingPlanes,w.clipIntersection=z.clipIntersection,w.displacementMap=z.displacementMap,w.displacementScale=z.displacementScale,w.displacementBias=z.displacementBias,w.wireframeLinewidth=z.wireframeLinewidth,w.linewidth=z.linewidth,k.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const nt=o.properties.get(w);nt.light=k}return w}function U(G,z,k,D,w){if(G.visible===!1)return;if(G.layers.test(z.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&w===wa)&&(!G.frustumCulled||s.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,G.matrixWorld);const lt=n.update(G),_t=G.material;if(Array.isArray(_t)){const st=lt.groups;for(let Y=0,at=st.length;Y<at;Y++){const Z=st[Y],vt=_t[Z.materialIndex];if(vt&&vt.visible){const Et=O(G,vt,D,w);G.onBeforeShadow(o,G,z,k,lt,Et,Z),o.renderBufferDirect(k,null,lt,Et,G,Z),G.onAfterShadow(o,G,z,k,lt,Et,Z)}}}else if(_t.visible){const st=O(G,_t,D,w);G.onBeforeShadow(o,G,z,k,lt,st,null),o.renderBufferDirect(k,null,lt,st,G,null),G.onAfterShadow(o,G,z,k,lt,st,null)}}const nt=G.children;for(let lt=0,_t=nt.length;lt<_t;lt++)U(nt[lt],z,k,D,w)}function V(G){G.target.removeEventListener("dispose",V);for(const k in m){const D=m[k],w=G.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}const OR={[zh]:Ph,[Ih]:Hh,[Bh]:Vh,[ro]:Fh,[Ph]:zh,[Hh]:Ih,[Vh]:Bh,[Fh]:ro};function zR(o,n){function a(){let H=!1;const St=new mn;let wt=null;const Gt=new mn(0,0,0,0);return{setMask:function(Mt){wt!==Mt&&!H&&(o.colorMask(Mt,Mt,Mt,Mt),wt=Mt)},setLocked:function(Mt){H=Mt},setClear:function(Mt,gt,Wt,ue,Le){Le===!0&&(Mt*=ue,gt*=ue,Wt*=ue),St.set(Mt,gt,Wt,ue),Gt.equals(St)===!1&&(o.clearColor(Mt,gt,Wt,ue),Gt.copy(St))},reset:function(){H=!1,wt=null,Gt.set(-1,0,0,0)}}}function s(){let H=!1,St=!1,wt=null,Gt=null,Mt=null;return{setReversed:function(gt){if(St!==gt){const Wt=n.get("EXT_clip_control");gt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),St=gt;const ue=Mt;Mt=null,this.setClear(ue)}},getReversed:function(){return St},setTest:function(gt){gt?$(o.DEPTH_TEST):xt(o.DEPTH_TEST)},setMask:function(gt){wt!==gt&&!H&&(o.depthMask(gt),wt=gt)},setFunc:function(gt){if(St&&(gt=OR[gt]),Gt!==gt){switch(gt){case zh:o.depthFunc(o.NEVER);break;case Ph:o.depthFunc(o.ALWAYS);break;case Ih:o.depthFunc(o.LESS);break;case ro:o.depthFunc(o.LEQUAL);break;case Bh:o.depthFunc(o.EQUAL);break;case Fh:o.depthFunc(o.GEQUAL);break;case Hh:o.depthFunc(o.GREATER);break;case Vh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Gt=gt}},setLocked:function(gt){H=gt},setClear:function(gt){Mt!==gt&&(St&&(gt=1-gt),o.clearDepth(gt),Mt=gt)},reset:function(){H=!1,wt=null,Gt=null,Mt=null,St=!1}}}function u(){let H=!1,St=null,wt=null,Gt=null,Mt=null,gt=null,Wt=null,ue=null,Le=null;return{setTest:function(Me){H||(Me?$(o.STENCIL_TEST):xt(o.STENCIL_TEST))},setMask:function(Me){St!==Me&&!H&&(o.stencilMask(Me),St=Me)},setFunc:function(Me,mt,Dt){(wt!==Me||Gt!==mt||Mt!==Dt)&&(o.stencilFunc(Me,mt,Dt),wt=Me,Gt=mt,Mt=Dt)},setOp:function(Me,mt,Dt){(gt!==Me||Wt!==mt||ue!==Dt)&&(o.stencilOp(Me,mt,Dt),gt=Me,Wt=mt,ue=Dt)},setLocked:function(Me){H=Me},setClear:function(Me){Le!==Me&&(o.clearStencil(Me),Le=Me)},reset:function(){H=!1,St=null,wt=null,Gt=null,Mt=null,gt=null,Wt=null,ue=null,Le=null}}}const f=new a,d=new s,h=new u,_=new WeakMap,m=new WeakMap;let v={},p={},x=new WeakMap,M=[],b=null,C=!1,y=null,S=null,P=null,O=null,U=null,V=null,G=null,z=new $e(0,0,0),k=0,D=!1,w=null,I=null,nt=null,lt=null,_t=null;const st=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,at=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=at>=1):Z.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=at>=2);let vt=null,Et={};const Xt=o.getParameter(o.SCISSOR_BOX),oe=o.getParameter(o.VIEWPORT),ye=new mn().fromArray(Xt),B=new mn().fromArray(oe);function ct(H,St,wt,Gt){const Mt=new Uint8Array(4),gt=o.createTexture();o.bindTexture(H,gt),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Wt=0;Wt<wt;Wt++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(St,0,o.RGBA,1,1,Gt,0,o.RGBA,o.UNSIGNED_BYTE,Mt):o.texImage2D(St+Wt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Mt);return gt}const K={};K[o.TEXTURE_2D]=ct(o.TEXTURE_2D,o.TEXTURE_2D,1),K[o.TEXTURE_CUBE_MAP]=ct(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[o.TEXTURE_2D_ARRAY]=ct(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),K[o.TEXTURE_3D]=ct(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),$(o.DEPTH_TEST),d.setFunc(ro),$t(!1),Nt($v),$(o.CULL_FACE),Be(_r);function $(H){v[H]!==!0&&(o.enable(H),v[H]=!0)}function xt(H){v[H]!==!1&&(o.disable(H),v[H]=!1)}function Lt(H,St){return p[H]!==St?(o.bindFramebuffer(H,St),p[H]=St,H===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=St),H===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=St),!0):!1}function Rt(H,St){let wt=M,Gt=!1;if(H){wt=x.get(St),wt===void 0&&(wt=[],x.set(St,wt));const Mt=H.textures;if(wt.length!==Mt.length||wt[0]!==o.COLOR_ATTACHMENT0){for(let gt=0,Wt=Mt.length;gt<Wt;gt++)wt[gt]=o.COLOR_ATTACHMENT0+gt;wt.length=Mt.length,Gt=!0}}else wt[0]!==o.BACK&&(wt[0]=o.BACK,Gt=!0);Gt&&o.drawBuffers(wt)}function Tt(H){return b!==H?(o.useProgram(H),b=H,!0):!1}const kt={[jr]:o.FUNC_ADD,[AM]:o.FUNC_SUBTRACT,[RM]:o.FUNC_REVERSE_SUBTRACT};kt[CM]=o.MIN,kt[wM]=o.MAX;const R={[DM]:o.ZERO,[UM]:o.ONE,[NM]:o.SRC_COLOR,[Lh]:o.SRC_ALPHA,[BM]:o.SRC_ALPHA_SATURATE,[PM]:o.DST_COLOR,[OM]:o.DST_ALPHA,[LM]:o.ONE_MINUS_SRC_COLOR,[Oh]:o.ONE_MINUS_SRC_ALPHA,[IM]:o.ONE_MINUS_DST_COLOR,[zM]:o.ONE_MINUS_DST_ALPHA,[FM]:o.CONSTANT_COLOR,[HM]:o.ONE_MINUS_CONSTANT_COLOR,[VM]:o.CONSTANT_ALPHA,[GM]:o.ONE_MINUS_CONSTANT_ALPHA};function Be(H,St,wt,Gt,Mt,gt,Wt,ue,Le,Me){if(H===_r){C===!0&&(xt(o.BLEND),C=!1);return}if(C===!1&&($(o.BLEND),C=!0),H!==bM){if(H!==y||Me!==D){if((S!==jr||U!==jr)&&(o.blendEquation(o.FUNC_ADD),S=jr,U=jr),Me)switch(H){case io:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case t0:o.blendFunc(o.ONE,o.ONE);break;case e0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case n0:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case io:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case t0:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case e0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case n0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}P=null,O=null,V=null,G=null,z.set(0,0,0),k=0,y=H,D=Me}return}Mt=Mt||St,gt=gt||wt,Wt=Wt||Gt,(St!==S||Mt!==U)&&(o.blendEquationSeparate(kt[St],kt[Mt]),S=St,U=Mt),(wt!==P||Gt!==O||gt!==V||Wt!==G)&&(o.blendFuncSeparate(R[wt],R[Gt],R[gt],R[Wt]),P=wt,O=Gt,V=gt,G=Wt),(ue.equals(z)===!1||Le!==k)&&(o.blendColor(ue.r,ue.g,ue.b,Le),z.copy(ue),k=Le),y=H,D=!1}function le(H,St){H.side===aa?xt(o.CULL_FACE):$(o.CULL_FACE);let wt=H.side===ai;St&&(wt=!wt),$t(wt),H.blending===io&&H.transparent===!1?Be(_r):Be(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),d.setFunc(H.depthFunc),d.setTest(H.depthTest),d.setMask(H.depthWrite),f.setMask(H.colorWrite);const Gt=H.stencilWrite;h.setTest(Gt),Gt&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Vt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?$(o.SAMPLE_ALPHA_TO_COVERAGE):xt(o.SAMPLE_ALPHA_TO_COVERAGE)}function $t(H){w!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),w=H)}function Nt(H){H!==MM?($(o.CULL_FACE),H!==I&&(H===$v?o.cullFace(o.BACK):H===EM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):xt(o.CULL_FACE),I=H}function ae(H){H!==nt&&(Y&&o.lineWidth(H),nt=H)}function Vt(H,St,wt){H?($(o.POLYGON_OFFSET_FILL),(lt!==St||_t!==wt)&&(o.polygonOffset(St,wt),lt=St,_t=wt)):xt(o.POLYGON_OFFSET_FILL)}function fe(H){H?$(o.SCISSOR_TEST):xt(o.SCISSOR_TEST)}function ke(H){H===void 0&&(H=o.TEXTURE0+st-1),vt!==H&&(o.activeTexture(H),vt=H)}function Fe(H,St,wt){wt===void 0&&(vt===null?wt=o.TEXTURE0+st-1:wt=vt);let Gt=Et[wt];Gt===void 0&&(Gt={type:void 0,texture:void 0},Et[wt]=Gt),(Gt.type!==H||Gt.texture!==St)&&(vt!==wt&&(o.activeTexture(wt),vt=wt),o.bindTexture(H,St||K[H]),Gt.type=H,Gt.texture=St)}function N(){const H=Et[vt];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{o.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function dt(){try{o.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{o.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{o.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ft(){try{o.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(){try{o.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qt(){try{o.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qt(){try{o.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{o.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(H){ye.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),ye.copy(H))}function re(H){B.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),B.copy(H))}function Zt(H,St){let wt=m.get(St);wt===void 0&&(wt=new WeakMap,m.set(St,wt));let Gt=wt.get(H);Gt===void 0&&(Gt=o.getUniformBlockIndex(St,H.name),wt.set(H,Gt))}function zt(H,St){const Gt=m.get(St).get(H);_.get(St)!==Gt&&(o.uniformBlockBinding(St,Gt,H.__bindingPointIndex),_.set(St,Gt))}function ee(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},vt=null,Et={},p={},x=new WeakMap,M=[],b=null,C=!1,y=null,S=null,P=null,O=null,U=null,V=null,G=null,z=new $e(0,0,0),k=0,D=!1,w=null,I=null,nt=null,lt=null,_t=null,ye.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:$,disable:xt,bindFramebuffer:Lt,drawBuffers:Rt,useProgram:Tt,setBlending:Be,setMaterial:le,setFlipSided:$t,setCullFace:Nt,setLineWidth:ae,setPolygonOffset:Vt,setScissorTest:fe,activeTexture:ke,bindTexture:Fe,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:tt,texImage2D:Qt,texImage3D:bt,updateUBOMapping:Zt,uniformBlockBinding:zt,texStorage2D:Ct,texStorage3D:qt,texSubImage2D:dt,texSubImage3D:yt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Ft,scissor:Pt,viewport:re,reset:ee}}function PR(o,n,a,s,u,f,d){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Xe,v=new WeakMap;let p;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(N,T){return M?new OffscreenCanvas(N,T):xc("canvas")}function C(N,T,tt){let dt=1;const yt=Fe(N);if((yt.width>tt||yt.height>tt)&&(dt=tt/Math.max(yt.width,yt.height)),dt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ft=Math.floor(dt*yt.width),Ft=Math.floor(dt*yt.height);p===void 0&&(p=b(ft,Ft));const Ct=T?b(ft,Ft):p;return Ct.width=ft,Ct.height=Ft,Ct.getContext("2d").drawImage(N,0,0,ft,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+ft+"x"+Ft+")."),Ct}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),N;return N}function y(N){return N.generateMipmaps}function S(N){o.generateMipmap(N)}function P(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(N,T,tt,dt,yt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ft=T;if(T===o.RED&&(tt===o.FLOAT&&(ft=o.R32F),tt===o.HALF_FLOAT&&(ft=o.R16F),tt===o.UNSIGNED_BYTE&&(ft=o.R8)),T===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.R8UI),tt===o.UNSIGNED_SHORT&&(ft=o.R16UI),tt===o.UNSIGNED_INT&&(ft=o.R32UI),tt===o.BYTE&&(ft=o.R8I),tt===o.SHORT&&(ft=o.R16I),tt===o.INT&&(ft=o.R32I)),T===o.RG&&(tt===o.FLOAT&&(ft=o.RG32F),tt===o.HALF_FLOAT&&(ft=o.RG16F),tt===o.UNSIGNED_BYTE&&(ft=o.RG8)),T===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.RG8UI),tt===o.UNSIGNED_SHORT&&(ft=o.RG16UI),tt===o.UNSIGNED_INT&&(ft=o.RG32UI),tt===o.BYTE&&(ft=o.RG8I),tt===o.SHORT&&(ft=o.RG16I),tt===o.INT&&(ft=o.RG32I)),T===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(ft=o.RGB16UI),tt===o.UNSIGNED_INT&&(ft=o.RGB32UI),tt===o.BYTE&&(ft=o.RGB8I),tt===o.SHORT&&(ft=o.RGB16I),tt===o.INT&&(ft=o.RGB32I)),T===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(ft=o.RGBA16UI),tt===o.UNSIGNED_INT&&(ft=o.RGBA32UI),tt===o.BYTE&&(ft=o.RGBA8I),tt===o.SHORT&&(ft=o.RGBA16I),tt===o.INT&&(ft=o.RGBA32I)),T===o.RGB&&(tt===o.UNSIGNED_INT_5_9_9_9_REV&&(ft=o.RGB9_E5),tt===o.UNSIGNED_INT_10F_11F_11F_REV&&(ft=o.R11F_G11F_B10F)),T===o.RGBA){const Ft=yt?vc:Ie.getTransfer(dt);tt===o.FLOAT&&(ft=o.RGBA32F),tt===o.HALF_FLOAT&&(ft=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(ft=Ft===Je?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT_4_4_4_4&&(ft=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(ft=o.RGB5_A1)}return(ft===o.R16F||ft===o.R32F||ft===o.RG16F||ft===o.RG32F||ft===o.RGBA16F||ft===o.RGBA32F)&&n.get("EXT_color_buffer_float"),ft}function U(N,T){let tt;return N?T===null||T===Jr||T===ml?tt=o.DEPTH24_STENCIL8:T===Na?tt=o.DEPTH32F_STENCIL8:T===pl&&(tt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Jr||T===ml?tt=o.DEPTH_COMPONENT24:T===Na?tt=o.DEPTH_COMPONENT32F:T===pl&&(tt=o.DEPTH_COMPONENT16),tt}function V(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==vi&&N.minFilter!==_i?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function G(N){const T=N.target;T.removeEventListener("dispose",G),k(T),T.isVideoTexture&&v.delete(T)}function z(N){const T=N.target;T.removeEventListener("dispose",z),w(T)}function k(N){const T=s.get(N);if(T.__webglInit===void 0)return;const tt=N.source,dt=x.get(tt);if(dt){const yt=dt[T.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&D(N),Object.keys(dt).length===0&&x.delete(tt)}s.remove(N)}function D(N){const T=s.get(N);o.deleteTexture(T.__webglTexture);const tt=N.source,dt=x.get(tt);delete dt[T.__cacheKey],d.memory.textures--}function w(N){const T=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(T.__webglFramebuffer[dt]))for(let yt=0;yt<T.__webglFramebuffer[dt].length;yt++)o.deleteFramebuffer(T.__webglFramebuffer[dt][yt]);else o.deleteFramebuffer(T.__webglFramebuffer[dt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[dt])}else{if(Array.isArray(T.__webglFramebuffer))for(let dt=0;dt<T.__webglFramebuffer.length;dt++)o.deleteFramebuffer(T.__webglFramebuffer[dt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let dt=0;dt<T.__webglColorRenderbuffer.length;dt++)T.__webglColorRenderbuffer[dt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[dt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const tt=N.textures;for(let dt=0,yt=tt.length;dt<yt;dt++){const ft=s.get(tt[dt]);ft.__webglTexture&&(o.deleteTexture(ft.__webglTexture),d.memory.textures--),s.remove(tt[dt])}s.remove(N)}let I=0;function nt(){I=0}function lt(){const N=I;return N>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+u.maxTextures),I+=1,N}function _t(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function st(N,T){const tt=s.get(N);if(N.isVideoTexture&&fe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&tt.__version!==N.version){const dt=N.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(tt,N,T);return}}else N.isExternalTexture&&(tt.__webglTexture=N.sourceTexture?N.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+T)}function Y(N,T){const tt=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){K(tt,N,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+T)}function at(N,T){const tt=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){K(tt,N,T);return}a.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+T)}function Z(N,T){const tt=s.get(N);if(N.version>0&&tt.__version!==N.version){$(tt,N,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+T)}const vt={[kh]:o.REPEAT,[Kr]:o.CLAMP_TO_EDGE,[Yh]:o.MIRRORED_REPEAT},Et={[vi]:o.NEAREST,[JM]:o.NEAREST_MIPMAP_NEAREST,[ku]:o.NEAREST_MIPMAP_LINEAR,[_i]:o.LINEAR,[eh]:o.LINEAR_MIPMAP_NEAREST,[gr]:o.LINEAR_MIPMAP_LINEAR},Xt={[iE]:o.NEVER,[uE]:o.ALWAYS,[aE]:o.LESS,[uS]:o.LEQUAL,[rE]:o.EQUAL,[lE]:o.GEQUAL,[sE]:o.GREATER,[oE]:o.NOTEQUAL};function oe(N,T){if(T.type===Na&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===_i||T.magFilter===eh||T.magFilter===ku||T.magFilter===gr||T.minFilter===_i||T.minFilter===eh||T.minFilter===ku||T.minFilter===gr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,vt[T.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,vt[T.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,vt[T.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,Et[T.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,Et[T.minFilter]),T.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,Xt[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vi||T.minFilter!==ku&&T.minFilter!==gr||T.type===Na&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const tt=n.get("EXT_texture_filter_anisotropic");o.texParameterf(N,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function ye(N,T){let tt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",G));const dt=T.source;let yt=x.get(dt);yt===void 0&&(yt={},x.set(dt,yt));const ft=_t(T);if(ft!==N.__cacheKey){yt[ft]===void 0&&(yt[ft]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,tt=!0),yt[ft].usedTimes++;const Ft=yt[N.__cacheKey];Ft!==void 0&&(yt[N.__cacheKey].usedTimes--,Ft.usedTimes===0&&D(T)),N.__cacheKey=ft,N.__webglTexture=yt[ft].texture}return tt}function B(N,T,tt){return Math.floor(Math.floor(N/tt)/T)}function ct(N,T,tt,dt){const ft=N.updateRanges;if(ft.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,tt,dt,T.data);else{ft.sort((bt,Pt)=>bt.start-Pt.start);let Ft=0;for(let bt=1;bt<ft.length;bt++){const Pt=ft[Ft],re=ft[bt],Zt=Pt.start+Pt.count,zt=B(re.start,T.width,4),ee=B(Pt.start,T.width,4);re.start<=Zt+1&&zt===ee&&B(re.start+re.count-1,T.width,4)===zt?Pt.count=Math.max(Pt.count,re.start+re.count-Pt.start):(++Ft,ft[Ft]=re)}ft.length=Ft+1;const Ct=o.getParameter(o.UNPACK_ROW_LENGTH),qt=o.getParameter(o.UNPACK_SKIP_PIXELS),Qt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let bt=0,Pt=ft.length;bt<Pt;bt++){const re=ft[bt],Zt=Math.floor(re.start/4),zt=Math.ceil(re.count/4),ee=Zt%T.width,H=Math.floor(Zt/T.width),St=zt,wt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ee),o.pixelStorei(o.UNPACK_SKIP_ROWS,H),a.texSubImage2D(o.TEXTURE_2D,0,ee,H,St,wt,tt,dt,T.data)}N.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ct),o.pixelStorei(o.UNPACK_SKIP_PIXELS,qt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Qt)}}function K(N,T,tt){let dt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(dt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(dt=o.TEXTURE_3D);const yt=ye(N,T),ft=T.source;a.bindTexture(dt,N.__webglTexture,o.TEXTURE0+tt);const Ft=s.get(ft);if(ft.version!==Ft.__version||yt===!0){a.activeTexture(o.TEXTURE0+tt);const Ct=Ie.getPrimaries(Ie.workingColorSpace),qt=T.colorSpace===Ua?null:Ie.getPrimaries(T.colorSpace),Qt=T.colorSpace===Ua||Ct===qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let bt=C(T.image,!1,u.maxTextureSize);bt=ke(T,bt);const Pt=f.convert(T.format,T.colorSpace),re=f.convert(T.type);let Zt=O(T.internalFormat,Pt,re,T.colorSpace,T.isVideoTexture);oe(dt,T);let zt;const ee=T.mipmaps,H=T.isVideoTexture!==!0,St=Ft.__version===void 0||yt===!0,wt=ft.dataReady,Gt=V(T,bt);if(T.isDepthTexture)Zt=U(T.format===_l,T.type),St&&(H?a.texStorage2D(o.TEXTURE_2D,1,Zt,bt.width,bt.height):a.texImage2D(o.TEXTURE_2D,0,Zt,bt.width,bt.height,0,Pt,re,null));else if(T.isDataTexture)if(ee.length>0){H&&St&&a.texStorage2D(o.TEXTURE_2D,Gt,Zt,ee[0].width,ee[0].height);for(let Mt=0,gt=ee.length;Mt<gt;Mt++)zt=ee[Mt],H?wt&&a.texSubImage2D(o.TEXTURE_2D,Mt,0,0,zt.width,zt.height,Pt,re,zt.data):a.texImage2D(o.TEXTURE_2D,Mt,Zt,zt.width,zt.height,0,Pt,re,zt.data);T.generateMipmaps=!1}else H?(St&&a.texStorage2D(o.TEXTURE_2D,Gt,Zt,bt.width,bt.height),wt&&ct(T,bt,Pt,re)):a.texImage2D(o.TEXTURE_2D,0,Zt,bt.width,bt.height,0,Pt,re,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){H&&St&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,Zt,ee[0].width,ee[0].height,bt.depth);for(let Mt=0,gt=ee.length;Mt<gt;Mt++)if(zt=ee[Mt],T.format!==Xi)if(Pt!==null)if(H){if(wt)if(T.layerUpdates.size>0){const Wt=A0(zt.width,zt.height,T.format,T.type);for(const ue of T.layerUpdates){const Le=zt.data.subarray(ue*Wt/zt.data.BYTES_PER_ELEMENT,(ue+1)*Wt/zt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Mt,0,0,ue,zt.width,zt.height,1,Pt,Le)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Mt,0,0,0,zt.width,zt.height,bt.depth,Pt,zt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Mt,Zt,zt.width,zt.height,bt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?wt&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,Mt,0,0,0,zt.width,zt.height,bt.depth,Pt,re,zt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,Mt,Zt,zt.width,zt.height,bt.depth,0,Pt,re,zt.data)}else{H&&St&&a.texStorage2D(o.TEXTURE_2D,Gt,Zt,ee[0].width,ee[0].height);for(let Mt=0,gt=ee.length;Mt<gt;Mt++)zt=ee[Mt],T.format!==Xi?Pt!==null?H?wt&&a.compressedTexSubImage2D(o.TEXTURE_2D,Mt,0,0,zt.width,zt.height,Pt,zt.data):a.compressedTexImage2D(o.TEXTURE_2D,Mt,Zt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?wt&&a.texSubImage2D(o.TEXTURE_2D,Mt,0,0,zt.width,zt.height,Pt,re,zt.data):a.texImage2D(o.TEXTURE_2D,Mt,Zt,zt.width,zt.height,0,Pt,re,zt.data)}else if(T.isDataArrayTexture)if(H){if(St&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,Zt,bt.width,bt.height,bt.depth),wt)if(T.layerUpdates.size>0){const Mt=A0(bt.width,bt.height,T.format,T.type);for(const gt of T.layerUpdates){const Wt=bt.data.subarray(gt*Mt/bt.data.BYTES_PER_ELEMENT,(gt+1)*Mt/bt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,gt,bt.width,bt.height,1,Pt,re,Wt)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Pt,re,bt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,bt.width,bt.height,bt.depth,0,Pt,re,bt.data);else if(T.isData3DTexture)H?(St&&a.texStorage3D(o.TEXTURE_3D,Gt,Zt,bt.width,bt.height,bt.depth),wt&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Pt,re,bt.data)):a.texImage3D(o.TEXTURE_3D,0,Zt,bt.width,bt.height,bt.depth,0,Pt,re,bt.data);else if(T.isFramebufferTexture){if(St)if(H)a.texStorage2D(o.TEXTURE_2D,Gt,Zt,bt.width,bt.height);else{let Mt=bt.width,gt=bt.height;for(let Wt=0;Wt<Gt;Wt++)a.texImage2D(o.TEXTURE_2D,Wt,Zt,Mt,gt,0,Pt,re,null),Mt>>=1,gt>>=1}}else if(ee.length>0){if(H&&St){const Mt=Fe(ee[0]);a.texStorage2D(o.TEXTURE_2D,Gt,Zt,Mt.width,Mt.height)}for(let Mt=0,gt=ee.length;Mt<gt;Mt++)zt=ee[Mt],H?wt&&a.texSubImage2D(o.TEXTURE_2D,Mt,0,0,Pt,re,zt):a.texImage2D(o.TEXTURE_2D,Mt,Zt,Pt,re,zt);T.generateMipmaps=!1}else if(H){if(St){const Mt=Fe(bt);a.texStorage2D(o.TEXTURE_2D,Gt,Zt,Mt.width,Mt.height)}wt&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,re,bt)}else a.texImage2D(o.TEXTURE_2D,0,Zt,Pt,re,bt);y(T)&&S(dt),Ft.__version=ft.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function $(N,T,tt){if(T.image.length!==6)return;const dt=ye(N,T),yt=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+tt);const ft=s.get(yt);if(yt.version!==ft.__version||dt===!0){a.activeTexture(o.TEXTURE0+tt);const Ft=Ie.getPrimaries(Ie.workingColorSpace),Ct=T.colorSpace===Ua?null:Ie.getPrimaries(T.colorSpace),qt=T.colorSpace===Ua||Ft===Ct?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);const Qt=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,Pt=[];for(let gt=0;gt<6;gt++)!Qt&&!bt?Pt[gt]=C(T.image[gt],!0,u.maxCubemapSize):Pt[gt]=bt?T.image[gt].image:T.image[gt],Pt[gt]=ke(T,Pt[gt]);const re=Pt[0],Zt=f.convert(T.format,T.colorSpace),zt=f.convert(T.type),ee=O(T.internalFormat,Zt,zt,T.colorSpace),H=T.isVideoTexture!==!0,St=ft.__version===void 0||dt===!0,wt=yt.dataReady;let Gt=V(T,re);oe(o.TEXTURE_CUBE_MAP,T);let Mt;if(Qt){H&&St&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ee,re.width,re.height);for(let gt=0;gt<6;gt++){Mt=Pt[gt].mipmaps;for(let Wt=0;Wt<Mt.length;Wt++){const ue=Mt[Wt];T.format!==Xi?Zt!==null?H?wt&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,ue.width,ue.height,Zt,ue.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,ee,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,ue.width,ue.height,Zt,zt,ue.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,ee,ue.width,ue.height,0,Zt,zt,ue.data)}}}else{if(Mt=T.mipmaps,H&&St){Mt.length>0&&Gt++;const gt=Fe(Pt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ee,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(bt){H?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Pt[gt].width,Pt[gt].height,Zt,zt,Pt[gt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,Pt[gt].width,Pt[gt].height,0,Zt,zt,Pt[gt].data);for(let Wt=0;Wt<Mt.length;Wt++){const Le=Mt[Wt].image[gt].image;H?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,Le.width,Le.height,Zt,zt,Le.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,ee,Le.width,Le.height,0,Zt,zt,Le.data)}}else{H?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Zt,zt,Pt[gt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,Zt,zt,Pt[gt]);for(let Wt=0;Wt<Mt.length;Wt++){const ue=Mt[Wt];H?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,Zt,zt,ue.image[gt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,ee,Zt,zt,ue.image[gt])}}}y(T)&&S(o.TEXTURE_CUBE_MAP),ft.__version=yt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function xt(N,T,tt,dt,yt,ft){const Ft=f.convert(tt.format,tt.colorSpace),Ct=f.convert(tt.type),qt=O(tt.internalFormat,Ft,Ct,tt.colorSpace),Qt=s.get(T),bt=s.get(tt);if(bt.__renderTarget=T,!Qt.__hasExternalTextures){const Pt=Math.max(1,T.width>>ft),re=Math.max(1,T.height>>ft);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?a.texImage3D(yt,ft,qt,Pt,re,T.depth,0,Ft,Ct,null):a.texImage2D(yt,ft,qt,Pt,re,0,Ft,Ct,null)}a.bindFramebuffer(o.FRAMEBUFFER,N),Vt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,dt,yt,bt.__webglTexture,0,ae(T)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,dt,yt,bt.__webglTexture,ft),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Lt(N,T,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,N),T.depthBuffer){const dt=T.depthTexture,yt=dt&&dt.isDepthTexture?dt.type:null,ft=U(T.stencilBuffer,yt),Ft=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=ae(T);Vt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ct,ft,T.width,T.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ct,ft,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ft,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ft,o.RENDERBUFFER,N)}else{const dt=T.textures;for(let yt=0;yt<dt.length;yt++){const ft=dt[yt],Ft=f.convert(ft.format,ft.colorSpace),Ct=f.convert(ft.type),qt=O(ft.internalFormat,Ft,Ct,ft.colorSpace),Qt=ae(T);tt&&Vt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Qt,qt,T.width,T.height):Vt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Qt,qt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,qt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const dt=s.get(T.depthTexture);dt.__renderTarget=T,(!dt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),st(T.depthTexture,0);const yt=dt.__webglTexture,ft=ae(T);if(T.depthTexture.format===gl)Vt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(T.depthTexture.format===_l)Vt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Tt(N){const T=s.get(N),tt=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const dt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),dt){const yt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,dt.removeEventListener("dispose",yt)};dt.addEventListener("dispose",yt),T.__depthDisposeCallback=yt}T.__boundDepthTexture=dt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");const dt=N.texture.mipmaps;dt&&dt.length>0?Rt(T.__webglFramebuffer[0],N):Rt(T.__webglFramebuffer,N)}else if(tt){T.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[dt]),T.__webglDepthbuffer[dt]===void 0)T.__webglDepthbuffer[dt]=o.createRenderbuffer(),Lt(T.__webglDepthbuffer[dt],N,!1);else{const yt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[dt];o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,ft)}}else{const dt=N.texture.mipmaps;if(dt&&dt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Lt(T.__webglDepthbuffer,N,!1);else{const yt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,ft)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function kt(N,T,tt){const dt=s.get(N);T!==void 0&&xt(dt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&Tt(N)}function R(N){const T=N.texture,tt=s.get(N),dt=s.get(T);N.addEventListener("dispose",z);const yt=N.textures,ft=N.isWebGLCubeRenderTarget===!0,Ft=yt.length>1;if(Ft||(dt.__webglTexture===void 0&&(dt.__webglTexture=o.createTexture()),dt.__version=T.version,d.memory.textures++),ft){tt.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer[Ct]=[];for(let qt=0;qt<T.mipmaps.length;qt++)tt.__webglFramebuffer[Ct][qt]=o.createFramebuffer()}else tt.__webglFramebuffer[Ct]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Ct=0;Ct<T.mipmaps.length;Ct++)tt.__webglFramebuffer[Ct]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(Ft)for(let Ct=0,qt=yt.length;Ct<qt;Ct++){const Qt=s.get(yt[Ct]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=o.createTexture(),d.memory.textures++)}if(N.samples>0&&Vt(N)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Ct=0;Ct<yt.length;Ct++){const qt=yt[Ct];tt.__webglColorRenderbuffer[Ct]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[Ct]);const Qt=f.convert(qt.format,qt.colorSpace),bt=f.convert(qt.type),Pt=O(qt.internalFormat,Qt,bt,qt.colorSpace,N.isXRRenderTarget===!0),re=ae(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,re,Pt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.RENDERBUFFER,tt.__webglColorRenderbuffer[Ct])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),Lt(tt.__webglDepthRenderbuffer,N,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ft){a.bindTexture(o.TEXTURE_CUBE_MAP,dt.__webglTexture),oe(o.TEXTURE_CUBE_MAP,T);for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let qt=0;qt<T.mipmaps.length;qt++)xt(tt.__webglFramebuffer[Ct][qt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,qt);else xt(tt.__webglFramebuffer[Ct],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);y(T)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Ft){for(let Ct=0,qt=yt.length;Ct<qt;Ct++){const Qt=yt[Ct],bt=s.get(Qt);let Pt=o.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Pt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Pt,bt.__webglTexture),oe(Pt,Qt),xt(tt.__webglFramebuffer,N,Qt,o.COLOR_ATTACHMENT0+Ct,Pt,0),y(Qt)&&S(Pt)}a.unbindTexture()}else{let Ct=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ct=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ct,dt.__webglTexture),oe(Ct,T),T.mipmaps&&T.mipmaps.length>0)for(let qt=0;qt<T.mipmaps.length;qt++)xt(tt.__webglFramebuffer[qt],N,T,o.COLOR_ATTACHMENT0,Ct,qt);else xt(tt.__webglFramebuffer,N,T,o.COLOR_ATTACHMENT0,Ct,0);y(T)&&S(Ct),a.unbindTexture()}N.depthBuffer&&Tt(N)}function Be(N){const T=N.textures;for(let tt=0,dt=T.length;tt<dt;tt++){const yt=T[tt];if(y(yt)){const ft=P(N),Ft=s.get(yt).__webglTexture;a.bindTexture(ft,Ft),S(ft),a.unbindTexture()}}}const le=[],$t=[];function Nt(N){if(N.samples>0){if(Vt(N)===!1){const T=N.textures,tt=N.width,dt=N.height;let yt=o.COLOR_BUFFER_BIT;const ft=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ft=s.get(N),Ct=T.length>1;if(Ct)for(let Qt=0;Qt<T.length;Qt++)a.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);const qt=N.texture.mipmaps;qt&&qt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Qt=0;Qt<T.length;Qt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Ct){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ft.__webglColorRenderbuffer[Qt]);const bt=s.get(T[Qt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,bt,0)}o.blitFramebuffer(0,0,tt,dt,0,0,tt,dt,yt,o.NEAREST),_===!0&&(le.length=0,$t.length=0,le.push(o.COLOR_ATTACHMENT0+Qt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(le.push(ft),$t.push(ft),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,$t)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,le))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ct)for(let Qt=0;Qt<T.length;Qt++){a.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.RENDERBUFFER,Ft.__webglColorRenderbuffer[Qt]);const bt=s.get(T[Qt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Ft.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.TEXTURE_2D,bt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&_){const T=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function ae(N){return Math.min(u.maxSamples,N.samples)}function Vt(N){const T=s.get(N);return N.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(N){const T=d.render.frame;v.get(N)!==T&&(v.set(N,T),N.update())}function ke(N,T){const tt=N.colorSpace,dt=N.format,yt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||tt!==lo&&tt!==Ua&&(Ie.getTransfer(tt)===Je?(dt!==Xi||yt!==za)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),T}function Fe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=lt,this.resetTextureUnits=nt,this.setTexture2D=st,this.setTexture2DArray=Y,this.setTexture3D=at,this.setTextureCube=Z,this.rebindTextures=kt,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Vt}function IR(o,n){function a(s,u=Ua){let f;const d=Ie.getTransfer(u);if(s===za)return o.UNSIGNED_BYTE;if(s===Ap)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Rp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===iS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===aS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===eS)return o.BYTE;if(s===nS)return o.SHORT;if(s===pl)return o.UNSIGNED_SHORT;if(s===bp)return o.INT;if(s===Jr)return o.UNSIGNED_INT;if(s===Na)return o.FLOAT;if(s===xl)return o.HALF_FLOAT;if(s===rS)return o.ALPHA;if(s===sS)return o.RGB;if(s===Xi)return o.RGBA;if(s===gl)return o.DEPTH_COMPONENT;if(s===_l)return o.DEPTH_STENCIL;if(s===oS)return o.RED;if(s===Cp)return o.RED_INTEGER;if(s===lS)return o.RG;if(s===wp)return o.RG_INTEGER;if(s===Dp)return o.RGBA_INTEGER;if(s===dc||s===hc||s===pc||s===mc)if(d===Je)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===dc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===hc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===pc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===mc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===dc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===hc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===pc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===mc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===qh||s===Wh||s===jh||s===Zh)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===qh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Wh)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===jh)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Zh)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Kh||s===Qh||s===Jh)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Kh||s===Qh)return d===Je?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Jh)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===$h||s===tp||s===ep||s===np||s===ip||s===ap||s===rp||s===sp||s===op||s===lp||s===up||s===cp||s===fp||s===dp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===$h)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===tp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ep)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===np)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ip)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ap)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===rp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===sp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===op)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===lp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===up)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===cp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===fp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===dp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===hp||s===pp||s===mp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===hp)return d===Je?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===pp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===mp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===gp||s===_p||s===vp||s===Sp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===gp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===_p)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===vp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Sp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ml?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const BR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FR=`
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

}`;class HR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new MS(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new oa({vertexShader:BR,fragmentShader:FR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new ki(new ho(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class VR extends co{constructor(n,a){super();const s=this;let u=null,f=1,d=null,h="local-floor",_=1,m=null,v=null,p=null,x=null,M=null,b=null;const C=typeof XRWebGLBinding<"u",y=new HR,S={},P=a.getContextAttributes();let O=null,U=null;const V=[],G=[],z=new Xe;let k=null;const D=new Ui;D.viewport=new mn;const w=new Ui;w.viewport=new mn;const I=[D,w],nt=new oT;let lt=null,_t=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let $=V[K];return $===void 0&&($=new Mh,V[K]=$),$.getTargetRaySpace()},this.getControllerGrip=function(K){let $=V[K];return $===void 0&&($=new Mh,V[K]=$),$.getGripSpace()},this.getHand=function(K){let $=V[K];return $===void 0&&($=new Mh,V[K]=$),$.getHandSpace()};function st(K){const $=G.indexOf(K.inputSource);if($===-1)return;const xt=V[$];xt!==void 0&&(xt.update(K.inputSource,K.frame,m||d),xt.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){u.removeEventListener("select",st),u.removeEventListener("selectstart",st),u.removeEventListener("selectend",st),u.removeEventListener("squeeze",st),u.removeEventListener("squeezestart",st),u.removeEventListener("squeezeend",st),u.removeEventListener("end",Y),u.removeEventListener("inputsourceschange",at);for(let K=0;K<V.length;K++){const $=G[K];$!==null&&(G[K]=null,V[K].disconnect($))}lt=null,_t=null,y.reset();for(const K in S)delete S[K];n.setRenderTarget(O),M=null,x=null,p=null,u=null,U=null,ct.stop(),s.isPresenting=!1,n.setPixelRatio(k),n.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){f=K,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){h=K,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(K){m=K},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return p===null&&C&&(p=new XRWebGLBinding(u,a)),p},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(K){if(u=K,u!==null){if(O=n.getRenderTarget(),u.addEventListener("select",st),u.addEventListener("selectstart",st),u.addEventListener("selectend",st),u.addEventListener("squeeze",st),u.addEventListener("squeezestart",st),u.addEventListener("squeezeend",st),u.addEventListener("end",Y),u.addEventListener("inputsourceschange",at),P.xrCompatible!==!0&&await a.makeXRCompatible(),k=n.getPixelRatio(),n.getSize(z),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Lt=null,Rt=null;P.depth&&(Rt=P.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,xt=P.stencil?_l:gl,Lt=P.stencil?ml:Jr);const Tt={colorFormat:a.RGBA8,depthFormat:Rt,scaleFactor:f};p=this.getBinding(),x=p.createProjectionLayer(Tt),u.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),U=new Sr(x.textureWidth,x.textureHeight,{format:Xi,type:za,depthTexture:new yS(x.textureWidth,x.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:P.stencil,colorSpace:n.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const xt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,xt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new Sr(M.framebufferWidth,M.framebufferHeight,{format:Xi,type:za,colorSpace:n.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(_),m=null,d=await u.requestReferenceSpace(h),ct.setContext(u),ct.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function at(K){for(let $=0;$<K.removed.length;$++){const xt=K.removed[$],Lt=G.indexOf(xt);Lt>=0&&(G[Lt]=null,V[Lt].disconnect(xt))}for(let $=0;$<K.added.length;$++){const xt=K.added[$];let Lt=G.indexOf(xt);if(Lt===-1){for(let Tt=0;Tt<V.length;Tt++)if(Tt>=G.length){G.push(xt),Lt=Tt;break}else if(G[Tt]===null){G[Tt]=xt,Lt=Tt;break}if(Lt===-1)break}const Rt=V[Lt];Rt&&Rt.connect(xt)}}const Z=new ut,vt=new ut;function Et(K,$,xt){Z.setFromMatrixPosition($.matrixWorld),vt.setFromMatrixPosition(xt.matrixWorld);const Lt=Z.distanceTo(vt),Rt=$.projectionMatrix.elements,Tt=xt.projectionMatrix.elements,kt=Rt[14]/(Rt[10]-1),R=Rt[14]/(Rt[10]+1),Be=(Rt[9]+1)/Rt[5],le=(Rt[9]-1)/Rt[5],$t=(Rt[8]-1)/Rt[0],Nt=(Tt[8]+1)/Tt[0],ae=kt*$t,Vt=kt*Nt,fe=Lt/(-$t+Nt),ke=fe*-$t;if($.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ke),K.translateZ(fe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Rt[10]===-1)K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Fe=kt+fe,N=R+fe,T=ae-ke,tt=Vt+(Lt-ke),dt=Be*R/N*Fe,yt=le*R/N*Fe;K.projectionMatrix.makePerspective(T,tt,dt,yt,Fe,N),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Xt(K,$){$===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices($.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(u===null)return;let $=K.near,xt=K.far;y.texture!==null&&(y.depthNear>0&&($=y.depthNear),y.depthFar>0&&(xt=y.depthFar)),nt.near=w.near=D.near=$,nt.far=w.far=D.far=xt,(lt!==nt.near||_t!==nt.far)&&(u.updateRenderState({depthNear:nt.near,depthFar:nt.far}),lt=nt.near,_t=nt.far),nt.layers.mask=K.layers.mask|6,D.layers.mask=nt.layers.mask&3,w.layers.mask=nt.layers.mask&5;const Lt=K.parent,Rt=nt.cameras;Xt(nt,Lt);for(let Tt=0;Tt<Rt.length;Tt++)Xt(Rt[Tt],Lt);Rt.length===2?Et(nt,D,w):nt.projectionMatrix.copy(D.projectionMatrix),oe(K,nt,Lt)};function oe(K,$,xt){xt===null?K.matrix.copy($.matrixWorld):(K.matrix.copy(xt.matrixWorld),K.matrix.invert(),K.matrix.multiply($.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=vl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return nt},this.getFoveation=function(){if(!(x===null&&M===null))return _},this.setFoveation=function(K){_=K,x!==null&&(x.fixedFoveation=K),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(nt)},this.getCameraTexture=function(K){return S[K]};let ye=null;function B(K,$){if(v=$.getViewerPose(m||d),b=$,v!==null){const xt=v.views;M!==null&&(n.setRenderTargetFramebuffer(U,M.framebuffer),n.setRenderTarget(U));let Lt=!1;xt.length!==nt.cameras.length&&(nt.cameras.length=0,Lt=!0);for(let R=0;R<xt.length;R++){const Be=xt[R];let le=null;if(M!==null)le=M.getViewport(Be);else{const Nt=p.getViewSubImage(x,Be);le=Nt.viewport,R===0&&(n.setRenderTargetTextures(U,Nt.colorTexture,Nt.depthStencilTexture),n.setRenderTarget(U))}let $t=I[R];$t===void 0&&($t=new Ui,$t.layers.enable(R),$t.viewport=new mn,I[R]=$t),$t.matrix.fromArray(Be.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Be.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(le.x,le.y,le.width,le.height),R===0&&(nt.matrix.copy($t.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale)),Lt===!0&&nt.cameras.push($t)}const Rt=u.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&C){p=s.getBinding();const R=p.getDepthInformation(xt[0]);R&&R.isValid&&R.texture&&y.init(R,u.renderState)}if(Rt&&Rt.includes("camera-access")&&C){n.state.unbindTexture(),p=s.getBinding();for(let R=0;R<xt.length;R++){const Be=xt[R].camera;if(Be){let le=S[Be];le||(le=new MS,S[Be]=le);const $t=p.getCameraImage(Be);le.sourceTexture=$t}}}}for(let xt=0;xt<V.length;xt++){const Lt=G[xt],Rt=V[xt];Lt!==null&&Rt!==void 0&&Rt.update(Lt,$,m||d)}ye&&ye(K,$),$.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:$}),b=null}const ct=new ES;ct.setAnimationLoop(B),this.setAnimationLoop=function(K){ye=K},this.dispose=function(){}}}const Yr=new Pa,GR=new Tn;function XR(o,n){function a(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,_S(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,P,O,U){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),p(y,S)):S.isMeshPhongMaterial?(f(y,S),v(y,S)):S.isMeshStandardMaterial?(f(y,S),x(y,S),S.isMeshPhysicalMaterial&&M(y,S,U)):S.isMeshMatcapMaterial?(f(y,S),b(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),C(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(d(y,S),S.isLineDashedMaterial&&h(y,S)):S.isPointsMaterial?_(y,S,P,O):S.isSpriteMaterial?m(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,a(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===ai&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,a(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===ai&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,a(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,a(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const P=n.get(S),O=P.envMap,U=P.envMapRotation;O&&(y.envMap.value=O,Yr.copy(U),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),y.envMapRotation.value.setFromMatrix4(GR.makeRotationFromEuler(Yr)),y.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,y.aoMapTransform))}function d(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform))}function h(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function _(y,S,P,O){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*P,y.scale.value=O*.5,S.map&&(y.map.value=S.map,a(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function m(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function p(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,P){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ai&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,S){S.matcap&&(y.matcap.value=S.matcap)}function C(y,S){const P=n.get(S).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function kR(o,n,a,s){let u={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function _(P,O){const U=O.program;s.uniformBlockBinding(P,U)}function m(P,O){let U=u[P.id];U===void 0&&(b(P),U=v(P),u[P.id]=U,P.addEventListener("dispose",y));const V=O.program;s.updateUBOMapping(P,V);const G=n.render.frame;f[P.id]!==G&&(x(P),f[P.id]=G)}function v(P){const O=p();P.__bindingPointIndex=O;const U=o.createBuffer(),V=P.__size,G=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,V,G),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,U),U}function p(){for(let P=0;P<h;P++)if(d.indexOf(P)===-1)return d.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(P){const O=u[P.id],U=P.uniforms,V=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let G=0,z=U.length;G<z;G++){const k=Array.isArray(U[G])?U[G]:[U[G]];for(let D=0,w=k.length;D<w;D++){const I=k[D];if(M(I,G,D,V)===!0){const nt=I.__offset,lt=Array.isArray(I.value)?I.value:[I.value];let _t=0;for(let st=0;st<lt.length;st++){const Y=lt[st],at=C(Y);typeof Y=="number"||typeof Y=="boolean"?(I.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,nt+_t,I.__data)):Y.isMatrix3?(I.__data[0]=Y.elements[0],I.__data[1]=Y.elements[1],I.__data[2]=Y.elements[2],I.__data[3]=0,I.__data[4]=Y.elements[3],I.__data[5]=Y.elements[4],I.__data[6]=Y.elements[5],I.__data[7]=0,I.__data[8]=Y.elements[6],I.__data[9]=Y.elements[7],I.__data[10]=Y.elements[8],I.__data[11]=0):(Y.toArray(I.__data,_t),_t+=at.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,nt,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(P,O,U,V){const G=P.value,z=O+"_"+U;if(V[z]===void 0)return typeof G=="number"||typeof G=="boolean"?V[z]=G:V[z]=G.clone(),!0;{const k=V[z];if(typeof G=="number"||typeof G=="boolean"){if(k!==G)return V[z]=G,!0}else if(k.equals(G)===!1)return k.copy(G),!0}return!1}function b(P){const O=P.uniforms;let U=0;const V=16;for(let z=0,k=O.length;z<k;z++){const D=Array.isArray(O[z])?O[z]:[O[z]];for(let w=0,I=D.length;w<I;w++){const nt=D[w],lt=Array.isArray(nt.value)?nt.value:[nt.value];for(let _t=0,st=lt.length;_t<st;_t++){const Y=lt[_t],at=C(Y),Z=U%V,vt=Z%at.boundary,Et=Z+vt;U+=vt,Et!==0&&V-Et<at.storage&&(U+=V-Et),nt.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),nt.__offset=U,U+=at.storage}}}const G=U%V;return G>0&&(U+=V-G),P.__size=U,P.__cache={},this}function C(P){const O={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(O.boundary=4,O.storage=4):P.isVector2?(O.boundary=8,O.storage=8):P.isVector3||P.isColor?(O.boundary=16,O.storage=12):P.isVector4?(O.boundary=16,O.storage=16):P.isMatrix3?(O.boundary=48,O.storage=48):P.isMatrix4?(O.boundary=64,O.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),O}function y(P){const O=P.target;O.removeEventListener("dispose",y);const U=d.indexOf(O.__bindingPointIndex);d.splice(U,1),o.deleteBuffer(u[O.id]),delete u[O.id],delete f[O.id]}function S(){for(const P in u)o.deleteBuffer(u[P]);d=[],u={},f={}}return{bind:_,update:m,dispose:S}}class YR{constructor(n={}){const{canvas:a=AE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:_=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:x=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const b=new Uint32Array(4),C=new Int32Array(4);let y=null,S=null;const P=[],O=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=La,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let V=!1;this._outputColorSpace=Di;let G=0,z=0,k=null,D=-1,w=null;const I=new mn,nt=new mn;let lt=null;const _t=new $e(0);let st=0,Y=a.width,at=a.height,Z=1,vt=null,Et=null;const Xt=new mn(0,0,Y,at),oe=new mn(0,0,Y,at);let ye=!1;const B=new xS;let ct=!1,K=!1;const $=new Tn,xt=new ut,Lt=new mn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function kt(){return k===null?Z:1}let R=s;function Be(A,q){return a.getContext(A,q)}try{const A={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:_,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Tp}`),a.addEventListener("webglcontextlost",wt,!1),a.addEventListener("webglcontextrestored",Gt,!1),a.addEventListener("webglcontextcreationerror",Mt,!1),R===null){const q="webgl2";if(R=Be(q,A),R===null)throw Be(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let le,$t,Nt,ae,Vt,fe,ke,Fe,N,T,tt,dt,yt,ft,Ft,Ct,qt,Qt,bt,Pt,re,Zt,zt,ee;function H(){le=new eA(R),le.init(),Zt=new IR(R,le),$t=new jb(R,le,n,Zt),Nt=new zR(R,le),$t.reversedDepthBuffer&&x&&Nt.buffers.depth.setReversed(!0),ae=new aA(R),Vt=new MR,fe=new PR(R,le,Nt,Vt,$t,Zt,ae),ke=new Kb(U),Fe=new tA(U),N=new cT(R),zt=new qb(R,N),T=new nA(R,N,ae,zt),tt=new sA(R,T,N,ae),bt=new rA(R,$t,fe),Ct=new Zb(Vt),dt=new yR(U,ke,Fe,le,$t,zt,Ct),yt=new XR(U,Vt),ft=new TR,Ft=new DR(le),Qt=new Yb(U,ke,Fe,Nt,tt,M,_),qt=new LR(U,tt,$t),ee=new kR(R,ae,$t,Nt),Pt=new Wb(R,le,ae),re=new iA(R,le,ae),ae.programs=dt.programs,U.capabilities=$t,U.extensions=le,U.properties=Vt,U.renderLists=ft,U.shadowMap=qt,U.state=Nt,U.info=ae}H();const St=new VR(U,R);this.xr=St,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const A=le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(Y,at,!1))},this.getSize=function(A){return A.set(Y,at)},this.setSize=function(A,q,ot=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,at=q,a.width=Math.floor(A*Z),a.height=Math.floor(q*Z),ot===!0&&(a.style.width=A+"px",a.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(Y*Z,at*Z).floor()},this.setDrawingBufferSize=function(A,q,ot){Y=A,at=q,Z=ot,a.width=Math.floor(A*ot),a.height=Math.floor(q*ot),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(Xt)},this.setViewport=function(A,q,ot,rt){A.isVector4?Xt.set(A.x,A.y,A.z,A.w):Xt.set(A,q,ot,rt),Nt.viewport(I.copy(Xt).multiplyScalar(Z).round())},this.getScissor=function(A){return A.copy(oe)},this.setScissor=function(A,q,ot,rt){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,q,ot,rt),Nt.scissor(nt.copy(oe).multiplyScalar(Z).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(A){Nt.setScissorTest(ye=A)},this.setOpaqueSort=function(A){vt=A},this.setTransparentSort=function(A){Et=A},this.getClearColor=function(A){return A.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,ot=!0){let rt=0;if(A){let Q=!1;if(k!==null){const At=k.texture.format;Q=At===Dp||At===wp||At===Cp}if(Q){const At=k.texture.type,It=At===za||At===Jr||At===pl||At===ml||At===Ap||At===Rp,Ht=Qt.getClearColor(),Ut=Qt.getClearAlpha(),jt=Ht.r,ie=Ht.g,te=Ht.b;It?(b[0]=jt,b[1]=ie,b[2]=te,b[3]=Ut,R.clearBufferuiv(R.COLOR,0,b)):(C[0]=jt,C[1]=ie,C[2]=te,C[3]=Ut,R.clearBufferiv(R.COLOR,0,C))}else rt|=R.COLOR_BUFFER_BIT}q&&(rt|=R.DEPTH_BUFFER_BIT),ot&&(rt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",wt,!1),a.removeEventListener("webglcontextrestored",Gt,!1),a.removeEventListener("webglcontextcreationerror",Mt,!1),Qt.dispose(),ft.dispose(),Ft.dispose(),Vt.dispose(),ke.dispose(),Fe.dispose(),tt.dispose(),zt.dispose(),ee.dispose(),dt.dispose(),St.dispose(),St.removeEventListener("sessionstart",Dt),St.removeEventListener("sessionend",se),pe.stop()};function wt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const A=ae.autoReset,q=qt.enabled,ot=qt.autoUpdate,rt=qt.needsUpdate,Q=qt.type;H(),ae.autoReset=A,qt.enabled=q,qt.autoUpdate=ot,qt.needsUpdate=rt,qt.type=Q}function Mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function gt(A){const q=A.target;q.removeEventListener("dispose",gt),Wt(q)}function Wt(A){ue(A),Vt.remove(A)}function ue(A){const q=Vt.get(A).programs;q!==void 0&&(q.forEach(function(ot){dt.releaseProgram(ot)}),A.isShaderMaterial&&dt.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,ot,rt,Q,At){q===null&&(q=Rt);const It=Q.isMesh&&Q.matrixWorld.determinant()<0,Ht=Ni(A,q,ot,rt,Q);Nt.setMaterial(rt,It);let Ut=ot.index,jt=1;if(rt.wireframe===!0){if(Ut=T.getWireframeAttribute(ot),Ut===void 0)return;jt=2}const ie=ot.drawRange,te=ot.attributes.position;let Se=ie.start*jt,Oe=(ie.start+ie.count)*jt;At!==null&&(Se=Math.max(Se,At.start*jt),Oe=Math.min(Oe,(At.start+At.count)*jt)),Ut!==null?(Se=Math.max(Se,0),Oe=Math.min(Oe,Ut.count)):te!=null&&(Se=Math.max(Se,0),Oe=Math.min(Oe,te.count));const en=Oe-Se;if(en<0||en===1/0)return;zt.setup(Q,rt,Ht,ot,Ut);let Ne,De=Pt;if(Ut!==null&&(Ne=N.get(Ut),De=re,De.setIndex(Ne)),Q.isMesh)rt.wireframe===!0?(Nt.setLineWidth(rt.wireframeLinewidth*kt()),De.setMode(R.LINES)):De.setMode(R.TRIANGLES);else if(Q.isLine){let Jt=rt.linewidth;Jt===void 0&&(Jt=1),Nt.setLineWidth(Jt*kt()),Q.isLineSegments?De.setMode(R.LINES):Q.isLineLoop?De.setMode(R.LINE_LOOP):De.setMode(R.LINE_STRIP)}else Q.isPoints?De.setMode(R.POINTS):Q.isSprite&&De.setMode(R.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Sl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))De.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Jt=Q._multiDrawStarts,Ve=Q._multiDrawCounts,Ee=Q._multiDrawCount,An=Ut?N.get(Ut).bytesPerElement:1,si=Vt.get(rt).currentProgram.getUniforms();for(let ze=0;ze<Ee;ze++)si.setValue(R,"_gl_DrawID",ze),De.render(Jt[ze]/An,Ve[ze])}else if(Q.isInstancedMesh)De.renderInstances(Se,en,Q.count);else if(ot.isInstancedBufferGeometry){const Jt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Ve=Math.min(ot.instanceCount,Jt);De.renderInstances(Se,en,Ve)}else De.render(Se,en)};function Le(A,q,ot){A.transparent===!0&&A.side===aa&&A.forceSinglePass===!1?(A.side=ai,A.needsUpdate=!0,Ke(A,q,ot),A.side=vr,A.needsUpdate=!0,Ke(A,q,ot),A.side=aa):Ke(A,q,ot)}this.compile=function(A,q,ot=null){ot===null&&(ot=A),S=Ft.get(ot),S.init(q),O.push(S),ot.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),A!==ot&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights();const rt=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const At=Q.material;if(At)if(Array.isArray(At))for(let It=0;It<At.length;It++){const Ht=At[It];Le(Ht,ot,Q),rt.add(Ht)}else Le(At,ot,Q),rt.add(At)}),S=O.pop(),rt},this.compileAsync=function(A,q,ot=null){const rt=this.compile(A,q,ot);return new Promise(Q=>{function At(){if(rt.forEach(function(It){Vt.get(It).currentProgram.isReady()&&rt.delete(It)}),rt.size===0){Q(A);return}setTimeout(At,10)}le.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Me=null;function mt(A){Me&&Me(A)}function Dt(){pe.stop()}function se(){pe.start()}const pe=new ES;pe.setAnimationLoop(mt),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(A){Me=A,St.setAnimationLoop(A),A===null?pe.stop():pe.start()},St.addEventListener("sessionstart",Dt),St.addEventListener("sessionend",se),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(q),q=St.getCamera()),A.isScene===!0&&A.onBeforeRender(U,A,q,k),S=Ft.get(A,O.length),S.init(q),O.push(S),$.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B.setFromProjectionMatrix($,ra,q.reversedDepth),K=this.localClippingEnabled,ct=Ct.init(this.clippingPlanes,K),y=ft.get(A,P.length),y.init(),P.push(y),St.enabled===!0&&St.isPresenting===!0){const At=U.xr.getDepthSensingMesh();At!==null&&gn(At,q,-1/0,U.sortObjects)}gn(A,q,0,U.sortObjects),y.finish(),U.sortObjects===!0&&y.sort(vt,Et),Tt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Tt&&Qt.addToRenderList(y,A),this.info.render.frame++,ct===!0&&Ct.beginShadows();const ot=S.state.shadowsArray;qt.render(ot,A,q),ct===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=y.opaque,Q=y.transmissive;if(S.setupLights(),q.isArrayCamera){const At=q.cameras;if(Q.length>0)for(let It=0,Ht=At.length;It<Ht;It++){const Ut=At[It];ve(rt,Q,A,Ut)}Tt&&Qt.render(A);for(let It=0,Ht=At.length;It<Ht;It++){const Ut=At[It];qe(y,A,Ut,Ut.viewport)}}else Q.length>0&&ve(rt,Q,A,q),Tt&&Qt.render(A),qe(y,A,q);k!==null&&z===0&&(fe.updateMultisampleRenderTarget(k),fe.updateRenderTargetMipmap(k)),A.isScene===!0&&A.onAfterRender(U,A,q),zt.resetDefaultState(),D=-1,w=null,O.pop(),O.length>0?(S=O[O.length-1],ct===!0&&Ct.setGlobalState(U.clippingPlanes,S.state.camera)):S=null,P.pop(),P.length>0?y=P[P.length-1]:y=null};function gn(A,q,ot,rt){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)ot=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||B.intersectsSprite(A)){rt&&Lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4($);const It=tt.update(A),Ht=A.material;Ht.visible&&y.push(A,It,Ht,ot,Lt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||B.intersectsObject(A))){const It=tt.update(A),Ht=A.material;if(rt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Lt.copy(A.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Lt.copy(It.boundingSphere.center)),Lt.applyMatrix4(A.matrixWorld).applyMatrix4($)),Array.isArray(Ht)){const Ut=It.groups;for(let jt=0,ie=Ut.length;jt<ie;jt++){const te=Ut[jt],Se=Ht[te.materialIndex];Se&&Se.visible&&y.push(A,It,Se,ot,Lt.z,te)}}else Ht.visible&&y.push(A,It,Ht,ot,Lt.z,null)}}const At=A.children;for(let It=0,Ht=At.length;It<Ht;It++)gn(At[It],q,ot,rt)}function qe(A,q,ot,rt){const Q=A.opaque,At=A.transmissive,It=A.transparent;S.setupLightsView(ot),ct===!0&&Ct.setGlobalState(U.clippingPlanes,ot),rt&&Nt.viewport(I.copy(rt)),Q.length>0&&un(Q,q,ot),At.length>0&&un(At,q,ot),It.length>0&&un(It,q,ot),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function ve(A,q,ot,rt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[rt.id]===void 0&&(S.state.transmissionRenderTarget[rt.id]=new Sr(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?xl:za,minFilter:gr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));const At=S.state.transmissionRenderTarget[rt.id],It=rt.viewport||I;At.setSize(It.z*U.transmissionResolutionScale,It.w*U.transmissionResolutionScale);const Ht=U.getRenderTarget(),Ut=U.getActiveCubeFace(),jt=U.getActiveMipmapLevel();U.setRenderTarget(At),U.getClearColor(_t),st=U.getClearAlpha(),st<1&&U.setClearColor(16777215,.5),U.clear(),Tt&&Qt.render(ot);const ie=U.toneMapping;U.toneMapping=La;const te=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),S.setupLightsView(rt),ct===!0&&Ct.setGlobalState(U.clippingPlanes,rt),un(A,ot,rt),fe.updateMultisampleRenderTarget(At),fe.updateRenderTargetMipmap(At),le.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Oe=0,en=q.length;Oe<en;Oe++){const Ne=q[Oe],De=Ne.object,Jt=Ne.geometry,Ve=Ne.material,Ee=Ne.group;if(Ve.side===aa&&De.layers.test(rt.layers)){const An=Ve.side;Ve.side=ai,Ve.needsUpdate=!0,tn(De,ot,rt,Jt,Ve,Ee),Ve.side=An,Ve.needsUpdate=!0,Se=!0}}Se===!0&&(fe.updateMultisampleRenderTarget(At),fe.updateRenderTargetMipmap(At))}U.setRenderTarget(Ht,Ut,jt),U.setClearColor(_t,st),te!==void 0&&(rt.viewport=te),U.toneMapping=ie}function un(A,q,ot){const rt=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,At=A.length;Q<At;Q++){const It=A[Q],Ht=It.object,Ut=It.geometry,jt=It.group;let ie=It.material;ie.allowOverride===!0&&rt!==null&&(ie=rt),Ht.layers.test(ot.layers)&&tn(Ht,q,ot,Ut,ie,jt)}}function tn(A,q,ot,rt,Q,At){A.onBeforeRender(U,q,ot,rt,Q,At),A.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(U,q,ot,rt,A,At),Q.transparent===!0&&Q.side===aa&&Q.forceSinglePass===!1?(Q.side=ai,Q.needsUpdate=!0,U.renderBufferDirect(ot,q,rt,Q,A,At),Q.side=vr,Q.needsUpdate=!0,U.renderBufferDirect(ot,q,rt,Q,A,At),Q.side=aa):U.renderBufferDirect(ot,q,rt,Q,A,At),A.onAfterRender(U,q,ot,rt,Q,At)}function Ke(A,q,ot){q.isScene!==!0&&(q=Rt);const rt=Vt.get(A),Q=S.state.lights,At=S.state.shadowsArray,It=Q.state.version,Ht=dt.getParameters(A,Q.state,At,q,ot),Ut=dt.getProgramCacheKey(Ht);let jt=rt.programs;rt.environment=A.isMeshStandardMaterial?q.environment:null,rt.fog=q.fog,rt.envMap=(A.isMeshStandardMaterial?Fe:ke).get(A.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,jt===void 0&&(A.addEventListener("dispose",gt),jt=new Map,rt.programs=jt);let ie=jt.get(Ut);if(ie!==void 0){if(rt.currentProgram===ie&&rt.lightsStateVersion===It)return bn(A,Ht),ie}else Ht.uniforms=dt.getUniforms(A),A.onBeforeCompile(Ht,U),ie=dt.acquireProgram(Ht,Ut),jt.set(Ut,ie),rt.uniforms=Ht.uniforms;const te=rt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(te.clippingPlanes=Ct.uniform),bn(A,Ht),rt.needsLights=ri(A),rt.lightsStateVersion=It,rt.needsLights&&(te.ambientLightColor.value=Q.state.ambient,te.lightProbe.value=Q.state.probe,te.directionalLights.value=Q.state.directional,te.directionalLightShadows.value=Q.state.directionalShadow,te.spotLights.value=Q.state.spot,te.spotLightShadows.value=Q.state.spotShadow,te.rectAreaLights.value=Q.state.rectArea,te.ltc_1.value=Q.state.rectAreaLTC1,te.ltc_2.value=Q.state.rectAreaLTC2,te.pointLights.value=Q.state.point,te.pointLightShadows.value=Q.state.pointShadow,te.hemisphereLights.value=Q.state.hemi,te.directionalShadowMap.value=Q.state.directionalShadowMap,te.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,te.spotShadowMap.value=Q.state.spotShadowMap,te.spotLightMatrix.value=Q.state.spotLightMatrix,te.spotLightMap.value=Q.state.spotLightMap,te.pointShadowMap.value=Q.state.pointShadowMap,te.pointShadowMatrix.value=Q.state.pointShadowMatrix),rt.currentProgram=ie,rt.uniformsList=null,ie}function He(A){if(A.uniformsList===null){const q=A.currentProgram.getUniforms();A.uniformsList=gc.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function bn(A,q){const ot=Vt.get(A);ot.outputColorSpace=q.outputColorSpace,ot.batching=q.batching,ot.batchingColor=q.batchingColor,ot.instancing=q.instancing,ot.instancingColor=q.instancingColor,ot.instancingMorph=q.instancingMorph,ot.skinning=q.skinning,ot.morphTargets=q.morphTargets,ot.morphNormals=q.morphNormals,ot.morphColors=q.morphColors,ot.morphTargetsCount=q.morphTargetsCount,ot.numClippingPlanes=q.numClippingPlanes,ot.numIntersection=q.numClipIntersection,ot.vertexAlphas=q.vertexAlphas,ot.vertexTangents=q.vertexTangents,ot.toneMapping=q.toneMapping}function Ni(A,q,ot,rt,Q){q.isScene!==!0&&(q=Rt),fe.resetTextureUnits();const At=q.fog,It=rt.isMeshStandardMaterial?q.environment:null,Ht=k===null?U.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:lo,Ut=(rt.isMeshStandardMaterial?Fe:ke).get(rt.envMap||It),jt=rt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ie=!!ot.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),te=!!ot.morphAttributes.position,Se=!!ot.morphAttributes.normal,Oe=!!ot.morphAttributes.color;let en=La;rt.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(en=U.toneMapping);const Ne=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,De=Ne!==void 0?Ne.length:0,Jt=Vt.get(rt),Ve=S.state.lights;if(ct===!0&&(K===!0||A!==w)){const dn=A===w&&rt.id===D;Ct.setState(rt,A,dn)}let Ee=!1;rt.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Ve.state.version||Jt.outputColorSpace!==Ht||Q.isBatchedMesh&&Jt.batching===!1||!Q.isBatchedMesh&&Jt.batching===!0||Q.isBatchedMesh&&Jt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Jt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Jt.instancing===!1||!Q.isInstancedMesh&&Jt.instancing===!0||Q.isSkinnedMesh&&Jt.skinning===!1||!Q.isSkinnedMesh&&Jt.skinning===!0||Q.isInstancedMesh&&Jt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Jt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Jt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Jt.instancingMorph===!1&&Q.morphTexture!==null||Jt.envMap!==Ut||rt.fog===!0&&Jt.fog!==At||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Ct.numPlanes||Jt.numIntersection!==Ct.numIntersection)||Jt.vertexAlphas!==jt||Jt.vertexTangents!==ie||Jt.morphTargets!==te||Jt.morphNormals!==Se||Jt.morphColors!==Oe||Jt.toneMapping!==en||Jt.morphTargetsCount!==De)&&(Ee=!0):(Ee=!0,Jt.__version=rt.version);let An=Jt.currentProgram;Ee===!0&&(An=Ke(rt,q,Q));let si=!1,ze=!1,Ia=!1;const an=An.getUniforms(),qn=Jt.uniforms;if(Nt.useProgram(An.program)&&(si=!0,ze=!0,Ia=!0),rt.id!==D&&(D=rt.id,ze=!0),si||w!==A){Nt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),an.setValue(R,"projectionMatrix",A.projectionMatrix),an.setValue(R,"viewMatrix",A.matrixWorldInverse);const Gn=an.map.cameraPosition;Gn!==void 0&&Gn.setValue(R,xt.setFromMatrixPosition(A.matrixWorld)),$t.logarithmicDepthBuffer&&an.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&an.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,ze=!0,Ia=!0)}if(Q.isSkinnedMesh){an.setOptional(R,Q,"bindMatrix"),an.setOptional(R,Q,"bindMatrixInverse");const dn=Q.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),an.setValue(R,"boneTexture",dn.boneTexture,fe))}Q.isBatchedMesh&&(an.setOptional(R,Q,"batchingTexture"),an.setValue(R,"batchingTexture",Q._matricesTexture,fe),an.setOptional(R,Q,"batchingIdTexture"),an.setValue(R,"batchingIdTexture",Q._indirectTexture,fe),an.setOptional(R,Q,"batchingColorTexture"),Q._colorsTexture!==null&&an.setValue(R,"batchingColorTexture",Q._colorsTexture,fe));const vn=ot.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&bt.update(Q,ot,An),(ze||Jt.receiveShadow!==Q.receiveShadow)&&(Jt.receiveShadow=Q.receiveShadow,an.setValue(R,"receiveShadow",Q.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(qn.envMap.value=Ut,qn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&q.environment!==null&&(qn.envMapIntensity.value=q.environmentIntensity),ze&&(an.setValue(R,"toneMappingExposure",U.toneMappingExposure),Jt.needsLights&&la(qn,Ia),At&&rt.fog===!0&&yt.refreshFogUniforms(qn,At),yt.refreshMaterialUniforms(qn,rt,Z,at,S.state.transmissionRenderTarget[A.id]),gc.upload(R,He(Jt),qn,fe)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(gc.upload(R,He(Jt),qn,fe),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&an.setValue(R,"center",Q.center),an.setValue(R,"modelViewMatrix",Q.modelViewMatrix),an.setValue(R,"normalMatrix",Q.normalMatrix),an.setValue(R,"modelMatrix",Q.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const dn=rt.uniformsGroups;for(let Gn=0,es=dn.length;Gn<es;Gn++){const Yi=dn[Gn];ee.update(Yi,An),ee.bind(Yi,An)}}return An}function la(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function ri(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,q,ot){const rt=Vt.get(A);rt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Vt.get(A.texture).__webglTexture=q,Vt.get(A.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ot,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){const ot=Vt.get(A);ot.__webglFramebuffer=q,ot.__useDefaultFramebuffer=q===void 0};const cn=R.createFramebuffer();this.setRenderTarget=function(A,q=0,ot=0){k=A,G=q,z=ot;let rt=!0,Q=null,At=!1,It=!1;if(A){const Ut=Vt.get(A);if(Ut.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(R.FRAMEBUFFER,null),rt=!1;else if(Ut.__webglFramebuffer===void 0)fe.setupRenderTarget(A);else if(Ut.__hasExternalTextures)fe.rebindTextures(A,Vt.get(A.texture).__webglTexture,Vt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const te=A.depthTexture;if(Ut.__boundDepthTexture!==te){if(te!==null&&Vt.has(te)&&(A.width!==te.image.width||A.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(A)}}const jt=A.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(It=!0);const ie=Vt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ie[q])?Q=ie[q][ot]:Q=ie[q],At=!0):A.samples>0&&fe.useMultisampledRTT(A)===!1?Q=Vt.get(A).__webglMultisampledFramebuffer:Array.isArray(ie)?Q=ie[ot]:Q=ie,I.copy(A.viewport),nt.copy(A.scissor),lt=A.scissorTest}else I.copy(Xt).multiplyScalar(Z).floor(),nt.copy(oe).multiplyScalar(Z).floor(),lt=ye;if(ot!==0&&(Q=cn),Nt.bindFramebuffer(R.FRAMEBUFFER,Q)&&rt&&Nt.drawBuffers(A,Q),Nt.viewport(I),Nt.scissor(nt),Nt.setScissorTest(lt),At){const Ut=Vt.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ut.__webglTexture,ot)}else if(It){const Ut=q;for(let jt=0;jt<A.textures.length;jt++){const ie=Vt.get(A.textures[jt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+jt,ie.__webglTexture,ot,Ut)}}else if(A!==null&&ot!==0){const Ut=Vt.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ut.__webglTexture,ot)}D=-1},this.readRenderTargetPixels=function(A,q,ot,rt,Q,At,It,Ht=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Ut=Ut[It]),Ut){Nt.bindFramebuffer(R.FRAMEBUFFER,Ut);try{const jt=A.textures[Ht],ie=jt.format,te=jt.type;if(!$t.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-rt&&ot>=0&&ot<=A.height-Q&&(A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ht),R.readPixels(q,ot,rt,Q,Zt.convert(ie),Zt.convert(te),At))}finally{const jt=k!==null?Vt.get(k).__webglFramebuffer:null;Nt.bindFramebuffer(R.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(A,q,ot,rt,Q,At,It,Ht=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Ut=Ut[It]),Ut)if(q>=0&&q<=A.width-rt&&ot>=0&&ot<=A.height-Q){Nt.bindFramebuffer(R.FRAMEBUFFER,Ut);const jt=A.textures[Ht],ie=jt.format,te=jt.type;if(!$t.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Se),R.bufferData(R.PIXEL_PACK_BUFFER,At.byteLength,R.STREAM_READ),A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ht),R.readPixels(q,ot,rt,Q,Zt.convert(ie),Zt.convert(te),0);const Oe=k!==null?Vt.get(k).__webglFramebuffer:null;Nt.bindFramebuffer(R.FRAMEBUFFER,Oe);const en=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await RE(R,en,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Se),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,At),R.deleteBuffer(Se),R.deleteSync(en),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,ot=0){const rt=Math.pow(2,-ot),Q=Math.floor(A.image.width*rt),At=Math.floor(A.image.height*rt),It=q!==null?q.x:0,Ht=q!==null?q.y:0;fe.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,ot,0,0,It,Ht,Q,At),Nt.unbindTexture()};const Dn=R.createFramebuffer(),ts=R.createFramebuffer();this.copyTextureToTexture=function(A,q,ot=null,rt=null,Q=0,At=null){At===null&&(Q!==0?(Sl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=Q,Q=0):At=0);let It,Ht,Ut,jt,ie,te,Se,Oe,en;const Ne=A.isCompressedTexture?A.mipmaps[At]:A.image;if(ot!==null)It=ot.max.x-ot.min.x,Ht=ot.max.y-ot.min.y,Ut=ot.isBox3?ot.max.z-ot.min.z:1,jt=ot.min.x,ie=ot.min.y,te=ot.isBox3?ot.min.z:0;else{const vn=Math.pow(2,-Q);It=Math.floor(Ne.width*vn),Ht=Math.floor(Ne.height*vn),A.isDataArrayTexture?Ut=Ne.depth:A.isData3DTexture?Ut=Math.floor(Ne.depth*vn):Ut=1,jt=0,ie=0,te=0}rt!==null?(Se=rt.x,Oe=rt.y,en=rt.z):(Se=0,Oe=0,en=0);const De=Zt.convert(q.format),Jt=Zt.convert(q.type);let Ve;q.isData3DTexture?(fe.setTexture3D(q,0),Ve=R.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(fe.setTexture2DArray(q,0),Ve=R.TEXTURE_2D_ARRAY):(fe.setTexture2D(q,0),Ve=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,q.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,q.unpackAlignment);const Ee=R.getParameter(R.UNPACK_ROW_LENGTH),An=R.getParameter(R.UNPACK_IMAGE_HEIGHT),si=R.getParameter(R.UNPACK_SKIP_PIXELS),ze=R.getParameter(R.UNPACK_SKIP_ROWS),Ia=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ne.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ne.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,jt),R.pixelStorei(R.UNPACK_SKIP_ROWS,ie),R.pixelStorei(R.UNPACK_SKIP_IMAGES,te);const an=A.isDataArrayTexture||A.isData3DTexture,qn=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){const vn=Vt.get(A),dn=Vt.get(q),Gn=Vt.get(vn.__renderTarget),es=Vt.get(dn.__renderTarget);Nt.bindFramebuffer(R.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,es.__webglFramebuffer);for(let Yi=0;Yi<Ut;Yi++)an&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Vt.get(A).__webglTexture,Q,te+Yi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Vt.get(q).__webglTexture,At,en+Yi)),R.blitFramebuffer(jt,ie,It,Ht,Se,Oe,It,Ht,R.DEPTH_BUFFER_BIT,R.NEAREST);Nt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||Vt.has(A)){const vn=Vt.get(A),dn=Vt.get(q);Nt.bindFramebuffer(R.READ_FRAMEBUFFER,Dn),Nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ts);for(let Gn=0;Gn<Ut;Gn++)an?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,vn.__webglTexture,Q,te+Gn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,vn.__webglTexture,Q),qn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,dn.__webglTexture,At,en+Gn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,dn.__webglTexture,At),Q!==0?R.blitFramebuffer(jt,ie,It,Ht,Se,Oe,It,Ht,R.COLOR_BUFFER_BIT,R.NEAREST):qn?R.copyTexSubImage3D(Ve,At,Se,Oe,en+Gn,jt,ie,It,Ht):R.copyTexSubImage2D(Ve,At,Se,Oe,jt,ie,It,Ht);Nt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else qn?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(Ve,At,Se,Oe,en,It,Ht,Ut,De,Jt,Ne.data):q.isCompressedArrayTexture?R.compressedTexSubImage3D(Ve,At,Se,Oe,en,It,Ht,Ut,De,Ne.data):R.texSubImage3D(Ve,At,Se,Oe,en,It,Ht,Ut,De,Jt,Ne):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,At,Se,Oe,It,Ht,De,Jt,Ne.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,At,Se,Oe,Ne.width,Ne.height,De,Ne.data):R.texSubImage2D(R.TEXTURE_2D,At,Se,Oe,It,Ht,De,Jt,Ne);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ee),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,An),R.pixelStorei(R.UNPACK_SKIP_PIXELS,si),R.pixelStorei(R.UNPACK_SKIP_ROWS,ze),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ia),At===0&&q.generateMipmaps&&R.generateMipmap(Ve),Nt.unbindTexture()},this.initRenderTarget=function(A){Vt.get(A).__webglFramebuffer===void 0&&fe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?fe.setTextureCube(A,0):A.isData3DTexture?fe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?fe.setTexture2DArray(A,0):fe.setTexture2D(A,0),Nt.unbindTexture()},this.resetState=function(){G=0,z=0,k=null,Nt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(n),a.unpackColorSpace=Ie._getUnpackColorSpace()}}const qR=`
  varying vec2 vUv;
  uniform vec4 region;
  void main() {
    vUv = uv;
    gl_Position = vec4(region.xy + position.xy * region.zw, 0., 1.);
  }
`,WR=`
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
`;function jR(o,n,a){const u=()=>new Sr(256,256,{depthBuffer:!1}),f=u(),d=u(),h=n.clone(),_=new ut,m=new Xe,v=new ho(2,2);function p(y,S){const P=new oa({vertexShader:qR,fragmentShader:WR,depthWrite:!1,depthTest:!1,transparent:S,premultipliedAlpha:!0,uniforms:{source:{value:y.texture},stepUV:{value:new Xe},region:{value:new mn(0,0,1,1)}}}),O=new ki(v,P);return O.frustumCulled=!1,O}const x=p(f,!1),M=p(d,!0),b=[];function C(y,S){if(S<.045){o.render(y,n);return}const{x:P,y:O}=m;_.setFromMatrixPosition(y.matrixWorld).applyMatrix4(n.matrixWorldInverse);const V=.5*O*n.projectionMatrix.elements[5]/-_.z*y.scale.x*4.25;_.applyMatrix4(n.projectionMatrix);const G=(_.x+1)*P/2-V/2,z=(1-_.y)*O/2-V/2;if(G>=P||z>=O||G+V<0||z+V<0)return;h.setViewOffset(P,O,G,z,V,V),o.setRenderTarget(f),o.clear(),o.render(y,h);const k=S/256;x.material.uniforms.stepUV.value.set(k,0),o.setRenderTarget(d),o.render(x,n),M.material.uniforms.stepUV.value.set(0,k),M.material.uniforms.region.value.set(_.x,_.y,V/P,V/O),o.setRenderTarget(null),o.render(M,n)}return{render(y){o.getSize(m),n.updateMatrixWorld(),h.position.copy(n.position),h.quaternion.copy(n.quaternion),a.updateMatrixWorld(!0),b.length=0;for(const P of y)P.material.uniforms.uOpacity.value>.001&&b.push(P);b.sort((P,O)=>P.renderOrder-O.renderOrder);const S=o.autoClear;o.autoClear=!1;try{o.clear();for(const P of b)C(P,P.userData.defocus)}finally{o.setRenderTarget(null),o.autoClear=S}},dispose(){f.dispose(),d.dispose(),v.dispose(),x.material.dispose(),M.material.dispose()}}}function ZR(o,n=!1){const a=on.useRef(null),s=on.useRef(null),u=on.useRef(void 0),f=on.useRef(!1),[d,h]=on.useState(!1);function _(){var M;(M=s.current)!=null&&M.matches(":popover-open")&&s.current.hidePopover()}function m(){window.clearTimeout(u.current),_(),h(f.current)}on.useEffect(()=>{let M=window.scrollY;f.current=M>24,m();function b(){M!==window.scrollY&&(M=window.scrollY,f.current=M>24,m())}function C(O){var U;(U=a.current)!=null&&U.contains(O.target)||(f.current=!0,m())}function y(O){var U;(U=a.current)!=null&&U.contains(O.target)||m()}function S(O){var U,V,G,z;O.key!=="Escape"||O.defaultPrevented||document.querySelector("dialog[open]")||((U=s.current)!=null&&U.matches(":popover-open")||(V=a.current)!=null&&V.contains(document.activeElement)?(O.preventDefault(),m(),(z=(G=a.current)==null?void 0:G.querySelector("button"))==null||z.focus({preventScroll:!0})):m())}const P=new ResizeObserver(()=>{var O;(O=s.current)!=null&&O.matches(":popover-open")&&x(s.current)});return a.current&&P.observe(a.current),window.addEventListener("resize",m),window.addEventListener("scroll",b,{passive:!0}),n&&(window.addEventListener("wheel",C,{passive:!0,capture:!0}),window.addEventListener("touchmove",C,{passive:!0,capture:!0})),document.addEventListener("pointerdown",y),document.addEventListener("keydown",S),()=>{window.clearTimeout(u.current),P.disconnect(),window.removeEventListener("resize",m),window.removeEventListener("scroll",b),window.removeEventListener("wheel",C,!0),window.removeEventListener("touchmove",C,!0),document.removeEventListener("pointerdown",y),document.removeEventListener("keydown",S)}},[o,n]);const v={ref:a,"data-compact":d,onPointerEnter:()=>window.clearTimeout(u.current),onPointerMove(M){M.pointerType==="mouse"&&(d&&h(!1),M.target.closest(".project-links > a, .project-links > button")&&_())},onPointerLeave(M){M.pointerType==="mouse"&&(u.current=window.setTimeout(()=>{var b;(b=a.current)!=null&&b.querySelector("#chapter-menu :focus-visible, .project-links :focus-visible")||m()},200))},onBlur(M){M.relatedTarget&&!M.currentTarget.contains(M.relatedTarget)&&m()}};function p(M){return{type:"button",disabled:!M&&!f.current&&!d,popoverTarget:M&&!d?"chapter-menu":void 0,"aria-controls":M&&!d?"chapter-menu":"project-actions","aria-expanded":M&&!d?void 0:!d,onPointerEnter(b){var C,y;!d&&b.pointerType==="mouse"&&!((C=s.current)!=null&&C.matches(":popover-open"))&&((y=s.current)==null||y.showPopover())},onClick(b){var C;d?(b.preventDefault(),h(!1)):M?b.nativeEvent.pointerType==="mouse"&&((C=s.current)!=null&&C.matches(":popover-open"))&&b.preventDefault():m()}}}function x(M){if(!a.current)return;const{left:b,width:C}=a.current.getBoundingClientRect();M.style.left=b+"px",M.style.maxWidth=C+"px"}return{navProps:v,brandProps:p,menu:s,compact:d,collapse:m,alignMenu:x}}function KR(o){if(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)return;const n=document.referrer&&new URL(document.referrer);history.length>1&&n&&n.origin===location.origin&&n.pathname===new URL("../",location.href).pathname&&(o.preventDefault(),history.back())}function QR({works:o,current:n,select:a}){const{navProps:s,brandProps:u,menu:f,compact:d,collapse:h,alignMenu:_}=ZR("gallery",!0),m=on.useRef(null);return he.jsxs("nav",{...s,className:"project-nav",lang:"en","aria-label":"XING PLUS navigation",children:[he.jsxs("button",{ref:m,className:"project-name",...u(!0),children:["XING PLUS",he.jsx("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:he.jsx("path",{d:"m4.5 7.5 5.5 5.4 5.5-5.4"})})]}),he.jsx("div",{id:"chapter-menu",ref:f,popover:"auto",onBeforeToggle:v=>{v.newState==="open"&&_(v.currentTarget)},children:o.map((v,p)=>he.jsxs("button",{type:"button","aria-current":n===p||void 0,onClick:()=>{a(p),h(),m.current.focus({preventScroll:!0})},children:[he.jsx("span",{children:String(p+1).padStart(2,"0")}),v.menuTitle??v.title]},v.id))}),he.jsx("div",{className:"project-actions",id:"project-actions",inert:d,children:he.jsxs("div",{className:"project-links",children:[he.jsx("a",{href:"../#/index",children:"Index"}),he.jsx("a",{href:"../#/",children:"Court"}),he.jsx("a",{href:"../#/about#lets-talk",children:"Let’s Talk"}),he.jsxs("a",{className:"project-back",href:"../#/",onClick:KR,children:[he.jsx("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:he.jsx("path",{d:"m12.5 4-6 6 6 6"})}),"Back"]})]})})]})}const JR="_stage_19f5h_1",$R="_canvasHost_19f5h_12",tC="_bottomFade_19f5h_30",eC="_fallbackStrip_19f5h_45",nC="_fallbackCard_19f5h_56",iC="_badge_19f5h_73",aC="_light_19f5h_109",rC="_counter_19f5h_119",sC="_rail_19f5h_119",Da={stage:JR,canvasHost:$R,bottomFade:tC,fallbackStrip:eC,fallbackCard:nC,badge:iC,light:aC,counter:rC,rail:sC},Dh=o=>String(o).padStart(2,"0");function oC({works:o,current:n,select:a}){return he.jsxs(he.Fragment,{children:[!1,he.jsxs("div",{className:Da.counter,"aria-label":`第 ${n+1} 件，共 ${o.length} 件作品`,children:[he.jsx("span",{children:Dh(n+1)},n),he.jsx("i",{"aria-hidden":"true",children:"/"}),Dh(o.length)]}),o.length>1&&he.jsx("nav",{"aria-label":"切换作品",className:Da.rail,children:o.map((s,u)=>he.jsx("button",{"aria-current":u===n?"true":void 0,title:s.title,"aria-label":Dh(u+1)+" "+s.title,onClick:()=>a(u)},s.id))})]})}function Q0(o){const n=document.createElement("canvas");n.width=32,n.height=18;const a=n.getContext("2d");a.drawImage(o,0,0,32,18);const s=a.getImageData(0,0,32,18).data,u=Array.from({length:12},()=>[0,0,0,0]);for(let v=0;v<s.length;v+=4){const p=s[v],x=s[v+1],M=s[v+2],b=Math.max(p,x,M),C=b-Math.min(p,x,M);if(C<12||b<34||s[v+3]<140)continue;const y=b===p?(x-M)/C:b===x?2+(M-p)/C:4+(p-x)/C,S=u[(Math.round(y*2)+12)%12],P=C*(C/b);S[0]+=P*p,S[1]+=P*x,S[2]+=P*M,S[3]+=P}const[f,d,h,_]=u.sort((v,p)=>p[3]-v[3])[0];if(!_)return"rgb(142 151 165)";const m=Math.max(f,d,h);return"rgb("+[f,d,h].map(v=>Math.round(255*v/m)).join(" ")+")"}const CS=[{id:"work-01",title:"作品 01",imageUrl:"/images/work-01.webp"},{id:"work-02",title:"作品 02",imageUrl:"/images/work-02.webp"},{id:"work-03",title:"作品 03",imageUrl:"/images/work-03.webp"},{id:"work-04",title:"作品 04",imageUrl:"/images/work-04.webp"},{id:"work-05",title:"作品 05",imageUrl:"/images/work-05.webp"},{id:"work-06",title:"作品 06",imageUrl:"/images/work-06.webp"},{id:"work-07",title:"作品 07",imageUrl:"/images/work-07.webp"},{id:"work-08",title:"作品 08",imageUrl:"/images/work-08.webp"},{id:"work-09",title:"作品 09",imageUrl:"/images/work-09.webp"},{id:"work-10",title:"作品 10",imageUrl:"/images/work-10.webp"},{id:"work-11",title:"作品 11",imageUrl:"/images/work-11.webp"},{id:"work-12",title:"作品 12",imageUrl:"/images/work-12.webp"}],Pp=2.64,Mp=Pp*694/1180,Uh=Pp/Mp,lC=`
  uniform float uCurve;
  uniform float uVelocity;
  uniform float uBendDir;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float nx = (uv.x - 0.5) * 2.0;
    float ny = (uv.y - 0.5) * 2.0;

    // 沿圆柱弧面自然弯曲
    pos.z -= (nx * nx) * uCurve;

    // 拖拽甩动时的柔性惯性倾斜
    float vel = clamp(uVelocity, -1.6, 1.6);
    pos.y += (1.0 - nx * nx) * vel * 0.12;
    pos.z -= nx * vel * 0.14 * uBendDir;
    pos.x += ny * vel * 0.04;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,uC=`
  uniform sampler2D uTexture;
  uniform float uHasTexture;
  uniform float uTexAspect;
  uniform float uPlaneAspect;
  uniform float uOpacity;
  uniform float uBrightness;
  uniform float uBlur;
  uniform float uCornerRadius;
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

  vec3 sampleCard(vec2 uv, float blurAmt) {
    // 卡片绕到螺旋后侧露出背面时自动水平翻转 UV，避免画面与文字左右镜像
    vec2 orientedUv = gl_FrontFacing ? uv : vec2(1.0 - uv.x, uv.y);
    vec2 cUv = coverUv(orientedUv, uTexAspect, uPlaneAspect);
    if (blurAmt < 0.0008) {
      return texture2D(uTexture, clamp(cUv, 0.002, 0.998)).rgb;
    }
    vec2 dir = vec2(blurAmt, blurAmt * 0.35);
    vec3 col = vec3(0.0);
    col += texture2D(uTexture, clamp(cUv - dir * 1.6, 0.002, 0.998)).rgb * 0.15;
    col += texture2D(uTexture, clamp(cUv - dir * 0.8, 0.002, 0.998)).rgb * 0.22;
    col += texture2D(uTexture, clamp(cUv, 0.002, 0.998)).rgb * 0.26;
    col += texture2D(uTexture, clamp(cUv + dir * 0.8, 0.002, 0.998)).rgb * 0.22;
    col += texture2D(uTexture, clamp(cUv + dir * 1.6, 0.002, 0.998)).rgb * 0.15;
    return col;
  }

  void main() {
    // 宽高比感知的平滑圆角裁切（SDF + fwidth 抗锯齿）
    vec2 p = (vUv - 0.5) * vec2(uPlaneAspect, 1.0);
    vec2 halfSize = vec2(uPlaneAspect * 0.5, 0.5);
    float dist = roundedBoxSDF(p, halfSize, uCornerRadius);
    float aa = max(fwidth(dist), 0.002);
    float mask = 1.0 - smoothstep(-aa, aa, dist);
    if (mask <= 0.001) discard;

    if (uHasTexture < 0.5) discard;
    // 100% 原始 sRGB 直出，无任何色彩滤镜或暗色蒙版
    vec3 color = sampleCard(vUv, uBlur) * uBrightness;

    gl_FragColor = vec4(color, mask * uOpacity);
  }
`,_c=new Map,ul=new Map;let fc=0;function cC(o){if(_c.has(o))return Promise.resolve(_c.get(o));if(ul.has(o))return ul.get(o);const n=new Promise(a=>{const s=new Image;s.crossOrigin="anonymous",s.decoding="async";const u=()=>{_c.set(o,s),ul.delete(o),a(s)};s.onload=()=>{typeof s.decode=="function"?s.decode().then(u,u):u()},s.onerror=()=>{ul.delete(o),a(null)},s.src=o});return ul.set(o,n),n}function fC(o){const n=(o||[]).filter(s=>s==null?void 0:s.imageUrl);if(n.length===0)return[];if(n.length>=10)return n;const a=[];for(let s=0;s<Math.ceil(12/n.length)*n.length;s+=1){const u=n[s%n.length];a.push({...u,id:`${u.id||s}-${s}`})}return a}function Nh(o,n){let a=(o%n+n)%n;return a>n/2&&(a-=n),a}function dC(o){var a;const n=(a=window.matchMedia)==null?void 0:a.call(window,"(prefers-reduced-motion: reduce)");return n?(n.addEventListener("change",o),()=>n.removeEventListener("change",o)):()=>{}}function hC(){var o,n;return!!((n=(o=window.matchMedia)==null?void 0:o.call(window,"(prefers-reduced-motion: reduce)"))!=null&&n.matches)}function pC({items:o=CS,entrance:n,appearance:a,autoRotateSpeed:s=.22,radiusX:u=3.25,radiusZ:f=2.4,verticalStep:d=.74,angleStep:h=1.06,cornerRadius:_=.065,showBottomFade:m=!0,backgroundOnly:v=!1,onCardClick:p}){const x=on.useMemo(()=>fC(o),[o]),M=on.useSyncExternalStore(dC,hC,()=>!1),[b,C]=on.useState(!1),[y,S]=on.useState(!1),P=!M&&!y,O=on.useRef(null),U=on.useRef(null),[V,G]=on.useState(0),z=on.useRef(!1),k=on.useRef(null),D=on.useRef(null),w=on.useRef(p);return on.useEffect(()=>{w.current=p},[p]),on.useEffect(()=>{if(!P)return;const I=D.current,nt=O.current;if(!I||!nt||x.length===0)return;let lt;try{lt=new YR({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{queueMicrotask(()=>S(!0));return}lt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),lt.setClearColor(0,0),lt.toneMapping=La,I.appendChild(lt.domElement);const _t=new JE,st=new Ui(42,1,.1,100);st.position.set(0,0,8.2);const Y=new cl;_t.add(Y);const at=jR(lt,st,Y),Z=new ho(Pp,Mp,32,20),vt=new $E(new Uint8Array([0,0,0,0]),1,1);vt.needsUpdate=!0;const Et=Math.min(4,lt.capabilities.getMaxAnisotropy()),Xt=[vt];let oe=!1;const ye=new Map,B=(mt,Dt,se)=>{ye.has(se)||ye.set(se,Q0(Dt));const pe=new zn(Dt);pe.colorSpace=Ua,pe.minFilter=gr,pe.magFilter=_i,pe.anisotropy=Et,pe.needsUpdate=!0,Xt.push(pe);const gn=Dt.naturalWidth||Dt.width,qe=Dt.naturalHeight||Dt.height;gn&&qe&&(mt.uniforms.uTexAspect.value=gn/qe),mt.uniforms.uTexture.value=pe,mt.uniforms.uHasTexture.value=1},ct=new Map,K=x[0].video;K&&(fc=0);const $=x.map((mt,Dt)=>{const se=new oa({vertexShader:lC,fragmentShader:uC,transparent:!0,depthWrite:!1,side:aa,uniforms:{uTexture:{value:vt},uHasTexture:{value:0},uTexAspect:{value:Uh},uPlaneAspect:{value:Uh},uCurve:{value:.24},uVelocity:{value:0},uBendDir:{value:1},uOpacity:{value:0},uBrightness:{value:1},uBlur:{value:0},uCornerRadius:{value:_}}}),pe=new ki(Z,se),gn=_c.get(mt.imageUrl);if(mt.video){let qe=ct.get(mt.imageUrl);if(!qe){const ve=document.createElement("video");ve.muted=ve.playsInline=!0,ve.loop=!1,ve.preload=Dt>0?"none":"auto";const un=new iT(ve);Xt.push(un),qe={v:ve,texture:un,cards:[]},ct.set(mt.imageUrl,qe);const tn=He=>{if(!(oe||qe.cover)){ye.set(mt.imageUrl,Q0(He)),qe.cover=new zn(He),qe.cover.needsUpdate=!0,Xt.push(qe.cover),qe.aspect=He.width/He.height;for(const bn of qe.cards)bn.userData.ready=!0,bn!==ee&&Mt(bn)}},Ke=()=>{if(oe||qe.cover||!ve.videoWidth)return;const He=document.createElement("canvas");He.width=ve.videoWidth,He.height=ve.videoHeight,He.getContext("2d").drawImage(ve,0,0),tn(He)};if(mt.cover){const He=new Image;He.onload=()=>tn(He),He.onerror=()=>ve.readyState>=2?Ke():ve.addEventListener("loadeddata",Ke,{once:!0}),He.src=mt.cover}else ve.addEventListener("loadeddata",Ke,{once:!0});ve.src=mt.imageUrl}qe.cards.push(pe),pe.userData={index:Dt,reveal:0,ready:!1,entry:qe}}else gn?(B(se,gn,mt.imageUrl),pe.userData={index:Dt,reveal:1,ready:!0}):(pe.userData={index:Dt,reveal:0,ready:!1},cC(mt.imageUrl).then(qe=>{oe||!qe||(B(se,qe,mt.imageUrl),pe.userData.ready=!0)}));return Y.add(pe),pe}),xt=$.length,Lt=new lT,Rt=k.current,Tt=new ut,kt=new Xe(99,99),R={progress:v?0:fc,target:v?0:fc,velocity:0,autoResumeAt:0,dragging:!1,dragMoved:!1,pointerId:null,lastX:0,lastY:0,mouseX:0,mouseY:0,camX:0,camY:0,hoveredIndex:-1,inView:!0,disposed:!1,lastScrollY:window.scrollY},Be=()=>{const mt=Math.max(1,I.clientWidth),Dt=Math.max(1,I.clientHeight);lt.setSize(mt,Dt,!1),st.aspect=mt/Dt,st.position.z=Math.max(8.2,6.22/st.aspect),st.updateProjectionMatrix()};Be();const le=new ResizeObserver(Be);le.observe(I);const $t=new IntersectionObserver(mt=>{R.inView=mt.some(Dt=>Dt.isIntersecting)},{threshold:.02});$t.observe(nt);const Nt=(mt=2400)=>{R.autoResumeAt=performance.now()+mt},ae=mt=>{R.target=Math.round(R.target)+mt,Nt(2600)},Vt=(mt,Dt)=>{const se=I.getBoundingClientRect();if(se.width<=0||se.height<=0)return-1;kt.x=(mt-se.left)/se.width*2-1,kt.y=-((Dt-se.top)/se.height)*2+1,Lt.setFromCamera(kt,st);const pe=Lt.intersectObjects($,!1);return pe.length>0?pe[0].object.userData.index:-1},fe=mt=>{if(!(mt.button!==0&&mt.pointerType==="mouse")){R.dragging=!0,R.dragMoved=!1,R.pointerId=mt.pointerId,R.lastX=mt.clientX,R.lastY=mt.clientY,C(!0),Nt(3600);try{I.setPointerCapture(mt.pointerId)}catch{}}},ke=mt=>{const Dt=I.getBoundingClientRect();if(Dt.width>0&&Dt.height>0&&(R.mouseX=((mt.clientX-Dt.left)/Dt.width-.5)*2,R.mouseY=((mt.clientY-Dt.top)/Dt.height-.5)*2),R.dragging&&R.pointerId===mt.pointerId){const se=mt.clientX-R.lastX,pe=mt.clientY-R.lastY;R.lastX=mt.clientX,R.lastY=mt.clientY,Math.abs(se)+Math.abs(pe)>3&&(R.dragMoved=!0);const gn=-se*.0052+pe*.0024;R.target+=gn,Nt(3200);return}mt.pointerType==="mouse"&&(R.hoveredIndex=Vt(mt.clientX,mt.clientY))},Fe=mt=>{if(!R.dragging||R.pointerId!==mt.pointerId)return;const Dt=R.dragMoved;R.dragging=!1,R.pointerId=null,C(!1);try{I.releasePointerCapture(mt.pointerId)}catch{}if(!Dt){const se=Vt(mt.clientX,mt.clientY);if(se>=0){const pe=Nh(se-R.progress,xt);Math.abs(pe)>.28?(R.target=R.progress+pe,Nt(2600)):typeof w.current=="function"&&w.current(x[se],se)}}},N=()=>{kt.set(99,99),R.mouseX=0,R.mouseY=0,R.hoveredIndex=-1},T=mt=>{if(K){const Dt=Math.abs(mt.deltaY)>Math.abs(mt.deltaX)?mt.deltaY:mt.deltaX;performance.now()>=Wt&&Math.abs(Dt)>2&&ae(Math.sign(Dt)),Wt=performance.now()+180;return}Math.abs(mt.deltaX)>Math.abs(mt.deltaY)&&Math.abs(mt.deltaX)>3&&(mt.preventDefault(),R.target+=mt.deltaX*.0038,Nt(2200))},tt=()=>{const mt=window.scrollY,Dt=mt-R.lastScrollY;R.lastScrollY=mt,R.inView&&!R.dragging&&Math.abs(Dt)<220&&(R.target+=Dt*.0022)},dt=mt=>{var Dt,se;!R.inView||document.querySelector("dialog[open]")||(se=(Dt=mt.target)==null?void 0:Dt.closest)!=null&&se.call(Dt,"input, textarea, select, [contenteditable]")||(mt.key==="ArrowRight"?ae(1):mt.key==="ArrowLeft"&&ae(-1))};v||(I.addEventListener("pointerdown",fe),I.addEventListener("pointermove",ke),I.addEventListener("pointerup",Fe),I.addEventListener("pointercancel",Fe),I.addEventListener("pointerleave",N),I.addEventListener("wheel",T,{passive:!1}),window.addEventListener("scroll",tt,{passive:!0}),window.addEventListener("keydown",dt));let yt=0,ft=performance.now();const Ft=n==null?void 0:n.current;let Ct=(Ft==null?void 0:Ft.settings)||xM,qt=0,Qt=z.current?1:0,bt=null,Pt=-1,re=null,Zt=null;const zt=mt=>{st.position.x=R.camX,st.position.y=R.camY,st.lookAt(0,0,-.45);const{light:Dt,blur:se,size:pe,opacity:gn=Jv.opacity}=(a==null?void 0:a.current)||Jv;Dt!==Zt&&(nt.style.setProperty("--light-strength",Dt/100),Zt=Dt);const qe=pe/100,ve=1-Ea.smoothstep(st.aspect,.78,1.05),un=Math.min(1.6,Math.abs(R.velocity));for(let ri=0;ri<xt;ri+=1){const cn=$[ri],Dn=Nh(ri-R.progress,xt)+qt,ts=Math.abs(Dn),A=Dn*h,q=Math.exp(-(Dn*Dn)*.9),ot=Dn*d+Math.sign(Dn)*(1-q)*.24,rt=Ea.smoothstep(ts,.22,3.05),Q=ve*Math.max(0,qe-1)*3.4*q**6,At=(Math.sin(A)*u-R.camX*.13*q)*(1-Q),It=-ot-R.camY*.13*q,Ht=Math.cos(A)*f-f;cn.position.set(At,It,Ht),cn.rotation.y=A*.96,cn.rotation.z=-Math.sin(A)*.09-R.velocity*.025,cn.rotation.x=Dn*.04;const Ut=R.hoveredIndex===ri?.04:0,jt=.71+.6*q**1.5+1.31*(qe-1)*q**4+Ut*.5;cn.scale.set(jt,jt,1),cn.userData.ready&&cn.userData.reveal<1&&(cn.userData.reveal=mt>0?Math.min(1,cn.userData.reveal+mt*5.2):1);const ie=cn.userData.ready?cn.userData.reveal:0,te=1-Ea.smoothstep(ts,4.1,5.5),Se=Ea.lerp(1,gn/100,rt),Oe=te*ie*Qt*Se,en=.89+.11*q-.16*rt,Ne=.14+(1-q)*.34,De=Math.max(0,un-.35)*.008,Jt=cn.material.uniforms;cn.userData.defocus=se/100*rt,Jt.uCurve.value=Ne,Jt.uVelocity.value=R.velocity,Jt.uBendDir.value=Math.sign(Math.sin(A)||1),Jt.uOpacity.value=Oe,Jt.uBrightness.value=en,Jt.uBlur.value=Math.min(.018,De),cn.renderOrder=Math.round((Ht+10)*100)}se>0?at.render($):lt.render(_t,st);const tn=Math.round(R.progress),Ke=(tn%xt+xt)%xt,He=$[Ke],bn=Ke%o.length;bn!==Pt&&(Pt=bn,G(bn));const Ni=ye.get(x[Ke].imageUrl);Ni&&Ni!==re&&(nt.style.setProperty("--cover-light",Ni),re=Ni);let la=!1;if(z.current&&!R.dragging&&Math.abs(kt.x)<=1&&(K?ee===He:Math.abs(tn-R.progress)<.32)&&(Lt.setFromCamera(kt,st),la=Lt.intersectObject(He,!1).length>0),la){const ri=Ea.clamp(R.velocity,-1.6,1.6);Tt.set(-ri*.04,-Mp/2+ri*.12,0).applyMatrix4(He.matrixWorld).project(st);const cn=Rt.lastElementChild;cn.textContent!==x[Ke].title&&(cn.textContent=x[Ke].title);const Dn=Rt.offsetWidth/2+8;Rt.style.left=Ea.clamp((1+Tt.x)*I.clientWidth/2,Dn,I.clientWidth-Dn)+"px",Rt.style.top=(1-Tt.y)*I.clientHeight/2+"px"}Rt.dataset.visible=String(la)};let ee=null,H=!1,St=null,wt=0;const Gt=.115;function Mt(mt){const{entry:Dt}=mt.userData,se=mt.material.uniforms;se.uTexture.value=Dt.cover||vt,se.uTexAspect.value=Dt.aspect||Uh,se.uHasTexture.value=Dt.cover?1:0}function gt(mt){if(ee===mt)return;if(ee){const{v:pe}=ee.userData.entry;pe.pause(),pe.currentTime=0,Mt(ee)}if(ee=mt,H=!1,!mt)return;const{v:Dt,texture:se}=mt.userData.entry;Dt.play().then(()=>{if(oe||ee!==mt)return;{const gn=$[(mt.userData.index+1)%xt].userData.entry.v;gn.preload==="none"&&(gn.preload="auto")}const pe=mt.material.uniforms;pe.uTexture.value=se,pe.uHasTexture.value=1,pe.uTexAspect.value=Dt.videoWidth/Dt.videoHeight,mt.userData.ready=!0}).catch(()=>{ee===mt&&(H=!0,Mt(mt))})}let Wt=0,ue=0,Le=0;Ft&&(Ft.replay=()=>{Ct=Ft.settings,gt(null),St=null,z.current=!1,bt=null,ue=Le=Wt=0,R.progress=R.target=R.velocity=R.autoResumeAt=0,R.camX=R.camY=0,N()}),U.current=mt=>{const Dt=Math.round(R.progress),se=Nh(mt-Dt,o.length);!se&&z.current&&Math.round(R.target)===Dt||(z.current=!0,qt=0,Qt=1,St=null,R.target=Dt+se,Nt())};const Me=mt=>{var qe;if(R.disposed)return;yt=requestAnimationFrame(Me);const Dt=Math.min(.05,Math.max(.001,(mt-ft)/1e3));if(ft=mt,!R.inView||document.hidden){gt(null);return}if(!z.current){if(Le+=Dt,!$[0].userData.ready&&Le<1.5)return;ue+=Dt;const ve=yM(Ct),un=ve?Math.min(1,ue/ve):1,tn=1-un,Ke=K?Gt:0;if(bt===null){const la=(qe=$[0].userData.entry)==null?void 0:qe.v.duration;bt=K?2*Gt*1.45/Math.max(.5,la||4):s}const He=Ct.turns*2*Math.PI/h,bn=Math.min(He,bt*ve),Ni=He-bn;if(qt=Ke+bn*tn+Ni*tn**2*(1+.65*un),Qt=Ct.fade?Ea.smoothstep(ue,0,Ct.fade):1,z.current=un===1,!z.current){zt(Dt);return}R.progress-=Ke,qt=0,K||(R.target=R.progress+bt/5.33)}const se=R.progress;if(K)if(R.dragging)St=null,R.dragMoved&&(gt(null),R.progress+=(R.target-R.progress)*(1-Math.pow(.78,Dt*60)));else{const ve=Math.round(R.target);R.target=ve;const un=$[(ve%xt+xt)%xt];if(ee!==un){if(gt(null),(St==null?void 0:St.slot)===ve||Math.abs(ve-R.progress)>Gt+.001){(St==null?void 0:St.slot)!==ve&&(St={slot:ve,from:R.progress,elapsed:0}),St.elapsed+=Dt;const tn=Math.min(1,St.elapsed/.85);R.progress=Ea.lerp(St.from,ve-Gt,tn*tn*(3-2*tn)),tn===1&&(St=null)}else St=null;St||(wt=R.progress,gt(un))}if(ee){const{v:tn}=ee.userData.entry,Ke=tn.duration>0?Math.min(1,tn.currentTime/tn.duration):0,He=Ke+.45*Math.sin(2*Math.PI*Ke)/(2*Math.PI);R.progress=Ea.lerp(wt,ve+Gt,He),(tn.ended||tn.error||H)&&(R.target=ve+1)}}else{if(!R.dragging&&mt>=R.autoResumeAt&&s>0){const un=R.hoveredIndex>=0?s*.36:s;R.target+=Dt*un}const ve=R.dragging?.22:.085;R.progress+=(R.target-R.progress)*(1-Math.pow(1-ve,Dt*60))}const pe=(R.progress-se)/Dt;R.velocity+=(pe-R.velocity)*.16;const gn=1-Math.exp(-4.2*Dt);R.camX+=(R.mouseX*.65-R.camX)*gn,R.camY+=(-R.mouseY*.39-R.camY)*gn,zt(Dt)};return zt(0),yt=requestAnimationFrame(Me),()=>{U.current=null,Ft&&(Ft.replay=null),oe=!0,ee=null,ct.forEach(({v:mt})=>{mt.pause(),mt.removeAttribute("src"),mt.load()}),R.disposed=!0,v||(fc=R.progress),cancelAnimationFrame(yt),le.disconnect(),$t.disconnect(),v||(I.removeEventListener("pointerdown",fe),I.removeEventListener("pointermove",ke),I.removeEventListener("pointerup",Fe),I.removeEventListener("pointercancel",Fe),I.removeEventListener("pointerleave",N),I.removeEventListener("wheel",T),window.removeEventListener("scroll",tt),window.removeEventListener("keydown",dt)),at.dispose(),Z.dispose(),$.forEach(mt=>mt.material.dispose()),Xt.forEach(mt=>mt.dispose()),lt.dispose(),lt.domElement.remove()}},[a,n,x,P,s,u,f,d,h,_,v]),he.jsxs("div",{ref:O,className:Da.stage,"aria-label":"3D 螺旋作品展示",children:[he.jsx(QR,{works:o,current:P?V%o.length:null,select:I=>{var nt,lt;P?(nt=U.current)==null||nt.call(U,I):(lt=O.current.querySelectorAll("video")[I])==null||lt.scrollIntoView({block:"nearest",inline:"center"})}}),P?he.jsxs(he.Fragment,{children:[he.jsx("div",{className:Da.light,"aria-hidden":"true"}),he.jsx(oC,{works:o,current:V%o.length,select:I=>{var nt;return(nt=U.current)==null?void 0:nt.call(U,I)}}),he.jsx("div",{ref:D,className:Da.canvasHost,"data-dragging":b}),he.jsxs("div",{ref:k,className:Da.badge,children:[he.jsx("span",{children:he.jsx("img",{src:"./banner-arrow.svg",alt:""})}),he.jsx("strong",{})]}),m?he.jsx("div",{className:Da.bottomFade,"aria-hidden":"true"}):null]}):he.jsx("div",{className:Da.fallbackStrip,children:o.map(I=>he.jsx("div",{className:Da.fallbackCard,children:I.video?he.jsx("video",{src:I.imageUrl,poster:I.cover,preload:"none",controls:!0,muted:!0,playsInline:!0,style:{width:"100%"}}):he.jsx("img",{src:I.imageUrl,alt:I.title||"",loading:"lazy",decoding:"async"})},I.id))})]})}const mC={light:6,blur:22,opacity:18,size:106},gC={turns:.5,speed:1,fade:1.4},_C=[["jiajinchai","嫁金钗","Jia Jin Chai","jpg"],["nct","NCT WISH"],["and2ble","AND2BLE"],["h2h","H2H"],["popmart","泡泡玛特","POP MART"]].map(([o,n,a=n,s="png"])=>({id:o,menuTitle:a+" Collab Banner",title:n+" 联名Banner",video:!0,imageUrl:"./media/"+o+".mp4",cover:"./media/"+o+"."+s}));function vC(){const o=on.useRef(null);o.current||(o.current=mC);const n=on.useRef(null);n.current||(n.current={settings:gC});const[a,s]=on.useState(_C),[u,f]=on.useState("dark");return on.useEffect(()=>{document.documentElement.dataset.theme=u},[u]),he.jsxs("main",{className:"hero-shell",children:[!1,a&&he.jsx(pC,{appearance:o,entrance:n,items:a.length?a:CS}),he.jsx("button",{type:"button",className:"theme-toggle","aria-label":u==="dark"?"切换纯白底":"切换纯黑底",title:u==="dark"?"切换纯白底":"切换纯黑底",onClick:()=>f(d=>d==="dark"?"light":"dark"),children:he.jsxs("svg",{width:"19",height:"19",viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:[he.jsx("circle",{cx:"10",cy:"10",r:"8",stroke:"currentColor",strokeWidth:"1.4"}),he.jsx("path",{d:"M10 2a8 8 0 1 0 0 16Z",fill:"currentColor"})]})})]})}SM.createRoot(document.getElementById("root")).render(he.jsx(on.StrictMode,{children:he.jsx(vC,{})}));
