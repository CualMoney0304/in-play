(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var hh={exports:{}},ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zv;function hM(){if(Zv)return ml;Zv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return ml.Fragment=n,ml.jsx=a,ml.jsxs=a,ml}var jv;function pM(){return jv||(jv=1,hh.exports=hM()),hh.exports}var an=pM(),ph={exports:{}},pe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kv;function mM(){if(Kv)return pe;Kv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function A(I){return I===null||typeof I!="object"?null:(I=M&&I[M]||I["@@iterator"],typeof I=="function"?I:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function z(I,ft,$){this.props=I,this.context=ft,this.refs=S,this.updater=$||C}z.prototype.isReactComponent={},z.prototype.setState=function(I,ft){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ft,"setState")},z.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function P(){}P.prototype=z.prototype;function U(I,ft,$){this.props=I,this.context=ft,this.refs=S,this.updater=$||C}var X=U.prototype=new P;X.constructor=U,y(X,z.prototype),X.isPureReactComponent=!0;var F=Array.isArray;function L(){}var Z={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function R(I,ft,$){var at=$.ref;return{$$typeof:o,type:I,key:ft,ref:at!==void 0?at:null,props:$}}function k(I,ft){return R(I.type,ft,I.props)}function lt(I){return typeof I=="object"&&I!==null&&I.$$typeof===o}function dt(I){var ft={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function($){return ft[$]})}var ot=/\/+/g;function ct(I,ft){return typeof I=="object"&&I!==null&&I.key!=null?dt(""+I.key):ft.toString(36)}function q(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(L,L):(I.status="pending",I.then(function(ft){I.status==="pending"&&(I.status="fulfilled",I.value=ft)},function(ft){I.status==="pending"&&(I.status="rejected",I.reason=ft)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function st(I,ft,$,at,bt){var Ot=typeof I;(Ot==="undefined"||Ot==="boolean")&&(I=null);var At=!1;if(I===null)At=!0;else switch(Ot){case"bigint":case"string":case"number":At=!0;break;case"object":switch(I.$$typeof){case o:case n:At=!0;break;case v:return At=I._init,st(At(I._payload),ft,$,at,bt)}}if(At)return bt=bt(I),At=at===""?"."+ct(I,0):at,F(bt)?($="",At!=null&&($=At.replace(ot,"$&/")+"/"),st(bt,ft,$,"",function(O){return O})):bt!=null&&(lt(bt)&&(bt=k(bt,$+(bt.key==null||I&&I.key===bt.key?"":(""+bt.key).replace(ot,"$&/")+"/")+At)),ft.push(bt)),1;At=0;var St=at===""?".":at+":";if(F(I))for(var Ht=0;Ht<I.length;Ht++)at=I[Ht],Ot=St+ct(at,Ht),At+=st(at,ft,$,Ot,bt);else if(Ht=A(I),typeof Ht=="function")for(I=Ht.call(I),Ht=0;!(at=I.next()).done;)at=at.value,Ot=St+ct(at,Ht++),At+=st(at,ft,$,Ot,bt);else if(Ot==="object"){if(typeof I.then=="function")return st(q(I),ft,$,at,bt);throw ft=String(I),Error("Objects are not valid as a React child (found: "+(ft==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ft)+"). If you meant to render a collection of children, use an array instead.")}return At}function Y(I,ft,$){if(I==null)return I;var at=[],bt=0;return st(I,at,"","",function(Ot){return ft.call($,Ot,bt++)}),at}function Mt(I){if(I._status===-1){var ft=I._result,$=ft();$.then(function(at){(I._status===0||I._status===-1)&&(I._status=1,I._result=at,$.status===void 0&&($.status="fulfilled",$.value=at))},function(at){(I._status===0||I._status===-1)&&(I._status=2,I._result=at,$.status===void 0&&($.status="rejected",$.reason=at))}),I._status===-1&&(I._status=0,I._result=$)}if(I._status===1)return I._result.default;throw I._result}var Tt=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ft=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(ft))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)};function Xt(I){var ft=Z.T,$={};$.types=ft!==null?ft.types:null,Z.T=$;try{var at=I(),bt=Z.S;bt!==null&&bt($,at),typeof at=="object"&&at!==null&&typeof at.then=="function"&&at.then(L,Tt)}catch(Ot){Tt(Ot)}finally{ft!==null&&$.types!==null&&(ft.types=$.types),Z.T=ft}}function ue(I){var ft=Z.T;if(ft!==null){var $=ft.types;$===null?ft.types=[I]:$.indexOf(I)===-1&&$.push(I)}else Xt(ue.bind(null,I))}var we={map:Y,forEach:function(I,ft,$){Y(I,function(){ft.apply(this,arguments)},$)},count:function(I){var ft=0;return Y(I,function(){ft++}),ft},toArray:function(I){return Y(I,function(ft){return ft})||[]},only:function(I){if(!lt(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return pe.Activity=p,pe.Children=we,pe.Component=z,pe.Fragment=a,pe.Profiler=u,pe.PureComponent=U,pe.StrictMode=s,pe.Suspense=_,pe.ViewTransition=x,pe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Z,pe.__COMPILER_RUNTIME={__proto__:null,c:function(I){return Z.H.useMemoCache(I)}},pe.addTransitionType=ue,pe.cache=function(I){return function(){return I.apply(null,arguments)}},pe.cacheSignal=function(){return null},pe.cloneElement=function(I,ft,$){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var at=y({},I.props),bt=I.key;if(ft!=null)for(Ot in ft.key!==void 0&&(bt=""+ft.key),ft)!w.call(ft,Ot)||Ot==="key"||Ot==="__self"||Ot==="__source"||Ot==="ref"&&ft.ref===void 0||(at[Ot]=ft[Ot]);var Ot=arguments.length-2;if(Ot===1)at.children=$;else if(1<Ot){for(var At=Array(Ot),St=0;St<Ot;St++)At[St]=arguments[St+2];at.children=At}return R(I.type,bt,at)},pe.createContext=function(I){return I={$$typeof:d,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:f,_context:I},I},pe.createElement=function(I,ft,$){var at,bt={},Ot=null;if(ft!=null)for(at in ft.key!==void 0&&(Ot=""+ft.key),ft)w.call(ft,at)&&at!=="key"&&at!=="__self"&&at!=="__source"&&(bt[at]=ft[at]);var At=arguments.length-2;if(At===1)bt.children=$;else if(1<At){for(var St=Array(At),Ht=0;Ht<At;Ht++)St[Ht]=arguments[Ht+2];bt.children=St}if(I&&I.defaultProps)for(at in At=I.defaultProps,At)bt[at]===void 0&&(bt[at]=At[at]);return R(I,Ot,bt)},pe.createRef=function(){return{current:null}},pe.forwardRef=function(I){return{$$typeof:h,render:I}},pe.isValidElement=lt,pe.lazy=function(I){return{$$typeof:v,_payload:{_status:-1,_result:I},_init:Mt}},pe.memo=function(I,ft){return{$$typeof:g,type:I,compare:ft===void 0?null:ft}},pe.startTransition=Xt,pe.unstable_useCacheRefresh=function(){return Z.H.useCacheRefresh()},pe.use=function(I){return Z.H.use(I)},pe.useActionState=function(I,ft,$){return Z.H.useActionState(I,ft,$)},pe.useCallback=function(I,ft){return Z.H.useCallback(I,ft)},pe.useContext=function(I){return Z.H.useContext(I)},pe.useDebugValue=function(){},pe.useDeferredValue=function(I,ft){return Z.H.useDeferredValue(I,ft)},pe.useEffect=function(I,ft){return Z.H.useEffect(I,ft)},pe.useEffectEvent=function(I){return Z.H.useEffectEvent(I)},pe.useId=function(){return Z.H.useId()},pe.useImperativeHandle=function(I,ft,$){return Z.H.useImperativeHandle(I,ft,$)},pe.useInsertionEffect=function(I,ft){return Z.H.useInsertionEffect(I,ft)},pe.useLayoutEffect=function(I,ft){return Z.H.useLayoutEffect(I,ft)},pe.useMemo=function(I,ft){return Z.H.useMemo(I,ft)},pe.useOptimistic=function(I,ft){return Z.H.useOptimistic(I,ft)},pe.useReducer=function(I,ft,$){return Z.H.useReducer(I,ft,$)},pe.useRef=function(I){return Z.H.useRef(I)},pe.useState=function(I){return Z.H.useState(I)},pe.useSyncExternalStore=function(I,ft,$){return Z.H.useSyncExternalStore(I,ft,$)},pe.useTransition=function(){return Z.H.useTransition()},pe.version="19.3.1",pe}var Qv;function Bp(){return Qv||(Qv=1,ph.exports=mM()),ph.exports}var _n=Bp(),mh={exports:{}},gl={},gh={exports:{}},_h={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jv;function gM(){return Jv||(Jv=1,(function(o){function n(q,st){var Y=q.length;q.push(st);t:for(;0<Y;){var Mt=Y-1>>>1,Tt=q[Mt];if(0<u(Tt,st))q[Mt]=st,q[Y]=Tt,Y=Mt;else break t}}function a(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var st=q[0],Y=q.pop();if(Y!==st){q[0]=Y;t:for(var Mt=0,Tt=q.length,Xt=Tt>>>1;Mt<Xt;){var ue=2*(Mt+1)-1,we=q[ue],I=ue+1,ft=q[I];if(0>u(we,Y))I<Tt&&0>u(ft,we)?(q[Mt]=ft,q[I]=Y,Mt=I):(q[Mt]=we,q[ue]=Y,Mt=ue);else if(I<Tt&&0>u(ft,Y))q[Mt]=ft,q[I]=Y,Mt=I;else break t}}return st}function u(q,st){var Y=q.sortIndex-st.sortIndex;return Y!==0?Y:q.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var _=[],g=[],v=1,p=null,x=3,M=!1,A=!1,C=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function U(q){for(var st=a(g);st!==null;){if(st.callback===null)s(g);else if(st.startTime<=q)s(g),st.sortIndex=st.expirationTime,n(_,st);else break;st=a(g)}}function X(q){if(C=!1,U(q),!A)if(a(_)!==null)A=!0,F||(F=!0,lt());else{var st=a(g);st!==null&&ct(X,st.startTime-q)}}var F=!1,L=-1,Z=5,w=-1;function R(){return y?!0:!(o.unstable_now()-w<Z)}function k(){if(y=!1,F){var q=o.unstable_now();w=q;var st=!0;try{t:{A=!1,C&&(C=!1,z(L),L=-1),M=!0;var Y=x;try{e:{for(U(q),p=a(_);p!==null&&!(p.expirationTime>q&&R());){var Mt=p.callback;if(typeof Mt=="function"){p.callback=null,x=p.priorityLevel;var Tt=Mt(p.expirationTime<=q);if(q=o.unstable_now(),typeof Tt=="function"){p.callback=Tt,U(q),st=!0;break e}p===a(_)&&s(_),U(q)}else s(_);p=a(_)}if(p!==null)st=!0;else{var Xt=a(g);Xt!==null&&ct(X,Xt.startTime-q),st=!1}}break t}finally{p=null,x=Y,M=!1}st=void 0}}finally{st?lt():F=!1}}}var lt;if(typeof P=="function")lt=function(){P(k)};else if(typeof MessageChannel<"u"){var dt=new MessageChannel,ot=dt.port2;dt.port1.onmessage=k,lt=function(){ot.postMessage(null)}}else lt=function(){S(k,0)};function ct(q,st){L=S(function(){q(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Z=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(q){switch(x){case 1:case 2:case 3:var st=3;break;default:st=x}var Y=x;x=st;try{return q()}finally{x=Y}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(q,st){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var Y=x;x=q;try{return st()}finally{x=Y}},o.unstable_scheduleCallback=function(q,st,Y){var Mt=o.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?Mt+Y:Mt):Y=Mt,q){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=Y+Tt,q={id:v++,callback:st,priorityLevel:q,startTime:Y,expirationTime:Tt,sortIndex:-1},Y>Mt?(q.sortIndex=Y,n(g,q),a(_)===null&&q===a(g)&&(C?(z(L),L=-1):C=!0,ct(X,Y-Mt))):(q.sortIndex=Tt,n(_,q),A||M||(A=!0,F||(F=!0,lt()))),q},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(q){var st=x;return function(){var Y=x;x=st;try{return q.apply(this,arguments)}finally{x=Y}}}})(_h)),_h}var $v;function _M(){return $v||($v=1,gh.exports=gM()),gh.exports}var vh={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var t0;function vM(){if(t0)return Bn;t0=1;var o=Bp();function n(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===d?d:""+M,children:v,containerInfo:p,implementation:x}}var _=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Bn.browser=function(v){return{$$typeof:f,_reason:v}},Bn.createPortal=function(v,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(n(299));return h(v,p,null,x)},Bn.flushSync=function(v){var p=_.T,x=s.p;try{if(_.T=null,s.p=2,v)return v()}finally{_.T=p,s.p=x,s.d.f()}},Bn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},Bn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Bn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var x=p.as,M=g(x,p.crossOrigin),A=typeof p.integrity=="string"?p.integrity:void 0,C=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:A,fetchPriority:C}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:A,fetchPriority:C,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Bn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=g(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},Bn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,M=g(x,p.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Bn.preloadModule=function(v,p){if(typeof v=="string")if(p){var x=g(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},Bn.requestFormReset=function(v){s.d.r(v)},Bn.unstable_batchedUpdates=function(v,p){return v(p)},Bn.useFormState=function(v,p,x){return _.H.useFormState(v,p,x)},Bn.useFormStatus=function(){return _.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var e0;function xM(){if(e0)return vh.exports;e0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),vh.exports=vM(),vh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n0;function SM(){if(n0)return gl;n0=1;var o=_M(),n=Bp(),a=xM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function d(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function h(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function _(t){if(f(t)!==t)throw Error(s(188))}function g(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return _(l),t;if(c===r)return _(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var m=!1,E=l.child;E;){if(E===i){m=!0,i=l,r=c;break}if(E===r){m=!0,r=l,i=c;break}E=E.sibling}if(!m){for(E=c.child;E;){if(E===i){m=!0,i=c,r=l;break}if(E===r){m=!0,r=c,i=l;break}E=E.sibling}if(!m)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function v(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=v(t),e!==null)return e;t=t.sibling}return null}function p(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&p(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function A(t){var e=[null,null],i=x(t);return i===null||C(e,t,i.child,{foundSelf:!1}),e}function C(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&C(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,z=null;function P(t,e,i){return t===i?!0:t===e?(S=t,!0):!1}function U(t,e,i){return t===i?(z=t,!1):t===e?(z!==null&&(S=t),!0):!1}function X(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var L=Object.assign,Z=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),lt=Symbol.for("react.strict_mode"),dt=Symbol.for("react.profiler"),ot=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),Mt=Symbol.for("react.memo"),Tt=Symbol.for("react.lazy"),Xt=Symbol.for("react.activity"),ue=Symbol.for("react.legacy_hidden"),we=Symbol.for("react.memo_cache_sentinel"),I=Symbol.for("react.view_transition"),ft=Symbol.for("react.recoverable"),$=Symbol.iterator;function at(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function Ot(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case k:return"Fragment";case dt:return"Profiler";case lt:return"StrictMode";case st:return"Suspense";case Y:return"SuspenseList";case Xt:return"Activity";case I:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case ct:return t.displayName||"Context";case ot:return(t._context.displayName||"Context")+".Consumer";case q:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mt:return e=t.displayName||null,e!==null?e:Ot(t.type)||"Memo";case Tt:e=t._payload,t=t._init;try{return Ot(t(e))}catch{}}return null}var At=Array.isArray,St=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ht=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O={pending:!1,data:null,method:null,action:null},ze=[],ce=-1;function Kt(t){return{current:t}}function zt(t){0>ce||(t.current=ze[ce],ze[ce]=null,ce--)}function te(t,e){ce++,ze[ce]=t.current,t.current=e}var J=Kt(null),de=Kt(null),ke=Kt(null),Ye=Kt(null);function D(t,e){switch(te(ke,e),te(de,t),te(J,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?iv(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=iv(e),t=av(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}zt(J),te(J,t)}function T(){zt(J),zt(de),zt(ke)}function nt(t){var e=t.memoizedState;e!==null&&(Ys._currentValue=e.memoizedState,te(Ye,t)),e=J.current;var i=av(e,t.type);e!==i&&(te(de,t),te(J,i))}function gt(t){de.current===t&&(zt(J),zt(de)),Ye.current===t&&(zt(Ye),Ys._currentValue=O)}var Et,ht;function kt(t){if(Et===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);Et=e&&e[1]||"",ht=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Et+t+ht}var Dt=!1;function Qt(t,e){if(!t||Dt)return"";Dt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(It){var W=It}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(It){W=It}vt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(It){W=It}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(It){if(It&&W&&typeof It.stack=="string")return[It.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),m=c[0],E=c[1];if(m&&E){var N=m.split(`
`),K=E.split(`
`);for(l=r=0;r<N.length&&!N[r].includes("DetermineComponentFrameRoot");)r++;for(;l<K.length&&!K[l].includes("DetermineComponentFrameRoot");)l++;if(r===N.length||l===K.length)for(r=N.length-1,l=K.length-1;1<=r&&0<=l&&N[r]!==K[l];)l--;for(;1<=r&&0<=l;r--,l--)if(N[r]!==K[l]){if(r!==1||l!==1)do if(r--,l--,0>l||N[r]!==K[l]){var rt=`
`+N[r].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=r&&0<=l);break}}}finally{Dt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?kt(i):""}function ie(t,e){switch(t.tag){case 26:case 27:case 5:return kt(t.type);case 16:return kt("Lazy");case 13:return t.child!==e&&e!==null?kt("Suspense Fallback"):kt("Suspense");case 19:return kt("SuspenseList");case 0:case 15:return Qt(t.type,!1);case 11:return Qt(t.type.render,!1);case 1:return Qt(t.type,!0);case 31:return kt("Activity");case 30:return kt("ViewTransition");default:return""}}function Rt(t){try{var e="",i=null;do e+=ie(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Bt=Object.prototype.hasOwnProperty,ae=o.unstable_scheduleCallback,Zt=o.unstable_cancelCallback,Pt=o.unstable_shouldYield,he=o.unstable_requestPaint,H=o.unstable_now,wt=o.unstable_getCurrentPriorityLevel,Nt=o.unstable_ImmediatePriority,qt=o.unstable_UserBlockingPriority,yt=o.unstable_NormalPriority,xt=o.unstable_LowPriority,jt=o.unstable_IdlePriority,Yt=o.log,Pe=o.unstable_setDisableYieldValue,ye=null,ee=null;function fn(t){if(typeof Yt=="function"&&Pe(t),ee&&typeof ee.setStrictMode=="function")try{ee.setStrictMode(ye,t)}catch{}}var mn=Math.clz32?Math.clz32:ss,si=Math.log,Ba=Math.LN2;function ss(t){return t>>>=0,t===0?32:31-(si(t)/Ba|0)|0}var Qn=256,oi=262144,Si=4194304;function Fn(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Zi(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=Fn(r):(m&=E,m!==0?l=Fn(m):i||(i=E&~t,i!==0&&(l=Fn(i))))):(E=r&~c,E!==0?l=Fn(E):m!==0?l=Fn(m):i||(i=r&~t,i!==0&&(l=Fn(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Li(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Tr(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-mn(i),l=1<<r;e|=t[r],i&=~l}return e}function pt(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vt(){var t=Si;return Si<<=1,(Si&62914560)===0&&(Si=4194304),t}function Jt(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function le(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function sn(t,e,i,r,l,c){var m=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,N=t.expirationTimes,K=t.hiddenUpdates;for(i=m&~i;0<i;){var rt=31-mn(i),vt=1<<rt;E[rt]=0,N[rt]=-1;var W=K[rt];if(W!==null)for(K[rt]=null,rt=0;rt<W.length;rt++){var it=W[rt];it!==null&&(it.lane&=-536870913)}i&=~vt}r!==0&&b(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(m&~e))}function b(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-mn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function G(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-mn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function Q(t,e){var i=e&-e;return i=(i&42)!==0?1:et(i),(i&(t.suspendedLanes|e))!==0?0:i}function et(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function B(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function mt(){var t=Ht.p;return t!==0?t:(t=window.event,t===void 0?32:Vv(t.type))}function Ct(t,e){var i=Ht.p;try{return Ht.p=t,e()}finally{Ht.p=i}}var Lt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Lt,Gt="__reactProps$"+Lt,$t="__reactContainer$"+Lt,se="__reactEvents$"+Lt,ge="__reactListeners$"+Lt,Ie="__reactHandles$"+Lt,$e="__reactResources$"+Lt,He="__reactMarker$"+Lt,Le="__reactLoad$"+Lt;function re(t){delete t[Ut],delete t[Gt],delete t[ge],delete t[Ie]}function Be(t){var e;if(e=t[Ut])return e;for(var i=t.parentNode;i;){if(e=i[$t]||i[Ut]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=yv(t);t!==null;){if(i=t[Ut])return i;t=yv(t)}return e}t=i,i=t.parentNode}return null}function _e(t){if(t=t[Ut]||t[$t]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function ln(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function Nn(t){var e=t[$e];return e||(e=t[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ae(t){t[He]=!0}function yi(t){t[Le]=void 0}var me=new Set,Oe={};function Ee(t,e){on(t,e),on(t+"Capture",e)}function on(t,e){for(Oe[t]=e,t=0;t<e.length;t++)me.add(e[t])}var un=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Fa={},Hn={};function Bl(t){return Bt.call(Hn,t)?!0:Bt.call(Fa,t)?!1:un.test(t)?Hn[t]=!0:(Fa[t]=!0,!1)}var be=!1;function Oi(){var t=be;return be=!1,t}function os(t,e,i){if(Bl(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function Ha(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function zi(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Eo(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Fl(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(m){i=""+m,c.call(this,m)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(m){i=""+m},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function To(t){if(!t._valueTracker){var e=Eo(t)?"checked":"value";t._valueTracker=Fl(t,e,""+t[e])}}function Hl(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Eo(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var Vl=/[\n"\\]/g;function Jn(t){return t.replace(Vl,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function ls(t,e,i,r,l,c,m,E){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),e!=null?m==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+kn(e)):t.value!==""+kn(e)&&(t.value=""+kn(e)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),e!=null?m==="number"&&t.value==e?us(t,kn(t.value)):us(t,kn(e)):i!=null?us(t,kn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+kn(E):t.removeAttribute("name")}function bo(t,e,i,r,l,c,m,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){To(t);return}i=i!=null?""+kn(i):"",e=e!=null?""+kn(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),To(t)}function us(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function fa(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+kn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function cs(t,e,i){if(e!=null&&(e=""+kn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+kn(i):""}function fs(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(At(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=kn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),To(t)}function Va(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var Xc=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gl(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||Xc.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Xl(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",be=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Gl(t,l,r),be=!0)}else for(var c in e)e.hasOwnProperty(c)&&Gl(t,c,e[c])}function Ao(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kc=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),qc=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kl(t){return qc.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ji(){}var Yc=null;function Wc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ds=null,hs=null;function Qp(t){var e=_e(t);if(e&&(t=e.stateNode)){var i=t[Gt]||null;t:switch(t=e.stateNode,e.type){case"input":if(ls(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+Jn(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Gt]||null;if(!l)throw Error(s(90));ls(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Hl(r)}break t;case"textarea":cs(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&fa(t,!!i.multiple,e,!1)}}}var Zc=!1;function Jp(t,e,i){if(Zc)return t(e,i);Zc=!0;try{var r=t(e);return r}finally{if(Zc=!1,(ds!==null||hs!==null)&&(ku(),ds&&(e=ds,t=hs,hs=ds=null,Qp(e),t)))for(e=0;e<t.length;e++)Qp(t[e])}}function Ro(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Gt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var da=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),jc=!1;if(da)try{var Co={};Object.defineProperty(Co,"passive",{get:function(){jc=!0}}),window.addEventListener("test",Co,Co),window.removeEventListener("test",Co,Co)}catch{jc=!1}var Ga=null,Kc=null,ql=null;function $p(){if(ql)return ql;var t,e=Kc,i=e.length,r,l="value"in Ga?Ga.value:Ga.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var m=i-t;for(r=1;r<=m&&e[i-r]===l[c-r];r++);return ql=l.slice(t,1<r?1-r:void 0)}function Yl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Wl(){return!0}function tm(){return!1}function qn(t){function e(i,r,l,c,m){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Wl:tm,this.isPropagationStopped=tm,this}return L(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Wl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Wl)},persist:function(){},isPersistent:Wl}),e}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zl=qn(Xa),wo=L({},Xa,{view:0,detail:0}),Bx=qn(wo),Qc,Jc,Do,jl=L({},wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(Qc=t.screenX-Do.screenX,Jc=t.screenY-Do.screenY):Jc=Qc=0,Do=t),Qc)},movementY:function(t){return"movementY"in t?t.movementY:Jc}}),em=qn(jl),Fx=L({},jl,{dataTransfer:0}),Hx=qn(Fx),Vx=L({},wo,{relatedTarget:0}),$c=qn(Vx),Gx=L({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),Xx=qn(Gx),kx=L({},Xa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),qx=qn(kx),Yx=L({},Xa,{data:0}),nm=qn(Yx),Wx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Kx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=jx[t])?!!e[t]:!1}function tf(){return Kx}var Qx=L({},wo,{key:function(t){if(t.key){var e=Wx[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Yl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Zx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?Yl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Yl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Jx=qn(Qx),$x=L({},jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),im=qn($x),tS=L({},Xa,{submitter:0}),eS=qn(tS),nS=L({},wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),iS=qn(nS),aS=L({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),rS=qn(aS),sS=L({},jl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),oS=qn(sS),lS=L({},Xa,{newState:0,oldState:0,source:0}),uS=qn(lS),cS=[9,13,27,32],ef=da&&"CompositionEvent"in window,Uo=null;da&&"documentMode"in document&&(Uo=document.documentMode);var fS=da&&"TextEvent"in window&&!Uo,am=da&&(!ef||Uo&&8<Uo&&11>=Uo),rm=" ",sm=!1;function om(t,e){switch(t){case"keyup":return cS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ps=!1;function dS(t,e){switch(t){case"compositionend":return lm(e);case"keypress":return e.which!==32?null:(sm=!0,rm);case"textInput":return t=e.data,t===rm&&sm?null:t;default:return null}}function hS(t,e){if(ps)return t==="compositionend"||!ef&&om(t,e)?(t=$p(),ql=Kc=Ga=null,ps=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return am&&e.locale!=="ko"?null:e.data;default:return null}}var pS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function um(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!pS[t.type]:e==="textarea"}function cm(t,e,i,r){ds?hs?hs.push(r):hs=[r]:ds=r,e=Ku(e,"onChange"),0<e.length&&(i=new Zl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var No=null,Lo=null;function mS(t){Q_(t,0)}function Kl(t){var e=ln(t);if(Hl(e))return t}function fm(t,e){if(t==="change")return e}var dm=!1;if(da){var nf;if(da){var af="oninput"in document;if(!af){var hm=document.createElement("div");hm.setAttribute("oninput","return;"),af=typeof hm.oninput=="function"}nf=af}else nf=!1;dm=nf&&(!document.documentMode||9<document.documentMode)}function pm(){No&&(No.detachEvent("onpropertychange",mm),Lo=No=null)}function mm(t){if(t.propertyName==="value"&&Kl(Lo)){var e=[];cm(e,Lo,t,Wc(t)),Jp(mS,e)}}function gS(t,e,i){t==="focusin"?(pm(),No=e,Lo=i,No.attachEvent("onpropertychange",mm)):t==="focusout"&&pm()}function _S(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Kl(Lo)}function vS(t,e){if(t==="click")return Kl(e)}function xS(t,e){if(t==="input"||t==="change")return Kl(e)}function SS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var li=typeof Object.is=="function"?Object.is:SS;function Oo(t,e){if(li(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Bt.call(e,l)||!li(t[l],e[l]))return!1}return!0}function rf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function gm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function _m(t,e){var i=gm(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=gm(i)}}function vm(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?vm(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function xm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=rf(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=rf(t.document)}return e}function sf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var yS=da&&"documentMode"in document&&11>=document.documentMode,ms=null,of=null,zo=null,lf=!1;function Sm(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;lf||ms==null||ms!==rf(r)||(r=ms,"selectionStart"in r&&sf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),zo&&Oo(zo,r)||(zo=r,r=Ku(of,"onSelect"),0<r.length&&(e=new Zl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=ms)))}function br(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var gs={animationend:br("Animation","AnimationEnd"),animationiteration:br("Animation","AnimationIteration"),animationstart:br("Animation","AnimationStart"),transitionrun:br("Transition","TransitionRun"),transitionstart:br("Transition","TransitionStart"),transitioncancel:br("Transition","TransitionCancel"),transitionend:br("Transition","TransitionEnd")},uf={},ym={};da&&(ym=document.createElement("div").style,"AnimationEvent"in window||(delete gs.animationend.animation,delete gs.animationiteration.animation,delete gs.animationstart.animation),"TransitionEvent"in window||delete gs.transitionend.transition);function Ar(t){if(uf[t])return uf[t];if(!gs[t])return t;var e=gs[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in ym)return uf[t]=e[i];return t}var Mm=Ar("animationend"),Em=Ar("animationiteration"),Tm=Ar("animationstart"),MS=Ar("transitionrun"),ES=Ar("transitionstart"),TS=Ar("transitioncancel"),bm=Ar("transitionend"),Am=new Map,cf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cf.push("scrollEnd");function Pi(t,e){Am.set(t,e),Ee(e,[t])}var bS=0;function ha(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Hi.identifierPrefix;var i=bS++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function Rm(t){if(t==null||typeof t=="string")return t;var e=null,i=Ps;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function pa(t,e){return t=Rm(t),e=Rm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Ql=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Mi=[],_s=0,ff=0;function Jl(){for(var t=_s,e=ff=_s=0;e<t;){var i=Mi[e];Mi[e++]=null;var r=Mi[e];Mi[e++]=null;var l=Mi[e];Mi[e++]=null;var c=Mi[e];if(Mi[e++]=null,r!==null&&l!==null){var m=r.pending;m===null?l.next=l:(l.next=m.next,m.next=l),r.pending=l}c!==0&&Cm(i,l,c)}}function $l(t,e,i,r){Mi[_s++]=t,Mi[_s++]=e,Mi[_s++]=i,Mi[_s++]=r,ff|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function df(t,e,i,r){return $l(t,e,i,r),tu(t)}function Rr(t,e){return $l(t,null,null,e),tu(t)}function Cm(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-mn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function tu(t){if(50<il)throw il=0,Xu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var vs={};function AS(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,e,i,r){return new AS(t,e,i,r)}function hf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ma(t,e){var i=t.alternate;return i===null?(i=$n(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function wm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function eu(t,e,i,r,l,c){var m=0;if(r=t,typeof r=="function")hf(r)&&(m=1);else if(typeof r=="string")m=tM(t,i,J.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Xt:return t=$n(31,i,e,l),t.elementType=Xt,t.lanes=c,t;case k:return Cr(i.children,l,c,e);case lt:m=8,l|=24;break;case dt:return t=$n(12,i,e,l|2),t.elementType=dt,t.lanes=c,t;case st:return t=$n(13,i,e,l),t.elementType=st,t.lanes=c,t;case Y:return t=$n(19,i,e,l),t.elementType=Y,t.lanes=c,t;case ue:case I:return t=l|32,t=$n(30,i,e,t),t.elementType=I,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ct:m=10;break t;case ot:m=9;break t;case q:m=11;break t;case Mt:m=14;break t;case Tt:m=16,r=null;break t}m=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=$n(m,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function Cr(t,e,i,r){return t=$n(7,t,r,e),t.lanes=i,t}function pf(t,e,i){return t=$n(6,t,null,e),t.lanes=i,t}function Dm(t){var e=$n(18,null,null,0);return e.stateNode=t,e}function mf(t,e,i){return e=$n(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Um=new WeakMap;function Ei(t,e){if(typeof t=="object"&&t!==null){var i=Um.get(t);return i!==void 0?i:(e={value:t,source:e,stack:Rt(e)},Um.set(t,e),e)}return{value:t,source:e,stack:Rt(e)}}var xs=[],Ss=0,nu=null,Po=0,Ti=[],bi=0,ka=null,Ki=1,Qi="";function ga(t,e){xs[Ss++]=Po,xs[Ss++]=nu,nu=t,Po=e}function Nm(t,e,i){Ti[bi++]=Ki,Ti[bi++]=Qi,Ti[bi++]=ka,ka=t;var r=Ki;t=Qi;var l=32-mn(r)-1;r&=~(1<<l),i+=1;var c=32-mn(e)+l;if(30<c){var m=l-l%5;c=(r&(1<<m)-1).toString(32),r>>=m,l-=m,Ki=1<<32-mn(e)+l|i<<l|r,Qi=c+t}else Ki=1<<c|i<<l|r,Qi=t}function iu(t){t.return!==null&&(ga(t,1),Nm(t,1,0))}function gf(t){for(;t===nu;)nu=xs[--Ss],xs[Ss]=null,Po=xs[--Ss],xs[Ss]=null;for(;t===ka;)ka=Ti[--bi],Ti[bi]=null,Qi=Ti[--bi],Ti[bi]=null,Ki=Ti[--bi],Ti[bi]=null}function Lm(t,e){Ti[bi++]=Ki,Ti[bi++]=Qi,Ti[bi++]=ka,Ki=e.id,Qi=e.overflow,ka=t}var Rn=null,en=null,Te=!1,qa=null,Ai=!1,_f=Error(s(519));function Ya(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Io(Ei(e,t)),_f}function Om(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Ut]=t,e[Gt]=r,i){case"dialog":Ce("cancel",e),Ce("close",e);break;case"iframe":case"object":case"embed":Ce("load",e);break;case"video":case"audio":for(i=0;i<rl.length;i++)Ce(rl[i],e);break;case"source":Ce("error",e);break;case"img":case"image":case"link":Ce("error",e),Ce("load",e);break;case"details":Ce("toggle",e);break;case"input":Ce("invalid",e),bo(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ce("invalid",e);break;case"textarea":Ce("invalid",e),fs(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||ev(e.textContent,i)?(r.popover!=null&&(Ce("beforetoggle",e),Ce("toggle",e)),r.onScroll!=null&&Ce("scroll",e),r.onScrollEnd!=null&&Ce("scrollend",e),r.onClick!=null&&(e.onclick=ji),e=!0):e=!1,e||Ya(t,!0)}function au(t){for(Rn=t.return;Rn;)switch(Rn.tag){case 5:case 31:case 13:Ai=!1;return;case 27:case 3:Ai=!0;return;default:Rn=Rn.return}}function ys(t){if(t!==Rn)return!1;if(!Te)return au(t),Te=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Wd(t.type,t.memoizedProps)),i=!i),i&&en&&Ya(t),au(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));en=Sv(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));en=Sv(t)}else e===27?(e=en,lr(t.type)?(t=nh,nh=null,en=t):en=e):en=Rn?Ci(t.stateNode.nextSibling):null;return!0}function wr(){en=Rn=null,Te=!1}function vf(){var t=qa;return t!==null&&(ni===null?ni=t:ni.push.apply(ni,t),qa=null),t}function Io(t){qa===null?qa=[t]:qa.push(t)}var xf=Kt(null),Dr=null,_a=null;function Wa(t,e,i){te(xf,e._currentValue),e._currentValue=i}function va(t){t._currentValue=xf.current,zt(xf)}function ru(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function Sf(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var m=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var N=0;N<e.length;N++)if(E.context===e[N]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),ru(c.return,i,t),r||(m=null);break t}c=E.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(s(341));m.lanes|=i,c=m.alternate,c!==null&&(c.lanes|=i),ru(m,i,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,m=l.alternate,m!==null&&(m.lanes|=i),ru(l.return,i,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function Ur(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(s(387));if(m=m.memoizedProps,m!==null){var E=l.type;li(l.pendingProps.value,m.value)||(t!==null?t.push(E):t=[E])}}else if(l===Ye.current){if(m=l.alternate,m===null)throw Error(s(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ys):t=[Ys])}l=l.return}return t!==null&&Sf(e,t,i,r),e.flags|=262144,t!==null}function su(t){for(t=t.firstContext;t!==null;){if(!li(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Nr(t){Dr=t,_a=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ln(t){return zm(Dr,t)}function ou(t,e){return Dr===null&&Nr(t),zm(t,e)}function zm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},_a===null){if(t===null)throw Error(s(308));_a=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else _a=_a.next=e;return i}var RS=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},CS=o.unstable_scheduleCallback,wS=o.unstable_NormalPriority,vn={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new RS,data:new Map,refCount:0}}function Bo(t){t.refCount--,t.refCount===0&&CS(wS,function(){t.controller.abort()})}function Pm(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var Fo=null;function DS(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Ho=null,Mf=0,Lr=0,Ms=null;function US(t,e){if(Ho===null){var i=Ho=[];Mf=0,Lr=Bd(),Ms={status:"pending",value:void 0,then:function(r){i.push(r)}}}return Mf++,e.then(Im,Im),e}function Im(){if(--Mf===0&&(Fo=null,Ho!==null)){Ms!==null&&(Ms.status="fulfilled");var t=Ho;Ho=null,Lr=0,Ms=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function NS(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Bm=St.S;St.S=function(t,e){if(D_=H(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&US(t,e),Fo!==null)for(var i=Hs;i!==null;)Pm(i,Fo),i=i.next;if(i=t.types,i!==null){for(var r=Hs;r!==null;)Pm(r,i),r=r.next;if(Lr!==0){r=Fo,r===null&&(r=Fo=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Bm!==null&&Bm(t,e)};var Or=Kt(null);function Ef(){var t=Or.current;return t!==null?t:tn.pooledCache}function lu(t,e){e===null?te(Or,Or.current):te(Or,e.pool)}function Fm(){var t=Ef();return t===null?null:{parent:vn._currentValue,pool:t}}var Es=Error(s(460)),Tf=Error(s(474)),uu=Error(s(542)),cu={then:function(){}};function Hm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Vm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(ji,ji),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Xm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(ji,ji);else{if(t=tn,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Xm(t),t}throw Pr=e,Es}}function zr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Pr=i,Es):i}}var Pr=null;function Gm(){if(Pr===null)throw Error(s(459));var t=Pr;return Pr=null,t}function Xm(t){if(t===Es||t===uu)throw Error(s(483))}var Ts=null,Vo=0;function fu(t){var e=Vo;return Vo+=1,Ts===null&&(Ts=[]),Vm(Ts,t,e)}function Za(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function du(t,e){throw e.$$typeof===Z?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function km(t){function e(j,V){if(t){var tt=j.deletions;tt===null?(j.deletions=[V],j.flags|=16):tt.push(V)}}function i(j,V){if(!t)return null;for(;V!==null;)e(j,V),V=V.sibling;return null}function r(j){for(var V=new Map;j!==null;)j.key===null?V.set(j.index,j):V.set(j.key,j),j=j.sibling;return V}function l(j,V){return j=ma(j,V),j.index=0,j.sibling=null,j}function c(j,V,tt){return j.index=tt,t?(tt=j.alternate,tt!==null?(tt=tt.index,tt<V?(j.flags|=2,V):tt):(j.flags|=134217730,V)):(j.flags|=1048576,V)}function m(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function E(j,V,tt,_t){return V===null||V.tag!==6?(V=pf(tt,j.mode,_t),V.return=j,V):(V=l(V,tt),V.return=j,V)}function N(j,V,tt,_t){var Wt=tt.type;return Wt===k?(j=rt(j,V,tt.props.children,_t,tt.key),Za(j,tt),j):V!==null&&(V.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===Tt&&zr(Wt)===V.type)?(V=l(V,tt.props),Za(V,tt),V.return=j,V):(V=eu(tt.type,tt.key,tt.props,null,j.mode,_t),Za(V,tt),V.return=j,V)}function K(j,V,tt,_t){return V===null||V.tag!==4||V.stateNode.containerInfo!==tt.containerInfo||V.stateNode.implementation!==tt.implementation?(V=mf(tt,j.mode,_t),V.return=j,V):(V=l(V,tt.children||[]),V.return=j,V)}function rt(j,V,tt,_t,Wt){return V===null||V.tag!==7?(V=Cr(tt,j.mode,_t,Wt),V.return=j,V):(V=l(V,tt),V.return=j,V)}function vt(j,V,tt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=pf(""+V,j.mode,tt),V.return=j,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case w:return tt=eu(V.type,V.key,V.props,null,j.mode,tt),Za(tt,V),tt.return=j,tt;case R:return V=mf(V,j.mode,tt),V.return=j,V;case Tt:return V=zr(V),vt(j,V,tt)}if(At(V)||at(V))return V=Cr(V,j.mode,tt,null),V.return=j,V;if(typeof V.then=="function")return vt(j,fu(V),tt);if(V.$$typeof===ct)return vt(j,ou(j,V),tt);du(j,V)}return null}function W(j,V,tt,_t){var Wt=V!==null?V.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Wt!==null?null:E(j,V,""+tt,_t);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case w:return tt.key===Wt?N(j,V,tt,_t):null;case R:return tt.key===Wt?K(j,V,tt,_t):null;case Tt:return tt=zr(tt),W(j,V,tt,_t)}if(At(tt)||at(tt))return Wt!==null?null:rt(j,V,tt,_t,null);if(typeof tt.then=="function")return W(j,V,fu(tt),_t);if(tt.$$typeof===ct)return W(j,V,ou(j,tt),_t);du(j,tt)}return null}function it(j,V,tt,_t,Wt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return j=j.get(tt)||null,E(V,j,""+_t,Wt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case w:return j=j.get(_t.key===null?tt:_t.key)||null,N(V,j,_t,Wt);case R:return j=j.get(_t.key===null?tt:_t.key)||null,K(V,j,_t,Wt);case Tt:return _t=zr(_t),it(j,V,tt,_t,Wt)}if(At(_t)||at(_t))return j=j.get(tt)||null,rt(V,j,_t,Wt,null);if(typeof _t.then=="function")return it(j,V,tt,fu(_t),Wt);if(_t.$$typeof===ct)return it(j,V,tt,ou(V,_t),Wt);du(V,_t)}return null}function It(j,V,tt,_t){for(var Wt=null,Ue=null,oe=V,fe=V=0,yn=null;oe!==null&&fe<tt.length;fe++){oe.index>fe?(yn=oe,oe=null):yn=oe.sibling;var Fe=W(j,oe,tt[fe],_t);if(Fe===null){oe===null&&(oe=yn);break}t&&oe&&Fe.alternate===null&&e(j,oe),V=c(Fe,V,fe),Ue===null?Wt=Fe:Ue.sibling=Fe,Ue=Fe,oe=yn}if(fe===tt.length)return i(j,oe),Te&&ga(j,fe),Wt;if(oe===null){for(;fe<tt.length;fe++)oe=vt(j,tt[fe],_t),oe!==null&&(V=c(oe,V,fe),Ue===null?Wt=oe:Ue.sibling=oe,Ue=oe);return Te&&ga(j,fe),Wt}for(oe=r(oe);fe<tt.length;fe++)yn=it(oe,j,fe,tt[fe],_t),yn!==null&&(t&&(Fe=yn.alternate,Fe!==null&&oe.delete(Fe.key===null?fe:Fe.key)),V=c(yn,V,fe),Ue===null?Wt=yn:Ue.sibling=yn,Ue=yn);return t&&oe.forEach(function(hr){return e(j,hr)}),Te&&ga(j,fe),Wt}function ne(j,V,tt,_t){if(tt==null)throw Error(s(151));for(var Wt=null,Ue=null,oe=V,fe=V=0,yn=null,Fe=tt.next();oe!==null&&!Fe.done;fe++,Fe=tt.next()){oe.index>fe?(yn=oe,oe=null):yn=oe.sibling;var hr=W(j,oe,Fe.value,_t);if(hr===null){oe===null&&(oe=yn);break}t&&oe&&hr.alternate===null&&e(j,oe),V=c(hr,V,fe),Ue===null?Wt=hr:Ue.sibling=hr,Ue=hr,oe=yn}if(Fe.done)return i(j,oe),Te&&ga(j,fe),Wt;if(oe===null){for(;!Fe.done;fe++,Fe=tt.next())Fe=vt(j,Fe.value,_t),Fe!==null&&(V=c(Fe,V,fe),Ue===null?Wt=Fe:Ue.sibling=Fe,Ue=Fe);return Te&&ga(j,fe),Wt}for(oe=r(oe);!Fe.done;fe++,Fe=tt.next())Fe=it(oe,j,fe,Fe.value,_t),Fe!==null&&(t&&(yn=Fe.alternate,yn!==null&&oe.delete(yn.key===null?fe:yn.key)),V=c(Fe,V,fe),Ue===null?Wt=Fe:Ue.sibling=Fe,Ue=Fe);return t&&oe.forEach(function(dM){return e(j,dM)}),Te&&ga(j,fe),Wt}function xe(j,V,tt,_t){if(typeof tt=="object"&&tt!==null&&tt.type===k&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case w:t:{for(var Wt=tt.key;V!==null;){if(V.key===Wt){if(Wt=tt.type,Wt===k){if(V.tag===7){i(j,V.sibling),_t=l(V,tt.props.children),Za(_t,tt),_t.return=j,j=_t;break t}}else if(V.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===Tt&&zr(Wt)===V.type){i(j,V.sibling),_t=l(V,tt.props),Za(_t,tt),_t.return=j,j=_t;break t}i(j,V);break}else e(j,V);V=V.sibling}tt.type===k?(_t=Cr(tt.props.children,j.mode,_t,tt.key),Za(_t,tt),_t.return=j,j=_t):(_t=eu(tt.type,tt.key,tt.props,null,j.mode,_t),Za(_t,tt),_t.return=j,j=_t)}return m(j);case R:t:{for(Wt=tt.key;V!==null;){if(V.key===Wt)if(V.tag===4&&V.stateNode.containerInfo===tt.containerInfo&&V.stateNode.implementation===tt.implementation){i(j,V.sibling),_t=l(V,tt.children||[]),_t.return=j,j=_t;break t}else{i(j,V);break}else e(j,V);V=V.sibling}_t=mf(tt,j.mode,_t),_t.return=j,j=_t}return m(j);case Tt:return tt=zr(tt),xe(j,V,tt,_t)}if(At(tt))return It(j,V,tt,_t);if(at(tt)){if(Wt=at(tt),typeof Wt!="function")throw Error(s(150));return tt=Wt.call(tt),ne(j,V,tt,_t)}if(typeof tt.then=="function")return xe(j,V,fu(tt),_t);if(tt.$$typeof===ct)return xe(j,V,ou(j,tt),_t);du(j,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,V!==null&&V.tag===6?(i(j,V.sibling),_t=l(V,tt),_t.return=j,j=_t):(i(j,V),_t=pf(tt,j.mode,_t),_t.return=j,j=_t),m(j)):i(j,V)}return function(j,V,tt,_t){try{Vo=0;var Wt=xe(j,V,tt,_t);return Ts=null,Wt}catch(oe){if(oe===Es||oe===uu)throw oe;var Ue=$n(29,oe,null,j.mode);return Ue.lanes=_t,Ue.return=j,Ue}finally{}}}var Ir=km(!0),qm=km(!1),ja=!1;function bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ka(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Qa(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ge&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=tu(t),Cm(t,null,i),e}return $l(t,r,e,i),tu(t)}function Go(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,G(t,i)}}function Rf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var m={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=m:c=c.next=m,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var Cf=!1;function Xo(){if(Cf){var t=Ms;if(t!==null)throw t}}function ko(t,e,i,r){Cf=!1;var l=t.updateQueue;ja=!1;var c=l.firstBaseUpdate,m=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var N=E,K=N.next;N.next=null,m===null?c=K:m.next=K,m=N;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,E=rt.lastBaseUpdate,E!==m&&(E===null?rt.firstBaseUpdate=K:E.next=K,rt.lastBaseUpdate=N))}if(c!==null){var vt=l.baseState;m=0,rt=K=N=null,E=c;do{var W=E.lane&-536870913,it=W!==E.lane;if(it?(De&W)===W:(r&W)===W){W!==0&&W===Lr&&(Cf=!0),rt!==null&&(rt=rt.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var It=t,ne=E;W=e;var xe=i;switch(ne.tag){case 1:if(It=ne.payload,typeof It=="function"){vt=It.call(xe,vt,W);break t}vt=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=ne.payload,W=typeof It=="function"?It.call(xe,vt,W):It,W==null)break t;vt=L({},vt,W);break t;case 2:ja=!0}}W=E.callback,W!==null&&(t.flags|=64,it&&(t.flags|=8192),it=l.callbacks,it===null?l.callbacks=[W]:it.push(W))}else it={lane:W,tag:E.tag,payload:E.payload,callback:E.callback,next:null},rt===null?(K=rt=it,N=vt):rt=rt.next=it,m|=W;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;it=E,E=it.next,it.next=null,l.lastBaseUpdate=it,l.shared.pending=null}}while(!0);rt===null&&(N=vt),l.baseState=N,l.firstBaseUpdate=K,l.lastBaseUpdate=rt,c===null&&(l.shared.lanes=0),ar|=m,t.lanes=m,t.memoizedState=vt}}function Ym(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function Wm(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Ym(i[t],e)}var Ja=Kt(null),hu=Kt(0);function Zm(t,e){t=Ea,te(hu,t),te(Ja,e),Ea=t|e.baseLanes}function wf(){te(hu,Ea),te(Ja,Ja.current)}function Df(){Ea=hu.current,zt(Ja),zt(hu)}var On=Kt(null),Vn=null;function $a(t){var e=t.alternate;te(zn,zn.current&1),te(On,t),Vn===null&&(e===null||Ja.current!==null||e.memoizedState!==null)&&(Vn=t)}function Uf(t){te(zn,zn.current),te(On,t),Vn===null&&(Vn=t)}function jm(t){t.tag===22?(te(zn,zn.current),te(On,t),Vn===null&&(Vn=t)):tr()}function tr(){te(zn,zn.current),te(On,On.current)}function ui(t){zt(On),Vn===t&&(Vn=null),zt(zn)}var zn=Kt(0);function qo(t,e){te(On,On.current),te(zn,e)}function Nf(t){zt(zn),zt(On),Vn===t&&(Vn=null)}function pu(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||th(i)||eh(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var xa=0,ve=null,Ke=null,xn=null,mu=!1,bs=!1,Br=!1,gu=0,Yo=0,As=null,LS=0;function hn(){throw Error(s(321))}function Lf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!li(t[i],e[i]))return!1;return!0}function Of(t,e,i,r,l,c){return xa=c,ve=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,St.H=t===null||t.memoizedState===null?Ng:Lg,Br=!1,c=i(r,l),Br=!1,bs&&(c=Qm(e,i,r,l)),Km(t),c}function Km(t){St.H=Eu;var e=Ke!==null&&Ke.next!==null;if(xa=0,xn=Ke=ve=null,mu=!1,Yo=0,As=null,e)throw Error(s(300));t===null||Sn||(t=t.dependencies,t!==null&&su(t)&&(Sn=!0))}function Qm(t,e,i,r){ve=t;var l=0;do{if(bs&&(As=null),Yo=0,bs=!1,25<=l)throw Error(s(301));if(l+=1,xn=Ke=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}St.H=VS,c=e(i,r)}while(bs);return c}function OS(){var t=St.H,e=t.useState()[0];return e=typeof e.then=="function"?Wo(e):e,t=t.useState()[0],(Ke!==null?Ke.memoizedState:null)!==t&&(ve.flags|=1024),e}function zf(){var t=gu!==0;return gu=0,t}function Pf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function If(t){if(mu){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}mu=!1}xa=0,xn=Ke=ve=null,bs=!1,Yo=gu=0,As=null}function Yn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?ve.memoizedState=xn=t:xn=xn.next=t,xn}function gn(){if(Ke===null){var t=ve.alternate;t=t!==null?t.memoizedState:null}else t=Ke.next;var e=xn===null?ve.memoizedState:xn.next;if(e!==null)xn=e,Ke=t;else{if(t===null)throw ve.alternate===null?Error(s(467)):Error(s(310));Ke=t,t={memoizedState:Ke.memoizedState,baseState:Ke.baseState,baseQueue:Ke.baseQueue,queue:Ke.queue,next:null},xn===null?ve.memoizedState=xn=t:xn=xn.next=t}return xn}function _u(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Wo(t){var e=Yo;return Yo+=1,As===null&&(As=[]),t=Vm(As,t,e),e=ve,(xn===null?e.memoizedState:xn.next)===null&&(e=e.alternate,St.H=e===null||e.memoizedState===null?Ng:Lg),t}function vu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Wo(t);if(t.$$typeof===ft)return;if(t.$$typeof===ct)return Ln(t)}throw Error(s(438,String(t)))}function Bf(t){var e=null,i=ve.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=ve.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=_u(),ve.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=we;return e.index++,i}function Sa(t,e){return typeof e=="function"?e(t):e}function xu(t){var e=gn();return Ff(e,Ke,t)}function Ff(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var m=l.next;l.next=c.next,c.next=m}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=m=null,N=null,K=e,rt=!1;do{var vt=K.lane&-536870913;if(vt!==K.lane?(De&vt)===vt:(xa&vt)===vt){var W=K.revertLane;if(W===0)N!==null&&(N=N.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),vt===Lr&&(rt=!0);else if((xa&W)===W){K=K.next,W===Lr&&(rt=!0);continue}else vt={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},N===null?(E=N=vt,m=c):N=N.next=vt,ve.lanes|=W,ar|=W;vt=K.action,Br&&i(c,vt),c=K.hasEagerState?K.eagerState:i(c,vt)}else W={lane:vt,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},N===null?(E=N=W,m=c):N=N.next=W,ve.lanes|=vt,ar|=vt;K=K.next}while(K!==null&&K!==e);if(N===null?m=c:N.next=E,!li(c,t.memoizedState)&&(Sn=!0,rt&&(i=Ms,i!==null)))throw i;t.memoizedState=c,t.baseState=m,t.baseQueue=N,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Hf(t){var e=gn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var m=l=l.next;do c=t(c,m.action),m=m.next;while(m!==l);li(c,e.memoizedState)||(Sn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function Jm(t,e,i){var r=ve,l=gn(),c=Te;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var m=!li((Ke||l).memoizedState,i);if(m&&(l.memoizedState=i,Sn=!0),l=l.queue,Xf(eg.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||m||xn!==null&&(xn.memoizedState.tag&1)!==0,Rs(t?9:8,{destroy:void 0},tg.bind(null,r,l,i,e),null),t){if(r.flags|=2048,tn===null)throw Error(s(349));c||(xa&127)!==0||$m(r,e,i)}return i}function $m(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=ve.updateQueue,e===null?(e=_u(),ve.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function tg(t,e,i,r){e.value=i,e.getSnapshot=r,ng(e)&&ig(t)}function eg(t,e,i){return i(function(){ng(e)&&ig(t)})}function ng(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!li(t,i)}catch{return!0}}function ig(t){var e=Rr(t,2);e!==null&&ii(e,t,2)}function Vf(t){var e=Yn();if(typeof t=="function"){var i=t;if(t=i(),Br){fn(!0);try{i()}finally{fn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:t},e}function ag(t,e,i,r){return t.baseState=i,Ff(t,Ke,typeof r=="function"?r:Sa)}function zS(t,e,i,r,l){if(Mu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};St.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,rg(e,c)):(c.next=i.next,e.pending=i.next=c)}}function rg(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=St.T,m={};m.types=c!==null?c.types:null,St.T=m;try{var E=i(l,r),N=St.S;N!==null&&N(m,E),sg(t,e,E)}catch(K){Gf(t,e,K)}finally{c!==null&&m.types!==null&&(c.types=m.types),St.T=c}}else try{c=i(l,r),sg(t,e,c)}catch(K){Gf(t,e,K)}}function sg(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){og(t,e,r)},function(r){return Gf(t,e,r)}):og(t,e,i)}function og(t,e,i){e.status="fulfilled",e.value=i,lg(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,rg(t,i)))}function Gf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,lg(e),e=e.next;while(e!==r)}t.action=null}function lg(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function ug(t,e){return e}function cg(t,e){if(Te){var i=tn.formState;if(i!==null){t:{var r=ve;if(Te){if(en){e:{for(var l=en,c=Ai;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ci(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){en=Ci(l.nextSibling),r=l.data==="F!";break t}}Ya(r)}r=!1}r&&(e=i[0])}}return i=Yn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ug,lastRenderedState:e},i.queue=r,i=wg.bind(null,ve,r),r.dispatch=i,r=Vf(!1),c=Zf.bind(null,ve,!1,r.queue),r=Yn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=zS.bind(null,ve,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function fg(t){var e=gn();return dg(e,Ke,t)}function dg(t,e,i){if(e=Ff(t,e,ug)[0],t=xu(Sa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Wo(e)}catch(m){throw m===Es?uu:m}else r=e;e=gn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(ve.flags|=2048,Rs(9,{destroy:void 0},PS.bind(null,l,i),null)),[r,c,t]}function PS(t,e){t.action=e}function hg(t){var e=gn(),i=Ke;if(i!==null)return dg(e,i,t);gn(),e=e.memoizedState,i=gn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function Rs(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=ve.updateQueue,e===null&&(e=_u(),ve.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function pg(){return gn().memoizedState}function Su(t,e,i,r){var l=Yn();ve.flags|=t,l.memoizedState=Rs(1|e,{destroy:void 0},i,r===void 0?null:r)}function yu(t,e,i,r){var l=gn();r=r===void 0?null:r;var c=l.memoizedState.inst;Ke!==null&&r!==null&&Lf(r,Ke.memoizedState.deps)?l.memoizedState=Rs(e,c,i,r):(ve.flags|=t,l.memoizedState=Rs(1|e,c,i,r))}function mg(t,e){Su(8390656,8,t,e)}function Xf(t,e){yu(2048,8,t,e)}function IS(t){ve.flags|=4;var e=ve.updateQueue;if(e===null)e=_u(),ve.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function gg(t){var e=gn().memoizedState;return IS({ref:e,nextImpl:t}),function(){if((Ge&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function _g(t,e){return yu(4,2,t,e)}function vg(t,e){return yu(4,4,t,e)}function xg(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Sg(t,e,i){i=i!=null?i.concat([t]):null,yu(4,4,xg.bind(null,e,t),i)}function kf(){}function yg(t,e){var i=gn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&Lf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function Mg(t,e){var i=gn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&Lf(e,r[1]))return r[0];if(r=t(),Br){fn(!0);try{t()}finally{fn(!1)}}return i.memoizedState=[r,e],r}function qf(t,e,i){return i===void 0||(xa&1073741824)!==0&&(De&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=N_(),ve.lanes|=t,ar|=t,i)}function Eg(t,e,i,r){return li(i,e)?i:Ja.current!==null?(t=qf(t,i,r),li(t,e)||(Sn=!0),t):(xa&106)===0||(xa&1073741824)!==0&&(De&261930)===0?(Sn=!0,t.memoizedState=i):(t=N_(),ve.lanes|=t,ar|=t,e)}function Tg(t,e,i,r,l){var c=Ht.p;Ht.p=c!==0&&8>c?c:8;var m=St.T,E={};E.types=m!==null?m.types:null,St.T=E,Zf(t,!1,e,i);try{var N=l(),K=St.S;if(K!==null&&K(E,N),N!==null&&typeof N=="object"&&typeof N.then=="function"){var rt=NS(N,r);Zo(t,e,rt,hi(t))}else Zo(t,e,r,hi(t))}catch(vt){Zo(t,e,{then:function(){},status:"rejected",reason:vt},hi())}finally{Ht.p=c,m!==null&&E.types!==null&&(m.types=E.types),St.T=m}}function BS(){}function Yf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=bg(t).queue;Tg(t,l,e,O,i===null?BS:function(){return Ag(t),i(r)})}function bg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:O,baseState:O,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:O},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Ag(t){var e=bg(t);e.next===null&&(e=t.alternate.memoizedState),Zo(t,e.next.queue,{},hi())}function Wf(){return Ln(Ys)}function Rg(){return gn().memoizedState}function Cg(){return gn().memoizedState}function FS(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=hi();t=Ka(i);var r=Qa(e,t,i);r!==null&&(ii(r,e,i),Go(r,e,i)),e={cache:yf()},t.payload=e;return}e=e.return}}function HS(t,e,i){var r=hi();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Mu(t)?Dg(e,i):(i=df(t,e,i,r),i!==null&&(ii(i,t,r),Ug(i,e,r)))}function wg(t,e,i){var r=hi();Zo(t,e,i,r)}function Zo(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Mu(t))Dg(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var m=e.lastRenderedState,E=c(m,i);if(l.hasEagerState=!0,l.eagerState=E,li(E,m))return $l(t,e,l,0),tn===null&&Jl(),!1}catch{}finally{}if(i=df(t,e,l,r),i!==null)return ii(i,t,r),Ug(i,e,r),!0}return!1}function Zf(t,e,i,r){if(r={lane:2,revertLane:Bd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Mu(t)){if(e)throw Error(s(479))}else e=df(t,i,r,2),e!==null&&ii(e,t,2)}function Mu(t){var e=t.alternate;return t===ve||e!==null&&e===ve}function Dg(t,e){bs=mu=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function Ug(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,G(t,i)}}var Eu={readContext:Ln,use:vu,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useLayoutEffect:hn,useInsertionEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useSyncExternalStore:hn,useId:hn,useHostTransitionStatus:hn,useFormState:hn,useActionState:hn,useOptimistic:hn,useMemoCache:hn,useCacheRefresh:hn,useEffectEvent:hn},Ng={readContext:Ln,use:vu,useCallback:function(t,e){return Yn().memoizedState=[t,e===void 0?null:e],t},useContext:Ln,useEffect:mg,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,Su(4194308,4,xg.bind(null,e,t),i)},useLayoutEffect:function(t,e){return Su(4194308,4,t,e)},useInsertionEffect:function(t,e){Su(4,2,t,e)},useMemo:function(t,e){var i=Yn();e=e===void 0?null:e;var r=t();if(Br){fn(!0);try{t()}finally{fn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Yn();if(i!==void 0){var l=i(e);if(Br){fn(!0);try{i(e)}finally{fn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=HS.bind(null,ve,t),[r.memoizedState,t]},useRef:function(t){var e=Yn();return t={current:t},e.memoizedState=t},useState:function(t){t=Vf(t);var e=t.queue,i=wg.bind(null,ve,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:kf,useDeferredValue:function(t,e){var i=Yn();return qf(i,t,e)},useTransition:function(){var t=Vf(!1);return t=Tg.bind(null,ve,t.queue,!0,!1),Yn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=ve,l=Yn();if(Te){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),tn===null)throw Error(s(349));(De&127)!==0||$m(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,mg(eg.bind(null,r,c,t),[t]),r.flags|=2048,Rs(9,{destroy:void 0},tg.bind(null,r,c,i,e),null),i},useId:function(){var t=Yn(),e=tn.identifierPrefix;if(Te){var i=Qi,r=Ki;i=(r&~(1<<32-mn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=gu++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=LS++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Wf,useFormState:cg,useActionState:cg,useOptimistic:function(t){var e=Yn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Zf.bind(null,ve,!0,i),i.dispatch=e,[t,e]},useMemoCache:Bf,useCacheRefresh:function(){return Yn().memoizedState=FS.bind(null,ve)},useEffectEvent:function(t){var e=Yn(),i={impl:t};return e.memoizedState=i,function(){if((Ge&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},Lg={readContext:Ln,use:vu,useCallback:yg,useContext:Ln,useEffect:Xf,useImperativeHandle:Sg,useInsertionEffect:_g,useLayoutEffect:vg,useMemo:Mg,useReducer:xu,useRef:pg,useState:function(){return xu(Sa)},useDebugValue:kf,useDeferredValue:function(t,e){var i=gn();return Eg(i,Ke.memoizedState,t,e)},useTransition:function(){var t=xu(Sa)[0],e=gn().memoizedState;return[typeof t=="boolean"?t:Wo(t),e]},useSyncExternalStore:Jm,useId:Rg,useHostTransitionStatus:Wf,useFormState:fg,useActionState:fg,useOptimistic:function(t,e){var i=gn();return ag(i,Ke,t,e)},useMemoCache:Bf,useCacheRefresh:Cg,useEffectEvent:gg},VS={readContext:Ln,use:vu,useCallback:yg,useContext:Ln,useEffect:Xf,useImperativeHandle:Sg,useInsertionEffect:_g,useLayoutEffect:vg,useMemo:Mg,useReducer:Hf,useRef:pg,useState:function(){return Hf(Sa)},useDebugValue:kf,useDeferredValue:function(t,e){var i=gn();return Ke===null?qf(i,t,e):Eg(i,Ke.memoizedState,t,e)},useTransition:function(){var t=Hf(Sa)[0],e=gn().memoizedState;return[typeof t=="boolean"?t:Wo(t),e]},useSyncExternalStore:Jm,useId:Rg,useHostTransitionStatus:Wf,useFormState:hg,useActionState:hg,useOptimistic:function(t,e){var i=gn();return Ke!==null?ag(i,Ke,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:Cg,useEffectEvent:gg};function jf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:L({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Kf={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=hi(),l=Ka(r);l.payload=e,i!=null&&(l.callback=i),e=Qa(t,l,r),e!==null&&(ii(e,t,r),Go(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=hi(),l=Ka(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Qa(t,l,r),e!==null&&(ii(e,t,r),Go(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=hi(),r=Ka(i);r.tag=2,e!=null&&(r.callback=e),e=Qa(t,r,i),e!==null&&(ii(e,t,i),Go(e,t,i))}};function Og(t,e,i,r,l,c,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,m):e.prototype&&e.prototype.isPureReactComponent?!Oo(i,r)||!Oo(l,c):!0}function zg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Kf.enqueueReplaceState(e,e.state,null)}function Fr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=L({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Pg(t){Ql(t)}function Ig(t){console.error(t)}function Bg(t){Ql(t)}function Tu(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Fg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Qf(t,e,i){return i=Ka(i),i.tag=3,i.payload={element:null},i.callback=function(){Tu(t,e)},i}function Hg(t){return t=Ka(t),t.tag=3,t}function Vg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Fg(e,i,r)}}var m=i.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){Fg(e,i,r),typeof l!="function"&&(rr===null?rr=new Set([this]):rr.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function GS(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&Ur(e,i,l,!0),i=On.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Vn===null?qu():i.alternate===null&&pn===0&&(pn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===cu?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),zd(t,r,l)),!1;case 22:return i.flags|=65536,r===cu?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),zd(t,r,l)),!1}throw Error(s(435,i.tag))}return zd(t,r,l),qu(),!1}if(Te)return e=On.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==_f&&(t=Error(s(422),{cause:r}),Io(Ei(t,i)))):(r!==_f&&(e=Error(s(423),{cause:r}),Io(Ei(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=Ei(r,i),l=Qf(t.stateNode,r,l),Rf(t,l),pn!==4&&(pn=2)),!1;var c=Error(s(520),{cause:r});if(c=Ei(c,i),nl===null?nl=[c]:nl.push(c),pn!==4&&(pn=2),e===null)return!0;r=Ei(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Qf(i.stateNode,r,t),Rf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(rr===null||!rr.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Hg(l),Vg(l,t,i,r),Rf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Jf=Error(s(461)),Sn=!1;function Tn(t,e,i,r){e.child=t===null?qm(e,null,i,r):Ir(e,t.child,i,r)}function Gg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var m={};for(var E in r)E!=="ref"&&(m[E]=r[E])}else m=r;return Nr(e),r=Of(t,e,i,m,c,l),E=zf(),t!==null&&!Sn?(Pf(t,e,l),ya(t,e,l)):(Te&&E&&iu(e),e.flags|=1,Tn(t,e,r,l),e.child)}function Xg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!hf(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,kg(t,e,c,r,l)):(t=eu(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!sd(t,l)){var m=c.memoizedProps;if(i=i.compare,i=i!==null?i:Oo,i(m,r)&&t.ref===e.ref)return ya(t,e,l)}return e.flags|=1,t=ma(c,r),t.ref=e.ref,t.return=e,e.child=t}function kg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(Oo(c,r)&&t.ref===e.ref)if(Sn=!1,e.pendingProps=r=c,sd(t,l))(t.flags&131072)!==0&&(Sn=!0);else return e.lanes=t.lanes,ya(t,e,l)}return $f(t,e,i,r,l)}function qg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return Yg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&lu(e,c!==null?c.cachePool:null),c!==null?Zm(e,c):wf(),jm(e);else return r=e.lanes=536870912,Yg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(lu(e,c.cachePool),Zm(e,c),tr(),e.memoizedState=null):(t!==null&&lu(e,null),wf(),tr());return Tn(t,e,l,i),e.child}function jo(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Yg(t,e,i,r,l){var c=Ef();return c=c===null?null:{parent:vn._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&lu(e,null),wf(),jm(e),t!==null&&Ur(t,e,r,!0),e.childLanes=l,null}function bu(t,e){return e=Au({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Wg(t,e,i){return Ir(e,t.child,null,i),t=bu(e,e.pendingProps),t.flags|=2,ui(e),e.memoizedState=null,t}function XS(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Te){if(r.mode==="hidden")return t=bu(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},jo(null,t);if(Uf(e),(t=en)?(t=xv(t,Ai),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},i=Dm(t),i.return=e,e.child=i,Rn=e,en=null)):t=null,t===null)throw Ya(e);return e.lanes=536870912,null}return bu(e,r)}var c=t.memoizedState;if(c!==null){var m=c.dehydrated;if(Uf(e),l)if(e.flags&256)e.flags&=-257,e=Wg(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(Sn||Ur(t,e,i,!1),l=(i&t.childLanes)!==0,Sn||l){if(Ja.current===null){if(r=tn,r!==null&&(m=Q(r,i),m!==0&&m!==c.retryLane))throw c.retryLane=m,Rr(t,m),ii(r,t,m),Jf;qu()}e=Wg(t,e,i)}else t=c.treeContext,en=Ci(m.nextSibling),Rn=e,Te=!0,qa=null,Ai=!1,t!==null&&Lm(e,t),e=bu(e,r),e.flags|=134221824;return e}return t=ma(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Cs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function $f(t,e,i,r,l){return Nr(e),i=Of(t,e,i,r,void 0,l),r=zf(),t!==null&&!Sn?(Pf(t,e,l),ya(t,e,l)):(Te&&r&&iu(e),e.flags|=1,Tn(t,e,i,l),e.child)}function Zg(t,e,i,r,l,c){return Nr(e),e.updateQueue=null,i=Qm(e,r,i,l),Km(t),r=zf(),t!==null&&!Sn?(Pf(t,e,c),ya(t,e,c)):(Te&&r&&iu(e),e.flags|=1,Tn(t,e,i,c),e.child)}function jg(t,e,i,r,l){if(Nr(e),e.stateNode===null){var c=vs,m=i.contextType;typeof m=="object"&&m!==null&&(c=Ln(m)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Kf,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},bf(e),m=i.contextType,c.context=typeof m=="object"&&m!==null?Ln(m):vs,c.state=e.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(jf(e,i,m,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&Kf.enqueueReplaceState(c,c.state,null),ko(e,r,c,l),Xo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,N=Fr(i,E);c.props=N;var K=c.context,rt=i.contextType;m=vs,typeof rt=="object"&&rt!==null&&(m=Ln(rt));var vt=i.getDerivedStateFromProps;rt=typeof vt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,rt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||K!==m)&&zg(e,c,r,m),ja=!1;var W=e.memoizedState;c.state=W,ko(e,r,c,l),Xo(),K=e.memoizedState,E||W!==K||ja?(typeof vt=="function"&&(jf(e,i,vt,r),K=e.memoizedState),(N=ja||Og(e,i,N,r,W,K,m))?(rt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=K),c.props=r,c.state=K,c.context=m,r=N):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,Af(t,e),m=e.memoizedProps,rt=Fr(i,m),c.props=rt,vt=e.pendingProps,W=c.context,K=i.contextType,N=vs,typeof K=="object"&&K!==null&&(N=Ln(K)),E=i.getDerivedStateFromProps,(K=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==vt||W!==N)&&zg(e,c,r,N),ja=!1,W=e.memoizedState,c.state=W,ko(e,r,c,l),Xo();var it=e.memoizedState;m!==vt||W!==it||ja||t!==null&&t.dependencies!==null&&su(t.dependencies)?(typeof E=="function"&&(jf(e,i,E,r),it=e.memoizedState),(rt=ja||Og(e,i,rt,r,W,it,N)||t!==null&&t.dependencies!==null&&su(t.dependencies))?(K||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,it,N),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,it,N)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&W===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&W===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=it),c.props=r,c.state=it,c.context=N,r=rt):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&W===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&W===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,Cs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Ir(e,t.child,null,l),e.child=Ir(e,null,i,l)):Tn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=ya(t,e,l),t}function Kg(t,e,i,r){return wr(),e.flags|=256,Tn(t,e,i,r),e.child}var td={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ed(t){return{baseLanes:t,cachePool:Fm()}}function nd(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=di),t}function Qg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,m;if((m=c)||(m=t!==null&&t.memoizedState===null?!1:(zn.current&2)!==0),m&&(l=!0,e.flags&=-129),m=(e.flags&32)!==0,e.flags&=-33,t===null){if(Te){if(l?$a(e):tr(),(t=en)?(t=xv(t,Ai),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},i=Dm(t),i.return=e,e.child=i,Rn=e,en=null)):t=null,t===null)throw Ya(e);return eh(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(tr(),l=e.mode,c=Au({mode:"hidden",children:c},l),r=Cr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=ed(i),r.childLanes=nd(t,m,i),e.memoizedState=td,jo(null,r)):($a(e),id(e,c))}var E=t.memoizedState;if(E!==null){var N=E.dehydrated;if(N!==null)return kS(t,e,c,m,r,N,E,i)}return l?(tr(),l=r.fallback,c=e.mode,E=t.child,N=E.sibling,r=ma(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,N!==null?l=ma(N,l):(l=Cr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,jo(null,r),r=e.child,l=t.child.memoizedState,l===null?l=ed(i):(c=l.cachePool,c!==null?(E=vn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Fm(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=nd(t,m,i),e.memoizedState=td,jo(t.child,r)):($a(e),i=t.child,t=i.sibling,i=ma(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(m=e.deletions,m===null?(e.deletions=[t],e.flags|=16):m.push(t)),e.child=i,e.memoizedState=null,i)}function id(t,e){return e=Au({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Au(t,e){return t=$n(22,t,null,e),t.lanes=0,t}function Ru(t,e,i){return Ir(e,t.child,null,i),t=id(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function kS(t,e,i,r,l,c,m,E){if(i)return e.flags&256?($a(e),e.flags&=-257,Ru(t,e,E)):e.memoizedState!==null?(tr(),e.child=t.child,e.flags|=128,null):(tr(),c=l.fallback,m=e.mode,l=Au({mode:"visible",children:l.children},m),c=Cr(c,m,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Ir(e,t.child,null,E),l=e.child,l.memoizedState=ed(E),l.childLanes=nd(t,r,E),e.memoizedState=td,jo(null,l));if($a(e),eh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var N=r.dgst;return r=N,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Io({value:l,source:null,stack:null})),Ru(t,e,E)}if(Sn||Ur(t,e,E,!1),r=(E&t.childLanes)!==0,Sn||r){if(Ja.current!==null)return Ru(t,e,E);if(r=tn,r!==null&&(l=Q(r,E),l!==0&&l!==m.retryLane))throw m.retryLane=l,Rr(t,l),ii(r,t,l),Jf;return th(c)||qu(),Ru(t,e,E)}return th(c)?(e.flags|=192,e.child=t.child,null):(t=m.treeContext,en=Ci(c.nextSibling),Rn=e,Te=!0,qa=null,Ai=!1,t!==null&&Lm(e,t),e=id(e,l.children),e.flags|=134221824,e)}function Jg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),ru(t.return,e,i)}function $g(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&pu(i)===null&&(e=t),t=t.sibling}return e}function Cu(t,e,i,r,l,c){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(m.isBackwards=e,m.rendering=null,m.renderingStartTime=0,m.last=r,m.tail=i,m.tailMode=l,m.treeForkCount=c)}function ad(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function rd(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var m=zn.current;if(e.flags&128)return qo(e,m),null;var E=(m&2)!==0;if(E?(m=m&1|2,e.flags|=128):m&=1,qo(e,m),l==="backwards"&&t!==null?(ad(t),Tn(t,e,r,i),ad(t)):Tn(t,e,r,i),r=Te?Po:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Jg(t,i,e);else if(t.tag===19)Jg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=$g(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,ad(e)),Cu(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&pu(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}Cu(e,!0,i,null,c,r);break;case"together":Cu(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=$g(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),Cu(e,!1,l,i,c,r)}return e.child}function t_(t,e,i){var r=e.pendingProps;return Wa(e,e.type,r.value),Tn(t,e,r.children,i),e.child}function ya(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),ar|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(Ur(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=ma(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=ma(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function sd(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&su(t)))}function qS(t,e,i){switch(e.tag){case 3:D(e,e.stateNode.containerInfo),Wa(e,vn,t.memoizedState.cache),wr();break;case 27:case 5:nt(e);break;case 4:D(e,e.stateNode.containerInfo);break;case 10:Wa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Uf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return $a(e),e.flags|=128,null;r=Ur(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Qg(t,e,i):($a(e),t=ya(t,e,i),t!==null?t.sibling:null)}$a(e);break;case 19:if(e.flags&128)return rd(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(Ur(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return rd(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),qo(e,zn.current),r)break;return null;case 22:return e.lanes=0,qg(t,e,i,e.pendingProps);case 24:Wa(e,vn,t.memoizedState.cache)}return ya(t,e,i)}function e_(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)Sn=!0;else{if(!sd(t,i)&&(e.flags&128)===0)return Sn=!1,qS(t,e,i);Sn=(t.flags&131072)!==0}else Sn=!1,Te&&(e.flags&1048576)!==0&&Nm(e,Po,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=zr(e.elementType),e.type=t,typeof t=="function")hf(t)?(r=Fr(t,r),e.tag=1,e=jg(null,e,t,r,i)):(e.tag=0,e=$f(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===q){e.tag=11,e=Gg(null,e,t,r,i);break t}else if(l===Mt){e.tag=14,e=Xg(null,e,t,r,i);break t}else if(l===ct){e.tag=10,e.type=t,e=t_(null,e,i);break t}}throw e=Ot(t)||t,Error(s(306,e,""))}}return e;case 0:return $f(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Fr(r,e.pendingProps),jg(t,e,r,l,i);case 3:t:{if(D(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,Af(t,e),ko(e,r,null,i);var m=e.memoizedState;if(r=m.cache,Wa(e,vn,r),r!==c.cache&&Sf(e,[vn],i,!0),Xo(),r=m.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:m.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=Kg(t,e,r,i);break t}else if(r!==l){l=Ei(Error(s(424)),e),Io(l),e=Kg(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(en=Ci(t.firstChild),Rn=e,Te=!0,qa=null,Ai=!0,i=qm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(wr(),r===l){e=ya(t,e,i);break t}Tn(t,e,r,i)}e=e.child}return e;case 26:return Cs(t,e),t===null?(i=Av(e.type,null,e.pendingProps,null))?e.memoizedState=i:Te||(e.stateNode=rv(e.type,e.pendingProps,ke.current,e)):e.memoizedState=Av(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return nt(e),t===null&&Te&&(r=e.stateNode=Mv(e.type,e.pendingProps,ke.current),Rn=e,Ai=!0,l=en,lr(e.type)?(nh=l,en=Ci(r.firstChild)):en=l),Tn(t,e,e.pendingProps.children,i),Cs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Te&&((l=r=en)&&(r=Fy(r,e.type,e.pendingProps,Ai),r!==null?(e.stateNode=r,Rn=e,en=Ci(r.firstChild),Ai=!1,l=!0):l=!1),l||Ya(e)),nt(e),l=e.type,c=e.pendingProps,m=t!==null?t.memoizedProps:null,r=c.children,Wd(l,c)?r=null:m!==null&&Wd(l,m)&&(e.flags|=32),e.memoizedState!==null&&(l=Of(t,e,OS,null,null,i),Ys._currentValue=l),Cs(t,e),Tn(t,e,r,i),e.child;case 6:return t===null&&Te&&((t=i=en)&&(i=Hy(i,e.pendingProps,Ai),i!==null?(e.stateNode=i,Rn=e,en=null,t=!0):t=!1),t||Ya(e)),null;case 13:return Qg(t,e,i);case 4:return D(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Ir(e,null,r,i):Tn(t,e,r,i),e.child;case 11:return Gg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,Cs(t,e),Tn(t,e,r,i),e.child;case 8:return Tn(t,e,e.pendingProps.children,i),e.child;case 12:return Tn(t,e,e.pendingProps.children,i),e.child;case 10:return t_(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Nr(e),l=Ln(l),r=r(l),e.flags|=1,Tn(t,e,r,i),e.child;case 14:return Xg(t,e,e.type,e.pendingProps,i);case 15:return kg(t,e,e.type,e.pendingProps,i);case 19:return rd(t,e,i);case 31:return XS(t,e,i);case 22:return qg(t,e,i,e.pendingProps);case 24:return Nr(e),r=Ln(vn),t===null?(l=Ef(),l===null&&(l=tn,c=yf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},bf(e),Wa(e,vn,l)):((t.lanes&i)!==0&&(Af(t,e),ko(e,null,null,i),Xo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Wa(e,vn,r)):(r=c.cache,Wa(e,vn,r),r!==l.cache&&Sf(e,[vn],i,!0))),Tn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:Te&&iu(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:Cs(t,e),Tn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function Ma(t){t.flags|=4}function od(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?Dv(e,r):Dv(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(P_())t.flags|=8192;else throw Pr=cu,Tf}else t.flags&=-16777217}function n_(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Uv(e))if(P_())t.flags|=8192;else throw Pr=cu,Tf}function wu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Vt():536870912,t.lanes|=e,Ls|=e)}function Ko(t,e){if(!Te)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function nn(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function YS(t,e,i){var r=e.pendingProps;switch(gf(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return nn(e),null;case 1:return nn(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),va(vn),T(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(ys(e)?Ma(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,vf())),nn(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(Ma(e),c!==null?(nn(e),n_(e,c)):(nn(e),od(e,l,null,r,i))):c?c!==t.memoizedState?(Ma(e),nn(e),n_(e,c)):(nn(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ma(e),nn(e),od(e,l,t,r,i)),null;case 27:if(gt(e),i=ke.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&Ma(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return nn(e),e.subtreeFlags&=-33554433,null}t=J.current,ys(e)?Om(e):(t=Mv(l,r,i),e.stateNode=t,Ma(e))}return nn(e),e.subtreeFlags&=-33554433,null;case 5:if(gt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&Ma(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return nn(e),e.subtreeFlags&=-33554433,null}if(c=J.current,ys(e))Om(e);else{var m=ol(ke.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?m.createElement("select",{is:r.is}):m.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?m.createElement(l,{is:r.is}):m.createElement(l)}}c[Ut]=e,c[Gt]=r;t:for(m=e.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break t;for(;m.sibling===null;){if(m.return===null||m.return===e)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}e.stateNode=c;t:switch(In(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ma(e)}}return nn(e),e.subtreeFlags&=-33554433,od(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&Ma(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=ke.current,ys(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=Rn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Ut]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||ev(t.nodeValue,i)),t||Ya(e,!0)}else t=ol(t).createTextNode(r),t[Ut]=e,e.stateNode=t}return nn(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=ys(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=e}else wr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;nn(e),t=!1}else i=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(ui(e),e):(ui(e),null);if((e.flags&128)!==0)throw Error(s(558))}return nn(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=ys(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Ut]=e}else wr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;nn(e),l=!1}else l=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ui(e),e):(ui(e),null)}return ui(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),wu(e,e.updateQueue),nn(e),null);case 4:return T(),t===null&&Gd(e.stateNode.containerInfo),e.flags|=67108864,nn(e),null;case 10:return va(e.type),nn(e),null;case 19:if(Nf(e),r=e.memoizedState,r===null)return nn(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Ko(r,!1);else{if(pn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=pu(t),c!==null){for(e.flags|=128,Ko(r,!1),t=c.updateQueue,e.updateQueue=t,wu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)wm(i,t),i=i.sibling;return qo(e,zn.current&1|2),Te&&ga(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&H()>Vu&&(e.flags|=128,l=!0,Ko(r,!1),e.lanes=4194304)}else{if(!l)if(t=pu(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,wu(e,t),Ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Te)return nn(e),null}else 2*H()-r.renderingStartTime>Vu&&i!==536870912&&(e.flags|=128,l=!0,Ko(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=H(),t.sibling=null,c=zn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||Te?qo(e,c):(i=c,te(On,e),te(zn,i),Vn===null&&(Vn=e)),Te&&ga(e,r.treeForkCount),t}return nn(e),null;case 22:case 23:return ui(e),Df(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(nn(e),e.subtreeFlags&6&&(e.flags|=8192)):nn(e),i=e.updateQueue,i!==null&&wu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&zt(Or),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),va(vn),nn(e),null;case 25:return null;case 30:return e.flags|=33554432,nn(e),null}throw Error(s(156,e.tag))}function WS(t,e){switch(gf(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return va(vn),T(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return gt(e),null;case 31:if(e.memoizedState!==null){if(ui(e),e.alternate===null)throw Error(s(340));wr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ui(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));wr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Nf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return T(),null;case 10:return va(e.type),null;case 22:case 23:return ui(e),Df(),t!==null&&zt(Or),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return va(vn),null;case 25:return null;default:return null}}function i_(t,e){switch(gf(e),e.tag){case 3:va(vn),T();break;case 26:case 27:case 5:gt(e);break;case 4:T();break;case 31:e.memoizedState!==null&&ui(e);break;case 13:ui(e);break;case 19:Nf(e);break;case 10:va(e.type);break;case 22:case 23:ui(e),Df(),t!==null&&zt(Or);break;case 24:va(vn)}}function Qo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,m=i.inst;r=c(),m.destroy=r}i=i.next}while(i!==l)}}catch(E){Ze(e,e.return,E)}}function er(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var m=r.inst,E=m.destroy;if(E!==void 0){m.destroy=void 0,l=e;var N=i,K=E;try{K()}catch(rt){Ze(l,N,rt)}}}r=r.next}while(r!==c)}}catch(rt){Ze(e,e.return,rt)}}function a_(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{Wm(e,i)}catch(r){Ze(t,t.return,r)}}}function r_(t,e,i){i.props=Fr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Ze(t,e,r)}}function Ji(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=ha(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=dv(c)),r=l.ref;break;case 7:if(t.stateNode===null){var m=new pi(t);p(t.child,!1,Iy,m,void 0,void 0),t.stateNode=m}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){Ze(t,e,E)}}function Pn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Ze(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Ze(t,e,l)}else i.current=null}function Du(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)vv(t.stateNode,e[i])}function s_(t){for(var e=t.return;e!==null&&(ud(e)&&vv(t.stateNode,e.stateNode),!ld(e));)e=e.return}function Jo(t){for(var e=t.return;e!==null&&(ud(e)&&By(t.stateNode,e.stateNode),!ld(e));)e=e.return}function ld(t){return t.tag===5||t.tag===3||t.tag===27}function ud(t){return t&&t.tag===7&&t.stateNode!==null}function cd(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Ze(t,t.return,l)}}function fd(t,e,i){try{var r=t.stateNode;xy(r,t.type,i,e),r[Gt]=e}catch(l){Ze(t,t.return,l)}}function o_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&lr(t.type)||t.tag===4}function dd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||o_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&lr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function hd(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=ji)),Du(t,r),be=!0;else if(l!==4&&(l===27&&(Du(t,r),r=null,lr(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(hd(t,e,i,r),t=t.sibling;t!==null;)hd(t,e,i,r),t=t.sibling}function Uu(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),Du(t,r),be=!0;else if(l!==4&&(l===27&&(Du(t,r),r=null,lr(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(Uu(t,e,i,r),t=t.sibling;t!==null;)Uu(t,e,i,r),t=t.sibling}function l_(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);In(e,r,i),e[Ut]=t,e[Gt]=i}catch(c){Ze(t,t.return,c)}}var Nu=!1,ci=null;function u_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Nu=!0)}var $i=null;function c_(){var t=$i;return $i=null,t}var ti=0;function ws(t,e,i,r,l){return ti=0,f_(t.child,e,i,r,l)}function f_(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(r!==null){var E=Kd(m);r.push(E),E.view&&(c=!0)}else c||Kd(m).view&&(c=!0);Nu=!0,cv(m,ti===0?e:e+"_"+ti,i),ti++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||f_(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function ta(t,e){for(;t!==null;)t.tag===5?fv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||ta(t.child,e)),t=t.sibling}function Lu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Lu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=pa(e.default,e.share),e!=="none"&&(ws(t,i,e,null,!1)||ta(t.child,!1))}t=t.sibling}}function pd(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=ha(r,i),c=pa(r.default,i.paired?r.share:r.enter);c!=="none"?ws(t,l,c,null,!1)?(Lu(t),i.paired||e||Is(t,r.onEnter)):ta(t.child,!1):Lu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pd(t,e),t=t.sibling;else Lu(t)}function md(t){if(ci!==null&&ci.size!==0){var e=ci;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=pa(i.default,i.share);if(c!=="none"&&(ws(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Is(t,i.onShare)):ta(t.child,!1)),e.delete(r),e.size===0)break}}}md(t)}t=t.sibling}}}function gd(t){if(t.tag===30){var e=t.memoizedProps,i=ha(e,t.stateNode),r=ci!==null?ci.get(i):void 0,l=pa(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(ws(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ci.delete(i),Is(t,e.onShare)):Is(t,e.onExit):ta(t.child,!1)),ci!==null&&md(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gd(t),t=t.sibling;else ci!==null&&md(t)}function d_(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=ha(e,t.stateNode);e=pa(e.default,e.update),t.flags&=-5,e!=="none"&&ws(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&d_(t);t=t.sibling}}function _d(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,ta(t.child,!1))}_d(t)}t=t.sibling}}function Ou(t){if(t.tag===30)t.stateNode.paired=null,ta(t.child,!1),_d(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ou(t),t=t.sibling;else _d(t)}function h_(t){for(t=t.child;t!==null;)t.tag===30?ta(t.child,!1):(t.subtreeFlags&33554432)!==0&&h_(t),t=t.sibling}function vd(t,e,i,r,l,c,m){for(var E=!1;e!==null;){if(e.tag===5){var N=e.stateNode;if(c!==null&&ti<c.length){var K=c[ti],rt=Kd(N);(K.view||rt.view)&&(E=!0);var vt;if(vt=(t.flags&4)===0)if(rt.clip)vt=!0;else{vt=K.rect;var W=rt.rect;vt=vt.y!==W.y||vt.x!==W.x||vt.height!==W.height||vt.width!==W.width}vt&&(t.flags|=4),rt.abs?rt=!K.abs:(K=K.rect,rt=rt.rect,rt=K.height!==rt.height||K.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&cv(N,ti===0?i:i+"_"+ti,l),E&&(t.flags&4)!==0||($i===null&&($i=[]),$i.push(N,ti===0?r:r+"_"+ti,e.memoizedProps)),ti++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&m?t.flags|=e.flags&32:vd(t,e.child,i,r,l,c,m)&&(E=!0));e=e.sibling}return E}function p_(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=ha(i,r),c=pa(i.default,i.update),m;m=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;ti=0,l=vd(r,E,l,l,c,m,!1),(t.flags&4)!==0&&l&&Is(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&p_(t);t=t.sibling}}var Cn=!1,qe=!1,ea=!1,xd=!1,m_=typeof WeakSet=="function"?WeakSet:Set,wn=null,na=!1,$o=!1,zu=!1,Sd=!1;function ZS(t,e,i){if(t=t.containerInfo,qd=Ws,t=xm(t),sf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{r.nodeType,m.nodeType}catch{r=null;break t}var E=0,N=-1,K=-1,rt=0,vt=0,W=t,it=null;e:for(;;){for(var It;W!==r||c!==0&&W.nodeType!==3||(N=E+c),W!==m||l!==0&&W.nodeType!==3||(K=E+l),W.nodeType===3&&(E+=W.nodeValue.length),(It=W.firstChild)!==null;)it=W,W=It;for(;;){if(W===t)break e;if(it===r&&++rt===c&&(N=E),it===m&&++vt===l&&(K=E),(It=W.nextSibling)!==null)break;W=it,it=W.parentNode}W=It}r=N===-1||K===-1?null:{start:N,end:K}}else r=null}r=r||{start:0,end:0}}else r=null;for(Yd={focusedElem:t,selectionRange:r},Ws=!1,i=(i&335544064)===i,wn=e,e=i?9270:1024;wn!==null;){if(t=wn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&gd(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&u_(t),Pu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&gd(r),Pu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&u_(t),Pu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,wn=r):(i&&d_(t),Pu(i))}}ci=null}function Pu(t){for(;wn!==null;){var e=wn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var m=Fr(e.type,l);i=c.getSnapshotBeforeUpdate(m,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){Ze(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)$d(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":$d(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ha(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=pa(l.default,l.update),l!=="none"&&ws(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,wn=r;break}wn=e.return}}function g_(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:ia(t,i),r&4&&Qo(5,i);break;case 1:if(ia(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(m){Ze(i,i.return,m)}else{var l=Fr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(m){Ze(i,i.return,m)}}r&64&&a_(i),r&512&&Ji(i,i.return);break;case 3:if(ia(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{Wm(t,e)}catch(m){Ze(i,i.return,m)}}break;case 27:e===null&&r&4&&l_(i);case 26:case 5:ia(t,i),e===null&&r&4&&cd(i),r&512&&Ji(i,i.return);break;case 12:ia(t,i);break;case 31:ia(t,i),r&4&&S_(t,i);break;case 13:ia(t,i),r&4&&y_(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=sy.bind(null,i),Vy(t,i))));break;case 22:if(r=i.memoizedState!==null||Cn,!r){var c=e!==null&&e.memoizedState!==null||qe;e=Cn,l=qe,Cn=r,(qe=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Fi(t,i,r)):ia(t,i),Cn=e,qe=l}break;case 30:ia(t,i),r&512&&Ji(i,i.return);break;case 7:r&512&&Ji(i,i.return);default:ia(t,i)}}function yd(t,e){for(t=t.child;t!==null;)__(t,e),t=t.sibling}function __(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,m=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(N){Ze(t,t.return,N)}Md(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,be=!0}catch(N){Ze(t,t.return,N)}break;case 18:try{var E=t.stateNode;e?uv(E,!0):uv(t.stateNode,!1)}catch(N){Ze(t,t.return,N)}break;case 22:case 23:t.memoizedState===null&&yd(t,e);break;default:yd(t,e)}}function Md(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:__(i,r);break t;case 22:i.memoizedState===null&&Md(i,r);break t;default:Md(i,r)}}t=t.sibling}}function v_(t){var e=t.alternate;e!==null&&(t.alternate=null,v_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&re(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var cn=null,ei=!1;function Ii(t,e,i){for(i=i.child;i!==null;)x_(t,e,i),i=i.sibling}function x_(t,e,i){if(ee&&typeof ee.onCommitFiberUnmount=="function")try{ee.onCommitFiberUnmount(ye,i)}catch{}switch(i.tag){case 26:qe||Pn(i,e),Ii(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!qe&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:qe||Pn(i,e),Jo(i);var r=cn,l=ei;lr(i.type)&&(cn=i.stateNode,ei=!1),Ii(t,e,i),Ev(i.stateNode,i.type,i.memoizedProps),cn=r,ei=l;break;case 5:qe||Pn(i,e),Jo(i);case 6:if(i.tag===6&&Jo(i),r=cn,l=ei,cn=null,Ii(t,e,i),cn=r,ei=l,cn!==null)if(ei)try{(cn.nodeType===9?cn.body:cn.nodeName==="HTML"?cn.ownerDocument.body:cn).removeChild(i.stateNode),be=!0}catch(c){Ze(i,e,c)}else try{cn.removeChild(i.stateNode),be=!0}catch(c){Ze(i,e,c)}break;case 18:cn!==null&&(ei?(t=cn,lv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Zs(t)):lv(cn,i.stateNode));break;case 4:r=cn,l=ei,cn=i.stateNode.containerInfo,ei=!0,Ii(t,e,i),cn=r,ei=l;break;case 0:case 11:case 14:case 15:er(2,i,e),qe||er(4,i,e),Ii(t,e,i);break;case 1:qe||(Pn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&r_(i,e,r)),Ii(t,e,i);break;case 21:Ii(t,e,i);break;case 22:qe=(r=qe)||i.memoizedState!==null,Ii(t,e,i),qe=r;break;case 30:Pn(i,e),Ii(t,e,i);break;case 7:qe||Pn(i,e),Ii(t,e,i);break;default:Ii(t,e,i)}}function S_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Zs(t)}catch(i){Ze(e,e.return,i)}}}function y_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Zs(t)}catch(i){Ze(e,e.return,i)}}function jS(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new m_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new m_),e;default:throw Error(s(435,t.tag))}}function Iu(t,e){var i=jS(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=oy.bind(null,t,r);r.then(l,l)}})}function Wn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],m=t,E=e,N=E;t:for(;N!==null;){switch(N.tag){case 27:if(lr(N.type)){cn=N.stateNode,ei=!1;break t}break;case 5:cn=N.stateNode,ei=!1;break t;case 3:case 4:cn=N.stateNode.containerInfo,ei=!0;break t}N=N.return}if(cn===null)throw Error(s(160));x_(m,E,c),cn=null,ei=!1,m=c.alternate,m!==null&&(m.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)M_(e,t,i),e=e.sibling}var Bi=null;function M_(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var m=r[c];m.ref.impl=m.nextImpl}Wn(e,t,i),Zn(t),l&4&&(er(3,t,t.return),Qo(3,t),er(5,t,t.return));break;case 1:Wn(e,t,i),Zn(t),l&512&&(qe||r===null||Pn(r,r.return)),l&64&&Cn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Bi,Wn(e,t,i),Zn(t),l&512&&(qe||r===null||Pn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Cn)t.stateNode=rv(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[He]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),In(r,e,i),r[Ut]=t,Ae(r),e=r;break t;case"link":if(c=wv("link","href",l).get(e+(i.href||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(m,1);break e}}r=l.createElement(e),In(r,e,i),l.head.appendChild(r);break;case"meta":if(c=wv("meta","content",l).get(e+(i.content||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(m,1);break e}}r=l.createElement(e),In(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Ut]=t,Ae(r),e=r}t.stateNode=e}else Cn||sh(c,t.type,t.stateNode);else t.stateNode=Cv(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||qe||e.parentNode.removeChild(e)):l.count--,i===null?Cn||sh(c,t.type,t.stateNode):Cv(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&fd(t,t.memoizedProps,r.memoizedProps);break;case 27:Wn(e,t,i),Zn(t),l&512&&(qe||r===null||Pn(r,r.return)),r!==null&&l&4&&fd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=ea,ea=!1,Wn(e,t,i),ea=c,Zn(t),l&512&&(qe||r===null||Pn(r,r.return)),t.flags&32){e=t.stateNode;try{Va(e,""),be=!0}catch(rt){Ze(t,t.return,rt)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,fd(t,e,r!==null?r.memoizedProps:e)),l&1024&&(xd=!0);break;case 6:if(Wn(e,t,i),Zn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,be=!0}catch(rt){Ze(t,t.return,rt)}}break;case 3:if(be=!1,Ju=null,c=Bi,Bi=ll(e.containerInfo),Wn(e,t,i),Bi=c,Zn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Zs(e.containerInfo)}catch(rt){Ze(t,t.return,rt)}xd&&(xd=!1,E_(t)),be=!1;break;case 4:l=ea,ea=Cn,r=Oi(),c=Bi,Bi=ll(t.stateNode.containerInfo),Wn(e,t,i),Zn(t),Bi=c,be&&$o&&(zu=!0),be=r,ea=l;break;case 12:Wn(e,t,i),Zn(t);break;case 31:Wn(e,t,i),Zn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Iu(t,e)));break;case 13:Wn(e,t,i),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Hu=H()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Iu(t,e)));break;case 22:c=t.memoizedState!==null,m=r!==null&&r.memoizedState!==null;var E=Cn,N=qe,K=ea;Cn=E||c,ea=K||c,qe=N||m,Wn(e,t,i),qe=N,ea=K,Cn=E,Zn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||m||Cn||qe||(e=m||qe,i=Cn,r=qe,Cn=c||Cn,qe=e,nr(t,2),Cn=i,qe=r),!c&&ea||yd(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,Iu(t,i))));break;case 19:Wn(e,t,i),Zn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Iu(t,e)));break;case 30:l&512&&(qe||r===null||Pn(r,r.return)),l=Oi(),c=$o,m=(i&335544064)===i,E=t.memoizedProps,$o=m&&pa(E.default,E.update)!=="none",Wn(e,t,i),Zn(t),m&&r!==null&&be&&(t.flags|=4),$o=c,be=l;break;case 21:break;case 7:l&512&&(qe||r===null||Pn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Wn(e,t,i),Zn(t)}}function Zn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(o_(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(ud(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(ld(l))break;l=l.return}var m=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,N=dd(t);Uu(t,N,E,m);break;case 5:var K=i.stateNode;i.flags&32&&(Va(K,""),i.flags&=-33);var rt=dd(t);Uu(t,rt,K,m);break;case 3:case 4:var vt=i.stateNode.containerInfo,W=dd(t);hd(t,W,vt,m);break;default:throw Error(s(161))}}catch(it){Ze(t,t.return,it)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function E_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;E_(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Ws=!0,e.reset(),Ws=!1),t=t.sibling}}function Ds(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)T_(e,t),e=e.sibling;else p_(e)}function T_(t,e){var i=t.alternate;if(i===null)pd(t,!1);else switch(t.tag){case 3:if(Sd=na=!1,c_(),Ds(e,t),!na&&!zu){if(t=$i,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];fv(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sd=!0}$i=null;break;case 5:Ds(e,t);break;case 4:r=na,na=!1,Ds(e,t),na&&(zu=!0),na=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?pd(t,!1):Ds(e,t));break;case 30:r=na,l=c_(),na=!1,Ds(e,t),na&&(t.flags|=4);var c=t.memoizedProps,m=t.stateNode;e=ha(c,m),m=ha(i.memoizedProps,m);var E=pa(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,ti=0,e=vd(t,i,e,m,E,c,!0),ti!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Is(t,t.memoizedProps.onUpdate),$i=l):l!==null&&(l.push.apply(l,$i),$i=l),na=(t.flags&32)!==0?!0:r;break;default:Ds(e,t)}}function ia(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)g_(t,e.alternate,e),e=e.sibling}function nr(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:er(4,i,i.return),nr(i,r);break;case 1:Pn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&r_(i,i.return,l),nr(i,r);break;case 27:(r&2)!==0&&Ev(i.stateNode,i.type,i.memoizedProps);case 5:Pn(i,i.return),i.tag!==5&&i.tag!==27||Jo(i),nr(i,r);break;case 6:Jo(i);break;case 26:Pn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||qe||l.parentNode.removeChild(l),nr(i,r);break;case 22:i.memoizedState===null&&nr(i,r);break;case 30:Pn(i,i.return),nr(i,r);break;case 7:Pn(i,i.return);default:nr(i,r)}t=t.sibling}}function Fi(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,m=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Fi(l,c,i),Qo(4,c);break;case 1:if(Fi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(rt){Ze(r,r.return,rt)}if(r=c,l=r.updateQueue,l!==null){var N=r.stateNode;try{var K=l.shared.hiddenCallbacks;if(K!==null)for(l.shared.hiddenCallbacks=null,l=0;l<K.length;l++)Ym(K[l],N)}catch(rt){Ze(r,r.return,rt)}}E&&m&64&&a_(c),Ji(c,c.return);break;case 27:(i&2)!==0&&l_(c);case 5:c.tag!==5&&c.tag!==27||s_(c),Fi(l,c,i),E&&r===null&&m&4&&cd(c),Ji(c,c.return);break;case 6:s_(c);break;case 26:N=c.stateNode,c.memoizedState!==null||N===null||Cn||sh(ll(N.ownerDocument),c.type,N),Fi(l,c,i),E&&r===null&&m&4&&cd(c),Ji(c,c.return);break;case 12:Fi(l,c,i);break;case 31:Fi(l,c,i),E&&m&4&&S_(l,c);break;case 13:Fi(l,c,i),E&&m&4&&y_(l,c);break;case 22:c.memoizedState===null&&Fi(l,c,i),Ji(c,c.return);break;case 30:Fi(l,c,i),Ji(c,c.return);break;case 7:Ji(c,c.return);default:Fi(l,c,i)}e=e.sibling}}function Ed(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Bo(i))}function Td(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Bo(t))}function Ri(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)b_(t,e,i,r),e=e.sibling;else l&&h_(e)}function b_(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Ou(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:Ri(t,e,i,r),c&2048&&Qo(9,e);break;case 1:Ri(t,e,i,r);break;case 3:Ri(t,e,i,r),l&&Sd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&Bo(c)));break;case 12:if(c&2048){Ri(t,e,i,r),c=e.stateNode;try{var m=e.memoizedProps,E=m.id,N=m.onPostCommit;typeof N=="function"&&N(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(K){Ze(e,e.return,K)}}else Ri(t,e,i,r);break;case 31:Ri(t,e,i,r);break;case 13:Ri(t,e,i,r);break;case 23:break;case 22:m=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&Ou(E),m._visibility&2?Ri(t,e,i,r):tl(t,e)):(l&&E!==null&&E.memoizedState!==null&&Ou(e),m._visibility&2?Ri(t,e,i,r):(m._visibility|=2,Us(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&Ed(E,e);break;case 24:Ri(t,e,i,r),c&2048&&Td(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(ta(c.child,!0),ta(e.child,!0))),Ri(t,e,i,r);break;default:Ri(t,e,i,r)}}function Us(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,m=e,E=i,N=r,K=m.flags;switch(m.tag){case 0:case 11:case 15:Us(c,m,E,N,l),Qo(8,m);break;case 23:break;case 22:var rt=m.stateNode;m.memoizedState!==null?rt._visibility&2?Us(c,m,E,N,l):tl(c,m):(rt._visibility|=2,Us(c,m,E,N,l)),l&&K&2048&&Ed(m.alternate,m);break;case 24:Us(c,m,E,N,l),l&&K&2048&&Td(m.alternate,m);break;default:Us(c,m,E,N,l)}e=e.sibling}}function tl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:tl(i,r),l&2048&&Ed(r.alternate,r);break;case 24:tl(i,r),l&2048&&Td(r.alternate,r);break;default:tl(i,r)}e=e.sibling}}var Hr=8192;function Vr(t,e,i){if(t.subtreeFlags&Hr)for(t=t.child;t!==null;)A_(t,e,i),t=t.sibling}function A_(t,e,i){switch(t.tag){case 26:Vr(t,e,i),t.flags&Hr&&(t.memoizedState!==null?eM(i,Bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Lv(i,t)));break;case 5:Vr(t,e,i),t.flags&Hr&&(t=t.stateNode,(e&335544128)===e&&Lv(i,t));break;case 3:case 4:var r=Bi;Bi=ll(t.stateNode.containerInfo),Vr(t,e,i),Bi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Hr,Hr=16777216,Vr(t,e,i),Hr=r):Vr(t,e,i));break;case 30:if((t.flags&Hr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ci===null&&(ci=new Map),ci.set(r,l)}Vr(t,e,i);break;default:Vr(t,e,i)}}function R_(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function el(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];wn=r,w_(r,t)}R_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)C_(t),t=t.sibling}function C_(t){switch(t.tag){case 0:case 11:case 15:el(t),t.flags&2048&&er(9,t,t.return);break;case 3:el(t);break;case 12:el(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Bu(t)):el(t);break;default:el(t)}}function Bu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];wn=r,w_(r,t)}R_(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:er(8,e,e.return),Bu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,Bu(e));break;default:Bu(e)}t=t.sibling}}function w_(t,e){for(;wn!==null;){var i=wn;switch(i.tag){case 0:case 11:case 15:er(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Bo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,wn=r;else t:for(i=t;wn!==null;){r=wn;var l=r.sibling,c=r.return;if(v_(r),r===i){wn=null;break t}if(l!==null){l.return=c,wn=l;break t}wn=c}}}var KS={getCacheForType:function(t){var e=Ln(vn),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Ln(vn).controller.signal}},QS=typeof WeakMap=="function"?WeakMap:Map,Ge=0,tn=null,Re=null,De=0,We=0,fi=null,ir=!1,Ns=!1,bd=!1,Ea=0,pn=0,ar=0,Gr=0,Fu=0,di=0,Ls=0,nl=null,ni=null,Ad=!1,Hu=0,D_=0,Vu=1/0,Gu=null,rr=null,dn=0,Hi=null,Xr=null,aa=0,Rd=0,Cd=null,U_=null,Os=null,zs=null,Ps=null,il=0,Xu=null;function hi(){return(Ge&2)!==0&&De!==0?De&-De:St.T!==null?Bd():mt()}function N_(){if(di===0)if((De&536870912)===0||Te){var t=oi;oi<<=1,(oi&3932160)===0&&(oi=262144),di=t}else di=536870912;return t=On.current,t!==null&&(t.flags|=32),di}function Is(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=dv(ha(t.memoizedProps,i))),zs===null&&(zs=[]),zs.push(e.bind(null,r))}}function ii(t,e,i){(t===tn&&(We===2||We===9)||t.cancelPendingCommit!==null)&&(Bs(t,0),sr(t,De,di,!1)),le(t,i),((Ge&2)===0||t!==tn)&&(t===tn&&((Ge&2)===0&&(Gr|=i),pn===4&&sr(t,De,di,!1)),ra(t))}function L_(t,e,i){if((Ge&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Li(t,e),l=r?ty(t,e):Dd(t,e,!0),c=r;do{if(l===0){Ns&&!r&&sr(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!JS(i)){l=Dd(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){e=m;t:{var E=t;l=nl;var N=E.current.memoizedState.isDehydrated;if(N&&(Bs(E,m).flags|=256),m=Dd(E,m,!1),m!==2&&m!==6){if(bd&&!N){E.errorRecoveryDisabledLanes|=c,Gr|=c,l=4;break t}c=ni,ni=l,c!==null&&(ni===null?ni=c:ni.push.apply(ni,c))}l=m}if(c=!1,l!==2)continue}}if(l===1){Bs(t,0),sr(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:sr(r,e,di,!ir);break t;case 2:ni=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=Hu+300-H(),10<l)){if(sr(r,e,di,!ir),Zi(r,0,!0)!==0)break t;aa=e,r.timeoutHandle=jd(O_.bind(null,r,i,ni,Gu,Ad,e,di,Gr,Ls,ir,c,"Throttled",-0,0),l);break t}O_(r,i,ni,Gu,Ad,e,di,Gr,Ls,ir,c,null,-0,0)}}break}while(!0);ra(t)}function O_(t,e,i,r,l,c,m,E,N,K,rt,vt,W,it){t.timeoutHandle=-1;var It=e.subtreeFlags,ne=(c&335544064)===c;if(vt=null,(ne||It&8192||(It&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ji},ci=null,A_(e,c,vt),ne&&(It=vt,ne=t.containerInfo,ne=(ne.nodeType===9?ne:ne.ownerDocument).__reactViewTransition,ne!=null&&(It.count++,It.waitingForViewTransition=!0,It=fl.bind(It),ne.finished.then(It,It))),It=(c&62914560)===c?Hu-H():(c&4194048)===c?D_-H():0,It=nM(vt,It),It!==null)){aa=c,t.cancelPendingCommit=It(G_.bind(null,t,e,c,i,r,l,m,E,N,K,rt,vt,null,W,it)),sr(t,c,m,!K);return}G_(t,e,c,i,r,l,m,E,N,K,rt,vt)}function JS(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!li(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function sr(t,e,i,r){e=Tr(t,e),e&=~Fu,e&=~Gr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-mn(l),m=1<<c;r[c]=-1,l&=~m}i!==0&&b(t,i,e)}function ku(){return(Ge&6)===0?(al(0),!1):!0}function wd(){if(Re!==null){if(We===0)var t=Re.return;else t=Re,_a=Dr=null,If(t),Ts=null,Vo=0,t=Re;for(;t!==null;)i_(t.alternate,t),t=t.return;Re=null}}function Bs(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,My(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),aa=0,wd(),tn=t,Re=i=ma(t.current,null),De=e,We=0,fi=null,ir=!1,Ns=Li(t,e),bd=!1,Ls=di=Fu=Gr=ar=pn=0,ni=nl=null,Ad=!1,Ea=Tr(t,e),Jl(),i}function z_(t,e){ve=null,St.H=Eu,e===Es||e===uu?(e=Gm(),We=3):e===Tf?(e=Gm(),We=4):We=e===Jf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,fi=e,Re===null&&(pn=1,Tu(t,Ei(e,t.current)))}function P_(){var t=On.current;return t===null?!0:(De&4194048)===De?Vn===null:(De&62914560)===De||(De&536870912)!==0?t===Vn:!1}function I_(){var t=St.H;return St.H=Eu,t===null?Eu:t}function B_(){var t=St.A;return St.A=KS,t}function qu(){pn=4,ir||(De&4194048)!==De&&On.current!==null||(Ns=!0),(ar&134217727)===0&&(Gr&134217727)===0||tn===null||sr(tn,De,di,!1)}function Dd(t,e,i){var r=Ge;Ge|=2;var l=I_(),c=B_();(tn!==t||De!==e)&&(Gu=null,Bs(t,e)),e=!1;var m=pn;t:do try{if(We!==0&&Re!==null){var E=Re,N=fi;switch(We){case 8:wd(),m=6;break t;case 3:case 2:case 9:case 6:On.current===null&&(e=!0);var K=We;if(We=0,fi=null,Fs(t,E,N,K),i&&Ns){m=0;break t}break;default:K=We,We=0,fi=null,Fs(t,E,N,K)}}$S(),m=pn;break}catch(rt){z_(t,rt)}while(!0);return e&&t.shellSuspendCounter++,_a=Dr=null,Ge=r,St.H=l,St.A=c,Re===null&&(tn=null,De=0,Jl()),m}function $S(){for(;Re!==null;)F_(Re)}function ty(t,e){var i=Ge;Ge|=2;var r=I_(),l=B_();tn!==t||De!==e?(Gu=null,Vu=H()+500,Bs(t,e)):Ns=Li(t,e);t:do try{if(We!==0&&Re!==null){e=Re;var c=fi;e:switch(We){case 1:We=0,fi=null,Fs(t,e,c,1);break;case 2:case 9:if(Hm(c)){We=0,fi=null,H_(e);break}e=function(){We!==2&&We!==9||tn!==t||(We=7),ra(t)},c.then(e,e);break t;case 3:We=7;break t;case 4:We=5;break t;case 7:Hm(c)?(We=0,fi=null,H_(e)):(We=0,fi=null,Fs(t,e,c,7));break;case 5:var m=null;switch(Re.tag){case 26:m=Re.memoizedState;case 5:case 27:var E=Re;if(m?Uv(m):E.stateNode.complete){We=0,fi=null;var N=E.sibling;if(N!==null)Re=N;else{var K=E.return;K!==null?(Re=K,Yu(K)):Re=null}break e}}We=0,fi=null,Fs(t,e,c,5);break;case 6:We=0,fi=null,Fs(t,e,c,6);break;case 8:wd(),pn=6;break t;default:throw Error(s(462))}}ey();break}catch(rt){z_(t,rt)}while(!0);return _a=Dr=null,St.H=r,St.A=l,Ge=i,Re!==null?0:(tn=null,De=0,Jl(),pn)}function ey(){for(;Re!==null&&!Pt();)F_(Re)}function F_(t){var e=e_(t.alternate,t,Ea);t.memoizedProps=t.pendingProps,e===null?Yu(t):Re=e}function H_(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=Zg(i,e,e.pendingProps,e.type,void 0,De);break;case 11:e=Zg(i,e,e.pendingProps,e.type.render,e.ref,De);break;case 5:If(e);var r=e;r===Rn&&(Te?(au(r),r.tag===5&&r.stateNode!=null&&(en=r.stateNode)):(au(r),Te=!0));default:i_(i,e),e=Re=wm(e,Ea),e=e_(i,e,Ea)}t.memoizedProps=t.pendingProps,e===null?Yu(t):Re=e}function Fs(t,e,i,r){_a=Dr=null,If(e),Ts=null,Vo=0;var l=e.return;try{if(GS(t,l,e,i,De)){pn=1,Tu(t,Ei(i,t.current)),Re=null;return}}catch(c){if(l!==null)throw Re=l,c;pn=1,Tu(t,Ei(i,t.current)),Re=null;return}e.flags&32768?(Te||r===1?t=!0:Ns||(De&536870912)!==0?t=!1:(ir=t=!0,(r===2||r===9||r===3||r===6)&&(r=On.current,r!==null&&r.tag===13&&(r.flags|=16384))),V_(e,t)):Yu(e)}function Yu(t){var e=t;do{if((e.flags&32768)!==0){V_(e,ir);return}t=e.return;var i=YS(e.alternate,e,Ea);if(i!==null){Re=i;return}if(e=e.sibling,e!==null){Re=e;return}Re=e=t}while(e!==null);pn===0&&(pn=5)}function V_(t,e){do{var i=WS(t.alternate,t);if(i!==null){i.flags&=32767,Re=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){Re=t;return}Re=t=i}while(t!==null);pn=6,Re=null}function G_(t,e,i,r,l,c,m,E,N,K,rt,vt){t.cancelPendingCommit=null;do Wu();while(dn!==0);if((Ge&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===tn&&(Re=tn=null,De=0),Xr=e,Hi=t,aa=i,Cd=l,U_=r,ny(t,e,i,m,E,N,vt)}}function ny(t,e,i,r,l,c,m){var E=e.lanes|e.childLanes;if(Rd=E,E|=ff,sn(t,i,E,r,l,c),zs=null,(i&335544064)===i?(Ps=DS(t),r=10262):(Ps=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,ly(yt,function(){return Od(),null})):(t.callbackNode=null,t.callbackPriority=0),Nu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=St.T,St.T=null,l=Ht.p,Ht.p=2,c=Ge,Ge|=4;try{ZS(t,e,i)}finally{Ge=c,Ht.p=l,St.T=r}}dn=1,Nu?Os=Cy(m,t.containerInfo,Ps,Ud,Nd,ay,Ld,Od,iy):(Ud(),Nd(),Ld())}function iy(t){if(dn!==0){var e=Hi.onRecoverableError;e(t,{componentStack:null})}}function ay(){dn===3&&(dn=0,T_(Xr,Hi),dn=4)}function Ud(){if(dn===1){dn=0;var t=Hi,e=Xr,i=aa,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=St.T,St.T=null;var l=Ht.p;Ht.p=2;var c=Ge;Ge|=4;try{$o=zu=!1,M_(e,t,i),i=Yd;var m=xm(t.containerInfo),E=i.focusedElem,N=i.selectionRange;if(m!==E&&E&&E.ownerDocument&&vm(E.ownerDocument.documentElement,E)){if(N!==null&&sf(E)){var K=N.start,rt=N.end;if(rt===void 0&&(rt=K),"selectionStart"in E)E.selectionStart=K,E.selectionEnd=Math.min(rt,E.value.length);else{var vt=E.ownerDocument||document,W=vt&&vt.defaultView||window;if(W.getSelection){var it=W.getSelection(),It=E.textContent.length,ne=Math.min(N.start,It),xe=N.end===void 0?ne:Math.min(N.end,It);!it.extend&&ne>xe&&(m=xe,xe=ne,ne=m);var j=_m(E,ne),V=_m(E,xe);if(j&&V&&(it.rangeCount!==1||it.anchorNode!==j.node||it.anchorOffset!==j.offset||it.focusNode!==V.node||it.focusOffset!==V.offset)){var tt=vt.createRange();tt.setStart(j.node,j.offset),it.removeAllRanges(),ne>xe?(it.addRange(tt),it.extend(V.node,V.offset)):(tt.setEnd(V.node,V.offset),it.addRange(tt))}}}}for(vt=[],it=E;it=it.parentNode;)it.nodeType===1&&vt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<vt.length;E++){var _t=vt[E];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}Ws=!!qd,Yd=qd=null}finally{Ge=c,Ht.p=l,St.T=r}}t.current=e,dn=2}}function Nd(){if(dn===2){dn=0;var t=Hi,e=Xr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=St.T,St.T=null;var r=Ht.p;Ht.p=2;var l=Ge;Ge|=4;try{g_(t,e.alternate,e)}finally{Ge=l,Ht.p=r,St.T=i}}dn=3}}function Ld(){if(dn===4||dn===3){dn=0;var t=Os;Os=null,he();var e=Hi,i=Xr,r=aa,l=U_,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?dn=5:(dn=0,Xr=Hi=null,X_(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(rr=null),B(r),i=i.stateNode,ee&&typeof ee.onCommitFiberRoot=="function")try{ee.onCommitFiberRoot(ye,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=St.T,c=Ht.p,Ht.p=2,St.T=null;try{for(var m=e.onRecoverableError,E=0;E<l.length;E++){var N=l[E];m(N.value,{componentStack:N.stack})}}finally{St.T=i,Ht.p=c}}if(l=zs,m=Ps,Ps=null,l!==null&&(zs=null,m===null&&(m=[]),t!==null))for(N=0;N<l.length;N++)i=(0,l[N])(m),i!==void 0&&t.finished.finally(i);(aa&3)!==0&&Wu(),ra(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===Xu?il++:(il=0,Xu=e):(il=0,Xu=null),al(0)}}function X_(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Bo(e)))}function Wu(){return Os!==null&&(Os.skipTransition(),Os=null),Ud(),Nd(),Ld(),Od()}function Od(){if(dn!==5)return!1;var t=Hi,e=Rd;Rd=0;var i=B(aa),r=St.T,l=Ht.p;try{Ht.p=32>i?32:i,St.T=null,i=Cd,Cd=null;var c=Hi,m=aa;if(dn=0,Xr=Hi=null,aa=0,(Ge&6)!==0)throw Error(s(331));var E=Ge;if(Ge|=4,C_(c.current),b_(c,c.current,m,i),Ge=E,al(0,!1),ee&&typeof ee.onPostCommitFiberRoot=="function")try{ee.onPostCommitFiberRoot(ye,c)}catch{}return!0}finally{Ht.p=l,St.T=r,X_(t,e)}}function k_(t,e,i){e=Ei(i,e),e=Qf(t.stateNode,e,2),t=Qa(t,e,2),t!==null&&(le(t,2),ra(t))}function Ze(t,e,i){if(t.tag===3)k_(t,t,i);else for(;e!==null;){if(e.tag===3){k_(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(rr===null||!rr.has(r))){t=Ei(i,t),i=Hg(2),r=Qa(e,i,2),r!==null&&(Vg(i,r,e,t),le(r,2),ra(r));break}}e=e.return}}function zd(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new QS;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(bd=!0,l.add(i),t=ry.bind(null,t,e,i),e.then(t,t))}function ry(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,tn===t&&(De&i)===i&&((pn===4||pn===3&&(De&62914560)===De&&300>H()-Hu)&&(Ge&2)===0?Bs(t,0):Fu|=i,Ls===De&&(Ls=0)),ra(t)}function q_(t,e){e===0&&(e=Vt()),t=Rr(t,e),t!==null&&(le(t,e),ra(t))}function sy(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),q_(t,i)}function oy(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),q_(t,i)}function ly(t,e){return ae(t,e)}var Hs=null,Vs=null,Pd=!1,Zu=!1,Id=!1,or=0;function ra(t){t!==Vs&&t.next===null&&(Vs===null?Hs=Vs=t:Vs=Vs.next=t),Zu=!0,Pd||(Pd=!0,cy())}function al(t,e){if(!Id&&Zu){Id=!0;do for(var i=!1,r=Hs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var m=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-mn(42|t)+1)-1,c&=l&~(m&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,j_(r,c))}else c=De,c=Zi(r,r===tn?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Li(r,c)||(i=!0,j_(r,c));r=r.next}while(i);Id=!1}}function uy(){Y_()}function Y_(){Zu=Pd=!1;var t=0;or!==0&&yy()&&(t=or);for(var e=H(),i=null,r=Hs;r!==null;){var l=r.next,c=W_(r,e);c===0?(r.next=null,i===null?Hs=l:i.next=l,l===null&&(Vs=i)):(i=r,(t!==0||(c&3)!==0)&&(Zu=!0)),r=l}dn!==0&&dn!==5||al(t),or!==0&&(or=0)}function W_(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var m=31-mn(c),E=1<<m,N=l[m];N===-1?((E&i)===0||(E&r)!==0)&&(l[m]=pt(E,e)):N<=e&&(t.expiredLanes|=E),c&=~E}if(e=tn,i=De,i=Zi(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(We===2||We===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Zt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Li(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&Zt(r),B(i)){case 2:case 8:i=qt;break;case 32:i=yt;break;case 268435456:i=jt;break;default:i=yt}return r=Z_.bind(null,t),i=ae(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&Zt(r),t.callbackPriority=2,t.callbackNode=null,2}function Z_(t,e){if(dn!==0&&dn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Wu()&&t.callbackNode!==i)return null;var r=De;return r=Zi(t,t===tn?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(L_(t,r,e),W_(t,H()),t.callbackNode!=null&&t.callbackNode===i?Z_.bind(null,t):null)}function j_(t,e){if(Wu())return null;L_(t,e,!0)}function cy(){Ey(function(){(Ge&6)!==0?ae(Nt,uy):Y_()})}function Bd(){if(or===0){var t=Lr;t===0&&(t=Qn,Qn<<=1,(Qn&261888)===0&&(Qn=256)),or=t}return or}function K_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:kl(t)}function fy(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=K_((l[Gt]||null).action),m=r.submitter;m&&(e=(e=m[Gt]||null)?K_(e.formAction):m.getAttribute("formAction"),e!==null&&(c=e,m=null));var E=new Zl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(or!==0){var N=new FormData(l,m);Yf(i,{pending:!0,data:N,method:l.method,action:c},null,N)}}else typeof c=="function"&&(E.preventDefault(),N=new FormData(l,m),Yf(i,{pending:!0,data:N,method:l.method,action:c},c,N))},currentTarget:l}]})}}for(var Fd=0;Fd<cf.length;Fd++){var Hd=cf[Fd],dy=Hd.toLowerCase(),hy=Hd[0].toUpperCase()+Hd.slice(1);Pi(dy,"on"+hy)}Pi(Mm,"onAnimationEnd"),Pi(Em,"onAnimationIteration"),Pi(Tm,"onAnimationStart"),Pi("dblclick","onDoubleClick"),Pi("focusin","onFocus"),Pi("focusout","onBlur"),Pi(MS,"onTransitionRun"),Pi(ES,"onTransitionStart"),Pi(TS,"onTransitionCancel"),Pi(bm,"onTransitionEnd"),on("onMouseEnter",["mouseout","mouseover"]),on("onMouseLeave",["mouseout","mouseover"]),on("onPointerEnter",["pointerout","pointerover"]),on("onPointerLeave",["pointerout","pointerover"]),Ee("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ee("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ee("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ee("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ee("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ee("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),py=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(rl));function Q_(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var m=r.length-1;0<=m;m--){var E=r[m],N=E.instance,K=E.currentTarget;if(E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=K;try{c(l)}catch(rt){Ql(rt)}l.currentTarget=null,c=N}else for(m=0;m<r.length;m++){if(E=r[m],N=E.instance,K=E.currentTarget,E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=K;try{c(l)}catch(rt){Ql(rt)}l.currentTarget=null,c=N}}}}function Ce(t,e){var i=e[se];i===void 0&&(i=e[se]=new Set);var r=t+"__bubble";i.has(r)||(J_(e,t,2,!1),i.add(r))}function Vd(t,e,i){var r=0;e&&(r|=4),J_(i,t,r,e)}var ju="_reactListening"+Math.random().toString(36).slice(2);function Gd(t){if(!t[ju]){t[ju]=!0,me.forEach(function(i){i!=="selectionchange"&&(py.has(i)||Vd(i,!1,t),Vd(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ju]||(e[ju]=!0,Vd("selectionchange",!1,e))}}function J_(t,e,i,r){switch(Vv(e)){case 2:var l=sM;break;case 8:l=oM;break;default:l=lh}i=l.bind(null,e,i,t),l=void 0,!jc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Xd(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var m=r.tag;if(m===3||m===4){var E=r.stateNode.containerInfo;if(E===l)break;if(m===4)for(m=r.return;m!==null;){var N=m.tag;if((N===3||N===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;E!==null;){if(m=Be(E),m===null)return;if(N=m.tag,N===5||N===6||N===26||N===27){r=c=m;continue t}E=E.parentNode}}r=r.return}Jp(function(){var K=c,rt=Wc(i),vt=[];t:{var W=Am.get(t);if(W!==void 0){var it=Zl,It=t;switch(t){case"keypress":if(Yl(i)===0)break t;case"keydown":case"keyup":it=Jx;break;case"focusin":It="focus",it=$c;break;case"focusout":It="blur",it=$c;break;case"beforeblur":case"afterblur":it=$c;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=Hx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=iS;break;case Mm:case Em:case Tm:it=Xx;break;case bm:it=rS;break;case"scroll":case"scrollend":it=Bx;break;case"wheel":it=oS;break;case"copy":case"cut":case"paste":it=qx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=im;break;case"submit":it=eS;break;case"toggle":case"beforetoggle":it=uS}var ne=(e&4)!==0,xe=!ne&&(t==="scroll"||t==="scrollend"),j=ne?W!==null?W+"Capture":null:W;ne=[];for(var V=K,tt;V!==null;){var _t=V;if(tt=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||tt===null||j===null||(_t=Ro(V,j),_t!=null&&ne.push(sl(V,_t,tt))),xe)break;V=V.return}0<ne.length&&(W=new it(W,It,null,i,rt),vt.push({event:W,listeners:ne}))}}if((e&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",it&&i!==Yc&&(It=i.relatedTarget||i.fromElement)&&(Be(It)||It[$t]))break t;(W||it)&&(It=rt.window===rt?rt:(it=rt.ownerDocument)?it.defaultView||it.parentWindow:window,W?(it=i.relatedTarget||i.toElement,W=K,it=it?Be(it):null,it!==null&&(xe=f(it),ne=it.tag,it!==xe||ne!==5&&ne!==27&&ne!==6)&&(it=null)):(W=null,it=K),W!==it&&(ne=em,_t="onMouseLeave",j="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(ne=im,_t="onPointerLeave",j="onPointerEnter",V="pointer"),xe=W==null?It:ln(W),tt=it==null?It:ln(it),It=new ne(_t,V+"leave",W,i,rt),It.target=xe,It.relatedTarget=tt,_t=null,Be(rt)===K&&(ne=new ne(j,V+"enter",it,i,rt),ne.target=tt,ne.relatedTarget=xe,_t=ne),xe=_t,ne=W&&it?F(W,it,my):null,W!==null&&$_(vt,It,W,ne,!1),it!==null&&xe!==null&&$_(vt,xe,it,ne,!0)))}t:{if(W=K?ln(K):window,it=W.nodeName&&W.nodeName.toLowerCase(),it==="select"||it==="input"&&W.type==="file")var Wt=fm;else if(um(W))if(dm)Wt=xS;else{Wt=_S;var Ue=gS}else it=W.nodeName,!it||it.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?K&&Ao(K.elementType)&&(Wt=fm):Wt=vS;if(Wt&&(Wt=Wt(t,K))){cm(vt,Wt,i,rt);break t}Ue&&Ue(t,W,K)}switch(Ue=K?ln(K):window,t){case"focusin":(um(Ue)||Ue.contentEditable==="true")&&(ms=Ue,of=K,zo=null);break;case"focusout":zo=of=ms=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Sm(vt,i,rt);break;case"selectionchange":if(yS)break;case"keydown":case"keyup":Sm(vt,i,rt)}var oe;if(ef)t:{switch(t){case"compositionstart":var fe="onCompositionStart";break t;case"compositionend":fe="onCompositionEnd";break t;case"compositionupdate":fe="onCompositionUpdate";break t}fe=void 0}else ps?om(t,i)&&(fe="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(fe="onCompositionStart");fe&&(am&&i.locale!=="ko"&&(ps||fe!=="onCompositionStart"?fe==="onCompositionEnd"&&ps&&(oe=$p()):(Ga=rt,Kc="value"in Ga?Ga.value:Ga.textContent,ps=!0)),Ue=Ku(K,fe),0<Ue.length&&(fe=new nm(fe,t,null,i,rt),vt.push({event:fe,listeners:Ue}),oe?fe.data=oe:(oe=lm(i),oe!==null&&(fe.data=oe)))),(oe=fS?dS(t,i):hS(t,i))&&(fe=Ku(K,"onBeforeInput"),0<fe.length&&(Ue=new nm("onBeforeInput","beforeinput",null,i,rt),vt.push({event:Ue,listeners:fe}),Ue.data=oe)),fy(vt,t,K,i,rt)}Q_(vt,e)})}function sl(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Ku(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Ro(t,i),l!=null&&r.unshift(sl(t,l,c)),l=Ro(t,e),l!=null&&r.push(sl(t,l,c))),t.tag===3)return r;t=t.return}return[]}function my(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function $_(t,e,i,r,l){for(var c=e._reactName,m=[];i!==null&&i!==r;){var E=i,N=E.alternate,K=E.stateNode;if(E=E.tag,N!==null&&N===r)break;E!==5&&E!==26&&E!==27||K===null||(N=K,l?(K=Ro(i,c),K!=null&&m.unshift(sl(i,K,N))):l||(K=Ro(i,c),K!=null&&m.push(sl(i,K,N)))),i=i.return}m.length!==0&&t.push({event:e,listeners:m})}var gy=/\r\n?/g,_y=/\u0000|\uFFFD/g;function tv(t){return(typeof t=="string"?t:""+t).replace(gy,`
`).replace(_y,"")}function ev(t,e){return e=tv(e),tv(t)===e}function je(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||Va(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&Va(t,""+r);else return;break;case"className":Ha(t,"class",r);break;case"tabIndex":Ha(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ha(t,i,r);break;case"style":Xl(t,r,c);return;case"data":if(e!=="object"){Ha(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=kl(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&je(t,e,"name",l.name,l,null),je(t,e,"formEncType",l.formEncType,l,null),je(t,e,"formMethod",l.formMethod,l,null),je(t,e,"formTarget",l.formTarget,l,null)):(je(t,e,"encType",l.encType,l,null),je(t,e,"method",l.method,l,null),je(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=kl(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=ji);return;case"onScroll":r!=null&&Ce("scroll",t);return;case"onScrollEnd":r!=null&&Ce("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=kl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":Ce("beforetoggle",t),Ce("toggle",t),os(t,"popover",r);break;case"xlinkActuate":zi(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":zi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":zi(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":zi(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":zi(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":zi(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":zi(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":zi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":zi(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":os(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=kc.get(i)||i,os(t,i,r);else return}be=!0}function kd(t,e,i,r,l,c){switch(i){case"style":Xl(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")Va(t,r);else if(typeof r=="number"||typeof r=="bigint")Va(t,""+r);else return;break;case"onScroll":r!=null&&Ce("scroll",t);return;case"onScrollEnd":r!=null&&Ce("scrollend",t);return;case"onClick":r!=null&&(t.onclick=ji);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Oe.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Gt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}be=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):os(t,i,r)}return}be=!0}function In(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ce("error",t),Ce("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var m=i[c];if(m!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:je(t,e,c,m,i,null)}}l&&je(t,e,"srcSet",i.srcSet,i,null),r&&je(t,e,"src",i.src,i,null);return;case"input":Ce("invalid",t);var E=c=m=l=null,N=null,K=null;for(r in i)if(i.hasOwnProperty(r)){var rt=i[r];if(rt!=null)switch(r){case"name":l=rt;break;case"type":m=rt;break;case"checked":N=rt;break;case"defaultChecked":K=rt;break;case"value":c=rt;break;case"defaultValue":E=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,e));break;default:je(t,e,r,rt,i,null)}}bo(t,c,E,N,K,m,l,!1);return;case"select":Ce("invalid",t),r=m=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":m=E;break;case"multiple":r=E;default:je(t,e,l,E,i,null)}e=c,i=m,t.multiple=!!r,e!=null?fa(t,!!r,e,!1):i!=null&&fa(t,!!r,i,!0);return;case"textarea":Ce("invalid",t),c=l=r=null;for(m in i)if(i.hasOwnProperty(m)&&(E=i[m],E!=null))switch(m){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:je(t,e,m,E,i,null)}fs(t,r,l,c);return;case"option":for(N in i)if(i.hasOwnProperty(N)&&(r=i[N],r!=null))switch(N){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:je(t,e,N,r,i,null)}return;case"dialog":Ce("beforetoggle",t),Ce("toggle",t),Ce("cancel",t),Ce("close",t);break;case"iframe":case"object":Ce("load",t);break;case"video":case"audio":for(r=0;r<rl.length;r++)Ce(rl[r],t);break;case"image":Ce("error",t),Ce("load",t);break;case"details":Ce("toggle",t);break;case"embed":case"source":case"link":Ce("error",t),Ce("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in i)if(i.hasOwnProperty(K)&&(r=i[K],r!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:je(t,e,K,r,i,null)}return;default:if(Ao(e)){for(rt in i)i.hasOwnProperty(rt)&&(r=i[rt],r!==void 0&&kd(t,e,rt,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&je(t,e,E,r,i,null))}var vy={};function xy(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,m=null,E=null,N=null,K=null,rt=null;for(it in i){var vt=i[it];if(i.hasOwnProperty(it)&&vt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":N=vt;default:r.hasOwnProperty(it)||je(t,e,it,null,r,vt)}}for(var W in r){var it=r[W];if(vt=i[W],r.hasOwnProperty(W)&&(it!=null||vt!=null))switch(W){case"type":it!==vt&&(be=!0),c=it;break;case"name":it!==vt&&(be=!0),l=it;break;case"checked":it!==vt&&(be=!0),K=it;break;case"defaultChecked":it!==vt&&(be=!0),rt=it;break;case"value":it!==vt&&(be=!0),m=it;break;case"defaultValue":it!==vt&&(be=!0),E=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,e));break;default:it!==vt&&je(t,e,W,it,r,vt)}}ls(t,m,E,N,K,rt,c,l);return;case"select":it=m=E=W=null;for(c in i)if(N=i[c],i.hasOwnProperty(c)&&N!=null)switch(c){case"value":break;case"multiple":it=N;default:r.hasOwnProperty(c)||je(t,e,c,null,r,N)}for(l in r)if(c=r[l],N=i[l],r.hasOwnProperty(l)&&(c!=null||N!=null))switch(l){case"value":c!==N&&(be=!0),W=c;break;case"defaultValue":c!==N&&(be=!0),E=c;break;case"multiple":c!==N&&(be=!0),m=c;default:c!==N&&je(t,e,l,c,r,N)}e=E,i=m,r=it,W!=null?fa(t,!!i,W,!1):!!r!=!!i&&(e!=null?fa(t,!!i,e,!0):fa(t,!!i,i?[]:"",!1));return;case"textarea":it=W=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:je(t,e,E,null,r,l)}for(m in r)if(l=r[m],c=i[m],r.hasOwnProperty(m)&&(l!=null||c!=null))switch(m){case"value":l!==c&&(be=!0),W=l;break;case"defaultValue":l!==c&&(be=!0),it=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&je(t,e,m,l,r,c)}cs(t,W,it);return;case"option":for(var It in i)if(W=i[It],i.hasOwnProperty(It)&&W!=null&&!r.hasOwnProperty(It))switch(It){case"selected":t.selected=!1;break;default:je(t,e,It,null,r,W)}for(N in r)if(W=r[N],it=i[N],r.hasOwnProperty(N)&&W!==it&&(W!=null||it!=null))switch(N){case"selected":W!==it&&(be=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:je(t,e,N,W,r,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ne in i)W=i[ne],i.hasOwnProperty(ne)&&W!=null&&!r.hasOwnProperty(ne)&&je(t,e,ne,null,r,W);for(K in r)if(W=r[K],it=i[K],r.hasOwnProperty(K)&&W!==it&&(W!=null||it!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,e));break;default:je(t,e,K,W,r,it)}return;default:if(Ao(e)){for(var xe in i)W=i[xe],i.hasOwnProperty(xe)&&W!==void 0&&!r.hasOwnProperty(xe)&&kd(t,e,xe,void 0,r,W);for(rt in r)W=r[rt],it=i[rt],!r.hasOwnProperty(rt)||W===it||W===void 0&&it===void 0||kd(t,e,rt,W,r,it);return}}for(var j in i)W=i[j],i.hasOwnProperty(j)&&W!=null&&!r.hasOwnProperty(j)&&je(t,e,j,null,r,W);for(vt in r)W=r[vt],it=i[vt],!r.hasOwnProperty(vt)||W===it||W==null&&it==null||je(t,e,vt,W,r,it)}function nv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Sy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,m=l.initiatorType,E=l.duration;if(c&&E&&nv(m)){for(m=0,E=l.responseEnd,r+=1;r<i.length;r++){var N=i[r],K=N.startTime;if(K>E)break;var rt=N.transferSize,vt=N.initiatorType;rt&&nv(vt)&&(N=N.responseEnd,m+=rt*(N<E?1:(E-K)/(N-K)))}if(--r,e+=8*(c+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var qd=null,Yd=null;function ol(t){return t.nodeType===9?t:t.ownerDocument}function iv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function av(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function rv(t,e,i,r){return i=ol(i).createElement(t),i[Ut]=r,i[Gt]=e,In(i,t,e),Ae(i),i}function Wd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Zd=null;function yy(){var t=window.event;return t&&t.type==="popstate"?t===Zd?!1:(Zd=t,!0):(Zd=null,!1)}var jd=typeof setTimeout=="function"?setTimeout:void 0,My=typeof clearTimeout=="function"?clearTimeout:void 0,sv=typeof Promise=="function"?Promise:void 0,ov=typeof requestAnimationFrame=="function"?requestAnimationFrame:jd,Ey=typeof queueMicrotask=="function"?queueMicrotask:typeof sv<"u"?function(t){return sv.resolve(null).then(t).catch(Ty)}:jd;function Ty(t){setTimeout(function(){throw t})}function lr(t){return t==="head"}function lv(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Zs(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")ih(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,ih(i);for(var c=i.firstChild;c;){var m=c.nextSibling,E=c.nodeName;c[He]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=m}}else i==="body"&&ih(t.ownerDocument.body);i=l}while(i);Zs(e)}function uv(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function cv(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function fv(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function by(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Kd(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return by(e,i,t)}function Ay(t){return t.documentElement.clientHeight}function Ry(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Cy(t,e,i,r,l,c,m,E,N){var K=e.nodeType===9?e:e.ownerDocument;try{var rt=K.startViewTransition({update:function(){var W=K.defaultView,it=W.navigation&&W.navigation.transition,It=K.fonts.status;r();var ne=[];if(It==="loaded"&&(Ay(K),K.fonts.status==="loading"&&ne.push(K.fonts.ready)),It=ne.length,t!==null)for(var xe=t.suspenseyImages,j=0,V=0;V<xe.length;V++){var tt=xe[V];if(!tt.complete){var _t=tt.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<W.innerHeight&&_t.left<W.innerWidth){if(j+=Nv(tt),j>$u){ne.length=It;break}tt=new Promise(Ry.bind(tt)),ne.push(tt)}}}if(0<ne.length)return W=Promise.race([Promise.all(ne),new Promise(function(Wt){return setTimeout(Wt,500)})]).then(l,l),(it?Promise.allSettled([it.finished,W]):W).then(c,c);if(l(),it)return it.finished.then(c,c);c()},types:i});K.__reactViewTransition=rt;var vt=[];return rt.ready.then(function(){for(var W=K.documentElement.getAnimations({subtree:!0}),it=0;it<W.length;it++){var It=W[it],ne=It.effect,xe=ne.pseudoElement;if(xe!=null&&xe.startsWith("::view-transition")){vt.push(It),It=ne.getKeyframes();for(var j=xe=void 0,V=!0,tt=0;tt<It.length;tt++){var _t=It[tt],Wt=_t.width;if(xe===void 0)xe=Wt;else if(xe!==Wt){V=!1;break}if(Wt=_t.height,j===void 0)j=Wt;else if(j!==Wt){V=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}V&&xe!==void 0&&j!==void 0&&(ne.setKeyframes(It),V=getComputedStyle(ne.target,ne.pseudoElement),V.width!==xe||V.height!==j)&&(V=It[0],V.width=xe,V.height=j,V=It[It.length-1],V.width=xe,V.height=j,ne.setKeyframes(It))}}m()},function(W){K.__reactViewTransition===rt&&(K.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&N(W)}finally{r(),l(),m()}}),rt.finished.finally(function(){for(var W=0;W<vt.length;W++)vt[W].cancel();K.__reactViewTransition===rt&&(K.__reactViewTransition=null),E()}),rt}catch{return r(),l(),m(),null}}function kr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}kr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:L({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},kr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},kr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function dv(t){return{name:t,group:new kr("group",t),imagePair:new kr("image-pair",t),old:new kr("old",t),new:new kr("new",t)}}function pi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}pi.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(pv(c,t,e,i)===-1){var m=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(N){m.removeEventListener(t,e,i),typeof e=="function"?e.call(this,N):e.handleEvent(N)}),r!==null&&(l=m.removeEventListener.bind(m,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Gs(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,wy,t,E,r)}this._eventListeners=c}};function wy(t,e,i,r){return y(t).addEventListener(e,i,r),!1}pi.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=pv(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Gs(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Dy,t,i,l),r.splice(e,1),c!==null&&c()}};function Dy(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function Gs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function hv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function pv(t,e,i,r){if(t.length===0)return-1;r=hv(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&hv(c.optionsOrUseCapture)===r)return l}return-1}pi.prototype.dispatchEvent=function(t){var e=x(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Gs(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Gs(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},pi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,mv,t,void 0,void 0)};function mv(t,e){return t.tag===6?!1:(t=y(t),Gy(t,e))}pi.prototype.focusLast=function(t){var e=[];p(this._fragmentFiber.child,!0,Qd,e,void 0,void 0);for(var i=e.length-1;0<=i&&!mv(e[i],t);i--);};function Qd(t,e){return e.push(t),!1}pi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=ol(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,Uy,t,void 0,void 0))};function Uy(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}pi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,Ny,t,void 0,void 0)};function Ny(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}pi.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),p(this._fragmentFiber.child,!1,Ly,t,void 0,void 0);for(var i=e=0;i<Vi.length;i++){var r=Vi[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Vi[e++]=r}Vi.length=e}};function Ly(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Vi=[],Jd=!1;function Oy(t,e,i){Vi.push({fragmentInstance:t,observer:e,instance:i}),Jd||(Jd=!0,Xy(function(){Jd=!1;var r=Vi;Vi=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}pi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,zy,t,void 0,void 0),t};function zy(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}pi.prototype.getRootNode=function(t){var e=x(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},pi.prototype.compareDocumentPosition=function(t){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Qd,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=A(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),N=m&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&m&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||N||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Py(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Py(t,e,i,r,l){var c=Be(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=x(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=F(i,c,X),e===null?e=!1:(p(e,!0,P,c,i),c=S,S=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=F(r,c,X),e===null?e=!1:(p(e,!0,U,c,r),c=S,z=S=null,e=c!==null)),e):!1}function gv(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}pi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];p(this._fragmentFiber.child,!1,Qd,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=A(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),gv(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),gv(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function Iy(t,e){return t=y(t),_v(t,e),!1}function _v(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function vv(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Gs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var m=0,E=0;E<Vi.length;E++){var N=Vi[E];(N.fragmentInstance!==e||N.observer!==c||N.instance!==t)&&(Vi[m++]=N)}Vi.length=m,c.observe(t)}),_v(t,e))}function By(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Gs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Oy(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function $d(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":$d(i),re(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function Fy(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[He])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ci(t.nextSibling),t===null)break}return null}function Hy(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=Ci(t.nextSibling),t===null))return null;return t}function xv(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Ci(t.nextSibling),t===null))return null;return t}function th(t){return t.data==="$?"||t.data==="$~"}function eh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Vy(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ci(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var nh=null;function Sv(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return Ci(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function yv(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Gy(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function Xy(t){ov(function(){ov(function(e){return t(e)})})}function Mv(t,e,i){switch(e=ol(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Ev(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&je(t,e,r,null,vy,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ji&&(t.onclick=null),re(t)}function ih(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);re(t)}var wi=new Map,Tv=new Set;function ll(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Ta=Ht.d;Ht.d={f:ky,r:qy,D:Yy,C:Wy,L:Zy,m:jy,X:Qy,S:Ky,M:Jy};function ky(){var t=Ta.f(),e=ku();return t||e}function qy(t){var e=_e(t);e!==null&&e.tag===5&&e.type==="form"?Ag(e):Ta.r(t)}var Xs=typeof document>"u"?null:document;function bv(t,e,i){var r=Xs;if(r&&typeof e=="string"&&e){var l=Jn(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),Tv.has(l)||(Tv.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),In(e,"link",t),Ae(e),r.head.appendChild(e)))}}function Yy(t){Ta.D(t),bv("dns-prefetch",t,null)}function Wy(t,e){Ta.C(t,e),bv("preconnect",t,e)}function Zy(t,e,i){Ta.L(t,e,i);var r=Xs;if(r&&t&&e){var l='link[rel="preload"][as="'+Jn(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+Jn(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+Jn(i.imageSizes)+'"]')):l+='[href="'+Jn(t)+'"]';var c=l;switch(e){case"style":c=ks(t);break;case"script":c=qs(t)}if(!(wi.has(c)||(t=L({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),wi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(ul(c))||e==="script"&&r.querySelector(cl(c))))){var m=r.createElement("link");In(m,"link",t),e==="style"&&(m[Le]=!0,m.onload=m.onerror=function(){yi(m)}),Ae(m),r.head.appendChild(m)}}}function jy(t,e){Ta.m(t,e);var i=Xs;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Jn(r)+'"][href="'+Jn(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=qs(t)}if(!wi.has(c)&&(t=L({rel:"modulepreload",href:t},e),wi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(cl(c)))return}r=i.createElement("link"),In(r,"link",t),Ae(r),i.head.appendChild(r)}}}function Ky(t,e,i){Ta.S(t,e,i);var r=Xs;if(r&&t){var l=Nn(r).hoistableStyles,c=ks(t);e=e||"default";var m=l.get(c);if(!m){var E={loading:0,preload:null};if(m=r.querySelector(ul(c)))E.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":e},i),(i=wi.get(c))&&ah(t,i);var N=m=r.createElement("link");Ae(N),In(N,"link",t),N._p=new Promise(function(K,rt){N.onload=K,N.onerror=rt}),N.addEventListener("load",function(){E.loading|=1}),N.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Qu(m,e,r)}m={type:"stylesheet",instance:m,count:1,state:E},l.set(c,m)}}}function Qy(t,e){Ta.X(t,e);var i=Xs;if(i&&t){var r=Nn(i).hoistableScripts,l=qs(t),c=r.get(l);c||(c=i.querySelector(cl(l)),c||(t=L({src:t,async:!0},e),(e=wi.get(l))&&rh(t,e),c=i.createElement("script"),Ae(c),In(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Jy(t,e){Ta.M(t,e);var i=Xs;if(i&&t){var r=Nn(i).hoistableScripts,l=qs(t),c=r.get(l);c||(c=i.querySelector(cl(l)),c||(t=L({src:t,async:!0,type:"module"},e),(e=wi.get(l))&&rh(t,e),c=i.createElement("script"),Ae(c),In(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Av(t,e,i,r){var l=(l=ke.current)?ll(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=ks(i.href),e=Nn(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=ks(i.href);var c=Nn(l).hoistableStyles,m=c.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,m),(c=l.querySelector(ul(t)))?c._p||(m.instance=c,m.state.loading=5):(c=wi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},wi.set(t,c)),$y(l,t,c,m.state))),e&&r===null)throw Error(s(528,""));return m}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=qs(i),e=Nn(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function ks(t){return'href="'+Jn(t)+'"'}function ul(t){return'link[rel="stylesheet"]['+t+"]"}function Rv(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function $y(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Le]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[Le]=!0,e.onload=e.onerror=yi.bind(null,e),In(e,"link",i),Ae(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function qs(t){return'[src="'+Jn(t)+'"]'}function cl(t){return"script[async]"+t}function Cv(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+Jn(i.href)+'"]');if(r)return e.instance=r,Ae(r),r;var l=L({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ae(r),In(r,"style",l),Qu(r,i.precedence,t),e.instance=r;case"stylesheet":l=ks(i.href);var c=t.querySelector(ul(l));if(c)return e.state.loading|=4,e.instance=c,Ae(c),c;r=Rv(i),(l=wi.get(l))&&ah(r,l),c=(t.ownerDocument||t).createElement("link"),Ae(c);var m=c;return m._p=new Promise(function(E,N){m.onload=E,m.onerror=N}),In(c,"link",r),e.state.loading|=4,Qu(c,i.precedence,t),e.instance=c;case"script":return c=qs(i.src),(l=t.querySelector(cl(c)))?(e.instance=l,Ae(l),l):(r=i,(l=wi.get(c))&&(r=L({},i),rh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ae(l),In(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Qu(r,i.precedence,t));return e.instance}function Qu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,m=0;m<r.length;m++){var E=r[m];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function ah(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function rh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Ju=null;function wv(t,e,i){if(Ju===null){var r=new Map,l=Ju=new Map;l.set(i,r)}else l=Ju,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[He]||c[Ut]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(e)||"";m=t+m;var E=r.get(m);E?E.push(c):r.set(m,[c])}}return r}function sh(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function tM(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Dv(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function Uv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Nv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Lv(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=Nv(e),t.suspenseyImages.push(e)),t=iM.bind(t),e.decode().then(t,t))}function eM(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=ks(r.href),c=e.querySelector(ul(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=fl.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,Ae(c);return}c=e.ownerDocument||e,r=Rv(r),(l=wi.get(l))&&ah(r,l),c=c.createElement("link"),Ae(c);var m=c;m._p=new Promise(function(E,N){m.onload=E,m.onerror=N}),In(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=fl.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var $u=0;function nM(t,e){return t.stylesheets&&t.count===0&&ec(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&ec(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&$u===0&&($u=62500*Sy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ec(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>$u?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Ov(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ec(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function fl(){this.count--,Ov(this)}function iM(){this.imgCount--,Ov(this)}var tc=null;function ec(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,tc=new Map,e.forEach(aM,t),tc=null,fl.call(t))}function aM(t,e){if(!(e.state.loading&4)){var i=tc.get(t);if(i)var r=i.get(null);else{i=new Map,tc.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var m=l[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(i.set(m.dataset.precedence,m),r=m)}r&&i.set(null,r)}l=e.instance,m=l.getAttribute("data-precedence"),c=i.get(m)||r,c===r&&i.set(null,l),i.set(m,l),this.count++,r=fl.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Ys={$$typeof:ct,Provider:null,Consumer:null,_currentValue:O,_currentValue2:O,_threadCount:0};function rM(t,e,i,r,l,c,m,E,N){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Jt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Jt(0),this.hiddenUpdates=Jt(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=N,this.transitionTypes=null,this.incompleteTransitions=new Map}function zv(t,e,i,r,l,c,m,E,N,K,rt,vt){return t=new rM(t,e,i,m,N,K,rt,vt,E),e=1,c===!0&&(e|=24),c=$n(3,null,null,e),t.current=c,c.stateNode=t,e=yf(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},bf(c),t}function Pv(t){return t?(t=vs,t):vs}function Iv(t,e,i,r,l,c){l=Pv(l),r.context===null?r.context=l:r.pendingContext=l,r=Ka(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Qa(t,r,e),i!==null&&(ii(i,t,e),Go(i,t,e))}function Bv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function oh(t,e){Bv(t,e),(t=t.alternate)&&Bv(t,e)}function Fv(t){if(t.tag===13||t.tag===31){var e=Rr(t,67108864);e!==null&&ii(e,t,67108864),oh(t,67108864)}}function Hv(t){if(t.tag===13||t.tag===31){var e=hi();e=et(e);var i=Rr(t,e);i!==null&&ii(i,t,e),oh(t,e)}}var Ws=!0;function sM(t,e,i,r){var l=St.T;St.T=null;var c=Ht.p;try{Ht.p=2,lh(t,e,i,r)}finally{Ht.p=c,St.T=l}}function oM(t,e,i,r){var l=St.T;St.T=null;var c=Ht.p;try{Ht.p=8,lh(t,e,i,r)}finally{Ht.p=c,St.T=l}}function lh(t,e,i,r){if(Ws){var l=uh(r);if(l===null)Xd(t,e,r,nc,i),Gv(t,r);else if(uM(l,t,e,i,r))r.stopPropagation();else if(Gv(t,r),e&4&&-1<lM.indexOf(t)){for(;l!==null;){var c=_e(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=Fn(c.pendingLanes);if(m!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;m;){var N=1<<31-mn(m);E.entanglements[1]|=N,m&=~N}ra(c),(Ge&6)===0&&(Vu=H()+500,al(0))}}break;case 31:case 13:E=Rr(c,2),E!==null&&ii(E,c,2),ku(),oh(c,2)}if(c=uh(r),c===null&&Xd(t,e,r,nc,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Xd(t,e,r,null,i)}}function uh(t){return t=Wc(t),ch(t)}var nc=null;function ch(t){if(nc=null,t=Be(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=d(e),t!==null)return t;t=null}else if(i===31){if(t=h(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return nc=t,null}function Vv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wt()){case Nt:return 2;case qt:return 8;case yt:case xt:return 32;case jt:return 268435456;default:return 32}default:return 32}}var fh=!1,ur=null,cr=null,fr=null,dl=new Map,hl=new Map,dr=[],lM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Gv(t,e){switch(t){case"focusin":case"focusout":ur=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":fr=null;break;case"pointerover":case"pointerout":dl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":hl.delete(e.pointerId)}}function pl(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=_e(e),e!==null&&Fv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function uM(t,e,i,r,l){switch(e){case"focusin":return ur=pl(ur,t,e,i,r,l),!0;case"dragenter":return cr=pl(cr,t,e,i,r,l),!0;case"mouseover":return fr=pl(fr,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return dl.set(c,pl(dl.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,hl.set(c,pl(hl.get(c)||null,t,e,i,r,l)),!0}return!1}function Xv(t){var e=Be(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=d(i),e!==null){t.blockedOn=e,Ct(t.priority,function(){Hv(i)});return}}else if(e===31){if(e=h(i),e!==null){t.blockedOn=e,Ct(t.priority,function(){Hv(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ic(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=uh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Yc=r,i.target.dispatchEvent(r),Yc=null}else return e=_e(i),e!==null&&Fv(e),t.blockedOn=i,!1;e.shift()}return!0}function kv(t,e,i){ic(t)&&i.delete(e)}function cM(){fh=!1,ur!==null&&ic(ur)&&(ur=null),cr!==null&&ic(cr)&&(cr=null),fr!==null&&ic(fr)&&(fr=null),dl.forEach(kv),hl.forEach(kv)}function ac(t,e){t.blockedOn===e&&(t.blockedOn=null,fh||(fh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,cM)))}var rc=null;function qv(t){rc!==t&&(rc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){rc===t&&(rc=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(ch(r||i)===null)continue;break}var c=_e(i);c!==null&&(t.splice(e,3),e-=3,Yf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Zs(t){function e(N){return ac(N,t)}ur!==null&&ac(ur,t),cr!==null&&ac(cr,t),fr!==null&&ac(fr,t),dl.forEach(e),hl.forEach(e);for(var i=0;i<dr.length;i++){var r=dr[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<dr.length&&(i=dr[0],i.blockedOn===null);)Xv(i),i.blockedOn===null&&dr.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],m=l[Gt]||null;if(typeof c=="function")m||qv(i);else if(m){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,m=c[Gt]||null)E=m.formAction;else if(ch(l)!==null)continue}else E=m.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),qv(i)}}}function Yv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function dh(t){this._internalRoot=t}sc.prototype.render=dh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=hi();Iv(i,r,t,e,null,null)},sc.prototype.unmount=dh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Iv(t.current,2,null,t,null,null),ku(),e[$t]=null}};function sc(t){this._internalRoot=t}sc.prototype.unstable_scheduleHydration=function(t){if(t){var e=mt();t={blockedOn:null,target:t,priority:e};for(var i=0;i<dr.length&&e!==0&&e<dr[i].priority;i++);dr.splice(i,0,t),i===0&&Xv(t)}};var Wv=n.version;if(Wv!=="19.3.1")throw Error(s(527,Wv,"19.3.1"));Ht.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(e),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var fM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:St,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var oc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!oc.isDisabled&&oc.supportsFiber)try{ye=oc.inject(fM),ee=oc}catch{}}return gl.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Pg,c=Ig,m=Bg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(m=e.onRecoverableError)),e=zv(t,1,!1,null,null,i,r,null,l,c,m,Yv),t[$t]=e.current,Gd(t),new dh(e)},gl.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Pg,m=Ig,E=Bg,N=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(m=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(N=i.formState)),e=zv(t,1,!0,e,i??null,r,l,N,c,m,E,Yv),e.context=Pv(null),i=e.current,r=hi(),r=et(r),l=Ka(r),l.callback=null,Qa(i,l,r),i=r,e.current.lanes=i,le(e,i),ra(e),t[$t]=e.current,Gd(t),new sc(e)},gl.version="19.3.1",gl}var i0;function yM(){if(i0)return mh.exports;i0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),mh.exports=SM(),mh.exports}var MM=yM();const EM={turns:.5,speed:1,fade:1.4};function TM({turns:o,speed:n,fade:a}){return o?3.3/n:a}const a0={light:19,blur:50,opacity:50,size:100};function sx(o){const n=Math.min(o.naturalWidth,1024),a=Math.min(o.naturalHeight,1400),s=document.createElement("canvas");s.width=n,s.height=a;const u=s.getContext("2d",{willReadFrequently:!0});u.drawImage(o,0,0,n,a);const f=u.getImageData(0,0,n,a).data,d=(x,M)=>f[(M*n+x)*4+3]>=215;function h(x,M){for(let A=0;A<x*.18;A++){let C=0;for(let y=1;y<10;y++)M(A,y/10)&&C++;if(C>=7)return A}return-1}const _=h(n,(x,M)=>d(x,Math.floor(M*a))),g=h(n,(x,M)=>d(n-1-x,Math.floor(M*a))),v=h(a,(x,M)=>d(Math.floor(M*n),x)),p=h(a,(x,M)=>d(Math.floor(M*n),a-1-x));return Math.min(_,g,v,p)<0?[0,0,1,1]:[_/n,p/a,1-(_+g)/n,1-(v+p)/a]}function bM(o){const n=o.currentTarget,[a,s,u,f]=sx(n),d=[1-s-f,1-a-u,s,a].map(h=>Math.max(0,100*h)+"%").join(" ");n.style.clipPath="inset("+d+" round "+6.5*u+"% / "+6.5*u*n.naturalWidth/n.naturalHeight+"%)"}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fp="180",AM=0,r0=1,RM=2,ox=1,CM=2,Da=3,Mr=0,ri=1,oa=2,yr=0,fo=1,s0=2,o0=3,l0=4,wM=5,ts=100,DM=101,UM=102,NM=103,LM=104,OM=200,zM=201,PM=202,IM=203,jh=204,Kh=205,BM=206,FM=207,HM=208,VM=209,GM=210,XM=211,kM=212,qM=213,YM=214,Qh=0,Jh=1,$h=2,po=3,tp=4,ep=5,np=6,ip=7,lx=0,WM=1,ZM=2,Oa=0,jM=1,KM=2,QM=3,JM=4,$M=5,tE=6,eE=7,ux=300,mo=301,go=302,ap=303,rp=304,Hc=306,sp=1e3,ns=1001,op=1002,vi=1003,nE=1004,lc=1005,_i=1006,xh=1007,Sr=1008,Pa=1009,cx=1010,fx=1011,Cl=1012,Hp=1013,as=1014,La=1015,Ol=1016,Vp=1017,Gp=1018,wl=1020,dx=35902,hx=35899,px=1021,mx=1022,Yi=1023,Dl=1026,Ul=1027,gx=1028,Xp=1029,_x=1030,kp=1031,qp=1033,Uc=33776,Nc=33777,Lc=33778,Oc=33779,lp=35840,up=35841,cp=35842,fp=35843,dp=36196,hp=37492,pp=37496,mp=37808,gp=37809,_p=37810,vp=37811,xp=37812,Sp=37813,yp=37814,Mp=37815,Ep=37816,Tp=37817,bp=37818,Ap=37819,Rp=37820,Cp=37821,wp=36492,Dp=36494,Up=36495,Np=36283,Lp=36284,Op=36285,zp=36286,iE=3200,aE=3201,rE=0,sE=1,Na="",Ui="srgb",_o="srgb-linear",Ic="linear",Qe="srgb",js=7680,u0=519,oE=512,lE=513,uE=514,vx=515,cE=516,fE=517,dE=518,hE=519,c0=35044,f0="300 es",la=2e3,Bc=2001;class xo{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,n);n.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let d0=1234567;const bl=Math.PI/180,Nl=180/Math.PI;function So(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Gn[o&255]+Gn[o>>8&255]+Gn[o>>16&255]+Gn[o>>24&255]+"-"+Gn[n&255]+Gn[n>>8&255]+"-"+Gn[n>>16&15|64]+Gn[n>>24&255]+"-"+Gn[a&63|128]+Gn[a>>8&255]+"-"+Gn[a>>16&255]+Gn[a>>24&255]+Gn[s&255]+Gn[s>>8&255]+Gn[s>>16&255]+Gn[s>>24&255]).toLowerCase()}function Ne(o,n,a){return Math.max(n,Math.min(a,o))}function Yp(o,n){return(o%n+n)%n}function pE(o,n,a,s,u){return s+(o-n)*(u-s)/(a-n)}function mE(o,n,a){return o!==n?(a-o)/(n-o):0}function Al(o,n,a){return(1-a)*o+a*n}function gE(o,n,a,s){return Al(o,n,1-Math.exp(-a*s))}function _E(o,n=1){return n-Math.abs(Yp(o,n*2)-n)}function vE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*(3-2*o))}function xE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*o*(o*(o*6-15)+10))}function SE(o,n){return o+Math.floor(Math.random()*(n-o+1))}function yE(o,n){return o+Math.random()*(n-o)}function ME(o){return o*(.5-Math.random())}function EE(o){o!==void 0&&(d0=o);let n=d0+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function TE(o){return o*bl}function bE(o){return o*Nl}function AE(o){return(o&o-1)===0&&o!==0}function RE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function CE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function wE(o,n,a,s,u){const f=Math.cos,d=Math.sin,h=f(a/2),_=d(a/2),g=f((n+s)/2),v=d((n+s)/2),p=f((n-s)/2),x=d((n-s)/2),M=f((s-n)/2),A=d((s-n)/2);switch(u){case"XYX":o.set(h*v,_*p,_*x,h*g);break;case"YZY":o.set(_*x,h*v,_*p,h*g);break;case"ZXZ":o.set(_*p,_*x,h*v,h*g);break;case"XZX":o.set(h*v,_*A,_*M,h*g);break;case"YXY":o.set(_*M,h*v,_*A,h*g);break;case"ZYZ":o.set(_*A,_*M,h*v,h*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function uo(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function jn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const ai={DEG2RAD:bl,RAD2DEG:Nl,generateUUID:So,clamp:Ne,euclideanModulo:Yp,mapLinear:pE,inverseLerp:mE,lerp:Al,damp:gE,pingpong:_E,smoothstep:vE,smootherstep:xE,randInt:SE,randFloat:yE,randFloatSpread:ME,seededRandom:EE,degToRad:TE,radToDeg:bE,isPowerOfTwo:AE,ceilPowerOfTwo:RE,floorPowerOfTwo:CE,setQuaternionFromProperEuler:wE,normalize:jn,denormalize:uo};class Xe{constructor(n=0,a=0){Xe.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Ne(this.x,n.x,a.x),this.y=Ne(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Ne(this.x,n,a),this.y=Ne(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ne(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Ne(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,d=this.y-n.y;return this.x=f*s-d*u+n.x,this.y=f*u+d*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zl{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,d,h){let _=s[u+0],g=s[u+1],v=s[u+2],p=s[u+3];const x=f[d+0],M=f[d+1],A=f[d+2],C=f[d+3];if(h===0){n[a+0]=_,n[a+1]=g,n[a+2]=v,n[a+3]=p;return}if(h===1){n[a+0]=x,n[a+1]=M,n[a+2]=A,n[a+3]=C;return}if(p!==C||_!==x||g!==M||v!==A){let y=1-h;const S=_*x+g*M+v*A+p*C,z=S>=0?1:-1,P=1-S*S;if(P>Number.EPSILON){const X=Math.sqrt(P),F=Math.atan2(X,S*z);y=Math.sin(y*F)/X,h=Math.sin(h*F)/X}const U=h*z;if(_=_*y+x*U,g=g*y+M*U,v=v*y+A*U,p=p*y+C*U,y===1-h){const X=1/Math.sqrt(_*_+g*g+v*v+p*p);_*=X,g*=X,v*=X,p*=X}}n[a]=_,n[a+1]=g,n[a+2]=v,n[a+3]=p}static multiplyQuaternionsFlat(n,a,s,u,f,d){const h=s[u],_=s[u+1],g=s[u+2],v=s[u+3],p=f[d],x=f[d+1],M=f[d+2],A=f[d+3];return n[a]=h*A+v*p+_*M-g*x,n[a+1]=_*A+v*x+g*p-h*M,n[a+2]=g*A+v*M+h*x-_*p,n[a+3]=v*A-h*p-_*x-g*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,d=n._order,h=Math.cos,_=Math.sin,g=h(s/2),v=h(u/2),p=h(f/2),x=_(s/2),M=_(u/2),A=_(f/2);switch(d){case"XYZ":this._x=x*v*p+g*M*A,this._y=g*M*p-x*v*A,this._z=g*v*A+x*M*p,this._w=g*v*p-x*M*A;break;case"YXZ":this._x=x*v*p+g*M*A,this._y=g*M*p-x*v*A,this._z=g*v*A-x*M*p,this._w=g*v*p+x*M*A;break;case"ZXY":this._x=x*v*p-g*M*A,this._y=g*M*p+x*v*A,this._z=g*v*A+x*M*p,this._w=g*v*p-x*M*A;break;case"ZYX":this._x=x*v*p-g*M*A,this._y=g*M*p+x*v*A,this._z=g*v*A-x*M*p,this._w=g*v*p+x*M*A;break;case"YZX":this._x=x*v*p+g*M*A,this._y=g*M*p+x*v*A,this._z=g*v*A-x*M*p,this._w=g*v*p-x*M*A;break;case"XZY":this._x=x*v*p-g*M*A,this._y=g*M*p-x*v*A,this._z=g*v*A+x*M*p,this._w=g*v*p+x*M*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],d=a[1],h=a[5],_=a[9],g=a[2],v=a[6],p=a[10],x=s+h+p;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-_)*M,this._y=(f-g)*M,this._z=(d-u)*M}else if(s>h&&s>p){const M=2*Math.sqrt(1+s-h-p);this._w=(v-_)/M,this._x=.25*M,this._y=(u+d)/M,this._z=(f+g)/M}else if(h>p){const M=2*Math.sqrt(1+h-s-p);this._w=(f-g)/M,this._x=(u+d)/M,this._y=.25*M,this._z=(_+v)/M}else{const M=2*Math.sqrt(1+p-s-h);this._w=(d-u)/M,this._x=(f+g)/M,this._y=(_+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Ne(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,d=n._w,h=a._x,_=a._y,g=a._z,v=a._w;return this._x=s*v+d*h+u*g-f*_,this._y=u*v+d*_+f*h-s*g,this._z=f*v+d*g+s*_-u*h,this._w=d*v-s*h-u*_-f*g,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,d=this._w;let h=d*n._w+s*n._x+u*n._y+f*n._z;if(h<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,h=-h):this.copy(n),h>=1)return this._w=d,this._x=s,this._y=u,this._z=f,this;const _=1-h*h;if(_<=Number.EPSILON){const M=1-a;return this._w=M*d+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const g=Math.sqrt(_),v=Math.atan2(g,h),p=Math.sin((1-a)*v)/g,x=Math.sin(a*v)/g;return this._w=d*p+this._w*x,this._x=s*p+this._x*x,this._y=u*p+this._y*x,this._z=f*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ut{constructor(n=0,a=0,s=0){ut.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(h0.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(h0.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,d=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,d=n.y,h=n.z,_=n.w,g=2*(d*u-h*s),v=2*(h*a-f*u),p=2*(f*s-d*a);return this.x=a+_*g+d*p-h*v,this.y=s+_*v+h*g-f*p,this.z=u+_*p+f*v-d*g,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Ne(this.x,n.x,a.x),this.y=Ne(this.y,n.y,a.y),this.z=Ne(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Ne(this.x,n,a),this.y=Ne(this.y,n,a),this.z=Ne(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ne(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,d=a.x,h=a.y,_=a.z;return this.x=u*_-f*h,this.y=f*d-s*_,this.z=s*h-u*d,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return Sh.copy(this).projectOnVector(n),this.sub(Sh)}reflect(n){return this.sub(Sh.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Ne(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sh=new ut,h0=new zl;class Se{constructor(n,a,s,u,f,d,h,_,g){Se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,_,g)}set(n,a,s,u,f,d,h,_,g){const v=this.elements;return v[0]=n,v[1]=u,v[2]=h,v[3]=a,v[4]=f,v[5]=_,v[6]=s,v[7]=d,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[3],_=s[6],g=s[1],v=s[4],p=s[7],x=s[2],M=s[5],A=s[8],C=u[0],y=u[3],S=u[6],z=u[1],P=u[4],U=u[7],X=u[2],F=u[5],L=u[8];return f[0]=d*C+h*z+_*X,f[3]=d*y+h*P+_*F,f[6]=d*S+h*U+_*L,f[1]=g*C+v*z+p*X,f[4]=g*y+v*P+p*F,f[7]=g*S+v*U+p*L,f[2]=x*C+M*z+A*X,f[5]=x*y+M*P+A*F,f[8]=x*S+M*U+A*L,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],_=n[6],g=n[7],v=n[8];return a*d*v-a*h*g-s*f*v+s*h*_+u*f*g-u*d*_}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],_=n[6],g=n[7],v=n[8],p=v*d-h*g,x=h*_-v*f,M=g*f-d*_,A=a*p+s*x+u*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/A;return n[0]=p*C,n[1]=(u*g-v*s)*C,n[2]=(h*s-u*d)*C,n[3]=x*C,n[4]=(v*a-u*_)*C,n[5]=(u*f-h*a)*C,n[6]=M*C,n[7]=(s*_-g*a)*C,n[8]=(d*a-s*f)*C,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,d,h){const _=Math.cos(f),g=Math.sin(f);return this.set(s*_,s*g,-s*(_*d+g*h)+d+n,-u*g,u*_,-u*(-g*d+_*h)+h+a,0,0,1),this}scale(n,a){return this.premultiply(yh.makeScale(n,a)),this}rotate(n){return this.premultiply(yh.makeRotation(-n)),this}translate(n,a){return this.premultiply(yh.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const yh=new Se;function xx(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function Fc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function DE(){const o=Fc("canvas");return o.style.display="block",o}const p0={};function Ll(o){o in p0||(p0[o]=!0,console.warn(o))}function UE(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const m0=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),g0=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NE(){const o={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Qe&&(u.r=za(u.r),u.g=za(u.g),u.b=za(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Qe&&(u.r=ho(u.r),u.g=ho(u.g),u.b=ho(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Na?Ic:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return Ll("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return Ll("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[_o]:{primaries:n,whitePoint:s,transfer:Ic,toXYZ:m0,fromXYZ:g0,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:n,whitePoint:s,transfer:Qe,toXYZ:m0,fromXYZ:g0,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),o}const Ve=NE();function za(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ho(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ks;class LE{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Ks===void 0&&(Ks=Fc("canvas")),Ks.width=n.width,Ks.height=n.height;const u=Ks.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Ks}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=Fc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=za(f[d]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(za(a[s]/255)*255):a[s]=za(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let OE=0;class Wp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=So(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(Mh(u[d].image)):f.push(Mh(u[d]))}else f=Mh(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function Mh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?LE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zE=0;const Eh=new ut;class Un extends xo{constructor(n=Un.DEFAULT_IMAGE,a=Un.DEFAULT_MAPPING,s=ns,u=ns,f=_i,d=Sr,h=Yi,_=Pa,g=Un.DEFAULT_ANISOTROPY,v=Na){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zE++}),this.uuid=So(),this.name="",this.source=new Wp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=_,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==ux)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case sp:n.x=n.x-Math.floor(n.x);break;case ns:n.x=n.x<0?0:1;break;case op:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case sp:n.y=n.y-Math.floor(n.y);break;case ns:n.y=n.y<0?0:1;break;case op:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=ux;Un.DEFAULT_ANISOTROPY=1;class rn{constructor(n=0,a=0,s=0,u=1){rn.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,d=n.elements;return this.x=d[0]*a+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*u+d[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const _=n.elements,g=_[0],v=_[4],p=_[8],x=_[1],M=_[5],A=_[9],C=_[2],y=_[6],S=_[10];if(Math.abs(v-x)<.01&&Math.abs(p-C)<.01&&Math.abs(A-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(p+C)<.1&&Math.abs(A+y)<.1&&Math.abs(g+M+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const P=(g+1)/2,U=(M+1)/2,X=(S+1)/2,F=(v+x)/4,L=(p+C)/4,Z=(A+y)/4;return P>U&&P>X?P<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(P),u=F/s,f=L/s):U>X?U<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(U),s=F/u,f=Z/u):X<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(X),s=L/f,u=Z/f),this.set(s,u,f,a),this}let z=Math.sqrt((y-A)*(y-A)+(p-C)*(p-C)+(x-v)*(x-v));return Math.abs(z)<.001&&(z=1),this.x=(y-A)/z,this.y=(p-C)/z,this.z=(x-v)/z,this.w=Math.acos((g+M+S-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Ne(this.x,n.x,a.x),this.y=Ne(this.y,n.y,a.y),this.z=Ne(this.z,n.z,a.z),this.w=Ne(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Ne(this.x,n,a),this.y=Ne(this.y,n,a),this.z=Ne(this.z,n,a),this.w=Ne(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ne(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class PE extends xo{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new rn(0,0,n,a),this.scissorTest=!1,this.viewport=new rn(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new Un(u);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:_i,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new Wp(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Er extends PE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class Sx extends Un{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=vi,this.minFilter=vi,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class IE extends Un{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=vi,this.minFilter=vi,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pl{constructor(n=new ut(1/0,1/0,1/0),a=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Gi.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Gi.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Gi.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)n.isMesh===!0?n.getVertexPosition(d,Gi):Gi.fromBufferAttribute(f,d),Gi.applyMatrix4(n.matrixWorld),this.expandByPoint(Gi);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),uc.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),uc.copy(s.boundingBox)),uc.applyMatrix4(n.matrixWorld),this.union(uc)}const u=n.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Gi),Gi.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(_l),cc.subVectors(this.max,_l),Qs.subVectors(n.a,_l),Js.subVectors(n.b,_l),$s.subVectors(n.c,_l),pr.subVectors(Js,Qs),mr.subVectors($s,Js),qr.subVectors(Qs,$s);let a=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-qr.z,qr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,qr.z,0,-qr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-qr.y,qr.x,0];return!Th(a,Qs,Js,$s,cc)||(a=[1,0,0,0,1,0,0,0,1],!Th(a,Qs,Js,$s,cc))?!1:(fc.crossVectors(pr,mr),a=[fc.x,fc.y,fc.z],Th(a,Qs,Js,$s,cc))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Gi).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Gi).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(ba[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),ba[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),ba[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),ba[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),ba[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),ba[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),ba[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),ba[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(ba),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const ba=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],Gi=new ut,uc=new Pl,Qs=new ut,Js=new ut,$s=new ut,pr=new ut,mr=new ut,qr=new ut,_l=new ut,cc=new ut,fc=new ut,Yr=new ut;function Th(o,n,a,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Yr.fromArray(o,f);const h=u.x*Math.abs(Yr.x)+u.y*Math.abs(Yr.y)+u.z*Math.abs(Yr.z),_=n.dot(Yr),g=a.dot(Yr),v=s.dot(Yr);if(Math.max(-Math.max(_,g,v),Math.min(_,g,v))>h)return!1}return!0}const BE=new Pl,vl=new ut,bh=new ut;class Zp{constructor(n=new ut,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):BE.setFromPoints(n).getCenter(s);let u=0;for(let f=0,d=n.length;f<d;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;vl.subVectors(n,this.center);const a=vl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(vl,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(bh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(vl.copy(n.center).add(bh)),this.expandByPoint(vl.copy(n.center).sub(bh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const Aa=new ut,Ah=new ut,dc=new ut,gr=new ut,Rh=new ut,hc=new ut,Ch=new ut;class yx{constructor(n=new ut,a=new ut(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,Aa)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=Aa.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(Aa.copy(this.origin).addScaledVector(this.direction,a),Aa.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){Ah.copy(n).add(a).multiplyScalar(.5),dc.copy(a).sub(n).normalize(),gr.copy(this.origin).sub(Ah);const f=n.distanceTo(a)*.5,d=-this.direction.dot(dc),h=gr.dot(this.direction),_=-gr.dot(dc),g=gr.lengthSq(),v=Math.abs(1-d*d);let p,x,M,A;if(v>0)if(p=d*_-h,x=d*h-_,A=f*v,p>=0)if(x>=-A)if(x<=A){const C=1/v;p*=C,x*=C,M=p*(p+d*x+2*h)+x*(d*p+x+2*_)+g}else x=f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*_)+g;else x=-f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*_)+g;else x<=-A?(p=Math.max(0,-(-d*f+h)),x=p>0?-f:Math.min(Math.max(-f,-_),f),M=-p*p+x*(x+2*_)+g):x<=A?(p=0,x=Math.min(Math.max(-f,-_),f),M=x*(x+2*_)+g):(p=Math.max(0,-(d*f+h)),x=p>0?f:Math.min(Math.max(-f,-_),f),M=-p*p+x*(x+2*_)+g);else x=d>0?-f:f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*_)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(Ah).addScaledVector(dc,x),M}intersectSphere(n,a){Aa.subVectors(n.center,this.origin);const s=Aa.dot(this.direction),u=Aa.dot(Aa)-s*s,f=n.radius*n.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,_=s+d;return _<0?null:h<0?this.at(_,a):this.at(h,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,d,h,_;const g=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,x=this.origin;return g>=0?(s=(n.min.x-x.x)*g,u=(n.max.x-x.x)*g):(s=(n.max.x-x.x)*g,u=(n.min.x-x.x)*g),v>=0?(f=(n.min.y-x.y)*v,d=(n.max.y-x.y)*v):(f=(n.max.y-x.y)*v,d=(n.min.y-x.y)*v),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),p>=0?(h=(n.min.z-x.z)*p,_=(n.max.z-x.z)*p):(h=(n.max.z-x.z)*p,_=(n.min.z-x.z)*p),s>_||h>u)||((h>s||s!==s)&&(s=h),(_<u||u!==u)&&(u=_),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,Aa)!==null}intersectTriangle(n,a,s,u,f){Rh.subVectors(a,n),hc.subVectors(s,n),Ch.crossVectors(Rh,hc);let d=this.direction.dot(Ch),h;if(d>0){if(u)return null;h=1}else if(d<0)h=-1,d=-d;else return null;gr.subVectors(this.origin,n);const _=h*this.direction.dot(hc.crossVectors(gr,hc));if(_<0)return null;const g=h*this.direction.dot(Rh.cross(gr));if(g<0||_+g>d)return null;const v=-h*gr.dot(Ch);return v<0?null:this.at(v/d,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class En{constructor(n,a,s,u,f,d,h,_,g,v,p,x,M,A,C,y){En.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,_,g,v,p,x,M,A,C,y)}set(n,a,s,u,f,d,h,_,g,v,p,x,M,A,C,y){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=d,S[9]=h,S[13]=_,S[2]=g,S[6]=v,S[10]=p,S[14]=x,S[3]=M,S[7]=A,S[11]=C,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new En().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/to.setFromMatrixColumn(n,0).length(),f=1/to.setFromMatrixColumn(n,1).length(),d=1/to.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,d=Math.cos(s),h=Math.sin(s),_=Math.cos(u),g=Math.sin(u),v=Math.cos(f),p=Math.sin(f);if(n.order==="XYZ"){const x=d*v,M=d*p,A=h*v,C=h*p;a[0]=_*v,a[4]=-_*p,a[8]=g,a[1]=M+A*g,a[5]=x-C*g,a[9]=-h*_,a[2]=C-x*g,a[6]=A+M*g,a[10]=d*_}else if(n.order==="YXZ"){const x=_*v,M=_*p,A=g*v,C=g*p;a[0]=x+C*h,a[4]=A*h-M,a[8]=d*g,a[1]=d*p,a[5]=d*v,a[9]=-h,a[2]=M*h-A,a[6]=C+x*h,a[10]=d*_}else if(n.order==="ZXY"){const x=_*v,M=_*p,A=g*v,C=g*p;a[0]=x-C*h,a[4]=-d*p,a[8]=A+M*h,a[1]=M+A*h,a[5]=d*v,a[9]=C-x*h,a[2]=-d*g,a[6]=h,a[10]=d*_}else if(n.order==="ZYX"){const x=d*v,M=d*p,A=h*v,C=h*p;a[0]=_*v,a[4]=A*g-M,a[8]=x*g+C,a[1]=_*p,a[5]=C*g+x,a[9]=M*g-A,a[2]=-g,a[6]=h*_,a[10]=d*_}else if(n.order==="YZX"){const x=d*_,M=d*g,A=h*_,C=h*g;a[0]=_*v,a[4]=C-x*p,a[8]=A*p+M,a[1]=p,a[5]=d*v,a[9]=-h*v,a[2]=-g*v,a[6]=M*p+A,a[10]=x-C*p}else if(n.order==="XZY"){const x=d*_,M=d*g,A=h*_,C=h*g;a[0]=_*v,a[4]=-p,a[8]=g*v,a[1]=x*p+C,a[5]=d*v,a[9]=M*p-A,a[2]=A*p-M,a[6]=h*v,a[10]=C*p+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(FE,n,HE)}lookAt(n,a,s){const u=this.elements;return mi.subVectors(n,a),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),_r.crossVectors(s,mi),_r.lengthSq()===0&&(Math.abs(s.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),_r.crossVectors(s,mi)),_r.normalize(),pc.crossVectors(mi,_r),u[0]=_r.x,u[4]=pc.x,u[8]=mi.x,u[1]=_r.y,u[5]=pc.y,u[9]=mi.y,u[2]=_r.z,u[6]=pc.z,u[10]=mi.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[4],_=s[8],g=s[12],v=s[1],p=s[5],x=s[9],M=s[13],A=s[2],C=s[6],y=s[10],S=s[14],z=s[3],P=s[7],U=s[11],X=s[15],F=u[0],L=u[4],Z=u[8],w=u[12],R=u[1],k=u[5],lt=u[9],dt=u[13],ot=u[2],ct=u[6],q=u[10],st=u[14],Y=u[3],Mt=u[7],Tt=u[11],Xt=u[15];return f[0]=d*F+h*R+_*ot+g*Y,f[4]=d*L+h*k+_*ct+g*Mt,f[8]=d*Z+h*lt+_*q+g*Tt,f[12]=d*w+h*dt+_*st+g*Xt,f[1]=v*F+p*R+x*ot+M*Y,f[5]=v*L+p*k+x*ct+M*Mt,f[9]=v*Z+p*lt+x*q+M*Tt,f[13]=v*w+p*dt+x*st+M*Xt,f[2]=A*F+C*R+y*ot+S*Y,f[6]=A*L+C*k+y*ct+S*Mt,f[10]=A*Z+C*lt+y*q+S*Tt,f[14]=A*w+C*dt+y*st+S*Xt,f[3]=z*F+P*R+U*ot+X*Y,f[7]=z*L+P*k+U*ct+X*Mt,f[11]=z*Z+P*lt+U*q+X*Tt,f[15]=z*w+P*dt+U*st+X*Xt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],d=n[1],h=n[5],_=n[9],g=n[13],v=n[2],p=n[6],x=n[10],M=n[14],A=n[3],C=n[7],y=n[11],S=n[15];return A*(+f*_*p-u*g*p-f*h*x+s*g*x+u*h*M-s*_*M)+C*(+a*_*M-a*g*x+f*d*x-u*d*M+u*g*v-f*_*v)+y*(+a*g*p-a*h*M-f*d*p+s*d*M+f*h*v-s*g*v)+S*(-u*h*v-a*_*p+a*h*x+u*d*p-s*d*x+s*_*v)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],_=n[6],g=n[7],v=n[8],p=n[9],x=n[10],M=n[11],A=n[12],C=n[13],y=n[14],S=n[15],z=p*y*g-C*x*g+C*_*M-h*y*M-p*_*S+h*x*S,P=A*x*g-v*y*g-A*_*M+d*y*M+v*_*S-d*x*S,U=v*C*g-A*p*g+A*h*M-d*C*M-v*h*S+d*p*S,X=A*p*_-v*C*_-A*h*x+d*C*x+v*h*y-d*p*y,F=a*z+s*P+u*U+f*X;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/F;return n[0]=z*L,n[1]=(C*x*f-p*y*f-C*u*M+s*y*M+p*u*S-s*x*S)*L,n[2]=(h*y*f-C*_*f+C*u*g-s*y*g-h*u*S+s*_*S)*L,n[3]=(p*_*f-h*x*f-p*u*g+s*x*g+h*u*M-s*_*M)*L,n[4]=P*L,n[5]=(v*y*f-A*x*f+A*u*M-a*y*M-v*u*S+a*x*S)*L,n[6]=(A*_*f-d*y*f-A*u*g+a*y*g+d*u*S-a*_*S)*L,n[7]=(d*x*f-v*_*f+v*u*g-a*x*g-d*u*M+a*_*M)*L,n[8]=U*L,n[9]=(A*p*f-v*C*f-A*s*M+a*C*M+v*s*S-a*p*S)*L,n[10]=(d*C*f-A*h*f+A*s*g-a*C*g-d*s*S+a*h*S)*L,n[11]=(v*h*f-d*p*f-v*s*g+a*p*g+d*s*M-a*h*M)*L,n[12]=X*L,n[13]=(v*C*u-A*p*u+A*s*x-a*C*x-v*s*y+a*p*y)*L,n[14]=(A*h*u-d*C*u-A*s*_+a*C*_+d*s*y-a*h*y)*L,n[15]=(d*p*u-v*h*u+v*s*_-a*p*_-d*s*x+a*h*x)*L,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,d=n.x,h=n.y,_=n.z,g=f*d,v=f*h;return this.set(g*d+s,g*h-u*_,g*_+u*h,0,g*h+u*_,v*h+s,v*_-u*d,0,g*_-u*h,v*_+u*d,f*_*_+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,d){return this.set(1,s,f,0,n,1,d,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,d=a._y,h=a._z,_=a._w,g=f+f,v=d+d,p=h+h,x=f*g,M=f*v,A=f*p,C=d*v,y=d*p,S=h*p,z=_*g,P=_*v,U=_*p,X=s.x,F=s.y,L=s.z;return u[0]=(1-(C+S))*X,u[1]=(M+U)*X,u[2]=(A-P)*X,u[3]=0,u[4]=(M-U)*F,u[5]=(1-(x+S))*F,u[6]=(y+z)*F,u[7]=0,u[8]=(A+P)*L,u[9]=(y-z)*L,u[10]=(1-(x+C))*L,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=to.set(u[0],u[1],u[2]).length();const d=to.set(u[4],u[5],u[6]).length(),h=to.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Xi.copy(this);const g=1/f,v=1/d,p=1/h;return Xi.elements[0]*=g,Xi.elements[1]*=g,Xi.elements[2]*=g,Xi.elements[4]*=v,Xi.elements[5]*=v,Xi.elements[6]*=v,Xi.elements[8]*=p,Xi.elements[9]*=p,Xi.elements[10]*=p,a.setFromRotationMatrix(Xi),s.x=f,s.y=d,s.z=h,this}makePerspective(n,a,s,u,f,d,h=la,_=!1){const g=this.elements,v=2*f/(a-n),p=2*f/(s-u),x=(a+n)/(a-n),M=(s+u)/(s-u);let A,C;if(_)A=f/(d-f),C=d*f/(d-f);else if(h===la)A=-(d+f)/(d-f),C=-2*d*f/(d-f);else if(h===Bc)A=-d/(d-f),C=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return g[0]=v,g[4]=0,g[8]=x,g[12]=0,g[1]=0,g[5]=p,g[9]=M,g[13]=0,g[2]=0,g[6]=0,g[10]=A,g[14]=C,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(n,a,s,u,f,d,h=la,_=!1){const g=this.elements,v=2/(a-n),p=2/(s-u),x=-(a+n)/(a-n),M=-(s+u)/(s-u);let A,C;if(_)A=1/(d-f),C=d/(d-f);else if(h===la)A=-2/(d-f),C=-(d+f)/(d-f);else if(h===Bc)A=-1/(d-f),C=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return g[0]=v,g[4]=0,g[8]=0,g[12]=x,g[1]=0,g[5]=p,g[9]=0,g[13]=M,g[2]=0,g[6]=0,g[10]=A,g[14]=C,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const to=new ut,Xi=new En,FE=new ut(0,0,0),HE=new ut(1,1,1),_r=new ut,pc=new ut,mi=new ut,_0=new En,v0=new zl;class Ia{constructor(n=0,a=0,s=0,u=Ia.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],d=u[4],h=u[8],_=u[1],g=u[5],v=u[9],p=u[2],x=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(Ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(_,g)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(_,f));break;case"ZYX":this._y=Math.asin(-Ne(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(_,f)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Ne(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return _0.makeRotationFromQuaternion(n),this.setFromRotationMatrix(_0,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return v0.setFromEuler(this),this.setFromQuaternion(v0,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ia.DEFAULT_ORDER="XYZ";class jp{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let VE=0;const x0=new ut,eo=new zl,Ra=new En,mc=new ut,xl=new ut,GE=new ut,XE=new zl,S0=new ut(1,0,0),y0=new ut(0,1,0),M0=new ut(0,0,1),E0={type:"added"},kE={type:"removed"},no={type:"childadded",child:null},wh={type:"childremoved",child:null};class xi extends xo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VE++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xi.DEFAULT_UP.clone();const n=new ut,a=new Ia,s=new zl,u=new ut(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new En},normalMatrix:{value:new Se}}),this.matrix=new En,this.matrixWorld=new En,this.matrixAutoUpdate=xi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return eo.setFromAxisAngle(n,a),this.quaternion.multiply(eo),this}rotateOnWorldAxis(n,a){return eo.setFromAxisAngle(n,a),this.quaternion.premultiply(eo),this}rotateX(n){return this.rotateOnAxis(S0,n)}rotateY(n){return this.rotateOnAxis(y0,n)}rotateZ(n){return this.rotateOnAxis(M0,n)}translateOnAxis(n,a){return x0.copy(n).applyQuaternion(this.quaternion),this.position.add(x0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(S0,n)}translateY(n){return this.translateOnAxis(y0,n)}translateZ(n){return this.translateOnAxis(M0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(Ra.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?mc.copy(n):mc.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ra.lookAt(xl,mc,this.up):Ra.lookAt(mc,xl,this.up),this.quaternion.setFromRotationMatrix(Ra),u&&(Ra.extractRotation(u.matrixWorld),eo.setFromRotationMatrix(Ra),this.quaternion.premultiply(eo.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(E0),no.child=n,this.dispatchEvent(no),no.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(kE),wh.child=n,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),Ra.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),Ra.multiply(n.parent.matrixWorld)),n.applyMatrix4(Ra),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(E0),no.child=n,this.dispatchEvent(no),no.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(n,a);if(d!==void 0)return d}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,n,GE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,XE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,_){return h[_.uuid]===void 0&&(h[_.uuid]=_.toJSON(n)),_.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const _=h.shapes;if(Array.isArray(_))for(let g=0,v=_.length;g<v;g++){const p=_[g];f(n.shapes,p)}else f(n.shapes,_)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let _=0,g=this.material.length;_<g;_++)h.push(f(n.materials,this.material[_]));u.material=h}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const _=this.animations[h];u.animations.push(f(n.animations,_))}}if(a){const h=d(n.geometries),_=d(n.materials),g=d(n.textures),v=d(n.images),p=d(n.shapes),x=d(n.skeletons),M=d(n.animations),A=d(n.nodes);h.length>0&&(s.geometries=h),_.length>0&&(s.materials=_),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),A.length>0&&(s.nodes=A)}return s.object=u,s;function d(h){const _=[];for(const g in h){const v=h[g];delete v.metadata,_.push(v)}return _}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}xi.DEFAULT_UP=new ut(0,1,0);xi.DEFAULT_MATRIX_AUTO_UPDATE=!0;xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ki=new ut,Ca=new ut,Dh=new ut,wa=new ut,io=new ut,ao=new ut,T0=new ut,Uh=new ut,Nh=new ut,Lh=new ut,Oh=new rn,zh=new rn,Ph=new rn;class qi{constructor(n=new ut,a=new ut,s=new ut){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),ki.subVectors(n,a),u.cross(ki);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){ki.subVectors(u,a),Ca.subVectors(s,a),Dh.subVectors(n,a);const d=ki.dot(ki),h=ki.dot(Ca),_=ki.dot(Dh),g=Ca.dot(Ca),v=Ca.dot(Dh),p=d*g-h*h;if(p===0)return f.set(0,0,0),null;const x=1/p,M=(g*_-h*v)*x,A=(d*v-h*_)*x;return f.set(1-M-A,A,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(n,a,s,u,f,d,h,_){return this.getBarycoord(n,a,s,u,wa)===null?(_.x=0,_.y=0,"z"in _&&(_.z=0),"w"in _&&(_.w=0),null):(_.setScalar(0),_.addScaledVector(f,wa.x),_.addScaledVector(d,wa.y),_.addScaledVector(h,wa.z),_)}static getInterpolatedAttribute(n,a,s,u,f,d){return Oh.setScalar(0),zh.setScalar(0),Ph.setScalar(0),Oh.fromBufferAttribute(n,a),zh.fromBufferAttribute(n,s),Ph.fromBufferAttribute(n,u),d.setScalar(0),d.addScaledVector(Oh,f.x),d.addScaledVector(zh,f.y),d.addScaledVector(Ph,f.z),d}static isFrontFacing(n,a,s,u){return ki.subVectors(s,a),Ca.subVectors(n,a),ki.cross(Ca).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return ki.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),ki.cross(Ca).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return qi.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return qi.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return qi.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return qi.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return qi.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let d,h;io.subVectors(u,s),ao.subVectors(f,s),Uh.subVectors(n,s);const _=io.dot(Uh),g=ao.dot(Uh);if(_<=0&&g<=0)return a.copy(s);Nh.subVectors(n,u);const v=io.dot(Nh),p=ao.dot(Nh);if(v>=0&&p<=v)return a.copy(u);const x=_*p-v*g;if(x<=0&&_>=0&&v<=0)return d=_/(_-v),a.copy(s).addScaledVector(io,d);Lh.subVectors(n,f);const M=io.dot(Lh),A=ao.dot(Lh);if(A>=0&&M<=A)return a.copy(f);const C=M*g-_*A;if(C<=0&&g>=0&&A<=0)return h=g/(g-A),a.copy(s).addScaledVector(ao,h);const y=v*A-M*p;if(y<=0&&p-v>=0&&M-A>=0)return T0.subVectors(f,u),h=(p-v)/(p-v+(M-A)),a.copy(u).addScaledVector(T0,h);const S=1/(y+C+x);return d=C*S,h=x*S,a.copy(s).addScaledVector(io,d).addScaledVector(ao,h)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const Mx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},gc={h:0,s:0,l:0};function Ih(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class Je{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=Ui){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Ve.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=Ve.workingColorSpace){return this.r=n,this.g=a,this.b=s,Ve.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=Ve.workingColorSpace){if(n=Yp(n,1),a=Ne(a,0,1),s=Ne(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=Ih(d,f,n+1/3),this.g=Ih(d,f,n),this.b=Ih(d,f,n-1/3)}return Ve.colorSpaceToWorking(this,u),this}setStyle(n,a=Ui){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=Ui){const s=Mx[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=za(n.r),this.g=za(n.g),this.b=za(n.b),this}copyLinearToSRGB(n){return this.r=ho(n.r),this.g=ho(n.g),this.b=ho(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=Ui){return Ve.workingToColorSpace(Xn.copy(this),n),Math.round(Ne(Xn.r*255,0,255))*65536+Math.round(Ne(Xn.g*255,0,255))*256+Math.round(Ne(Xn.b*255,0,255))}getHexString(n=Ui){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Ve.workingColorSpace){Ve.workingToColorSpace(Xn.copy(this),a);const s=Xn.r,u=Xn.g,f=Xn.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let _,g;const v=(h+d)/2;if(h===d)_=0,g=0;else{const p=d-h;switch(g=v<=.5?p/(d+h):p/(2-d-h),d){case s:_=(u-f)/p+(u<f?6:0);break;case u:_=(f-s)/p+2;break;case f:_=(s-u)/p+4;break}_/=6}return n.h=_,n.s=g,n.l=v,n}getRGB(n,a=Ve.workingColorSpace){return Ve.workingToColorSpace(Xn.copy(this),a),n.r=Xn.r,n.g=Xn.g,n.b=Xn.b,n}getStyle(n=Ui){Ve.workingToColorSpace(Xn.copy(this),n);const a=Xn.r,s=Xn.g,u=Xn.b;return n!==Ui?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(vr),this.setHSL(vr.h+n,vr.s+a,vr.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(vr),n.getHSL(gc);const s=Al(vr.h,gc.h,a),u=Al(vr.s,gc.s,a),f=Al(vr.l,gc.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new Je;Je.NAMES=Mx;let qE=0;class Vc extends xo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qE++}),this.uuid=So(),this.name="",this.type="Material",this.blending=fo,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=Kh,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==fo&&(s.blending=this.blending),this.side!==Mr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==jh&&(s.blendSrc=this.blendSrc),this.blendDst!==Kh&&(s.blendDst=this.blendDst),this.blendEquation!==ts&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==u0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(s.stencilFail=this.stencilFail),this.stencilZFail!==js&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const _=f[h];delete _.metadata,d.push(_)}return d}if(a){const f=u(n.textures),d=u(n.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class Ex extends Vc{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ia,this.combine=lx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const Mn=new ut,_c=new Xe;let YE=0;class ua{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:YE++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=c0,this.updateRanges=[],this.gpuType=La,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)_c.fromBufferAttribute(this,a),_c.applyMatrix3(n),this.setXY(a,_c.x,_c.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)Mn.fromBufferAttribute(this,a),Mn.applyMatrix3(n),this.setXYZ(a,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)Mn.fromBufferAttribute(this,a),Mn.applyMatrix4(n),this.setXYZ(a,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)Mn.fromBufferAttribute(this,a),Mn.applyNormalMatrix(n),this.setXYZ(a,Mn.x,Mn.y,Mn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)Mn.fromBufferAttribute(this,a),Mn.transformDirection(n),this.setXYZ(a,Mn.x,Mn.y,Mn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=uo(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=jn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=uo(a,this.array)),a}setX(n,a){return this.normalized&&(a=jn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=uo(a,this.array)),a}setY(n,a){return this.normalized&&(a=jn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=uo(a,this.array)),a}setZ(n,a){return this.normalized&&(a=jn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=uo(a,this.array)),a}setW(n,a){return this.normalized&&(a=jn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=jn(a,this.array),s=jn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=jn(a,this.array),s=jn(s,this.array),u=jn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=jn(a,this.array),s=jn(s,this.array),u=jn(u,this.array),f=jn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==c0&&(n.usage=this.usage),n}}class Tx extends ua{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class bx extends ua{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class is extends ua{constructor(n,a,s){super(new Float32Array(n),a,s)}}let WE=0;const Di=new En,Bh=new xi,ro=new ut,gi=new Pl,Sl=new Pl,Dn=new ut;class rs extends xo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:WE++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(xx(n)?bx:Tx)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new Se().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return Di.makeRotationFromQuaternion(n),this.applyMatrix4(Di),this}rotateX(n){return Di.makeRotationX(n),this.applyMatrix4(Di),this}rotateY(n){return Di.makeRotationY(n),this.applyMatrix4(Di),this}rotateZ(n){return Di.makeRotationZ(n),this.applyMatrix4(Di),this}translate(n,a,s){return Di.makeTranslation(n,a,s),this.applyMatrix4(Di),this}scale(n,a,s){return Di.makeScale(n,a,s),this.applyMatrix4(Di),this}lookAt(n){return Bh.lookAt(n),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const d=n[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new is(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];gi.setFromBufferAttribute(f),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zp);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(n){const s=this.boundingSphere.center;if(gi.setFromBufferAttribute(n),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];Sl.setFromBufferAttribute(h),this.morphTargetsRelative?(Dn.addVectors(gi.min,Sl.min),gi.expandByPoint(Dn),Dn.addVectors(gi.max,Sl.max),gi.expandByPoint(Dn)):(gi.expandByPoint(Sl.min),gi.expandByPoint(Sl.max))}gi.getCenter(s);let u=0;for(let f=0,d=n.count;f<d;f++)Dn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(Dn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],_=this.morphTargetsRelative;for(let g=0,v=h.count;g<v;g++)Dn.fromBufferAttribute(h,g),_&&(ro.fromBufferAttribute(n,g),Dn.add(ro)),u=Math.max(u,s.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ua(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],_=[];for(let Z=0;Z<s.count;Z++)h[Z]=new ut,_[Z]=new ut;const g=new ut,v=new ut,p=new ut,x=new Xe,M=new Xe,A=new Xe,C=new ut,y=new ut;function S(Z,w,R){g.fromBufferAttribute(s,Z),v.fromBufferAttribute(s,w),p.fromBufferAttribute(s,R),x.fromBufferAttribute(f,Z),M.fromBufferAttribute(f,w),A.fromBufferAttribute(f,R),v.sub(g),p.sub(g),M.sub(x),A.sub(x);const k=1/(M.x*A.y-A.x*M.y);isFinite(k)&&(C.copy(v).multiplyScalar(A.y).addScaledVector(p,-M.y).multiplyScalar(k),y.copy(p).multiplyScalar(M.x).addScaledVector(v,-A.x).multiplyScalar(k),h[Z].add(C),h[w].add(C),h[R].add(C),_[Z].add(y),_[w].add(y),_[R].add(y))}let z=this.groups;z.length===0&&(z=[{start:0,count:n.count}]);for(let Z=0,w=z.length;Z<w;++Z){const R=z[Z],k=R.start,lt=R.count;for(let dt=k,ot=k+lt;dt<ot;dt+=3)S(n.getX(dt+0),n.getX(dt+1),n.getX(dt+2))}const P=new ut,U=new ut,X=new ut,F=new ut;function L(Z){X.fromBufferAttribute(u,Z),F.copy(X);const w=h[Z];P.copy(w),P.sub(X.multiplyScalar(X.dot(w))).normalize(),U.crossVectors(F,w);const k=U.dot(_[Z])<0?-1:1;d.setXYZW(Z,P.x,P.y,P.z,k)}for(let Z=0,w=z.length;Z<w;++Z){const R=z[Z],k=R.start,lt=R.count;for(let dt=k,ot=k+lt;dt<ot;dt+=3)L(n.getX(dt+0)),L(n.getX(dt+1)),L(n.getX(dt+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ua(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const u=new ut,f=new ut,d=new ut,h=new ut,_=new ut,g=new ut,v=new ut,p=new ut;if(n)for(let x=0,M=n.count;x<M;x+=3){const A=n.getX(x+0),C=n.getX(x+1),y=n.getX(x+2);u.fromBufferAttribute(a,A),f.fromBufferAttribute(a,C),d.fromBufferAttribute(a,y),v.subVectors(d,f),p.subVectors(u,f),v.cross(p),h.fromBufferAttribute(s,A),_.fromBufferAttribute(s,C),g.fromBufferAttribute(s,y),h.add(v),_.add(v),g.add(v),s.setXYZ(A,h.x,h.y,h.z),s.setXYZ(C,_.x,_.y,_.z),s.setXYZ(y,g.x,g.y,g.z)}else for(let x=0,M=a.count;x<M;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),d.fromBufferAttribute(a,x+2),v.subVectors(d,f),p.subVectors(u,f),v.cross(p),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)Dn.fromBufferAttribute(n,a),Dn.normalize(),n.setXYZ(a,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function n(h,_){const g=h.array,v=h.itemSize,p=h.normalized,x=new g.constructor(_.length*v);let M=0,A=0;for(let C=0,y=_.length;C<y;C++){h.isInterleavedBufferAttribute?M=_[C]*h.data.stride+h.offset:M=_[C]*v;for(let S=0;S<v;S++)x[A++]=g[M++]}return new ua(x,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new rs,s=this.index.array,u=this.attributes;for(const h in u){const _=u[h],g=n(_,s);a.setAttribute(h,g)}const f=this.morphAttributes;for(const h in f){const _=[],g=f[h];for(let v=0,p=g.length;v<p;v++){const x=g[v],M=n(x,s);_.push(M)}a.morphAttributes[h]=_}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,_=d.length;h<_;h++){const g=d[h];a.addGroup(g.start,g.count,g.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const _=this.parameters;for(const g in _)_[g]!==void 0&&(n[g]=_[g]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const _ in s){const g=s[_];n.data.attributes[_]=g.toJSON(n.data)}const u={};let f=!1;for(const _ in this.morphAttributes){const g=this.morphAttributes[_],v=[];for(let p=0,x=g.length;p<x;p++){const M=g[p];v.push(M.toJSON(n.data))}v.length>0&&(u[_]=v,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(n.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(n.data.boundingSphere=h.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const g in u){const v=u[g];this.setAttribute(g,v.clone(a))}const f=n.morphAttributes;for(const g in f){const v=[],p=f[g];for(let x=0,M=p.length;x<M;x++)v.push(p[x].clone(a));this.morphAttributes[g]=v}this.morphTargetsRelative=n.morphTargetsRelative;const d=n.groups;for(let g=0,v=d.length;g<v;g++){const p=d[g];this.addGroup(p.start,p.count,p.materialIndex)}const h=n.boundingBox;h!==null&&(this.boundingBox=h.clone());const _=n.boundingSphere;return _!==null&&(this.boundingSphere=_.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const b0=new En,Wr=new yx,vc=new Zp,A0=new ut,xc=new ut,Sc=new ut,yc=new ut,Fh=new ut,Mc=new ut,R0=new ut,Ec=new ut;class Wi extends xi{constructor(n=new rs,a=new Ex){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const h=this.morphTargetInfluences;if(f&&h){Mc.set(0,0,0);for(let _=0,g=f.length;_<g;_++){const v=h[_],p=f[_];v!==0&&(Fh.fromBufferAttribute(p,n),d?Mc.addScaledVector(Fh,v):Mc.addScaledVector(Fh.sub(a),v))}a.add(Mc)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),vc.copy(s.boundingSphere),vc.applyMatrix4(f),Wr.copy(n.ray).recast(n.near),!(vc.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(vc,A0)===null||Wr.origin.distanceToSquared(A0)>(n.far-n.near)**2))&&(b0.copy(f).invert(),Wr.copy(n.ray).applyMatrix4(b0),!(s.boundingBox!==null&&Wr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Wr)))}_computeIntersections(n,a,s){let u;const f=this.geometry,d=this.material,h=f.index,_=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,x=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let A=0,C=x.length;A<C;A++){const y=x[A],S=d[y.materialIndex],z=Math.max(y.start,M.start),P=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let U=z,X=P;U<X;U+=3){const F=h.getX(U),L=h.getX(U+1),Z=h.getX(U+2);u=Tc(this,S,n,s,g,v,p,F,L,Z),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const A=Math.max(0,M.start),C=Math.min(h.count,M.start+M.count);for(let y=A,S=C;y<S;y+=3){const z=h.getX(y),P=h.getX(y+1),U=h.getX(y+2);u=Tc(this,d,n,s,g,v,p,z,P,U),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(_!==void 0)if(Array.isArray(d))for(let A=0,C=x.length;A<C;A++){const y=x[A],S=d[y.materialIndex],z=Math.max(y.start,M.start),P=Math.min(_.count,Math.min(y.start+y.count,M.start+M.count));for(let U=z,X=P;U<X;U+=3){const F=U,L=U+1,Z=U+2;u=Tc(this,S,n,s,g,v,p,F,L,Z),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const A=Math.max(0,M.start),C=Math.min(_.count,M.start+M.count);for(let y=A,S=C;y<S;y+=3){const z=y,P=y+1,U=y+2;u=Tc(this,d,n,s,g,v,p,z,P,U),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function ZE(o,n,a,s,u,f,d,h){let _;if(n.side===ri?_=s.intersectTriangle(d,f,u,!0,h):_=s.intersectTriangle(u,f,d,n.side===Mr,h),_===null)return null;Ec.copy(h),Ec.applyMatrix4(o.matrixWorld);const g=a.ray.origin.distanceTo(Ec);return g<a.near||g>a.far?null:{distance:g,point:Ec.clone(),object:o}}function Tc(o,n,a,s,u,f,d,h,_,g){o.getVertexPosition(h,xc),o.getVertexPosition(_,Sc),o.getVertexPosition(g,yc);const v=ZE(o,n,a,s,xc,Sc,yc,R0);if(v){const p=new ut;qi.getBarycoord(R0,xc,Sc,yc,p),u&&(v.uv=qi.getInterpolatedAttribute(u,h,_,g,p,new Xe)),f&&(v.uv1=qi.getInterpolatedAttribute(f,h,_,g,p,new Xe)),d&&(v.normal=qi.getInterpolatedAttribute(d,h,_,g,p,new ut),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:h,b:_,c:g,normal:new ut,materialIndex:0};qi.getNormal(xc,Sc,yc,x.normal),v.face=x,v.barycoord=p}return v}class Il extends rs{constructor(n=1,a=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const _=[],g=[],v=[],p=[];let x=0,M=0;A("z","y","x",-1,-1,s,a,n,d,f,0),A("z","y","x",1,-1,s,a,-n,d,f,1),A("x","z","y",1,1,n,s,a,u,d,2),A("x","z","y",1,-1,n,s,-a,u,d,3),A("x","y","z",1,-1,n,a,s,u,f,4),A("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(_),this.setAttribute("position",new is(g,3)),this.setAttribute("normal",new is(v,3)),this.setAttribute("uv",new is(p,2));function A(C,y,S,z,P,U,X,F,L,Z,w){const R=U/L,k=X/Z,lt=U/2,dt=X/2,ot=F/2,ct=L+1,q=Z+1;let st=0,Y=0;const Mt=new ut;for(let Tt=0;Tt<q;Tt++){const Xt=Tt*k-dt;for(let ue=0;ue<ct;ue++){const we=ue*R-lt;Mt[C]=we*z,Mt[y]=Xt*P,Mt[S]=ot,g.push(Mt.x,Mt.y,Mt.z),Mt[C]=0,Mt[y]=0,Mt[S]=F>0?1:-1,v.push(Mt.x,Mt.y,Mt.z),p.push(ue/L),p.push(1-Tt/Z),st+=1}}for(let Tt=0;Tt<Z;Tt++)for(let Xt=0;Xt<L;Xt++){const ue=x+Xt+ct*Tt,we=x+Xt+ct*(Tt+1),I=x+(Xt+1)+ct*(Tt+1),ft=x+(Xt+1)+ct*Tt;_.push(ue,we,ft),_.push(we,I,ft),Y+=6}h.addGroup(M,Y,w),M+=Y,x+=st}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Il(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function vo(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Kn(o){const n={};for(let a=0;a<o.length;a++){const s=vo(o[a]);for(const u in s)n[u]=s[u]}return n}function jE(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function Ax(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Ve.workingColorSpace}const KE={clone:vo,merge:Kn};var QE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,JE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ca extends Vc{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=QE,this.fragmentShader=JE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=vo(n.uniforms),this.uniformsGroups=jE(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?a.uniforms[u]={type:"t",value:d.toJSON(n).uuid}:d&&d.isColor?a.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[u]={type:"m4",value:d.toArray()}:a.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class Rx extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new En,this.projectionMatrix=new En,this.projectionMatrixInverse=new En,this.coordinateSystem=la,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xr=new ut,C0=new Xe,w0=new Xe;class Ni extends Rx{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=Nl*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return Nl*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(xr.x,xr.y).multiplyScalar(-n/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(xr.x,xr.y).multiplyScalar(-n/xr.z)}getViewSize(n,a){return this.getViewBounds(n,C0,w0),a.subVectors(w0,C0)}setViewOffset(n,a,s,u,f,d){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(bl*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const _=d.fullWidth,g=d.fullHeight;f+=d.offsetX*u/_,a-=d.offsetY*s/g,u*=d.width/_,s*=d.height/g}const h=this.filmOffset;h!==0&&(f+=n*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const so=-90,oo=1;class $E extends xi{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ni(so,oo,n,a);u.layers=this.layers,this.add(u);const f=new Ni(so,oo,n,a);f.layers=this.layers,this.add(f);const d=new Ni(so,oo,n,a);d.layers=this.layers,this.add(d);const h=new Ni(so,oo,n,a);h.layers=this.layers,this.add(h);const _=new Ni(so,oo,n,a);_.layers=this.layers,this.add(_);const g=new Ni(so,oo,n,a);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,d,h,_]=a;for(const g of a)this.remove(g);if(n===la)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),_.up.set(0,1,0),_.lookAt(0,0,-1);else if(n===Bc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),_.up.set(0,-1,0),_.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const g of a)this.add(g),g.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,_,g,v]=this.children,p=n.getRenderTarget(),x=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),A=n.xr.enabled;n.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,d),n.setRenderTarget(s,2,u),n.render(a,h),n.setRenderTarget(s,3,u),n.render(a,_),n.setRenderTarget(s,4,u),n.render(a,g),s.texture.generateMipmaps=C,n.setRenderTarget(s,5,u),n.render(a,v),n.setRenderTarget(p,x,M),n.xr.enabled=A,s.texture.needsPMREMUpdate=!0}}class Cx extends Un{constructor(n=[],a=mo,s,u,f,d,h,_,g,v){super(n,a,s,u,f,d,h,_,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class tT extends Er{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new Cx(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Il(5,5,5),f=new ca({name:"CubemapFromEquirect",uniforms:vo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ri,blending:yr});f.uniforms.tEquirect.value=a;const d=new Wi(u,f),h=a.minFilter;return a.minFilter===Sr&&(a.minFilter=_i),new $E(1,10,this).update(n,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(a,s,u);n.setRenderTarget(f)}}class Ml extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eT={type:"move"};class Hh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ml,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ml,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ml,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,d=null;const h=this._targetRay,_=this._grip,g=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(g&&n.hand){d=!0;for(const C of n.hand.values()){const y=a.getJointPose(C,s),S=this._getHandJoint(g,C);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=g.joints["index-finger-tip"],p=g.joints["thumb-tip"],x=v.position.distanceTo(p.position),M=.02,A=.005;g.inputState.pinching&&x>M+A?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!g.inputState.pinching&&x<=M-A&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else _!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,f.linearVelocity?(_.hasLinearVelocity=!0,_.linearVelocity.copy(f.linearVelocity)):_.hasLinearVelocity=!1,f.angularVelocity?(_.hasAngularVelocity=!0,_.angularVelocity.copy(f.angularVelocity)):_.hasAngularVelocity=!1));h!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(eT)))}return h!==null&&(h.visible=u!==null),_!==null&&(_.visible=f!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new Ml;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class nT extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ia,this.environmentIntensity=1,this.environmentRotation=new Ia,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class iT extends Un{constructor(n=null,a=1,s=1,u,f,d,h,_,g=vi,v=vi,p,x){super(null,d,h,_,g,v,u,f,p,x),this.isDataTexture=!0,this.image={data:n,width:a,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vh=new ut,aT=new ut,rT=new Se;class Jr{constructor(n=new ut(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Vh.subVectors(s,a).cross(aT.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Vh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||rT.getNormalMatrix(n),u=this.coplanarPoint(Vh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zr=new Zp,sT=new Xe(.5,.5),bc=new ut;class wx{constructor(n=new Jr,a=new Jr,s=new Jr,u=new Jr,f=new Jr,d=new Jr){this.planes=[n,a,s,u,f,d]}set(n,a,s,u,f,d){const h=this.planes;return h[0].copy(n),h[1].copy(a),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=la,s=!1){const u=this.planes,f=n.elements,d=f[0],h=f[1],_=f[2],g=f[3],v=f[4],p=f[5],x=f[6],M=f[7],A=f[8],C=f[9],y=f[10],S=f[11],z=f[12],P=f[13],U=f[14],X=f[15];if(u[0].setComponents(g-d,M-v,S-A,X-z).normalize(),u[1].setComponents(g+d,M+v,S+A,X+z).normalize(),u[2].setComponents(g+h,M+p,S+C,X+P).normalize(),u[3].setComponents(g-h,M-p,S-C,X-P).normalize(),s)u[4].setComponents(_,x,y,U).normalize(),u[5].setComponents(g-_,M-x,S-y,X-U).normalize();else if(u[4].setComponents(g-_,M-x,S-y,X-U).normalize(),a===la)u[5].setComponents(g+_,M+x,S+y,X+U).normalize();else if(a===Bc)u[5].setComponents(_,x,y,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Zr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(n){Zr.center.set(0,0,0);const a=sT.distanceTo(n.center);return Zr.radius=.7071067811865476+a,Zr.applyMatrix4(n.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(bc.x=u.normal.x>0?n.max.x:n.min.x,bc.y=u.normal.y>0?n.max.y:n.min.y,bc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(bc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class oT extends Un{constructor(n,a,s,u,f=_i,d=_i,h,_,g){super(n,a,s,u,f,d,h,_,g),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const v=this;function p(){v.needsUpdate=!0,v._requestVideoFrameCallbackId=n.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in n&&(this._requestVideoFrameCallbackId=n.requestVideoFrameCallback(p))}clone(){return new this.constructor(this.image).copy(this)}update(){const n=this.image;"requestVideoFrameCallback"in n===!1&&n.readyState>=n.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}}class Dx extends Un{constructor(n,a,s=as,u,f,d,h=vi,_=vi,g,v=Dl,p=1){if(v!==Dl&&v!==Ul)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:n,height:a,depth:p};super(x,u,f,d,h,_,v,s,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new Wp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Ux extends Un{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class yo extends rs{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,d=a/2,h=Math.floor(s),_=Math.floor(u),g=h+1,v=_+1,p=n/h,x=a/_,M=[],A=[],C=[],y=[];for(let S=0;S<v;S++){const z=S*x-d;for(let P=0;P<g;P++){const U=P*p-f;A.push(U,-z,0),C.push(0,0,1),y.push(P/h),y.push(1-S/_)}}for(let S=0;S<_;S++)for(let z=0;z<h;z++){const P=z+g*S,U=z+g*(S+1),X=z+1+g*(S+1),F=z+1+g*S;M.push(P,U,F),M.push(U,X,F)}this.setIndex(M),this.setAttribute("position",new is(A,3)),this.setAttribute("normal",new is(C,3)),this.setAttribute("uv",new is(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new yo(n.width,n.height,n.widthSegments,n.heightSegments)}}class lT extends Vc{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class uT extends Vc{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class cT extends Rx{constructor(n=-1,a=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,d=s+n,h=u+a,_=u-a;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,d=f+g*this.view.width,h-=v*this.view.offsetY,_=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,_,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class fT extends Ni{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}const D0=new En;class dT{constructor(n,a,s=0,u=1/0){this.ray=new yx(n,a),this.near=s,this.far=u,this.camera=null,this.layers=new jp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(n,a){this.ray.set(n,a)}setFromCamera(n,a){a.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(a.matrixWorld),this.ray.direction.set(n.x,n.y,.5).unproject(a).sub(this.ray.origin).normalize(),this.camera=a):a.isOrthographicCamera?(this.ray.origin.set(n.x,n.y,(a.near+a.far)/(a.near-a.far)).unproject(a),this.ray.direction.set(0,0,-1).transformDirection(a.matrixWorld),this.camera=a):console.error("THREE.Raycaster: Unsupported camera type: "+a.type)}setFromXRController(n){return D0.identity().extractRotation(n.matrixWorld),this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(D0),this}intersectObject(n,a=!0,s=[]){return Pp(n,this,s,a),s.sort(U0),s}intersectObjects(n,a=!0,s=[]){for(let u=0,f=n.length;u<f;u++)Pp(n[u],this,s,a);return s.sort(U0),s}}function U0(o,n){return o.distance-n.distance}function Pp(o,n,a,s){let u=!0;if(o.layers.test(n.layers)&&o.raycast(n,a)===!1&&(u=!1),u===!0&&s===!0){const f=o.children;for(let d=0,h=f.length;d<h;d++)Pp(f[d],n,a,!0)}}function N0(o,n,a,s){const u=hT(s);switch(a){case px:return o*n;case gx:return o*n/u.components*u.byteLength;case Xp:return o*n/u.components*u.byteLength;case _x:return o*n*2/u.components*u.byteLength;case kp:return o*n*2/u.components*u.byteLength;case mx:return o*n*3/u.components*u.byteLength;case Yi:return o*n*4/u.components*u.byteLength;case qp:return o*n*4/u.components*u.byteLength;case Uc:case Nc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Lc:case Oc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case up:case fp:return Math.max(o,16)*Math.max(n,8)/4;case lp:case cp:return Math.max(o,8)*Math.max(n,8)/2;case dp:case hp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case pp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case mp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case gp:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case _p:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case vp:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case xp:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case yp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case bp:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case Rp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case Cp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case wp:case Dp:case Up:return Math.ceil(o/4)*Math.ceil(n/4)*16;case Np:case Lp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case Op:case zp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function hT(o){switch(o){case Pa:case cx:return{byteLength:1,components:1};case Cl:case fx:case Ol:return{byteLength:2,components:1};case Vp:case Gp:return{byteLength:2,components:4};case as:case Hp:case La:return{byteLength:4,components:1};case dx:case hx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nx(){let o=null,n=!1,a=null,s=null;function u(f,d){a(f,d),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function pT(o){const n=new WeakMap;function a(h,_){const g=h.array,v=h.usage,p=g.byteLength,x=o.createBuffer();o.bindBuffer(_,x),o.bufferData(_,g,v),h.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)M=o.HALF_FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,_,g){const v=_.array,p=_.updateRanges;if(o.bindBuffer(g,h),p.length===0)o.bufferSubData(g,0,v);else{p.sort((M,A)=>M.start-A.start);let x=0;for(let M=1;M<p.length;M++){const A=p[x],C=p[M];C.start<=A.start+A.count+1?A.count=Math.max(A.count,C.start+C.count-A.start):(++x,p[x]=C)}p.length=x+1;for(let M=0,A=p.length;M<A;M++){const C=p[M];o.bufferSubData(g,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}_.clearUpdateRanges()}_.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const _=n.get(h);_&&(o.deleteBuffer(_.buffer),n.delete(h))}function d(h,_){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=n.get(h);(!v||v.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=n.get(h);if(g===void 0)n.set(h,a(h,_));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,h,_),g.version=h.version}}return{get:u,remove:f,update:d}}var mT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gT=`#ifdef USE_ALPHAHASH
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
#endif`,_T=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ST=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yT=`#ifdef USE_AOMAP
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
#endif`,MT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ET=`#ifdef USE_BATCHING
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
#endif`,TT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,AT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,RT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,CT=`#ifdef USE_IRIDESCENCE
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
#endif`,wT=`#ifdef USE_BUMPMAP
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
#endif`,DT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,UT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,NT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,OT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,PT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,IT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,BT=`#define PI 3.141592653589793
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
} // validated`,FT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,HT=`vec3 transformedNormal = objectNormal;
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
#endif`,VT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,GT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,XT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qT="gl_FragColor = linearToOutputTexel( gl_FragColor );",YT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,WT=`#ifdef USE_ENVMAP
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
#endif`,ZT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jT=`#ifdef USE_ENVMAP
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
#endif`,KT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,QT=`#ifdef USE_ENVMAP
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
#endif`,JT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$T=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n1=`#ifdef USE_GRADIENTMAP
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
}`,i1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s1=`uniform bool receiveShadow;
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
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,l1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d1=`PhysicalMaterial material;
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
#endif`,h1=`struct PhysicalMaterial {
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
}`,p1=`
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T1=`#if defined( USE_POINTS_UV )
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
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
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
#endif`,U1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I1=`#ifdef USE_NORMALMAP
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
#endif`,B1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$1=`float getShadowMask() {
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
}`,tb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eb=`#ifdef USE_SKINNING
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
#endif`,nb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ib=`#ifdef USE_SKINNING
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
#endif`,ab=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ob=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lb=`#ifdef USE_TRANSMISSION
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
#endif`,ub=`#ifdef USE_TRANSMISSION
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mb=`uniform sampler2D t2D;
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_b=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sb=`#include <common>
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
}`,yb=`#if DEPTH_PACKING == 3200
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
}`,Mb=`#define DISTANCE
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
}`,Eb=`#define DISTANCE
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
}`,Tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ab=`uniform float scale;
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#include <common>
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
}`,wb=`uniform vec3 diffuse;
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
}`,Db=`#define LAMBERT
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
}`,Ub=`#define LAMBERT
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
}`,Nb=`#define MATCAP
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
}`,Lb=`#define MATCAP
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
}`,Ob=`#define NORMAL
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
}`,zb=`#define NORMAL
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
}`,Pb=`#define PHONG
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
}`,Ib=`#define PHONG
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
}`,Bb=`#define STANDARD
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
}`,Fb=`#define STANDARD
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
}`,Hb=`#define TOON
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
}`,Vb=`#define TOON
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
}`,Gb=`uniform float size;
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
}`,Xb=`uniform vec3 diffuse;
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
}`,kb=`#include <common>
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
}`,qb=`uniform vec3 color;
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
}`,Yb=`uniform float rotation;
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
}`,Wb=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:mT,alphahash_pars_fragment:gT,alphamap_fragment:_T,alphamap_pars_fragment:vT,alphatest_fragment:xT,alphatest_pars_fragment:ST,aomap_fragment:yT,aomap_pars_fragment:MT,batching_pars_vertex:ET,batching_vertex:TT,begin_vertex:bT,beginnormal_vertex:AT,bsdfs:RT,iridescence_fragment:CT,bumpmap_pars_fragment:wT,clipping_planes_fragment:DT,clipping_planes_pars_fragment:UT,clipping_planes_pars_vertex:NT,clipping_planes_vertex:LT,color_fragment:OT,color_pars_fragment:zT,color_pars_vertex:PT,color_vertex:IT,common:BT,cube_uv_reflection_fragment:FT,defaultnormal_vertex:HT,displacementmap_pars_vertex:VT,displacementmap_vertex:GT,emissivemap_fragment:XT,emissivemap_pars_fragment:kT,colorspace_fragment:qT,colorspace_pars_fragment:YT,envmap_fragment:WT,envmap_common_pars_fragment:ZT,envmap_pars_fragment:jT,envmap_pars_vertex:KT,envmap_physical_pars_fragment:o1,envmap_vertex:QT,fog_vertex:JT,fog_pars_vertex:$T,fog_fragment:t1,fog_pars_fragment:e1,gradientmap_pars_fragment:n1,lightmap_pars_fragment:i1,lights_lambert_fragment:a1,lights_lambert_pars_fragment:r1,lights_pars_begin:s1,lights_toon_fragment:l1,lights_toon_pars_fragment:u1,lights_phong_fragment:c1,lights_phong_pars_fragment:f1,lights_physical_fragment:d1,lights_physical_pars_fragment:h1,lights_fragment_begin:p1,lights_fragment_maps:m1,lights_fragment_end:g1,logdepthbuf_fragment:_1,logdepthbuf_pars_fragment:v1,logdepthbuf_pars_vertex:x1,logdepthbuf_vertex:S1,map_fragment:y1,map_pars_fragment:M1,map_particle_fragment:E1,map_particle_pars_fragment:T1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:A1,morphinstance_vertex:R1,morphcolor_vertex:C1,morphnormal_vertex:w1,morphtarget_pars_vertex:D1,morphtarget_vertex:U1,normal_fragment_begin:N1,normal_fragment_maps:L1,normal_pars_fragment:O1,normal_pars_vertex:z1,normal_vertex:P1,normalmap_pars_fragment:I1,clearcoat_normal_fragment_begin:B1,clearcoat_normal_fragment_maps:F1,clearcoat_pars_fragment:H1,iridescence_pars_fragment:V1,opaque_fragment:G1,packing:X1,premultiplied_alpha_fragment:k1,project_vertex:q1,dithering_fragment:Y1,dithering_pars_fragment:W1,roughnessmap_fragment:Z1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:K1,shadowmap_pars_vertex:Q1,shadowmap_vertex:J1,shadowmask_pars_fragment:$1,skinbase_vertex:tb,skinning_pars_vertex:eb,skinning_vertex:nb,skinnormal_vertex:ib,specularmap_fragment:ab,specularmap_pars_fragment:rb,tonemapping_fragment:sb,tonemapping_pars_fragment:ob,transmission_fragment:lb,transmission_pars_fragment:ub,uv_pars_fragment:cb,uv_pars_vertex:fb,uv_vertex:db,worldpos_vertex:hb,background_vert:pb,background_frag:mb,backgroundCube_vert:gb,backgroundCube_frag:_b,cube_vert:vb,cube_frag:xb,depth_vert:Sb,depth_frag:yb,distanceRGBA_vert:Mb,distanceRGBA_frag:Eb,equirect_vert:Tb,equirect_frag:bb,linedashed_vert:Ab,linedashed_frag:Rb,meshbasic_vert:Cb,meshbasic_frag:wb,meshlambert_vert:Db,meshlambert_frag:Ub,meshmatcap_vert:Nb,meshmatcap_frag:Lb,meshnormal_vert:Ob,meshnormal_frag:zb,meshphong_vert:Pb,meshphong_frag:Ib,meshphysical_vert:Bb,meshphysical_frag:Fb,meshtoon_vert:Hb,meshtoon_frag:Vb,points_vert:Gb,points_frag:Xb,shadow_vert:kb,shadow_frag:qb,sprite_vert:Yb,sprite_frag:Wb},Ft={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},sa={basic:{uniforms:Kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Je(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Kn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Kn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Je(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Kn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Kn([Ft.points,Ft.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Kn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Kn([Ft.common,Ft.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Kn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Kn([Ft.sprite,Ft.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:Kn([Ft.common,Ft.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:Kn([Ft.lights,Ft.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};sa.physical={uniforms:Kn([sa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const Ac={r:0,b:0,g:0},jr=new Ia,Zb=new En;function jb(o,n,a,s,u,f,d){const h=new Je(0);let _=f===!0?0:1,g,v,p=null,x=0,M=null;function A(P){let U=P.isScene===!0?P.background:null;return U&&U.isTexture&&(U=(P.backgroundBlurriness>0?a:n).get(U)),U}function C(P){let U=!1;const X=A(P);X===null?S(h,_):X&&X.isColor&&(S(X,1),U=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?s.buffers.color.setClear(0,0,0,1,d):F==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||U)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(P,U){const X=A(U);X&&(X.isCubeTexture||X.mapping===Hc)?(v===void 0&&(v=new Wi(new Il(1,1,1),new ca({name:"BackgroundCubeMaterial",uniforms:vo(sa.backgroundCube.uniforms),vertexShader:sa.backgroundCube.vertexShader,fragmentShader:sa.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(F,L,Z){this.matrixWorld.copyPosition(Z.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),jr.copy(U.backgroundRotation),jr.x*=-1,jr.y*=-1,jr.z*=-1,X.isCubeTexture&&X.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),v.material.uniforms.envMap.value=X,v.material.uniforms.flipEnvMap.value=X.isCubeTexture&&X.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(Zb.makeRotationFromEuler(jr)),v.material.toneMapped=Ve.getTransfer(X.colorSpace)!==Qe,(p!==X||x!==X.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,p=X,x=X.version,M=o.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null)):X&&X.isTexture&&(g===void 0&&(g=new Wi(new yo(2,2),new ca({name:"BackgroundMaterial",uniforms:vo(sa.background.uniforms),vertexShader:sa.background.vertexShader,fragmentShader:sa.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(g)),g.material.uniforms.t2D.value=X,g.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,g.material.toneMapped=Ve.getTransfer(X.colorSpace)!==Qe,X.matrixAutoUpdate===!0&&X.updateMatrix(),g.material.uniforms.uvTransform.value.copy(X.matrix),(p!==X||x!==X.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,p=X,x=X.version,M=o.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null))}function S(P,U){P.getRGB(Ac,Ax(o)),s.buffers.color.setClear(Ac.r,Ac.g,Ac.b,U,d)}function z(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return h},setClearColor:function(P,U=1){h.set(P),_=U,S(h,_)},getClearAlpha:function(){return _},setClearAlpha:function(P){_=P,S(h,_)},render:C,addToRenderList:y,dispose:z}}function Kb(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,d=!1;function h(R,k,lt,dt,ot){let ct=!1;const q=p(dt,lt,k);f!==q&&(f=q,g(f.object)),ct=M(R,dt,lt,ot),ct&&A(R,dt,lt,ot),ot!==null&&n.update(ot,o.ELEMENT_ARRAY_BUFFER),(ct||d)&&(d=!1,U(R,k,lt,dt),ot!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(ot).buffer))}function _(){return o.createVertexArray()}function g(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function p(R,k,lt){const dt=lt.wireframe===!0;let ot=s[R.id];ot===void 0&&(ot={},s[R.id]=ot);let ct=ot[k.id];ct===void 0&&(ct={},ot[k.id]=ct);let q=ct[dt];return q===void 0&&(q=x(_()),ct[dt]=q),q}function x(R){const k=[],lt=[],dt=[];for(let ot=0;ot<a;ot++)k[ot]=0,lt[ot]=0,dt[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:lt,attributeDivisors:dt,object:R,attributes:{},index:null}}function M(R,k,lt,dt){const ot=f.attributes,ct=k.attributes;let q=0;const st=lt.getAttributes();for(const Y in st)if(st[Y].location>=0){const Tt=ot[Y];let Xt=ct[Y];if(Xt===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(Xt=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(Xt=R.instanceColor)),Tt===void 0||Tt.attribute!==Xt||Xt&&Tt.data!==Xt.data)return!0;q++}return f.attributesNum!==q||f.index!==dt}function A(R,k,lt,dt){const ot={},ct=k.attributes;let q=0;const st=lt.getAttributes();for(const Y in st)if(st[Y].location>=0){let Tt=ct[Y];Tt===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(Tt=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(Tt=R.instanceColor));const Xt={};Xt.attribute=Tt,Tt&&Tt.data&&(Xt.data=Tt.data),ot[Y]=Xt,q++}f.attributes=ot,f.attributesNum=q,f.index=dt}function C(){const R=f.newAttributes;for(let k=0,lt=R.length;k<lt;k++)R[k]=0}function y(R){S(R,0)}function S(R,k){const lt=f.newAttributes,dt=f.enabledAttributes,ot=f.attributeDivisors;lt[R]=1,dt[R]===0&&(o.enableVertexAttribArray(R),dt[R]=1),ot[R]!==k&&(o.vertexAttribDivisor(R,k),ot[R]=k)}function z(){const R=f.newAttributes,k=f.enabledAttributes;for(let lt=0,dt=k.length;lt<dt;lt++)k[lt]!==R[lt]&&(o.disableVertexAttribArray(lt),k[lt]=0)}function P(R,k,lt,dt,ot,ct,q){q===!0?o.vertexAttribIPointer(R,k,lt,ot,ct):o.vertexAttribPointer(R,k,lt,dt,ot,ct)}function U(R,k,lt,dt){C();const ot=dt.attributes,ct=lt.getAttributes(),q=k.defaultAttributeValues;for(const st in ct){const Y=ct[st];if(Y.location>=0){let Mt=ot[st];if(Mt===void 0&&(st==="instanceMatrix"&&R.instanceMatrix&&(Mt=R.instanceMatrix),st==="instanceColor"&&R.instanceColor&&(Mt=R.instanceColor)),Mt!==void 0){const Tt=Mt.normalized,Xt=Mt.itemSize,ue=n.get(Mt);if(ue===void 0)continue;const we=ue.buffer,I=ue.type,ft=ue.bytesPerElement,$=I===o.INT||I===o.UNSIGNED_INT||Mt.gpuType===Hp;if(Mt.isInterleavedBufferAttribute){const at=Mt.data,bt=at.stride,Ot=Mt.offset;if(at.isInstancedInterleavedBuffer){for(let At=0;At<Y.locationSize;At++)S(Y.location+At,at.meshPerAttribute);R.isInstancedMesh!==!0&&dt._maxInstanceCount===void 0&&(dt._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let At=0;At<Y.locationSize;At++)y(Y.location+At);o.bindBuffer(o.ARRAY_BUFFER,we);for(let At=0;At<Y.locationSize;At++)P(Y.location+At,Xt/Y.locationSize,I,Tt,bt*ft,(Ot+Xt/Y.locationSize*At)*ft,$)}else{if(Mt.isInstancedBufferAttribute){for(let at=0;at<Y.locationSize;at++)S(Y.location+at,Mt.meshPerAttribute);R.isInstancedMesh!==!0&&dt._maxInstanceCount===void 0&&(dt._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let at=0;at<Y.locationSize;at++)y(Y.location+at);o.bindBuffer(o.ARRAY_BUFFER,we);for(let at=0;at<Y.locationSize;at++)P(Y.location+at,Xt/Y.locationSize,I,Tt,Xt*ft,Xt/Y.locationSize*at*ft,$)}}else if(q!==void 0){const Tt=q[st];if(Tt!==void 0)switch(Tt.length){case 2:o.vertexAttrib2fv(Y.location,Tt);break;case 3:o.vertexAttrib3fv(Y.location,Tt);break;case 4:o.vertexAttrib4fv(Y.location,Tt);break;default:o.vertexAttrib1fv(Y.location,Tt)}}}}z()}function X(){Z();for(const R in s){const k=s[R];for(const lt in k){const dt=k[lt];for(const ot in dt)v(dt[ot].object),delete dt[ot];delete k[lt]}delete s[R]}}function F(R){if(s[R.id]===void 0)return;const k=s[R.id];for(const lt in k){const dt=k[lt];for(const ot in dt)v(dt[ot].object),delete dt[ot];delete k[lt]}delete s[R.id]}function L(R){for(const k in s){const lt=s[k];if(lt[R.id]===void 0)continue;const dt=lt[R.id];for(const ot in dt)v(dt[ot].object),delete dt[ot];delete lt[R.id]}}function Z(){w(),d=!0,f!==u&&(f=u,g(f.object))}function w(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:Z,resetDefaultState:w,dispose:X,releaseStatesOfGeometry:F,releaseStatesOfProgram:L,initAttributes:C,enableAttribute:y,disableUnusedAttributes:z}}function Qb(o,n,a){let s;function u(g){s=g}function f(g,v){o.drawArrays(s,g,v),a.update(v,s,1)}function d(g,v,p){p!==0&&(o.drawArraysInstanced(s,g,v,p),a.update(v,s,p))}function h(g,v,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,v,0,p);let M=0;for(let A=0;A<p;A++)M+=v[A];a.update(M,s,1)}function _(g,v,p,x){if(p===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let A=0;A<g.length;A++)d(g[A],v[A],x[A]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,v,0,x,0,p);let A=0;for(let C=0;C<p;C++)A+=v[C]*x[C];a.update(A,s,1)}}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=_}function Jb(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const L=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(L){return!(L!==Yi&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(L){const Z=L===Ol&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(L!==Pa&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==La&&!Z)}function _(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=a.precision!==void 0?a.precision:"highp";const v=_(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const p=a.logarithmicDepthBuffer===!0,x=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),z=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),X=A>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:_,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:p,reversedDepthBuffer:x,maxTextures:M,maxVertexTextures:A,maxTextureSize:C,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:z,maxVaryings:P,maxFragmentUniforms:U,vertexTextures:X,maxSamples:F}}function $b(o){const n=this;let a=null,s=0,u=!1,f=!1;const d=new Jr,h=new Se,_={value:null,needsUpdate:!1};this.uniform=_,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const M=p.length!==0||x||s!==0||u;return u=x,s=p.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,x){a=v(p,x,0)},this.setState=function(p,x,M){const A=p.clippingPlanes,C=p.clipIntersection,y=p.clipShadows,S=o.get(p);if(!u||A===null||A.length===0||f&&!y)f?v(null):g();else{const z=f?0:s,P=z*4;let U=S.clippingState||null;_.value=U,U=v(A,x,P,M);for(let X=0;X!==P;++X)U[X]=a[X];S.clippingState=U,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=z}};function g(){_.value!==a&&(_.value=a,_.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function v(p,x,M,A){const C=p!==null?p.length:0;let y=null;if(C!==0){if(y=_.value,A!==!0||y===null){const S=M+C*4,z=x.matrixWorldInverse;h.getNormalMatrix(z),(y===null||y.length<S)&&(y=new Float32Array(S));for(let P=0,U=M;P!==C;++P,U+=4)d.copy(p[P]).applyMatrix4(z,h),d.normal.toArray(y,U),y[U+3]=d.constant}_.value=y,_.needsUpdate=!0}return n.numPlanes=C,n.numIntersection=0,y}}function tA(o){let n=new WeakMap;function a(d,h){return h===ap?d.mapping=mo:h===rp&&(d.mapping=go),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===ap||h===rp)if(n.has(d)){const _=n.get(d).texture;return a(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const g=new tT(_.height);return g.fromEquirectangularTexture(o,d),n.set(d,g),d.addEventListener("dispose",u),a(g.texture,d.mapping)}else return null}}return d}function u(d){const h=d.target;h.removeEventListener("dispose",u);const _=n.get(h);_!==void 0&&(n.delete(h),_.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const co=4,L0=[.125,.215,.35,.446,.526,.582],es=20,Gh=new cT,O0=new Je;let Xh=null,kh=0,qh=0,Yh=!1;const $r=(1+Math.sqrt(5))/2,lo=1/$r,z0=[new ut(-$r,lo,0),new ut($r,lo,0),new ut(-lo,0,$r),new ut(lo,0,$r),new ut(0,$r,-lo),new ut(0,$r,lo),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)],eA=new ut;class P0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100,f={}){const{size:d=256,position:h=eA}=f;Xh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const _=this._allocateTargets();return _.depthBuffer=!0,this._sceneToCubeUV(n,s,u,_,h),a>0&&this._blur(_,0,0,a),this._applyPMREM(_),this._cleanup(_),_}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Xh,kh,qh),this._renderer.xr.enabled=Yh,n.scissorTest=!1,Rc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===mo||n.mapping===go?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Xh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:Ol,format:Yi,colorSpace:_o,depthBuffer:!1},u=I0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=I0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nA(f)),this._blurMaterial=iA(f,n,a)}return u}_compileMaterial(n){const a=new Wi(this._lodPlanes[0],n);this._renderer.compile(a,Gh)}_sceneToCubeUV(n,a,s,u,f){const _=new Ni(90,1,a,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,x=p.autoClear,M=p.toneMapping;p.getClearColor(O0),p.toneMapping=Oa,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null));const C=new Ex({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),y=new Wi(new Il,C);let S=!1;const z=n.background;z?z.isColor&&(C.color.copy(z),n.background=null,S=!0):(C.color.copy(O0),S=!0);for(let P=0;P<6;P++){const U=P%3;U===0?(_.up.set(0,g[P],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x+v[P],f.y,f.z)):U===1?(_.up.set(0,0,g[P]),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y+v[P],f.z)):(_.up.set(0,g[P],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y,f.z+v[P]));const X=this._cubeSize;Rc(u,U*X,P>2?X:0,X,X),p.setRenderTarget(u),S&&p.render(y,_),p.render(n,_)}y.geometry.dispose(),y.material.dispose(),p.toneMapping=M,p.autoClear=x,n.background=z}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===mo||n.mapping===go;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=B0());const f=u?this._cubemapMaterial:this._equirectMaterial,d=new Wi(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=n;const _=this._cubeSize;Rc(a,0,0,3*_,2*_),s.setRenderTarget(a),s.render(d,Gh)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=z0[(u-f-1)%z0.length];this._blur(n,f-1,f,d,h)}a.autoClear=s}_blur(n,a,s,u,f){const d=this._pingPongRenderTarget;this._halfBlur(n,d,a,s,u,"latitudinal",f),this._halfBlur(d,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,d,h){const _=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new Wi(this._lodPlanes[u],g),x=g.uniforms,M=this._sizeLods[s]-1,A=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*es-1),C=f/A,y=isFinite(f)?1+Math.floor(v*C):es;y>es&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${es}`);const S=[];let z=0;for(let L=0;L<es;++L){const Z=L/C,w=Math.exp(-Z*Z/2);S.push(w),L===0?z+=w:L<y&&(z+=2*w)}for(let L=0;L<S.length;L++)S[L]=S[L]/z;x.envMap.value=n.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:P}=this;x.dTheta.value=A,x.mipInt.value=P-s;const U=this._sizeLods[u],X=3*U*(u>P-co?u-P+co:0),F=4*(this._cubeSize-U);Rc(a,X,F,3*U,2*U),_.setRenderTarget(a),_.render(p,Gh)}}function nA(o){const n=[],a=[],s=[];let u=o;const f=o-co+1+L0.length;for(let d=0;d<f;d++){const h=Math.pow(2,u);a.push(h);let _=1/h;d>o-co?_=L0[d-o+co-1]:d===0&&(_=0),s.push(_);const g=1/(h-2),v=-g,p=1+g,x=[v,v,p,v,p,p,v,v,p,p,v,p],M=6,A=6,C=3,y=2,S=1,z=new Float32Array(C*A*M),P=new Float32Array(y*A*M),U=new Float32Array(S*A*M);for(let F=0;F<M;F++){const L=F%3*2/3-1,Z=F>2?0:-1,w=[L,Z,0,L+2/3,Z,0,L+2/3,Z+1,0,L,Z,0,L+2/3,Z+1,0,L,Z+1,0];z.set(w,C*A*F),P.set(x,y*A*F);const R=[F,F,F,F,F,F];U.set(R,S*A*F)}const X=new rs;X.setAttribute("position",new ua(z,C)),X.setAttribute("uv",new ua(P,y)),X.setAttribute("faceIndex",new ua(U,S)),n.push(X),u>co&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function I0(o,n,a){const s=new Er(o,n,a);return s.texture.mapping=Hc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Rc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function iA(o,n,a){const s=new Float32Array(es),u=new ut(0,1,0);return new ca({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Kp(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function B0(){return new ca({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kp(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function F0(){return new ca({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function Kp(){return`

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
	`}function aA(o){let n=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const _=h.mapping,g=_===ap||_===rp,v=_===mo||_===go;if(g||v){let p=n.get(h);const x=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return a===null&&(a=new P0(o)),p=g?a.fromEquirectangular(h,p):a.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture;if(p!==void 0)return p.texture;{const M=h.image;return g&&M&&M.height>0||v&&M&&u(M)?(a===null&&(a=new P0(o)),p=g?a.fromEquirectangular(h):a.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function u(h){let _=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&_++;return _===g}function f(h){const _=h.target;_.removeEventListener("dispose",f);const g=n.get(_);g!==void 0&&(n.delete(_),g.dispose())}function d(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function rA(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&Ll("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function sA(o,n,a,s){const u={},f=new WeakMap;function d(p){const x=p.target;x.index!==null&&n.remove(x.index);for(const A in x.attributes)n.remove(x.attributes[A]);x.removeEventListener("dispose",d),delete u[x.id];const M=f.get(x);M&&(n.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function h(p,x){return u[x.id]===!0||(x.addEventListener("dispose",d),u[x.id]=!0,a.memory.geometries++),x}function _(p){const x=p.attributes;for(const M in x)n.update(x[M],o.ARRAY_BUFFER)}function g(p){const x=[],M=p.index,A=p.attributes.position;let C=0;if(M!==null){const z=M.array;C=M.version;for(let P=0,U=z.length;P<U;P+=3){const X=z[P+0],F=z[P+1],L=z[P+2];x.push(X,F,F,L,L,X)}}else if(A!==void 0){const z=A.array;C=A.version;for(let P=0,U=z.length/3-1;P<U;P+=3){const X=P+0,F=P+1,L=P+2;x.push(X,F,F,L,L,X)}}else return;const y=new(xx(x)?bx:Tx)(x,1);y.version=C;const S=f.get(p);S&&n.remove(S),f.set(p,y)}function v(p){const x=f.get(p);if(x){const M=p.index;M!==null&&x.version<M.version&&g(p)}else g(p);return f.get(p)}return{get:h,update:_,getWireframeAttribute:v}}function oA(o,n,a){let s;function u(x){s=x}let f,d;function h(x){f=x.type,d=x.bytesPerElement}function _(x,M){o.drawElements(s,M,f,x*d),a.update(M,s,1)}function g(x,M,A){A!==0&&(o.drawElementsInstanced(s,M,f,x*d,A),a.update(M,s,A))}function v(x,M,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,A);let y=0;for(let S=0;S<A;S++)y+=M[S];a.update(y,s,1)}function p(x,M,A,C){if(A===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<x.length;S++)g(x[S]/d,M[S],C[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,C,0,A);let S=0;for(let z=0;z<A;z++)S+=M[z]*C[z];a.update(S,s,1)}}this.setMode=u,this.setIndex=h,this.render=_,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function lA(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function uA(o,n,a){const s=new WeakMap,u=new rn;function f(d,h,_){const g=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let x=s.get(h);if(x===void 0||x.count!==p){let R=function(){Z.dispose(),s.delete(h),h.removeEventListener("dispose",R)};var M=R;x!==void 0&&x.texture.dispose();const A=h.morphAttributes.position!==void 0,C=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],z=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let U=0;A===!0&&(U=1),C===!0&&(U=2),y===!0&&(U=3);let X=h.attributes.position.count*U,F=1;X>n.maxTextureSize&&(F=Math.ceil(X/n.maxTextureSize),X=n.maxTextureSize);const L=new Float32Array(X*F*4*p),Z=new Sx(L,X,F,p);Z.type=La,Z.needsUpdate=!0;const w=U*4;for(let k=0;k<p;k++){const lt=S[k],dt=z[k],ot=P[k],ct=X*F*4*k;for(let q=0;q<lt.count;q++){const st=q*w;A===!0&&(u.fromBufferAttribute(lt,q),L[ct+st+0]=u.x,L[ct+st+1]=u.y,L[ct+st+2]=u.z,L[ct+st+3]=0),C===!0&&(u.fromBufferAttribute(dt,q),L[ct+st+4]=u.x,L[ct+st+5]=u.y,L[ct+st+6]=u.z,L[ct+st+7]=0),y===!0&&(u.fromBufferAttribute(ot,q),L[ct+st+8]=u.x,L[ct+st+9]=u.y,L[ct+st+10]=u.z,L[ct+st+11]=ot.itemSize===4?u.w:1)}}x={count:p,texture:Z,size:new Xe(X,F)},s.set(h,x),h.addEventListener("dispose",R)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)_.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let A=0;for(let y=0;y<g.length;y++)A+=g[y];const C=h.morphTargetsRelative?1:1-A;_.getUniforms().setValue(o,"morphTargetBaseInfluence",C),_.getUniforms().setValue(o,"morphTargetInfluences",g)}_.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),_.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function cA(o,n,a,s){let u=new WeakMap;function f(_){const g=s.render.frame,v=_.geometry,p=n.get(_,v);if(u.get(p)!==g&&(n.update(p),u.set(p,g)),_.isInstancedMesh&&(_.hasEventListener("dispose",h)===!1&&_.addEventListener("dispose",h),u.get(_)!==g&&(a.update(_.instanceMatrix,o.ARRAY_BUFFER),_.instanceColor!==null&&a.update(_.instanceColor,o.ARRAY_BUFFER),u.set(_,g))),_.isSkinnedMesh){const x=_.skeleton;u.get(x)!==g&&(x.update(),u.set(x,g))}return p}function d(){u=new WeakMap}function h(_){const g=_.target;g.removeEventListener("dispose",h),a.remove(g.instanceMatrix),g.instanceColor!==null&&a.remove(g.instanceColor)}return{update:f,dispose:d}}const Lx=new Un,H0=new Dx(1,1),Ox=new Sx,zx=new IE,Px=new Cx,V0=[],G0=[],X0=new Float32Array(16),k0=new Float32Array(9),q0=new Float32Array(4);function Mo(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=V0[u];if(f===void 0&&(f=new Float32Array(u),V0[u]=f),n!==0){s.toArray(f,0);for(let d=1,h=0;d!==n;++d)h+=a,o[d].toArray(f,h)}return f}function bn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function An(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Gc(o,n){let a=G0[n];a===void 0&&(a=new Int32Array(n),G0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function fA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function dA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(bn(a,n))return;o.uniform2fv(this.addr,n),An(a,n)}}function hA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(bn(a,n))return;o.uniform3fv(this.addr,n),An(a,n)}}function pA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(bn(a,n))return;o.uniform4fv(this.addr,n),An(a,n)}}function mA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(bn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),An(a,n)}else{if(bn(a,s))return;q0.set(s),o.uniformMatrix2fv(this.addr,!1,q0),An(a,s)}}function gA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(bn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),An(a,n)}else{if(bn(a,s))return;k0.set(s),o.uniformMatrix3fv(this.addr,!1,k0),An(a,s)}}function _A(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(bn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),An(a,n)}else{if(bn(a,s))return;X0.set(s),o.uniformMatrix4fv(this.addr,!1,X0),An(a,s)}}function vA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function xA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(bn(a,n))return;o.uniform2iv(this.addr,n),An(a,n)}}function SA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(bn(a,n))return;o.uniform3iv(this.addr,n),An(a,n)}}function yA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(bn(a,n))return;o.uniform4iv(this.addr,n),An(a,n)}}function MA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function EA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(bn(a,n))return;o.uniform2uiv(this.addr,n),An(a,n)}}function TA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(bn(a,n))return;o.uniform3uiv(this.addr,n),An(a,n)}}function bA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(bn(a,n))return;o.uniform4uiv(this.addr,n),An(a,n)}}function AA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(H0.compareFunction=vx,f=H0):f=Lx,a.setTexture2D(n||f,u)}function RA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||zx,u)}function CA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||Px,u)}function wA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||Ox,u)}function DA(o){switch(o){case 5126:return fA;case 35664:return dA;case 35665:return hA;case 35666:return pA;case 35674:return mA;case 35675:return gA;case 35676:return _A;case 5124:case 35670:return vA;case 35667:case 35671:return xA;case 35668:case 35672:return SA;case 35669:case 35673:return yA;case 5125:return MA;case 36294:return EA;case 36295:return TA;case 36296:return bA;case 35678:case 36198:case 36298:case 36306:case 35682:return AA;case 35679:case 36299:case 36307:return RA;case 35680:case 36300:case 36308:case 36293:return CA;case 36289:case 36303:case 36311:case 36292:return wA}}function UA(o,n){o.uniform1fv(this.addr,n)}function NA(o,n){const a=Mo(n,this.size,2);o.uniform2fv(this.addr,a)}function LA(o,n){const a=Mo(n,this.size,3);o.uniform3fv(this.addr,a)}function OA(o,n){const a=Mo(n,this.size,4);o.uniform4fv(this.addr,a)}function zA(o,n){const a=Mo(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function PA(o,n){const a=Mo(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function IA(o,n){const a=Mo(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function BA(o,n){o.uniform1iv(this.addr,n)}function FA(o,n){o.uniform2iv(this.addr,n)}function HA(o,n){o.uniform3iv(this.addr,n)}function VA(o,n){o.uniform4iv(this.addr,n)}function GA(o,n){o.uniform1uiv(this.addr,n)}function XA(o,n){o.uniform2uiv(this.addr,n)}function kA(o,n){o.uniform3uiv(this.addr,n)}function qA(o,n){o.uniform4uiv(this.addr,n)}function YA(o,n,a){const s=this.cache,u=n.length,f=Gc(a,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));for(let d=0;d!==u;++d)a.setTexture2D(n[d]||Lx,f[d])}function WA(o,n,a){const s=this.cache,u=n.length,f=Gc(a,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));for(let d=0;d!==u;++d)a.setTexture3D(n[d]||zx,f[d])}function ZA(o,n,a){const s=this.cache,u=n.length,f=Gc(a,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));for(let d=0;d!==u;++d)a.setTextureCube(n[d]||Px,f[d])}function jA(o,n,a){const s=this.cache,u=n.length,f=Gc(a,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));for(let d=0;d!==u;++d)a.setTexture2DArray(n[d]||Ox,f[d])}function KA(o){switch(o){case 5126:return UA;case 35664:return NA;case 35665:return LA;case 35666:return OA;case 35674:return zA;case 35675:return PA;case 35676:return IA;case 5124:case 35670:return BA;case 35667:case 35671:return FA;case 35668:case 35672:return HA;case 35669:case 35673:return VA;case 5125:return GA;case 36294:return XA;case 36295:return kA;case 36296:return qA;case 35678:case 36198:case 36298:case 36306:case 35682:return YA;case 35679:case 36299:case 36307:return WA;case 35680:case 36300:case 36308:case 36293:return ZA;case 36289:case 36303:case 36311:case 36292:return jA}}class QA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=DA(a.type)}}class JA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=KA(a.type)}}class $A{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(n,a[h.id],s)}}}const Wh=/(\w+)(\])?(\[|\.)?/g;function Y0(o,n){o.seq.push(n),o.map[n.id]=n}function tR(o,n,a){const s=o.name,u=s.length;for(Wh.lastIndex=0;;){const f=Wh.exec(s),d=Wh.lastIndex;let h=f[1];const _=f[2]==="]",g=f[3];if(_&&(h=h|0),g===void 0||g==="["&&d+2===u){Y0(a,g===void 0?new QA(h,o,n):new JA(h,o,n));break}else{let p=a.map[h];p===void 0&&(p=new $A(h),Y0(a,p)),a=p}}}class zc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),d=n.getUniformLocation(a,f.name);tR(f,d,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,d=a.length;f!==d;++f){const h=a[f],_=s[h.id];_.needsUpdate!==!1&&h.setValue(n,_.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const d=n[u];d.id in a&&s.push(d)}return s}}function W0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const eR=37297;let nR=0;function iR(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===n?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const Z0=new Se;function aR(o){Ve._getMatrix(Z0,Ve.workingColorSpace,o);const n=`mat3( ${Z0.elements.map(a=>a.toFixed(4))} )`;switch(Ve.getTransfer(o)){case Ic:return[n,"LinearTransferOETF"];case Qe:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function j0(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+iR(o.getShaderSource(n),h)}else return f}function rR(o,n){const a=aR(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function sR(o,n){let a;switch(n){case jM:a="Linear";break;case KM:a="Reinhard";break;case QM:a="Cineon";break;case JM:a="ACESFilmic";break;case tE:a="AgX";break;case eE:a="Neutral";break;case $M:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const Cc=new ut;function oR(){Ve.getLuminanceCoefficients(Cc);const o=Cc.x.toFixed(4),n=Cc.y.toFixed(4),a=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function uR(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function cR(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(n,d),locationSize:h}}return a}function El(o){return o!==""}function K0(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Q0(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const fR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ip(o){return o.replace(fR,hR)}const dR=new Map;function hR(o,n){let a=Me[n];if(a===void 0){const s=dR.get(n);if(s!==void 0)a=Me[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Ip(a)}const pR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(o){return o.replace(pR,mR)}function mR(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function $0(o){let n=`precision ${o.precision} float;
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
#define LOW_PRECISION`),n}function gR(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ox?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===CM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Da&&(n="SHADOWMAP_TYPE_VSM"),n}function _R(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case mo:case go:n="ENVMAP_TYPE_CUBE";break;case Hc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function vR(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case go:n="ENVMAP_MODE_REFRACTION";break}return n}function xR(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case lx:n="ENVMAP_BLENDING_MULTIPLY";break;case WM:n="ENVMAP_BLENDING_MIX";break;case ZM:n="ENVMAP_BLENDING_ADD";break}return n}function SR(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function yR(o,n,a,s){const u=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const _=gR(a),g=_R(a),v=vR(a),p=xR(a),x=SR(a),M=lR(a),A=uR(f),C=u.createProgram();let y,S,z=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(El).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(El).join(`
`),S.length>0&&(S+=`
`)):(y=[$0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),S=[$0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+g:"",a.envMap?"#define "+v:"",a.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Oa?"#define TONE_MAPPING":"",a.toneMapping!==Oa?Me.tonemapping_pars_fragment:"",a.toneMapping!==Oa?sR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,rR("linearToOutputTexel",a.outputColorSpace),oR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(El).join(`
`)),d=Ip(d),d=K0(d,a),d=Q0(d,a),h=Ip(h),h=K0(h,a),h=Q0(h,a),d=J0(d),h=J0(h),a.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",a.glslVersion===f0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===f0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const P=z+y+d,U=z+S+h,X=W0(u,u.VERTEX_SHADER,P),F=W0(u,u.FRAGMENT_SHADER,U);u.attachShader(C,X),u.attachShader(C,F),a.index0AttributeName!==void 0?u.bindAttribLocation(C,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(C,0,"position"),u.linkProgram(C);function L(k){if(o.debug.checkShaderErrors){const lt=u.getProgramInfoLog(C)||"",dt=u.getShaderInfoLog(X)||"",ot=u.getShaderInfoLog(F)||"",ct=lt.trim(),q=dt.trim(),st=ot.trim();let Y=!0,Mt=!0;if(u.getProgramParameter(C,u.LINK_STATUS)===!1)if(Y=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,C,X,F);else{const Tt=j0(u,X,"vertex"),Xt=j0(u,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(C,u.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+ct+`
`+Tt+`
`+Xt)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(q===""||st==="")&&(Mt=!1);Mt&&(k.diagnostics={runnable:Y,programLog:ct,vertexShader:{log:q,prefix:y},fragmentShader:{log:st,prefix:S}})}u.deleteShader(X),u.deleteShader(F),Z=new zc(u,C),w=cR(u,C)}let Z;this.getUniforms=function(){return Z===void 0&&L(this),Z};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let R=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=u.getProgramParameter(C,eR)),R},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(C),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=nR++,this.cacheKey=n,this.usedTimes=1,this.program=C,this.vertexShader=X,this.fragmentShader=F,this}let MR=0;class ER{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(n);return d.has(u)===!1&&(d.add(u),u.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new TR(n),a.set(n,s)),s}}class TR{constructor(n){this.id=MR++,this.code=n,this.usedTimes=0}}function bR(o,n,a,s,u,f,d){const h=new jp,_=new ER,g=new Set,v=[],p=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(w){return g.add(w),w===0?"uv":`uv${w}`}function y(w,R,k,lt,dt){const ot=lt.fog,ct=dt.geometry,q=w.isMeshStandardMaterial?lt.environment:null,st=(w.isMeshStandardMaterial?a:n).get(w.envMap||q),Y=st&&st.mapping===Hc?st.image.height:null,Mt=A[w.type];w.precision!==null&&(M=u.getMaxPrecision(w.precision),M!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const Tt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Xt=Tt!==void 0?Tt.length:0;let ue=0;ct.morphAttributes.position!==void 0&&(ue=1),ct.morphAttributes.normal!==void 0&&(ue=2),ct.morphAttributes.color!==void 0&&(ue=3);let we,I,ft,$;if(Mt){const ye=sa[Mt];we=ye.vertexShader,I=ye.fragmentShader}else we=w.vertexShader,I=w.fragmentShader,_.update(w),ft=_.getVertexShaderID(w),$=_.getFragmentShaderID(w);const at=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),Ot=dt.isInstancedMesh===!0,At=dt.isBatchedMesh===!0,St=!!w.map,Ht=!!w.matcap,O=!!st,ze=!!w.aoMap,ce=!!w.lightMap,Kt=!!w.bumpMap,zt=!!w.normalMap,te=!!w.displacementMap,J=!!w.emissiveMap,de=!!w.metalnessMap,ke=!!w.roughnessMap,Ye=w.anisotropy>0,D=w.clearcoat>0,T=w.dispersion>0,nt=w.iridescence>0,gt=w.sheen>0,Et=w.transmission>0,ht=Ye&&!!w.anisotropyMap,kt=D&&!!w.clearcoatMap,Dt=D&&!!w.clearcoatNormalMap,Qt=D&&!!w.clearcoatRoughnessMap,ie=nt&&!!w.iridescenceMap,Rt=nt&&!!w.iridescenceThicknessMap,Bt=gt&&!!w.sheenColorMap,ae=gt&&!!w.sheenRoughnessMap,Zt=!!w.specularMap,Pt=!!w.specularColorMap,he=!!w.specularIntensityMap,H=Et&&!!w.transmissionMap,wt=Et&&!!w.thicknessMap,Nt=!!w.gradientMap,qt=!!w.alphaMap,yt=w.alphaTest>0,xt=!!w.alphaHash,jt=!!w.extensions;let Yt=Oa;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Yt=o.toneMapping);const Pe={shaderID:Mt,shaderType:w.type,shaderName:w.name,vertexShader:we,fragmentShader:I,defines:w.defines,customVertexShaderID:ft,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:At,batchingColor:At&&dt._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&dt.instanceColor!==null,instancingMorph:Ot&&dt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:at===null?o.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:_o,alphaToCoverage:!!w.alphaToCoverage,map:St,matcap:Ht,envMap:O,envMapMode:O&&st.mapping,envMapCubeUVHeight:Y,aoMap:ze,lightMap:ce,bumpMap:Kt,normalMap:zt,displacementMap:x&&te,emissiveMap:J,normalMapObjectSpace:zt&&w.normalMapType===sE,normalMapTangentSpace:zt&&w.normalMapType===rE,metalnessMap:de,roughnessMap:ke,anisotropy:Ye,anisotropyMap:ht,clearcoat:D,clearcoatMap:kt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Qt,dispersion:T,iridescence:nt,iridescenceMap:ie,iridescenceThicknessMap:Rt,sheen:gt,sheenColorMap:Bt,sheenRoughnessMap:ae,specularMap:Zt,specularColorMap:Pt,specularIntensityMap:he,transmission:Et,transmissionMap:H,thicknessMap:wt,gradientMap:Nt,opaque:w.transparent===!1&&w.blending===fo&&w.alphaToCoverage===!1,alphaMap:qt,alphaTest:yt,alphaHash:xt,combine:w.combine,mapUv:St&&C(w.map.channel),aoMapUv:ze&&C(w.aoMap.channel),lightMapUv:ce&&C(w.lightMap.channel),bumpMapUv:Kt&&C(w.bumpMap.channel),normalMapUv:zt&&C(w.normalMap.channel),displacementMapUv:te&&C(w.displacementMap.channel),emissiveMapUv:J&&C(w.emissiveMap.channel),metalnessMapUv:de&&C(w.metalnessMap.channel),roughnessMapUv:ke&&C(w.roughnessMap.channel),anisotropyMapUv:ht&&C(w.anisotropyMap.channel),clearcoatMapUv:kt&&C(w.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&C(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&C(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&C(w.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&C(w.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&C(w.sheenColorMap.channel),sheenRoughnessMapUv:ae&&C(w.sheenRoughnessMap.channel),specularMapUv:Zt&&C(w.specularMap.channel),specularColorMapUv:Pt&&C(w.specularColorMap.channel),specularIntensityMapUv:he&&C(w.specularIntensityMap.channel),transmissionMapUv:H&&C(w.transmissionMap.channel),thicknessMapUv:wt&&C(w.thicknessMap.channel),alphaMapUv:qt&&C(w.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(zt||Ye),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:dt.isPoints===!0&&!!ct.attributes.uv&&(St||qt),fog:!!ot,useFog:w.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:bt,skinning:dt.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Xt,morphTextureStride:ue,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&k.length>0,shadowMapType:o.shadowMap.type,toneMapping:Yt,decodeVideoTexture:St&&w.map.isVideoTexture===!0&&Ve.getTransfer(w.map.colorSpace)===Qe,decodeVideoTextureEmissive:J&&w.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(w.emissiveMap.colorSpace)===Qe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===oa,flipSided:w.side===ri,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:jt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&w.extensions.multiDraw===!0||At)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Pe.vertexUv1s=g.has(1),Pe.vertexUv2s=g.has(2),Pe.vertexUv3s=g.has(3),g.clear(),Pe}function S(w){const R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(const k in w.defines)R.push(k),R.push(w.defines[k]);return w.isRawShaderMaterial===!1&&(z(R,w),P(R,w),R.push(o.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function z(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function P(w,R){h.disableAll(),R.supportsVertexTextures&&h.enable(0),R.instancing&&h.enable(1),R.instancingColor&&h.enable(2),R.instancingMorph&&h.enable(3),R.matcap&&h.enable(4),R.envMap&&h.enable(5),R.normalMapObjectSpace&&h.enable(6),R.normalMapTangentSpace&&h.enable(7),R.clearcoat&&h.enable(8),R.iridescence&&h.enable(9),R.alphaTest&&h.enable(10),R.vertexColors&&h.enable(11),R.vertexAlphas&&h.enable(12),R.vertexUv1s&&h.enable(13),R.vertexUv2s&&h.enable(14),R.vertexUv3s&&h.enable(15),R.vertexTangents&&h.enable(16),R.anisotropy&&h.enable(17),R.alphaHash&&h.enable(18),R.batching&&h.enable(19),R.dispersion&&h.enable(20),R.batchingColor&&h.enable(21),R.gradientMap&&h.enable(22),w.push(h.mask),h.disableAll(),R.fog&&h.enable(0),R.useFog&&h.enable(1),R.flatShading&&h.enable(2),R.logarithmicDepthBuffer&&h.enable(3),R.reversedDepthBuffer&&h.enable(4),R.skinning&&h.enable(5),R.morphTargets&&h.enable(6),R.morphNormals&&h.enable(7),R.morphColors&&h.enable(8),R.premultipliedAlpha&&h.enable(9),R.shadowMapEnabled&&h.enable(10),R.doubleSided&&h.enable(11),R.flipSided&&h.enable(12),R.useDepthPacking&&h.enable(13),R.dithering&&h.enable(14),R.transmission&&h.enable(15),R.sheen&&h.enable(16),R.opaque&&h.enable(17),R.pointsUvs&&h.enable(18),R.decodeVideoTexture&&h.enable(19),R.decodeVideoTextureEmissive&&h.enable(20),R.alphaToCoverage&&h.enable(21),w.push(h.mask)}function U(w){const R=A[w.type];let k;if(R){const lt=sa[R];k=KE.clone(lt.uniforms)}else k=w.uniforms;return k}function X(w,R){let k;for(let lt=0,dt=v.length;lt<dt;lt++){const ot=v[lt];if(ot.cacheKey===R){k=ot,++k.usedTimes;break}}return k===void 0&&(k=new yR(o,R,w,f),v.push(k)),k}function F(w){if(--w.usedTimes===0){const R=v.indexOf(w);v[R]=v[v.length-1],v.pop(),w.destroy()}}function L(w){_.remove(w)}function Z(){_.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:U,acquireProgram:X,releaseProgram:F,releaseShaderCache:L,programs:v,dispose:Z}}function AR(){let o=new WeakMap;function n(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,_){o.get(d)[h]=_}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function RR(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function tx(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function ex(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function d(p,x,M,A,C,y){let S=o[n];return S===void 0?(S={id:p.id,object:p,geometry:x,material:M,groupOrder:A,renderOrder:p.renderOrder,z:C,group:y},o[n]=S):(S.id=p.id,S.object=p,S.geometry=x,S.material=M,S.groupOrder=A,S.renderOrder=p.renderOrder,S.z=C,S.group=y),n++,S}function h(p,x,M,A,C,y){const S=d(p,x,M,A,C,y);M.transmission>0?s.push(S):M.transparent===!0?u.push(S):a.push(S)}function _(p,x,M,A,C,y){const S=d(p,x,M,A,C,y);M.transmission>0?s.unshift(S):M.transparent===!0?u.unshift(S):a.unshift(S)}function g(p,x){a.length>1&&a.sort(p||RR),s.length>1&&s.sort(x||tx),u.length>1&&u.sort(x||tx)}function v(){for(let p=n,x=o.length;p<x;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:h,unshift:_,finish:v,sort:g}}function CR(){let o=new WeakMap;function n(s,u){const f=o.get(s);let d;return f===void 0?(d=new ex,o.set(s,[d])):u>=f.length?(d=new ex,f.push(d)):d=f[u],d}function a(){o=new WeakMap}return{get:n,dispose:a}}function wR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ut,color:new Je};break;case"SpotLight":a={position:new ut,direction:new ut,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ut,color:new Je,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ut,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":a={color:new Je,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return o[n.id]=a,a}}}function DR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let UR=0;function NR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function LR(o){const n=new wR,a=DR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new ut);const u=new ut,f=new En,d=new En;function h(g){let v=0,p=0,x=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let M=0,A=0,C=0,y=0,S=0,z=0,P=0,U=0,X=0,F=0,L=0;g.sort(NR);for(let w=0,R=g.length;w<R;w++){const k=g[w],lt=k.color,dt=k.intensity,ot=k.distance,ct=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)v+=lt.r*dt,p+=lt.g*dt,x+=lt.b*dt;else if(k.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(k.sh.coefficients[q],dt);L++}else if(k.isDirectionalLight){const q=n.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const st=k.shadow,Y=a.get(k);Y.shadowIntensity=st.intensity,Y.shadowBias=st.bias,Y.shadowNormalBias=st.normalBias,Y.shadowRadius=st.radius,Y.shadowMapSize=st.mapSize,s.directionalShadow[M]=Y,s.directionalShadowMap[M]=ct,s.directionalShadowMatrix[M]=k.shadow.matrix,z++}s.directional[M]=q,M++}else if(k.isSpotLight){const q=n.get(k);q.position.setFromMatrixPosition(k.matrixWorld),q.color.copy(lt).multiplyScalar(dt),q.distance=ot,q.coneCos=Math.cos(k.angle),q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),q.decay=k.decay,s.spot[C]=q;const st=k.shadow;if(k.map&&(s.spotLightMap[X]=k.map,X++,st.updateMatrices(k),k.castShadow&&F++),s.spotLightMatrix[C]=st.matrix,k.castShadow){const Y=a.get(k);Y.shadowIntensity=st.intensity,Y.shadowBias=st.bias,Y.shadowNormalBias=st.normalBias,Y.shadowRadius=st.radius,Y.shadowMapSize=st.mapSize,s.spotShadow[C]=Y,s.spotShadowMap[C]=ct,U++}C++}else if(k.isRectAreaLight){const q=n.get(k);q.color.copy(lt).multiplyScalar(dt),q.halfWidth.set(k.width*.5,0,0),q.halfHeight.set(0,k.height*.5,0),s.rectArea[y]=q,y++}else if(k.isPointLight){const q=n.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),q.distance=k.distance,q.decay=k.decay,k.castShadow){const st=k.shadow,Y=a.get(k);Y.shadowIntensity=st.intensity,Y.shadowBias=st.bias,Y.shadowNormalBias=st.normalBias,Y.shadowRadius=st.radius,Y.shadowMapSize=st.mapSize,Y.shadowCameraNear=st.camera.near,Y.shadowCameraFar=st.camera.far,s.pointShadow[A]=Y,s.pointShadowMap[A]=ct,s.pointShadowMatrix[A]=k.shadow.matrix,P++}s.point[A]=q,A++}else if(k.isHemisphereLight){const q=n.get(k);q.skyColor.copy(k.color).multiplyScalar(dt),q.groundColor.copy(k.groundColor).multiplyScalar(dt),s.hemi[S]=q,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_FLOAT_1,s.rectAreaLTC2=Ft.LTC_FLOAT_2):(s.rectAreaLTC1=Ft.LTC_HALF_1,s.rectAreaLTC2=Ft.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=x;const Z=s.hash;(Z.directionalLength!==M||Z.pointLength!==A||Z.spotLength!==C||Z.rectAreaLength!==y||Z.hemiLength!==S||Z.numDirectionalShadows!==z||Z.numPointShadows!==P||Z.numSpotShadows!==U||Z.numSpotMaps!==X||Z.numLightProbes!==L)&&(s.directional.length=M,s.spot.length=C,s.rectArea.length=y,s.point.length=A,s.hemi.length=S,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=z,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=U+X-F,s.spotLightMap.length=X,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=L,Z.directionalLength=M,Z.pointLength=A,Z.spotLength=C,Z.rectAreaLength=y,Z.hemiLength=S,Z.numDirectionalShadows=z,Z.numPointShadows=P,Z.numSpotShadows=U,Z.numSpotMaps=X,Z.numLightProbes=L,s.version=UR++)}function _(g,v){let p=0,x=0,M=0,A=0,C=0;const y=v.matrixWorldInverse;for(let S=0,z=g.length;S<z;S++){const P=g[S];if(P.isDirectionalLight){const U=s.directional[p];U.direction.setFromMatrixPosition(P.matrixWorld),u.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(y),p++}else if(P.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(y),U.direction.setFromMatrixPosition(P.matrixWorld),u.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(y),M++}else if(P.isRectAreaLight){const U=s.rectArea[A];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(y),d.identity(),f.copy(P.matrixWorld),f.premultiply(y),d.extractRotation(f),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),U.halfWidth.applyMatrix4(d),U.halfHeight.applyMatrix4(d),A++}else if(P.isPointLight){const U=s.point[x];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(y),x++}else if(P.isHemisphereLight){const U=s.hemi[C];U.direction.setFromMatrixPosition(P.matrixWorld),U.direction.transformDirection(y),C++}}}return{setup:h,setupView:_,state:s}}function nx(o){const n=new LR(o),a=[],s=[];function u(v){g.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function d(v){s.push(v)}function h(){n.setup(a)}function _(v){n.setupView(a,v)}const g={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:g,setupLights:h,setupLightsView:_,pushLight:f,pushShadow:d}}function OR(o){let n=new WeakMap;function a(u,f=0){const d=n.get(u);let h;return d===void 0?(h=new nx(o),n.set(u,[h])):f>=d.length?(h=new nx(o),d.push(h)):h=d[f],h}function s(){n=new WeakMap}return{get:a,dispose:s}}const zR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PR=`uniform sampler2D shadow_pass;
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
}`;function IR(o,n,a){let s=new wx;const u=new Xe,f=new Xe,d=new rn,h=new lT({depthPacking:aE}),_=new uT,g={},v=a.maxTextureSize,p={[Mr]:ri,[ri]:Mr,[oa]:oa},x=new ca({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:zR,fragmentShader:PR}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const A=new rs;A.setAttribute("position",new ua(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Wi(A,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ox;let S=this.type;this.render=function(F,L,Z){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;const w=o.getRenderTarget(),R=o.getActiveCubeFace(),k=o.getActiveMipmapLevel(),lt=o.state;lt.setBlending(yr),lt.buffers.depth.getReversed()===!0?lt.buffers.color.setClear(0,0,0,0):lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);const dt=S!==Da&&this.type===Da,ot=S===Da&&this.type!==Da;for(let ct=0,q=F.length;ct<q;ct++){const st=F[ct],Y=st.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;u.copy(Y.mapSize);const Mt=Y.getFrameExtents();if(u.multiply(Mt),f.copy(Y.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/Mt.x),u.x=f.x*Mt.x,Y.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/Mt.y),u.y=f.y*Mt.y,Y.mapSize.y=f.y)),Y.map===null||dt===!0||ot===!0){const Xt=this.type!==Da?{minFilter:vi,magFilter:vi}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Er(u.x,u.y,Xt),Y.map.texture.name=st.name+".shadowMap",Y.camera.updateProjectionMatrix()}o.setRenderTarget(Y.map),o.clear();const Tt=Y.getViewportCount();for(let Xt=0;Xt<Tt;Xt++){const ue=Y.getViewport(Xt);d.set(f.x*ue.x,f.y*ue.y,f.x*ue.z,f.y*ue.w),lt.viewport(d),Y.updateMatrices(st,Xt),s=Y.getFrustum(),U(L,Z,Y.camera,st,this.type)}Y.isPointLightShadow!==!0&&this.type===Da&&z(Y,Z),Y.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(w,R,k)};function z(F,L){const Z=n.update(C);x.defines.VSM_SAMPLES!==F.blurSamples&&(x.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Er(u.x,u.y)),x.uniforms.shadow_pass.value=F.map.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(L,null,Z,x,C,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(L,null,Z,M,C,null)}function P(F,L,Z,w){let R=null;const k=Z.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(k!==void 0)R=k;else if(R=Z.isPointLight===!0?_:h,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const lt=R.uuid,dt=L.uuid;let ot=g[lt];ot===void 0&&(ot={},g[lt]=ot);let ct=ot[dt];ct===void 0&&(ct=R.clone(),ot[dt]=ct,L.addEventListener("dispose",X)),R=ct}if(R.visible=L.visible,R.wireframe=L.wireframe,w===Da?R.side=L.shadowSide!==null?L.shadowSide:L.side:R.side=L.shadowSide!==null?L.shadowSide:p[L.side],R.alphaMap=L.alphaMap,R.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,R.map=L.map,R.clipShadows=L.clipShadows,R.clippingPlanes=L.clippingPlanes,R.clipIntersection=L.clipIntersection,R.displacementMap=L.displacementMap,R.displacementScale=L.displacementScale,R.displacementBias=L.displacementBias,R.wireframeLinewidth=L.wireframeLinewidth,R.linewidth=L.linewidth,Z.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const lt=o.properties.get(R);lt.light=Z}return R}function U(F,L,Z,w,R){if(F.visible===!1)return;if(F.layers.test(L.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&R===Da)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,F.matrixWorld);const dt=n.update(F),ot=F.material;if(Array.isArray(ot)){const ct=dt.groups;for(let q=0,st=ct.length;q<st;q++){const Y=ct[q],Mt=ot[Y.materialIndex];if(Mt&&Mt.visible){const Tt=P(F,Mt,w,R);F.onBeforeShadow(o,F,L,Z,dt,Tt,Y),o.renderBufferDirect(Z,null,dt,Tt,F,Y),F.onAfterShadow(o,F,L,Z,dt,Tt,Y)}}}else if(ot.visible){const ct=P(F,ot,w,R);F.onBeforeShadow(o,F,L,Z,dt,ct,null),o.renderBufferDirect(Z,null,dt,ct,F,null),F.onAfterShadow(o,F,L,Z,dt,ct,null)}}const lt=F.children;for(let dt=0,ot=lt.length;dt<ot;dt++)U(lt[dt],L,Z,w,R)}function X(F){F.target.removeEventListener("dispose",X);for(const Z in g){const w=g[Z],R=F.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}const BR={[Qh]:Jh,[$h]:np,[tp]:ip,[po]:ep,[Jh]:Qh,[np]:$h,[ip]:tp,[ep]:po};function FR(o,n){function a(){let H=!1;const wt=new rn;let Nt=null;const qt=new rn(0,0,0,0);return{setMask:function(yt){Nt!==yt&&!H&&(o.colorMask(yt,yt,yt,yt),Nt=yt)},setLocked:function(yt){H=yt},setClear:function(yt,xt,jt,Yt,Pe){Pe===!0&&(yt*=Yt,xt*=Yt,jt*=Yt),wt.set(yt,xt,jt,Yt),qt.equals(wt)===!1&&(o.clearColor(yt,xt,jt,Yt),qt.copy(wt))},reset:function(){H=!1,Nt=null,qt.set(-1,0,0,0)}}}function s(){let H=!1,wt=!1,Nt=null,qt=null,yt=null;return{setReversed:function(xt){if(wt!==xt){const jt=n.get("EXT_clip_control");xt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),wt=xt;const Yt=yt;yt=null,this.setClear(Yt)}},getReversed:function(){return wt},setTest:function(xt){xt?at(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(xt){Nt!==xt&&!H&&(o.depthMask(xt),Nt=xt)},setFunc:function(xt){if(wt&&(xt=BR[xt]),qt!==xt){switch(xt){case Qh:o.depthFunc(o.NEVER);break;case Jh:o.depthFunc(o.ALWAYS);break;case $h:o.depthFunc(o.LESS);break;case po:o.depthFunc(o.LEQUAL);break;case tp:o.depthFunc(o.EQUAL);break;case ep:o.depthFunc(o.GEQUAL);break;case np:o.depthFunc(o.GREATER);break;case ip:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}qt=xt}},setLocked:function(xt){H=xt},setClear:function(xt){yt!==xt&&(wt&&(xt=1-xt),o.clearDepth(xt),yt=xt)},reset:function(){H=!1,Nt=null,qt=null,yt=null,wt=!1}}}function u(){let H=!1,wt=null,Nt=null,qt=null,yt=null,xt=null,jt=null,Yt=null,Pe=null;return{setTest:function(ye){H||(ye?at(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(ye){wt!==ye&&!H&&(o.stencilMask(ye),wt=ye)},setFunc:function(ye,ee,fn){(Nt!==ye||qt!==ee||yt!==fn)&&(o.stencilFunc(ye,ee,fn),Nt=ye,qt=ee,yt=fn)},setOp:function(ye,ee,fn){(xt!==ye||jt!==ee||Yt!==fn)&&(o.stencilOp(ye,ee,fn),xt=ye,jt=ee,Yt=fn)},setLocked:function(ye){H=ye},setClear:function(ye){Pe!==ye&&(o.clearStencil(ye),Pe=ye)},reset:function(){H=!1,wt=null,Nt=null,qt=null,yt=null,xt=null,jt=null,Yt=null,Pe=null}}}const f=new a,d=new s,h=new u,_=new WeakMap,g=new WeakMap;let v={},p={},x=new WeakMap,M=[],A=null,C=!1,y=null,S=null,z=null,P=null,U=null,X=null,F=null,L=new Je(0,0,0),Z=0,w=!1,R=null,k=null,lt=null,dt=null,ot=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,st=0;const Y=o.getParameter(o.VERSION);Y.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=st>=1):Y.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=st>=2);let Mt=null,Tt={};const Xt=o.getParameter(o.SCISSOR_BOX),ue=o.getParameter(o.VIEWPORT),we=new rn().fromArray(Xt),I=new rn().fromArray(ue);function ft(H,wt,Nt,qt){const yt=new Uint8Array(4),xt=o.createTexture();o.bindTexture(H,xt),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let jt=0;jt<Nt;jt++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(wt,0,o.RGBA,1,1,qt,0,o.RGBA,o.UNSIGNED_BYTE,yt):o.texImage2D(wt+jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,yt);return xt}const $={};$[o.TEXTURE_2D]=ft(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=ft(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=ft(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=ft(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),at(o.DEPTH_TEST),d.setFunc(po),Kt(!1),zt(r0),at(o.CULL_FACE),ze(yr);function at(H){v[H]!==!0&&(o.enable(H),v[H]=!0)}function bt(H){v[H]!==!1&&(o.disable(H),v[H]=!1)}function Ot(H,wt){return p[H]!==wt?(o.bindFramebuffer(H,wt),p[H]=wt,H===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=wt),H===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=wt),!0):!1}function At(H,wt){let Nt=M,qt=!1;if(H){Nt=x.get(wt),Nt===void 0&&(Nt=[],x.set(wt,Nt));const yt=H.textures;if(Nt.length!==yt.length||Nt[0]!==o.COLOR_ATTACHMENT0){for(let xt=0,jt=yt.length;xt<jt;xt++)Nt[xt]=o.COLOR_ATTACHMENT0+xt;Nt.length=yt.length,qt=!0}}else Nt[0]!==o.BACK&&(Nt[0]=o.BACK,qt=!0);qt&&o.drawBuffers(Nt)}function St(H){return A!==H?(o.useProgram(H),A=H,!0):!1}const Ht={[ts]:o.FUNC_ADD,[DM]:o.FUNC_SUBTRACT,[UM]:o.FUNC_REVERSE_SUBTRACT};Ht[NM]=o.MIN,Ht[LM]=o.MAX;const O={[OM]:o.ZERO,[zM]:o.ONE,[PM]:o.SRC_COLOR,[jh]:o.SRC_ALPHA,[GM]:o.SRC_ALPHA_SATURATE,[HM]:o.DST_COLOR,[BM]:o.DST_ALPHA,[IM]:o.ONE_MINUS_SRC_COLOR,[Kh]:o.ONE_MINUS_SRC_ALPHA,[VM]:o.ONE_MINUS_DST_COLOR,[FM]:o.ONE_MINUS_DST_ALPHA,[XM]:o.CONSTANT_COLOR,[kM]:o.ONE_MINUS_CONSTANT_COLOR,[qM]:o.CONSTANT_ALPHA,[YM]:o.ONE_MINUS_CONSTANT_ALPHA};function ze(H,wt,Nt,qt,yt,xt,jt,Yt,Pe,ye){if(H===yr){C===!0&&(bt(o.BLEND),C=!1);return}if(C===!1&&(at(o.BLEND),C=!0),H!==wM){if(H!==y||ye!==w){if((S!==ts||U!==ts)&&(o.blendEquation(o.FUNC_ADD),S=ts,U=ts),ye)switch(H){case fo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case s0:o.blendFunc(o.ONE,o.ONE);break;case o0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case l0:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case fo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case s0:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case o0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case l0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}z=null,P=null,X=null,F=null,L.set(0,0,0),Z=0,y=H,w=ye}return}yt=yt||wt,xt=xt||Nt,jt=jt||qt,(wt!==S||yt!==U)&&(o.blendEquationSeparate(Ht[wt],Ht[yt]),S=wt,U=yt),(Nt!==z||qt!==P||xt!==X||jt!==F)&&(o.blendFuncSeparate(O[Nt],O[qt],O[xt],O[jt]),z=Nt,P=qt,X=xt,F=jt),(Yt.equals(L)===!1||Pe!==Z)&&(o.blendColor(Yt.r,Yt.g,Yt.b,Pe),L.copy(Yt),Z=Pe),y=H,w=!1}function ce(H,wt){H.side===oa?bt(o.CULL_FACE):at(o.CULL_FACE);let Nt=H.side===ri;wt&&(Nt=!Nt),Kt(Nt),H.blending===fo&&H.transparent===!1?ze(yr):ze(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),d.setFunc(H.depthFunc),d.setTest(H.depthTest),d.setMask(H.depthWrite),f.setMask(H.colorWrite);const qt=H.stencilWrite;h.setTest(qt),qt&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),J(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?at(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(H){R!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),R=H)}function zt(H){H!==AM?(at(o.CULL_FACE),H!==k&&(H===r0?o.cullFace(o.BACK):H===RM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),k=H}function te(H){H!==lt&&(q&&o.lineWidth(H),lt=H)}function J(H,wt,Nt){H?(at(o.POLYGON_OFFSET_FILL),(dt!==wt||ot!==Nt)&&(o.polygonOffset(wt,Nt),dt=wt,ot=Nt)):bt(o.POLYGON_OFFSET_FILL)}function de(H){H?at(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function ke(H){H===void 0&&(H=o.TEXTURE0+ct-1),Mt!==H&&(o.activeTexture(H),Mt=H)}function Ye(H,wt,Nt){Nt===void 0&&(Mt===null?Nt=o.TEXTURE0+ct-1:Nt=Mt);let qt=Tt[Nt];qt===void 0&&(qt={type:void 0,texture:void 0},Tt[Nt]=qt),(qt.type!==H||qt.texture!==wt)&&(Mt!==Nt&&(o.activeTexture(Nt),Mt=Nt),o.bindTexture(H,wt||$[H]),qt.type=H,qt.texture=wt)}function D(){const H=Tt[Mt];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{o.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{o.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{o.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ht(){try{o.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function kt(){try{o.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{o.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qt(){try{o.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{o.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Rt(){try{o.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Bt(H){we.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),we.copy(H))}function ae(H){I.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),I.copy(H))}function Zt(H,wt){let Nt=g.get(wt);Nt===void 0&&(Nt=new WeakMap,g.set(wt,Nt));let qt=Nt.get(H);qt===void 0&&(qt=o.getUniformBlockIndex(wt,H.name),Nt.set(H,qt))}function Pt(H,wt){const qt=g.get(wt).get(H);_.get(wt)!==qt&&(o.uniformBlockBinding(wt,qt,H.__bindingPointIndex),_.set(wt,qt))}function he(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},Mt=null,Tt={},p={},x=new WeakMap,M=[],A=null,C=!1,y=null,S=null,z=null,P=null,U=null,X=null,F=null,L=new Je(0,0,0),Z=0,w=!1,R=null,k=null,lt=null,dt=null,ot=null,we.set(0,0,o.canvas.width,o.canvas.height),I.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:at,disable:bt,bindFramebuffer:Ot,drawBuffers:At,useProgram:St,setBlending:ze,setMaterial:ce,setFlipSided:Kt,setCullFace:zt,setLineWidth:te,setPolygonOffset:J,setScissorTest:de,activeTexture:ke,bindTexture:Ye,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:nt,texImage2D:ie,texImage3D:Rt,updateUBOMapping:Zt,uniformBlockBinding:Pt,texStorage2D:Dt,texStorage3D:Qt,texSubImage2D:gt,texSubImage3D:Et,compressedTexSubImage2D:ht,compressedTexSubImage3D:kt,scissor:Bt,viewport:ae,reset:he}}function HR(o,n,a,s,u,f,d){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Xe,v=new WeakMap;let p;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(D,T){return M?new OffscreenCanvas(D,T):Fc("canvas")}function C(D,T,nt){let gt=1;const Et=Ye(D);if((Et.width>nt||Et.height>nt)&&(gt=nt/Math.max(Et.width,Et.height)),gt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ht=Math.floor(gt*Et.width),kt=Math.floor(gt*Et.height);p===void 0&&(p=A(ht,kt));const Dt=T?A(ht,kt):p;return Dt.width=ht,Dt.height=kt,Dt.getContext("2d").drawImage(D,0,0,ht,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+ht+"x"+kt+")."),Dt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),D;return D}function y(D){return D.generateMipmaps}function S(D){o.generateMipmap(D)}function z(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(D,T,nt,gt,Et=!1){if(D!==null){if(o[D]!==void 0)return o[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ht=T;if(T===o.RED&&(nt===o.FLOAT&&(ht=o.R32F),nt===o.HALF_FLOAT&&(ht=o.R16F),nt===o.UNSIGNED_BYTE&&(ht=o.R8)),T===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.R8UI),nt===o.UNSIGNED_SHORT&&(ht=o.R16UI),nt===o.UNSIGNED_INT&&(ht=o.R32UI),nt===o.BYTE&&(ht=o.R8I),nt===o.SHORT&&(ht=o.R16I),nt===o.INT&&(ht=o.R32I)),T===o.RG&&(nt===o.FLOAT&&(ht=o.RG32F),nt===o.HALF_FLOAT&&(ht=o.RG16F),nt===o.UNSIGNED_BYTE&&(ht=o.RG8)),T===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RG8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RG16UI),nt===o.UNSIGNED_INT&&(ht=o.RG32UI),nt===o.BYTE&&(ht=o.RG8I),nt===o.SHORT&&(ht=o.RG16I),nt===o.INT&&(ht=o.RG32I)),T===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),nt===o.UNSIGNED_INT&&(ht=o.RGB32UI),nt===o.BYTE&&(ht=o.RGB8I),nt===o.SHORT&&(ht=o.RGB16I),nt===o.INT&&(ht=o.RGB32I)),T===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),nt===o.UNSIGNED_INT&&(ht=o.RGBA32UI),nt===o.BYTE&&(ht=o.RGBA8I),nt===o.SHORT&&(ht=o.RGBA16I),nt===o.INT&&(ht=o.RGBA32I)),T===o.RGB&&(nt===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),nt===o.UNSIGNED_INT_10F_11F_11F_REV&&(ht=o.R11F_G11F_B10F)),T===o.RGBA){const kt=Et?Ic:Ve.getTransfer(gt);nt===o.FLOAT&&(ht=o.RGBA32F),nt===o.HALF_FLOAT&&(ht=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(ht=kt===Qe?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&n.get("EXT_color_buffer_float"),ht}function U(D,T){let nt;return D?T===null||T===as||T===wl?nt=o.DEPTH24_STENCIL8:T===La?nt=o.DEPTH32F_STENCIL8:T===Cl&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===as||T===wl?nt=o.DEPTH_COMPONENT24:T===La?nt=o.DEPTH_COMPONENT32F:T===Cl&&(nt=o.DEPTH_COMPONENT16),nt}function X(D,T){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==vi&&D.minFilter!==_i?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function F(D){const T=D.target;T.removeEventListener("dispose",F),Z(T),T.isVideoTexture&&v.delete(T)}function L(D){const T=D.target;T.removeEventListener("dispose",L),R(T)}function Z(D){const T=s.get(D);if(T.__webglInit===void 0)return;const nt=D.source,gt=x.get(nt);if(gt){const Et=gt[T.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&w(D),Object.keys(gt).length===0&&x.delete(nt)}s.remove(D)}function w(D){const T=s.get(D);o.deleteTexture(T.__webglTexture);const nt=D.source,gt=x.get(nt);delete gt[T.__cacheKey],d.memory.textures--}function R(D){const T=s.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),s.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Et=0;Et<T.__webglFramebuffer[gt].length;Et++)o.deleteFramebuffer(T.__webglFramebuffer[gt][Et]);else o.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)o.deleteFramebuffer(T.__webglFramebuffer[gt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const nt=D.textures;for(let gt=0,Et=nt.length;gt<Et;gt++){const ht=s.get(nt[gt]);ht.__webglTexture&&(o.deleteTexture(ht.__webglTexture),d.memory.textures--),s.remove(nt[gt])}s.remove(D)}let k=0;function lt(){k=0}function dt(){const D=k;return D>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+u.maxTextures),k+=1,D}function ot(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function ct(D,T){const nt=s.get(D);if(D.isVideoTexture&&de(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&nt.__version!==D.version){const gt=D.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(nt,D,T);return}}else D.isExternalTexture&&(nt.__webglTexture=D.sourceTexture?D.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+T)}function q(D,T){const nt=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&nt.__version!==D.version){$(nt,D,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+T)}function st(D,T){const nt=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&nt.__version!==D.version){$(nt,D,T);return}a.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+T)}function Y(D,T){const nt=s.get(D);if(D.version>0&&nt.__version!==D.version){at(nt,D,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+T)}const Mt={[sp]:o.REPEAT,[ns]:o.CLAMP_TO_EDGE,[op]:o.MIRRORED_REPEAT},Tt={[vi]:o.NEAREST,[nE]:o.NEAREST_MIPMAP_NEAREST,[lc]:o.NEAREST_MIPMAP_LINEAR,[_i]:o.LINEAR,[xh]:o.LINEAR_MIPMAP_NEAREST,[Sr]:o.LINEAR_MIPMAP_LINEAR},Xt={[oE]:o.NEVER,[hE]:o.ALWAYS,[lE]:o.LESS,[vx]:o.LEQUAL,[uE]:o.EQUAL,[dE]:o.GEQUAL,[cE]:o.GREATER,[fE]:o.NOTEQUAL};function ue(D,T){if(T.type===La&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===_i||T.magFilter===xh||T.magFilter===lc||T.magFilter===Sr||T.minFilter===_i||T.minFilter===xh||T.minFilter===lc||T.minFilter===Sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,Mt[T.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,Mt[T.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,Mt[T.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,Tt[T.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,Tt[T.minFilter]),T.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,Xt[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vi||T.minFilter!==lc&&T.minFilter!==Sr||T.type===La&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const nt=n.get("EXT_texture_filter_anisotropic");o.texParameterf(D,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function we(D,T){let nt=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",F));const gt=T.source;let Et=x.get(gt);Et===void 0&&(Et={},x.set(gt,Et));const ht=ot(T);if(ht!==D.__cacheKey){Et[ht]===void 0&&(Et[ht]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,nt=!0),Et[ht].usedTimes++;const kt=Et[D.__cacheKey];kt!==void 0&&(Et[D.__cacheKey].usedTimes--,kt.usedTimes===0&&w(T)),D.__cacheKey=ht,D.__webglTexture=Et[ht].texture}return nt}function I(D,T,nt){return Math.floor(Math.floor(D/nt)/T)}function ft(D,T,nt,gt){const ht=D.updateRanges;if(ht.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,nt,gt,T.data);else{ht.sort((Rt,Bt)=>Rt.start-Bt.start);let kt=0;for(let Rt=1;Rt<ht.length;Rt++){const Bt=ht[kt],ae=ht[Rt],Zt=Bt.start+Bt.count,Pt=I(ae.start,T.width,4),he=I(Bt.start,T.width,4);ae.start<=Zt+1&&Pt===he&&I(ae.start+ae.count-1,T.width,4)===Pt?Bt.count=Math.max(Bt.count,ae.start+ae.count-Bt.start):(++kt,ht[kt]=ae)}ht.length=kt+1;const Dt=o.getParameter(o.UNPACK_ROW_LENGTH),Qt=o.getParameter(o.UNPACK_SKIP_PIXELS),ie=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let Rt=0,Bt=ht.length;Rt<Bt;Rt++){const ae=ht[Rt],Zt=Math.floor(ae.start/4),Pt=Math.ceil(ae.count/4),he=Zt%T.width,H=Math.floor(Zt/T.width),wt=Pt,Nt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,he),o.pixelStorei(o.UNPACK_SKIP_ROWS,H),a.texSubImage2D(o.TEXTURE_2D,0,he,H,wt,Nt,nt,gt,T.data)}D.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Dt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Qt),o.pixelStorei(o.UNPACK_SKIP_ROWS,ie)}}function $(D,T,nt){let gt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=o.TEXTURE_3D);const Et=we(D,T),ht=T.source;a.bindTexture(gt,D.__webglTexture,o.TEXTURE0+nt);const kt=s.get(ht);if(ht.version!==kt.__version||Et===!0){a.activeTexture(o.TEXTURE0+nt);const Dt=Ve.getPrimaries(Ve.workingColorSpace),Qt=T.colorSpace===Na?null:Ve.getPrimaries(T.colorSpace),ie=T.colorSpace===Na||Dt===Qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Rt=C(T.image,!1,u.maxTextureSize);Rt=ke(T,Rt);const Bt=f.convert(T.format,T.colorSpace),ae=f.convert(T.type);let Zt=P(T.internalFormat,Bt,ae,T.colorSpace,T.isVideoTexture);ue(gt,T);let Pt;const he=T.mipmaps,H=T.isVideoTexture!==!0,wt=kt.__version===void 0||Et===!0,Nt=ht.dataReady,qt=X(T,Rt);if(T.isDepthTexture)Zt=U(T.format===Ul,T.type),wt&&(H?a.texStorage2D(o.TEXTURE_2D,1,Zt,Rt.width,Rt.height):a.texImage2D(o.TEXTURE_2D,0,Zt,Rt.width,Rt.height,0,Bt,ae,null));else if(T.isDataTexture)if(he.length>0){H&&wt&&a.texStorage2D(o.TEXTURE_2D,qt,Zt,he[0].width,he[0].height);for(let yt=0,xt=he.length;yt<xt;yt++)Pt=he[yt],H?Nt&&a.texSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,Bt,ae,Pt.data):a.texImage2D(o.TEXTURE_2D,yt,Zt,Pt.width,Pt.height,0,Bt,ae,Pt.data);T.generateMipmaps=!1}else H?(wt&&a.texStorage2D(o.TEXTURE_2D,qt,Zt,Rt.width,Rt.height),Nt&&ft(T,Rt,Bt,ae)):a.texImage2D(o.TEXTURE_2D,0,Zt,Rt.width,Rt.height,0,Bt,ae,Rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){H&&wt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,qt,Zt,he[0].width,he[0].height,Rt.depth);for(let yt=0,xt=he.length;yt<xt;yt++)if(Pt=he[yt],T.format!==Yi)if(Bt!==null)if(H){if(Nt)if(T.layerUpdates.size>0){const jt=N0(Pt.width,Pt.height,T.format,T.type);for(const Yt of T.layerUpdates){const Pe=Pt.data.subarray(Yt*jt/Pt.data.BYTES_PER_ELEMENT,(Yt+1)*jt/Pt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,Yt,Pt.width,Pt.height,1,Bt,Pe)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,Pt.width,Pt.height,Rt.depth,Bt,Pt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,yt,Zt,Pt.width,Pt.height,Rt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Nt&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,Pt.width,Pt.height,Rt.depth,Bt,ae,Pt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,yt,Zt,Pt.width,Pt.height,Rt.depth,0,Bt,ae,Pt.data)}else{H&&wt&&a.texStorage2D(o.TEXTURE_2D,qt,Zt,he[0].width,he[0].height);for(let yt=0,xt=he.length;yt<xt;yt++)Pt=he[yt],T.format!==Yi?Bt!==null?H?Nt&&a.compressedTexSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,Bt,Pt.data):a.compressedTexImage2D(o.TEXTURE_2D,yt,Zt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Nt&&a.texSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,Bt,ae,Pt.data):a.texImage2D(o.TEXTURE_2D,yt,Zt,Pt.width,Pt.height,0,Bt,ae,Pt.data)}else if(T.isDataArrayTexture)if(H){if(wt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,qt,Zt,Rt.width,Rt.height,Rt.depth),Nt)if(T.layerUpdates.size>0){const yt=N0(Rt.width,Rt.height,T.format,T.type);for(const xt of T.layerUpdates){const jt=Rt.data.subarray(xt*yt/Rt.data.BYTES_PER_ELEMENT,(xt+1)*yt/Rt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,Rt.width,Rt.height,1,Bt,ae,jt)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Bt,ae,Rt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,Rt.width,Rt.height,Rt.depth,0,Bt,ae,Rt.data);else if(T.isData3DTexture)H?(wt&&a.texStorage3D(o.TEXTURE_3D,qt,Zt,Rt.width,Rt.height,Rt.depth),Nt&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Bt,ae,Rt.data)):a.texImage3D(o.TEXTURE_3D,0,Zt,Rt.width,Rt.height,Rt.depth,0,Bt,ae,Rt.data);else if(T.isFramebufferTexture){if(wt)if(H)a.texStorage2D(o.TEXTURE_2D,qt,Zt,Rt.width,Rt.height);else{let yt=Rt.width,xt=Rt.height;for(let jt=0;jt<qt;jt++)a.texImage2D(o.TEXTURE_2D,jt,Zt,yt,xt,0,Bt,ae,null),yt>>=1,xt>>=1}}else if(he.length>0){if(H&&wt){const yt=Ye(he[0]);a.texStorage2D(o.TEXTURE_2D,qt,Zt,yt.width,yt.height)}for(let yt=0,xt=he.length;yt<xt;yt++)Pt=he[yt],H?Nt&&a.texSubImage2D(o.TEXTURE_2D,yt,0,0,Bt,ae,Pt):a.texImage2D(o.TEXTURE_2D,yt,Zt,Bt,ae,Pt);T.generateMipmaps=!1}else if(H){if(wt){const yt=Ye(Rt);a.texStorage2D(o.TEXTURE_2D,qt,Zt,yt.width,yt.height)}Nt&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Bt,ae,Rt)}else a.texImage2D(o.TEXTURE_2D,0,Zt,Bt,ae,Rt);y(T)&&S(gt),kt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function at(D,T,nt){if(T.image.length!==6)return;const gt=we(D,T),Et=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+nt);const ht=s.get(Et);if(Et.version!==ht.__version||gt===!0){a.activeTexture(o.TEXTURE0+nt);const kt=Ve.getPrimaries(Ve.workingColorSpace),Dt=T.colorSpace===Na?null:Ve.getPrimaries(T.colorSpace),Qt=T.colorSpace===Na||kt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);const ie=T.isCompressedTexture||T.image[0].isCompressedTexture,Rt=T.image[0]&&T.image[0].isDataTexture,Bt=[];for(let xt=0;xt<6;xt++)!ie&&!Rt?Bt[xt]=C(T.image[xt],!0,u.maxCubemapSize):Bt[xt]=Rt?T.image[xt].image:T.image[xt],Bt[xt]=ke(T,Bt[xt]);const ae=Bt[0],Zt=f.convert(T.format,T.colorSpace),Pt=f.convert(T.type),he=P(T.internalFormat,Zt,Pt,T.colorSpace),H=T.isVideoTexture!==!0,wt=ht.__version===void 0||gt===!0,Nt=Et.dataReady;let qt=X(T,ae);ue(o.TEXTURE_CUBE_MAP,T);let yt;if(ie){H&&wt&&a.texStorage2D(o.TEXTURE_CUBE_MAP,qt,he,ae.width,ae.height);for(let xt=0;xt<6;xt++){yt=Bt[xt].mipmaps;for(let jt=0;jt<yt.length;jt++){const Yt=yt[jt];T.format!==Yi?Zt!==null?H?Nt&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt,0,0,Yt.width,Yt.height,Zt,Yt.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt,he,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt,0,0,Yt.width,Yt.height,Zt,Pt,Yt.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt,he,Yt.width,Yt.height,0,Zt,Pt,Yt.data)}}}else{if(yt=T.mipmaps,H&&wt){yt.length>0&&qt++;const xt=Ye(Bt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,qt,he,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Rt){H?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Bt[xt].width,Bt[xt].height,Zt,Pt,Bt[xt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,he,Bt[xt].width,Bt[xt].height,0,Zt,Pt,Bt[xt].data);for(let jt=0;jt<yt.length;jt++){const Pe=yt[jt].image[xt].image;H?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt+1,0,0,Pe.width,Pe.height,Zt,Pt,Pe.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt+1,he,Pe.width,Pe.height,0,Zt,Pt,Pe.data)}}else{H?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Zt,Pt,Bt[xt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,he,Zt,Pt,Bt[xt]);for(let jt=0;jt<yt.length;jt++){const Yt=yt[jt];H?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt+1,0,0,Zt,Pt,Yt.image[xt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,jt+1,he,Zt,Pt,Yt.image[xt])}}}y(T)&&S(o.TEXTURE_CUBE_MAP),ht.__version=Et.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function bt(D,T,nt,gt,Et,ht){const kt=f.convert(nt.format,nt.colorSpace),Dt=f.convert(nt.type),Qt=P(nt.internalFormat,kt,Dt,nt.colorSpace),ie=s.get(T),Rt=s.get(nt);if(Rt.__renderTarget=T,!ie.__hasExternalTextures){const Bt=Math.max(1,T.width>>ht),ae=Math.max(1,T.height>>ht);Et===o.TEXTURE_3D||Et===o.TEXTURE_2D_ARRAY?a.texImage3D(Et,ht,Qt,Bt,ae,T.depth,0,kt,Dt,null):a.texImage2D(Et,ht,Qt,Bt,ae,0,kt,Dt,null)}a.bindFramebuffer(o.FRAMEBUFFER,D),J(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,Et,Rt.__webglTexture,0,te(T)):(Et===o.TEXTURE_2D||Et>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,Et,Rt.__webglTexture,ht),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ot(D,T,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,D),T.depthBuffer){const gt=T.depthTexture,Et=gt&&gt.isDepthTexture?gt.type:null,ht=U(T.stencilBuffer,Et),kt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=te(T);J(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,ht,T.width,T.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,ht,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ht,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,kt,o.RENDERBUFFER,D)}else{const gt=T.textures;for(let Et=0;Et<gt.length;Et++){const ht=gt[Et],kt=f.convert(ht.format,ht.colorSpace),Dt=f.convert(ht.type),Qt=P(ht.internalFormat,kt,Dt,ht.colorSpace),ie=te(T);nt&&J(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,Qt,T.width,T.height):J(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ie,Qt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Qt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function At(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(T.depthTexture);gt.__renderTarget=T,(!gt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ct(T.depthTexture,0);const Et=gt.__webglTexture,ht=te(T);if(T.depthTexture.format===Dl)J(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0);else if(T.depthTexture.format===Ul)J(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function St(D){const T=s.get(D),nt=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const gt=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){const Et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",Et)};gt.addEventListener("dispose",Et),T.__depthDisposeCallback=Et}T.__boundDepthTexture=gt}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");const gt=D.texture.mipmaps;gt&&gt.length>0?At(T.__webglFramebuffer[0],D):At(T.__webglFramebuffer,D)}else if(nt){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=o.createRenderbuffer(),Ot(T.__webglDepthbuffer[gt],D,!1);else{const Et=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,ht)}}else{const gt=D.texture.mipmaps;if(gt&&gt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Ot(T.__webglDepthbuffer,D,!1);else{const Et=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,ht)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ht(D,T,nt){const gt=s.get(D);T!==void 0&&bt(gt.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&St(D)}function O(D){const T=D.texture,nt=s.get(D),gt=s.get(T);D.addEventListener("dispose",L);const Et=D.textures,ht=D.isWebGLCubeRenderTarget===!0,kt=Et.length>1;if(kt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=T.version,d.memory.textures++),ht){nt.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer[Dt]=[];for(let Qt=0;Qt<T.mipmaps.length;Qt++)nt.__webglFramebuffer[Dt][Qt]=o.createFramebuffer()}else nt.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Dt=0;Dt<T.mipmaps.length;Dt++)nt.__webglFramebuffer[Dt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(kt)for(let Dt=0,Qt=Et.length;Dt<Qt;Dt++){const ie=s.get(Et[Dt]);ie.__webglTexture===void 0&&(ie.__webglTexture=o.createTexture(),d.memory.textures++)}if(D.samples>0&&J(D)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Et.length;Dt++){const Qt=Et[Dt];nt.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt]);const ie=f.convert(Qt.format,Qt.colorSpace),Rt=f.convert(Qt.type),Bt=P(Qt.internalFormat,ie,Rt,Qt.colorSpace,D.isXRRenderTarget===!0),ae=te(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,ae,Bt,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),Ot(nt.__webglDepthRenderbuffer,D,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ht){a.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),ue(o.TEXTURE_CUBE_MAP,T);for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Qt=0;Qt<T.mipmaps.length;Qt++)bt(nt.__webglFramebuffer[Dt][Qt],D,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Qt);else bt(nt.__webglFramebuffer[Dt],D,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);y(T)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(kt){for(let Dt=0,Qt=Et.length;Dt<Qt;Dt++){const ie=Et[Dt],Rt=s.get(ie);let Bt=o.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Bt=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Bt,Rt.__webglTexture),ue(Bt,ie),bt(nt.__webglFramebuffer,D,ie,o.COLOR_ATTACHMENT0+Dt,Bt,0),y(ie)&&S(Bt)}a.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Dt=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Dt,gt.__webglTexture),ue(Dt,T),T.mipmaps&&T.mipmaps.length>0)for(let Qt=0;Qt<T.mipmaps.length;Qt++)bt(nt.__webglFramebuffer[Qt],D,T,o.COLOR_ATTACHMENT0,Dt,Qt);else bt(nt.__webglFramebuffer,D,T,o.COLOR_ATTACHMENT0,Dt,0);y(T)&&S(Dt),a.unbindTexture()}D.depthBuffer&&St(D)}function ze(D){const T=D.textures;for(let nt=0,gt=T.length;nt<gt;nt++){const Et=T[nt];if(y(Et)){const ht=z(D),kt=s.get(Et).__webglTexture;a.bindTexture(ht,kt),S(ht),a.unbindTexture()}}}const ce=[],Kt=[];function zt(D){if(D.samples>0){if(J(D)===!1){const T=D.textures,nt=D.width,gt=D.height;let Et=o.COLOR_BUFFER_BIT;const ht=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,kt=s.get(D),Dt=T.length>1;if(Dt)for(let ie=0;ie<T.length;ie++)a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ie,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ie,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const Qt=D.texture.mipmaps;Qt&&Qt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let ie=0;ie<T.length;ie++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Et|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Et|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,kt.__webglColorRenderbuffer[ie]);const Rt=s.get(T[ie]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Rt,0)}o.blitFramebuffer(0,0,nt,gt,0,0,nt,gt,Et,o.NEAREST),_===!0&&(ce.length=0,Kt.length=0,ce.push(o.COLOR_ATTACHMENT0+ie),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ce.push(ht),Kt.push(ht),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Kt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ce))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let ie=0;ie<T.length;ie++){a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ie,o.RENDERBUFFER,kt.__webglColorRenderbuffer[ie]);const Rt=s.get(T[ie]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ie,o.TEXTURE_2D,Rt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&_){const T=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function te(D){return Math.min(u.maxSamples,D.samples)}function J(D){const T=s.get(D);return D.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function de(D){const T=d.render.frame;v.get(D)!==T&&(v.set(D,T),D.update())}function ke(D,T){const nt=D.colorSpace,gt=D.format,Et=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||nt!==_o&&nt!==Na&&(Ve.getTransfer(nt)===Qe?(gt!==Yi||Et!==Pa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),T}function Ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(g.width=D.naturalWidth||D.width,g.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(g.width=D.displayWidth,g.height=D.displayHeight):(g.width=D.width,g.height=D.height),g}this.allocateTextureUnit=dt,this.resetTextureUnits=lt,this.setTexture2D=ct,this.setTexture2DArray=q,this.setTexture3D=st,this.setTextureCube=Y,this.rebindTextures=Ht,this.setupRenderTarget=O,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=J}function VR(o,n){function a(s,u=Na){let f;const d=Ve.getTransfer(u);if(s===Pa)return o.UNSIGNED_BYTE;if(s===Vp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Gp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===dx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===hx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===cx)return o.BYTE;if(s===fx)return o.SHORT;if(s===Cl)return o.UNSIGNED_SHORT;if(s===Hp)return o.INT;if(s===as)return o.UNSIGNED_INT;if(s===La)return o.FLOAT;if(s===Ol)return o.HALF_FLOAT;if(s===px)return o.ALPHA;if(s===mx)return o.RGB;if(s===Yi)return o.RGBA;if(s===Dl)return o.DEPTH_COMPONENT;if(s===Ul)return o.DEPTH_STENCIL;if(s===gx)return o.RED;if(s===Xp)return o.RED_INTEGER;if(s===_x)return o.RG;if(s===kp)return o.RG_INTEGER;if(s===qp)return o.RGBA_INTEGER;if(s===Uc||s===Nc||s===Lc||s===Oc)if(d===Qe)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Uc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Lc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Oc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Uc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Lc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Oc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===lp||s===up||s===cp||s===fp)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===lp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===up)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===cp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===fp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===dp||s===hp||s===pp)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===dp||s===hp)return d===Qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===pp)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===mp||s===gp||s===_p||s===vp||s===xp||s===Sp||s===yp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===mp)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===gp)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===_p)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===vp)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===xp)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Sp)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===yp)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Mp)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ep)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Tp)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===bp)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ap)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Rp)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Cp)return d===Qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===wp||s===Dp||s===Up)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===wp)return d===Qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Dp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Up)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Np||s===Lp||s===Op||s===zp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===Np)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Lp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Op)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===zp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===wl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const GR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XR=`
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

}`;class kR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new Ux(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new ca({vertexShader:GR,fragmentShader:XR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Wi(new yo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qR extends xo{constructor(n,a){super();const s=this;let u=null,f=1,d=null,h="local-floor",_=1,g=null,v=null,p=null,x=null,M=null,A=null;const C=typeof XRWebGLBinding<"u",y=new kR,S={},z=a.getContextAttributes();let P=null,U=null;const X=[],F=[],L=new Xe;let Z=null;const w=new Ni;w.viewport=new rn;const R=new Ni;R.viewport=new rn;const k=[w,R],lt=new fT;let dt=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let at=X[$];return at===void 0&&(at=new Hh,X[$]=at),at.getTargetRaySpace()},this.getControllerGrip=function($){let at=X[$];return at===void 0&&(at=new Hh,X[$]=at),at.getGripSpace()},this.getHand=function($){let at=X[$];return at===void 0&&(at=new Hh,X[$]=at),at.getHandSpace()};function ct($){const at=F.indexOf($.inputSource);if(at===-1)return;const bt=X[at];bt!==void 0&&(bt.update($.inputSource,$.frame,g||d),bt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){u.removeEventListener("select",ct),u.removeEventListener("selectstart",ct),u.removeEventListener("selectend",ct),u.removeEventListener("squeeze",ct),u.removeEventListener("squeezestart",ct),u.removeEventListener("squeezeend",ct),u.removeEventListener("end",q),u.removeEventListener("inputsourceschange",st);for(let $=0;$<X.length;$++){const at=F[$];at!==null&&(F[$]=null,X[$].disconnect(at))}dt=null,ot=null,y.reset();for(const $ in S)delete S[$];n.setRenderTarget(P),M=null,x=null,p=null,u=null,U=null,ft.stop(),s.isPresenting=!1,n.setPixelRatio(Z),n.setSize(L.width,L.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){h=$,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function($){g=$},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return p===null&&C&&(p=new XRWebGLBinding(u,a)),p},this.getFrame=function(){return A},this.getSession=function(){return u},this.setSession=async function($){if(u=$,u!==null){if(P=n.getRenderTarget(),u.addEventListener("select",ct),u.addEventListener("selectstart",ct),u.addEventListener("selectend",ct),u.addEventListener("squeeze",ct),u.addEventListener("squeezestart",ct),u.addEventListener("squeezeend",ct),u.addEventListener("end",q),u.addEventListener("inputsourceschange",st),z.xrCompatible!==!0&&await a.makeXRCompatible(),Z=n.getPixelRatio(),n.getSize(L),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ot=null,At=null;z.depth&&(At=z.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,bt=z.stencil?Ul:Dl,Ot=z.stencil?wl:as);const St={colorFormat:a.RGBA8,depthFormat:At,scaleFactor:f};p=this.getBinding(),x=p.createProjectionLayer(St),u.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),U=new Er(x.textureWidth,x.textureHeight,{format:Yi,type:Pa,depthTexture:new Dx(x.textureWidth,x.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:z.stencil,colorSpace:n.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const bt={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,bt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new Er(M.framebufferWidth,M.framebufferHeight,{format:Yi,type:Pa,colorSpace:n.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(_),g=null,d=await u.requestReferenceSpace(h),ft.setContext(u),ft.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function st($){for(let at=0;at<$.removed.length;at++){const bt=$.removed[at],Ot=F.indexOf(bt);Ot>=0&&(F[Ot]=null,X[Ot].disconnect(bt))}for(let at=0;at<$.added.length;at++){const bt=$.added[at];let Ot=F.indexOf(bt);if(Ot===-1){for(let St=0;St<X.length;St++)if(St>=F.length){F.push(bt),Ot=St;break}else if(F[St]===null){F[St]=bt,Ot=St;break}if(Ot===-1)break}const At=X[Ot];At&&At.connect(bt)}}const Y=new ut,Mt=new ut;function Tt($,at,bt){Y.setFromMatrixPosition(at.matrixWorld),Mt.setFromMatrixPosition(bt.matrixWorld);const Ot=Y.distanceTo(Mt),At=at.projectionMatrix.elements,St=bt.projectionMatrix.elements,Ht=At[14]/(At[10]-1),O=At[14]/(At[10]+1),ze=(At[9]+1)/At[5],ce=(At[9]-1)/At[5],Kt=(At[8]-1)/At[0],zt=(St[8]+1)/St[0],te=Ht*Kt,J=Ht*zt,de=Ot/(-Kt+zt),ke=de*-Kt;if(at.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ke),$.translateZ(de),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),At[10]===-1)$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Ye=Ht+de,D=O+de,T=te-ke,nt=J+(Ot-ke),gt=ze*O/D*Ye,Et=ce*O/D*Ye;$.projectionMatrix.makePerspective(T,nt,gt,Et,Ye,D),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Xt($,at){at===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(at.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(u===null)return;let at=$.near,bt=$.far;y.texture!==null&&(y.depthNear>0&&(at=y.depthNear),y.depthFar>0&&(bt=y.depthFar)),lt.near=R.near=w.near=at,lt.far=R.far=w.far=bt,(dt!==lt.near||ot!==lt.far)&&(u.updateRenderState({depthNear:lt.near,depthFar:lt.far}),dt=lt.near,ot=lt.far),lt.layers.mask=$.layers.mask|6,w.layers.mask=lt.layers.mask&3,R.layers.mask=lt.layers.mask&5;const Ot=$.parent,At=lt.cameras;Xt(lt,Ot);for(let St=0;St<At.length;St++)Xt(At[St],Ot);At.length===2?Tt(lt,w,R):lt.projectionMatrix.copy(w.projectionMatrix),ue($,lt,Ot)};function ue($,at,bt){bt===null?$.matrix.copy(at.matrixWorld):($.matrix.copy(bt.matrixWorld),$.matrix.invert(),$.matrix.multiply(at.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Nl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(x===null&&M===null))return _},this.setFoveation=function($){_=$,x!==null&&(x.fixedFoveation=$),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(lt)},this.getCameraTexture=function($){return S[$]};let we=null;function I($,at){if(v=at.getViewerPose(g||d),A=at,v!==null){const bt=v.views;M!==null&&(n.setRenderTargetFramebuffer(U,M.framebuffer),n.setRenderTarget(U));let Ot=!1;bt.length!==lt.cameras.length&&(lt.cameras.length=0,Ot=!0);for(let O=0;O<bt.length;O++){const ze=bt[O];let ce=null;if(M!==null)ce=M.getViewport(ze);else{const zt=p.getViewSubImage(x,ze);ce=zt.viewport,O===0&&(n.setRenderTargetTextures(U,zt.colorTexture,zt.depthStencilTexture),n.setRenderTarget(U))}let Kt=k[O];Kt===void 0&&(Kt=new Ni,Kt.layers.enable(O),Kt.viewport=new rn,k[O]=Kt),Kt.matrix.fromArray(ze.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ze.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ce.x,ce.y,ce.width,ce.height),O===0&&(lt.matrix.copy(Kt.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),Ot===!0&&lt.cameras.push(Kt)}const At=u.enabledFeatures;if(At&&At.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&C){p=s.getBinding();const O=p.getDepthInformation(bt[0]);O&&O.isValid&&O.texture&&y.init(O,u.renderState)}if(At&&At.includes("camera-access")&&C){n.state.unbindTexture(),p=s.getBinding();for(let O=0;O<bt.length;O++){const ze=bt[O].camera;if(ze){let ce=S[ze];ce||(ce=new Ux,S[ze]=ce);const Kt=p.getCameraImage(ze);ce.sourceTexture=Kt}}}}for(let bt=0;bt<X.length;bt++){const Ot=F[bt],At=X[bt];Ot!==null&&At!==void 0&&At.update(Ot,at,g||d)}we&&we($,at),at.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:at}),A=null}const ft=new Nx;ft.setAnimationLoop(I),this.setAnimationLoop=function($){we=$},this.dispose=function(){}}}const Kr=new Ia,YR=new En;function WR(o,n){function a(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,Ax(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,z,P,U){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),p(y,S)):S.isMeshPhongMaterial?(f(y,S),v(y,S)):S.isMeshStandardMaterial?(f(y,S),x(y,S),S.isMeshPhysicalMaterial&&M(y,S,U)):S.isMeshMatcapMaterial?(f(y,S),A(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),C(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(d(y,S),S.isLineDashedMaterial&&h(y,S)):S.isPointsMaterial?_(y,S,z,P):S.isSpriteMaterial?g(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,a(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===ri&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,a(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===ri&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,a(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,a(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const z=n.get(S),P=z.envMap,U=z.envMapRotation;P&&(y.envMap.value=P,Kr.copy(U),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),y.envMapRotation.value.setFromMatrix4(YR.makeRotationFromEuler(Kr)),y.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,y.aoMapTransform))}function d(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform))}function h(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function _(y,S,z,P){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*z,y.scale.value=P*.5,S.map&&(y.map.value=S.map,a(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function g(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function p(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,z){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ri&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=z.texture,y.transmissionSamplerSize.value.set(z.width,z.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,y.specularIntensityMapTransform))}function A(y,S){S.matcap&&(y.matcap.value=S.matcap)}function C(y,S){const z=n.get(S).light;y.referencePosition.value.setFromMatrixPosition(z.matrixWorld),y.nearDistance.value=z.shadow.camera.near,y.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function ZR(o,n,a,s){let u={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function _(z,P){const U=P.program;s.uniformBlockBinding(z,U)}function g(z,P){let U=u[z.id];U===void 0&&(A(z),U=v(z),u[z.id]=U,z.addEventListener("dispose",y));const X=P.program;s.updateUBOMapping(z,X);const F=n.render.frame;f[z.id]!==F&&(x(z),f[z.id]=F)}function v(z){const P=p();z.__bindingPointIndex=P;const U=o.createBuffer(),X=z.__size,F=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,X,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,U),U}function p(){for(let z=0;z<h;z++)if(d.indexOf(z)===-1)return d.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(z){const P=u[z.id],U=z.uniforms,X=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let F=0,L=U.length;F<L;F++){const Z=Array.isArray(U[F])?U[F]:[U[F]];for(let w=0,R=Z.length;w<R;w++){const k=Z[w];if(M(k,F,w,X)===!0){const lt=k.__offset,dt=Array.isArray(k.value)?k.value:[k.value];let ot=0;for(let ct=0;ct<dt.length;ct++){const q=dt[ct],st=C(q);typeof q=="number"||typeof q=="boolean"?(k.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,lt+ot,k.__data)):q.isMatrix3?(k.__data[0]=q.elements[0],k.__data[1]=q.elements[1],k.__data[2]=q.elements[2],k.__data[3]=0,k.__data[4]=q.elements[3],k.__data[5]=q.elements[4],k.__data[6]=q.elements[5],k.__data[7]=0,k.__data[8]=q.elements[6],k.__data[9]=q.elements[7],k.__data[10]=q.elements[8],k.__data[11]=0):(q.toArray(k.__data,ot),ot+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,lt,k.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(z,P,U,X){const F=z.value,L=P+"_"+U;if(X[L]===void 0)return typeof F=="number"||typeof F=="boolean"?X[L]=F:X[L]=F.clone(),!0;{const Z=X[L];if(typeof F=="number"||typeof F=="boolean"){if(Z!==F)return X[L]=F,!0}else if(Z.equals(F)===!1)return Z.copy(F),!0}return!1}function A(z){const P=z.uniforms;let U=0;const X=16;for(let L=0,Z=P.length;L<Z;L++){const w=Array.isArray(P[L])?P[L]:[P[L]];for(let R=0,k=w.length;R<k;R++){const lt=w[R],dt=Array.isArray(lt.value)?lt.value:[lt.value];for(let ot=0,ct=dt.length;ot<ct;ot++){const q=dt[ot],st=C(q),Y=U%X,Mt=Y%st.boundary,Tt=Y+Mt;U+=Mt,Tt!==0&&X-Tt<st.storage&&(U+=X-Tt),lt.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=U,U+=st.storage}}}const F=U%X;return F>0&&(U+=X-F),z.__size=U,z.__cache={},this}function C(z){const P={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(P.boundary=4,P.storage=4):z.isVector2?(P.boundary=8,P.storage=8):z.isVector3||z.isColor?(P.boundary=16,P.storage=12):z.isVector4?(P.boundary=16,P.storage=16):z.isMatrix3?(P.boundary=48,P.storage=48):z.isMatrix4?(P.boundary=64,P.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),P}function y(z){const P=z.target;P.removeEventListener("dispose",y);const U=d.indexOf(P.__bindingPointIndex);d.splice(U,1),o.deleteBuffer(u[P.id]),delete u[P.id],delete f[P.id]}function S(){for(const z in u)o.deleteBuffer(u[z]);d=[],u={},f={}}return{bind:_,update:g,dispose:S}}class jR{constructor(n={}){const{canvas:a=DE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:_=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:x=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const A=new Uint32Array(4),C=new Int32Array(4);let y=null,S=null;const z=[],P=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let X=!1;this._outputColorSpace=Ui;let F=0,L=0,Z=null,w=-1,R=null;const k=new rn,lt=new rn;let dt=null;const ot=new Je(0);let ct=0,q=a.width,st=a.height,Y=1,Mt=null,Tt=null;const Xt=new rn(0,0,q,st),ue=new rn(0,0,q,st);let we=!1;const I=new wx;let ft=!1,$=!1;const at=new En,bt=new ut,Ot=new rn,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function Ht(){return Z===null?Y:1}let O=s;function ze(b,G){return a.getContext(b,G)}try{const b={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:_,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Fp}`),a.addEventListener("webglcontextlost",Nt,!1),a.addEventListener("webglcontextrestored",qt,!1),a.addEventListener("webglcontextcreationerror",yt,!1),O===null){const G="webgl2";if(O=ze(G,b),O===null)throw ze(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ce,Kt,zt,te,J,de,ke,Ye,D,T,nt,gt,Et,ht,kt,Dt,Qt,ie,Rt,Bt,ae,Zt,Pt,he;function H(){ce=new rA(O),ce.init(),Zt=new VR(O,ce),Kt=new Jb(O,ce,n,Zt),zt=new FR(O,ce),Kt.reversedDepthBuffer&&x&&zt.buffers.depth.setReversed(!0),te=new lA(O),J=new AR,de=new HR(O,ce,zt,J,Kt,Zt,te),ke=new tA(U),Ye=new aA(U),D=new pT(O),Pt=new Kb(O,D),T=new sA(O,D,te,Pt),nt=new cA(O,T,D,te),Rt=new uA(O,Kt,de),Dt=new $b(J),gt=new bR(U,ke,Ye,ce,Kt,Pt,Dt),Et=new WR(U,J),ht=new CR,kt=new OR(ce),ie=new jb(U,ke,Ye,zt,nt,M,_),Qt=new IR(U,nt,Kt),he=new ZR(O,te,Kt,zt),Bt=new Qb(O,ce,te),ae=new oA(O,ce,te),te.programs=gt.programs,U.capabilities=Kt,U.extensions=ce,U.properties=J,U.renderLists=ht,U.shadowMap=Qt,U.state=zt,U.info=te}H();const wt=new qR(U,O);this.xr=wt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=ce.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ce.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(b){b!==void 0&&(Y=b,this.setSize(q,st,!1))},this.getSize=function(b){return b.set(q,st)},this.setSize=function(b,G,Q=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,st=G,a.width=Math.floor(b*Y),a.height=Math.floor(G*Y),Q===!0&&(a.style.width=b+"px",a.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(q*Y,st*Y).floor()},this.setDrawingBufferSize=function(b,G,Q){q=b,st=G,Y=Q,a.width=Math.floor(b*Q),a.height=Math.floor(G*Q),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(k)},this.getViewport=function(b){return b.copy(Xt)},this.setViewport=function(b,G,Q,et){b.isVector4?Xt.set(b.x,b.y,b.z,b.w):Xt.set(b,G,Q,et),zt.viewport(k.copy(Xt).multiplyScalar(Y).round())},this.getScissor=function(b){return b.copy(ue)},this.setScissor=function(b,G,Q,et){b.isVector4?ue.set(b.x,b.y,b.z,b.w):ue.set(b,G,Q,et),zt.scissor(lt.copy(ue).multiplyScalar(Y).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(b){zt.setScissorTest(we=b)},this.setOpaqueSort=function(b){Mt=b},this.setTransparentSort=function(b){Tt=b},this.getClearColor=function(b){return b.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,Q=!0){let et=0;if(b){let B=!1;if(Z!==null){const mt=Z.texture.format;B=mt===qp||mt===kp||mt===Xp}if(B){const mt=Z.texture.type,Ct=mt===Pa||mt===as||mt===Cl||mt===wl||mt===Vp||mt===Gp,Lt=ie.getClearColor(),Ut=ie.getClearAlpha(),Gt=Lt.r,$t=Lt.g,se=Lt.b;Ct?(A[0]=Gt,A[1]=$t,A[2]=se,A[3]=Ut,O.clearBufferuiv(O.COLOR,0,A)):(C[0]=Gt,C[1]=$t,C[2]=se,C[3]=Ut,O.clearBufferiv(O.COLOR,0,C))}else et|=O.COLOR_BUFFER_BIT}G&&(et|=O.DEPTH_BUFFER_BIT),Q&&(et|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Nt,!1),a.removeEventListener("webglcontextrestored",qt,!1),a.removeEventListener("webglcontextcreationerror",yt,!1),ie.dispose(),ht.dispose(),kt.dispose(),J.dispose(),ke.dispose(),Ye.dispose(),nt.dispose(),Pt.dispose(),he.dispose(),gt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",fn),wt.removeEventListener("sessionend",mn),si.stop()};function Nt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;const b=te.autoReset,G=Qt.enabled,Q=Qt.autoUpdate,et=Qt.needsUpdate,B=Qt.type;H(),te.autoReset=b,Qt.enabled=G,Qt.autoUpdate=Q,Qt.needsUpdate=et,Qt.type=B}function yt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function xt(b){const G=b.target;G.removeEventListener("dispose",xt),jt(G)}function jt(b){Yt(b),J.remove(b)}function Yt(b){const G=J.get(b).programs;G!==void 0&&(G.forEach(function(Q){gt.releaseProgram(Q)}),b.isShaderMaterial&&gt.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,Q,et,B,mt){G===null&&(G=At);const Ct=B.isMesh&&B.matrixWorld.determinant()<0,Lt=Tr(b,G,Q,et,B);zt.setMaterial(et,Ct);let Ut=Q.index,Gt=1;if(et.wireframe===!0){if(Ut=T.getWireframeAttribute(Q),Ut===void 0)return;Gt=2}const $t=Q.drawRange,se=Q.attributes.position;let ge=$t.start*Gt,Ie=($t.start+$t.count)*Gt;mt!==null&&(ge=Math.max(ge,mt.start*Gt),Ie=Math.min(Ie,(mt.start+mt.count)*Gt)),Ut!==null?(ge=Math.max(ge,0),Ie=Math.min(Ie,Ut.count)):se!=null&&(ge=Math.max(ge,0),Ie=Math.min(Ie,se.count));const $e=Ie-ge;if($e<0||$e===1/0)return;Pt.setup(B,et,Lt,Q,Ut);let He,Le=Bt;if(Ut!==null&&(He=D.get(Ut),Le=ae,Le.setIndex(He)),B.isMesh)et.wireframe===!0?(zt.setLineWidth(et.wireframeLinewidth*Ht()),Le.setMode(O.LINES)):Le.setMode(O.TRIANGLES);else if(B.isLine){let re=et.linewidth;re===void 0&&(re=1),zt.setLineWidth(re*Ht()),B.isLineSegments?Le.setMode(O.LINES):B.isLineLoop?Le.setMode(O.LINE_LOOP):Le.setMode(O.LINE_STRIP)}else B.isPoints?Le.setMode(O.POINTS):B.isSprite&&Le.setMode(O.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ll("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Le.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Le.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const re=B._multiDrawStarts,Be=B._multiDrawCounts,_e=B._multiDrawCount,ln=Ut?D.get(Ut).bytesPerElement:1,Nn=J.get(et).currentProgram.getUniforms();for(let Ae=0;Ae<_e;Ae++)Nn.setValue(O,"_gl_DrawID",Ae),Le.render(re[Ae]/ln,Be[Ae])}else if(B.isInstancedMesh)Le.renderInstances(ge,$e,B.count);else if(Q.isInstancedBufferGeometry){const re=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Be=Math.min(Q.instanceCount,re);Le.renderInstances(ge,$e,Be)}else Le.render(ge,$e)};function Pe(b,G,Q){b.transparent===!0&&b.side===oa&&b.forceSinglePass===!1?(b.side=ri,b.needsUpdate=!0,Fn(b,G,Q),b.side=Mr,b.needsUpdate=!0,Fn(b,G,Q),b.side=oa):Fn(b,G,Q)}this.compile=function(b,G,Q=null){Q===null&&(Q=b),S=kt.get(Q),S.init(G),P.push(S),Q.traverseVisible(function(B){B.isLight&&B.layers.test(G.layers)&&(S.pushLight(B),B.castShadow&&S.pushShadow(B))}),b!==Q&&b.traverseVisible(function(B){B.isLight&&B.layers.test(G.layers)&&(S.pushLight(B),B.castShadow&&S.pushShadow(B))}),S.setupLights();const et=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const mt=B.material;if(mt)if(Array.isArray(mt))for(let Ct=0;Ct<mt.length;Ct++){const Lt=mt[Ct];Pe(Lt,Q,B),et.add(Lt)}else Pe(mt,Q,B),et.add(mt)}),S=P.pop(),et},this.compileAsync=function(b,G,Q=null){const et=this.compile(b,G,Q);return new Promise(B=>{function mt(){if(et.forEach(function(Ct){J.get(Ct).currentProgram.isReady()&&et.delete(Ct)}),et.size===0){B(b);return}setTimeout(mt,10)}ce.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ye=null;function ee(b){ye&&ye(b)}function fn(){si.stop()}function mn(){si.start()}const si=new Nx;si.setAnimationLoop(ee),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(b){ye=b,wt.setAnimationLoop(b),b===null?si.stop():si.start()},wt.addEventListener("sessionstart",fn),wt.addEventListener("sessionend",mn),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(G),G=wt.getCamera()),b.isScene===!0&&b.onBeforeRender(U,b,G,Z),S=kt.get(b,P.length),S.init(G),P.push(S),at.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),I.setFromProjectionMatrix(at,la,G.reversedDepth),$=this.localClippingEnabled,ft=Dt.init(this.clippingPlanes,$),y=ht.get(b,z.length),y.init(),z.push(y),wt.enabled===!0&&wt.isPresenting===!0){const mt=U.xr.getDepthSensingMesh();mt!==null&&Ba(mt,G,-1/0,U.sortObjects)}Ba(b,G,0,U.sortObjects),y.finish(),U.sortObjects===!0&&y.sort(Mt,Tt),St=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,St&&ie.addToRenderList(y,b),this.info.render.frame++,ft===!0&&Dt.beginShadows();const Q=S.state.shadowsArray;Qt.render(Q,b,G),ft===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=y.opaque,B=y.transmissive;if(S.setupLights(),G.isArrayCamera){const mt=G.cameras;if(B.length>0)for(let Ct=0,Lt=mt.length;Ct<Lt;Ct++){const Ut=mt[Ct];Qn(et,B,b,Ut)}St&&ie.render(b);for(let Ct=0,Lt=mt.length;Ct<Lt;Ct++){const Ut=mt[Ct];ss(y,b,Ut,Ut.viewport)}}else B.length>0&&Qn(et,B,b,G),St&&ie.render(b),ss(y,b,G);Z!==null&&L===0&&(de.updateMultisampleRenderTarget(Z),de.updateRenderTargetMipmap(Z)),b.isScene===!0&&b.onAfterRender(U,b,G),Pt.resetDefaultState(),w=-1,R=null,P.pop(),P.length>0?(S=P[P.length-1],ft===!0&&Dt.setGlobalState(U.clippingPlanes,S.state.camera)):S=null,z.pop(),z.length>0?y=z[z.length-1]:y=null};function Ba(b,G,Q,et){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||I.intersectsSprite(b)){et&&Ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(at);const Ct=nt.update(b),Lt=b.material;Lt.visible&&y.push(b,Ct,Lt,Q,Ot.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||I.intersectsObject(b))){const Ct=nt.update(b),Lt=b.material;if(et&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ot.copy(b.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ot.copy(Ct.boundingSphere.center)),Ot.applyMatrix4(b.matrixWorld).applyMatrix4(at)),Array.isArray(Lt)){const Ut=Ct.groups;for(let Gt=0,$t=Ut.length;Gt<$t;Gt++){const se=Ut[Gt],ge=Lt[se.materialIndex];ge&&ge.visible&&y.push(b,Ct,ge,Q,Ot.z,se)}}else Lt.visible&&y.push(b,Ct,Lt,Q,Ot.z,null)}}const mt=b.children;for(let Ct=0,Lt=mt.length;Ct<Lt;Ct++)Ba(mt[Ct],G,Q,et)}function ss(b,G,Q,et){const B=b.opaque,mt=b.transmissive,Ct=b.transparent;S.setupLightsView(Q),ft===!0&&Dt.setGlobalState(U.clippingPlanes,Q),et&&zt.viewport(k.copy(et)),B.length>0&&oi(B,G,Q),mt.length>0&&oi(mt,G,Q),Ct.length>0&&oi(Ct,G,Q),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function Qn(b,G,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[et.id]===void 0&&(S.state.transmissionRenderTarget[et.id]=new Er(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Ol:Pa,minFilter:Sr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));const mt=S.state.transmissionRenderTarget[et.id],Ct=et.viewport||k;mt.setSize(Ct.z*U.transmissionResolutionScale,Ct.w*U.transmissionResolutionScale);const Lt=U.getRenderTarget(),Ut=U.getActiveCubeFace(),Gt=U.getActiveMipmapLevel();U.setRenderTarget(mt),U.getClearColor(ot),ct=U.getClearAlpha(),ct<1&&U.setClearColor(16777215,.5),U.clear(),St&&ie.render(Q);const $t=U.toneMapping;U.toneMapping=Oa;const se=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),S.setupLightsView(et),ft===!0&&Dt.setGlobalState(U.clippingPlanes,et),oi(b,Q,et),de.updateMultisampleRenderTarget(mt),de.updateRenderTargetMipmap(mt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Ie=0,$e=G.length;Ie<$e;Ie++){const He=G[Ie],Le=He.object,re=He.geometry,Be=He.material,_e=He.group;if(Be.side===oa&&Le.layers.test(et.layers)){const ln=Be.side;Be.side=ri,Be.needsUpdate=!0,Si(Le,Q,et,re,Be,_e),Be.side=ln,Be.needsUpdate=!0,ge=!0}}ge===!0&&(de.updateMultisampleRenderTarget(mt),de.updateRenderTargetMipmap(mt))}U.setRenderTarget(Lt,Ut,Gt),U.setClearColor(ot,ct),se!==void 0&&(et.viewport=se),U.toneMapping=$t}function oi(b,G,Q){const et=G.isScene===!0?G.overrideMaterial:null;for(let B=0,mt=b.length;B<mt;B++){const Ct=b[B],Lt=Ct.object,Ut=Ct.geometry,Gt=Ct.group;let $t=Ct.material;$t.allowOverride===!0&&et!==null&&($t=et),Lt.layers.test(Q.layers)&&Si(Lt,G,Q,Ut,$t,Gt)}}function Si(b,G,Q,et,B,mt){b.onBeforeRender(U,G,Q,et,B,mt),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(U,G,Q,et,b,mt),B.transparent===!0&&B.side===oa&&B.forceSinglePass===!1?(B.side=ri,B.needsUpdate=!0,U.renderBufferDirect(Q,G,et,B,b,mt),B.side=Mr,B.needsUpdate=!0,U.renderBufferDirect(Q,G,et,B,b,mt),B.side=oa):U.renderBufferDirect(Q,G,et,B,b,mt),b.onAfterRender(U,G,Q,et,B,mt)}function Fn(b,G,Q){G.isScene!==!0&&(G=At);const et=J.get(b),B=S.state.lights,mt=S.state.shadowsArray,Ct=B.state.version,Lt=gt.getParameters(b,B.state,mt,G,Q),Ut=gt.getProgramCacheKey(Lt);let Gt=et.programs;et.environment=b.isMeshStandardMaterial?G.environment:null,et.fog=G.fog,et.envMap=(b.isMeshStandardMaterial?Ye:ke).get(b.envMap||et.environment),et.envMapRotation=et.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Gt===void 0&&(b.addEventListener("dispose",xt),Gt=new Map,et.programs=Gt);let $t=Gt.get(Ut);if($t!==void 0){if(et.currentProgram===$t&&et.lightsStateVersion===Ct)return Li(b,Lt),$t}else Lt.uniforms=gt.getUniforms(b),b.onBeforeCompile(Lt,U),$t=gt.acquireProgram(Lt,Ut),Gt.set(Ut,$t),et.uniforms=Lt.uniforms;const se=et.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(se.clippingPlanes=Dt.uniform),Li(b,Lt),et.needsLights=Vt(b),et.lightsStateVersion=Ct,et.needsLights&&(se.ambientLightColor.value=B.state.ambient,se.lightProbe.value=B.state.probe,se.directionalLights.value=B.state.directional,se.directionalLightShadows.value=B.state.directionalShadow,se.spotLights.value=B.state.spot,se.spotLightShadows.value=B.state.spotShadow,se.rectAreaLights.value=B.state.rectArea,se.ltc_1.value=B.state.rectAreaLTC1,se.ltc_2.value=B.state.rectAreaLTC2,se.pointLights.value=B.state.point,se.pointLightShadows.value=B.state.pointShadow,se.hemisphereLights.value=B.state.hemi,se.directionalShadowMap.value=B.state.directionalShadowMap,se.directionalShadowMatrix.value=B.state.directionalShadowMatrix,se.spotShadowMap.value=B.state.spotShadowMap,se.spotLightMatrix.value=B.state.spotLightMatrix,se.spotLightMap.value=B.state.spotLightMap,se.pointShadowMap.value=B.state.pointShadowMap,se.pointShadowMatrix.value=B.state.pointShadowMatrix),et.currentProgram=$t,et.uniformsList=null,$t}function Zi(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=zc.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Li(b,G){const Q=J.get(b);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function Tr(b,G,Q,et,B){G.isScene!==!0&&(G=At),de.resetTextureUnits();const mt=G.fog,Ct=et.isMeshStandardMaterial?G.environment:null,Lt=Z===null?U.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:_o,Ut=(et.isMeshStandardMaterial?Ye:ke).get(et.envMap||Ct),Gt=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,$t=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),se=!!Q.morphAttributes.position,ge=!!Q.morphAttributes.normal,Ie=!!Q.morphAttributes.color;let $e=Oa;et.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&($e=U.toneMapping);const He=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Le=He!==void 0?He.length:0,re=J.get(et),Be=S.state.lights;if(ft===!0&&($===!0||b!==R)){const on=b===R&&et.id===w;Dt.setState(et,b,on)}let _e=!1;et.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Be.state.version||re.outputColorSpace!==Lt||B.isBatchedMesh&&re.batching===!1||!B.isBatchedMesh&&re.batching===!0||B.isBatchedMesh&&re.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&re.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&re.instancing===!1||!B.isInstancedMesh&&re.instancing===!0||B.isSkinnedMesh&&re.skinning===!1||!B.isSkinnedMesh&&re.skinning===!0||B.isInstancedMesh&&re.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&re.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&re.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&re.instancingMorph===!1&&B.morphTexture!==null||re.envMap!==Ut||et.fog===!0&&re.fog!==mt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==Dt.numPlanes||re.numIntersection!==Dt.numIntersection)||re.vertexAlphas!==Gt||re.vertexTangents!==$t||re.morphTargets!==se||re.morphNormals!==ge||re.morphColors!==Ie||re.toneMapping!==$e||re.morphTargetsCount!==Le)&&(_e=!0):(_e=!0,re.__version=et.version);let ln=re.currentProgram;_e===!0&&(ln=Fn(et,G,B));let Nn=!1,Ae=!1,yi=!1;const me=ln.getUniforms(),Oe=re.uniforms;if(zt.useProgram(ln.program)&&(Nn=!0,Ae=!0,yi=!0),et.id!==w&&(w=et.id,Ae=!0),Nn||R!==b){zt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),me.setValue(O,"projectionMatrix",b.projectionMatrix),me.setValue(O,"viewMatrix",b.matrixWorldInverse);const un=me.map.cameraPosition;un!==void 0&&un.setValue(O,bt.setFromMatrixPosition(b.matrixWorld)),Kt.logarithmicDepthBuffer&&me.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&me.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),R!==b&&(R=b,Ae=!0,yi=!0)}if(B.isSkinnedMesh){me.setOptional(O,B,"bindMatrix"),me.setOptional(O,B,"bindMatrixInverse");const on=B.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),me.setValue(O,"boneTexture",on.boneTexture,de))}B.isBatchedMesh&&(me.setOptional(O,B,"batchingTexture"),me.setValue(O,"batchingTexture",B._matricesTexture,de),me.setOptional(O,B,"batchingIdTexture"),me.setValue(O,"batchingIdTexture",B._indirectTexture,de),me.setOptional(O,B,"batchingColorTexture"),B._colorsTexture!==null&&me.setValue(O,"batchingColorTexture",B._colorsTexture,de));const Ee=Q.morphAttributes;if((Ee.position!==void 0||Ee.normal!==void 0||Ee.color!==void 0)&&Rt.update(B,Q,ln),(Ae||re.receiveShadow!==B.receiveShadow)&&(re.receiveShadow=B.receiveShadow,me.setValue(O,"receiveShadow",B.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Oe.envMap.value=Ut,Oe.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&G.environment!==null&&(Oe.envMapIntensity.value=G.environmentIntensity),Ae&&(me.setValue(O,"toneMappingExposure",U.toneMappingExposure),re.needsLights&&pt(Oe,yi),mt&&et.fog===!0&&Et.refreshFogUniforms(Oe,mt),Et.refreshMaterialUniforms(Oe,et,Y,st,S.state.transmissionRenderTarget[b.id]),zc.upload(O,Zi(re),Oe,de)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(zc.upload(O,Zi(re),Oe,de),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&me.setValue(O,"center",B.center),me.setValue(O,"modelViewMatrix",B.modelViewMatrix),me.setValue(O,"normalMatrix",B.normalMatrix),me.setValue(O,"modelMatrix",B.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const on=et.uniformsGroups;for(let un=0,Fa=on.length;un<Fa;un++){const Hn=on[un];he.update(Hn,ln),he.bind(Hn,ln)}}return ln}function pt(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function Vt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(b,G,Q){const et=J.get(b);et.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),J.get(b.texture).__webglTexture=G,J.get(b.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:Q,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){const Q=J.get(b);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0};const Jt=O.createFramebuffer();this.setRenderTarget=function(b,G=0,Q=0){Z=b,F=G,L=Q;let et=!0,B=null,mt=!1,Ct=!1;if(b){const Ut=J.get(b);if(Ut.__useDefaultFramebuffer!==void 0)zt.bindFramebuffer(O.FRAMEBUFFER,null),et=!1;else if(Ut.__webglFramebuffer===void 0)de.setupRenderTarget(b);else if(Ut.__hasExternalTextures)de.rebindTextures(b,J.get(b.texture).__webglTexture,J.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const se=b.depthTexture;if(Ut.__boundDepthTexture!==se){if(se!==null&&J.has(se)&&(b.width!==se.image.width||b.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(b)}}const Gt=b.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Ct=!0);const $t=J.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($t[G])?B=$t[G][Q]:B=$t[G],mt=!0):b.samples>0&&de.useMultisampledRTT(b)===!1?B=J.get(b).__webglMultisampledFramebuffer:Array.isArray($t)?B=$t[Q]:B=$t,k.copy(b.viewport),lt.copy(b.scissor),dt=b.scissorTest}else k.copy(Xt).multiplyScalar(Y).floor(),lt.copy(ue).multiplyScalar(Y).floor(),dt=we;if(Q!==0&&(B=Jt),zt.bindFramebuffer(O.FRAMEBUFFER,B)&&et&&zt.drawBuffers(b,B),zt.viewport(k),zt.scissor(lt),zt.setScissorTest(dt),mt){const Ut=J.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ut.__webglTexture,Q)}else if(Ct){const Ut=G;for(let Gt=0;Gt<b.textures.length;Gt++){const $t=J.get(b.textures[Gt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Gt,$t.__webglTexture,Q,Ut)}}else if(b!==null&&Q!==0){const Ut=J.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ut.__webglTexture,Q)}w=-1},this.readRenderTargetPixels=function(b,G,Q,et,B,mt,Ct,Lt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=J.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ut=Ut[Ct]),Ut){zt.bindFramebuffer(O.FRAMEBUFFER,Ut);try{const Gt=b.textures[Lt],$t=Gt.format,se=Gt.type;if(!Kt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-et&&Q>=0&&Q<=b.height-B&&(b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Lt),O.readPixels(G,Q,et,B,Zt.convert($t),Zt.convert(se),mt))}finally{const Gt=Z!==null?J.get(Z).__webglFramebuffer:null;zt.bindFramebuffer(O.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(b,G,Q,et,B,mt,Ct,Lt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=J.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ut=Ut[Ct]),Ut)if(G>=0&&G<=b.width-et&&Q>=0&&Q<=b.height-B){zt.bindFramebuffer(O.FRAMEBUFFER,Ut);const Gt=b.textures[Lt],$t=Gt.format,se=Gt.type;if(!Kt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ge),O.bufferData(O.PIXEL_PACK_BUFFER,mt.byteLength,O.STREAM_READ),b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Lt),O.readPixels(G,Q,et,B,Zt.convert($t),Zt.convert(se),0);const Ie=Z!==null?J.get(Z).__webglFramebuffer:null;zt.bindFramebuffer(O.FRAMEBUFFER,Ie);const $e=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await UE(O,$e,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ge),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,mt),O.deleteBuffer(ge),O.deleteSync($e),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,Q=0){const et=Math.pow(2,-Q),B=Math.floor(b.image.width*et),mt=Math.floor(b.image.height*et),Ct=G!==null?G.x:0,Lt=G!==null?G.y:0;de.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Ct,Lt,B,mt),zt.unbindTexture()};const le=O.createFramebuffer(),sn=O.createFramebuffer();this.copyTextureToTexture=function(b,G,Q=null,et=null,B=0,mt=null){mt===null&&(B!==0?(Ll("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=B,B=0):mt=0);let Ct,Lt,Ut,Gt,$t,se,ge,Ie,$e;const He=b.isCompressedTexture?b.mipmaps[mt]:b.image;if(Q!==null)Ct=Q.max.x-Q.min.x,Lt=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,Gt=Q.min.x,$t=Q.min.y,se=Q.isBox3?Q.min.z:0;else{const Ee=Math.pow(2,-B);Ct=Math.floor(He.width*Ee),Lt=Math.floor(He.height*Ee),b.isDataArrayTexture?Ut=He.depth:b.isData3DTexture?Ut=Math.floor(He.depth*Ee):Ut=1,Gt=0,$t=0,se=0}et!==null?(ge=et.x,Ie=et.y,$e=et.z):(ge=0,Ie=0,$e=0);const Le=Zt.convert(G.format),re=Zt.convert(G.type);let Be;G.isData3DTexture?(de.setTexture3D(G,0),Be=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(de.setTexture2DArray(G,0),Be=O.TEXTURE_2D_ARRAY):(de.setTexture2D(G,0),Be=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);const _e=O.getParameter(O.UNPACK_ROW_LENGTH),ln=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Nn=O.getParameter(O.UNPACK_SKIP_PIXELS),Ae=O.getParameter(O.UNPACK_SKIP_ROWS),yi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,He.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,He.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Gt),O.pixelStorei(O.UNPACK_SKIP_ROWS,$t),O.pixelStorei(O.UNPACK_SKIP_IMAGES,se);const me=b.isDataArrayTexture||b.isData3DTexture,Oe=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){const Ee=J.get(b),on=J.get(G),un=J.get(Ee.__renderTarget),Fa=J.get(on.__renderTarget);zt.bindFramebuffer(O.READ_FRAMEBUFFER,un.__webglFramebuffer),zt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Fa.__webglFramebuffer);for(let Hn=0;Hn<Ut;Hn++)me&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,J.get(b).__webglTexture,B,se+Hn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,J.get(G).__webglTexture,mt,$e+Hn)),O.blitFramebuffer(Gt,$t,Ct,Lt,ge,Ie,Ct,Lt,O.DEPTH_BUFFER_BIT,O.NEAREST);zt.bindFramebuffer(O.READ_FRAMEBUFFER,null),zt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||J.has(b)){const Ee=J.get(b),on=J.get(G);zt.bindFramebuffer(O.READ_FRAMEBUFFER,le),zt.bindFramebuffer(O.DRAW_FRAMEBUFFER,sn);for(let un=0;un<Ut;un++)me?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ee.__webglTexture,B,se+un):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ee.__webglTexture,B),Oe?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,on.__webglTexture,mt,$e+un):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,on.__webglTexture,mt),B!==0?O.blitFramebuffer(Gt,$t,Ct,Lt,ge,Ie,Ct,Lt,O.COLOR_BUFFER_BIT,O.NEAREST):Oe?O.copyTexSubImage3D(Be,mt,ge,Ie,$e+un,Gt,$t,Ct,Lt):O.copyTexSubImage2D(Be,mt,ge,Ie,Gt,$t,Ct,Lt);zt.bindFramebuffer(O.READ_FRAMEBUFFER,null),zt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Oe?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Be,mt,ge,Ie,$e,Ct,Lt,Ut,Le,re,He.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(Be,mt,ge,Ie,$e,Ct,Lt,Ut,Le,He.data):O.texSubImage3D(Be,mt,ge,Ie,$e,Ct,Lt,Ut,Le,re,He):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,mt,ge,Ie,Ct,Lt,Le,re,He.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,mt,ge,Ie,He.width,He.height,Le,He.data):O.texSubImage2D(O.TEXTURE_2D,mt,ge,Ie,Ct,Lt,Le,re,He);O.pixelStorei(O.UNPACK_ROW_LENGTH,_e),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ln),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Nn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ae),O.pixelStorei(O.UNPACK_SKIP_IMAGES,yi),mt===0&&G.generateMipmaps&&O.generateMipmap(Be),zt.unbindTexture()},this.initRenderTarget=function(b){J.get(b).__webglFramebuffer===void 0&&de.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?de.setTextureCube(b,0):b.isData3DTexture?de.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?de.setTexture2DArray(b,0):de.setTexture2D(b,0),zt.unbindTexture()},this.resetState=function(){F=0,L=0,Z=null,zt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return la}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(n),a.unpackColorSpace=Ve._getUnpackColorSpace()}}const KR=`
  varying vec2 vUv;
  uniform vec4 region;
  void main() {
    vUv = uv;
    gl_Position = vec4(region.xy + position.xy * region.zw, 0., 1.);
  }
`,QR=`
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
`;function JR(o,n,a){const u=()=>new Er(256,256,{depthBuffer:!1}),f=u(),d=u(),h=n.clone(),_=new ut,g=new Xe,v=new yo(2,2);function p(y,S){const z=new ca({vertexShader:KR,fragmentShader:QR,depthWrite:!1,depthTest:!1,transparent:S,premultipliedAlpha:!0,uniforms:{source:{value:y.texture},stepUV:{value:new Xe},region:{value:new rn(0,0,1,1)}}}),P=new Wi(v,z);return P.frustumCulled=!1,P}const x=p(f,!1),M=p(d,!0),A=[];function C(y,S){if(S<.045){o.render(y,n);return}const{x:z,y:P}=g;_.setFromMatrixPosition(y.matrixWorld).applyMatrix4(n.matrixWorldInverse);const X=.5*P*n.projectionMatrix.elements[5]/-_.z*Math.max(y.scale.x,y.scale.y*.64)*4.25;_.applyMatrix4(n.projectionMatrix);const F=(_.x+1)*z/2-X/2,L=(1-_.y)*P/2-X/2;if(F>=z||L>=P||F+X<0||L+X<0)return;h.setViewOffset(z,P,F,L,X,X),o.setRenderTarget(f),o.clear(),o.render(y,h);const Z=S/256;x.material.uniforms.stepUV.value.set(Z,0),o.setRenderTarget(d),o.render(x,n),M.material.uniforms.stepUV.value.set(0,Z),M.material.uniforms.region.value.set(_.x,_.y,X/z,X/P),o.setRenderTarget(null),o.render(M,n)}return{render(y){o.getSize(g),n.updateMatrixWorld(),h.position.copy(n.position),h.quaternion.copy(n.quaternion),a.updateMatrixWorld(!0),A.length=0;for(const z of y)z.material.uniforms.uOpacity.value>.001&&A.push(z);A.sort((z,P)=>z.renderOrder-P.renderOrder);const S=o.autoClear;o.autoClear=!1;try{o.clear();for(const z of A)C(z,z.userData.defocus)}finally{o.setRenderTarget(null),o.autoClear=S}},dispose(){f.dispose(),d.dispose(),v.dispose(),x.material.dispose(),M.material.dispose()}}}const $R="_stage_1fe86_1",tC="_canvasHost_1fe86_12",eC="_bottomFade_1fe86_30",nC="_fallbackStrip_1fe86_45",iC="_fallbackCard_1fe86_56",aC="_badge_1fe86_73",rC="_light_1fe86_109",sC="_counter_1fe86_119",oC="_rail_1fe86_119",Ua={stage:$R,canvasHost:tC,bottomFade:eC,fallbackStrip:nC,fallbackCard:iC,badge:aC,light:rC,counter:sC,rail:oC},Zh=o=>String(o).padStart(2,"0");function lC({works:o,current:n,select:a}){return an.jsxs(an.Fragment,{children:[!1,an.jsxs("div",{className:Ua.counter,"aria-label":`第 ${n+1} 件，共 ${o.length} 件作品`,children:[an.jsx("span",{children:Zh(n+1)},n),an.jsx("i",{"aria-hidden":"true",children:"/"}),Zh(o.length)]}),o.length>1&&an.jsx("nav",{"aria-label":"切换作品",className:Ua.rail,children:o.map((s,u)=>an.jsx("button",{"aria-current":u===n?"true":void 0,title:s.title,"aria-label":Zh(u+1)+" "+s.title,onClick:()=>a(u)},s.id))})]})}function ix(o){const n=document.createElement("canvas");n.width=32,n.height=18;const a=n.getContext("2d");a.drawImage(o,0,0,32,18);const s=a.getImageData(0,0,32,18).data,u=Array.from({length:12},()=>[0,0,0,0]);for(let v=0;v<s.length;v+=4){const p=s[v],x=s[v+1],M=s[v+2],A=Math.max(p,x,M),C=A-Math.min(p,x,M);if(C<12||A<34||s[v+3]<140)continue;const y=A===p?(x-M)/C:A===x?2+(M-p)/C:4+(p-x)/C,S=u[(Math.round(y*2)+12)%12],z=C*(C/A);S[0]+=z*p,S[1]+=z*x,S[2]+=z*M,S[3]+=z}const[f,d,h,_]=u.sort((v,p)=>p[3]-v[3])[0];if(!_)return"rgb(142 151 165)";const g=Math.max(f,d,h);return"rgb("+[f,d,h].map(v=>Math.round(255*v/g)).join(" ")+")"}const Ix=[{id:"work-01",title:"作品 01",imageUrl:"/images/work-01.webp"},{id:"work-02",title:"作品 02",imageUrl:"/images/work-02.webp"},{id:"work-03",title:"作品 03",imageUrl:"/images/work-03.webp"},{id:"work-04",title:"作品 04",imageUrl:"/images/work-04.webp"},{id:"work-05",title:"作品 05",imageUrl:"/images/work-05.webp"},{id:"work-06",title:"作品 06",imageUrl:"/images/work-06.webp"},{id:"work-07",title:"作品 07",imageUrl:"/images/work-07.webp"},{id:"work-08",title:"作品 08",imageUrl:"/images/work-08.webp"},{id:"work-09",title:"作品 09",imageUrl:"/images/work-09.webp"},{id:"work-10",title:"作品 10",imageUrl:"/images/work-10.webp"},{id:"work-11",title:"作品 11",imageUrl:"/images/work-11.webp"},{id:"work-12",title:"作品 12",imageUrl:"/images/work-12.webp"}],Rl=2.64,Tl=Rl*694/1180,wc=Rl/Tl,uC=`
  uniform float uCurve;
  uniform float uAxis;
  uniform float uVelocity;
  uniform float uBendDir;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float nx = (uv.x - 0.5) * 2.0;
    float ny = (uv.y - 0.5) * 2.0;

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
`,cC=`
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
    if (mask <= 0.001) discard;

    if (uHasTexture < 0.5) discard;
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
`,Pc=new Map,yl=new Map;let Qr=0;function fC(o){if(Pc.has(o))return Promise.resolve(Pc.get(o));if(yl.has(o))return yl.get(o);const n=new Promise(a=>{const s=new Image;s.crossOrigin="anonymous",s.decoding="async";const u=()=>{o.startsWith("blob:")||Pc.set(o,s),yl.delete(o),a(s)};s.onload=()=>{typeof s.decode=="function"?s.decode().then(u,u):u()},s.onerror=()=>{yl.delete(o),a(null)},s.src=o});return yl.set(o,n),n}function ax(o){const n=(o||[]).filter(s=>s==null?void 0:s.imageUrl);if(n.length===0)return[];if(n.length>=10)return n;const a=[];for(let s=0;s<Math.ceil(12/n.length)*n.length;s+=1){const u=n[s%n.length];a.push({...u,id:`${u.id||s}-${s}`})}return a}function dC(o){const n=o.findIndex(s=>s.portrait);if(n<=0){const s=ax(o);return{items:s,count:s.length,split:-1}}const a=o.slice();for(const[s,u]of[[0,n],[n,o.length]]){const f=ax(o.slice(s,u));f.forEach((d,h)=>{const _={...d,workIndex:s+h%(u-s),offset:h,cycle:f.length};h<u-s?a[s+h]=_:a.push(_)})}return{items:a,count:o.length,split:n}}function hC(o,n,a,s){if(!o||!n||!a)return 0;const u=Math.min(.26,.25*n/Math.max(1,o)),f=Math.min(s,o/n),d=(o-f*u/2)/(n-u/2),h=Math.min(1,a/u),_=u*(h-h**3+.5*h**4);return d*a-(d-f)*_}function Dc(o,n){let a=(o%n+n)%n;return a>n/2&&(a-=n),a}function pC(o){var a;const n=(a=window.matchMedia)==null?void 0:a.call(window,"(prefers-reduced-motion: reduce)");return n?(n.addEventListener("change",o),()=>n.removeEventListener("change",o)):()=>{}}function mC(){var o,n;return!!((n=(o=window.matchMedia)==null?void 0:o.call(window,"(prefers-reduced-motion: reduce)"))!=null&&n.matches)}function gC({items:o=Ix,entrance:n,appearance:a,autoRotateSpeed:s=.22,radiusX:u=3.25,radiusZ:f=2.4,verticalStep:d=.74,angleStep:h=1.06,cornerRadius:_=.065,showBottomFade:g=!0,backgroundOnly:v=!1,onCardClick:p}){const{items:x,count:M,split:A}=_n.useMemo(()=>dC(o),[o]),C=_n.useSyncExternalStore(pC,mC,()=>!1),[y,S]=_n.useState(!1),[z,P]=_n.useState(!1),U=!C&&!z,X=_n.useRef(null),F=_n.useRef(null),L=_n.useMemo(()=>{const ot=new URLSearchParams(location.search);if(ot.get("section")==="posters")return o.findIndex(Y=>Y.portrait);const ct=ot.get("work");if(!ct)return-1;const q=Y=>(Y==null?void 0:Y.imageUrl.split("/").pop())===ct,st=Number(ot.get("item"));return q(o[st])?st:o.findIndex(q)},[o]),[Z,w]=_n.useState(Math.max(0,L)),R=_n.useRef(!1),k=_n.useRef(null),lt=_n.useRef(null),dt=_n.useRef(p);return _n.useEffect(()=>{dt.current=p},[p]),_n.useEffect(()=>{var Li,Tr;if(!U){L>=0&&((Tr=(Li=X.current)==null?void 0:Li.querySelectorAll("[data-work]")[L])==null||Tr.scrollIntoView({block:"nearest",inline:"center"}));return}const ot=lt.current,ct=X.current;if(!ot||!ct||x.length===0)return;let q;try{q=new jR({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{queueMicrotask(()=>P(!0));return}q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),q.setClearColor(0,0),q.toneMapping=Oa,ot.appendChild(q.domElement);const st=new nT,Y=new Ni(42,1,.1,100);Y.position.set(0,0,8.2);const Mt=new Ml;st.add(Mt);const Tt=JR(q,Y,Mt),Xt=new yo(Rl,Tl,32,20),ue=new iT(new Uint8Array([0,0,0,0]),1,1);ue.needsUpdate=!0;const we=Math.min(4,q.capabilities.getMaxAnisotropy()),I=[ue];let ft=!1;const $=new Map,at=new Map,bt=(pt,Vt,Jt)=>{if(at.has(Jt)){pt.uniforms.uTexture.value=at.get(Jt),pt.uniforms.uHasTexture.value=1;const G=pt.uniforms.uTexture.value.userData.bounds;pt.uniforms.uBounds.value=G,pt.uniforms.uTexAspect.value=Vt.naturalWidth*G.z/(Vt.naturalHeight*G.w);return}$.has(Jt)||$.set(Jt,ix(Vt));const le=new Un(Vt);le.colorSpace=Na,le.premultiplyAlpha=!0,le.minFilter=Sr,le.magFilter=_i,le.anisotropy=we,le.needsUpdate=!0,le.userData.bounds=pt.uniforms.uPlaneAspect.value<1?new rn(...sx(Vt)):new rn(0,0,1,1),pt.uniforms.uBounds.value=le.userData.bounds,at.set(Jt,le),I.push(le);const sn=Vt.naturalWidth||Vt.width,b=Vt.naturalHeight||Vt.height;sn&&b&&(pt.uniforms.uTexAspect.value=sn*le.userData.bounds.z/(b*le.userData.bounds.w)),pt.uniforms.uTexture.value=le,pt.uniforms.uHasTexture.value=1},Ot=new Map,At=x.some(pt=>pt.video||pt.portrait);At&&(Qr=0);const St=x.map((pt,Vt)=>{const Jt=new ca({vertexShader:uC,fragmentShader:cC,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:oa,uniforms:{uTexture:{value:ue},uHasTexture:{value:0},uBounds:{value:new rn(0,0,1,1)},uNextBounds:{value:new rn(0,0,1,1)},uNext:{value:ue},uNextAspect:{value:wc},uMix:{value:0},uTexAspect:{value:wc},uPlaneAspect:{value:pt.portrait?pt.aspect:wc},uCurve:{value:.24},uAxis:{value:0},uVelocity:{value:0},uBendDir:{value:1},uOpacity:{value:0},uBrightness:{value:1},uBlur:{value:0},uCornerRadius:{value:pt.portrait?_*pt.aspect:_}}}),le=new Wi(Xt,Jt),sn=Pc.get(pt.imageUrl);if(pt.video){let b=Ot.get(pt.imageUrl);if(!b){const G=document.createElement("video");G.muted=G.playsInline=!0,G.loop=!1,G.preload=Vt>0&&pt.cover?"none":"auto";const Q=new oT(G);I.push(Q),b={v:G,texture:Q,cards:[]},Ot.set(pt.imageUrl,b);const et=mt=>{if(!(ft||b.cover)){$.set(pt.imageUrl,ix(mt)),b.cover=new Un(mt),b.cover.premultiplyAlpha=!0,b.cover.needsUpdate=!0,I.push(b.cover),b.aspect=mt.width/mt.height;for(const Ct of b.cards)Ct.userData.ready=!0,Ct!==Yt&&mn(Ct)}},B=()=>{if(ft||b.cover||!G.videoWidth)return;const mt=document.createElement("canvas");mt.width=G.videoWidth,mt.height=G.videoHeight,mt.getContext("2d").drawImage(G,0,0),et(mt)};if(pt.cover){const mt=new Image;mt.onload=()=>et(mt),mt.onerror=()=>G.readyState>=2?B():G.addEventListener("loadeddata",B,{once:!0}),mt.src=pt.cover}else G.addEventListener("loadeddata",B,{once:!0});G.src=pt.imageUrl}b.cards.push(le),le.userData={index:Vt,reveal:0,ready:!1,entry:b}}else sn?(bt(Jt,sn,pt.imageUrl),le.userData={index:Vt,reveal:1,ready:!0}):(le.userData={index:Vt,reveal:0,ready:!1},fC(pt.imageUrl).then(b=>{ft||!b||(bt(Jt,b,pt.imageUrl),le.userData.ready=!0)}));return Mt.add(le),le}),Ht=M,O=new dT,ze=k.current,ce=new ut,Kt=new Xe(99,99);L>=0&&(Qr=L,R.current=!0);let zt=!1;At&&(n==null?void 0:n.current.startIndex)!=null&&(Qr=n.current.startIndex,delete n.current.startIndex,zt=Qr>0,R.current=zt);const te=.115,J={progress:v?0:Qr-(zt?.885:L>=0?te:0),target:v?0:Qr,velocity:0,autoResumeAt:0,dragging:!1,dragMoved:!1,pointerId:null,lastX:0,lastY:0,mouseX:0,mouseY:0,camX:0,camY:0,hoveredIndex:-1,inView:!0,disposed:!1,lastScrollY:window.scrollY},de=()=>{const pt=Math.max(1,ot.clientWidth),Vt=Math.max(1,ot.clientHeight);q.setSize(pt,Vt,!1),Y.aspect=pt/Vt,Y.position.z=Math.max(8.2,6.22/Y.aspect),Y.updateProjectionMatrix()};de();const ke=new ResizeObserver(de);ke.observe(ot);const Ye=new IntersectionObserver(pt=>{J.inView=pt.some(Vt=>Vt.isIntersecting)},{threshold:.02});Ye.observe(ct);const D=(pt=2400)=>{J.autoResumeAt=performance.now()+pt},T=pt=>{ee!=null&&ee.swap||(J.target=Math.round(J.target)+pt,D(2600))},nt=(pt,Vt)=>{const Jt=ot.getBoundingClientRect();if(Jt.width<=0||Jt.height<=0)return-1;Kt.x=(pt-Jt.left)/Jt.width*2-1,Kt.y=-((Vt-Jt.top)/Jt.height)*2+1,O.setFromCamera(Kt,Y);const sn=O.intersectObjects(St,!1).find(b=>b.object.material.uniforms.uOpacity.value>.035);return sn?sn.object.userData.index:-1},gt=pt=>{if(!(ee!=null&&ee.swap)&&!(pt.button!==0&&pt.pointerType==="mouse")){J.dragging=!0,J.dragMoved=!1,J.pointerId=pt.pointerId,J.lastX=pt.clientX,J.lastY=pt.clientY,S(!0),D(3600);try{ot.setPointerCapture(pt.pointerId)}catch{}}},Et=pt=>{const Vt=ot.getBoundingClientRect();if(Vt.width>0&&Vt.height>0&&(J.mouseX=((pt.clientX-Vt.left)/Vt.width-.5)*2,J.mouseY=((pt.clientY-Vt.top)/Vt.height-.5)*2),J.dragging&&J.pointerId===pt.pointerId){const Jt=pt.clientX-J.lastX,le=pt.clientY-J.lastY;J.lastX=pt.clientX,J.lastY=pt.clientY,Math.abs(Jt)+Math.abs(le)>3&&(J.dragMoved=!0);const b=x[yt(Math.round(J.progress))].portrait?-le*.0055+Jt*.002:-Jt*.0052+le*.0024;J.target+=b,D(3200);return}pt.pointerType==="mouse"&&(J.hoveredIndex=nt(pt.clientX,pt.clientY))},ht=pt=>{var Jt;if(!J.dragging||J.pointerId!==pt.pointerId)return;const Vt=J.dragMoved;J.dragging=!1,J.pointerId=null,S(!1);try{ot.releasePointerCapture(pt.pointerId)}catch{}if(!Vt){const le=nt(pt.clientX,pt.clientY);if(le>=0){const sn=Dc((x[le].workIndex??le)-J.progress,Ht);Math.abs(sn)>.28?(A>=0?(Jt=F.current)==null||Jt.call(F,x[le].workIndex):J.target=J.progress+sn,D(2600)):typeof dt.current=="function"&&dt.current(x[le],le)}}},kt=()=>{Kt.set(99,99),J.mouseX=0,J.mouseY=0,J.hoveredIndex=-1},Dt=pt=>{if(At){const Vt=Math.abs(pt.deltaY)>Math.abs(pt.deltaX)?pt.deltaY:pt.deltaX;performance.now()>=oi&&Math.abs(Vt)>2&&T(Math.sign(Vt)),oi=performance.now()+180;return}Math.abs(pt.deltaX)>Math.abs(pt.deltaY)&&Math.abs(pt.deltaX)>3&&(pt.preventDefault(),J.target+=pt.deltaX*.0038,D(2200))},Qt=()=>{const pt=window.scrollY,Vt=pt-J.lastScrollY;J.lastScrollY=pt,J.inView&&!J.dragging&&Math.abs(Vt)<220&&(J.target+=Vt*.0022)},ie=pt=>{var Vt,Jt;!J.inView||document.querySelector("dialog[open]")||(Jt=(Vt=pt.target)==null?void 0:Vt.closest)!=null&&Jt.call(Vt,"input, textarea, select, [contenteditable]")||(pt.key==="ArrowRight"||pt.key==="ArrowDown"?T(1):(pt.key==="ArrowLeft"||pt.key==="ArrowUp")&&T(-1))};v||(ot.addEventListener("pointerdown",gt),ot.addEventListener("pointermove",Et),ot.addEventListener("pointerup",ht),ot.addEventListener("pointercancel",ht),ot.addEventListener("pointerleave",kt),ot.addEventListener("wheel",Dt,{passive:!1}),window.addEventListener("scroll",Qt,{passive:!0}),window.addEventListener("keydown",ie));let Rt=0,Bt=performance.now();const ae=n==null?void 0:n.current;let Zt=(ae==null?void 0:ae.settings)||EM,Pt=0,he=R.current?1:0,H=null,wt=-1,Nt=null,qt=null;const yt=pt=>(pt%Ht+Ht)%Ht,xt=new ut,jt=pt=>{Y.position.x=J.camX,Y.position.y=J.camY,Y.lookAt(0,0,-.45);const{light:Vt,blur:Jt,size:le,opacity:sn=a0.opacity}=(a==null?void 0:a.current)||a0;Vt!==qt&&(ct.style.setProperty("--light-strength",Vt/100),qt=Vt);const b=le/100,G=1-ai.smoothstep(Y.aspect,.78,1.05),Q=Math.round(J.progress),et=yt(Q),B=ee!=null&&ee.swap?ee:null,mt=B?B.from:J.progress,Ct=yt(Math.round(mt)),Lt=!!x[Ct].portrait,Ut=Lt?-1:1,Gt=(B==null?void 0:B.mix)??0,$t=Lt?1-Gt:Gt,se=$t*Math.PI/2,ge=Math.cos(se),Ie=Math.sin(se);xt.set(-Ie,ge,0);const $e=Math.min(1.6,Math.abs(J.velocity)),He=Ct-(Lt?A:0),Le=Lt?0:A,re=Lt?A:Ht-A,Be=Ut*(Math.round(mt)-mt);let _e=Be;if(B){const me=B.elapsed/B.duration,Oe=s*B.duration*me*(1-me)*(Lt?1-me:-me);_e=ai.lerp(Be,-Ut*te,Gt)*(1-.78*Math.sin(Math.PI*Gt))+Oe}for(let me=0;me<St.length;me+=1){const Oe=St[me],Ee=Oe.material.uniforms;if(Oe.userData.ready&&Oe.userData.reveal<1&&(Oe.userData.reveal=pt>0?Math.min(1,Oe.userData.reveal+pt*5.2):1),!!x[me].portrait!==Lt){Ee.uOpacity.value=0;continue}const on=A<0?Dc(me-Ct,Ht):Dc(x[me].offset-He,x[me].cycle),un=Ut*on+_e+Ut*Pt,Fa=B?Le+((yt(B.slot)-Le-on)%re+re)%re:me,Hn=St[Fa].material.uniforms;Ee.uMix.value=B&&Hn.uHasTexture.value?ai.smoothstep(Gt,.1,.9):0,Ee.uNext.value=Hn.uTexture.value,Ee.uNextAspect.value=Hn.uTexAspect.value,Ee.uNextBounds.value=Hn.uBounds.value;const Bl=Math.abs(un),be=un*h,Oi=Math.exp(-(un*un)*.9),os=un*d+Math.sign(un)*(1-Oi)*.24,Ha=ai.smoothstep(Bl,.22,3.05),zi=G*Math.max(0,b-1)*3.4*Oi**6,kn=ai.lerp(u,3.38+G*.69,$t),Eo=Math.sin(be)*kn*(1-zi),Fl=os*(1+$t*(.48-G*.54)),To=ge*Eo+Ie*Fl-J.camX*.13*Oi,Hl=Ie*Eo-ge*Fl-J.camY*.13*Oi,Vl=Math.cos(be)*f-f;Oe.position.set(To,Hl,Vl),Oe.quaternion.setFromAxisAngle(xt,be*.96),Oe.rotateX(un*.04*(1-$t)),Oe.rotateZ(-Math.sin(be)*.09-J.velocity*.025);const Jn=J.hoveredIndex===me?.04:0,ls=.71+.6*Oi**1.5+1.31*(b-1)*Oi**4+Jn*.5,bo=Lt?Ee:Hn,us=bo.uHasTexture.value?bo.uTexAspect.value:.75,fa=Math.min(2.27+G*.92,(2.36-G*.12)/us),cs=ai.lerp(Rl,fa*us,$t),fs=ai.lerp(Tl,fa,$t);Oe.scale.set(ls*cs/Rl,ls*fs/Tl,1),Ee.uPlaneAspect.value=cs/fs,Ee.uCornerRadius.value=_*Math.min(1,cs/fs);const Va=Oe.userData.ready?Oe.userData.reveal:0,Xc=1-ai.smoothstep(Bl,4.1,5.5),Gl=ai.lerp(1,sn/100,Ha),Xl=Xc*Va*he*Gl,Ao=.89+.11*Oi-.16*Ha,kc=.14+(1-Oi)*.34,qc=Math.max(0,$e-.35)*.008;Oe.userData.defocus=Jt/100*Ha,Ee.uAxis.value=$t,Ee.uCurve.value=kc,Ee.uVelocity.value=J.velocity,Ee.uBendDir.value=Math.sign(Math.sin(be)||1),Ee.uOpacity.value=Xl,Ee.uBrightness.value=Ao,Ee.uBlur.value=Math.min(.018,qc),Oe.renderOrder=Math.round((Vl+10)*100)}Jt>0?Tt.render(St):q.render(st,Y);const ln=St[et],Nn=et%o.length;Nn!==wt&&(wt=Nn,w(Nn));const Ae=$.get(x[et].imageUrl);Ae&&Ae!==Nt&&(ct.style.setProperty("--cover-light",Ae),Nt=Ae);let yi=!1;if(R.current&&!J.dragging&&Math.abs(Kt.x)<=1&&(At?Yt===ln:Math.abs(Q-J.progress)<.32)&&(O.setFromCamera(Kt,Y),yi=O.intersectObject(ln,!1).length>0),yi){const me=ai.clamp(J.velocity,-1.6,1.6);ce.set(-me*.04,-Tl/2+me*.12*(1-$t),-ln.material.uniforms.uCurve.value*$t*$t).applyMatrix4(ln.matrixWorld).project(Y);const Oe=ze.lastElementChild;Oe.textContent!==x[et].title&&(Oe.textContent=x[et].title);const Ee=ze.offsetWidth/2+8;ze.style.left=ai.clamp((1+ce.x)*ot.clientWidth/2,Ee,ot.clientWidth-Ee)+"px",ze.style.top=(1-ce.y)*ot.clientHeight/2+"px"}ze.dataset.visible=String(yi)};let Yt=null,Pe=null,ye=!1,ee=null,fn=0;function mn(pt){const{entry:Vt}=pt.userData,Jt=pt.material.uniforms;Jt.uTexture.value=Vt.cover||ue,Jt.uTexAspect.value=Vt.aspect||wc,Jt.uHasTexture.value=Vt.cover?1:0}const si=document.createElement("canvas");si.width=si.height=12;const Ba=si.getContext("2d",{willReadFrequently:!0});function ss(pt){const{v:Vt,texture:Jt,cover:le}=pt.userData.entry,sn=pt.material.uniforms;!pt.userData.videoReady||sn.uTexture.value===Jt||Vt.readyState<2||le&&Vt.currentTime<Math.min(.6,Vt.duration/2)&&(Ba.drawImage(Vt,0,0,12,12),!Ba.getImageData(0,0,12,12).data.some((G,Q)=>Q%4!==3&&G>12))||(sn.uTexture.value=Jt,sn.uHasTexture.value=1,sn.uTexAspect.value=Vt.videoWidth/Vt.videoHeight,pt.userData.ready=!0)}function Qn(pt){if(Yt===pt)return;if(Yt!=null&&Yt.userData.entry){const{v:Jt}=Yt.userData.entry;Jt.pause(),Yt.userData.videoReady=!1,Jt.ended?Pe=Yt:(Jt.currentTime=0,mn(Yt))}if(Pe&&pt&&(mn(Pe),Pe.userData.entry.v.currentTime=0,Pe=null),Yt=pt,ye=!1,!(pt!=null&&pt.userData.entry))return;const{v:Vt}=pt.userData.entry;Vt.play().then(()=>{var Jt;if(!(ft||Yt!==pt)){{const le=(Jt=St[(pt.userData.index+1)%Ht].userData.entry)==null?void 0:Jt.v;(le==null?void 0:le.preload)==="none"&&(le.preload="auto")}pt.userData.videoReady=!0}}).catch(()=>{Yt===pt&&(ye=!0,mn(pt))})}let oi=0,Si=0,Fn=0;ae&&(ae.replay=()=>{Zt=ae.settings,Qn(null),ee=null,R.current=!1,H=null,Si=Fn=oi=0,J.progress=J.target=J.velocity=J.autoResumeAt=0,J.camX=J.camY=0,kt()}),F.current=pt=>{const Vt=Math.round(J.progress),Jt=yt(Vt),le=A>=0&&!!x[pt].portrait==!!x[Jt].portrait?pt-Jt:Dc(pt-Vt,o.length);!le&&R.current&&Math.round(J.target)===Vt||(R.current=!0,Pt=0,he=1,ee=null,J.target=Vt+le,D())};const Zi=pt=>{var G;if(J.disposed)return;Rt=requestAnimationFrame(Zi);const Vt=Math.max(0,(pt-Bt)/1e3),Jt=Math.min(.05,Math.max(.001,Vt));if(Bt=pt,!J.inView||document.hidden){Yt!=null&&Yt.userData.entry&&Qn(null);return}if(!R.current){if(Fn+=Jt,!St[0].userData.ready&&Fn<1.5)return;Si+=Jt;const Q=TM(Zt),et=Math.max(0,Q-Si);R.current=et<=Jt/2;const B=At?te:0;if(H===null){const Ct=(G=St[0].userData.entry)==null?void 0:G.v.duration;H=x[0].video?2*te*1.45/Math.max(.5,Ct||4):s}const mt=Zt.turns*2*Math.PI/h;if(Pt=B+hC(mt,Q,et,H),he=Zt.fade?ai.smoothstep(Si,0,Zt.fade):1,R.current&&(he=1),!R.current){jt(Jt);return}J.progress-=B,Pt=0,At||(J.target=J.progress+H/5.33)}const le=J.progress;if(At)if(J.dragging){if(ee=null,J.dragMoved){Qn(null);const Q=Math.round(J.progress),et=Q+Math.sign(J.target-Q),B=!!x[yt(Q)].portrait!=!!x[yt(et)].portrait,mt=Q+Math.sign(et-Q)*te,Ct=B&&Math.abs(J.target-Q)>te?mt:J.target;J.progress+=(Ct-J.progress)*(1-Math.pow(.78,Jt*60))}}else{const Q=Math.round(J.target);J.target=Q;const et=St[(Q%Ht+Ht)%Ht];if(Yt!==et){if(Qn(null),(ee==null?void 0:ee.slot)===Q||Math.abs(Q-J.progress)>te+.001){if((ee==null?void 0:ee.slot)!==Q){const mt=J.progress,Ct=!!x[yt(Q)].portrait,Lt=!!x[yt(Math.round(mt))].portrait!==Ct;ee={slot:Q,from:mt,elapsed:0,mix:0,swap:Lt,wait:0,duration:Lt?1.86:Ct?1.12:.85}}ee.swap&&(!et.userData.ready||!St[yt(Math.round(ee.from))].userData.ready)&&ee.wait<1.5?ee.wait+=Jt:ee.elapsed+=Jt;const B=Math.min(1,ee.elapsed/ee.duration);if(ee.mix=B*B*(3-2*B),ee.swap)J.progress=ee.mix<.5?ee.from:Q-te;else{const mt=et.userData.entry?0:s*ee.duration;J.progress=ai.lerp(ee.from,Q-te,ee.mix)-mt*B*B*(1-B)}B===1&&(ee=null)}else ee=null;ee||(fn=J.progress,Qn(et))}if(Yt&&!Yt.userData.entry){const B=yt(Q+1);J.progress+=s*Math.min(Vt,.12);const mt=!!x[B].portrait!=!!x[yt(Q)].portrait,Ct=St[B].userData.entry,Lt=mt?te:Ct?1-te:.5;J.progress>=Q+Lt&&(J.target=Q+1,mt||(fn=J.progress,Qn(St[B])))}else if(Yt){ss(Yt);const{v:B}=Yt.userData.entry,mt=B.duration>0?Math.min(1,B.currentTime/B.duration):0,Ct=mt+.45*Math.sin(2*Math.PI*mt)/(2*Math.PI);J.progress=ai.lerp(fn,Q+te,Ct),(B.ended||B.error||ye)&&(J.target=Q+1)}}else{if(!J.dragging&&pt>=J.autoResumeAt&&s>0){const et=J.hoveredIndex>=0?s*.36:s;J.target+=Jt*et}const Q=J.dragging?.22:.085;J.progress+=(J.target-J.progress)*(1-Math.pow(1-Q,Jt*60))}const sn=ee!=null&&ee.swap?0:(J.progress-le)/Jt;J.velocity+=(sn-J.velocity)*.16;const b=1-Math.exp(-4.2*Jt);J.camX+=(J.mouseX*.65-J.camX)*b,J.camY+=(-J.mouseY*.39-J.camY)*b,jt(Jt)};return jt(0),Rt=requestAnimationFrame(Zi),()=>{F.current=null,ae&&(ae.replay=null),ft=!0,Yt=null,Ot.forEach(({v:pt})=>{pt.pause(),pt.removeAttribute("src"),pt.load()}),J.disposed=!0,v||(Qr=J.progress),cancelAnimationFrame(Rt),ke.disconnect(),Ye.disconnect(),v||(ot.removeEventListener("pointerdown",gt),ot.removeEventListener("pointermove",Et),ot.removeEventListener("pointerup",ht),ot.removeEventListener("pointercancel",ht),ot.removeEventListener("pointerleave",kt),ot.removeEventListener("wheel",Dt),window.removeEventListener("scroll",Qt),window.removeEventListener("keydown",ie)),Tt.dispose(),Xt.dispose(),St.forEach(pt=>pt.material.dispose()),I.forEach(pt=>pt.dispose()),q.dispose(),q.domElement.remove()}},[a,n,x,M,A,L,U,s,u,f,d,h,_,v]),an.jsx("div",{ref:X,className:Ua.stage,"aria-label":"3D 螺旋作品展示",children:U?an.jsxs(an.Fragment,{children:[an.jsx("div",{className:Ua.light,"aria-hidden":"true"}),an.jsx(lC,{works:o,current:Z%o.length,select:ot=>{var ct;return(ct=F.current)==null?void 0:ct.call(F,ot)}}),an.jsx("div",{ref:lt,className:Ua.canvasHost,"data-dragging":y}),an.jsxs("div",{ref:k,className:Ua.badge,children:[an.jsx("span",{children:an.jsx("img",{src:"./banner-arrow.svg",alt:""})}),an.jsx("strong",{})]}),g?an.jsx("div",{className:Ua.bottomFade,"aria-hidden":"true"}):null]}):an.jsx("div",{className:Ua.fallbackStrip,children:o.map(ot=>an.jsx("div",{"data-work":"",className:Ua.fallbackCard,style:ot.portrait?{background:"transparent",border:"none",aspectRatio:ot.aspect,flexBasis:"min(68vw,"+ot.aspect*62+"svh)"}:void 0,children:ot.video?an.jsx("video",{src:ot.imageUrl,poster:ot.cover,preload:"none",controls:!0,muted:!0,playsInline:!0,style:{width:"100%"}}):an.jsx("img",{onLoad:ot.portrait?bM:void 0,src:ot.imageUrl,alt:ot.title||"",loading:"lazy",decoding:"async"})},ot.id))})})}const _C=[{id:"work-0",title:"嫁金钗 联名Banner",menuTitle:"Jia Jin Chai Collab Banner",imageUrl:"./media/jiajinchai.mp4",video:!0,cover:"./media/jiajinchai.jpg"},{id:"work-1",title:"NCT WISH 联名Banner",menuTitle:"NCT WISH Collab Banner",imageUrl:"./media/nct.mp4",video:!0,cover:"./media/nct.png"},{id:"work-2",title:"AND2BLE 联名Banner",menuTitle:"AND2BLE Collab Banner",imageUrl:"./media/and2ble.mp4",video:!0,cover:"./media/and2ble.png"},{id:"work-3",title:"H2H 联名Banner",menuTitle:"H2H Collab Banner",imageUrl:"./media/h2h.mp4",video:!0,cover:"./media/h2h.png"},{id:"work-4",title:"泡泡玛特 联名Banner",menuTitle:"POP MART Collab Banner",imageUrl:"./media/popmart.mp4",video:!0,cover:"./media/d0af68e16c32e8c085a35b0527fef78d3546aefc.png"},{id:"work-5",title:"多邻国 · 活动海报",menuTitle:"多邻国 · 活动海报",imageUrl:"./media/25ea09ded43f2162755782bf4c4e23475de4df88.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-6",title:"剪映 · 活动海报",menuTitle:"剪映 · 活动海报",imageUrl:"./media/ea4407e662da0f772aa2734f7b91e4c53be4703e.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-7",title:"瑞幸咖啡 · 活动海报",menuTitle:"瑞幸咖啡 · 活动海报",imageUrl:"./media/eac3648e7f09d62be4053ffa15701c3ab6ccb478.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-8",title:"淘宝 · 活动海报",menuTitle:"淘宝 · 活动海报",imageUrl:"./media/8bce99ad64f6161d072af93141d6623e1751db9c.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-9",title:"卫龙 · 活动海报",menuTitle:"卫龙 · 活动海报",imageUrl:"./media/52faa81db316cd6a737624f1c00d8becae243ba7.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-10",title:"闲鱼 · 活动海报",menuTitle:"闲鱼 · 活动海报",imageUrl:"./media/3cb2ce6772e7861e6da731bcbb5fe4ec40c141e1.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-11",title:"Keep · 活动海报",menuTitle:"Keep · 活动海报",imageUrl:"./media/9e9e251a725f7b05288d4ad121c1bbb4c11b883d.png",video:!1,portrait:!0,aspect:.7692307692307693}],vC={light:5,blur:0,opacity:80,size:100},xC={turns:.2,speed:.95,fade:2.2},SC="in-play-index-theme";function rx(){try{const o=localStorage.getItem(SC);if(o)return o}catch{}return matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function yC(){const o=_n.useRef(null);o.current||(o.current=vC);const n=_n.useRef(null);n.current||(n.current={settings:xC});const[a,s]=_n.useState(_C),[u,f]=_n.useState(rx);return _n.useEffect(()=>{function d(v){parent.postMessage(v.type==="pointerdown"?"gallery:press":"gallery:drag",location.origin)}const h=["pointerdown","wheel","touchmove"];h.forEach(v=>window.addEventListener(v,d,{passive:!0}));const _=matchMedia("(prefers-color-scheme: dark)"),g=()=>f(rx());return _.addEventListener("change",g),window.addEventListener("pageshow",g),window.addEventListener("storage",g),()=>{h.forEach(v=>window.removeEventListener(v,d)),_.removeEventListener("change",g),window.removeEventListener("pageshow",g),window.removeEventListener("storage",g)}},[]),_n.useEffect(()=>{document.documentElement.dataset.theme=u},[u]),an.jsxs("main",{className:"hero-shell",children:[!1,a&&an.jsx(gC,{appearance:o,entrance:n,items:a.length?a:Ix}),!1]})}MM.createRoot(document.getElementById("root")).render(an.jsx(_n.StrictMode,{children:an.jsx(yC,{})}));
