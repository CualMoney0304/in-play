(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var hh={exports:{}},ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var j_;function dM(){if(j_)return ml;j_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return ml.Fragment=n,ml.jsx=a,ml.jsxs=a,ml}var Z_;function hM(){return Z_||(Z_=1,hh.exports=dM()),hh.exports}var me=hM(),ph={exports:{}},pe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K_;function pM(){if(K_)return pe;K_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),y=Symbol.iterator;function A(I){return I===null||typeof I!="object"?null:(I=y&&I[y]||I["@@iterator"],typeof I=="function"?I:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function P(I,ft,$){this.props=I,this.context=ft,this.refs=S,this.updater=$||R}P.prototype.isReactComponent={},P.prototype.setState=function(I,ft){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ft,"setState")},P.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function L(){}L.prototype=P.prototype;function D(I,ft,$){this.props=I,this.context=ft,this.refs=S,this.updater=$||R}var G=D.prototype=new L;G.constructor=D,M(G,P.prototype),G.isPureReactComponent=!0;var B=Array.isArray;function O(){}var j={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function C(I,ft,$){var at=$.ref;return{$$typeof:o,type:I,key:ft,ref:at!==void 0?at:null,props:$}}function k(I,ft){return C(I.type,ft,I.props)}function lt(I){return typeof I=="object"&&I!==null&&I.$$typeof===o}function dt(I){var ft={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function($){return ft[$]})}var rt=/\/+/g;function ut(I,ft){return typeof I=="object"&&I!==null&&I.key!=null?dt(""+I.key):ft.toString(36)}function q(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(O,O):(I.status="pending",I.then(function(ft){I.status==="pending"&&(I.status="fulfilled",I.value=ft)},function(ft){I.status==="pending"&&(I.status="rejected",I.reason=ft)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function ot(I,ft,$,at,bt){var Ot=typeof I;(Ot==="undefined"||Ot==="boolean")&&(I=null);var At=!1;if(I===null)At=!0;else switch(Ot){case"bigint":case"string":case"number":At=!0;break;case"object":switch(I.$$typeof){case o:case n:At=!0;break;case _:return At=I._init,ot(At(I._payload),ft,$,at,bt)}}if(At)return bt=bt(I),At=at===""?"."+ut(I,0):at,B(bt)?($="",At!=null&&($=At.replace(rt,"$&/")+"/"),ot(bt,ft,$,"",function(z){return z})):bt!=null&&(lt(bt)&&(bt=k(bt,$+(bt.key==null||I&&I.key===bt.key?"":(""+bt.key).replace(rt,"$&/")+"/")+At)),ft.push(bt)),1;At=0;var St=at===""?".":at+":";if(B(I))for(var Ht=0;Ht<I.length;Ht++)at=I[Ht],Ot=St+ut(at,Ht),At+=ot(at,ft,$,Ot,bt);else if(Ht=A(I),typeof Ht=="function")for(I=Ht.call(I),Ht=0;!(at=I.next()).done;)at=at.value,Ot=St+ut(at,Ht++),At+=ot(at,ft,$,Ot,bt);else if(Ot==="object"){if(typeof I.then=="function")return ot(q(I),ft,$,at,bt);throw ft=String(I),Error("Objects are not valid as a React child (found: "+(ft==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ft)+"). If you meant to render a collection of children, use an array instead.")}return At}function Y(I,ft,$){if(I==null)return I;var at=[],bt=0;return ot(I,at,"","",function(Ot){return ft.call($,Ot,bt++)}),at}function Mt(I){if(I._status===-1){var ft=I._result,$=ft();$.then(function(at){(I._status===0||I._status===-1)&&(I._status=1,I._result=at,$.status===void 0&&($.status="fulfilled",$.value=at))},function(at){(I._status===0||I._status===-1)&&(I._status=2,I._result=at,$.status===void 0&&($.status="rejected",$.reason=at))}),I._status===-1&&(I._status=0,I._result=$)}if(I._status===1)return I._result.default;throw I._result}var Tt=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ft=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(ft))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)};function Xt(I){var ft=j.T,$={};$.types=ft!==null?ft.types:null,j.T=$;try{var at=I(),bt=j.S;bt!==null&&bt($,at),typeof at=="object"&&at!==null&&typeof at.then=="function"&&at.then(O,Tt)}catch(Ot){Tt(Ot)}finally{ft!==null&&$.types!==null&&(ft.types=$.types),j.T=ft}}function ue(I){var ft=j.T;if(ft!==null){var $=ft.types;$===null?ft.types=[I]:$.indexOf(I)===-1&&$.push(I)}else Xt(ue.bind(null,I))}var De={map:Y,forEach:function(I,ft,$){Y(I,function(){ft.apply(this,arguments)},$)},count:function(I){var ft=0;return Y(I,function(){ft++}),ft},toArray:function(I){return Y(I,function(ft){return ft})||[]},only:function(I){if(!lt(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return pe.Activity=p,pe.Children=De,pe.Component=P,pe.Fragment=a,pe.Profiler=u,pe.PureComponent=D,pe.StrictMode=s,pe.Suspense=v,pe.ViewTransition=x,pe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=j,pe.__COMPILER_RUNTIME={__proto__:null,c:function(I){return j.H.useMemoCache(I)}},pe.addTransitionType=ue,pe.cache=function(I){return function(){return I.apply(null,arguments)}},pe.cacheSignal=function(){return null},pe.cloneElement=function(I,ft,$){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var at=M({},I.props),bt=I.key;if(ft!=null)for(Ot in ft.key!==void 0&&(bt=""+ft.key),ft)!w.call(ft,Ot)||Ot==="key"||Ot==="__self"||Ot==="__source"||Ot==="ref"&&ft.ref===void 0||(at[Ot]=ft[Ot]);var Ot=arguments.length-2;if(Ot===1)at.children=$;else if(1<Ot){for(var At=Array(Ot),St=0;St<Ot;St++)At[St]=arguments[St+2];at.children=At}return C(I.type,bt,at)},pe.createContext=function(I){return I={$$typeof:d,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:f,_context:I},I},pe.createElement=function(I,ft,$){var at,bt={},Ot=null;if(ft!=null)for(at in ft.key!==void 0&&(Ot=""+ft.key),ft)w.call(ft,at)&&at!=="key"&&at!=="__self"&&at!=="__source"&&(bt[at]=ft[at]);var At=arguments.length-2;if(At===1)bt.children=$;else if(1<At){for(var St=Array(At),Ht=0;Ht<At;Ht++)St[Ht]=arguments[Ht+2];bt.children=St}if(I&&I.defaultProps)for(at in At=I.defaultProps,At)bt[at]===void 0&&(bt[at]=At[at]);return C(I,Ot,bt)},pe.createRef=function(){return{current:null}},pe.forwardRef=function(I){return{$$typeof:h,render:I}},pe.isValidElement=lt,pe.lazy=function(I){return{$$typeof:_,_payload:{_status:-1,_result:I},_init:Mt}},pe.memo=function(I,ft){return{$$typeof:m,type:I,compare:ft===void 0?null:ft}},pe.startTransition=Xt,pe.unstable_useCacheRefresh=function(){return j.H.useCacheRefresh()},pe.use=function(I){return j.H.use(I)},pe.useActionState=function(I,ft,$){return j.H.useActionState(I,ft,$)},pe.useCallback=function(I,ft){return j.H.useCallback(I,ft)},pe.useContext=function(I){return j.H.useContext(I)},pe.useDebugValue=function(){},pe.useDeferredValue=function(I,ft){return j.H.useDeferredValue(I,ft)},pe.useEffect=function(I,ft){return j.H.useEffect(I,ft)},pe.useEffectEvent=function(I){return j.H.useEffectEvent(I)},pe.useId=function(){return j.H.useId()},pe.useImperativeHandle=function(I,ft,$){return j.H.useImperativeHandle(I,ft,$)},pe.useInsertionEffect=function(I,ft){return j.H.useInsertionEffect(I,ft)},pe.useLayoutEffect=function(I,ft){return j.H.useLayoutEffect(I,ft)},pe.useMemo=function(I,ft){return j.H.useMemo(I,ft)},pe.useOptimistic=function(I,ft){return j.H.useOptimistic(I,ft)},pe.useReducer=function(I,ft,$){return j.H.useReducer(I,ft,$)},pe.useRef=function(I){return j.H.useRef(I)},pe.useState=function(I){return j.H.useState(I)},pe.useSyncExternalStore=function(I,ft,$){return j.H.useSyncExternalStore(I,ft,$)},pe.useTransition=function(){return j.H.useTransition()},pe.version="19.3.1",pe}var Q_;function Bp(){return Q_||(Q_=1,ph.exports=pM()),ph.exports}var nn=Bp(),mh={exports:{}},gl={},gh={exports:{}},vh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var J_;function mM(){return J_||(J_=1,(function(o){function n(q,ot){var Y=q.length;q.push(ot);t:for(;0<Y;){var Mt=Y-1>>>1,Tt=q[Mt];if(0<u(Tt,ot))q[Mt]=ot,q[Y]=Tt,Y=Mt;else break t}}function a(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var ot=q[0],Y=q.pop();if(Y!==ot){q[0]=Y;t:for(var Mt=0,Tt=q.length,Xt=Tt>>>1;Mt<Xt;){var ue=2*(Mt+1)-1,De=q[ue],I=ue+1,ft=q[I];if(0>u(De,Y))I<Tt&&0>u(ft,De)?(q[Mt]=ft,q[I]=Y,Mt=I):(q[Mt]=De,q[ue]=Y,Mt=ue);else if(I<Tt&&0>u(ft,Y))q[Mt]=ft,q[I]=Y,Mt=I;else break t}}return ot}function u(q,ot){var Y=q.sortIndex-ot.sortIndex;return Y!==0?Y:q.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var v=[],m=[],_=1,p=null,x=3,y=!1,A=!1,R=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function D(q){for(var ot=a(m);ot!==null;){if(ot.callback===null)s(m);else if(ot.startTime<=q)s(m),ot.sortIndex=ot.expirationTime,n(v,ot);else break;ot=a(m)}}function G(q){if(R=!1,D(q),!A)if(a(v)!==null)A=!0,B||(B=!0,lt());else{var ot=a(m);ot!==null&&ut(G,ot.startTime-q)}}var B=!1,O=-1,j=5,w=-1;function C(){return M?!0:!(o.unstable_now()-w<j)}function k(){if(M=!1,B){var q=o.unstable_now();w=q;var ot=!0;try{t:{A=!1,R&&(R=!1,P(O),O=-1),y=!0;var Y=x;try{e:{for(D(q),p=a(v);p!==null&&!(p.expirationTime>q&&C());){var Mt=p.callback;if(typeof Mt=="function"){p.callback=null,x=p.priorityLevel;var Tt=Mt(p.expirationTime<=q);if(q=o.unstable_now(),typeof Tt=="function"){p.callback=Tt,D(q),ot=!0;break e}p===a(v)&&s(v),D(q)}else s(v);p=a(v)}if(p!==null)ot=!0;else{var Xt=a(m);Xt!==null&&ut(G,Xt.startTime-q),ot=!1}}break t}finally{p=null,x=Y,y=!1}ot=void 0}}finally{ot?lt():B=!1}}}var lt;if(typeof L=="function")lt=function(){L(k)};else if(typeof MessageChannel<"u"){var dt=new MessageChannel,rt=dt.port2;dt.port1.onmessage=k,lt=function(){rt.postMessage(null)}}else lt=function(){S(k,0)};function ut(q,ot){O=S(function(){q(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):j=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(q){switch(x){case 1:case 2:case 3:var ot=3;break;default:ot=x}var Y=x;x=ot;try{return q()}finally{x=Y}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,ot){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var Y=x;x=q;try{return ot()}finally{x=Y}},o.unstable_scheduleCallback=function(q,ot,Y){var Mt=o.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?Mt+Y:Mt):Y=Mt,q){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=Y+Tt,q={id:_++,callback:ot,priorityLevel:q,startTime:Y,expirationTime:Tt,sortIndex:-1},Y>Mt?(q.sortIndex=Y,n(m,q),a(v)===null&&q===a(m)&&(R?(P(O),O=-1):R=!0,ut(G,Y-Mt))):(q.sortIndex=Tt,n(v,q),A||y||(A=!0,B||(B=!0,lt()))),q},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(q){var ot=x;return function(){var Y=x;x=ot;try{return q.apply(this,arguments)}finally{x=Y}}}})(vh)),vh}var $_;function gM(){return $_||($_=1,gh.exports=mM()),gh.exports}var _h={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var t0;function vM(){if(t0)return Bn;t0=1;var o=Bp();function n(_){var p="https://react.dev/errors/"+_;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,p,x){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:y==null?null:y===d?d:""+y,children:_,containerInfo:p,implementation:x}}var v=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,p){if(_==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Bn.browser=function(_){return{$$typeof:f,_reason:_}},Bn.createPortal=function(_,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(n(299));return h(_,p,null,x)},Bn.flushSync=function(_){var p=v.T,x=s.p;try{if(v.T=null,s.p=2,_)return _()}finally{v.T=p,s.p=x,s.d.f()}},Bn.preconnect=function(_,p){typeof _=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(_,p))},Bn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Bn.preinit=function(_,p){if(typeof _=="string"&&p&&typeof p.as=="string"){var x=p.as,y=m(x,p.crossOrigin),A=typeof p.integrity=="string"?p.integrity:void 0,R=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(_,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:y,integrity:A,fetchPriority:R}):x==="script"&&s.d.X(_,{crossOrigin:y,integrity:A,fetchPriority:R,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Bn.preinitModule=function(_,p){if(typeof _=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=m(p.as,p.crossOrigin);s.d.M(_,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(_)},Bn.preload=function(_,p){if(typeof _=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,y=m(x,p.crossOrigin);s.d.L(_,x,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Bn.preloadModule=function(_,p){if(typeof _=="string")if(p){var x=m(p.as,p.crossOrigin);s.d.m(_,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(_)},Bn.requestFormReset=function(_){s.d.r(_)},Bn.unstable_batchedUpdates=function(_,p){return _(p)},Bn.useFormState=function(_,p,x){return v.H.useFormState(_,p,x)},Bn.useFormStatus=function(){return v.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var e0;function _M(){if(e0)return _h.exports;e0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),_h.exports=vM(),_h.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n0;function xM(){if(n0)return gl;n0=1;var o=gM(),n=Bp(),a=_M();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function d(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function h(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function v(t){if(f(t)!==t)throw Error(s(188))}function m(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return v(l),t;if(c===r)return v(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var g=!1,E=l.child;E;){if(E===i){g=!0,i=l,r=c;break}if(E===r){g=!0,r=l,i=c;break}E=E.sibling}if(!g){for(E=c.child;E;){if(E===i){g=!0,i=c,r=l;break}if(E===r){g=!0,r=c,i=l;break}E=E.sibling}if(!g)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function _(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=_(t),e!==null)return e;t=t.sibling}return null}function p(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&p(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function A(t){var e=[null,null],i=x(t);return i===null||R(e,t,i.child,{foundSelf:!1}),e}function R(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&R(t,e,i.child,r))return!0;i=i.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,P=null;function L(t,e,i){return t===i?!0:t===e?(S=t,!0):!1}function D(t,e,i){return t===i?(P=t,!1):t===e?(P!==null&&(S=t),!0):!1}function G(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var O=Object.assign,j=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),lt=Symbol.for("react.strict_mode"),dt=Symbol.for("react.profiler"),rt=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),Mt=Symbol.for("react.memo"),Tt=Symbol.for("react.lazy"),Xt=Symbol.for("react.activity"),ue=Symbol.for("react.legacy_hidden"),De=Symbol.for("react.memo_cache_sentinel"),I=Symbol.for("react.view_transition"),ft=Symbol.for("react.recoverable"),$=Symbol.iterator;function at(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function Ot(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case k:return"Fragment";case dt:return"Profiler";case lt:return"StrictMode";case ot:return"Suspense";case Y:return"SuspenseList";case Xt:return"Activity";case I:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ut:return t.displayName||"Context";case rt:return(t._context.displayName||"Context")+".Consumer";case q:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mt:return e=t.displayName||null,e!==null?e:Ot(t.type)||"Memo";case Tt:e=t._payload,t=t._init;try{return Ot(t(e))}catch{}}return null}var At=Array.isArray,St=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ht=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z={pending:!1,data:null,method:null,action:null},ze=[],ce=-1;function Kt(t){return{current:t}}function Pt(t){0>ce||(t.current=ze[ce],ze[ce]=null,ce--)}function te(t,e){ce++,ze[ce]=t.current,t.current=e}var J=Kt(null),de=Kt(null),qe=Kt(null),We=Kt(null);function U(t,e){switch(te(qe,e),te(de,t),te(J,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?i_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=i_(e),t=a_(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Pt(J),te(J,t)}function T(){Pt(J),Pt(de),Pt(qe)}function nt(t){var e=t.memoizedState;e!==null&&(Ys._currentValue=e.memoizedState,te(We,t)),e=J.current;var i=a_(e,t.type);e!==i&&(te(de,t),te(J,i))}function gt(t){de.current===t&&(Pt(J),Pt(de)),We.current===t&&(Pt(We),Ys._currentValue=z)}var Et,ht;function kt(t){if(Et===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);Et=e&&e[1]||"",ht=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Et+t+ht}var Dt=!1;function Qt(t,e){if(!t||Dt)return"";Dt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(It){var W=It}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(It){W=It}_t=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(It){W=It}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(It){if(It&&W&&typeof It.stack=="string")return[It.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],E=c[1];if(g&&E){var N=g.split(`
`),K=E.split(`
`);for(l=r=0;r<N.length&&!N[r].includes("DetermineComponentFrameRoot");)r++;for(;l<K.length&&!K[l].includes("DetermineComponentFrameRoot");)l++;if(r===N.length||l===K.length)for(r=N.length-1,l=K.length-1;1<=r&&0<=l&&N[r]!==K[l];)l--;for(;1<=r&&0<=l;r--,l--)if(N[r]!==K[l]){if(r!==1||l!==1)do if(r--,l--,0>l||N[r]!==K[l]){var st=`
`+N[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=l);break}}}finally{Dt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?kt(i):""}function ie(t,e){switch(t.tag){case 26:case 27:case 5:return kt(t.type);case 16:return kt("Lazy");case 13:return t.child!==e&&e!==null?kt("Suspense Fallback"):kt("Suspense");case 19:return kt("SuspenseList");case 0:case 15:return Qt(t.type,!1);case 11:return Qt(t.type.render,!1);case 1:return Qt(t.type,!0);case 31:return kt("Activity");case 30:return kt("ViewTransition");default:return""}}function Rt(t){try{var e="",i=null;do e+=ie(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Bt=Object.prototype.hasOwnProperty,ae=o.unstable_scheduleCallback,jt=o.unstable_cancelCallback,zt=o.unstable_shouldYield,he=o.unstable_requestPaint,H=o.unstable_now,wt=o.unstable_getCurrentPriorityLevel,Nt=o.unstable_ImmediatePriority,qt=o.unstable_UserBlockingPriority,yt=o.unstable_NormalPriority,xt=o.unstable_LowPriority,Zt=o.unstable_IdlePriority,Yt=o.log,Ie=o.unstable_setDisableYieldValue,Me=null,ee=null;function dn(t){if(typeof Yt=="function"&&Ie(t),ee&&typeof ee.setStrictMode=="function")try{ee.setStrictMode(Me,t)}catch{}}var gn=Math.clz32?Math.clz32:ss,si=Math.log,Ba=Math.LN2;function ss(t){return t>>>=0,t===0?32:31-(si(t)/Ba|0)|0}var Qn=256,oi=262144,Si=4194304;function Fn(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ji(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=Fn(r):(g&=E,g!==0?l=Fn(g):i||(i=E&~t,i!==0&&(l=Fn(i))))):(E=r&~c,E!==0?l=Fn(E):g!==0?l=Fn(g):i||(i=r&~t,i!==0&&(l=Fn(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Li(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Tr(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-gn(i),l=1<<r;e|=t[r],i&=~l}return e}function pt(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vt(){var t=Si;return Si<<=1,(Si&62914560)===0&&(Si=4194304),t}function Jt(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function le(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function on(t,e,i,r,l,c){var g=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,N=t.expirationTimes,K=t.hiddenUpdates;for(i=g&~i;0<i;){var st=31-gn(i),_t=1<<st;E[st]=0,N[st]=-1;var W=K[st];if(W!==null)for(K[st]=null,st=0;st<W.length;st++){var it=W[st];it!==null&&(it.lane&=-536870913)}i&=~_t}r!==0&&b(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~e))}function b(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-gn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function X(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-gn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function Q(t,e){var i=e&-e;return i=(i&42)!==0?1:et(i),(i&(t.suspendedLanes|e))!==0?0:i}function et(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function F(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function mt(){var t=Ht.p;return t!==0?t:(t=window.event,t===void 0?32:V_(t.type))}function Ct(t,e){var i=Ht.p;try{return Ht.p=t,e()}finally{Ht.p=i}}var Lt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Lt,Gt="__reactProps$"+Lt,$t="__reactContainer$"+Lt,se="__reactEvents$"+Lt,ve="__reactListeners$"+Lt,Be="__reactHandles$"+Lt,tn="__reactResources$"+Lt,Ve="__reactMarker$"+Lt,Oe="__reactLoad$"+Lt;function re(t){delete t[Ut],delete t[Gt],delete t[ve],delete t[Be]}function Fe(t){var e;if(e=t[Ut])return e;for(var i=t.parentNode;i;){if(e=i[$t]||i[Ut]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=y_(t);t!==null;){if(i=t[Ut])return i;t=y_(t)}return e}t=i,i=t.parentNode}return null}function _e(t){if(t=t[Ut]||t[$t]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function un(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function Nn(t){var e=t[tn];return e||(e=t[tn]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Re(t){t[Ve]=!0}function yi(t){t[Oe]=void 0}var ge=new Set,Pe={};function Te(t,e){ln(t,e),ln(t+"Capture",e)}function ln(t,e){for(Pe[t]=e,t=0;t<e.length;t++)ge.add(e[t])}var cn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Fa={},Hn={};function Bl(t){return Bt.call(Hn,t)?!0:Bt.call(Fa,t)?!1:cn.test(t)?Hn[t]=!0:(Fa[t]=!0,!1)}var Ae=!1;function Oi(){var t=Ae;return Ae=!1,t}function os(t,e,i){if(Bl(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function Ha(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function Pi(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Eo(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Fl(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(g){i=""+g,c.call(this,g)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(g){i=""+g},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function To(t){if(!t._valueTracker){var e=Eo(t)?"checked":"value";t._valueTracker=Fl(t,e,""+t[e])}}function Hl(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Eo(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var Vl=/[\n"\\]/g;function Jn(t){return t.replace(Vl,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function ls(t,e,i,r,l,c,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),e!=null?g==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+kn(e)):t.value!==""+kn(e)&&(t.value=""+kn(e)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),e!=null?g==="number"&&t.value==e?us(t,kn(t.value)):us(t,kn(e)):i!=null?us(t,kn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+kn(E):t.removeAttribute("name")}function bo(t,e,i,r,l,c,g,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){To(t);return}i=i!=null?""+kn(i):"",e=e!=null?""+kn(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),To(t)}function us(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function fa(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+kn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function cs(t,e,i){if(e!=null&&(e=""+kn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+kn(i):""}function fs(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(At(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=kn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),To(t)}function Va(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var Xc=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gl(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||Xc.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Xl(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ae=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Gl(t,l,r),Ae=!0)}else for(var c in e)e.hasOwnProperty(c)&&Gl(t,c,e[c])}function Ao(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kc=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),qc=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kl(t){return qc.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zi(){}var Yc=null;function Wc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ds=null,hs=null;function Qp(t){var e=_e(t);if(e&&(t=e.stateNode)){var i=t[Gt]||null;t:switch(t=e.stateNode,e.type){case"input":if(ls(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+Jn(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Gt]||null;if(!l)throw Error(s(90));ls(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Hl(r)}break t;case"textarea":cs(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&fa(t,!!i.multiple,e,!1)}}}var jc=!1;function Jp(t,e,i){if(jc)return t(e,i);jc=!0;try{var r=t(e);return r}finally{if(jc=!1,(ds!==null||hs!==null)&&(ku(),ds&&(e=ds,t=hs,hs=ds=null,Qp(e),t)))for(e=0;e<t.length;e++)Qp(t[e])}}function Ro(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Gt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var da=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zc=!1;if(da)try{var Co={};Object.defineProperty(Co,"passive",{get:function(){Zc=!0}}),window.addEventListener("test",Co,Co),window.removeEventListener("test",Co,Co)}catch{Zc=!1}var Ga=null,Kc=null,ql=null;function $p(){if(ql)return ql;var t,e=Kc,i=e.length,r,l="value"in Ga?Ga.value:Ga.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var g=i-t;for(r=1;r<=g&&e[i-r]===l[c-r];r++);return ql=l.slice(t,1<r?1-r:void 0)}function Yl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Wl(){return!0}function tm(){return!1}function qn(t){function e(i,r,l,c,g){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Wl:tm,this.isPropagationStopped=tm,this}return O(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Wl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Wl)},persist:function(){},isPersistent:Wl}),e}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jl=qn(Xa),wo=O({},Xa,{view:0,detail:0}),Ix=qn(wo),Qc,Jc,Do,Zl=O({},wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(Qc=t.screenX-Do.screenX,Jc=t.screenY-Do.screenY):Jc=Qc=0,Do=t),Qc)},movementY:function(t){return"movementY"in t?t.movementY:Jc}}),em=qn(Zl),Bx=O({},Zl,{dataTransfer:0}),Fx=qn(Bx),Hx=O({},wo,{relatedTarget:0}),$c=qn(Hx),Vx=O({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),Gx=qn(Vx),Xx=O({},Xa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),kx=qn(Xx),qx=O({},Xa,{data:0}),nm=qn(qx),Yx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=jx[t])?!!e[t]:!1}function tf(){return Zx}var Kx=O({},wo,{key:function(t){if(t.key){var e=Yx[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Yl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Wx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?Yl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Yl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Qx=qn(Kx),Jx=O({},Zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),im=qn(Jx),$x=O({},Xa,{submitter:0}),tS=qn($x),eS=O({},wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),nS=qn(eS),iS=O({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),aS=qn(iS),rS=O({},Zl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),sS=qn(rS),oS=O({},Xa,{newState:0,oldState:0,source:0}),lS=qn(oS),uS=[9,13,27,32],ef=da&&"CompositionEvent"in window,Uo=null;da&&"documentMode"in document&&(Uo=document.documentMode);var cS=da&&"TextEvent"in window&&!Uo,am=da&&(!ef||Uo&&8<Uo&&11>=Uo),rm=" ",sm=!1;function om(t,e){switch(t){case"keyup":return uS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ps=!1;function fS(t,e){switch(t){case"compositionend":return lm(e);case"keypress":return e.which!==32?null:(sm=!0,rm);case"textInput":return t=e.data,t===rm&&sm?null:t;default:return null}}function dS(t,e){if(ps)return t==="compositionend"||!ef&&om(t,e)?(t=$p(),ql=Kc=Ga=null,ps=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return am&&e.locale!=="ko"?null:e.data;default:return null}}var hS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function um(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!hS[t.type]:e==="textarea"}function cm(t,e,i,r){ds?hs?hs.push(r):hs=[r]:ds=r,e=Ku(e,"onChange"),0<e.length&&(i=new jl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var No=null,Lo=null;function pS(t){Qv(t,0)}function Kl(t){var e=un(t);if(Hl(e))return t}function fm(t,e){if(t==="change")return e}var dm=!1;if(da){var nf;if(da){var af="oninput"in document;if(!af){var hm=document.createElement("div");hm.setAttribute("oninput","return;"),af=typeof hm.oninput=="function"}nf=af}else nf=!1;dm=nf&&(!document.documentMode||9<document.documentMode)}function pm(){No&&(No.detachEvent("onpropertychange",mm),Lo=No=null)}function mm(t){if(t.propertyName==="value"&&Kl(Lo)){var e=[];cm(e,Lo,t,Wc(t)),Jp(pS,e)}}function mS(t,e,i){t==="focusin"?(pm(),No=e,Lo=i,No.attachEvent("onpropertychange",mm)):t==="focusout"&&pm()}function gS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Kl(Lo)}function vS(t,e){if(t==="click")return Kl(e)}function _S(t,e){if(t==="input"||t==="change")return Kl(e)}function xS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var li=typeof Object.is=="function"?Object.is:xS;function Oo(t,e){if(li(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Bt.call(e,l)||!li(t[l],e[l]))return!1}return!0}function rf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function gm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function vm(t,e){var i=gm(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=gm(i)}}function _m(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?_m(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function xm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=rf(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=rf(t.document)}return e}function sf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var SS=da&&"documentMode"in document&&11>=document.documentMode,ms=null,of=null,Po=null,lf=!1;function Sm(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;lf||ms==null||ms!==rf(r)||(r=ms,"selectionStart"in r&&sf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Po&&Oo(Po,r)||(Po=r,r=Ku(of,"onSelect"),0<r.length&&(e=new jl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=ms)))}function br(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var gs={animationend:br("Animation","AnimationEnd"),animationiteration:br("Animation","AnimationIteration"),animationstart:br("Animation","AnimationStart"),transitionrun:br("Transition","TransitionRun"),transitionstart:br("Transition","TransitionStart"),transitioncancel:br("Transition","TransitionCancel"),transitionend:br("Transition","TransitionEnd")},uf={},ym={};da&&(ym=document.createElement("div").style,"AnimationEvent"in window||(delete gs.animationend.animation,delete gs.animationiteration.animation,delete gs.animationstart.animation),"TransitionEvent"in window||delete gs.transitionend.transition);function Ar(t){if(uf[t])return uf[t];if(!gs[t])return t;var e=gs[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in ym)return uf[t]=e[i];return t}var Mm=Ar("animationend"),Em=Ar("animationiteration"),Tm=Ar("animationstart"),yS=Ar("transitionrun"),MS=Ar("transitionstart"),ES=Ar("transitioncancel"),bm=Ar("transitionend"),Am=new Map,cf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cf.push("scrollEnd");function zi(t,e){Am.set(t,e),Te(e,[t])}var TS=0;function ha(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Hi.identifierPrefix;var i=TS++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function Rm(t){if(t==null||typeof t=="string")return t;var e=null,i=zs;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function pa(t,e){return t=Rm(t),e=Rm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Ql=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Mi=[],vs=0,ff=0;function Jl(){for(var t=vs,e=ff=vs=0;e<t;){var i=Mi[e];Mi[e++]=null;var r=Mi[e];Mi[e++]=null;var l=Mi[e];Mi[e++]=null;var c=Mi[e];if(Mi[e++]=null,r!==null&&l!==null){var g=r.pending;g===null?l.next=l:(l.next=g.next,g.next=l),r.pending=l}c!==0&&Cm(i,l,c)}}function $l(t,e,i,r){Mi[vs++]=t,Mi[vs++]=e,Mi[vs++]=i,Mi[vs++]=r,ff|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function df(t,e,i,r){return $l(t,e,i,r),tu(t)}function Rr(t,e){return $l(t,null,null,e),tu(t)}function Cm(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-gn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function tu(t){if(50<il)throw il=0,Xu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var _s={};function bS(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,e,i,r){return new bS(t,e,i,r)}function hf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ma(t,e){var i=t.alternate;return i===null?(i=$n(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function wm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function eu(t,e,i,r,l,c){var g=0;if(r=t,typeof r=="function")hf(r)&&(g=1);else if(typeof r=="string")g=$y(t,i,J.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Xt:return t=$n(31,i,e,l),t.elementType=Xt,t.lanes=c,t;case k:return Cr(i.children,l,c,e);case lt:g=8,l|=24;break;case dt:return t=$n(12,i,e,l|2),t.elementType=dt,t.lanes=c,t;case ot:return t=$n(13,i,e,l),t.elementType=ot,t.lanes=c,t;case Y:return t=$n(19,i,e,l),t.elementType=Y,t.lanes=c,t;case ue:case I:return t=l|32,t=$n(30,i,e,t),t.elementType=I,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ut:g=10;break t;case rt:g=9;break t;case q:g=11;break t;case Mt:g=14;break t;case Tt:g=16,r=null;break t}g=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=$n(g,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function Cr(t,e,i,r){return t=$n(7,t,r,e),t.lanes=i,t}function pf(t,e,i){return t=$n(6,t,null,e),t.lanes=i,t}function Dm(t){var e=$n(18,null,null,0);return e.stateNode=t,e}function mf(t,e,i){return e=$n(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Um=new WeakMap;function Ei(t,e){if(typeof t=="object"&&t!==null){var i=Um.get(t);return i!==void 0?i:(e={value:t,source:e,stack:Rt(e)},Um.set(t,e),e)}return{value:t,source:e,stack:Rt(e)}}var xs=[],Ss=0,nu=null,zo=0,Ti=[],bi=0,ka=null,Ki=1,Qi="";function ga(t,e){xs[Ss++]=zo,xs[Ss++]=nu,nu=t,zo=e}function Nm(t,e,i){Ti[bi++]=Ki,Ti[bi++]=Qi,Ti[bi++]=ka,ka=t;var r=Ki;t=Qi;var l=32-gn(r)-1;r&=~(1<<l),i+=1;var c=32-gn(e)+l;if(30<c){var g=l-l%5;c=(r&(1<<g)-1).toString(32),r>>=g,l-=g,Ki=1<<32-gn(e)+l|i<<l|r,Qi=c+t}else Ki=1<<c|i<<l|r,Qi=t}function iu(t){t.return!==null&&(ga(t,1),Nm(t,1,0))}function gf(t){for(;t===nu;)nu=xs[--Ss],xs[Ss]=null,zo=xs[--Ss],xs[Ss]=null;for(;t===ka;)ka=Ti[--bi],Ti[bi]=null,Qi=Ti[--bi],Ti[bi]=null,Ki=Ti[--bi],Ti[bi]=null}function Lm(t,e){Ti[bi++]=Ki,Ti[bi++]=Qi,Ti[bi++]=ka,Ki=e.id,Qi=e.overflow,ka=t}var Rn=null,an=null,be=!1,qa=null,Ai=!1,vf=Error(s(519));function Ya(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Io(Ei(e,t)),vf}function Om(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Ut]=t,e[Gt]=r,i){case"dialog":we("cancel",e),we("close",e);break;case"iframe":case"object":case"embed":we("load",e);break;case"video":case"audio":for(i=0;i<rl.length;i++)we(rl[i],e);break;case"source":we("error",e);break;case"img":case"image":case"link":we("error",e),we("load",e);break;case"details":we("toggle",e);break;case"input":we("invalid",e),bo(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":we("invalid",e);break;case"textarea":we("invalid",e),fs(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||e_(e.textContent,i)?(r.popover!=null&&(we("beforetoggle",e),we("toggle",e)),r.onScroll!=null&&we("scroll",e),r.onScrollEnd!=null&&we("scrollend",e),r.onClick!=null&&(e.onclick=Zi),e=!0):e=!1,e||Ya(t,!0)}function au(t){for(Rn=t.return;Rn;)switch(Rn.tag){case 5:case 31:case 13:Ai=!1;return;case 27:case 3:Ai=!0;return;default:Rn=Rn.return}}function ys(t){if(t!==Rn)return!1;if(!be)return au(t),be=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Wd(t.type,t.memoizedProps)),i=!i),i&&an&&Ya(t),au(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));an=S_(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));an=S_(t)}else e===27?(e=an,lr(t.type)?(t=nh,nh=null,an=t):an=e):an=Rn?Ci(t.stateNode.nextSibling):null;return!0}function wr(){an=Rn=null,be=!1}function _f(){var t=qa;return t!==null&&(ni===null?ni=t:ni.push.apply(ni,t),qa=null),t}function Io(t){qa===null?qa=[t]:qa.push(t)}var xf=Kt(null),Dr=null,va=null;function Wa(t,e,i){te(xf,e._currentValue),e._currentValue=i}function _a(t){t._currentValue=xf.current,Pt(xf)}function ru(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function Sf(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var N=0;N<e.length;N++)if(E.context===e[N]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),ru(c.return,i,t),r||(g=null);break t}c=E.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(s(341));g.lanes|=i,c=g.alternate,c!==null&&(c.lanes|=i),ru(g,i,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,g=l.alternate,g!==null&&(g.lanes|=i),ru(l.return,i,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Ur(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var E=l.type;li(l.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(l===We.current){if(g=l.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ys):t=[Ys])}l=l.return}return t!==null&&Sf(e,t,i,r),e.flags|=262144,t!==null}function su(t){for(t=t.firstContext;t!==null;){if(!li(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Nr(t){Dr=t,va=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ln(t){return Pm(Dr,t)}function ou(t,e){return Dr===null&&Nr(t),Pm(t,e)}function Pm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},va===null){if(t===null)throw Error(s(308));va=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else va=va.next=e;return i}var AS=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},RS=o.unstable_scheduleCallback,CS=o.unstable_NormalPriority,_n={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new AS,data:new Map,refCount:0}}function Bo(t){t.refCount--,t.refCount===0&&RS(CS,function(){t.controller.abort()})}function zm(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var Fo=null;function wS(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Ho=null,Mf=0,Lr=0,Ms=null;function DS(t,e){if(Ho===null){var i=Ho=[];Mf=0,Lr=Bd(),Ms={status:"pending",value:void 0,then:function(r){i.push(r)}}}return Mf++,e.then(Im,Im),e}function Im(){if(--Mf===0&&(Fo=null,Ho!==null)){Ms!==null&&(Ms.status="fulfilled");var t=Ho;Ho=null,Lr=0,Ms=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function US(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Bm=St.S;St.S=function(t,e){if(Dv=H(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&DS(t,e),Fo!==null)for(var i=Hs;i!==null;)zm(i,Fo),i=i.next;if(i=t.types,i!==null){for(var r=Hs;r!==null;)zm(r,i),r=r.next;if(Lr!==0){r=Fo,r===null&&(r=Fo=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Bm!==null&&Bm(t,e)};var Or=Kt(null);function Ef(){var t=Or.current;return t!==null?t:en.pooledCache}function lu(t,e){e===null?te(Or,Or.current):te(Or,e.pool)}function Fm(){var t=Ef();return t===null?null:{parent:_n._currentValue,pool:t}}var Es=Error(s(460)),Tf=Error(s(474)),uu=Error(s(542)),cu={then:function(){}};function Hm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Vm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Zi,Zi),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Xm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Zi,Zi);else{if(t=en,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Xm(t),t}throw zr=e,Es}}function Pr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(zr=i,Es):i}}var zr=null;function Gm(){if(zr===null)throw Error(s(459));var t=zr;return zr=null,t}function Xm(t){if(t===Es||t===uu)throw Error(s(483))}var Ts=null,Vo=0;function fu(t){var e=Vo;return Vo+=1,Ts===null&&(Ts=[]),Vm(Ts,t,e)}function ja(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function du(t,e){throw e.$$typeof===j?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function km(t){function e(Z,V){if(t){var tt=Z.deletions;tt===null?(Z.deletions=[V],Z.flags|=16):tt.push(V)}}function i(Z,V){if(!t)return null;for(;V!==null;)e(Z,V),V=V.sibling;return null}function r(Z){for(var V=new Map;Z!==null;)Z.key===null?V.set(Z.index,Z):V.set(Z.key,Z),Z=Z.sibling;return V}function l(Z,V){return Z=ma(Z,V),Z.index=0,Z.sibling=null,Z}function c(Z,V,tt){return Z.index=tt,t?(tt=Z.alternate,tt!==null?(tt=tt.index,tt<V?(Z.flags|=2,V):tt):(Z.flags|=134217730,V)):(Z.flags|=1048576,V)}function g(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function E(Z,V,tt,vt){return V===null||V.tag!==6?(V=pf(tt,Z.mode,vt),V.return=Z,V):(V=l(V,tt),V.return=Z,V)}function N(Z,V,tt,vt){var Wt=tt.type;return Wt===k?(Z=st(Z,V,tt.props.children,vt,tt.key),ja(Z,tt),Z):V!==null&&(V.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===Tt&&Pr(Wt)===V.type)?(V=l(V,tt.props),ja(V,tt),V.return=Z,V):(V=eu(tt.type,tt.key,tt.props,null,Z.mode,vt),ja(V,tt),V.return=Z,V)}function K(Z,V,tt,vt){return V===null||V.tag!==4||V.stateNode.containerInfo!==tt.containerInfo||V.stateNode.implementation!==tt.implementation?(V=mf(tt,Z.mode,vt),V.return=Z,V):(V=l(V,tt.children||[]),V.return=Z,V)}function st(Z,V,tt,vt,Wt){return V===null||V.tag!==7?(V=Cr(tt,Z.mode,vt,Wt),V.return=Z,V):(V=l(V,tt),V.return=Z,V)}function _t(Z,V,tt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=pf(""+V,Z.mode,tt),V.return=Z,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case w:return tt=eu(V.type,V.key,V.props,null,Z.mode,tt),ja(tt,V),tt.return=Z,tt;case C:return V=mf(V,Z.mode,tt),V.return=Z,V;case Tt:return V=Pr(V),_t(Z,V,tt)}if(At(V)||at(V))return V=Cr(V,Z.mode,tt,null),V.return=Z,V;if(typeof V.then=="function")return _t(Z,fu(V),tt);if(V.$$typeof===ut)return _t(Z,ou(Z,V),tt);du(Z,V)}return null}function W(Z,V,tt,vt){var Wt=V!==null?V.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Wt!==null?null:E(Z,V,""+tt,vt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case w:return tt.key===Wt?N(Z,V,tt,vt):null;case C:return tt.key===Wt?K(Z,V,tt,vt):null;case Tt:return tt=Pr(tt),W(Z,V,tt,vt)}if(At(tt)||at(tt))return Wt!==null?null:st(Z,V,tt,vt,null);if(typeof tt.then=="function")return W(Z,V,fu(tt),vt);if(tt.$$typeof===ut)return W(Z,V,ou(Z,tt),vt);du(Z,tt)}return null}function it(Z,V,tt,vt,Wt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return Z=Z.get(tt)||null,E(V,Z,""+vt,Wt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case w:return Z=Z.get(vt.key===null?tt:vt.key)||null,N(V,Z,vt,Wt);case C:return Z=Z.get(vt.key===null?tt:vt.key)||null,K(V,Z,vt,Wt);case Tt:return vt=Pr(vt),it(Z,V,tt,vt,Wt)}if(At(vt)||at(vt))return Z=Z.get(tt)||null,st(V,Z,vt,Wt,null);if(typeof vt.then=="function")return it(Z,V,tt,fu(vt),Wt);if(vt.$$typeof===ut)return it(Z,V,tt,ou(V,vt),Wt);du(V,vt)}return null}function It(Z,V,tt,vt){for(var Wt=null,Ne=null,oe=V,fe=V=0,yn=null;oe!==null&&fe<tt.length;fe++){oe.index>fe?(yn=oe,oe=null):yn=oe.sibling;var He=W(Z,oe,tt[fe],vt);if(He===null){oe===null&&(oe=yn);break}t&&oe&&He.alternate===null&&e(Z,oe),V=c(He,V,fe),Ne===null?Wt=He:Ne.sibling=He,Ne=He,oe=yn}if(fe===tt.length)return i(Z,oe),be&&ga(Z,fe),Wt;if(oe===null){for(;fe<tt.length;fe++)oe=_t(Z,tt[fe],vt),oe!==null&&(V=c(oe,V,fe),Ne===null?Wt=oe:Ne.sibling=oe,Ne=oe);return be&&ga(Z,fe),Wt}for(oe=r(oe);fe<tt.length;fe++)yn=it(oe,Z,fe,tt[fe],vt),yn!==null&&(t&&(He=yn.alternate,He!==null&&oe.delete(He.key===null?fe:He.key)),V=c(yn,V,fe),Ne===null?Wt=yn:Ne.sibling=yn,Ne=yn);return t&&oe.forEach(function(hr){return e(Z,hr)}),be&&ga(Z,fe),Wt}function ne(Z,V,tt,vt){if(tt==null)throw Error(s(151));for(var Wt=null,Ne=null,oe=V,fe=V=0,yn=null,He=tt.next();oe!==null&&!He.done;fe++,He=tt.next()){oe.index>fe?(yn=oe,oe=null):yn=oe.sibling;var hr=W(Z,oe,He.value,vt);if(hr===null){oe===null&&(oe=yn);break}t&&oe&&hr.alternate===null&&e(Z,oe),V=c(hr,V,fe),Ne===null?Wt=hr:Ne.sibling=hr,Ne=hr,oe=yn}if(He.done)return i(Z,oe),be&&ga(Z,fe),Wt;if(oe===null){for(;!He.done;fe++,He=tt.next())He=_t(Z,He.value,vt),He!==null&&(V=c(He,V,fe),Ne===null?Wt=He:Ne.sibling=He,Ne=He);return be&&ga(Z,fe),Wt}for(oe=r(oe);!He.done;fe++,He=tt.next())He=it(oe,Z,fe,He.value,vt),He!==null&&(t&&(yn=He.alternate,yn!==null&&oe.delete(yn.key===null?fe:yn.key)),V=c(He,V,fe),Ne===null?Wt=He:Ne.sibling=He,Ne=He);return t&&oe.forEach(function(fM){return e(Z,fM)}),be&&ga(Z,fe),Wt}function Se(Z,V,tt,vt){if(typeof tt=="object"&&tt!==null&&tt.type===k&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case w:t:{for(var Wt=tt.key;V!==null;){if(V.key===Wt){if(Wt=tt.type,Wt===k){if(V.tag===7){i(Z,V.sibling),vt=l(V,tt.props.children),ja(vt,tt),vt.return=Z,Z=vt;break t}}else if(V.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===Tt&&Pr(Wt)===V.type){i(Z,V.sibling),vt=l(V,tt.props),ja(vt,tt),vt.return=Z,Z=vt;break t}i(Z,V);break}else e(Z,V);V=V.sibling}tt.type===k?(vt=Cr(tt.props.children,Z.mode,vt,tt.key),ja(vt,tt),vt.return=Z,Z=vt):(vt=eu(tt.type,tt.key,tt.props,null,Z.mode,vt),ja(vt,tt),vt.return=Z,Z=vt)}return g(Z);case C:t:{for(Wt=tt.key;V!==null;){if(V.key===Wt)if(V.tag===4&&V.stateNode.containerInfo===tt.containerInfo&&V.stateNode.implementation===tt.implementation){i(Z,V.sibling),vt=l(V,tt.children||[]),vt.return=Z,Z=vt;break t}else{i(Z,V);break}else e(Z,V);V=V.sibling}vt=mf(tt,Z.mode,vt),vt.return=Z,Z=vt}return g(Z);case Tt:return tt=Pr(tt),Se(Z,V,tt,vt)}if(At(tt))return It(Z,V,tt,vt);if(at(tt)){if(Wt=at(tt),typeof Wt!="function")throw Error(s(150));return tt=Wt.call(tt),ne(Z,V,tt,vt)}if(typeof tt.then=="function")return Se(Z,V,fu(tt),vt);if(tt.$$typeof===ut)return Se(Z,V,ou(Z,tt),vt);du(Z,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,V!==null&&V.tag===6?(i(Z,V.sibling),vt=l(V,tt),vt.return=Z,Z=vt):(i(Z,V),vt=pf(tt,Z.mode,vt),vt.return=Z,Z=vt),g(Z)):i(Z,V)}return function(Z,V,tt,vt){try{Vo=0;var Wt=Se(Z,V,tt,vt);return Ts=null,Wt}catch(oe){if(oe===Es||oe===uu)throw oe;var Ne=$n(29,oe,null,Z.mode);return Ne.lanes=vt,Ne.return=Z,Ne}finally{}}}var Ir=km(!0),qm=km(!1),Za=!1;function bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ka(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Qa(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Xe&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=tu(t),Cm(t,null,i),e}return $l(t,r,e,i),tu(t)}function Go(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,X(t,i)}}function Rf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var g={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var Cf=!1;function Xo(){if(Cf){var t=Ms;if(t!==null)throw t}}function ko(t,e,i,r){Cf=!1;var l=t.updateQueue;Za=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var N=E,K=N.next;N.next=null,g===null?c=K:g.next=K,g=N;var st=t.alternate;st!==null&&(st=st.updateQueue,E=st.lastBaseUpdate,E!==g&&(E===null?st.firstBaseUpdate=K:E.next=K,st.lastBaseUpdate=N))}if(c!==null){var _t=l.baseState;g=0,st=K=N=null,E=c;do{var W=E.lane&-536870913,it=W!==E.lane;if(it?(Ue&W)===W:(r&W)===W){W!==0&&W===Lr&&(Cf=!0),st!==null&&(st=st.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var It=t,ne=E;W=e;var Se=i;switch(ne.tag){case 1:if(It=ne.payload,typeof It=="function"){_t=It.call(Se,_t,W);break t}_t=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=ne.payload,W=typeof It=="function"?It.call(Se,_t,W):It,W==null)break t;_t=O({},_t,W);break t;case 2:Za=!0}}W=E.callback,W!==null&&(t.flags|=64,it&&(t.flags|=8192),it=l.callbacks,it===null?l.callbacks=[W]:it.push(W))}else it={lane:W,tag:E.tag,payload:E.payload,callback:E.callback,next:null},st===null?(K=st=it,N=_t):st=st.next=it,g|=W;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;it=E,E=it.next,it.next=null,l.lastBaseUpdate=it,l.shared.pending=null}}while(!0);st===null&&(N=_t),l.baseState=N,l.firstBaseUpdate=K,l.lastBaseUpdate=st,c===null&&(l.shared.lanes=0),ar|=g,t.lanes=g,t.memoizedState=_t}}function Ym(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function Wm(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Ym(i[t],e)}var Ja=Kt(null),hu=Kt(0);function jm(t,e){t=Ea,te(hu,t),te(Ja,e),Ea=t|e.baseLanes}function wf(){te(hu,Ea),te(Ja,Ja.current)}function Df(){Ea=hu.current,Pt(Ja),Pt(hu)}var On=Kt(null),Vn=null;function $a(t){var e=t.alternate;te(Pn,Pn.current&1),te(On,t),Vn===null&&(e===null||Ja.current!==null||e.memoizedState!==null)&&(Vn=t)}function Uf(t){te(Pn,Pn.current),te(On,t),Vn===null&&(Vn=t)}function Zm(t){t.tag===22?(te(Pn,Pn.current),te(On,t),Vn===null&&(Vn=t)):tr()}function tr(){te(Pn,Pn.current),te(On,On.current)}function ui(t){Pt(On),Vn===t&&(Vn=null),Pt(Pn)}var Pn=Kt(0);function qo(t,e){te(On,On.current),te(Pn,e)}function Nf(t){Pt(Pn),Pt(On),Vn===t&&(Vn=null)}function pu(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||th(i)||eh(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var xa=0,xe=null,Qe=null,xn=null,mu=!1,bs=!1,Br=!1,gu=0,Yo=0,As=null,NS=0;function pn(){throw Error(s(321))}function Lf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!li(t[i],e[i]))return!1;return!0}function Of(t,e,i,r,l,c){return xa=c,xe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,St.H=t===null||t.memoizedState===null?Ng:Lg,Br=!1,c=i(r,l),Br=!1,bs&&(c=Qm(e,i,r,l)),Km(t),c}function Km(t){St.H=Eu;var e=Qe!==null&&Qe.next!==null;if(xa=0,xn=Qe=xe=null,mu=!1,Yo=0,As=null,e)throw Error(s(300));t===null||Sn||(t=t.dependencies,t!==null&&su(t)&&(Sn=!0))}function Qm(t,e,i,r){xe=t;var l=0;do{if(bs&&(As=null),Yo=0,bs=!1,25<=l)throw Error(s(301));if(l+=1,xn=Qe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}St.H=HS,c=e(i,r)}while(bs);return c}function LS(){var t=St.H,e=t.useState()[0];return e=typeof e.then=="function"?Wo(e):e,t=t.useState()[0],(Qe!==null?Qe.memoizedState:null)!==t&&(xe.flags|=1024),e}function Pf(){var t=gu!==0;return gu=0,t}function zf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function If(t){if(mu){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}mu=!1}xa=0,xn=Qe=xe=null,bs=!1,Yo=gu=0,As=null}function Yn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?xe.memoizedState=xn=t:xn=xn.next=t,xn}function vn(){if(Qe===null){var t=xe.alternate;t=t!==null?t.memoizedState:null}else t=Qe.next;var e=xn===null?xe.memoizedState:xn.next;if(e!==null)xn=e,Qe=t;else{if(t===null)throw xe.alternate===null?Error(s(467)):Error(s(310));Qe=t,t={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},xn===null?xe.memoizedState=xn=t:xn=xn.next=t}return xn}function vu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Wo(t){var e=Yo;return Yo+=1,As===null&&(As=[]),t=Vm(As,t,e),e=xe,(xn===null?e.memoizedState:xn.next)===null&&(e=e.alternate,St.H=e===null||e.memoizedState===null?Ng:Lg),t}function _u(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Wo(t);if(t.$$typeof===ft)return;if(t.$$typeof===ut)return Ln(t)}throw Error(s(438,String(t)))}function Bf(t){var e=null,i=xe.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=xe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=vu(),xe.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=De;return e.index++,i}function Sa(t,e){return typeof e=="function"?e(t):e}function xu(t){var e=vn();return Ff(e,Qe,t)}function Ff(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=g=null,N=null,K=e,st=!1;do{var _t=K.lane&-536870913;if(_t!==K.lane?(Ue&_t)===_t:(xa&_t)===_t){var W=K.revertLane;if(W===0)N!==null&&(N=N.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),_t===Lr&&(st=!0);else if((xa&W)===W){K=K.next,W===Lr&&(st=!0);continue}else _t={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},N===null?(E=N=_t,g=c):N=N.next=_t,xe.lanes|=W,ar|=W;_t=K.action,Br&&i(c,_t),c=K.hasEagerState?K.eagerState:i(c,_t)}else W={lane:_t,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},N===null?(E=N=W,g=c):N=N.next=W,xe.lanes|=_t,ar|=_t;K=K.next}while(K!==null&&K!==e);if(N===null?g=c:N.next=E,!li(c,t.memoizedState)&&(Sn=!0,st&&(i=Ms,i!==null)))throw i;t.memoizedState=c,t.baseState=g,t.baseQueue=N,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Hf(t){var e=vn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);li(c,e.memoizedState)||(Sn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function Jm(t,e,i){var r=xe,l=vn(),c=be;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var g=!li((Qe||l).memoizedState,i);if(g&&(l.memoizedState=i,Sn=!0),l=l.queue,Xf(eg.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||g||xn!==null&&(xn.memoizedState.tag&1)!==0,Rs(t?9:8,{destroy:void 0},tg.bind(null,r,l,i,e),null),t){if(r.flags|=2048,en===null)throw Error(s(349));c||(xa&127)!==0||$m(r,e,i)}return i}function $m(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=xe.updateQueue,e===null?(e=vu(),xe.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function tg(t,e,i,r){e.value=i,e.getSnapshot=r,ng(e)&&ig(t)}function eg(t,e,i){return i(function(){ng(e)&&ig(t)})}function ng(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!li(t,i)}catch{return!0}}function ig(t){var e=Rr(t,2);e!==null&&ii(e,t,2)}function Vf(t){var e=Yn();if(typeof t=="function"){var i=t;if(t=i(),Br){dn(!0);try{i()}finally{dn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:t},e}function ag(t,e,i,r){return t.baseState=i,Ff(t,Qe,typeof r=="function"?r:Sa)}function OS(t,e,i,r,l){if(Mu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};St.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,rg(e,c)):(c.next=i.next,e.pending=i.next=c)}}function rg(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=St.T,g={};g.types=c!==null?c.types:null,St.T=g;try{var E=i(l,r),N=St.S;N!==null&&N(g,E),sg(t,e,E)}catch(K){Gf(t,e,K)}finally{c!==null&&g.types!==null&&(c.types=g.types),St.T=c}}else try{c=i(l,r),sg(t,e,c)}catch(K){Gf(t,e,K)}}function sg(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){og(t,e,r)},function(r){return Gf(t,e,r)}):og(t,e,i)}function og(t,e,i){e.status="fulfilled",e.value=i,lg(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,rg(t,i)))}function Gf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,lg(e),e=e.next;while(e!==r)}t.action=null}function lg(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function ug(t,e){return e}function cg(t,e){if(be){var i=en.formState;if(i!==null){t:{var r=xe;if(be){if(an){e:{for(var l=an,c=Ai;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ci(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){an=Ci(l.nextSibling),r=l.data==="F!";break t}}Ya(r)}r=!1}r&&(e=i[0])}}return i=Yn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ug,lastRenderedState:e},i.queue=r,i=wg.bind(null,xe,r),r.dispatch=i,r=Vf(!1),c=jf.bind(null,xe,!1,r.queue),r=Yn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=OS.bind(null,xe,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function fg(t){var e=vn();return dg(e,Qe,t)}function dg(t,e,i){if(e=Ff(t,e,ug)[0],t=xu(Sa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Wo(e)}catch(g){throw g===Es?uu:g}else r=e;e=vn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(xe.flags|=2048,Rs(9,{destroy:void 0},PS.bind(null,l,i),null)),[r,c,t]}function PS(t,e){t.action=e}function hg(t){var e=vn(),i=Qe;if(i!==null)return dg(e,i,t);vn(),e=e.memoizedState,i=vn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function Rs(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=xe.updateQueue,e===null&&(e=vu(),xe.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function pg(){return vn().memoizedState}function Su(t,e,i,r){var l=Yn();xe.flags|=t,l.memoizedState=Rs(1|e,{destroy:void 0},i,r===void 0?null:r)}function yu(t,e,i,r){var l=vn();r=r===void 0?null:r;var c=l.memoizedState.inst;Qe!==null&&r!==null&&Lf(r,Qe.memoizedState.deps)?l.memoizedState=Rs(e,c,i,r):(xe.flags|=t,l.memoizedState=Rs(1|e,c,i,r))}function mg(t,e){Su(8390656,8,t,e)}function Xf(t,e){yu(2048,8,t,e)}function zS(t){xe.flags|=4;var e=xe.updateQueue;if(e===null)e=vu(),xe.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function gg(t){var e=vn().memoizedState;return zS({ref:e,nextImpl:t}),function(){if((Xe&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function vg(t,e){return yu(4,2,t,e)}function _g(t,e){return yu(4,4,t,e)}function xg(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Sg(t,e,i){i=i!=null?i.concat([t]):null,yu(4,4,xg.bind(null,e,t),i)}function kf(){}function yg(t,e){var i=vn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&Lf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function Mg(t,e){var i=vn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&Lf(e,r[1]))return r[0];if(r=t(),Br){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[r,e],r}function qf(t,e,i){return i===void 0||(xa&1073741824)!==0&&(Ue&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=Nv(),xe.lanes|=t,ar|=t,i)}function Eg(t,e,i,r){return li(i,e)?i:Ja.current!==null?(t=qf(t,i,r),li(t,e)||(Sn=!0),t):(xa&106)===0||(xa&1073741824)!==0&&(Ue&261930)===0?(Sn=!0,t.memoizedState=i):(t=Nv(),xe.lanes|=t,ar|=t,e)}function Tg(t,e,i,r,l){var c=Ht.p;Ht.p=c!==0&&8>c?c:8;var g=St.T,E={};E.types=g!==null?g.types:null,St.T=E,jf(t,!1,e,i);try{var N=l(),K=St.S;if(K!==null&&K(E,N),N!==null&&typeof N=="object"&&typeof N.then=="function"){var st=US(N,r);jo(t,e,st,hi(t))}else jo(t,e,r,hi(t))}catch(_t){jo(t,e,{then:function(){},status:"rejected",reason:_t},hi())}finally{Ht.p=c,g!==null&&E.types!==null&&(g.types=E.types),St.T=g}}function IS(){}function Yf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=bg(t).queue;Tg(t,l,e,z,i===null?IS:function(){return Ag(t),i(r)})}function bg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:z,baseState:z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:z},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Ag(t){var e=bg(t);e.next===null&&(e=t.alternate.memoizedState),jo(t,e.next.queue,{},hi())}function Wf(){return Ln(Ys)}function Rg(){return vn().memoizedState}function Cg(){return vn().memoizedState}function BS(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=hi();t=Ka(i);var r=Qa(e,t,i);r!==null&&(ii(r,e,i),Go(r,e,i)),e={cache:yf()},t.payload=e;return}e=e.return}}function FS(t,e,i){var r=hi();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Mu(t)?Dg(e,i):(i=df(t,e,i,r),i!==null&&(ii(i,t,r),Ug(i,e,r)))}function wg(t,e,i){var r=hi();jo(t,e,i,r)}function jo(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Mu(t))Dg(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var g=e.lastRenderedState,E=c(g,i);if(l.hasEagerState=!0,l.eagerState=E,li(E,g))return $l(t,e,l,0),en===null&&Jl(),!1}catch{}finally{}if(i=df(t,e,l,r),i!==null)return ii(i,t,r),Ug(i,e,r),!0}return!1}function jf(t,e,i,r){if(r={lane:2,revertLane:Bd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Mu(t)){if(e)throw Error(s(479))}else e=df(t,i,r,2),e!==null&&ii(e,t,2)}function Mu(t){var e=t.alternate;return t===xe||e!==null&&e===xe}function Dg(t,e){bs=mu=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function Ug(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,X(t,i)}}var Eu={readContext:Ln,use:_u,useCallback:pn,useContext:pn,useEffect:pn,useImperativeHandle:pn,useLayoutEffect:pn,useInsertionEffect:pn,useMemo:pn,useReducer:pn,useRef:pn,useState:pn,useDebugValue:pn,useDeferredValue:pn,useTransition:pn,useSyncExternalStore:pn,useId:pn,useHostTransitionStatus:pn,useFormState:pn,useActionState:pn,useOptimistic:pn,useMemoCache:pn,useCacheRefresh:pn,useEffectEvent:pn},Ng={readContext:Ln,use:_u,useCallback:function(t,e){return Yn().memoizedState=[t,e===void 0?null:e],t},useContext:Ln,useEffect:mg,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,Su(4194308,4,xg.bind(null,e,t),i)},useLayoutEffect:function(t,e){return Su(4194308,4,t,e)},useInsertionEffect:function(t,e){Su(4,2,t,e)},useMemo:function(t,e){var i=Yn();e=e===void 0?null:e;var r=t();if(Br){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Yn();if(i!==void 0){var l=i(e);if(Br){dn(!0);try{i(e)}finally{dn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=FS.bind(null,xe,t),[r.memoizedState,t]},useRef:function(t){var e=Yn();return t={current:t},e.memoizedState=t},useState:function(t){t=Vf(t);var e=t.queue,i=wg.bind(null,xe,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:kf,useDeferredValue:function(t,e){var i=Yn();return qf(i,t,e)},useTransition:function(){var t=Vf(!1);return t=Tg.bind(null,xe,t.queue,!0,!1),Yn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=xe,l=Yn();if(be){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),en===null)throw Error(s(349));(Ue&127)!==0||$m(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,mg(eg.bind(null,r,c,t),[t]),r.flags|=2048,Rs(9,{destroy:void 0},tg.bind(null,r,c,i,e),null),i},useId:function(){var t=Yn(),e=en.identifierPrefix;if(be){var i=Qi,r=Ki;i=(r&~(1<<32-gn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=gu++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=NS++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Wf,useFormState:cg,useActionState:cg,useOptimistic:function(t){var e=Yn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=jf.bind(null,xe,!0,i),i.dispatch=e,[t,e]},useMemoCache:Bf,useCacheRefresh:function(){return Yn().memoizedState=BS.bind(null,xe)},useEffectEvent:function(t){var e=Yn(),i={impl:t};return e.memoizedState=i,function(){if((Xe&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},Lg={readContext:Ln,use:_u,useCallback:yg,useContext:Ln,useEffect:Xf,useImperativeHandle:Sg,useInsertionEffect:vg,useLayoutEffect:_g,useMemo:Mg,useReducer:xu,useRef:pg,useState:function(){return xu(Sa)},useDebugValue:kf,useDeferredValue:function(t,e){var i=vn();return Eg(i,Qe.memoizedState,t,e)},useTransition:function(){var t=xu(Sa)[0],e=vn().memoizedState;return[typeof t=="boolean"?t:Wo(t),e]},useSyncExternalStore:Jm,useId:Rg,useHostTransitionStatus:Wf,useFormState:fg,useActionState:fg,useOptimistic:function(t,e){var i=vn();return ag(i,Qe,t,e)},useMemoCache:Bf,useCacheRefresh:Cg,useEffectEvent:gg},HS={readContext:Ln,use:_u,useCallback:yg,useContext:Ln,useEffect:Xf,useImperativeHandle:Sg,useInsertionEffect:vg,useLayoutEffect:_g,useMemo:Mg,useReducer:Hf,useRef:pg,useState:function(){return Hf(Sa)},useDebugValue:kf,useDeferredValue:function(t,e){var i=vn();return Qe===null?qf(i,t,e):Eg(i,Qe.memoizedState,t,e)},useTransition:function(){var t=Hf(Sa)[0],e=vn().memoizedState;return[typeof t=="boolean"?t:Wo(t),e]},useSyncExternalStore:Jm,useId:Rg,useHostTransitionStatus:Wf,useFormState:hg,useActionState:hg,useOptimistic:function(t,e){var i=vn();return Qe!==null?ag(i,Qe,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:Cg,useEffectEvent:gg};function Zf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:O({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Kf={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=hi(),l=Ka(r);l.payload=e,i!=null&&(l.callback=i),e=Qa(t,l,r),e!==null&&(ii(e,t,r),Go(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=hi(),l=Ka(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Qa(t,l,r),e!==null&&(ii(e,t,r),Go(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=hi(),r=Ka(i);r.tag=2,e!=null&&(r.callback=e),e=Qa(t,r,i),e!==null&&(ii(e,t,i),Go(e,t,i))}};function Og(t,e,i,r,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,g):e.prototype&&e.prototype.isPureReactComponent?!Oo(i,r)||!Oo(l,c):!0}function Pg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Kf.enqueueReplaceState(e,e.state,null)}function Fr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=O({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function zg(t){Ql(t)}function Ig(t){console.error(t)}function Bg(t){Ql(t)}function Tu(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Fg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Qf(t,e,i){return i=Ka(i),i.tag=3,i.payload={element:null},i.callback=function(){Tu(t,e)},i}function Hg(t){return t=Ka(t),t.tag=3,t}function Vg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Fg(e,i,r)}}var g=i.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Fg(e,i,r),typeof l!="function"&&(rr===null?rr=new Set([this]):rr.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function VS(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&Ur(e,i,l,!0),i=On.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Vn===null?qu():i.alternate===null&&mn===0&&(mn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===cu?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),Pd(t,r,l)),!1;case 22:return i.flags|=65536,r===cu?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),Pd(t,r,l)),!1}throw Error(s(435,i.tag))}return Pd(t,r,l),qu(),!1}if(be)return e=On.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==vf&&(t=Error(s(422),{cause:r}),Io(Ei(t,i)))):(r!==vf&&(e=Error(s(423),{cause:r}),Io(Ei(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=Ei(r,i),l=Qf(t.stateNode,r,l),Rf(t,l),mn!==4&&(mn=2)),!1;var c=Error(s(520),{cause:r});if(c=Ei(c,i),nl===null?nl=[c]:nl.push(c),mn!==4&&(mn=2),e===null)return!0;r=Ei(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Qf(i.stateNode,r,t),Rf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(rr===null||!rr.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Hg(l),Vg(l,t,i,r),Rf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Jf=Error(s(461)),Sn=!1;function Tn(t,e,i,r){e.child=t===null?qm(e,null,i,r):Ir(e,t.child,i,r)}function Gg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var g={};for(var E in r)E!=="ref"&&(g[E]=r[E])}else g=r;return Nr(e),r=Of(t,e,i,g,c,l),E=Pf(),t!==null&&!Sn?(zf(t,e,l),ya(t,e,l)):(be&&E&&iu(e),e.flags|=1,Tn(t,e,r,l),e.child)}function Xg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!hf(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,kg(t,e,c,r,l)):(t=eu(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!sd(t,l)){var g=c.memoizedProps;if(i=i.compare,i=i!==null?i:Oo,i(g,r)&&t.ref===e.ref)return ya(t,e,l)}return e.flags|=1,t=ma(c,r),t.ref=e.ref,t.return=e,e.child=t}function kg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(Oo(c,r)&&t.ref===e.ref)if(Sn=!1,e.pendingProps=r=c,sd(t,l))(t.flags&131072)!==0&&(Sn=!0);else return e.lanes=t.lanes,ya(t,e,l)}return $f(t,e,i,r,l)}function qg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return Yg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&lu(e,c!==null?c.cachePool:null),c!==null?jm(e,c):wf(),Zm(e);else return r=e.lanes=536870912,Yg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(lu(e,c.cachePool),jm(e,c),tr(),e.memoizedState=null):(t!==null&&lu(e,null),wf(),tr());return Tn(t,e,l,i),e.child}function Zo(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Yg(t,e,i,r,l){var c=Ef();return c=c===null?null:{parent:_n._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&lu(e,null),wf(),Zm(e),t!==null&&Ur(t,e,r,!0),e.childLanes=l,null}function bu(t,e){return e=Au({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Wg(t,e,i){return Ir(e,t.child,null,i),t=bu(e,e.pendingProps),t.flags|=2,ui(e),e.memoizedState=null,t}function GS(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(be){if(r.mode==="hidden")return t=bu(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Zo(null,t);if(Uf(e),(t=an)?(t=x_(t,Ai),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},i=Dm(t),i.return=e,e.child=i,Rn=e,an=null)):t=null,t===null)throw Ya(e);return e.lanes=536870912,null}return bu(e,r)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(Uf(e),l)if(e.flags&256)e.flags&=-257,e=Wg(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(Sn||Ur(t,e,i,!1),l=(i&t.childLanes)!==0,Sn||l){if(Ja.current===null){if(r=en,r!==null&&(g=Q(r,i),g!==0&&g!==c.retryLane))throw c.retryLane=g,Rr(t,g),ii(r,t,g),Jf;qu()}e=Wg(t,e,i)}else t=c.treeContext,an=Ci(g.nextSibling),Rn=e,be=!0,qa=null,Ai=!1,t!==null&&Lm(e,t),e=bu(e,r),e.flags|=134221824;return e}return t=ma(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Cs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function $f(t,e,i,r,l){return Nr(e),i=Of(t,e,i,r,void 0,l),r=Pf(),t!==null&&!Sn?(zf(t,e,l),ya(t,e,l)):(be&&r&&iu(e),e.flags|=1,Tn(t,e,i,l),e.child)}function jg(t,e,i,r,l,c){return Nr(e),e.updateQueue=null,i=Qm(e,r,i,l),Km(t),r=Pf(),t!==null&&!Sn?(zf(t,e,c),ya(t,e,c)):(be&&r&&iu(e),e.flags|=1,Tn(t,e,i,c),e.child)}function Zg(t,e,i,r,l){if(Nr(e),e.stateNode===null){var c=_s,g=i.contextType;typeof g=="object"&&g!==null&&(c=Ln(g)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Kf,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},bf(e),g=i.contextType,c.context=typeof g=="object"&&g!==null?Ln(g):_s,c.state=e.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Zf(e,i,g,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&Kf.enqueueReplaceState(c,c.state,null),ko(e,r,c,l),Xo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,N=Fr(i,E);c.props=N;var K=c.context,st=i.contextType;g=_s,typeof st=="object"&&st!==null&&(g=Ln(st));var _t=i.getDerivedStateFromProps;st=typeof _t=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,st||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||K!==g)&&Pg(e,c,r,g),Za=!1;var W=e.memoizedState;c.state=W,ko(e,r,c,l),Xo(),K=e.memoizedState,E||W!==K||Za?(typeof _t=="function"&&(Zf(e,i,_t,r),K=e.memoizedState),(N=Za||Og(e,i,N,r,W,K,g))?(st||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=K),c.props=r,c.state=K,c.context=g,r=N):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,Af(t,e),g=e.memoizedProps,st=Fr(i,g),c.props=st,_t=e.pendingProps,W=c.context,K=i.contextType,N=_s,typeof K=="object"&&K!==null&&(N=Ln(K)),E=i.getDerivedStateFromProps,(K=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==_t||W!==N)&&Pg(e,c,r,N),Za=!1,W=e.memoizedState,c.state=W,ko(e,r,c,l),Xo();var it=e.memoizedState;g!==_t||W!==it||Za||t!==null&&t.dependencies!==null&&su(t.dependencies)?(typeof E=="function"&&(Zf(e,i,E,r),it=e.memoizedState),(st=Za||Og(e,i,st,r,W,it,N)||t!==null&&t.dependencies!==null&&su(t.dependencies))?(K||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,it,N),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,it,N)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=it),c.props=r,c.state=it,c.context=N,r=st):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,Cs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Ir(e,t.child,null,l),e.child=Ir(e,null,i,l)):Tn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=ya(t,e,l),t}function Kg(t,e,i,r){return wr(),e.flags|=256,Tn(t,e,i,r),e.child}var td={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ed(t){return{baseLanes:t,cachePool:Fm()}}function nd(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=di),t}function Qg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(Pn.current&2)!==0),g&&(l=!0,e.flags&=-129),g=(e.flags&32)!==0,e.flags&=-33,t===null){if(be){if(l?$a(e):tr(),(t=an)?(t=x_(t,Ai),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ka!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},i=Dm(t),i.return=e,e.child=i,Rn=e,an=null)):t=null,t===null)throw Ya(e);return eh(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(tr(),l=e.mode,c=Au({mode:"hidden",children:c},l),r=Cr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=ed(i),r.childLanes=nd(t,g,i),e.memoizedState=td,Zo(null,r)):($a(e),id(e,c))}var E=t.memoizedState;if(E!==null){var N=E.dehydrated;if(N!==null)return XS(t,e,c,g,r,N,E,i)}return l?(tr(),l=r.fallback,c=e.mode,E=t.child,N=E.sibling,r=ma(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,N!==null?l=ma(N,l):(l=Cr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Zo(null,r),r=e.child,l=t.child.memoizedState,l===null?l=ed(i):(c=l.cachePool,c!==null?(E=_n._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Fm(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=nd(t,g,i),e.memoizedState=td,Zo(t.child,r)):($a(e),i=t.child,t=i.sibling,i=ma(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(g=e.deletions,g===null?(e.deletions=[t],e.flags|=16):g.push(t)),e.child=i,e.memoizedState=null,i)}function id(t,e){return e=Au({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Au(t,e){return t=$n(22,t,null,e),t.lanes=0,t}function Ru(t,e,i){return Ir(e,t.child,null,i),t=id(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function XS(t,e,i,r,l,c,g,E){if(i)return e.flags&256?($a(e),e.flags&=-257,Ru(t,e,E)):e.memoizedState!==null?(tr(),e.child=t.child,e.flags|=128,null):(tr(),c=l.fallback,g=e.mode,l=Au({mode:"visible",children:l.children},g),c=Cr(c,g,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Ir(e,t.child,null,E),l=e.child,l.memoizedState=ed(E),l.childLanes=nd(t,r,E),e.memoizedState=td,Zo(null,l));if($a(e),eh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var N=r.dgst;return r=N,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Io({value:l,source:null,stack:null})),Ru(t,e,E)}if(Sn||Ur(t,e,E,!1),r=(E&t.childLanes)!==0,Sn||r){if(Ja.current!==null)return Ru(t,e,E);if(r=en,r!==null&&(l=Q(r,E),l!==0&&l!==g.retryLane))throw g.retryLane=l,Rr(t,l),ii(r,t,l),Jf;return th(c)||qu(),Ru(t,e,E)}return th(c)?(e.flags|=192,e.child=t.child,null):(t=g.treeContext,an=Ci(c.nextSibling),Rn=e,be=!0,qa=null,Ai=!1,t!==null&&Lm(e,t),e=id(e,l.children),e.flags|=134221824,e)}function Jg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),ru(t.return,e,i)}function $g(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&pu(i)===null&&(e=t),t=t.sibling}return e}function Cu(t,e,i,r,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(g.isBackwards=e,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=i,g.tailMode=l,g.treeForkCount=c)}function ad(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function rd(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var g=Pn.current;if(e.flags&128)return qo(e,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,e.flags|=128):g&=1,qo(e,g),l==="backwards"&&t!==null?(ad(t),Tn(t,e,r,i),ad(t)):Tn(t,e,r,i),r=be?zo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Jg(t,i,e);else if(t.tag===19)Jg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=$g(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,ad(e)),Cu(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&pu(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}Cu(e,!0,i,null,c,r);break;case"together":Cu(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=$g(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),Cu(e,!1,l,i,c,r)}return e.child}function tv(t,e,i){var r=e.pendingProps;return Wa(e,e.type,r.value),Tn(t,e,r.children,i),e.child}function ya(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),ar|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(Ur(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=ma(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=ma(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function sd(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&su(t)))}function kS(t,e,i){switch(e.tag){case 3:U(e,e.stateNode.containerInfo),Wa(e,_n,t.memoizedState.cache),wr();break;case 27:case 5:nt(e);break;case 4:U(e,e.stateNode.containerInfo);break;case 10:Wa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Uf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return $a(e),e.flags|=128,null;r=Ur(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Qg(t,e,i):($a(e),t=ya(t,e,i),t!==null?t.sibling:null)}$a(e);break;case 19:if(e.flags&128)return rd(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(Ur(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return rd(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),qo(e,Pn.current),r)break;return null;case 22:return e.lanes=0,qg(t,e,i,e.pendingProps);case 24:Wa(e,_n,t.memoizedState.cache)}return ya(t,e,i)}function ev(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)Sn=!0;else{if(!sd(t,i)&&(e.flags&128)===0)return Sn=!1,kS(t,e,i);Sn=(t.flags&131072)!==0}else Sn=!1,be&&(e.flags&1048576)!==0&&Nm(e,zo,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=Pr(e.elementType),e.type=t,typeof t=="function")hf(t)?(r=Fr(t,r),e.tag=1,e=Zg(null,e,t,r,i)):(e.tag=0,e=$f(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===q){e.tag=11,e=Gg(null,e,t,r,i);break t}else if(l===Mt){e.tag=14,e=Xg(null,e,t,r,i);break t}else if(l===ut){e.tag=10,e.type=t,e=tv(null,e,i);break t}}throw e=Ot(t)||t,Error(s(306,e,""))}}return e;case 0:return $f(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Fr(r,e.pendingProps),Zg(t,e,r,l,i);case 3:t:{if(U(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,Af(t,e),ko(e,r,null,i);var g=e.memoizedState;if(r=g.cache,Wa(e,_n,r),r!==c.cache&&Sf(e,[_n],i,!0),Xo(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=Kg(t,e,r,i);break t}else if(r!==l){l=Ei(Error(s(424)),e),Io(l),e=Kg(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(an=Ci(t.firstChild),Rn=e,be=!0,qa=null,Ai=!0,i=qm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(wr(),r===l){e=ya(t,e,i);break t}Tn(t,e,r,i)}e=e.child}return e;case 26:return Cs(t,e),t===null?(i=A_(e.type,null,e.pendingProps,null))?e.memoizedState=i:be||(e.stateNode=r_(e.type,e.pendingProps,qe.current,e)):e.memoizedState=A_(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return nt(e),t===null&&be&&(r=e.stateNode=M_(e.type,e.pendingProps,qe.current),Rn=e,Ai=!0,l=an,lr(e.type)?(nh=l,an=Ci(r.firstChild)):an=l),Tn(t,e,e.pendingProps.children,i),Cs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&be&&((l=r=an)&&(r=By(r,e.type,e.pendingProps,Ai),r!==null?(e.stateNode=r,Rn=e,an=Ci(r.firstChild),Ai=!1,l=!0):l=!1),l||Ya(e)),nt(e),l=e.type,c=e.pendingProps,g=t!==null?t.memoizedProps:null,r=c.children,Wd(l,c)?r=null:g!==null&&Wd(l,g)&&(e.flags|=32),e.memoizedState!==null&&(l=Of(t,e,LS,null,null,i),Ys._currentValue=l),Cs(t,e),Tn(t,e,r,i),e.child;case 6:return t===null&&be&&((t=i=an)&&(i=Fy(i,e.pendingProps,Ai),i!==null?(e.stateNode=i,Rn=e,an=null,t=!0):t=!1),t||Ya(e)),null;case 13:return Qg(t,e,i);case 4:return U(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Ir(e,null,r,i):Tn(t,e,r,i),e.child;case 11:return Gg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,Cs(t,e),Tn(t,e,r,i),e.child;case 8:return Tn(t,e,e.pendingProps.children,i),e.child;case 12:return Tn(t,e,e.pendingProps.children,i),e.child;case 10:return tv(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Nr(e),l=Ln(l),r=r(l),e.flags|=1,Tn(t,e,r,i),e.child;case 14:return Xg(t,e,e.type,e.pendingProps,i);case 15:return kg(t,e,e.type,e.pendingProps,i);case 19:return rd(t,e,i);case 31:return GS(t,e,i);case 22:return qg(t,e,i,e.pendingProps);case 24:return Nr(e),r=Ln(_n),t===null?(l=Ef(),l===null&&(l=en,c=yf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},bf(e),Wa(e,_n,l)):((t.lanes&i)!==0&&(Af(t,e),ko(e,null,null,i),Xo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Wa(e,_n,r)):(r=c.cache,Wa(e,_n,r),r!==l.cache&&Sf(e,[_n],i,!0))),Tn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:be&&iu(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:Cs(t,e),Tn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function Ma(t){t.flags|=4}function od(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?D_(e,r):D_(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(zv())t.flags|=8192;else throw zr=cu,Tf}else t.flags&=-16777217}function nv(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!U_(e))if(zv())t.flags|=8192;else throw zr=cu,Tf}function wu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Vt():536870912,t.lanes|=e,Ls|=e)}function Ko(t,e){if(!be)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function rn(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function qS(t,e,i){var r=e.pendingProps;switch(gf(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rn(e),null;case 1:return rn(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),_a(_n),T(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(ys(e)?Ma(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,_f())),rn(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(Ma(e),c!==null?(rn(e),nv(e,c)):(rn(e),od(e,l,null,r,i))):c?c!==t.memoizedState?(Ma(e),rn(e),nv(e,c)):(rn(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ma(e),rn(e),od(e,l,t,r,i)),null;case 27:if(gt(e),i=qe.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&Ma(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return rn(e),e.subtreeFlags&=-33554433,null}t=J.current,ys(e)?Om(e):(t=M_(l,r,i),e.stateNode=t,Ma(e))}return rn(e),e.subtreeFlags&=-33554433,null;case 5:if(gt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&Ma(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return rn(e),e.subtreeFlags&=-33554433,null}if(c=J.current,ys(e))Om(e);else{var g=ol(qe.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(l,{is:r.is}):g.createElement(l)}}c[Ut]=e,c[Gt]=r;t:for(g=e.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break t;for(;g.sibling===null;){if(g.return===null||g.return===e)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}e.stateNode=c;t:switch(In(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ma(e)}}return rn(e),e.subtreeFlags&=-33554433,od(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&Ma(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=qe.current,ys(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=Rn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Ut]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||e_(t.nodeValue,i)),t||Ya(e,!0)}else t=ol(t).createTextNode(r),t[Ut]=e,e.stateNode=t}return rn(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=ys(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=e}else wr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;rn(e),t=!1}else i=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(ui(e),e):(ui(e),null);if((e.flags&128)!==0)throw Error(s(558))}return rn(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=ys(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Ut]=e}else wr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;rn(e),l=!1}else l=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ui(e),e):(ui(e),null)}return ui(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),wu(e,e.updateQueue),rn(e),null);case 4:return T(),t===null&&Gd(e.stateNode.containerInfo),e.flags|=67108864,rn(e),null;case 10:return _a(e.type),rn(e),null;case 19:if(Nf(e),r=e.memoizedState,r===null)return rn(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Ko(r,!1);else{if(mn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=pu(t),c!==null){for(e.flags|=128,Ko(r,!1),t=c.updateQueue,e.updateQueue=t,wu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)wm(i,t),i=i.sibling;return qo(e,Pn.current&1|2),be&&ga(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&H()>Vu&&(e.flags|=128,l=!0,Ko(r,!1),e.lanes=4194304)}else{if(!l)if(t=pu(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,wu(e,t),Ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!be)return rn(e),null}else 2*H()-r.renderingStartTime>Vu&&i!==536870912&&(e.flags|=128,l=!0,Ko(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=H(),t.sibling=null,c=Pn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||be?qo(e,c):(i=c,te(On,e),te(Pn,i),Vn===null&&(Vn=e)),be&&ga(e,r.treeForkCount),t}return rn(e),null;case 22:case 23:return ui(e),Df(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(rn(e),e.subtreeFlags&6&&(e.flags|=8192)):rn(e),i=e.updateQueue,i!==null&&wu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&Pt(Or),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),_a(_n),rn(e),null;case 25:return null;case 30:return e.flags|=33554432,rn(e),null}throw Error(s(156,e.tag))}function YS(t,e){switch(gf(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return _a(_n),T(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return gt(e),null;case 31:if(e.memoizedState!==null){if(ui(e),e.alternate===null)throw Error(s(340));wr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ui(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));wr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Nf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return T(),null;case 10:return _a(e.type),null;case 22:case 23:return ui(e),Df(),t!==null&&Pt(Or),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return _a(_n),null;case 25:return null;default:return null}}function iv(t,e){switch(gf(e),e.tag){case 3:_a(_n),T();break;case 26:case 27:case 5:gt(e);break;case 4:T();break;case 31:e.memoizedState!==null&&ui(e);break;case 13:ui(e);break;case 19:Nf(e);break;case 10:_a(e.type);break;case 22:case 23:ui(e),Df(),t!==null&&Pt(Or);break;case 24:_a(_n)}}function Qo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,g=i.inst;r=c(),g.destroy=r}i=i.next}while(i!==l)}}catch(E){Ze(e,e.return,E)}}function er(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var g=r.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,l=e;var N=i,K=E;try{K()}catch(st){Ze(l,N,st)}}}r=r.next}while(r!==c)}}catch(st){Ze(e,e.return,st)}}function av(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{Wm(e,i)}catch(r){Ze(t,t.return,r)}}}function rv(t,e,i){i.props=Fr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Ze(t,e,r)}}function Ji(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=ha(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=d_(c)),r=l.ref;break;case 7:if(t.stateNode===null){var g=new pi(t);p(t.child,!1,zy,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){Ze(t,e,E)}}function zn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Ze(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Ze(t,e,l)}else i.current=null}function Du(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)__(t.stateNode,e[i])}function sv(t){for(var e=t.return;e!==null&&(ud(e)&&__(t.stateNode,e.stateNode),!ld(e));)e=e.return}function Jo(t){for(var e=t.return;e!==null&&(ud(e)&&Iy(t.stateNode,e.stateNode),!ld(e));)e=e.return}function ld(t){return t.tag===5||t.tag===3||t.tag===27}function ud(t){return t&&t.tag===7&&t.stateNode!==null}function cd(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Ze(t,t.return,l)}}function fd(t,e,i){try{var r=t.stateNode;_y(r,t.type,i,e),r[Gt]=e}catch(l){Ze(t,t.return,l)}}function ov(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&lr(t.type)||t.tag===4}function dd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||ov(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&lr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function hd(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Zi)),Du(t,r),Ae=!0;else if(l!==4&&(l===27&&(Du(t,r),r=null,lr(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(hd(t,e,i,r),t=t.sibling;t!==null;)hd(t,e,i,r),t=t.sibling}function Uu(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),Du(t,r),Ae=!0;else if(l!==4&&(l===27&&(Du(t,r),r=null,lr(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(Uu(t,e,i,r),t=t.sibling;t!==null;)Uu(t,e,i,r),t=t.sibling}function lv(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);In(e,r,i),e[Ut]=t,e[Gt]=i}catch(c){Ze(t,t.return,c)}}var Nu=!1,ci=null;function uv(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Nu=!0)}var $i=null;function cv(){var t=$i;return $i=null,t}var ti=0;function ws(t,e,i,r,l){return ti=0,fv(t.child,e,i,r,l)}function fv(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var E=Kd(g);r.push(E),E.view&&(c=!0)}else c||Kd(g).view&&(c=!0);Nu=!0,c_(g,ti===0?e:e+"_"+ti,i),ti++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||fv(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function ta(t,e){for(;t!==null;)t.tag===5?f_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||ta(t.child,e)),t=t.sibling}function Lu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Lu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=pa(e.default,e.share),e!=="none"&&(ws(t,i,e,null,!1)||ta(t.child,!1))}t=t.sibling}}function pd(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=ha(r,i),c=pa(r.default,i.paired?r.share:r.enter);c!=="none"?ws(t,l,c,null,!1)?(Lu(t),i.paired||e||Is(t,r.onEnter)):ta(t.child,!1):Lu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pd(t,e),t=t.sibling;else Lu(t)}function md(t){if(ci!==null&&ci.size!==0){var e=ci;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=pa(i.default,i.share);if(c!=="none"&&(ws(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Is(t,i.onShare)):ta(t.child,!1)),e.delete(r),e.size===0)break}}}md(t)}t=t.sibling}}}function gd(t){if(t.tag===30){var e=t.memoizedProps,i=ha(e,t.stateNode),r=ci!==null?ci.get(i):void 0,l=pa(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(ws(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ci.delete(i),Is(t,e.onShare)):Is(t,e.onExit):ta(t.child,!1)),ci!==null&&md(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gd(t),t=t.sibling;else ci!==null&&md(t)}function dv(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=ha(e,t.stateNode);e=pa(e.default,e.update),t.flags&=-5,e!=="none"&&ws(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&dv(t);t=t.sibling}}function vd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,ta(t.child,!1))}vd(t)}t=t.sibling}}function Ou(t){if(t.tag===30)t.stateNode.paired=null,ta(t.child,!1),vd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ou(t),t=t.sibling;else vd(t)}function hv(t){for(t=t.child;t!==null;)t.tag===30?ta(t.child,!1):(t.subtreeFlags&33554432)!==0&&hv(t),t=t.sibling}function _d(t,e,i,r,l,c,g){for(var E=!1;e!==null;){if(e.tag===5){var N=e.stateNode;if(c!==null&&ti<c.length){var K=c[ti],st=Kd(N);(K.view||st.view)&&(E=!0);var _t;if(_t=(t.flags&4)===0)if(st.clip)_t=!0;else{_t=K.rect;var W=st.rect;_t=_t.y!==W.y||_t.x!==W.x||_t.height!==W.height||_t.width!==W.width}_t&&(t.flags|=4),st.abs?st=!K.abs:(K=K.rect,st=st.rect,st=K.height!==st.height||K.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&c_(N,ti===0?i:i+"_"+ti,l),E&&(t.flags&4)!==0||($i===null&&($i=[]),$i.push(N,ti===0?r:r+"_"+ti,e.memoizedProps)),ti++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&g?t.flags|=e.flags&32:_d(t,e.child,i,r,l,c,g)&&(E=!0));e=e.sibling}return E}function pv(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=ha(i,r),c=pa(i.default,i.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;ti=0,l=_d(r,E,l,l,c,g,!1),(t.flags&4)!==0&&l&&Is(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&pv(t);t=t.sibling}}var Cn=!1,Ye=!1,ea=!1,xd=!1,mv=typeof WeakSet=="function"?WeakSet:Set,wn=null,na=!1,$o=!1,Pu=!1,Sd=!1;function WS(t,e,i){if(t=t.containerInfo,qd=Ws,t=xm(t),sf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var E=0,N=-1,K=-1,st=0,_t=0,W=t,it=null;e:for(;;){for(var It;W!==r||c!==0&&W.nodeType!==3||(N=E+c),W!==g||l!==0&&W.nodeType!==3||(K=E+l),W.nodeType===3&&(E+=W.nodeValue.length),(It=W.firstChild)!==null;)it=W,W=It;for(;;){if(W===t)break e;if(it===r&&++st===c&&(N=E),it===g&&++_t===l&&(K=E),(It=W.nextSibling)!==null)break;W=it,it=W.parentNode}W=It}r=N===-1||K===-1?null:{start:N,end:K}}else r=null}r=r||{start:0,end:0}}else r=null;for(Yd={focusedElem:t,selectionRange:r},Ws=!1,i=(i&335544064)===i,wn=e,e=i?9270:1024;wn!==null;){if(t=wn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&gd(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&uv(t),zu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&gd(r),zu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&uv(t),zu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,wn=r):(i&&dv(t),zu(i))}}ci=null}function zu(t){for(;wn!==null;){var e=wn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var g=Fr(e.type,l);i=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){Ze(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)$d(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":$d(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ha(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=pa(l.default,l.update),l!=="none"&&ws(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,wn=r;break}wn=e.return}}function gv(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:ia(t,i),r&4&&Qo(5,i);break;case 1:if(ia(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(g){Ze(i,i.return,g)}else{var l=Fr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Ze(i,i.return,g)}}r&64&&av(i),r&512&&Ji(i,i.return);break;case 3:if(ia(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{Wm(t,e)}catch(g){Ze(i,i.return,g)}}break;case 27:e===null&&r&4&&lv(i);case 26:case 5:ia(t,i),e===null&&r&4&&cd(i),r&512&&Ji(i,i.return);break;case 12:ia(t,i);break;case 31:ia(t,i),r&4&&Sv(t,i);break;case 13:ia(t,i),r&4&&yv(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=ry.bind(null,i),Hy(t,i))));break;case 22:if(r=i.memoizedState!==null||Cn,!r){var c=e!==null&&e.memoizedState!==null||Ye;e=Cn,l=Ye,Cn=r,(Ye=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Fi(t,i,r)):ia(t,i),Cn=e,Ye=l}break;case 30:ia(t,i),r&512&&Ji(i,i.return);break;case 7:r&512&&Ji(i,i.return);default:ia(t,i)}}function yd(t,e){for(t=t.child;t!==null;)vv(t,e),t=t.sibling}function vv(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(N){Ze(t,t.return,N)}Md(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Ae=!0}catch(N){Ze(t,t.return,N)}break;case 18:try{var E=t.stateNode;e?u_(E,!0):u_(t.stateNode,!1)}catch(N){Ze(t,t.return,N)}break;case 22:case 23:t.memoizedState===null&&yd(t,e);break;default:yd(t,e)}}function Md(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:vv(i,r);break t;case 22:i.memoizedState===null&&Md(i,r);break t;default:Md(i,r)}}t=t.sibling}}function _v(t){var e=t.alternate;e!==null&&(t.alternate=null,_v(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&re(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var fn=null,ei=!1;function Ii(t,e,i){for(i=i.child;i!==null;)xv(t,e,i),i=i.sibling}function xv(t,e,i){if(ee&&typeof ee.onCommitFiberUnmount=="function")try{ee.onCommitFiberUnmount(Me,i)}catch{}switch(i.tag){case 26:Ye||zn(i,e),Ii(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Ye&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Ye||zn(i,e),Jo(i);var r=fn,l=ei;lr(i.type)&&(fn=i.stateNode,ei=!1),Ii(t,e,i),E_(i.stateNode,i.type,i.memoizedProps),fn=r,ei=l;break;case 5:Ye||zn(i,e),Jo(i);case 6:if(i.tag===6&&Jo(i),r=fn,l=ei,fn=null,Ii(t,e,i),fn=r,ei=l,fn!==null)if(ei)try{(fn.nodeType===9?fn.body:fn.nodeName==="HTML"?fn.ownerDocument.body:fn).removeChild(i.stateNode),Ae=!0}catch(c){Ze(i,e,c)}else try{fn.removeChild(i.stateNode),Ae=!0}catch(c){Ze(i,e,c)}break;case 18:fn!==null&&(ei?(t=fn,l_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),js(t)):l_(fn,i.stateNode));break;case 4:r=fn,l=ei,fn=i.stateNode.containerInfo,ei=!0,Ii(t,e,i),fn=r,ei=l;break;case 0:case 11:case 14:case 15:er(2,i,e),Ye||er(4,i,e),Ii(t,e,i);break;case 1:Ye||(zn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&rv(i,e,r)),Ii(t,e,i);break;case 21:Ii(t,e,i);break;case 22:Ye=(r=Ye)||i.memoizedState!==null,Ii(t,e,i),Ye=r;break;case 30:zn(i,e),Ii(t,e,i);break;case 7:Ye||zn(i,e),Ii(t,e,i);break;default:Ii(t,e,i)}}function Sv(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{js(t)}catch(i){Ze(e,e.return,i)}}}function yv(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{js(t)}catch(i){Ze(e,e.return,i)}}function jS(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new mv),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new mv),e;default:throw Error(s(435,t.tag))}}function Iu(t,e){var i=jS(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=sy.bind(null,t,r);r.then(l,l)}})}function Wn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],g=t,E=e,N=E;t:for(;N!==null;){switch(N.tag){case 27:if(lr(N.type)){fn=N.stateNode,ei=!1;break t}break;case 5:fn=N.stateNode,ei=!1;break t;case 3:case 4:fn=N.stateNode.containerInfo,ei=!0;break t}N=N.return}if(fn===null)throw Error(s(160));xv(g,E,c),fn=null,ei=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Mv(e,t,i),e=e.sibling}var Bi=null;function Mv(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}Wn(e,t,i),jn(t),l&4&&(er(3,t,t.return),Qo(3,t),er(5,t,t.return));break;case 1:Wn(e,t,i),jn(t),l&512&&(Ye||r===null||zn(r,r.return)),l&64&&Cn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Bi,Wn(e,t,i),jn(t),l&512&&(Ye||r===null||zn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Cn)t.stateNode=r_(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Ve]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),In(r,e,i),r[Ut]=t,Re(r),e=r;break t;case"link":if(c=w_("link","href",l).get(e+(i.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(g,1);break e}}r=l.createElement(e),In(r,e,i),l.head.appendChild(r);break;case"meta":if(c=w_("meta","content",l).get(e+(i.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(g,1);break e}}r=l.createElement(e),In(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Ut]=t,Re(r),e=r}t.stateNode=e}else Cn||sh(c,t.type,t.stateNode);else t.stateNode=C_(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Ye||e.parentNode.removeChild(e)):l.count--,i===null?Cn||sh(c,t.type,t.stateNode):C_(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&fd(t,t.memoizedProps,r.memoizedProps);break;case 27:Wn(e,t,i),jn(t),l&512&&(Ye||r===null||zn(r,r.return)),r!==null&&l&4&&fd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=ea,ea=!1,Wn(e,t,i),ea=c,jn(t),l&512&&(Ye||r===null||zn(r,r.return)),t.flags&32){e=t.stateNode;try{Va(e,""),Ae=!0}catch(st){Ze(t,t.return,st)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,fd(t,e,r!==null?r.memoizedProps:e)),l&1024&&(xd=!0);break;case 6:if(Wn(e,t,i),jn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Ae=!0}catch(st){Ze(t,t.return,st)}}break;case 3:if(Ae=!1,Ju=null,c=Bi,Bi=ll(e.containerInfo),Wn(e,t,i),Bi=c,jn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{js(e.containerInfo)}catch(st){Ze(t,t.return,st)}xd&&(xd=!1,Ev(t)),Ae=!1;break;case 4:l=ea,ea=Cn,r=Oi(),c=Bi,Bi=ll(t.stateNode.containerInfo),Wn(e,t,i),jn(t),Bi=c,Ae&&$o&&(Pu=!0),Ae=r,ea=l;break;case 12:Wn(e,t,i),jn(t);break;case 31:Wn(e,t,i),jn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Iu(t,e)));break;case 13:Wn(e,t,i),jn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Hu=H()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Iu(t,e)));break;case 22:c=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var E=Cn,N=Ye,K=ea;Cn=E||c,ea=K||c,Ye=N||g,Wn(e,t,i),Ye=N,ea=K,Cn=E,jn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||g||Cn||Ye||(e=g||Ye,i=Cn,r=Ye,Cn=c||Cn,Ye=e,nr(t,2),Cn=i,Ye=r),!c&&ea||yd(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,Iu(t,i))));break;case 19:Wn(e,t,i),jn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Iu(t,e)));break;case 30:l&512&&(Ye||r===null||zn(r,r.return)),l=Oi(),c=$o,g=(i&335544064)===i,E=t.memoizedProps,$o=g&&pa(E.default,E.update)!=="none",Wn(e,t,i),jn(t),g&&r!==null&&Ae&&(t.flags|=4),$o=c,Ae=l;break;case 21:break;case 7:l&512&&(Ye||r===null||zn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Wn(e,t,i),jn(t)}}function jn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(ov(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(ud(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(ld(l))break;l=l.return}var g=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,N=dd(t);Uu(t,N,E,g);break;case 5:var K=i.stateNode;i.flags&32&&(Va(K,""),i.flags&=-33);var st=dd(t);Uu(t,st,K,g);break;case 3:case 4:var _t=i.stateNode.containerInfo,W=dd(t);hd(t,W,_t,g);break;default:throw Error(s(161))}}catch(it){Ze(t,t.return,it)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Ev(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;Ev(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Ws=!0,e.reset(),Ws=!1),t=t.sibling}}function Ds(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)Tv(e,t),e=e.sibling;else pv(e)}function Tv(t,e){var i=t.alternate;if(i===null)pd(t,!1);else switch(t.tag){case 3:if(Sd=na=!1,cv(),Ds(e,t),!na&&!Pu){if(t=$i,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];f_(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sd=!0}$i=null;break;case 5:Ds(e,t);break;case 4:r=na,na=!1,Ds(e,t),na&&(Pu=!0),na=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?pd(t,!1):Ds(e,t));break;case 30:r=na,l=cv(),na=!1,Ds(e,t),na&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;e=ha(c,g),g=ha(i.memoizedProps,g);var E=pa(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,ti=0,e=_d(t,i,e,g,E,c,!0),ti!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Is(t,t.memoizedProps.onUpdate),$i=l):l!==null&&(l.push.apply(l,$i),$i=l),na=(t.flags&32)!==0?!0:r;break;default:Ds(e,t)}}function ia(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)gv(t,e.alternate,e),e=e.sibling}function nr(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:er(4,i,i.return),nr(i,r);break;case 1:zn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&rv(i,i.return,l),nr(i,r);break;case 27:(r&2)!==0&&E_(i.stateNode,i.type,i.memoizedProps);case 5:zn(i,i.return),i.tag!==5&&i.tag!==27||Jo(i),nr(i,r);break;case 6:Jo(i);break;case 26:zn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Ye||l.parentNode.removeChild(l),nr(i,r);break;case 22:i.memoizedState===null&&nr(i,r);break;case 30:zn(i,i.return),nr(i,r);break;case 7:zn(i,i.return);default:nr(i,r)}t=t.sibling}}function Fi(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,g=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Fi(l,c,i),Qo(4,c);break;case 1:if(Fi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Ze(r,r.return,st)}if(r=c,l=r.updateQueue,l!==null){var N=r.stateNode;try{var K=l.shared.hiddenCallbacks;if(K!==null)for(l.shared.hiddenCallbacks=null,l=0;l<K.length;l++)Ym(K[l],N)}catch(st){Ze(r,r.return,st)}}E&&g&64&&av(c),Ji(c,c.return);break;case 27:(i&2)!==0&&lv(c);case 5:c.tag!==5&&c.tag!==27||sv(c),Fi(l,c,i),E&&r===null&&g&4&&cd(c),Ji(c,c.return);break;case 6:sv(c);break;case 26:N=c.stateNode,c.memoizedState!==null||N===null||Cn||sh(ll(N.ownerDocument),c.type,N),Fi(l,c,i),E&&r===null&&g&4&&cd(c),Ji(c,c.return);break;case 12:Fi(l,c,i);break;case 31:Fi(l,c,i),E&&g&4&&Sv(l,c);break;case 13:Fi(l,c,i),E&&g&4&&yv(l,c);break;case 22:c.memoizedState===null&&Fi(l,c,i),Ji(c,c.return);break;case 30:Fi(l,c,i),Ji(c,c.return);break;case 7:Ji(c,c.return);default:Fi(l,c,i)}e=e.sibling}}function Ed(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Bo(i))}function Td(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Bo(t))}function Ri(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)bv(t,e,i,r),e=e.sibling;else l&&hv(e)}function bv(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Ou(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:Ri(t,e,i,r),c&2048&&Qo(9,e);break;case 1:Ri(t,e,i,r);break;case 3:Ri(t,e,i,r),l&&Sd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&Bo(c)));break;case 12:if(c&2048){Ri(t,e,i,r),c=e.stateNode;try{var g=e.memoizedProps,E=g.id,N=g.onPostCommit;typeof N=="function"&&N(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(K){Ze(e,e.return,K)}}else Ri(t,e,i,r);break;case 31:Ri(t,e,i,r);break;case 13:Ri(t,e,i,r);break;case 23:break;case 22:g=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&Ou(E),g._visibility&2?Ri(t,e,i,r):tl(t,e)):(l&&E!==null&&E.memoizedState!==null&&Ou(e),g._visibility&2?Ri(t,e,i,r):(g._visibility|=2,Us(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&Ed(E,e);break;case 24:Ri(t,e,i,r),c&2048&&Td(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(ta(c.child,!0),ta(e.child,!0))),Ri(t,e,i,r);break;default:Ri(t,e,i,r)}}function Us(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,g=e,E=i,N=r,K=g.flags;switch(g.tag){case 0:case 11:case 15:Us(c,g,E,N,l),Qo(8,g);break;case 23:break;case 22:var st=g.stateNode;g.memoizedState!==null?st._visibility&2?Us(c,g,E,N,l):tl(c,g):(st._visibility|=2,Us(c,g,E,N,l)),l&&K&2048&&Ed(g.alternate,g);break;case 24:Us(c,g,E,N,l),l&&K&2048&&Td(g.alternate,g);break;default:Us(c,g,E,N,l)}e=e.sibling}}function tl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:tl(i,r),l&2048&&Ed(r.alternate,r);break;case 24:tl(i,r),l&2048&&Td(r.alternate,r);break;default:tl(i,r)}e=e.sibling}}var Hr=8192;function Vr(t,e,i){if(t.subtreeFlags&Hr)for(t=t.child;t!==null;)Av(t,e,i),t=t.sibling}function Av(t,e,i){switch(t.tag){case 26:Vr(t,e,i),t.flags&Hr&&(t.memoizedState!==null?tM(i,Bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&L_(i,t)));break;case 5:Vr(t,e,i),t.flags&Hr&&(t=t.stateNode,(e&335544128)===e&&L_(i,t));break;case 3:case 4:var r=Bi;Bi=ll(t.stateNode.containerInfo),Vr(t,e,i),Bi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Hr,Hr=16777216,Vr(t,e,i),Hr=r):Vr(t,e,i));break;case 30:if((t.flags&Hr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ci===null&&(ci=new Map),ci.set(r,l)}Vr(t,e,i);break;default:Vr(t,e,i)}}function Rv(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function el(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];wn=r,wv(r,t)}Rv(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Cv(t),t=t.sibling}function Cv(t){switch(t.tag){case 0:case 11:case 15:el(t),t.flags&2048&&er(9,t,t.return);break;case 3:el(t);break;case 12:el(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Bu(t)):el(t);break;default:el(t)}}function Bu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];wn=r,wv(r,t)}Rv(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:er(8,e,e.return),Bu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,Bu(e));break;default:Bu(e)}t=t.sibling}}function wv(t,e){for(;wn!==null;){var i=wn;switch(i.tag){case 0:case 11:case 15:er(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Bo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,wn=r;else t:for(i=t;wn!==null;){r=wn;var l=r.sibling,c=r.return;if(_v(r),r===i){wn=null;break t}if(l!==null){l.return=c,wn=l;break t}wn=c}}}var ZS={getCacheForType:function(t){var e=Ln(_n),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Ln(_n).controller.signal}},KS=typeof WeakMap=="function"?WeakMap:Map,Xe=0,en=null,Ce=null,Ue=0,je=0,fi=null,ir=!1,Ns=!1,bd=!1,Ea=0,mn=0,ar=0,Gr=0,Fu=0,di=0,Ls=0,nl=null,ni=null,Ad=!1,Hu=0,Dv=0,Vu=1/0,Gu=null,rr=null,hn=0,Hi=null,Xr=null,aa=0,Rd=0,Cd=null,Uv=null,Os=null,Ps=null,zs=null,il=0,Xu=null;function hi(){return(Xe&2)!==0&&Ue!==0?Ue&-Ue:St.T!==null?Bd():mt()}function Nv(){if(di===0)if((Ue&536870912)===0||be){var t=oi;oi<<=1,(oi&3932160)===0&&(oi=262144),di=t}else di=536870912;return t=On.current,t!==null&&(t.flags|=32),di}function Is(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=d_(ha(t.memoizedProps,i))),Ps===null&&(Ps=[]),Ps.push(e.bind(null,r))}}function ii(t,e,i){(t===en&&(je===2||je===9)||t.cancelPendingCommit!==null)&&(Bs(t,0),sr(t,Ue,di,!1)),le(t,i),((Xe&2)===0||t!==en)&&(t===en&&((Xe&2)===0&&(Gr|=i),mn===4&&sr(t,Ue,di,!1)),ra(t))}function Lv(t,e,i){if((Xe&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Li(t,e),l=r?$S(t,e):Dd(t,e,!0),c=r;do{if(l===0){Ns&&!r&&sr(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!QS(i)){l=Dd(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){e=g;t:{var E=t;l=nl;var N=E.current.memoizedState.isDehydrated;if(N&&(Bs(E,g).flags|=256),g=Dd(E,g,!1),g!==2&&g!==6){if(bd&&!N){E.errorRecoveryDisabledLanes|=c,Gr|=c,l=4;break t}c=ni,ni=l,c!==null&&(ni===null?ni=c:ni.push.apply(ni,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){Bs(t,0),sr(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:sr(r,e,di,!ir);break t;case 2:ni=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=Hu+300-H(),10<l)){if(sr(r,e,di,!ir),ji(r,0,!0)!==0)break t;aa=e,r.timeoutHandle=Zd(Ov.bind(null,r,i,ni,Gu,Ad,e,di,Gr,Ls,ir,c,"Throttled",-0,0),l);break t}Ov(r,i,ni,Gu,Ad,e,di,Gr,Ls,ir,c,null,-0,0)}}break}while(!0);ra(t)}function Ov(t,e,i,r,l,c,g,E,N,K,st,_t,W,it){t.timeoutHandle=-1;var It=e.subtreeFlags,ne=(c&335544064)===c;if(_t=null,(ne||It&8192||(It&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},ci=null,Av(e,c,_t),ne&&(It=_t,ne=t.containerInfo,ne=(ne.nodeType===9?ne:ne.ownerDocument).__reactViewTransition,ne!=null&&(It.count++,It.waitingForViewTransition=!0,It=fl.bind(It),ne.finished.then(It,It))),It=(c&62914560)===c?Hu-H():(c&4194048)===c?Dv-H():0,It=eM(_t,It),It!==null)){aa=c,t.cancelPendingCommit=It(Gv.bind(null,t,e,c,i,r,l,g,E,N,K,st,_t,null,W,it)),sr(t,c,g,!K);return}Gv(t,e,c,i,r,l,g,E,N,K,st,_t)}function QS(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!li(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function sr(t,e,i,r){e=Tr(t,e),e&=~Fu,e&=~Gr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-gn(l),g=1<<c;r[c]=-1,l&=~g}i!==0&&b(t,i,e)}function ku(){return(Xe&6)===0?(al(0),!1):!0}function wd(){if(Ce!==null){if(je===0)var t=Ce.return;else t=Ce,va=Dr=null,If(t),Ts=null,Vo=0,t=Ce;for(;t!==null;)iv(t.alternate,t),t=t.return;Ce=null}}function Bs(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,yy(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),aa=0,wd(),en=t,Ce=i=ma(t.current,null),Ue=e,je=0,fi=null,ir=!1,Ns=Li(t,e),bd=!1,Ls=di=Fu=Gr=ar=mn=0,ni=nl=null,Ad=!1,Ea=Tr(t,e),Jl(),i}function Pv(t,e){xe=null,St.H=Eu,e===Es||e===uu?(e=Gm(),je=3):e===Tf?(e=Gm(),je=4):je=e===Jf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,fi=e,Ce===null&&(mn=1,Tu(t,Ei(e,t.current)))}function zv(){var t=On.current;return t===null?!0:(Ue&4194048)===Ue?Vn===null:(Ue&62914560)===Ue||(Ue&536870912)!==0?t===Vn:!1}function Iv(){var t=St.H;return St.H=Eu,t===null?Eu:t}function Bv(){var t=St.A;return St.A=ZS,t}function qu(){mn=4,ir||(Ue&4194048)!==Ue&&On.current!==null||(Ns=!0),(ar&134217727)===0&&(Gr&134217727)===0||en===null||sr(en,Ue,di,!1)}function Dd(t,e,i){var r=Xe;Xe|=2;var l=Iv(),c=Bv();(en!==t||Ue!==e)&&(Gu=null,Bs(t,e)),e=!1;var g=mn;t:do try{if(je!==0&&Ce!==null){var E=Ce,N=fi;switch(je){case 8:wd(),g=6;break t;case 3:case 2:case 9:case 6:On.current===null&&(e=!0);var K=je;if(je=0,fi=null,Fs(t,E,N,K),i&&Ns){g=0;break t}break;default:K=je,je=0,fi=null,Fs(t,E,N,K)}}JS(),g=mn;break}catch(st){Pv(t,st)}while(!0);return e&&t.shellSuspendCounter++,va=Dr=null,Xe=r,St.H=l,St.A=c,Ce===null&&(en=null,Ue=0,Jl()),g}function JS(){for(;Ce!==null;)Fv(Ce)}function $S(t,e){var i=Xe;Xe|=2;var r=Iv(),l=Bv();en!==t||Ue!==e?(Gu=null,Vu=H()+500,Bs(t,e)):Ns=Li(t,e);t:do try{if(je!==0&&Ce!==null){e=Ce;var c=fi;e:switch(je){case 1:je=0,fi=null,Fs(t,e,c,1);break;case 2:case 9:if(Hm(c)){je=0,fi=null,Hv(e);break}e=function(){je!==2&&je!==9||en!==t||(je=7),ra(t)},c.then(e,e);break t;case 3:je=7;break t;case 4:je=5;break t;case 7:Hm(c)?(je=0,fi=null,Hv(e)):(je=0,fi=null,Fs(t,e,c,7));break;case 5:var g=null;switch(Ce.tag){case 26:g=Ce.memoizedState;case 5:case 27:var E=Ce;if(g?U_(g):E.stateNode.complete){je=0,fi=null;var N=E.sibling;if(N!==null)Ce=N;else{var K=E.return;K!==null?(Ce=K,Yu(K)):Ce=null}break e}}je=0,fi=null,Fs(t,e,c,5);break;case 6:je=0,fi=null,Fs(t,e,c,6);break;case 8:wd(),mn=6;break t;default:throw Error(s(462))}}ty();break}catch(st){Pv(t,st)}while(!0);return va=Dr=null,St.H=r,St.A=l,Xe=i,Ce!==null?0:(en=null,Ue=0,Jl(),mn)}function ty(){for(;Ce!==null&&!zt();)Fv(Ce)}function Fv(t){var e=ev(t.alternate,t,Ea);t.memoizedProps=t.pendingProps,e===null?Yu(t):Ce=e}function Hv(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=jg(i,e,e.pendingProps,e.type,void 0,Ue);break;case 11:e=jg(i,e,e.pendingProps,e.type.render,e.ref,Ue);break;case 5:If(e);var r=e;r===Rn&&(be?(au(r),r.tag===5&&r.stateNode!=null&&(an=r.stateNode)):(au(r),be=!0));default:iv(i,e),e=Ce=wm(e,Ea),e=ev(i,e,Ea)}t.memoizedProps=t.pendingProps,e===null?Yu(t):Ce=e}function Fs(t,e,i,r){va=Dr=null,If(e),Ts=null,Vo=0;var l=e.return;try{if(VS(t,l,e,i,Ue)){mn=1,Tu(t,Ei(i,t.current)),Ce=null;return}}catch(c){if(l!==null)throw Ce=l,c;mn=1,Tu(t,Ei(i,t.current)),Ce=null;return}e.flags&32768?(be||r===1?t=!0:Ns||(Ue&536870912)!==0?t=!1:(ir=t=!0,(r===2||r===9||r===3||r===6)&&(r=On.current,r!==null&&r.tag===13&&(r.flags|=16384))),Vv(e,t)):Yu(e)}function Yu(t){var e=t;do{if((e.flags&32768)!==0){Vv(e,ir);return}t=e.return;var i=qS(e.alternate,e,Ea);if(i!==null){Ce=i;return}if(e=e.sibling,e!==null){Ce=e;return}Ce=e=t}while(e!==null);mn===0&&(mn=5)}function Vv(t,e){do{var i=YS(t.alternate,t);if(i!==null){i.flags&=32767,Ce=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){Ce=t;return}Ce=t=i}while(t!==null);mn=6,Ce=null}function Gv(t,e,i,r,l,c,g,E,N,K,st,_t){t.cancelPendingCommit=null;do Wu();while(hn!==0);if((Xe&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===en&&(Ce=en=null,Ue=0),Xr=e,Hi=t,aa=i,Cd=l,Uv=r,ey(t,e,i,g,E,N,_t)}}function ey(t,e,i,r,l,c,g){var E=e.lanes|e.childLanes;if(Rd=E,E|=ff,on(t,i,E,r,l,c),Ps=null,(i&335544064)===i?(zs=wS(t),r=10262):(zs=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,oy(yt,function(){return Od(),null})):(t.callbackNode=null,t.callbackPriority=0),Nu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=St.T,St.T=null,l=Ht.p,Ht.p=2,c=Xe,Xe|=4;try{WS(t,e,i)}finally{Xe=c,Ht.p=l,St.T=r}}hn=1,Nu?Os=Ry(g,t.containerInfo,zs,Ud,Nd,iy,Ld,Od,ny):(Ud(),Nd(),Ld())}function ny(t){if(hn!==0){var e=Hi.onRecoverableError;e(t,{componentStack:null})}}function iy(){hn===3&&(hn=0,Tv(Xr,Hi),hn=4)}function Ud(){if(hn===1){hn=0;var t=Hi,e=Xr,i=aa,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=St.T,St.T=null;var l=Ht.p;Ht.p=2;var c=Xe;Xe|=4;try{$o=Pu=!1,Mv(e,t,i),i=Yd;var g=xm(t.containerInfo),E=i.focusedElem,N=i.selectionRange;if(g!==E&&E&&E.ownerDocument&&_m(E.ownerDocument.documentElement,E)){if(N!==null&&sf(E)){var K=N.start,st=N.end;if(st===void 0&&(st=K),"selectionStart"in E)E.selectionStart=K,E.selectionEnd=Math.min(st,E.value.length);else{var _t=E.ownerDocument||document,W=_t&&_t.defaultView||window;if(W.getSelection){var it=W.getSelection(),It=E.textContent.length,ne=Math.min(N.start,It),Se=N.end===void 0?ne:Math.min(N.end,It);!it.extend&&ne>Se&&(g=Se,Se=ne,ne=g);var Z=vm(E,ne),V=vm(E,Se);if(Z&&V&&(it.rangeCount!==1||it.anchorNode!==Z.node||it.anchorOffset!==Z.offset||it.focusNode!==V.node||it.focusOffset!==V.offset)){var tt=_t.createRange();tt.setStart(Z.node,Z.offset),it.removeAllRanges(),ne>Se?(it.addRange(tt),it.extend(V.node,V.offset)):(tt.setEnd(V.node,V.offset),it.addRange(tt))}}}}for(_t=[],it=E;it=it.parentNode;)it.nodeType===1&&_t.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<_t.length;E++){var vt=_t[E];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}Ws=!!qd,Yd=qd=null}finally{Xe=c,Ht.p=l,St.T=r}}t.current=e,hn=2}}function Nd(){if(hn===2){hn=0;var t=Hi,e=Xr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=St.T,St.T=null;var r=Ht.p;Ht.p=2;var l=Xe;Xe|=4;try{gv(t,e.alternate,e)}finally{Xe=l,Ht.p=r,St.T=i}}hn=3}}function Ld(){if(hn===4||hn===3){hn=0;var t=Os;Os=null,he();var e=Hi,i=Xr,r=aa,l=Uv,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?hn=5:(hn=0,Xr=Hi=null,Xv(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(rr=null),F(r),i=i.stateNode,ee&&typeof ee.onCommitFiberRoot=="function")try{ee.onCommitFiberRoot(Me,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=St.T,c=Ht.p,Ht.p=2,St.T=null;try{for(var g=e.onRecoverableError,E=0;E<l.length;E++){var N=l[E];g(N.value,{componentStack:N.stack})}}finally{St.T=i,Ht.p=c}}if(l=Ps,g=zs,zs=null,l!==null&&(Ps=null,g===null&&(g=[]),t!==null))for(N=0;N<l.length;N++)i=(0,l[N])(g),i!==void 0&&t.finished.finally(i);(aa&3)!==0&&Wu(),ra(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===Xu?il++:(il=0,Xu=e):(il=0,Xu=null),al(0)}}function Xv(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Bo(e)))}function Wu(){return Os!==null&&(Os.skipTransition(),Os=null),Ud(),Nd(),Ld(),Od()}function Od(){if(hn!==5)return!1;var t=Hi,e=Rd;Rd=0;var i=F(aa),r=St.T,l=Ht.p;try{Ht.p=32>i?32:i,St.T=null,i=Cd,Cd=null;var c=Hi,g=aa;if(hn=0,Xr=Hi=null,aa=0,(Xe&6)!==0)throw Error(s(331));var E=Xe;if(Xe|=4,Cv(c.current),bv(c,c.current,g,i),Xe=E,al(0,!1),ee&&typeof ee.onPostCommitFiberRoot=="function")try{ee.onPostCommitFiberRoot(Me,c)}catch{}return!0}finally{Ht.p=l,St.T=r,Xv(t,e)}}function kv(t,e,i){e=Ei(i,e),e=Qf(t.stateNode,e,2),t=Qa(t,e,2),t!==null&&(le(t,2),ra(t))}function Ze(t,e,i){if(t.tag===3)kv(t,t,i);else for(;e!==null;){if(e.tag===3){kv(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(rr===null||!rr.has(r))){t=Ei(i,t),i=Hg(2),r=Qa(e,i,2),r!==null&&(Vg(i,r,e,t),le(r,2),ra(r));break}}e=e.return}}function Pd(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new KS;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(bd=!0,l.add(i),t=ay.bind(null,t,e,i),e.then(t,t))}function ay(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,en===t&&(Ue&i)===i&&((mn===4||mn===3&&(Ue&62914560)===Ue&&300>H()-Hu)&&(Xe&2)===0?Bs(t,0):Fu|=i,Ls===Ue&&(Ls=0)),ra(t)}function qv(t,e){e===0&&(e=Vt()),t=Rr(t,e),t!==null&&(le(t,e),ra(t))}function ry(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),qv(t,i)}function sy(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),qv(t,i)}function oy(t,e){return ae(t,e)}var Hs=null,Vs=null,zd=!1,ju=!1,Id=!1,or=0;function ra(t){t!==Vs&&t.next===null&&(Vs===null?Hs=Vs=t:Vs=Vs.next=t),ju=!0,zd||(zd=!0,uy())}function al(t,e){if(!Id&&ju){Id=!0;do for(var i=!1,r=Hs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var g=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-gn(42|t)+1)-1,c&=l&~(g&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,Zv(r,c))}else c=Ue,c=ji(r,r===en?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Li(r,c)||(i=!0,Zv(r,c));r=r.next}while(i);Id=!1}}function ly(){Yv()}function Yv(){ju=zd=!1;var t=0;or!==0&&Sy()&&(t=or);for(var e=H(),i=null,r=Hs;r!==null;){var l=r.next,c=Wv(r,e);c===0?(r.next=null,i===null?Hs=l:i.next=l,l===null&&(Vs=i)):(i=r,(t!==0||(c&3)!==0)&&(ju=!0)),r=l}hn!==0&&hn!==5||al(t),or!==0&&(or=0)}function Wv(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-gn(c),E=1<<g,N=l[g];N===-1?((E&i)===0||(E&r)!==0)&&(l[g]=pt(E,e)):N<=e&&(t.expiredLanes|=E),c&=~E}if(e=en,i=Ue,i=ji(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(je===2||je===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&jt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Li(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&jt(r),F(i)){case 2:case 8:i=qt;break;case 32:i=yt;break;case 268435456:i=Zt;break;default:i=yt}return r=jv.bind(null,t),i=ae(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&jt(r),t.callbackPriority=2,t.callbackNode=null,2}function jv(t,e){if(hn!==0&&hn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Wu()&&t.callbackNode!==i)return null;var r=Ue;return r=ji(t,t===en?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Lv(t,r,e),Wv(t,H()),t.callbackNode!=null&&t.callbackNode===i?jv.bind(null,t):null)}function Zv(t,e){if(Wu())return null;Lv(t,e,!0)}function uy(){My(function(){(Xe&6)!==0?ae(Nt,ly):Yv()})}function Bd(){if(or===0){var t=Lr;t===0&&(t=Qn,Qn<<=1,(Qn&261888)===0&&(Qn=256)),or=t}return or}function Kv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:kl(t)}function cy(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=Kv((l[Gt]||null).action),g=r.submitter;g&&(e=(e=g[Gt]||null)?Kv(e.formAction):g.getAttribute("formAction"),e!==null&&(c=e,g=null));var E=new jl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(or!==0){var N=new FormData(l,g);Yf(i,{pending:!0,data:N,method:l.method,action:c},null,N)}}else typeof c=="function"&&(E.preventDefault(),N=new FormData(l,g),Yf(i,{pending:!0,data:N,method:l.method,action:c},c,N))},currentTarget:l}]})}}for(var Fd=0;Fd<cf.length;Fd++){var Hd=cf[Fd],fy=Hd.toLowerCase(),dy=Hd[0].toUpperCase()+Hd.slice(1);zi(fy,"on"+dy)}zi(Mm,"onAnimationEnd"),zi(Em,"onAnimationIteration"),zi(Tm,"onAnimationStart"),zi("dblclick","onDoubleClick"),zi("focusin","onFocus"),zi("focusout","onBlur"),zi(yS,"onTransitionRun"),zi(MS,"onTransitionStart"),zi(ES,"onTransitionCancel"),zi(bm,"onTransitionEnd"),ln("onMouseEnter",["mouseout","mouseover"]),ln("onMouseLeave",["mouseout","mouseover"]),ln("onPointerEnter",["pointerout","pointerover"]),ln("onPointerLeave",["pointerout","pointerover"]),Te("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Te("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Te("onBeforeInput",["compositionend","keypress","textInput","paste"]),Te("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Te("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Te("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(rl));function Qv(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var g=r.length-1;0<=g;g--){var E=r[g],N=E.instance,K=E.currentTarget;if(E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=K;try{c(l)}catch(st){Ql(st)}l.currentTarget=null,c=N}else for(g=0;g<r.length;g++){if(E=r[g],N=E.instance,K=E.currentTarget,E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=K;try{c(l)}catch(st){Ql(st)}l.currentTarget=null,c=N}}}}function we(t,e){var i=e[se];i===void 0&&(i=e[se]=new Set);var r=t+"__bubble";i.has(r)||(Jv(e,t,2,!1),i.add(r))}function Vd(t,e,i){var r=0;e&&(r|=4),Jv(i,t,r,e)}var Zu="_reactListening"+Math.random().toString(36).slice(2);function Gd(t){if(!t[Zu]){t[Zu]=!0,ge.forEach(function(i){i!=="selectionchange"&&(hy.has(i)||Vd(i,!1,t),Vd(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Zu]||(e[Zu]=!0,Vd("selectionchange",!1,e))}}function Jv(t,e,i,r){switch(V_(e)){case 2:var l=rM;break;case 8:l=sM;break;default:l=lh}i=l.bind(null,e,i,t),l=void 0,!Zc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Xd(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var E=r.stateNode.containerInfo;if(E===l)break;if(g===4)for(g=r.return;g!==null;){var N=g.tag;if((N===3||N===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;E!==null;){if(g=Fe(E),g===null)return;if(N=g.tag,N===5||N===6||N===26||N===27){r=c=g;continue t}E=E.parentNode}}r=r.return}Jp(function(){var K=c,st=Wc(i),_t=[];t:{var W=Am.get(t);if(W!==void 0){var it=jl,It=t;switch(t){case"keypress":if(Yl(i)===0)break t;case"keydown":case"keyup":it=Qx;break;case"focusin":It="focus",it=$c;break;case"focusout":It="blur",it=$c;break;case"beforeblur":case"afterblur":it=$c;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=Fx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=nS;break;case Mm:case Em:case Tm:it=Gx;break;case bm:it=aS;break;case"scroll":case"scrollend":it=Ix;break;case"wheel":it=sS;break;case"copy":case"cut":case"paste":it=kx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=im;break;case"submit":it=tS;break;case"toggle":case"beforetoggle":it=lS}var ne=(e&4)!==0,Se=!ne&&(t==="scroll"||t==="scrollend"),Z=ne?W!==null?W+"Capture":null:W;ne=[];for(var V=K,tt;V!==null;){var vt=V;if(tt=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||tt===null||Z===null||(vt=Ro(V,Z),vt!=null&&ne.push(sl(V,vt,tt))),Se)break;V=V.return}0<ne.length&&(W=new it(W,It,null,i,st),_t.push({event:W,listeners:ne}))}}if((e&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",it&&i!==Yc&&(It=i.relatedTarget||i.fromElement)&&(Fe(It)||It[$t]))break t;(W||it)&&(It=st.window===st?st:(it=st.ownerDocument)?it.defaultView||it.parentWindow:window,W?(it=i.relatedTarget||i.toElement,W=K,it=it?Fe(it):null,it!==null&&(Se=f(it),ne=it.tag,it!==Se||ne!==5&&ne!==27&&ne!==6)&&(it=null)):(W=null,it=K),W!==it&&(ne=em,vt="onMouseLeave",Z="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(ne=im,vt="onPointerLeave",Z="onPointerEnter",V="pointer"),Se=W==null?It:un(W),tt=it==null?It:un(it),It=new ne(vt,V+"leave",W,i,st),It.target=Se,It.relatedTarget=tt,vt=null,Fe(st)===K&&(ne=new ne(Z,V+"enter",it,i,st),ne.target=tt,ne.relatedTarget=Se,vt=ne),Se=vt,ne=W&&it?B(W,it,py):null,W!==null&&$v(_t,It,W,ne,!1),it!==null&&Se!==null&&$v(_t,Se,it,ne,!0)))}t:{if(W=K?un(K):window,it=W.nodeName&&W.nodeName.toLowerCase(),it==="select"||it==="input"&&W.type==="file")var Wt=fm;else if(um(W))if(dm)Wt=_S;else{Wt=gS;var Ne=mS}else it=W.nodeName,!it||it.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?K&&Ao(K.elementType)&&(Wt=fm):Wt=vS;if(Wt&&(Wt=Wt(t,K))){cm(_t,Wt,i,st);break t}Ne&&Ne(t,W,K)}switch(Ne=K?un(K):window,t){case"focusin":(um(Ne)||Ne.contentEditable==="true")&&(ms=Ne,of=K,Po=null);break;case"focusout":Po=of=ms=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Sm(_t,i,st);break;case"selectionchange":if(SS)break;case"keydown":case"keyup":Sm(_t,i,st)}var oe;if(ef)t:{switch(t){case"compositionstart":var fe="onCompositionStart";break t;case"compositionend":fe="onCompositionEnd";break t;case"compositionupdate":fe="onCompositionUpdate";break t}fe=void 0}else ps?om(t,i)&&(fe="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(fe="onCompositionStart");fe&&(am&&i.locale!=="ko"&&(ps||fe!=="onCompositionStart"?fe==="onCompositionEnd"&&ps&&(oe=$p()):(Ga=st,Kc="value"in Ga?Ga.value:Ga.textContent,ps=!0)),Ne=Ku(K,fe),0<Ne.length&&(fe=new nm(fe,t,null,i,st),_t.push({event:fe,listeners:Ne}),oe?fe.data=oe:(oe=lm(i),oe!==null&&(fe.data=oe)))),(oe=cS?fS(t,i):dS(t,i))&&(fe=Ku(K,"onBeforeInput"),0<fe.length&&(Ne=new nm("onBeforeInput","beforeinput",null,i,st),_t.push({event:Ne,listeners:fe}),Ne.data=oe)),cy(_t,t,K,i,st)}Qv(_t,e)})}function sl(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Ku(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Ro(t,i),l!=null&&r.unshift(sl(t,l,c)),l=Ro(t,e),l!=null&&r.push(sl(t,l,c))),t.tag===3)return r;t=t.return}return[]}function py(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function $v(t,e,i,r,l){for(var c=e._reactName,g=[];i!==null&&i!==r;){var E=i,N=E.alternate,K=E.stateNode;if(E=E.tag,N!==null&&N===r)break;E!==5&&E!==26&&E!==27||K===null||(N=K,l?(K=Ro(i,c),K!=null&&g.unshift(sl(i,K,N))):l||(K=Ro(i,c),K!=null&&g.push(sl(i,K,N)))),i=i.return}g.length!==0&&t.push({event:e,listeners:g})}var my=/\r\n?/g,gy=/\u0000|\uFFFD/g;function t_(t){return(typeof t=="string"?t:""+t).replace(my,`
`).replace(gy,"")}function e_(t,e){return e=t_(e),t_(t)===e}function Ke(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||Va(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&Va(t,""+r);else return;break;case"className":Ha(t,"class",r);break;case"tabIndex":Ha(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ha(t,i,r);break;case"style":Xl(t,r,c);return;case"data":if(e!=="object"){Ha(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=kl(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Ke(t,e,"name",l.name,l,null),Ke(t,e,"formEncType",l.formEncType,l,null),Ke(t,e,"formMethod",l.formMethod,l,null),Ke(t,e,"formTarget",l.formTarget,l,null)):(Ke(t,e,"encType",l.encType,l,null),Ke(t,e,"method",l.method,l,null),Ke(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=kl(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Zi);return;case"onScroll":r!=null&&we("scroll",t);return;case"onScrollEnd":r!=null&&we("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=kl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":we("beforetoggle",t),we("toggle",t),os(t,"popover",r);break;case"xlinkActuate":Pi(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Pi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Pi(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Pi(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Pi(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Pi(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Pi(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Pi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Pi(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":os(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=kc.get(i)||i,os(t,i,r);else return}Ae=!0}function kd(t,e,i,r,l,c){switch(i){case"style":Xl(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")Va(t,r);else if(typeof r=="number"||typeof r=="bigint")Va(t,""+r);else return;break;case"onScroll":r!=null&&we("scroll",t);return;case"onScrollEnd":r!=null&&we("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Pe.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Gt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}Ae=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):os(t,i,r)}return}Ae=!0}function In(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":we("error",t),we("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var g=i[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ke(t,e,c,g,i,null)}}l&&Ke(t,e,"srcSet",i.srcSet,i,null),r&&Ke(t,e,"src",i.src,i,null);return;case"input":we("invalid",t);var E=c=g=l=null,N=null,K=null;for(r in i)if(i.hasOwnProperty(r)){var st=i[r];if(st!=null)switch(r){case"name":l=st;break;case"type":g=st;break;case"checked":N=st;break;case"defaultChecked":K=st;break;case"value":c=st;break;case"defaultValue":E=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,e));break;default:Ke(t,e,r,st,i,null)}}bo(t,c,E,N,K,g,l,!1);return;case"select":we("invalid",t),r=g=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":g=E;break;case"multiple":r=E;default:Ke(t,e,l,E,i,null)}e=c,i=g,t.multiple=!!r,e!=null?fa(t,!!r,e,!1):i!=null&&fa(t,!!r,i,!0);return;case"textarea":we("invalid",t),c=l=r=null;for(g in i)if(i.hasOwnProperty(g)&&(E=i[g],E!=null))switch(g){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ke(t,e,g,E,i,null)}fs(t,r,l,c);return;case"option":for(N in i)if(i.hasOwnProperty(N)&&(r=i[N],r!=null))switch(N){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ke(t,e,N,r,i,null)}return;case"dialog":we("beforetoggle",t),we("toggle",t),we("cancel",t),we("close",t);break;case"iframe":case"object":we("load",t);break;case"video":case"audio":for(r=0;r<rl.length;r++)we(rl[r],t);break;case"image":we("error",t),we("load",t);break;case"details":we("toggle",t);break;case"embed":case"source":case"link":we("error",t),we("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in i)if(i.hasOwnProperty(K)&&(r=i[K],r!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ke(t,e,K,r,i,null)}return;default:if(Ao(e)){for(st in i)i.hasOwnProperty(st)&&(r=i[st],r!==void 0&&kd(t,e,st,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&Ke(t,e,E,r,i,null))}var vy={};function _y(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,E=null,N=null,K=null,st=null;for(it in i){var _t=i[it];if(i.hasOwnProperty(it)&&_t!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":N=_t;default:r.hasOwnProperty(it)||Ke(t,e,it,null,r,_t)}}for(var W in r){var it=r[W];if(_t=i[W],r.hasOwnProperty(W)&&(it!=null||_t!=null))switch(W){case"type":it!==_t&&(Ae=!0),c=it;break;case"name":it!==_t&&(Ae=!0),l=it;break;case"checked":it!==_t&&(Ae=!0),K=it;break;case"defaultChecked":it!==_t&&(Ae=!0),st=it;break;case"value":it!==_t&&(Ae=!0),g=it;break;case"defaultValue":it!==_t&&(Ae=!0),E=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,e));break;default:it!==_t&&Ke(t,e,W,it,r,_t)}}ls(t,g,E,N,K,st,c,l);return;case"select":it=g=E=W=null;for(c in i)if(N=i[c],i.hasOwnProperty(c)&&N!=null)switch(c){case"value":break;case"multiple":it=N;default:r.hasOwnProperty(c)||Ke(t,e,c,null,r,N)}for(l in r)if(c=r[l],N=i[l],r.hasOwnProperty(l)&&(c!=null||N!=null))switch(l){case"value":c!==N&&(Ae=!0),W=c;break;case"defaultValue":c!==N&&(Ae=!0),E=c;break;case"multiple":c!==N&&(Ae=!0),g=c;default:c!==N&&Ke(t,e,l,c,r,N)}e=E,i=g,r=it,W!=null?fa(t,!!i,W,!1):!!r!=!!i&&(e!=null?fa(t,!!i,e,!0):fa(t,!!i,i?[]:"",!1));return;case"textarea":it=W=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ke(t,e,E,null,r,l)}for(g in r)if(l=r[g],c=i[g],r.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(Ae=!0),W=l;break;case"defaultValue":l!==c&&(Ae=!0),it=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ke(t,e,g,l,r,c)}cs(t,W,it);return;case"option":for(var It in i)if(W=i[It],i.hasOwnProperty(It)&&W!=null&&!r.hasOwnProperty(It))switch(It){case"selected":t.selected=!1;break;default:Ke(t,e,It,null,r,W)}for(N in r)if(W=r[N],it=i[N],r.hasOwnProperty(N)&&W!==it&&(W!=null||it!=null))switch(N){case"selected":W!==it&&(Ae=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:Ke(t,e,N,W,r,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ne in i)W=i[ne],i.hasOwnProperty(ne)&&W!=null&&!r.hasOwnProperty(ne)&&Ke(t,e,ne,null,r,W);for(K in r)if(W=r[K],it=i[K],r.hasOwnProperty(K)&&W!==it&&(W!=null||it!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,e));break;default:Ke(t,e,K,W,r,it)}return;default:if(Ao(e)){for(var Se in i)W=i[Se],i.hasOwnProperty(Se)&&W!==void 0&&!r.hasOwnProperty(Se)&&kd(t,e,Se,void 0,r,W);for(st in r)W=r[st],it=i[st],!r.hasOwnProperty(st)||W===it||W===void 0&&it===void 0||kd(t,e,st,W,r,it);return}}for(var Z in i)W=i[Z],i.hasOwnProperty(Z)&&W!=null&&!r.hasOwnProperty(Z)&&Ke(t,e,Z,null,r,W);for(_t in r)W=r[_t],it=i[_t],!r.hasOwnProperty(_t)||W===it||W==null&&it==null||Ke(t,e,_t,W,r,it)}function n_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function xy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,g=l.initiatorType,E=l.duration;if(c&&E&&n_(g)){for(g=0,E=l.responseEnd,r+=1;r<i.length;r++){var N=i[r],K=N.startTime;if(K>E)break;var st=N.transferSize,_t=N.initiatorType;st&&n_(_t)&&(N=N.responseEnd,g+=st*(N<E?1:(E-K)/(N-K)))}if(--r,e+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var qd=null,Yd=null;function ol(t){return t.nodeType===9?t:t.ownerDocument}function i_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function a_(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function r_(t,e,i,r){return i=ol(i).createElement(t),i[Ut]=r,i[Gt]=e,In(i,t,e),Re(i),i}function Wd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var jd=null;function Sy(){var t=window.event;return t&&t.type==="popstate"?t===jd?!1:(jd=t,!0):(jd=null,!1)}var Zd=typeof setTimeout=="function"?setTimeout:void 0,yy=typeof clearTimeout=="function"?clearTimeout:void 0,s_=typeof Promise=="function"?Promise:void 0,o_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Zd,My=typeof queueMicrotask=="function"?queueMicrotask:typeof s_<"u"?function(t){return s_.resolve(null).then(t).catch(Ey)}:Zd;function Ey(t){setTimeout(function(){throw t})}function lr(t){return t==="head"}function l_(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),js(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")ih(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,ih(i);for(var c=i.firstChild;c;){var g=c.nextSibling,E=c.nodeName;c[Ve]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=g}}else i==="body"&&ih(t.ownerDocument.body);i=l}while(i);js(e)}function u_(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function c_(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function f_(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function Ty(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Kd(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return Ty(e,i,t)}function by(t){return t.documentElement.clientHeight}function Ay(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Ry(t,e,i,r,l,c,g,E,N){var K=e.nodeType===9?e:e.ownerDocument;try{var st=K.startViewTransition({update:function(){var W=K.defaultView,it=W.navigation&&W.navigation.transition,It=K.fonts.status;r();var ne=[];if(It==="loaded"&&(by(K),K.fonts.status==="loading"&&ne.push(K.fonts.ready)),It=ne.length,t!==null)for(var Se=t.suspenseyImages,Z=0,V=0;V<Se.length;V++){var tt=Se[V];if(!tt.complete){var vt=tt.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<W.innerHeight&&vt.left<W.innerWidth){if(Z+=N_(tt),Z>$u){ne.length=It;break}tt=new Promise(Ay.bind(tt)),ne.push(tt)}}}if(0<ne.length)return W=Promise.race([Promise.all(ne),new Promise(function(Wt){return setTimeout(Wt,500)})]).then(l,l),(it?Promise.allSettled([it.finished,W]):W).then(c,c);if(l(),it)return it.finished.then(c,c);c()},types:i});K.__reactViewTransition=st;var _t=[];return st.ready.then(function(){for(var W=K.documentElement.getAnimations({subtree:!0}),it=0;it<W.length;it++){var It=W[it],ne=It.effect,Se=ne.pseudoElement;if(Se!=null&&Se.startsWith("::view-transition")){_t.push(It),It=ne.getKeyframes();for(var Z=Se=void 0,V=!0,tt=0;tt<It.length;tt++){var vt=It[tt],Wt=vt.width;if(Se===void 0)Se=Wt;else if(Se!==Wt){V=!1;break}if(Wt=vt.height,Z===void 0)Z=Wt;else if(Z!==Wt){V=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}V&&Se!==void 0&&Z!==void 0&&(ne.setKeyframes(It),V=getComputedStyle(ne.target,ne.pseudoElement),V.width!==Se||V.height!==Z)&&(V=It[0],V.width=Se,V.height=Z,V=It[It.length-1],V.width=Se,V.height=Z,ne.setKeyframes(It))}}g()},function(W){K.__reactViewTransition===st&&(K.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&N(W)}finally{r(),l(),g()}}),st.finished.finally(function(){for(var W=0;W<_t.length;W++)_t[W].cancel();K.__reactViewTransition===st&&(K.__reactViewTransition=null),E()}),st}catch{return r(),l(),g(),null}}function kr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}kr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:O({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},kr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},kr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function d_(t){return{name:t,group:new kr("group",t),imagePair:new kr("image-pair",t),old:new kr("old",t),new:new kr("new",t)}}function pi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}pi.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(p_(c,t,e,i)===-1){var g=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(N){g.removeEventListener(t,e,i),typeof e=="function"?e.call(this,N):e.handleEvent(N)}),r!==null&&(l=g.removeEventListener.bind(g,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Gs(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,Cy,t,E,r)}this._eventListeners=c}};function Cy(t,e,i,r){return M(t).addEventListener(e,i,r),!1}pi.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=p_(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Gs(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,wy,t,i,l),r.splice(e,1),c!==null&&c()}};function wy(t,e,i,r){return M(t).removeEventListener(e,i,r),!1}function Gs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function h_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function p_(t,e,i,r){if(t.length===0)return-1;r=h_(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&h_(c.optionsOrUseCapture)===r)return l}return-1}pi.prototype.dispatchEvent=function(t){var e=x(this._fragmentFiber);if(e===null)return!0;e=M(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Gs(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Gs(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},pi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,m_,t,void 0,void 0)};function m_(t,e){return t.tag===6?!1:(t=M(t),Vy(t,e))}pi.prototype.focusLast=function(t){var e=[];p(this._fragmentFiber.child,!0,Qd,e,void 0,void 0);for(var i=e.length-1;0<=i&&!m_(e[i],t);i--);};function Qd(t,e){return e.push(t),!1}pi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=ol(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,Dy,t,void 0,void 0))};function Dy(t,e){return t.tag===6?!1:(t=M(t),t===e||t.contains(e)?(e.blur(),!0):!1)}pi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,Uy,t,void 0,void 0)};function Uy(t,e){return t.tag===6||(t=M(t),e.observe(t)),!1}pi.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),p(this._fragmentFiber.child,!1,Ny,t,void 0,void 0);for(var i=e=0;i<Vi.length;i++){var r=Vi[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Vi[e++]=r}Vi.length=e}};function Ny(t,e){return t.tag===6||(t=M(t),e.unobserve(t)),!1}var Vi=[],Jd=!1;function Ly(t,e,i){Vi.push({fragmentInstance:t,observer:e,instance:i}),Jd||(Jd=!0,Gy(function(){Jd=!1;var r=Vi;Vi=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}pi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Oy,t,void 0,void 0),t};function Oy(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=M(t),e.push.apply(e,t.getClientRects());return!1}pi.prototype.getRootNode=function(t){var e=x(this._fragmentFiber);return e===null?this:M(e).getRootNode(t)},pi.prototype.compareDocumentPosition=function(t){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Qd,i,void 0,void 0);var r=M(e);if(i.length===0){if(i=r,y(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=A(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=M(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=M(i[0]),l=M(i[i.length-1]);var c=y(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),N=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||N||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Py(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Py(t,e,i,r,l){var c=Fe(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=x(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=B(i,c,G),e===null?e=!1:(p(e,!0,L,c,i),c=S,S=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=B(r,c,G),e===null?e=!1:(p(e,!0,D,c,r),c=S,P=S=null,e=c!==null)),e):!1}function g_(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}pi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];p(this._fragmentFiber.child,!1,Qd,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=A(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),g_(t,i);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=M(l),g_(l,i)):M(l).scrollIntoView(t),r+=i?-1:1}};function zy(t,e){return t=M(t),v_(t,e),!1}function v_(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function __(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Gs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var g=0,E=0;E<Vi.length;E++){var N=Vi[E];(N.fragmentInstance!==e||N.observer!==c||N.instance!==t)&&(Vi[g++]=N)}Vi.length=g,c.observe(t)}),v_(t,e))}function Iy(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Gs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Ly(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function $d(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":$d(i),re(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function By(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ve])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ci(t.nextSibling),t===null)break}return null}function Fy(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=Ci(t.nextSibling),t===null))return null;return t}function x_(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Ci(t.nextSibling),t===null))return null;return t}function th(t){return t.data==="$?"||t.data==="$~"}function eh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Hy(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ci(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var nh=null;function S_(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return Ci(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function y_(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Vy(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function Gy(t){o_(function(){o_(function(e){return t(e)})})}function M_(t,e,i){switch(e=ol(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function E_(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Ke(t,e,r,null,vy,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Zi&&(t.onclick=null),re(t)}function ih(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);re(t)}var wi=new Map,T_=new Set;function ll(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Ta=Ht.d;Ht.d={f:Xy,r:ky,D:qy,C:Yy,L:Wy,m:jy,X:Ky,S:Zy,M:Qy};function Xy(){var t=Ta.f(),e=ku();return t||e}function ky(t){var e=_e(t);e!==null&&e.tag===5&&e.type==="form"?Ag(e):Ta.r(t)}var Xs=typeof document>"u"?null:document;function b_(t,e,i){var r=Xs;if(r&&typeof e=="string"&&e){var l=Jn(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),T_.has(l)||(T_.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),In(e,"link",t),Re(e),r.head.appendChild(e)))}}function qy(t){Ta.D(t),b_("dns-prefetch",t,null)}function Yy(t,e){Ta.C(t,e),b_("preconnect",t,e)}function Wy(t,e,i){Ta.L(t,e,i);var r=Xs;if(r&&t&&e){var l='link[rel="preload"][as="'+Jn(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+Jn(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+Jn(i.imageSizes)+'"]')):l+='[href="'+Jn(t)+'"]';var c=l;switch(e){case"style":c=ks(t);break;case"script":c=qs(t)}if(!(wi.has(c)||(t=O({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),wi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(ul(c))||e==="script"&&r.querySelector(cl(c))))){var g=r.createElement("link");In(g,"link",t),e==="style"&&(g[Oe]=!0,g.onload=g.onerror=function(){yi(g)}),Re(g),r.head.appendChild(g)}}}function jy(t,e){Ta.m(t,e);var i=Xs;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Jn(r)+'"][href="'+Jn(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=qs(t)}if(!wi.has(c)&&(t=O({rel:"modulepreload",href:t},e),wi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(cl(c)))return}r=i.createElement("link"),In(r,"link",t),Re(r),i.head.appendChild(r)}}}function Zy(t,e,i){Ta.S(t,e,i);var r=Xs;if(r&&t){var l=Nn(r).hoistableStyles,c=ks(t);e=e||"default";var g=l.get(c);if(!g){var E={loading:0,preload:null};if(g=r.querySelector(ul(c)))E.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":e},i),(i=wi.get(c))&&ah(t,i);var N=g=r.createElement("link");Re(N),In(N,"link",t),N._p=new Promise(function(K,st){N.onload=K,N.onerror=st}),N.addEventListener("load",function(){E.loading|=1}),N.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Qu(g,e,r)}g={type:"stylesheet",instance:g,count:1,state:E},l.set(c,g)}}}function Ky(t,e){Ta.X(t,e);var i=Xs;if(i&&t){var r=Nn(i).hoistableScripts,l=qs(t),c=r.get(l);c||(c=i.querySelector(cl(l)),c||(t=O({src:t,async:!0},e),(e=wi.get(l))&&rh(t,e),c=i.createElement("script"),Re(c),In(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Qy(t,e){Ta.M(t,e);var i=Xs;if(i&&t){var r=Nn(i).hoistableScripts,l=qs(t),c=r.get(l);c||(c=i.querySelector(cl(l)),c||(t=O({src:t,async:!0,type:"module"},e),(e=wi.get(l))&&rh(t,e),c=i.createElement("script"),Re(c),In(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function A_(t,e,i,r){var l=(l=qe.current)?ll(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=ks(i.href),e=Nn(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=ks(i.href);var c=Nn(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector(ul(t)))?c._p||(g.instance=c,g.state.loading=5):(c=wi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},wi.set(t,c)),Jy(l,t,c,g.state))),e&&r===null)throw Error(s(528,""));return g}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=qs(i),e=Nn(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function ks(t){return'href="'+Jn(t)+'"'}function ul(t){return'link[rel="stylesheet"]['+t+"]"}function R_(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function Jy(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Oe]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[Oe]=!0,e.onload=e.onerror=yi.bind(null,e),In(e,"link",i),Re(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function qs(t){return'[src="'+Jn(t)+'"]'}function cl(t){return"script[async]"+t}function C_(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+Jn(i.href)+'"]');if(r)return e.instance=r,Re(r),r;var l=O({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Re(r),In(r,"style",l),Qu(r,i.precedence,t),e.instance=r;case"stylesheet":l=ks(i.href);var c=t.querySelector(ul(l));if(c)return e.state.loading|=4,e.instance=c,Re(c),c;r=R_(i),(l=wi.get(l))&&ah(r,l),c=(t.ownerDocument||t).createElement("link"),Re(c);var g=c;return g._p=new Promise(function(E,N){g.onload=E,g.onerror=N}),In(c,"link",r),e.state.loading|=4,Qu(c,i.precedence,t),e.instance=c;case"script":return c=qs(i.src),(l=t.querySelector(cl(c)))?(e.instance=l,Re(l),l):(r=i,(l=wi.get(c))&&(r=O({},i),rh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Re(l),In(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Qu(r,i.precedence,t));return e.instance}function Qu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,g=0;g<r.length;g++){var E=r[g];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function ah(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function rh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Ju=null;function w_(t,e,i){if(Ju===null){var r=new Map,l=Ju=new Map;l.set(i,r)}else l=Ju,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[Ve]||c[Ut]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(e)||"";g=t+g;var E=r.get(g);E?E.push(c):r.set(g,[c])}}return r}function sh(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function $y(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function D_(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function U_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function N_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function L_(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=N_(e),t.suspenseyImages.push(e)),t=nM.bind(t),e.decode().then(t,t))}function tM(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=ks(r.href),c=e.querySelector(ul(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=fl.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,Re(c);return}c=e.ownerDocument||e,r=R_(r),(l=wi.get(l))&&ah(r,l),c=c.createElement("link"),Re(c);var g=c;g._p=new Promise(function(E,N){g.onload=E,g.onerror=N}),In(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=fl.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var $u=0;function eM(t,e){return t.stylesheets&&t.count===0&&ec(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&ec(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&$u===0&&($u=62500*xy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ec(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>$u?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function O_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ec(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function fl(){this.count--,O_(this)}function nM(){this.imgCount--,O_(this)}var tc=null;function ec(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,tc=new Map,e.forEach(iM,t),tc=null,fl.call(t))}function iM(t,e){if(!(e.state.loading&4)){var i=tc.get(t);if(i)var r=i.get(null);else{i=new Map,tc.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(i.set(g.dataset.precedence,g),r=g)}r&&i.set(null,r)}l=e.instance,g=l.getAttribute("data-precedence"),c=i.get(g)||r,c===r&&i.set(null,l),i.set(g,l),this.count++,r=fl.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Ys={$$typeof:ut,Provider:null,Consumer:null,_currentValue:z,_currentValue2:z,_threadCount:0};function aM(t,e,i,r,l,c,g,E,N){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Jt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Jt(0),this.hiddenUpdates=Jt(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=N,this.transitionTypes=null,this.incompleteTransitions=new Map}function P_(t,e,i,r,l,c,g,E,N,K,st,_t){return t=new aM(t,e,i,g,N,K,st,_t,E),e=1,c===!0&&(e|=24),c=$n(3,null,null,e),t.current=c,c.stateNode=t,e=yf(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},bf(c),t}function z_(t){return t?(t=_s,t):_s}function I_(t,e,i,r,l,c){l=z_(l),r.context===null?r.context=l:r.pendingContext=l,r=Ka(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Qa(t,r,e),i!==null&&(ii(i,t,e),Go(i,t,e))}function B_(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function oh(t,e){B_(t,e),(t=t.alternate)&&B_(t,e)}function F_(t){if(t.tag===13||t.tag===31){var e=Rr(t,67108864);e!==null&&ii(e,t,67108864),oh(t,67108864)}}function H_(t){if(t.tag===13||t.tag===31){var e=hi();e=et(e);var i=Rr(t,e);i!==null&&ii(i,t,e),oh(t,e)}}var Ws=!0;function rM(t,e,i,r){var l=St.T;St.T=null;var c=Ht.p;try{Ht.p=2,lh(t,e,i,r)}finally{Ht.p=c,St.T=l}}function sM(t,e,i,r){var l=St.T;St.T=null;var c=Ht.p;try{Ht.p=8,lh(t,e,i,r)}finally{Ht.p=c,St.T=l}}function lh(t,e,i,r){if(Ws){var l=uh(r);if(l===null)Xd(t,e,r,nc,i),G_(t,r);else if(lM(l,t,e,i,r))r.stopPropagation();else if(G_(t,r),e&4&&-1<oM.indexOf(t)){for(;l!==null;){var c=_e(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Fn(c.pendingLanes);if(g!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var N=1<<31-gn(g);E.entanglements[1]|=N,g&=~N}ra(c),(Xe&6)===0&&(Vu=H()+500,al(0))}}break;case 31:case 13:E=Rr(c,2),E!==null&&ii(E,c,2),ku(),oh(c,2)}if(c=uh(r),c===null&&Xd(t,e,r,nc,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Xd(t,e,r,null,i)}}function uh(t){return t=Wc(t),ch(t)}var nc=null;function ch(t){if(nc=null,t=Fe(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=d(e),t!==null)return t;t=null}else if(i===31){if(t=h(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return nc=t,null}function V_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wt()){case Nt:return 2;case qt:return 8;case yt:case xt:return 32;case Zt:return 268435456;default:return 32}default:return 32}}var fh=!1,ur=null,cr=null,fr=null,dl=new Map,hl=new Map,dr=[],oM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function G_(t,e){switch(t){case"focusin":case"focusout":ur=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":fr=null;break;case"pointerover":case"pointerout":dl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":hl.delete(e.pointerId)}}function pl(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=_e(e),e!==null&&F_(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function lM(t,e,i,r,l){switch(e){case"focusin":return ur=pl(ur,t,e,i,r,l),!0;case"dragenter":return cr=pl(cr,t,e,i,r,l),!0;case"mouseover":return fr=pl(fr,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return dl.set(c,pl(dl.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,hl.set(c,pl(hl.get(c)||null,t,e,i,r,l)),!0}return!1}function X_(t){var e=Fe(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=d(i),e!==null){t.blockedOn=e,Ct(t.priority,function(){H_(i)});return}}else if(e===31){if(e=h(i),e!==null){t.blockedOn=e,Ct(t.priority,function(){H_(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ic(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=uh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Yc=r,i.target.dispatchEvent(r),Yc=null}else return e=_e(i),e!==null&&F_(e),t.blockedOn=i,!1;e.shift()}return!0}function k_(t,e,i){ic(t)&&i.delete(e)}function uM(){fh=!1,ur!==null&&ic(ur)&&(ur=null),cr!==null&&ic(cr)&&(cr=null),fr!==null&&ic(fr)&&(fr=null),dl.forEach(k_),hl.forEach(k_)}function ac(t,e){t.blockedOn===e&&(t.blockedOn=null,fh||(fh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,uM)))}var rc=null;function q_(t){rc!==t&&(rc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){rc===t&&(rc=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(ch(r||i)===null)continue;break}var c=_e(i);c!==null&&(t.splice(e,3),e-=3,Yf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function js(t){function e(N){return ac(N,t)}ur!==null&&ac(ur,t),cr!==null&&ac(cr,t),fr!==null&&ac(fr,t),dl.forEach(e),hl.forEach(e);for(var i=0;i<dr.length;i++){var r=dr[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<dr.length&&(i=dr[0],i.blockedOn===null);)X_(i),i.blockedOn===null&&dr.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],g=l[Gt]||null;if(typeof c=="function")g||q_(i);else if(g){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[Gt]||null)E=g.formAction;else if(ch(l)!==null)continue}else E=g.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),q_(i)}}}function Y_(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function dh(t){this._internalRoot=t}sc.prototype.render=dh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=hi();I_(i,r,t,e,null,null)},sc.prototype.unmount=dh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;I_(t.current,2,null,t,null,null),ku(),e[$t]=null}};function sc(t){this._internalRoot=t}sc.prototype.unstable_scheduleHydration=function(t){if(t){var e=mt();t={blockedOn:null,target:t,priority:e};for(var i=0;i<dr.length&&e!==0&&e<dr[i].priority;i++);dr.splice(i,0,t),i===0&&X_(t)}};var W_=n.version;if(W_!=="19.3.1")throw Error(s(527,W_,"19.3.1"));Ht.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(e),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var cM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:St,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var oc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!oc.isDisabled&&oc.supportsFiber)try{Me=oc.inject(cM),ee=oc}catch{}}return gl.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=zg,c=Ig,g=Bg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(g=e.onRecoverableError)),e=P_(t,1,!1,null,null,i,r,null,l,c,g,Y_),t[$t]=e.current,Gd(t),new dh(e)},gl.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=zg,g=Ig,E=Bg,N=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(g=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(N=i.formState)),e=P_(t,1,!0,e,i??null,r,l,N,c,g,E,Y_),e.context=z_(null),i=e.current,r=hi(),r=et(r),l=Ka(r),l.callback=null,Qa(i,l,r),i=r,e.current.lanes=i,le(e,i),ra(e),t[$t]=e.current,Gd(t),new sc(e)},gl.version="19.3.1",gl}var i0;function SM(){if(i0)return mh.exports;i0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),mh.exports=xM(),mh.exports}var yM=SM();const MM={turns:.5,speed:1,fade:1.4};function EM({turns:o,speed:n,fade:a}){return o?3.3/n:a}const a0={light:19,blur:50,opacity:50,size:100};function rx(o){const n=Math.min(o.naturalWidth,1024),a=Math.min(o.naturalHeight,1400),s=document.createElement("canvas");s.width=n,s.height=a;const u=s.getContext("2d",{willReadFrequently:!0});u.drawImage(o,0,0,n,a);const f=u.getImageData(0,0,n,a).data,d=(x,y)=>f[(y*n+x)*4+3]>=215;function h(x,y){for(let A=0;A<x*.18;A++){let R=0;for(let M=1;M<10;M++)y(A,M/10)&&R++;if(R>=7)return A}return-1}const v=h(n,(x,y)=>d(x,Math.floor(y*a))),m=h(n,(x,y)=>d(n-1-x,Math.floor(y*a))),_=h(a,(x,y)=>d(Math.floor(y*n),x)),p=h(a,(x,y)=>d(Math.floor(y*n),a-1-x));return Math.min(v,m,_,p)<0?[0,0,1,1]:[v/n,p/a,1-(v+m)/n,1-(_+p)/a]}function TM(o){const n=o.currentTarget,[a,s,u,f]=rx(n),d=[1-s-f,1-a-u,s,a].map(h=>Math.max(0,100*h)+"%").join(" ");n.style.clipPath="inset("+d+" round "+6.5*u+"% / "+6.5*u*n.naturalWidth/n.naturalHeight+"%)"}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fp="180",bM=0,r0=1,AM=2,sx=1,RM=2,Da=3,Mr=0,ri=1,oa=2,yr=0,fo=1,s0=2,o0=3,l0=4,CM=5,ts=100,wM=101,DM=102,UM=103,NM=104,LM=200,OM=201,PM=202,zM=203,Zh=204,Kh=205,IM=206,BM=207,FM=208,HM=209,VM=210,GM=211,XM=212,kM=213,qM=214,Qh=0,Jh=1,$h=2,po=3,tp=4,ep=5,np=6,ip=7,ox=0,YM=1,WM=2,Oa=0,jM=1,ZM=2,KM=3,QM=4,JM=5,$M=6,tE=7,lx=300,mo=301,go=302,ap=303,rp=304,Hc=306,sp=1e3,ns=1001,op=1002,_i=1003,eE=1004,lc=1005,vi=1006,xh=1007,Sr=1008,za=1009,ux=1010,cx=1011,Cl=1012,Hp=1013,as=1014,La=1015,Ol=1016,Vp=1017,Gp=1018,wl=1020,fx=35902,dx=35899,hx=1021,px=1022,Yi=1023,Dl=1026,Ul=1027,mx=1028,Xp=1029,gx=1030,kp=1031,qp=1033,Uc=33776,Nc=33777,Lc=33778,Oc=33779,lp=35840,up=35841,cp=35842,fp=35843,dp=36196,hp=37492,pp=37496,mp=37808,gp=37809,vp=37810,_p=37811,xp=37812,Sp=37813,yp=37814,Mp=37815,Ep=37816,Tp=37817,bp=37818,Ap=37819,Rp=37820,Cp=37821,wp=36492,Dp=36494,Up=36495,Np=36283,Lp=36284,Op=36285,Pp=36286,nE=3200,iE=3201,aE=0,rE=1,Na="",Ui="srgb",vo="srgb-linear",Ic="linear",Je="srgb",Zs=7680,u0=519,sE=512,oE=513,lE=514,vx=515,uE=516,cE=517,fE=518,dE=519,c0=35044,f0="300 es",la=2e3,Bc=2001;class xo{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,n);n.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let d0=1234567;const bl=Math.PI/180,Nl=180/Math.PI;function So(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Gn[o&255]+Gn[o>>8&255]+Gn[o>>16&255]+Gn[o>>24&255]+"-"+Gn[n&255]+Gn[n>>8&255]+"-"+Gn[n>>16&15|64]+Gn[n>>24&255]+"-"+Gn[a&63|128]+Gn[a>>8&255]+"-"+Gn[a>>16&255]+Gn[a>>24&255]+Gn[s&255]+Gn[s>>8&255]+Gn[s>>16&255]+Gn[s>>24&255]).toLowerCase()}function Le(o,n,a){return Math.max(n,Math.min(a,o))}function Yp(o,n){return(o%n+n)%n}function hE(o,n,a,s,u){return s+(o-n)*(u-s)/(a-n)}function pE(o,n,a){return o!==n?(a-o)/(n-o):0}function Al(o,n,a){return(1-a)*o+a*n}function mE(o,n,a,s){return Al(o,n,1-Math.exp(-a*s))}function gE(o,n=1){return n-Math.abs(Yp(o,n*2)-n)}function vE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*(3-2*o))}function _E(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*o*(o*(o*6-15)+10))}function xE(o,n){return o+Math.floor(Math.random()*(n-o+1))}function SE(o,n){return o+Math.random()*(n-o)}function yE(o){return o*(.5-Math.random())}function ME(o){o!==void 0&&(d0=o);let n=d0+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function EE(o){return o*bl}function TE(o){return o*Nl}function bE(o){return(o&o-1)===0&&o!==0}function AE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function RE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function CE(o,n,a,s,u){const f=Math.cos,d=Math.sin,h=f(a/2),v=d(a/2),m=f((n+s)/2),_=d((n+s)/2),p=f((n-s)/2),x=d((n-s)/2),y=f((s-n)/2),A=d((s-n)/2);switch(u){case"XYX":o.set(h*_,v*p,v*x,h*m);break;case"YZY":o.set(v*x,h*_,v*p,h*m);break;case"ZXZ":o.set(v*p,v*x,h*_,h*m);break;case"XZX":o.set(h*_,v*A,v*y,h*m);break;case"YXY":o.set(v*y,h*_,v*A,h*m);break;case"ZYZ":o.set(v*A,v*y,h*_,h*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function uo(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Zn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const ai={DEG2RAD:bl,RAD2DEG:Nl,generateUUID:So,clamp:Le,euclideanModulo:Yp,mapLinear:hE,inverseLerp:pE,lerp:Al,damp:mE,pingpong:gE,smoothstep:vE,smootherstep:_E,randInt:xE,randFloat:SE,randFloatSpread:yE,seededRandom:ME,degToRad:EE,radToDeg:TE,isPowerOfTwo:bE,ceilPowerOfTwo:AE,floorPowerOfTwo:RE,setQuaternionFromProperEuler:CE,normalize:Zn,denormalize:uo};class ke{constructor(n=0,a=0){ke.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Le(this.x,n.x,a.x),this.y=Le(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Le(this.x,n,a),this.y=Le(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Le(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Le(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,d=this.y-n.y;return this.x=f*s-d*u+n.x,this.y=f*u+d*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pl{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,d,h){let v=s[u+0],m=s[u+1],_=s[u+2],p=s[u+3];const x=f[d+0],y=f[d+1],A=f[d+2],R=f[d+3];if(h===0){n[a+0]=v,n[a+1]=m,n[a+2]=_,n[a+3]=p;return}if(h===1){n[a+0]=x,n[a+1]=y,n[a+2]=A,n[a+3]=R;return}if(p!==R||v!==x||m!==y||_!==A){let M=1-h;const S=v*x+m*y+_*A+p*R,P=S>=0?1:-1,L=1-S*S;if(L>Number.EPSILON){const G=Math.sqrt(L),B=Math.atan2(G,S*P);M=Math.sin(M*B)/G,h=Math.sin(h*B)/G}const D=h*P;if(v=v*M+x*D,m=m*M+y*D,_=_*M+A*D,p=p*M+R*D,M===1-h){const G=1/Math.sqrt(v*v+m*m+_*_+p*p);v*=G,m*=G,_*=G,p*=G}}n[a]=v,n[a+1]=m,n[a+2]=_,n[a+3]=p}static multiplyQuaternionsFlat(n,a,s,u,f,d){const h=s[u],v=s[u+1],m=s[u+2],_=s[u+3],p=f[d],x=f[d+1],y=f[d+2],A=f[d+3];return n[a]=h*A+_*p+v*y-m*x,n[a+1]=v*A+_*x+m*p-h*y,n[a+2]=m*A+_*y+h*x-v*p,n[a+3]=_*A-h*p-v*x-m*y,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,d=n._order,h=Math.cos,v=Math.sin,m=h(s/2),_=h(u/2),p=h(f/2),x=v(s/2),y=v(u/2),A=v(f/2);switch(d){case"XYZ":this._x=x*_*p+m*y*A,this._y=m*y*p-x*_*A,this._z=m*_*A+x*y*p,this._w=m*_*p-x*y*A;break;case"YXZ":this._x=x*_*p+m*y*A,this._y=m*y*p-x*_*A,this._z=m*_*A-x*y*p,this._w=m*_*p+x*y*A;break;case"ZXY":this._x=x*_*p-m*y*A,this._y=m*y*p+x*_*A,this._z=m*_*A+x*y*p,this._w=m*_*p-x*y*A;break;case"ZYX":this._x=x*_*p-m*y*A,this._y=m*y*p+x*_*A,this._z=m*_*A-x*y*p,this._w=m*_*p+x*y*A;break;case"YZX":this._x=x*_*p+m*y*A,this._y=m*y*p+x*_*A,this._z=m*_*A-x*y*p,this._w=m*_*p-x*y*A;break;case"XZY":this._x=x*_*p-m*y*A,this._y=m*y*p-x*_*A,this._z=m*_*A+x*y*p,this._w=m*_*p+x*y*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],d=a[1],h=a[5],v=a[9],m=a[2],_=a[6],p=a[10],x=s+h+p;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(_-v)*y,this._y=(f-m)*y,this._z=(d-u)*y}else if(s>h&&s>p){const y=2*Math.sqrt(1+s-h-p);this._w=(_-v)/y,this._x=.25*y,this._y=(u+d)/y,this._z=(f+m)/y}else if(h>p){const y=2*Math.sqrt(1+h-s-p);this._w=(f-m)/y,this._x=(u+d)/y,this._y=.25*y,this._z=(v+_)/y}else{const y=2*Math.sqrt(1+p-s-h);this._w=(d-u)/y,this._x=(f+m)/y,this._y=(v+_)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Le(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,d=n._w,h=a._x,v=a._y,m=a._z,_=a._w;return this._x=s*_+d*h+u*m-f*v,this._y=u*_+d*v+f*h-s*m,this._z=f*_+d*m+s*v-u*h,this._w=d*_-s*h-u*v-f*m,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,d=this._w;let h=d*n._w+s*n._x+u*n._y+f*n._z;if(h<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,h=-h):this.copy(n),h>=1)return this._w=d,this._x=s,this._y=u,this._z=f,this;const v=1-h*h;if(v<=Number.EPSILON){const y=1-a;return this._w=y*d+a*this._w,this._x=y*s+a*this._x,this._y=y*u+a*this._y,this._z=y*f+a*this._z,this.normalize(),this}const m=Math.sqrt(v),_=Math.atan2(m,h),p=Math.sin((1-a)*_)/m,x=Math.sin(a*_)/m;return this._w=d*p+this._w*x,this._x=s*p+this._x*x,this._y=u*p+this._y*x,this._z=f*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ct{constructor(n=0,a=0,s=0){ct.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(h0.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(h0.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,d=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,d=n.y,h=n.z,v=n.w,m=2*(d*u-h*s),_=2*(h*a-f*u),p=2*(f*s-d*a);return this.x=a+v*m+d*p-h*_,this.y=s+v*_+h*m-f*p,this.z=u+v*p+f*_-d*m,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Le(this.x,n.x,a.x),this.y=Le(this.y,n.y,a.y),this.z=Le(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Le(this.x,n,a),this.y=Le(this.y,n,a),this.z=Le(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Le(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,d=a.x,h=a.y,v=a.z;return this.x=u*v-f*h,this.y=f*d-s*v,this.z=s*h-u*d,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return Sh.copy(this).projectOnVector(n),this.sub(Sh)}reflect(n){return this.sub(Sh.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Le(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sh=new ct,h0=new Pl;class ye{constructor(n,a,s,u,f,d,h,v,m){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,v,m)}set(n,a,s,u,f,d,h,v,m){const _=this.elements;return _[0]=n,_[1]=u,_[2]=h,_[3]=a,_[4]=f,_[5]=v,_[6]=s,_[7]=d,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[3],v=s[6],m=s[1],_=s[4],p=s[7],x=s[2],y=s[5],A=s[8],R=u[0],M=u[3],S=u[6],P=u[1],L=u[4],D=u[7],G=u[2],B=u[5],O=u[8];return f[0]=d*R+h*P+v*G,f[3]=d*M+h*L+v*B,f[6]=d*S+h*D+v*O,f[1]=m*R+_*P+p*G,f[4]=m*M+_*L+p*B,f[7]=m*S+_*D+p*O,f[2]=x*R+y*P+A*G,f[5]=x*M+y*L+A*B,f[8]=x*S+y*D+A*O,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],v=n[6],m=n[7],_=n[8];return a*d*_-a*h*m-s*f*_+s*h*v+u*f*m-u*d*v}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],v=n[6],m=n[7],_=n[8],p=_*d-h*m,x=h*v-_*f,y=m*f-d*v,A=a*p+s*x+u*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/A;return n[0]=p*R,n[1]=(u*m-_*s)*R,n[2]=(h*s-u*d)*R,n[3]=x*R,n[4]=(_*a-u*v)*R,n[5]=(u*f-h*a)*R,n[6]=y*R,n[7]=(s*v-m*a)*R,n[8]=(d*a-s*f)*R,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,d,h){const v=Math.cos(f),m=Math.sin(f);return this.set(s*v,s*m,-s*(v*d+m*h)+d+n,-u*m,u*v,-u*(-m*d+v*h)+h+a,0,0,1),this}scale(n,a){return this.premultiply(yh.makeScale(n,a)),this}rotate(n){return this.premultiply(yh.makeRotation(-n)),this}translate(n,a){return this.premultiply(yh.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const yh=new ye;function _x(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function Fc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function wE(){const o=Fc("canvas");return o.style.display="block",o}const p0={};function Ll(o){o in p0||(p0[o]=!0,console.warn(o))}function DE(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const m0=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),g0=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function UE(){const o={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Je&&(u.r=Pa(u.r),u.g=Pa(u.g),u.b=Pa(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Je&&(u.r=ho(u.r),u.g=ho(u.g),u.b=ho(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Na?Ic:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return Ll("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return Ll("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[vo]:{primaries:n,whitePoint:s,transfer:Ic,toXYZ:m0,fromXYZ:g0,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:n,whitePoint:s,transfer:Je,toXYZ:m0,fromXYZ:g0,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),o}const Ge=UE();function Pa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ho(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ks;class NE{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Ks===void 0&&(Ks=Fc("canvas")),Ks.width=n.width,Ks.height=n.height;const u=Ks.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Ks}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=Fc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Pa(f[d]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Pa(a[s]/255)*255):a[s]=Pa(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let LE=0;class Wp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:LE++}),this.uuid=So(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(Mh(u[d].image)):f.push(Mh(u[d]))}else f=Mh(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function Mh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?NE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let OE=0;const Eh=new ct;class Un extends xo{constructor(n=Un.DEFAULT_IMAGE,a=Un.DEFAULT_MAPPING,s=ns,u=ns,f=vi,d=Sr,h=Yi,v=za,m=Un.DEFAULT_ANISOTROPY,_=Na){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=So(),this.name="",this.source=new Wp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=v,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==lx)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case sp:n.x=n.x-Math.floor(n.x);break;case ns:n.x=n.x<0?0:1;break;case op:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case sp:n.y=n.y-Math.floor(n.y);break;case ns:n.y=n.y<0?0:1;break;case op:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=lx;Un.DEFAULT_ANISOTROPY=1;class sn{constructor(n=0,a=0,s=0,u=1){sn.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,d=n.elements;return this.x=d[0]*a+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*u+d[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const v=n.elements,m=v[0],_=v[4],p=v[8],x=v[1],y=v[5],A=v[9],R=v[2],M=v[6],S=v[10];if(Math.abs(_-x)<.01&&Math.abs(p-R)<.01&&Math.abs(A-M)<.01){if(Math.abs(_+x)<.1&&Math.abs(p+R)<.1&&Math.abs(A+M)<.1&&Math.abs(m+y+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const L=(m+1)/2,D=(y+1)/2,G=(S+1)/2,B=(_+x)/4,O=(p+R)/4,j=(A+M)/4;return L>D&&L>G?L<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(L),u=B/s,f=O/s):D>G?D<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),s=B/u,f=j/u):G<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(G),s=O/f,u=j/f),this.set(s,u,f,a),this}let P=Math.sqrt((M-A)*(M-A)+(p-R)*(p-R)+(x-_)*(x-_));return Math.abs(P)<.001&&(P=1),this.x=(M-A)/P,this.y=(p-R)/P,this.z=(x-_)/P,this.w=Math.acos((m+y+S-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Le(this.x,n.x,a.x),this.y=Le(this.y,n.y,a.y),this.z=Le(this.z,n.z,a.z),this.w=Le(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Le(this.x,n,a),this.y=Le(this.y,n,a),this.z=Le(this.z,n,a),this.w=Le(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Le(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class PE extends xo{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new sn(0,0,n,a),this.scissorTest=!1,this.viewport=new sn(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new Un(u);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new Wp(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Er extends PE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class xx extends Un{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=_i,this.minFilter=_i,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class zE extends Un{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=_i,this.minFilter=_i,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zl{constructor(n=new ct(1/0,1/0,1/0),a=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Gi.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Gi.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Gi.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)n.isMesh===!0?n.getVertexPosition(d,Gi):Gi.fromBufferAttribute(f,d),Gi.applyMatrix4(n.matrixWorld),this.expandByPoint(Gi);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),uc.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),uc.copy(s.boundingBox)),uc.applyMatrix4(n.matrixWorld),this.union(uc)}const u=n.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Gi),Gi.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(vl),cc.subVectors(this.max,vl),Qs.subVectors(n.a,vl),Js.subVectors(n.b,vl),$s.subVectors(n.c,vl),pr.subVectors(Js,Qs),mr.subVectors($s,Js),qr.subVectors(Qs,$s);let a=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-qr.z,qr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,qr.z,0,-qr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-qr.y,qr.x,0];return!Th(a,Qs,Js,$s,cc)||(a=[1,0,0,0,1,0,0,0,1],!Th(a,Qs,Js,$s,cc))?!1:(fc.crossVectors(pr,mr),a=[fc.x,fc.y,fc.z],Th(a,Qs,Js,$s,cc))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Gi).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Gi).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(ba[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),ba[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),ba[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),ba[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),ba[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),ba[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),ba[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),ba[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(ba),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const ba=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],Gi=new ct,uc=new zl,Qs=new ct,Js=new ct,$s=new ct,pr=new ct,mr=new ct,qr=new ct,vl=new ct,cc=new ct,fc=new ct,Yr=new ct;function Th(o,n,a,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Yr.fromArray(o,f);const h=u.x*Math.abs(Yr.x)+u.y*Math.abs(Yr.y)+u.z*Math.abs(Yr.z),v=n.dot(Yr),m=a.dot(Yr),_=s.dot(Yr);if(Math.max(-Math.max(v,m,_),Math.min(v,m,_))>h)return!1}return!0}const IE=new zl,_l=new ct,bh=new ct;class jp{constructor(n=new ct,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):IE.setFromPoints(n).getCenter(s);let u=0;for(let f=0,d=n.length;f<d;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;_l.subVectors(n,this.center);const a=_l.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(_l,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(bh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(_l.copy(n.center).add(bh)),this.expandByPoint(_l.copy(n.center).sub(bh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const Aa=new ct,Ah=new ct,dc=new ct,gr=new ct,Rh=new ct,hc=new ct,Ch=new ct;class Sx{constructor(n=new ct,a=new ct(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,Aa)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=Aa.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(Aa.copy(this.origin).addScaledVector(this.direction,a),Aa.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){Ah.copy(n).add(a).multiplyScalar(.5),dc.copy(a).sub(n).normalize(),gr.copy(this.origin).sub(Ah);const f=n.distanceTo(a)*.5,d=-this.direction.dot(dc),h=gr.dot(this.direction),v=-gr.dot(dc),m=gr.lengthSq(),_=Math.abs(1-d*d);let p,x,y,A;if(_>0)if(p=d*v-h,x=d*h-v,A=f*_,p>=0)if(x>=-A)if(x<=A){const R=1/_;p*=R,x*=R,y=p*(p+d*x+2*h)+x*(d*p+x+2*v)+m}else x=f,p=Math.max(0,-(d*x+h)),y=-p*p+x*(x+2*v)+m;else x=-f,p=Math.max(0,-(d*x+h)),y=-p*p+x*(x+2*v)+m;else x<=-A?(p=Math.max(0,-(-d*f+h)),x=p>0?-f:Math.min(Math.max(-f,-v),f),y=-p*p+x*(x+2*v)+m):x<=A?(p=0,x=Math.min(Math.max(-f,-v),f),y=x*(x+2*v)+m):(p=Math.max(0,-(d*f+h)),x=p>0?f:Math.min(Math.max(-f,-v),f),y=-p*p+x*(x+2*v)+m);else x=d>0?-f:f,p=Math.max(0,-(d*x+h)),y=-p*p+x*(x+2*v)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(Ah).addScaledVector(dc,x),y}intersectSphere(n,a){Aa.subVectors(n.center,this.origin);const s=Aa.dot(this.direction),u=Aa.dot(Aa)-s*s,f=n.radius*n.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,v=s+d;return v<0?null:h<0?this.at(v,a):this.at(h,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,d,h,v;const m=1/this.direction.x,_=1/this.direction.y,p=1/this.direction.z,x=this.origin;return m>=0?(s=(n.min.x-x.x)*m,u=(n.max.x-x.x)*m):(s=(n.max.x-x.x)*m,u=(n.min.x-x.x)*m),_>=0?(f=(n.min.y-x.y)*_,d=(n.max.y-x.y)*_):(f=(n.max.y-x.y)*_,d=(n.min.y-x.y)*_),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),p>=0?(h=(n.min.z-x.z)*p,v=(n.max.z-x.z)*p):(h=(n.max.z-x.z)*p,v=(n.min.z-x.z)*p),s>v||h>u)||((h>s||s!==s)&&(s=h),(v<u||u!==u)&&(u=v),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,Aa)!==null}intersectTriangle(n,a,s,u,f){Rh.subVectors(a,n),hc.subVectors(s,n),Ch.crossVectors(Rh,hc);let d=this.direction.dot(Ch),h;if(d>0){if(u)return null;h=1}else if(d<0)h=-1,d=-d;else return null;gr.subVectors(this.origin,n);const v=h*this.direction.dot(hc.crossVectors(gr,hc));if(v<0)return null;const m=h*this.direction.dot(Rh.cross(gr));if(m<0||v+m>d)return null;const _=-h*gr.dot(Ch);return _<0?null:this.at(_/d,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class En{constructor(n,a,s,u,f,d,h,v,m,_,p,x,y,A,R,M){En.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,v,m,_,p,x,y,A,R,M)}set(n,a,s,u,f,d,h,v,m,_,p,x,y,A,R,M){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=d,S[9]=h,S[13]=v,S[2]=m,S[6]=_,S[10]=p,S[14]=x,S[3]=y,S[7]=A,S[11]=R,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new En().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/to.setFromMatrixColumn(n,0).length(),f=1/to.setFromMatrixColumn(n,1).length(),d=1/to.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,d=Math.cos(s),h=Math.sin(s),v=Math.cos(u),m=Math.sin(u),_=Math.cos(f),p=Math.sin(f);if(n.order==="XYZ"){const x=d*_,y=d*p,A=h*_,R=h*p;a[0]=v*_,a[4]=-v*p,a[8]=m,a[1]=y+A*m,a[5]=x-R*m,a[9]=-h*v,a[2]=R-x*m,a[6]=A+y*m,a[10]=d*v}else if(n.order==="YXZ"){const x=v*_,y=v*p,A=m*_,R=m*p;a[0]=x+R*h,a[4]=A*h-y,a[8]=d*m,a[1]=d*p,a[5]=d*_,a[9]=-h,a[2]=y*h-A,a[6]=R+x*h,a[10]=d*v}else if(n.order==="ZXY"){const x=v*_,y=v*p,A=m*_,R=m*p;a[0]=x-R*h,a[4]=-d*p,a[8]=A+y*h,a[1]=y+A*h,a[5]=d*_,a[9]=R-x*h,a[2]=-d*m,a[6]=h,a[10]=d*v}else if(n.order==="ZYX"){const x=d*_,y=d*p,A=h*_,R=h*p;a[0]=v*_,a[4]=A*m-y,a[8]=x*m+R,a[1]=v*p,a[5]=R*m+x,a[9]=y*m-A,a[2]=-m,a[6]=h*v,a[10]=d*v}else if(n.order==="YZX"){const x=d*v,y=d*m,A=h*v,R=h*m;a[0]=v*_,a[4]=R-x*p,a[8]=A*p+y,a[1]=p,a[5]=d*_,a[9]=-h*_,a[2]=-m*_,a[6]=y*p+A,a[10]=x-R*p}else if(n.order==="XZY"){const x=d*v,y=d*m,A=h*v,R=h*m;a[0]=v*_,a[4]=-p,a[8]=m*_,a[1]=x*p+R,a[5]=d*_,a[9]=y*p-A,a[2]=A*p-y,a[6]=h*_,a[10]=R*p+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(BE,n,FE)}lookAt(n,a,s){const u=this.elements;return mi.subVectors(n,a),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),vr.crossVectors(s,mi),vr.lengthSq()===0&&(Math.abs(s.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),vr.crossVectors(s,mi)),vr.normalize(),pc.crossVectors(mi,vr),u[0]=vr.x,u[4]=pc.x,u[8]=mi.x,u[1]=vr.y,u[5]=pc.y,u[9]=mi.y,u[2]=vr.z,u[6]=pc.z,u[10]=mi.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[4],v=s[8],m=s[12],_=s[1],p=s[5],x=s[9],y=s[13],A=s[2],R=s[6],M=s[10],S=s[14],P=s[3],L=s[7],D=s[11],G=s[15],B=u[0],O=u[4],j=u[8],w=u[12],C=u[1],k=u[5],lt=u[9],dt=u[13],rt=u[2],ut=u[6],q=u[10],ot=u[14],Y=u[3],Mt=u[7],Tt=u[11],Xt=u[15];return f[0]=d*B+h*C+v*rt+m*Y,f[4]=d*O+h*k+v*ut+m*Mt,f[8]=d*j+h*lt+v*q+m*Tt,f[12]=d*w+h*dt+v*ot+m*Xt,f[1]=_*B+p*C+x*rt+y*Y,f[5]=_*O+p*k+x*ut+y*Mt,f[9]=_*j+p*lt+x*q+y*Tt,f[13]=_*w+p*dt+x*ot+y*Xt,f[2]=A*B+R*C+M*rt+S*Y,f[6]=A*O+R*k+M*ut+S*Mt,f[10]=A*j+R*lt+M*q+S*Tt,f[14]=A*w+R*dt+M*ot+S*Xt,f[3]=P*B+L*C+D*rt+G*Y,f[7]=P*O+L*k+D*ut+G*Mt,f[11]=P*j+L*lt+D*q+G*Tt,f[15]=P*w+L*dt+D*ot+G*Xt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],d=n[1],h=n[5],v=n[9],m=n[13],_=n[2],p=n[6],x=n[10],y=n[14],A=n[3],R=n[7],M=n[11],S=n[15];return A*(+f*v*p-u*m*p-f*h*x+s*m*x+u*h*y-s*v*y)+R*(+a*v*y-a*m*x+f*d*x-u*d*y+u*m*_-f*v*_)+M*(+a*m*p-a*h*y-f*d*p+s*d*y+f*h*_-s*m*_)+S*(-u*h*_-a*v*p+a*h*x+u*d*p-s*d*x+s*v*_)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],v=n[6],m=n[7],_=n[8],p=n[9],x=n[10],y=n[11],A=n[12],R=n[13],M=n[14],S=n[15],P=p*M*m-R*x*m+R*v*y-h*M*y-p*v*S+h*x*S,L=A*x*m-_*M*m-A*v*y+d*M*y+_*v*S-d*x*S,D=_*R*m-A*p*m+A*h*y-d*R*y-_*h*S+d*p*S,G=A*p*v-_*R*v-A*h*x+d*R*x+_*h*M-d*p*M,B=a*P+s*L+u*D+f*G;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/B;return n[0]=P*O,n[1]=(R*x*f-p*M*f-R*u*y+s*M*y+p*u*S-s*x*S)*O,n[2]=(h*M*f-R*v*f+R*u*m-s*M*m-h*u*S+s*v*S)*O,n[3]=(p*v*f-h*x*f-p*u*m+s*x*m+h*u*y-s*v*y)*O,n[4]=L*O,n[5]=(_*M*f-A*x*f+A*u*y-a*M*y-_*u*S+a*x*S)*O,n[6]=(A*v*f-d*M*f-A*u*m+a*M*m+d*u*S-a*v*S)*O,n[7]=(d*x*f-_*v*f+_*u*m-a*x*m-d*u*y+a*v*y)*O,n[8]=D*O,n[9]=(A*p*f-_*R*f-A*s*y+a*R*y+_*s*S-a*p*S)*O,n[10]=(d*R*f-A*h*f+A*s*m-a*R*m-d*s*S+a*h*S)*O,n[11]=(_*h*f-d*p*f-_*s*m+a*p*m+d*s*y-a*h*y)*O,n[12]=G*O,n[13]=(_*R*u-A*p*u+A*s*x-a*R*x-_*s*M+a*p*M)*O,n[14]=(A*h*u-d*R*u-A*s*v+a*R*v+d*s*M-a*h*M)*O,n[15]=(d*p*u-_*h*u+_*s*v-a*p*v-d*s*x+a*h*x)*O,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,d=n.x,h=n.y,v=n.z,m=f*d,_=f*h;return this.set(m*d+s,m*h-u*v,m*v+u*h,0,m*h+u*v,_*h+s,_*v-u*d,0,m*v-u*h,_*v+u*d,f*v*v+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,d){return this.set(1,s,f,0,n,1,d,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,d=a._y,h=a._z,v=a._w,m=f+f,_=d+d,p=h+h,x=f*m,y=f*_,A=f*p,R=d*_,M=d*p,S=h*p,P=v*m,L=v*_,D=v*p,G=s.x,B=s.y,O=s.z;return u[0]=(1-(R+S))*G,u[1]=(y+D)*G,u[2]=(A-L)*G,u[3]=0,u[4]=(y-D)*B,u[5]=(1-(x+S))*B,u[6]=(M+P)*B,u[7]=0,u[8]=(A+L)*O,u[9]=(M-P)*O,u[10]=(1-(x+R))*O,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=to.set(u[0],u[1],u[2]).length();const d=to.set(u[4],u[5],u[6]).length(),h=to.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Xi.copy(this);const m=1/f,_=1/d,p=1/h;return Xi.elements[0]*=m,Xi.elements[1]*=m,Xi.elements[2]*=m,Xi.elements[4]*=_,Xi.elements[5]*=_,Xi.elements[6]*=_,Xi.elements[8]*=p,Xi.elements[9]*=p,Xi.elements[10]*=p,a.setFromRotationMatrix(Xi),s.x=f,s.y=d,s.z=h,this}makePerspective(n,a,s,u,f,d,h=la,v=!1){const m=this.elements,_=2*f/(a-n),p=2*f/(s-u),x=(a+n)/(a-n),y=(s+u)/(s-u);let A,R;if(v)A=f/(d-f),R=d*f/(d-f);else if(h===la)A=-(d+f)/(d-f),R=-2*d*f/(d-f);else if(h===Bc)A=-d/(d-f),R=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=p,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=A,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(n,a,s,u,f,d,h=la,v=!1){const m=this.elements,_=2/(a-n),p=2/(s-u),x=-(a+n)/(a-n),y=-(s+u)/(s-u);let A,R;if(v)A=1/(d-f),R=d/(d-f);else if(h===la)A=-2/(d-f),R=-(d+f)/(d-f);else if(h===Bc)A=-1/(d-f),R=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=p,m[9]=0,m[13]=y,m[2]=0,m[6]=0,m[10]=A,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const to=new ct,Xi=new En,BE=new ct(0,0,0),FE=new ct(1,1,1),vr=new ct,pc=new ct,mi=new ct,v0=new En,_0=new Pl;class Ia{constructor(n=0,a=0,s=0,u=Ia.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],d=u[4],h=u[8],v=u[1],m=u[5],_=u[9],p=u[2],x=u[6],y=u[10];switch(a){case"XYZ":this._y=Math.asin(Le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,y),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(v,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Le(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,y),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(v,f));break;case"ZYX":this._y=Math.asin(-Le(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(v,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Le(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-Le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-_,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return v0.makeRotationFromQuaternion(n),this.setFromRotationMatrix(v0,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return _0.setFromEuler(this),this.setFromQuaternion(_0,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ia.DEFAULT_ORDER="XYZ";class Zp{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let HE=0;const x0=new ct,eo=new Pl,Ra=new En,mc=new ct,xl=new ct,VE=new ct,GE=new Pl,S0=new ct(1,0,0),y0=new ct(0,1,0),M0=new ct(0,0,1),E0={type:"added"},XE={type:"removed"},no={type:"childadded",child:null},wh={type:"childremoved",child:null};class xi extends xo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:HE++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xi.DEFAULT_UP.clone();const n=new ct,a=new Ia,s=new Pl,u=new ct(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new En},normalMatrix:{value:new ye}}),this.matrix=new En,this.matrixWorld=new En,this.matrixAutoUpdate=xi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return eo.setFromAxisAngle(n,a),this.quaternion.multiply(eo),this}rotateOnWorldAxis(n,a){return eo.setFromAxisAngle(n,a),this.quaternion.premultiply(eo),this}rotateX(n){return this.rotateOnAxis(S0,n)}rotateY(n){return this.rotateOnAxis(y0,n)}rotateZ(n){return this.rotateOnAxis(M0,n)}translateOnAxis(n,a){return x0.copy(n).applyQuaternion(this.quaternion),this.position.add(x0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(S0,n)}translateY(n){return this.translateOnAxis(y0,n)}translateZ(n){return this.translateOnAxis(M0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(Ra.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?mc.copy(n):mc.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ra.lookAt(xl,mc,this.up):Ra.lookAt(mc,xl,this.up),this.quaternion.setFromRotationMatrix(Ra),u&&(Ra.extractRotation(u.matrixWorld),eo.setFromRotationMatrix(Ra),this.quaternion.premultiply(eo.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(E0),no.child=n,this.dispatchEvent(no),no.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(XE),wh.child=n,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),Ra.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),Ra.multiply(n.parent.matrixWorld)),n.applyMatrix4(Ra),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(E0),no.child=n,this.dispatchEvent(no),no.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(n,a);if(d!==void 0)return d}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,n,VE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,GE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,v){return h[v.uuid]===void 0&&(h[v.uuid]=v.toJSON(n)),v.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const v=h.shapes;if(Array.isArray(v))for(let m=0,_=v.length;m<_;m++){const p=v[m];f(n.shapes,p)}else f(n.shapes,v)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let v=0,m=this.material.length;v<m;v++)h.push(f(n.materials,this.material[v]));u.material=h}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const v=this.animations[h];u.animations.push(f(n.animations,v))}}if(a){const h=d(n.geometries),v=d(n.materials),m=d(n.textures),_=d(n.images),p=d(n.shapes),x=d(n.skeletons),y=d(n.animations),A=d(n.nodes);h.length>0&&(s.geometries=h),v.length>0&&(s.materials=v),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),p.length>0&&(s.shapes=p),x.length>0&&(s.skeletons=x),y.length>0&&(s.animations=y),A.length>0&&(s.nodes=A)}return s.object=u,s;function d(h){const v=[];for(const m in h){const _=h[m];delete _.metadata,v.push(_)}return v}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}xi.DEFAULT_UP=new ct(0,1,0);xi.DEFAULT_MATRIX_AUTO_UPDATE=!0;xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ki=new ct,Ca=new ct,Dh=new ct,wa=new ct,io=new ct,ao=new ct,T0=new ct,Uh=new ct,Nh=new ct,Lh=new ct,Oh=new sn,Ph=new sn,zh=new sn;class qi{constructor(n=new ct,a=new ct,s=new ct){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),ki.subVectors(n,a),u.cross(ki);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){ki.subVectors(u,a),Ca.subVectors(s,a),Dh.subVectors(n,a);const d=ki.dot(ki),h=ki.dot(Ca),v=ki.dot(Dh),m=Ca.dot(Ca),_=Ca.dot(Dh),p=d*m-h*h;if(p===0)return f.set(0,0,0),null;const x=1/p,y=(m*v-h*_)*x,A=(d*_-h*v)*x;return f.set(1-y-A,A,y)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(n,a,s,u,f,d,h,v){return this.getBarycoord(n,a,s,u,wa)===null?(v.x=0,v.y=0,"z"in v&&(v.z=0),"w"in v&&(v.w=0),null):(v.setScalar(0),v.addScaledVector(f,wa.x),v.addScaledVector(d,wa.y),v.addScaledVector(h,wa.z),v)}static getInterpolatedAttribute(n,a,s,u,f,d){return Oh.setScalar(0),Ph.setScalar(0),zh.setScalar(0),Oh.fromBufferAttribute(n,a),Ph.fromBufferAttribute(n,s),zh.fromBufferAttribute(n,u),d.setScalar(0),d.addScaledVector(Oh,f.x),d.addScaledVector(Ph,f.y),d.addScaledVector(zh,f.z),d}static isFrontFacing(n,a,s,u){return ki.subVectors(s,a),Ca.subVectors(n,a),ki.cross(Ca).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return ki.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),ki.cross(Ca).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return qi.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return qi.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return qi.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return qi.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return qi.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let d,h;io.subVectors(u,s),ao.subVectors(f,s),Uh.subVectors(n,s);const v=io.dot(Uh),m=ao.dot(Uh);if(v<=0&&m<=0)return a.copy(s);Nh.subVectors(n,u);const _=io.dot(Nh),p=ao.dot(Nh);if(_>=0&&p<=_)return a.copy(u);const x=v*p-_*m;if(x<=0&&v>=0&&_<=0)return d=v/(v-_),a.copy(s).addScaledVector(io,d);Lh.subVectors(n,f);const y=io.dot(Lh),A=ao.dot(Lh);if(A>=0&&y<=A)return a.copy(f);const R=y*m-v*A;if(R<=0&&m>=0&&A<=0)return h=m/(m-A),a.copy(s).addScaledVector(ao,h);const M=_*A-y*p;if(M<=0&&p-_>=0&&y-A>=0)return T0.subVectors(f,u),h=(p-_)/(p-_+(y-A)),a.copy(u).addScaledVector(T0,h);const S=1/(M+R+x);return d=R*S,h=x*S,a.copy(s).addScaledVector(io,d).addScaledVector(ao,h)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const yx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},gc={h:0,s:0,l:0};function Ih(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class $e{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=Ui){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Ge.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=Ge.workingColorSpace){return this.r=n,this.g=a,this.b=s,Ge.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=Ge.workingColorSpace){if(n=Yp(n,1),a=Le(a,0,1),s=Le(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=Ih(d,f,n+1/3),this.g=Ih(d,f,n),this.b=Ih(d,f,n-1/3)}return Ge.colorSpaceToWorking(this,u),this}setStyle(n,a=Ui){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=Ui){const s=yx[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Pa(n.r),this.g=Pa(n.g),this.b=Pa(n.b),this}copyLinearToSRGB(n){return this.r=ho(n.r),this.g=ho(n.g),this.b=ho(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=Ui){return Ge.workingToColorSpace(Xn.copy(this),n),Math.round(Le(Xn.r*255,0,255))*65536+Math.round(Le(Xn.g*255,0,255))*256+Math.round(Le(Xn.b*255,0,255))}getHexString(n=Ui){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Ge.workingColorSpace){Ge.workingToColorSpace(Xn.copy(this),a);const s=Xn.r,u=Xn.g,f=Xn.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let v,m;const _=(h+d)/2;if(h===d)v=0,m=0;else{const p=d-h;switch(m=_<=.5?p/(d+h):p/(2-d-h),d){case s:v=(u-f)/p+(u<f?6:0);break;case u:v=(f-s)/p+2;break;case f:v=(s-u)/p+4;break}v/=6}return n.h=v,n.s=m,n.l=_,n}getRGB(n,a=Ge.workingColorSpace){return Ge.workingToColorSpace(Xn.copy(this),a),n.r=Xn.r,n.g=Xn.g,n.b=Xn.b,n}getStyle(n=Ui){Ge.workingToColorSpace(Xn.copy(this),n);const a=Xn.r,s=Xn.g,u=Xn.b;return n!==Ui?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(_r),this.setHSL(_r.h+n,_r.s+a,_r.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(_r),n.getHSL(gc);const s=Al(_r.h,gc.h,a),u=Al(_r.s,gc.s,a),f=Al(_r.l,gc.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new $e;$e.NAMES=yx;let kE=0;class Vc extends xo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kE++}),this.uuid=So(),this.name="",this.type="Material",this.blending=fo,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=Kh,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==fo&&(s.blending=this.blending),this.side!==Mr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Zh&&(s.blendSrc=this.blendSrc),this.blendDst!==Kh&&(s.blendDst=this.blendDst),this.blendEquation!==ts&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==u0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const v=f[h];delete v.metadata,d.push(v)}return d}if(a){const f=u(n.textures),d=u(n.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class Mx extends Vc{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ia,this.combine=ox,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const Mn=new ct,vc=new ke;let qE=0;class ua{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qE++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=c0,this.updateRanges=[],this.gpuType=La,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)vc.fromBufferAttribute(this,a),vc.applyMatrix3(n),this.setXY(a,vc.x,vc.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)Mn.fromBufferAttribute(this,a),Mn.applyMatrix3(n),this.setXYZ(a,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)Mn.fromBufferAttribute(this,a),Mn.applyMatrix4(n),this.setXYZ(a,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)Mn.fromBufferAttribute(this,a),Mn.applyNormalMatrix(n),this.setXYZ(a,Mn.x,Mn.y,Mn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)Mn.fromBufferAttribute(this,a),Mn.transformDirection(n),this.setXYZ(a,Mn.x,Mn.y,Mn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=uo(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Zn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=uo(a,this.array)),a}setX(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=uo(a,this.array)),a}setY(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=uo(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=uo(a,this.array)),a}setW(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array),u=Zn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array),u=Zn(u,this.array),f=Zn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==c0&&(n.usage=this.usage),n}}class Ex extends ua{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class Tx extends ua{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class is extends ua{constructor(n,a,s){super(new Float32Array(n),a,s)}}let YE=0;const Di=new En,Bh=new xi,ro=new ct,gi=new zl,Sl=new zl,Dn=new ct;class rs extends xo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(_x(n)?Tx:Ex)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ye().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return Di.makeRotationFromQuaternion(n),this.applyMatrix4(Di),this}rotateX(n){return Di.makeRotationX(n),this.applyMatrix4(Di),this}rotateY(n){return Di.makeRotationY(n),this.applyMatrix4(Di),this}rotateZ(n){return Di.makeRotationZ(n),this.applyMatrix4(Di),this}translate(n,a,s){return Di.makeTranslation(n,a,s),this.applyMatrix4(Di),this}scale(n,a,s){return Di.makeScale(n,a,s),this.applyMatrix4(Di),this}lookAt(n){return Bh.lookAt(n),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const d=n[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new is(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];gi.setFromBufferAttribute(f),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jp);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(n){const s=this.boundingSphere.center;if(gi.setFromBufferAttribute(n),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];Sl.setFromBufferAttribute(h),this.morphTargetsRelative?(Dn.addVectors(gi.min,Sl.min),gi.expandByPoint(Dn),Dn.addVectors(gi.max,Sl.max),gi.expandByPoint(Dn)):(gi.expandByPoint(Sl.min),gi.expandByPoint(Sl.max))}gi.getCenter(s);let u=0;for(let f=0,d=n.count;f<d;f++)Dn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(Dn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],v=this.morphTargetsRelative;for(let m=0,_=h.count;m<_;m++)Dn.fromBufferAttribute(h,m),v&&(ro.fromBufferAttribute(n,m),Dn.add(ro)),u=Math.max(u,s.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ua(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],v=[];for(let j=0;j<s.count;j++)h[j]=new ct,v[j]=new ct;const m=new ct,_=new ct,p=new ct,x=new ke,y=new ke,A=new ke,R=new ct,M=new ct;function S(j,w,C){m.fromBufferAttribute(s,j),_.fromBufferAttribute(s,w),p.fromBufferAttribute(s,C),x.fromBufferAttribute(f,j),y.fromBufferAttribute(f,w),A.fromBufferAttribute(f,C),_.sub(m),p.sub(m),y.sub(x),A.sub(x);const k=1/(y.x*A.y-A.x*y.y);isFinite(k)&&(R.copy(_).multiplyScalar(A.y).addScaledVector(p,-y.y).multiplyScalar(k),M.copy(p).multiplyScalar(y.x).addScaledVector(_,-A.x).multiplyScalar(k),h[j].add(R),h[w].add(R),h[C].add(R),v[j].add(M),v[w].add(M),v[C].add(M))}let P=this.groups;P.length===0&&(P=[{start:0,count:n.count}]);for(let j=0,w=P.length;j<w;++j){const C=P[j],k=C.start,lt=C.count;for(let dt=k,rt=k+lt;dt<rt;dt+=3)S(n.getX(dt+0),n.getX(dt+1),n.getX(dt+2))}const L=new ct,D=new ct,G=new ct,B=new ct;function O(j){G.fromBufferAttribute(u,j),B.copy(G);const w=h[j];L.copy(w),L.sub(G.multiplyScalar(G.dot(w))).normalize(),D.crossVectors(B,w);const k=D.dot(v[j])<0?-1:1;d.setXYZW(j,L.x,L.y,L.z,k)}for(let j=0,w=P.length;j<w;++j){const C=P[j],k=C.start,lt=C.count;for(let dt=k,rt=k+lt;dt<rt;dt+=3)O(n.getX(dt+0)),O(n.getX(dt+1)),O(n.getX(dt+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ua(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,y=s.count;x<y;x++)s.setXYZ(x,0,0,0);const u=new ct,f=new ct,d=new ct,h=new ct,v=new ct,m=new ct,_=new ct,p=new ct;if(n)for(let x=0,y=n.count;x<y;x+=3){const A=n.getX(x+0),R=n.getX(x+1),M=n.getX(x+2);u.fromBufferAttribute(a,A),f.fromBufferAttribute(a,R),d.fromBufferAttribute(a,M),_.subVectors(d,f),p.subVectors(u,f),_.cross(p),h.fromBufferAttribute(s,A),v.fromBufferAttribute(s,R),m.fromBufferAttribute(s,M),h.add(_),v.add(_),m.add(_),s.setXYZ(A,h.x,h.y,h.z),s.setXYZ(R,v.x,v.y,v.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let x=0,y=a.count;x<y;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),d.fromBufferAttribute(a,x+2),_.subVectors(d,f),p.subVectors(u,f),_.cross(p),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)Dn.fromBufferAttribute(n,a),Dn.normalize(),n.setXYZ(a,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function n(h,v){const m=h.array,_=h.itemSize,p=h.normalized,x=new m.constructor(v.length*_);let y=0,A=0;for(let R=0,M=v.length;R<M;R++){h.isInterleavedBufferAttribute?y=v[R]*h.data.stride+h.offset:y=v[R]*_;for(let S=0;S<_;S++)x[A++]=m[y++]}return new ua(x,_,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new rs,s=this.index.array,u=this.attributes;for(const h in u){const v=u[h],m=n(v,s);a.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const v=[],m=f[h];for(let _=0,p=m.length;_<p;_++){const x=m[_],y=n(x,s);v.push(y)}a.morphAttributes[h]=v}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,v=d.length;h<v;h++){const m=d[h];a.addGroup(m.start,m.count,m.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const v=this.parameters;for(const m in v)v[m]!==void 0&&(n[m]=v[m]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const v in s){const m=s[v];n.data.attributes[v]=m.toJSON(n.data)}const u={};let f=!1;for(const v in this.morphAttributes){const m=this.morphAttributes[v],_=[];for(let p=0,x=m.length;p<x;p++){const y=m[p];_.push(y.toJSON(n.data))}_.length>0&&(u[v]=_,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(n.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(n.data.boundingSphere=h.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const m in u){const _=u[m];this.setAttribute(m,_.clone(a))}const f=n.morphAttributes;for(const m in f){const _=[],p=f[m];for(let x=0,y=p.length;x<y;x++)_.push(p[x].clone(a));this.morphAttributes[m]=_}this.morphTargetsRelative=n.morphTargetsRelative;const d=n.groups;for(let m=0,_=d.length;m<_;m++){const p=d[m];this.addGroup(p.start,p.count,p.materialIndex)}const h=n.boundingBox;h!==null&&(this.boundingBox=h.clone());const v=n.boundingSphere;return v!==null&&(this.boundingSphere=v.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const b0=new En,Wr=new Sx,_c=new jp,A0=new ct,xc=new ct,Sc=new ct,yc=new ct,Fh=new ct,Mc=new ct,R0=new ct,Ec=new ct;class Wi extends xi{constructor(n=new rs,a=new Mx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const h=this.morphTargetInfluences;if(f&&h){Mc.set(0,0,0);for(let v=0,m=f.length;v<m;v++){const _=h[v],p=f[v];_!==0&&(Fh.fromBufferAttribute(p,n),d?Mc.addScaledVector(Fh,_):Mc.addScaledVector(Fh.sub(a),_))}a.add(Mc)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),_c.copy(s.boundingSphere),_c.applyMatrix4(f),Wr.copy(n.ray).recast(n.near),!(_c.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(_c,A0)===null||Wr.origin.distanceToSquared(A0)>(n.far-n.near)**2))&&(b0.copy(f).invert(),Wr.copy(n.ray).applyMatrix4(b0),!(s.boundingBox!==null&&Wr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Wr)))}_computeIntersections(n,a,s){let u;const f=this.geometry,d=this.material,h=f.index,v=f.attributes.position,m=f.attributes.uv,_=f.attributes.uv1,p=f.attributes.normal,x=f.groups,y=f.drawRange;if(h!==null)if(Array.isArray(d))for(let A=0,R=x.length;A<R;A++){const M=x[A],S=d[M.materialIndex],P=Math.max(M.start,y.start),L=Math.min(h.count,Math.min(M.start+M.count,y.start+y.count));for(let D=P,G=L;D<G;D+=3){const B=h.getX(D),O=h.getX(D+1),j=h.getX(D+2);u=Tc(this,S,n,s,m,_,p,B,O,j),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=M.materialIndex,a.push(u))}}else{const A=Math.max(0,y.start),R=Math.min(h.count,y.start+y.count);for(let M=A,S=R;M<S;M+=3){const P=h.getX(M),L=h.getX(M+1),D=h.getX(M+2);u=Tc(this,d,n,s,m,_,p,P,L,D),u&&(u.faceIndex=Math.floor(M/3),a.push(u))}}else if(v!==void 0)if(Array.isArray(d))for(let A=0,R=x.length;A<R;A++){const M=x[A],S=d[M.materialIndex],P=Math.max(M.start,y.start),L=Math.min(v.count,Math.min(M.start+M.count,y.start+y.count));for(let D=P,G=L;D<G;D+=3){const B=D,O=D+1,j=D+2;u=Tc(this,S,n,s,m,_,p,B,O,j),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=M.materialIndex,a.push(u))}}else{const A=Math.max(0,y.start),R=Math.min(v.count,y.start+y.count);for(let M=A,S=R;M<S;M+=3){const P=M,L=M+1,D=M+2;u=Tc(this,d,n,s,m,_,p,P,L,D),u&&(u.faceIndex=Math.floor(M/3),a.push(u))}}}}function WE(o,n,a,s,u,f,d,h){let v;if(n.side===ri?v=s.intersectTriangle(d,f,u,!0,h):v=s.intersectTriangle(u,f,d,n.side===Mr,h),v===null)return null;Ec.copy(h),Ec.applyMatrix4(o.matrixWorld);const m=a.ray.origin.distanceTo(Ec);return m<a.near||m>a.far?null:{distance:m,point:Ec.clone(),object:o}}function Tc(o,n,a,s,u,f,d,h,v,m){o.getVertexPosition(h,xc),o.getVertexPosition(v,Sc),o.getVertexPosition(m,yc);const _=WE(o,n,a,s,xc,Sc,yc,R0);if(_){const p=new ct;qi.getBarycoord(R0,xc,Sc,yc,p),u&&(_.uv=qi.getInterpolatedAttribute(u,h,v,m,p,new ke)),f&&(_.uv1=qi.getInterpolatedAttribute(f,h,v,m,p,new ke)),d&&(_.normal=qi.getInterpolatedAttribute(d,h,v,m,p,new ct),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:h,b:v,c:m,normal:new ct,materialIndex:0};qi.getNormal(xc,Sc,yc,x.normal),_.face=x,_.barycoord=p}return _}class Il extends rs{constructor(n=1,a=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const v=[],m=[],_=[],p=[];let x=0,y=0;A("z","y","x",-1,-1,s,a,n,d,f,0),A("z","y","x",1,-1,s,a,-n,d,f,1),A("x","z","y",1,1,n,s,a,u,d,2),A("x","z","y",1,-1,n,s,-a,u,d,3),A("x","y","z",1,-1,n,a,s,u,f,4),A("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(v),this.setAttribute("position",new is(m,3)),this.setAttribute("normal",new is(_,3)),this.setAttribute("uv",new is(p,2));function A(R,M,S,P,L,D,G,B,O,j,w){const C=D/O,k=G/j,lt=D/2,dt=G/2,rt=B/2,ut=O+1,q=j+1;let ot=0,Y=0;const Mt=new ct;for(let Tt=0;Tt<q;Tt++){const Xt=Tt*k-dt;for(let ue=0;ue<ut;ue++){const De=ue*C-lt;Mt[R]=De*P,Mt[M]=Xt*L,Mt[S]=rt,m.push(Mt.x,Mt.y,Mt.z),Mt[R]=0,Mt[M]=0,Mt[S]=B>0?1:-1,_.push(Mt.x,Mt.y,Mt.z),p.push(ue/O),p.push(1-Tt/j),ot+=1}}for(let Tt=0;Tt<j;Tt++)for(let Xt=0;Xt<O;Xt++){const ue=x+Xt+ut*Tt,De=x+Xt+ut*(Tt+1),I=x+(Xt+1)+ut*(Tt+1),ft=x+(Xt+1)+ut*Tt;v.push(ue,De,ft),v.push(De,I,ft),Y+=6}h.addGroup(y,Y,w),y+=Y,x+=ot}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Il(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function _o(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Kn(o){const n={};for(let a=0;a<o.length;a++){const s=_o(o[a]);for(const u in s)n[u]=s[u]}return n}function jE(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function bx(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Ge.workingColorSpace}const ZE={clone:_o,merge:Kn};var KE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,QE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ca extends Vc{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=KE,this.fragmentShader=QE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=_o(n.uniforms),this.uniformsGroups=jE(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?a.uniforms[u]={type:"t",value:d.toJSON(n).uuid}:d&&d.isColor?a.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[u]={type:"m4",value:d.toArray()}:a.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class Ax extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new En,this.projectionMatrix=new En,this.projectionMatrixInverse=new En,this.coordinateSystem=la,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xr=new ct,C0=new ke,w0=new ke;class Ni extends Ax{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=Nl*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return Nl*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(xr.x,xr.y).multiplyScalar(-n/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(xr.x,xr.y).multiplyScalar(-n/xr.z)}getViewSize(n,a){return this.getViewBounds(n,C0,w0),a.subVectors(w0,C0)}setViewOffset(n,a,s,u,f,d){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(bl*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const v=d.fullWidth,m=d.fullHeight;f+=d.offsetX*u/v,a-=d.offsetY*s/m,u*=d.width/v,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=n*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const so=-90,oo=1;class JE extends xi{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ni(so,oo,n,a);u.layers=this.layers,this.add(u);const f=new Ni(so,oo,n,a);f.layers=this.layers,this.add(f);const d=new Ni(so,oo,n,a);d.layers=this.layers,this.add(d);const h=new Ni(so,oo,n,a);h.layers=this.layers,this.add(h);const v=new Ni(so,oo,n,a);v.layers=this.layers,this.add(v);const m=new Ni(so,oo,n,a);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,d,h,v]=a;for(const m of a)this.remove(m);if(n===la)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),v.up.set(0,1,0),v.lookAt(0,0,-1);else if(n===Bc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),v.up.set(0,-1,0),v.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const m of a)this.add(m),m.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,v,m,_]=this.children,p=n.getRenderTarget(),x=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),A=n.xr.enabled;n.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,d),n.setRenderTarget(s,2,u),n.render(a,h),n.setRenderTarget(s,3,u),n.render(a,v),n.setRenderTarget(s,4,u),n.render(a,m),s.texture.generateMipmaps=R,n.setRenderTarget(s,5,u),n.render(a,_),n.setRenderTarget(p,x,y),n.xr.enabled=A,s.texture.needsPMREMUpdate=!0}}class Rx extends Un{constructor(n=[],a=mo,s,u,f,d,h,v,m,_){super(n,a,s,u,f,d,h,v,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class $E extends Er{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new Rx(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Il(5,5,5),f=new ca({name:"CubemapFromEquirect",uniforms:_o(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ri,blending:yr});f.uniforms.tEquirect.value=a;const d=new Wi(u,f),h=a.minFilter;return a.minFilter===Sr&&(a.minFilter=vi),new JE(1,10,this).update(n,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(a,s,u);n.setRenderTarget(f)}}class Ml extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tT={type:"move"};class Hh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ml,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ml,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ml,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,d=null;const h=this._targetRay,v=this._grip,m=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(m&&n.hand){d=!0;for(const R of n.hand.values()){const M=a.getJointPose(R,s),S=this._getHandJoint(m,R);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const _=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],x=_.position.distanceTo(p.position),y=.02,A=.005;m.inputState.pinching&&x>y+A?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!m.inputState.pinching&&x<=y-A&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else v!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,f.linearVelocity?(v.hasLinearVelocity=!0,v.linearVelocity.copy(f.linearVelocity)):v.hasLinearVelocity=!1,f.angularVelocity?(v.hasAngularVelocity=!0,v.angularVelocity.copy(f.angularVelocity)):v.hasAngularVelocity=!1));h!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(tT)))}return h!==null&&(h.visible=u!==null),v!==null&&(v.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new Ml;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class eT extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ia,this.environmentIntensity=1,this.environmentRotation=new Ia,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class nT extends Un{constructor(n=null,a=1,s=1,u,f,d,h,v,m=_i,_=_i,p,x){super(null,d,h,v,m,_,u,f,p,x),this.isDataTexture=!0,this.image={data:n,width:a,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vh=new ct,iT=new ct,aT=new ye;class Jr{constructor(n=new ct(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Vh.subVectors(s,a).cross(iT.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Vh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||aT.getNormalMatrix(n),u=this.coplanarPoint(Vh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const jr=new jp,rT=new ke(.5,.5),bc=new ct;class Cx{constructor(n=new Jr,a=new Jr,s=new Jr,u=new Jr,f=new Jr,d=new Jr){this.planes=[n,a,s,u,f,d]}set(n,a,s,u,f,d){const h=this.planes;return h[0].copy(n),h[1].copy(a),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=la,s=!1){const u=this.planes,f=n.elements,d=f[0],h=f[1],v=f[2],m=f[3],_=f[4],p=f[5],x=f[6],y=f[7],A=f[8],R=f[9],M=f[10],S=f[11],P=f[12],L=f[13],D=f[14],G=f[15];if(u[0].setComponents(m-d,y-_,S-A,G-P).normalize(),u[1].setComponents(m+d,y+_,S+A,G+P).normalize(),u[2].setComponents(m+h,y+p,S+R,G+L).normalize(),u[3].setComponents(m-h,y-p,S-R,G-L).normalize(),s)u[4].setComponents(v,x,M,D).normalize(),u[5].setComponents(m-v,y-x,S-M,G-D).normalize();else if(u[4].setComponents(m-v,y-x,S-M,G-D).normalize(),a===la)u[5].setComponents(m+v,y+x,S+M,G+D).normalize();else if(a===Bc)u[5].setComponents(v,x,M,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),jr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(n){jr.center.set(0,0,0);const a=rT.distanceTo(n.center);return jr.radius=.7071067811865476+a,jr.applyMatrix4(n.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(bc.x=u.normal.x>0?n.max.x:n.min.x,bc.y=u.normal.y>0?n.max.y:n.min.y,bc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(bc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sT extends Un{constructor(n,a,s,u,f=vi,d=vi,h,v,m){super(n,a,s,u,f,d,h,v,m),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const _=this;function p(){_.needsUpdate=!0,_._requestVideoFrameCallbackId=n.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in n&&(this._requestVideoFrameCallbackId=n.requestVideoFrameCallback(p))}clone(){return new this.constructor(this.image).copy(this)}update(){const n=this.image;"requestVideoFrameCallback"in n===!1&&n.readyState>=n.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}}class wx extends Un{constructor(n,a,s=as,u,f,d,h=_i,v=_i,m,_=Dl,p=1){if(_!==Dl&&_!==Ul)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:n,height:a,depth:p};super(x,u,f,d,h,v,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new Wp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Dx extends Un{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class yo extends rs{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,d=a/2,h=Math.floor(s),v=Math.floor(u),m=h+1,_=v+1,p=n/h,x=a/v,y=[],A=[],R=[],M=[];for(let S=0;S<_;S++){const P=S*x-d;for(let L=0;L<m;L++){const D=L*p-f;A.push(D,-P,0),R.push(0,0,1),M.push(L/h),M.push(1-S/v)}}for(let S=0;S<v;S++)for(let P=0;P<h;P++){const L=P+m*S,D=P+m*(S+1),G=P+1+m*(S+1),B=P+1+m*S;y.push(L,D,B),y.push(D,G,B)}this.setIndex(y),this.setAttribute("position",new is(A,3)),this.setAttribute("normal",new is(R,3)),this.setAttribute("uv",new is(M,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new yo(n.width,n.height,n.widthSegments,n.heightSegments)}}class oT extends Vc{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class lT extends Vc{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class uT extends Ax{constructor(n=-1,a=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,d=s+n,h=u+a,v=u-a;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=_*this.view.offsetY,v=h-_*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,v,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class cT extends Ni{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}const D0=new En;class fT{constructor(n,a,s=0,u=1/0){this.ray=new Sx(n,a),this.near=s,this.far=u,this.camera=null,this.layers=new Zp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(n,a){this.ray.set(n,a)}setFromCamera(n,a){a.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(a.matrixWorld),this.ray.direction.set(n.x,n.y,.5).unproject(a).sub(this.ray.origin).normalize(),this.camera=a):a.isOrthographicCamera?(this.ray.origin.set(n.x,n.y,(a.near+a.far)/(a.near-a.far)).unproject(a),this.ray.direction.set(0,0,-1).transformDirection(a.matrixWorld),this.camera=a):console.error("THREE.Raycaster: Unsupported camera type: "+a.type)}setFromXRController(n){return D0.identity().extractRotation(n.matrixWorld),this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(D0),this}intersectObject(n,a=!0,s=[]){return zp(n,this,s,a),s.sort(U0),s}intersectObjects(n,a=!0,s=[]){for(let u=0,f=n.length;u<f;u++)zp(n[u],this,s,a);return s.sort(U0),s}}function U0(o,n){return o.distance-n.distance}function zp(o,n,a,s){let u=!0;if(o.layers.test(n.layers)&&o.raycast(n,a)===!1&&(u=!1),u===!0&&s===!0){const f=o.children;for(let d=0,h=f.length;d<h;d++)zp(f[d],n,a,!0)}}function N0(o,n,a,s){const u=dT(s);switch(a){case hx:return o*n;case mx:return o*n/u.components*u.byteLength;case Xp:return o*n/u.components*u.byteLength;case gx:return o*n*2/u.components*u.byteLength;case kp:return o*n*2/u.components*u.byteLength;case px:return o*n*3/u.components*u.byteLength;case Yi:return o*n*4/u.components*u.byteLength;case qp:return o*n*4/u.components*u.byteLength;case Uc:case Nc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Lc:case Oc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case up:case fp:return Math.max(o,16)*Math.max(n,8)/4;case lp:case cp:return Math.max(o,8)*Math.max(n,8)/2;case dp:case hp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case pp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case mp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case gp:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case _p:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case xp:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case yp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case bp:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case Rp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case Cp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case wp:case Dp:case Up:return Math.ceil(o/4)*Math.ceil(n/4)*16;case Np:case Lp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case Op:case Pp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function dT(o){switch(o){case za:case ux:return{byteLength:1,components:1};case Cl:case cx:case Ol:return{byteLength:2,components:1};case Vp:case Gp:return{byteLength:2,components:4};case as:case Hp:case La:return{byteLength:4,components:1};case fx:case dx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ux(){let o=null,n=!1,a=null,s=null;function u(f,d){a(f,d),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function hT(o){const n=new WeakMap;function a(h,v){const m=h.array,_=h.usage,p=m.byteLength,x=o.createBuffer();o.bindBuffer(v,x),o.bufferData(v,m,_),h.onUploadCallback();let y;if(m instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=o.SHORT;else if(m instanceof Uint32Array)y=o.UNSIGNED_INT;else if(m instanceof Int32Array)y=o.INT;else if(m instanceof Int8Array)y=o.BYTE;else if(m instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,v,m){const _=v.array,p=v.updateRanges;if(o.bindBuffer(m,h),p.length===0)o.bufferSubData(m,0,_);else{p.sort((y,A)=>y.start-A.start);let x=0;for(let y=1;y<p.length;y++){const A=p[x],R=p[y];R.start<=A.start+A.count+1?A.count=Math.max(A.count,R.start+R.count-A.start):(++x,p[x]=R)}p.length=x+1;for(let y=0,A=p.length;y<A;y++){const R=p[y];o.bufferSubData(m,R.start*_.BYTES_PER_ELEMENT,_,R.start,R.count)}v.clearUpdateRanges()}v.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const v=n.get(h);v&&(o.deleteBuffer(v.buffer),n.delete(h))}function d(h,v){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=n.get(h);(!_||_.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=n.get(h);if(m===void 0)n.set(h,a(h,v));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,v),m.version=h.version}}return{get:u,remove:f,update:d}}var pT=`#ifdef USE_ALPHAHASH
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
#endif`,vT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_T=`#ifdef USE_ALPHATEST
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
#endif`,PT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ZT=`#ifdef USE_ENVMAP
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
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
}`,vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_b=`uniform samplerCube tCube;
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
}`,zb=`#define PHONG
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
}`,Ee={alphahash_fragment:pT,alphahash_pars_fragment:mT,alphamap_fragment:gT,alphamap_pars_fragment:vT,alphatest_fragment:_T,alphatest_pars_fragment:xT,aomap_fragment:ST,aomap_pars_fragment:yT,batching_pars_vertex:MT,batching_vertex:ET,begin_vertex:TT,beginnormal_vertex:bT,bsdfs:AT,iridescence_fragment:RT,bumpmap_pars_fragment:CT,clipping_planes_fragment:wT,clipping_planes_pars_fragment:DT,clipping_planes_pars_vertex:UT,clipping_planes_vertex:NT,color_fragment:LT,color_pars_fragment:OT,color_pars_vertex:PT,color_vertex:zT,common:IT,cube_uv_reflection_fragment:BT,defaultnormal_vertex:FT,displacementmap_pars_vertex:HT,displacementmap_vertex:VT,emissivemap_fragment:GT,emissivemap_pars_fragment:XT,colorspace_fragment:kT,colorspace_pars_fragment:qT,envmap_fragment:YT,envmap_common_pars_fragment:WT,envmap_pars_fragment:jT,envmap_pars_vertex:ZT,envmap_physical_pars_fragment:s1,envmap_vertex:KT,fog_vertex:QT,fog_pars_vertex:JT,fog_fragment:$T,fog_pars_fragment:t1,gradientmap_pars_fragment:e1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:a1,lights_pars_begin:r1,lights_toon_fragment:o1,lights_toon_pars_fragment:l1,lights_phong_fragment:u1,lights_phong_pars_fragment:c1,lights_physical_fragment:f1,lights_physical_pars_fragment:d1,lights_fragment_begin:h1,lights_fragment_maps:p1,lights_fragment_end:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:v1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:x1,map_fragment:S1,map_pars_fragment:y1,map_particle_fragment:M1,map_particle_pars_fragment:E1,metalnessmap_fragment:T1,metalnessmap_pars_fragment:b1,morphinstance_vertex:A1,morphcolor_vertex:R1,morphnormal_vertex:C1,morphtarget_pars_vertex:w1,morphtarget_vertex:D1,normal_fragment_begin:U1,normal_fragment_maps:N1,normal_pars_fragment:L1,normal_pars_vertex:O1,normal_vertex:P1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:B1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:H1,opaque_fragment:V1,packing:G1,premultiplied_alpha_fragment:X1,project_vertex:k1,dithering_fragment:q1,dithering_pars_fragment:Y1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:K1,shadowmap_vertex:Q1,shadowmask_pars_fragment:J1,skinbase_vertex:$1,skinning_pars_vertex:tb,skinning_vertex:eb,skinnormal_vertex:nb,specularmap_fragment:ib,specularmap_pars_fragment:ab,tonemapping_fragment:rb,tonemapping_pars_fragment:sb,transmission_fragment:ob,transmission_pars_fragment:lb,uv_pars_fragment:ub,uv_pars_vertex:cb,uv_vertex:fb,worldpos_vertex:db,background_vert:hb,background_frag:pb,backgroundCube_vert:mb,backgroundCube_frag:gb,cube_vert:vb,cube_frag:_b,depth_vert:xb,depth_frag:Sb,distanceRGBA_vert:yb,distanceRGBA_frag:Mb,equirect_vert:Eb,equirect_frag:Tb,linedashed_vert:bb,linedashed_frag:Ab,meshbasic_vert:Rb,meshbasic_frag:Cb,meshlambert_vert:wb,meshlambert_frag:Db,meshmatcap_vert:Ub,meshmatcap_frag:Nb,meshnormal_vert:Lb,meshnormal_frag:Ob,meshphong_vert:Pb,meshphong_frag:zb,meshphysical_vert:Ib,meshphysical_frag:Bb,meshtoon_vert:Fb,meshtoon_frag:Hb,points_vert:Vb,points_frag:Gb,shadow_vert:Xb,shadow_frag:kb,sprite_vert:qb,sprite_frag:Yb},Ft={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},sa={basic:{uniforms:Kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Kn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Kn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Kn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Kn([Ft.points,Ft.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Kn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Kn([Ft.common,Ft.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Kn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Kn([Ft.sprite,Ft.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distanceRGBA:{uniforms:Kn([Ft.common,Ft.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distanceRGBA_vert,fragmentShader:Ee.distanceRGBA_frag},shadow:{uniforms:Kn([Ft.lights,Ft.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};sa.physical={uniforms:Kn([sa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};const Ac={r:0,b:0,g:0},Zr=new Ia,Wb=new En;function jb(o,n,a,s,u,f,d){const h=new $e(0);let v=f===!0?0:1,m,_,p=null,x=0,y=null;function A(L){let D=L.isScene===!0?L.background:null;return D&&D.isTexture&&(D=(L.backgroundBlurriness>0?a:n).get(D)),D}function R(L){let D=!1;const G=A(L);G===null?S(h,v):G&&G.isColor&&(S(G,1),D=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,d):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(L,D){const G=A(D);G&&(G.isCubeTexture||G.mapping===Hc)?(_===void 0&&(_=new Wi(new Il(1,1,1),new ca({name:"BackgroundCubeMaterial",uniforms:_o(sa.backgroundCube.uniforms),vertexShader:sa.backgroundCube.vertexShader,fragmentShader:sa.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(B,O,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(_)),Zr.copy(D.backgroundRotation),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),_.material.uniforms.envMap.value=G,_.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Wb.makeRotationFromEuler(Zr)),_.material.toneMapped=Ge.getTransfer(G.colorSpace)!==Je,(p!==G||x!==G.version||y!==o.toneMapping)&&(_.material.needsUpdate=!0,p=G,x=G.version,y=o.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null)):G&&G.isTexture&&(m===void 0&&(m=new Wi(new yo(2,2),new ca({name:"BackgroundMaterial",uniforms:_o(sa.background.uniforms),vertexShader:sa.background.vertexShader,fragmentShader:sa.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(m)),m.material.uniforms.t2D.value=G,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Ge.getTransfer(G.colorSpace)!==Je,G.matrixAutoUpdate===!0&&G.updateMatrix(),m.material.uniforms.uvTransform.value.copy(G.matrix),(p!==G||x!==G.version||y!==o.toneMapping)&&(m.material.needsUpdate=!0,p=G,x=G.version,y=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function S(L,D){L.getRGB(Ac,bx(o)),s.buffers.color.setClear(Ac.r,Ac.g,Ac.b,D,d)}function P(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(L,D=1){h.set(L),v=D,S(h,v)},getClearAlpha:function(){return v},setClearAlpha:function(L){v=L,S(h,v)},render:R,addToRenderList:M,dispose:P}}function Zb(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,d=!1;function h(C,k,lt,dt,rt){let ut=!1;const q=p(dt,lt,k);f!==q&&(f=q,m(f.object)),ut=y(C,dt,lt,rt),ut&&A(C,dt,lt,rt),rt!==null&&n.update(rt,o.ELEMENT_ARRAY_BUFFER),(ut||d)&&(d=!1,D(C,k,lt,dt),rt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(rt).buffer))}function v(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function _(C){return o.deleteVertexArray(C)}function p(C,k,lt){const dt=lt.wireframe===!0;let rt=s[C.id];rt===void 0&&(rt={},s[C.id]=rt);let ut=rt[k.id];ut===void 0&&(ut={},rt[k.id]=ut);let q=ut[dt];return q===void 0&&(q=x(v()),ut[dt]=q),q}function x(C){const k=[],lt=[],dt=[];for(let rt=0;rt<a;rt++)k[rt]=0,lt[rt]=0,dt[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:lt,attributeDivisors:dt,object:C,attributes:{},index:null}}function y(C,k,lt,dt){const rt=f.attributes,ut=k.attributes;let q=0;const ot=lt.getAttributes();for(const Y in ot)if(ot[Y].location>=0){const Tt=rt[Y];let Xt=ut[Y];if(Xt===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(Xt=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(Xt=C.instanceColor)),Tt===void 0||Tt.attribute!==Xt||Xt&&Tt.data!==Xt.data)return!0;q++}return f.attributesNum!==q||f.index!==dt}function A(C,k,lt,dt){const rt={},ut=k.attributes;let q=0;const ot=lt.getAttributes();for(const Y in ot)if(ot[Y].location>=0){let Tt=ut[Y];Tt===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(Tt=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(Tt=C.instanceColor));const Xt={};Xt.attribute=Tt,Tt&&Tt.data&&(Xt.data=Tt.data),rt[Y]=Xt,q++}f.attributes=rt,f.attributesNum=q,f.index=dt}function R(){const C=f.newAttributes;for(let k=0,lt=C.length;k<lt;k++)C[k]=0}function M(C){S(C,0)}function S(C,k){const lt=f.newAttributes,dt=f.enabledAttributes,rt=f.attributeDivisors;lt[C]=1,dt[C]===0&&(o.enableVertexAttribArray(C),dt[C]=1),rt[C]!==k&&(o.vertexAttribDivisor(C,k),rt[C]=k)}function P(){const C=f.newAttributes,k=f.enabledAttributes;for(let lt=0,dt=k.length;lt<dt;lt++)k[lt]!==C[lt]&&(o.disableVertexAttribArray(lt),k[lt]=0)}function L(C,k,lt,dt,rt,ut,q){q===!0?o.vertexAttribIPointer(C,k,lt,rt,ut):o.vertexAttribPointer(C,k,lt,dt,rt,ut)}function D(C,k,lt,dt){R();const rt=dt.attributes,ut=lt.getAttributes(),q=k.defaultAttributeValues;for(const ot in ut){const Y=ut[ot];if(Y.location>=0){let Mt=rt[ot];if(Mt===void 0&&(ot==="instanceMatrix"&&C.instanceMatrix&&(Mt=C.instanceMatrix),ot==="instanceColor"&&C.instanceColor&&(Mt=C.instanceColor)),Mt!==void 0){const Tt=Mt.normalized,Xt=Mt.itemSize,ue=n.get(Mt);if(ue===void 0)continue;const De=ue.buffer,I=ue.type,ft=ue.bytesPerElement,$=I===o.INT||I===o.UNSIGNED_INT||Mt.gpuType===Hp;if(Mt.isInterleavedBufferAttribute){const at=Mt.data,bt=at.stride,Ot=Mt.offset;if(at.isInstancedInterleavedBuffer){for(let At=0;At<Y.locationSize;At++)S(Y.location+At,at.meshPerAttribute);C.isInstancedMesh!==!0&&dt._maxInstanceCount===void 0&&(dt._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let At=0;At<Y.locationSize;At++)M(Y.location+At);o.bindBuffer(o.ARRAY_BUFFER,De);for(let At=0;At<Y.locationSize;At++)L(Y.location+At,Xt/Y.locationSize,I,Tt,bt*ft,(Ot+Xt/Y.locationSize*At)*ft,$)}else{if(Mt.isInstancedBufferAttribute){for(let at=0;at<Y.locationSize;at++)S(Y.location+at,Mt.meshPerAttribute);C.isInstancedMesh!==!0&&dt._maxInstanceCount===void 0&&(dt._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let at=0;at<Y.locationSize;at++)M(Y.location+at);o.bindBuffer(o.ARRAY_BUFFER,De);for(let at=0;at<Y.locationSize;at++)L(Y.location+at,Xt/Y.locationSize,I,Tt,Xt*ft,Xt/Y.locationSize*at*ft,$)}}else if(q!==void 0){const Tt=q[ot];if(Tt!==void 0)switch(Tt.length){case 2:o.vertexAttrib2fv(Y.location,Tt);break;case 3:o.vertexAttrib3fv(Y.location,Tt);break;case 4:o.vertexAttrib4fv(Y.location,Tt);break;default:o.vertexAttrib1fv(Y.location,Tt)}}}}P()}function G(){j();for(const C in s){const k=s[C];for(const lt in k){const dt=k[lt];for(const rt in dt)_(dt[rt].object),delete dt[rt];delete k[lt]}delete s[C]}}function B(C){if(s[C.id]===void 0)return;const k=s[C.id];for(const lt in k){const dt=k[lt];for(const rt in dt)_(dt[rt].object),delete dt[rt];delete k[lt]}delete s[C.id]}function O(C){for(const k in s){const lt=s[k];if(lt[C.id]===void 0)continue;const dt=lt[C.id];for(const rt in dt)_(dt[rt].object),delete dt[rt];delete lt[C.id]}}function j(){w(),d=!0,f!==u&&(f=u,m(f.object))}function w(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:j,resetDefaultState:w,dispose:G,releaseStatesOfGeometry:B,releaseStatesOfProgram:O,initAttributes:R,enableAttribute:M,disableUnusedAttributes:P}}function Kb(o,n,a){let s;function u(m){s=m}function f(m,_){o.drawArrays(s,m,_),a.update(_,s,1)}function d(m,_,p){p!==0&&(o.drawArraysInstanced(s,m,_,p),a.update(_,s,p))}function h(m,_,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,p);let y=0;for(let A=0;A<p;A++)y+=_[A];a.update(y,s,1)}function v(m,_,p,x){if(p===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let A=0;A<m.length;A++)d(m[A],_[A],x[A]);else{y.multiDrawArraysInstancedWEBGL(s,m,0,_,0,x,0,p);let A=0;for(let R=0;R<p;R++)A+=_[R]*x[R];a.update(A,s,1)}}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=v}function Qb(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const O=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(O){return!(O!==Yi&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(O){const j=O===Ol&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(O!==za&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==La&&!j)}function v(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=a.precision!==void 0?a.precision:"highp";const _=v(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const p=a.logarithmicDepthBuffer===!0,x=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),G=A>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:v,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:A,maxTextureSize:R,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:P,maxVaryings:L,maxFragmentUniforms:D,vertexTextures:G,maxSamples:B}}function Jb(o){const n=this;let a=null,s=0,u=!1,f=!1;const d=new Jr,h=new ye,v={value:null,needsUpdate:!1};this.uniform=v,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const y=p.length!==0||x||s!==0||u;return u=x,s=p.length,y},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,x){a=_(p,x,0)},this.setState=function(p,x,y){const A=p.clippingPlanes,R=p.clipIntersection,M=p.clipShadows,S=o.get(p);if(!u||A===null||A.length===0||f&&!M)f?_(null):m();else{const P=f?0:s,L=P*4;let D=S.clippingState||null;v.value=D,D=_(A,x,L,y);for(let G=0;G!==L;++G)D[G]=a[G];S.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=P}};function m(){v.value!==a&&(v.value=a,v.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function _(p,x,y,A){const R=p!==null?p.length:0;let M=null;if(R!==0){if(M=v.value,A!==!0||M===null){const S=y+R*4,P=x.matrixWorldInverse;h.getNormalMatrix(P),(M===null||M.length<S)&&(M=new Float32Array(S));for(let L=0,D=y;L!==R;++L,D+=4)d.copy(p[L]).applyMatrix4(P,h),d.normal.toArray(M,D),M[D+3]=d.constant}v.value=M,v.needsUpdate=!0}return n.numPlanes=R,n.numIntersection=0,M}}function $b(o){let n=new WeakMap;function a(d,h){return h===ap?d.mapping=mo:h===rp&&(d.mapping=go),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===ap||h===rp)if(n.has(d)){const v=n.get(d).texture;return a(v,d.mapping)}else{const v=d.image;if(v&&v.height>0){const m=new $E(v.height);return m.fromEquirectangularTexture(o,d),n.set(d,m),d.addEventListener("dispose",u),a(m.texture,d.mapping)}else return null}}return d}function u(d){const h=d.target;h.removeEventListener("dispose",u);const v=n.get(h);v!==void 0&&(n.delete(h),v.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const co=4,L0=[.125,.215,.35,.446,.526,.582],es=20,Gh=new uT,O0=new $e;let Xh=null,kh=0,qh=0,Yh=!1;const $r=(1+Math.sqrt(5))/2,lo=1/$r,P0=[new ct(-$r,lo,0),new ct($r,lo,0),new ct(-lo,0,$r),new ct(lo,0,$r),new ct(0,$r,-lo),new ct(0,$r,lo),new ct(-1,1,-1),new ct(1,1,-1),new ct(-1,1,1),new ct(1,1,1)],tA=new ct;class z0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100,f={}){const{size:d=256,position:h=tA}=f;Xh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const v=this._allocateTargets();return v.depthBuffer=!0,this._sceneToCubeUV(n,s,u,v,h),a>0&&this._blur(v,0,0,a),this._applyPMREM(v),this._cleanup(v),v}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Xh,kh,qh),this._renderer.xr.enabled=Yh,n.scissorTest=!1,Rc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===mo||n.mapping===go?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Xh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:Ol,format:Yi,colorSpace:vo,depthBuffer:!1},u=I0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=I0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eA(f)),this._blurMaterial=nA(f,n,a)}return u}_compileMaterial(n){const a=new Wi(this._lodPlanes[0],n);this._renderer.compile(a,Gh)}_sceneToCubeUV(n,a,s,u,f){const v=new Ni(90,1,a,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],p=this._renderer,x=p.autoClear,y=p.toneMapping;p.getClearColor(O0),p.toneMapping=Oa,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null));const R=new Mx({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),M=new Wi(new Il,R);let S=!1;const P=n.background;P?P.isColor&&(R.color.copy(P),n.background=null,S=!0):(R.color.copy(O0),S=!0);for(let L=0;L<6;L++){const D=L%3;D===0?(v.up.set(0,m[L],0),v.position.set(f.x,f.y,f.z),v.lookAt(f.x+_[L],f.y,f.z)):D===1?(v.up.set(0,0,m[L]),v.position.set(f.x,f.y,f.z),v.lookAt(f.x,f.y+_[L],f.z)):(v.up.set(0,m[L],0),v.position.set(f.x,f.y,f.z),v.lookAt(f.x,f.y,f.z+_[L]));const G=this._cubeSize;Rc(u,D*G,L>2?G:0,G,G),p.setRenderTarget(u),S&&p.render(M,v),p.render(n,v)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=y,p.autoClear=x,n.background=P}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===mo||n.mapping===go;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=B0());const f=u?this._cubemapMaterial:this._equirectMaterial,d=new Wi(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=n;const v=this._cubeSize;Rc(a,0,0,3*v,2*v),s.setRenderTarget(a),s.render(d,Gh)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=P0[(u-f-1)%P0.length];this._blur(n,f-1,f,d,h)}a.autoClear=s}_blur(n,a,s,u,f){const d=this._pingPongRenderTarget;this._halfBlur(n,d,a,s,u,"latitudinal",f),this._halfBlur(d,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,d,h){const v=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,p=new Wi(this._lodPlanes[u],m),x=m.uniforms,y=this._sizeLods[s]-1,A=isFinite(f)?Math.PI/(2*y):2*Math.PI/(2*es-1),R=f/A,M=isFinite(f)?1+Math.floor(_*R):es;M>es&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${es}`);const S=[];let P=0;for(let O=0;O<es;++O){const j=O/R,w=Math.exp(-j*j/2);S.push(w),O===0?P+=w:O<M&&(P+=2*w)}for(let O=0;O<S.length;O++)S[O]=S[O]/P;x.envMap.value=n.texture,x.samples.value=M,x.weights.value=S,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:L}=this;x.dTheta.value=A,x.mipInt.value=L-s;const D=this._sizeLods[u],G=3*D*(u>L-co?u-L+co:0),B=4*(this._cubeSize-D);Rc(a,G,B,3*D,2*D),v.setRenderTarget(a),v.render(p,Gh)}}function eA(o){const n=[],a=[],s=[];let u=o;const f=o-co+1+L0.length;for(let d=0;d<f;d++){const h=Math.pow(2,u);a.push(h);let v=1/h;d>o-co?v=L0[d-o+co-1]:d===0&&(v=0),s.push(v);const m=1/(h-2),_=-m,p=1+m,x=[_,_,p,_,p,p,_,_,p,p,_,p],y=6,A=6,R=3,M=2,S=1,P=new Float32Array(R*A*y),L=new Float32Array(M*A*y),D=new Float32Array(S*A*y);for(let B=0;B<y;B++){const O=B%3*2/3-1,j=B>2?0:-1,w=[O,j,0,O+2/3,j,0,O+2/3,j+1,0,O,j,0,O+2/3,j+1,0,O,j+1,0];P.set(w,R*A*B),L.set(x,M*A*B);const C=[B,B,B,B,B,B];D.set(C,S*A*B)}const G=new rs;G.setAttribute("position",new ua(P,R)),G.setAttribute("uv",new ua(L,M)),G.setAttribute("faceIndex",new ua(D,S)),n.push(G),u>co&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function I0(o,n,a){const s=new Er(o,n,a);return s.texture.mapping=Hc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Rc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function nA(o,n,a){const s=new Float32Array(es),u=new ct(0,1,0);return new ca({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Kp(),fragmentShader:`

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
	`}function iA(o){let n=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const v=h.mapping,m=v===ap||v===rp,_=v===mo||v===go;if(m||_){let p=n.get(h);const x=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return a===null&&(a=new z0(o)),p=m?a.fromEquirectangular(h,p):a.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture;if(p!==void 0)return p.texture;{const y=h.image;return m&&y&&y.height>0||_&&y&&u(y)?(a===null&&(a=new z0(o)),p=m?a.fromEquirectangular(h):a.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function u(h){let v=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&v++;return v===m}function f(h){const v=h.target;v.removeEventListener("dispose",f);const m=n.get(v);m!==void 0&&(n.delete(v),m.dispose())}function d(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function aA(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&Ll("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function rA(o,n,a,s){const u={},f=new WeakMap;function d(p){const x=p.target;x.index!==null&&n.remove(x.index);for(const A in x.attributes)n.remove(x.attributes[A]);x.removeEventListener("dispose",d),delete u[x.id];const y=f.get(x);y&&(n.remove(y),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function h(p,x){return u[x.id]===!0||(x.addEventListener("dispose",d),u[x.id]=!0,a.memory.geometries++),x}function v(p){const x=p.attributes;for(const y in x)n.update(x[y],o.ARRAY_BUFFER)}function m(p){const x=[],y=p.index,A=p.attributes.position;let R=0;if(y!==null){const P=y.array;R=y.version;for(let L=0,D=P.length;L<D;L+=3){const G=P[L+0],B=P[L+1],O=P[L+2];x.push(G,B,B,O,O,G)}}else if(A!==void 0){const P=A.array;R=A.version;for(let L=0,D=P.length/3-1;L<D;L+=3){const G=L+0,B=L+1,O=L+2;x.push(G,B,B,O,O,G)}}else return;const M=new(_x(x)?Tx:Ex)(x,1);M.version=R;const S=f.get(p);S&&n.remove(S),f.set(p,M)}function _(p){const x=f.get(p);if(x){const y=p.index;y!==null&&x.version<y.version&&m(p)}else m(p);return f.get(p)}return{get:h,update:v,getWireframeAttribute:_}}function sA(o,n,a){let s;function u(x){s=x}let f,d;function h(x){f=x.type,d=x.bytesPerElement}function v(x,y){o.drawElements(s,y,f,x*d),a.update(y,s,1)}function m(x,y,A){A!==0&&(o.drawElementsInstanced(s,y,f,x*d,A),a.update(y,s,A))}function _(x,y,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,f,x,0,A);let M=0;for(let S=0;S<A;S++)M+=y[S];a.update(M,s,1)}function p(x,y,A,R){if(A===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<x.length;S++)m(x[S]/d,y[S],R[S]);else{M.multiDrawElementsInstancedWEBGL(s,y,0,f,x,0,R,0,A);let S=0;for(let P=0;P<A;P++)S+=y[P]*R[P];a.update(S,s,1)}}this.setMode=u,this.setIndex=h,this.render=v,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=p}function oA(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function lA(o,n,a){const s=new WeakMap,u=new sn;function f(d,h,v){const m=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=_!==void 0?_.length:0;let x=s.get(h);if(x===void 0||x.count!==p){let C=function(){j.dispose(),s.delete(h),h.removeEventListener("dispose",C)};var y=C;x!==void 0&&x.texture.dispose();const A=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let D=0;A===!0&&(D=1),R===!0&&(D=2),M===!0&&(D=3);let G=h.attributes.position.count*D,B=1;G>n.maxTextureSize&&(B=Math.ceil(G/n.maxTextureSize),G=n.maxTextureSize);const O=new Float32Array(G*B*4*p),j=new xx(O,G,B,p);j.type=La,j.needsUpdate=!0;const w=D*4;for(let k=0;k<p;k++){const lt=S[k],dt=P[k],rt=L[k],ut=G*B*4*k;for(let q=0;q<lt.count;q++){const ot=q*w;A===!0&&(u.fromBufferAttribute(lt,q),O[ut+ot+0]=u.x,O[ut+ot+1]=u.y,O[ut+ot+2]=u.z,O[ut+ot+3]=0),R===!0&&(u.fromBufferAttribute(dt,q),O[ut+ot+4]=u.x,O[ut+ot+5]=u.y,O[ut+ot+6]=u.z,O[ut+ot+7]=0),M===!0&&(u.fromBufferAttribute(rt,q),O[ut+ot+8]=u.x,O[ut+ot+9]=u.y,O[ut+ot+10]=u.z,O[ut+ot+11]=rt.itemSize===4?u.w:1)}}x={count:p,texture:j,size:new ke(G,B)},s.set(h,x),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)v.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let A=0;for(let M=0;M<m.length;M++)A+=m[M];const R=h.morphTargetsRelative?1:1-A;v.getUniforms().setValue(o,"morphTargetBaseInfluence",R),v.getUniforms().setValue(o,"morphTargetInfluences",m)}v.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),v.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function uA(o,n,a,s){let u=new WeakMap;function f(v){const m=s.render.frame,_=v.geometry,p=n.get(v,_);if(u.get(p)!==m&&(n.update(p),u.set(p,m)),v.isInstancedMesh&&(v.hasEventListener("dispose",h)===!1&&v.addEventListener("dispose",h),u.get(v)!==m&&(a.update(v.instanceMatrix,o.ARRAY_BUFFER),v.instanceColor!==null&&a.update(v.instanceColor,o.ARRAY_BUFFER),u.set(v,m))),v.isSkinnedMesh){const x=v.skeleton;u.get(x)!==m&&(x.update(),u.set(x,m))}return p}function d(){u=new WeakMap}function h(v){const m=v.target;m.removeEventListener("dispose",h),a.remove(m.instanceMatrix),m.instanceColor!==null&&a.remove(m.instanceColor)}return{update:f,dispose:d}}const Nx=new Un,H0=new wx(1,1),Lx=new xx,Ox=new zE,Px=new Rx,V0=[],G0=[],X0=new Float32Array(16),k0=new Float32Array(9),q0=new Float32Array(4);function Mo(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=V0[u];if(f===void 0&&(f=new Float32Array(u),V0[u]=f),n!==0){s.toArray(f,0);for(let d=1,h=0;d!==n;++d)h+=a,o[d].toArray(f,h)}return f}function bn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function An(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Gc(o,n){let a=G0[n];a===void 0&&(a=new Int32Array(n),G0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function cA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function fA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(bn(a,n))return;o.uniform2fv(this.addr,n),An(a,n)}}function dA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(bn(a,n))return;o.uniform3fv(this.addr,n),An(a,n)}}function hA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(bn(a,n))return;o.uniform4fv(this.addr,n),An(a,n)}}function pA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(bn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),An(a,n)}else{if(bn(a,s))return;q0.set(s),o.uniformMatrix2fv(this.addr,!1,q0),An(a,s)}}function mA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(bn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),An(a,n)}else{if(bn(a,s))return;k0.set(s),o.uniformMatrix3fv(this.addr,!1,k0),An(a,s)}}function gA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(bn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),An(a,n)}else{if(bn(a,s))return;X0.set(s),o.uniformMatrix4fv(this.addr,!1,X0),An(a,s)}}function vA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function _A(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(bn(a,n))return;o.uniform2iv(this.addr,n),An(a,n)}}function xA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(bn(a,n))return;o.uniform3iv(this.addr,n),An(a,n)}}function SA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(bn(a,n))return;o.uniform4iv(this.addr,n),An(a,n)}}function yA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function MA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(bn(a,n))return;o.uniform2uiv(this.addr,n),An(a,n)}}function EA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(bn(a,n))return;o.uniform3uiv(this.addr,n),An(a,n)}}function TA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(bn(a,n))return;o.uniform4uiv(this.addr,n),An(a,n)}}function bA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(H0.compareFunction=vx,f=H0):f=Nx,a.setTexture2D(n||f,u)}function AA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||Ox,u)}function RA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||Px,u)}function CA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||Lx,u)}function wA(o){switch(o){case 5126:return cA;case 35664:return fA;case 35665:return dA;case 35666:return hA;case 35674:return pA;case 35675:return mA;case 35676:return gA;case 5124:case 35670:return vA;case 35667:case 35671:return _A;case 35668:case 35672:return xA;case 35669:case 35673:return SA;case 5125:return yA;case 36294:return MA;case 36295:return EA;case 36296:return TA;case 35678:case 36198:case 36298:case 36306:case 35682:return bA;case 35679:case 36299:case 36307:return AA;case 35680:case 36300:case 36308:case 36293:return RA;case 36289:case 36303:case 36311:case 36292:return CA}}function DA(o,n){o.uniform1fv(this.addr,n)}function UA(o,n){const a=Mo(n,this.size,2);o.uniform2fv(this.addr,a)}function NA(o,n){const a=Mo(n,this.size,3);o.uniform3fv(this.addr,a)}function LA(o,n){const a=Mo(n,this.size,4);o.uniform4fv(this.addr,a)}function OA(o,n){const a=Mo(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function PA(o,n){const a=Mo(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function zA(o,n){const a=Mo(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function IA(o,n){o.uniform1iv(this.addr,n)}function BA(o,n){o.uniform2iv(this.addr,n)}function FA(o,n){o.uniform3iv(this.addr,n)}function HA(o,n){o.uniform4iv(this.addr,n)}function VA(o,n){o.uniform1uiv(this.addr,n)}function GA(o,n){o.uniform2uiv(this.addr,n)}function XA(o,n){o.uniform3uiv(this.addr,n)}function kA(o,n){o.uniform4uiv(this.addr,n)}function qA(o,n,a){const s=this.cache,u=n.length,f=Gc(a,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));for(let d=0;d!==u;++d)a.setTexture2D(n[d]||Nx,f[d])}function YA(o,n,a){const s=this.cache,u=n.length,f=Gc(a,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));for(let d=0;d!==u;++d)a.setTexture3D(n[d]||Ox,f[d])}function WA(o,n,a){const s=this.cache,u=n.length,f=Gc(a,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));for(let d=0;d!==u;++d)a.setTextureCube(n[d]||Px,f[d])}function jA(o,n,a){const s=this.cache,u=n.length,f=Gc(a,u);bn(s,f)||(o.uniform1iv(this.addr,f),An(s,f));for(let d=0;d!==u;++d)a.setTexture2DArray(n[d]||Lx,f[d])}function ZA(o){switch(o){case 5126:return DA;case 35664:return UA;case 35665:return NA;case 35666:return LA;case 35674:return OA;case 35675:return PA;case 35676:return zA;case 5124:case 35670:return IA;case 35667:case 35671:return BA;case 35668:case 35672:return FA;case 35669:case 35673:return HA;case 5125:return VA;case 36294:return GA;case 36295:return XA;case 36296:return kA;case 35678:case 36198:case 36298:case 36306:case 35682:return qA;case 35679:case 36299:case 36307:return YA;case 35680:case 36300:case 36308:case 36293:return WA;case 36289:case 36303:case 36311:case 36292:return jA}}class KA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=wA(a.type)}}class QA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=ZA(a.type)}}class JA{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(n,a[h.id],s)}}}const Wh=/(\w+)(\])?(\[|\.)?/g;function Y0(o,n){o.seq.push(n),o.map[n.id]=n}function $A(o,n,a){const s=o.name,u=s.length;for(Wh.lastIndex=0;;){const f=Wh.exec(s),d=Wh.lastIndex;let h=f[1];const v=f[2]==="]",m=f[3];if(v&&(h=h|0),m===void 0||m==="["&&d+2===u){Y0(a,m===void 0?new KA(h,o,n):new QA(h,o,n));break}else{let p=a.map[h];p===void 0&&(p=new JA(h),Y0(a,p)),a=p}}}class Pc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),d=n.getUniformLocation(a,f.name);$A(f,d,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,d=a.length;f!==d;++f){const h=a[f],v=s[h.id];v.needsUpdate!==!1&&h.setValue(n,v.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const d=n[u];d.id in a&&s.push(d)}return s}}function W0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const tR=37297;let eR=0;function nR(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===n?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const j0=new ye;function iR(o){Ge._getMatrix(j0,Ge.workingColorSpace,o);const n=`mat3( ${j0.elements.map(a=>a.toFixed(4))} )`;switch(Ge.getTransfer(o)){case Ic:return[n,"LinearTransferOETF"];case Je:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function Z0(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+nR(o.getShaderSource(n),h)}else return f}function aR(o,n){const a=iR(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function rR(o,n){let a;switch(n){case jM:a="Linear";break;case ZM:a="Reinhard";break;case KM:a="Cineon";break;case QM:a="ACESFilmic";break;case $M:a="AgX";break;case tE:a="Neutral";break;case JM:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const Cc=new ct;function sR(){Ge.getLuminanceCoefficients(Cc);const o=Cc.x.toFixed(4),n=Cc.y.toFixed(4),a=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function lR(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function uR(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(n,d),locationSize:h}}return a}function El(o){return o!==""}function K0(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Q0(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const cR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ip(o){return o.replace(cR,dR)}const fR=new Map;function dR(o,n){let a=Ee[n];if(a===void 0){const s=fR.get(n);if(s!==void 0)a=Ee[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Ip(a)}const hR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(o){return o.replace(hR,pR)}function pR(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function $0(o){let n=`precision ${o.precision} float;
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
#define LOW_PRECISION`),n}function mR(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===sx?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===RM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Da&&(n="SHADOWMAP_TYPE_VSM"),n}function gR(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case mo:case go:n="ENVMAP_TYPE_CUBE";break;case Hc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function vR(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case go:n="ENVMAP_MODE_REFRACTION";break}return n}function _R(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case ox:n="ENVMAP_BLENDING_MULTIPLY";break;case YM:n="ENVMAP_BLENDING_MIX";break;case WM:n="ENVMAP_BLENDING_ADD";break}return n}function xR(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function SR(o,n,a,s){const u=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const v=mR(a),m=gR(a),_=vR(a),p=_R(a),x=xR(a),y=oR(a),A=lR(f),R=u.createProgram();let M,S,P=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(M=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(El).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(El).join(`
`),S.length>0&&(S+=`
`)):(M=[$0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+v:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),S=[$0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+m:"",a.envMap?"#define "+_:"",a.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+v:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Oa?"#define TONE_MAPPING":"",a.toneMapping!==Oa?Ee.tonemapping_pars_fragment:"",a.toneMapping!==Oa?rR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,aR("linearToOutputTexel",a.outputColorSpace),sR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(El).join(`
`)),d=Ip(d),d=K0(d,a),d=Q0(d,a),h=Ip(h),h=K0(h,a),h=Q0(h,a),d=J0(d),h=J0(h),a.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",a.glslVersion===f0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===f0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const L=P+M+d,D=P+S+h,G=W0(u,u.VERTEX_SHADER,L),B=W0(u,u.FRAGMENT_SHADER,D);u.attachShader(R,G),u.attachShader(R,B),a.index0AttributeName!==void 0?u.bindAttribLocation(R,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function O(k){if(o.debug.checkShaderErrors){const lt=u.getProgramInfoLog(R)||"",dt=u.getShaderInfoLog(G)||"",rt=u.getShaderInfoLog(B)||"",ut=lt.trim(),q=dt.trim(),ot=rt.trim();let Y=!0,Mt=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(Y=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,G,B);else{const Tt=Z0(u,G,"vertex"),Xt=Z0(u,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+ut+`
`+Tt+`
`+Xt)}else ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ut):(q===""||ot==="")&&(Mt=!1);Mt&&(k.diagnostics={runnable:Y,programLog:ut,vertexShader:{log:q,prefix:M},fragmentShader:{log:ot,prefix:S}})}u.deleteShader(G),u.deleteShader(B),j=new Pc(u,R),w=uR(u,R)}let j;this.getUniforms=function(){return j===void 0&&O(this),j};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=u.getProgramParameter(R,tR)),C},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=eR++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=G,this.fragmentShader=B,this}let yR=0;class MR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(n);return d.has(u)===!1&&(d.add(u),u.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new ER(n),a.set(n,s)),s}}class ER{constructor(n){this.id=yR++,this.code=n,this.usedTimes=0}}function TR(o,n,a,s,u,f,d){const h=new Zp,v=new MR,m=new Set,_=[],p=u.logarithmicDepthBuffer,x=u.vertexTextures;let y=u.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(w){return m.add(w),w===0?"uv":`uv${w}`}function M(w,C,k,lt,dt){const rt=lt.fog,ut=dt.geometry,q=w.isMeshStandardMaterial?lt.environment:null,ot=(w.isMeshStandardMaterial?a:n).get(w.envMap||q),Y=ot&&ot.mapping===Hc?ot.image.height:null,Mt=A[w.type];w.precision!==null&&(y=u.getMaxPrecision(w.precision),y!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",y,"instead."));const Tt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Xt=Tt!==void 0?Tt.length:0;let ue=0;ut.morphAttributes.position!==void 0&&(ue=1),ut.morphAttributes.normal!==void 0&&(ue=2),ut.morphAttributes.color!==void 0&&(ue=3);let De,I,ft,$;if(Mt){const Me=sa[Mt];De=Me.vertexShader,I=Me.fragmentShader}else De=w.vertexShader,I=w.fragmentShader,v.update(w),ft=v.getVertexShaderID(w),$=v.getFragmentShaderID(w);const at=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),Ot=dt.isInstancedMesh===!0,At=dt.isBatchedMesh===!0,St=!!w.map,Ht=!!w.matcap,z=!!ot,ze=!!w.aoMap,ce=!!w.lightMap,Kt=!!w.bumpMap,Pt=!!w.normalMap,te=!!w.displacementMap,J=!!w.emissiveMap,de=!!w.metalnessMap,qe=!!w.roughnessMap,We=w.anisotropy>0,U=w.clearcoat>0,T=w.dispersion>0,nt=w.iridescence>0,gt=w.sheen>0,Et=w.transmission>0,ht=We&&!!w.anisotropyMap,kt=U&&!!w.clearcoatMap,Dt=U&&!!w.clearcoatNormalMap,Qt=U&&!!w.clearcoatRoughnessMap,ie=nt&&!!w.iridescenceMap,Rt=nt&&!!w.iridescenceThicknessMap,Bt=gt&&!!w.sheenColorMap,ae=gt&&!!w.sheenRoughnessMap,jt=!!w.specularMap,zt=!!w.specularColorMap,he=!!w.specularIntensityMap,H=Et&&!!w.transmissionMap,wt=Et&&!!w.thicknessMap,Nt=!!w.gradientMap,qt=!!w.alphaMap,yt=w.alphaTest>0,xt=!!w.alphaHash,Zt=!!w.extensions;let Yt=Oa;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Yt=o.toneMapping);const Ie={shaderID:Mt,shaderType:w.type,shaderName:w.name,vertexShader:De,fragmentShader:I,defines:w.defines,customVertexShaderID:ft,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:y,batching:At,batchingColor:At&&dt._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&dt.instanceColor!==null,instancingMorph:Ot&&dt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:at===null?o.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:vo,alphaToCoverage:!!w.alphaToCoverage,map:St,matcap:Ht,envMap:z,envMapMode:z&&ot.mapping,envMapCubeUVHeight:Y,aoMap:ze,lightMap:ce,bumpMap:Kt,normalMap:Pt,displacementMap:x&&te,emissiveMap:J,normalMapObjectSpace:Pt&&w.normalMapType===rE,normalMapTangentSpace:Pt&&w.normalMapType===aE,metalnessMap:de,roughnessMap:qe,anisotropy:We,anisotropyMap:ht,clearcoat:U,clearcoatMap:kt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Qt,dispersion:T,iridescence:nt,iridescenceMap:ie,iridescenceThicknessMap:Rt,sheen:gt,sheenColorMap:Bt,sheenRoughnessMap:ae,specularMap:jt,specularColorMap:zt,specularIntensityMap:he,transmission:Et,transmissionMap:H,thicknessMap:wt,gradientMap:Nt,opaque:w.transparent===!1&&w.blending===fo&&w.alphaToCoverage===!1,alphaMap:qt,alphaTest:yt,alphaHash:xt,combine:w.combine,mapUv:St&&R(w.map.channel),aoMapUv:ze&&R(w.aoMap.channel),lightMapUv:ce&&R(w.lightMap.channel),bumpMapUv:Kt&&R(w.bumpMap.channel),normalMapUv:Pt&&R(w.normalMap.channel),displacementMapUv:te&&R(w.displacementMap.channel),emissiveMapUv:J&&R(w.emissiveMap.channel),metalnessMapUv:de&&R(w.metalnessMap.channel),roughnessMapUv:qe&&R(w.roughnessMap.channel),anisotropyMapUv:ht&&R(w.anisotropyMap.channel),clearcoatMapUv:kt&&R(w.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&R(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&R(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&R(w.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&R(w.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&R(w.sheenColorMap.channel),sheenRoughnessMapUv:ae&&R(w.sheenRoughnessMap.channel),specularMapUv:jt&&R(w.specularMap.channel),specularColorMapUv:zt&&R(w.specularColorMap.channel),specularIntensityMapUv:he&&R(w.specularIntensityMap.channel),transmissionMapUv:H&&R(w.transmissionMap.channel),thicknessMapUv:wt&&R(w.thicknessMap.channel),alphaMapUv:qt&&R(w.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Pt||We),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:dt.isPoints===!0&&!!ut.attributes.uv&&(St||qt),fog:!!rt,useFog:w.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:bt,skinning:dt.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Xt,morphTextureStride:ue,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&k.length>0,shadowMapType:o.shadowMap.type,toneMapping:Yt,decodeVideoTexture:St&&w.map.isVideoTexture===!0&&Ge.getTransfer(w.map.colorSpace)===Je,decodeVideoTextureEmissive:J&&w.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(w.emissiveMap.colorSpace)===Je,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===oa,flipSided:w.side===ri,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Zt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&w.extensions.multiDraw===!0||At)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ie.vertexUv1s=m.has(1),Ie.vertexUv2s=m.has(2),Ie.vertexUv3s=m.has(3),m.clear(),Ie}function S(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const k in w.defines)C.push(k),C.push(w.defines[k]);return w.isRawShaderMaterial===!1&&(P(C,w),L(C,w),C.push(o.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function P(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function L(w,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),w.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),w.push(h.mask)}function D(w){const C=A[w.type];let k;if(C){const lt=sa[C];k=ZE.clone(lt.uniforms)}else k=w.uniforms;return k}function G(w,C){let k;for(let lt=0,dt=_.length;lt<dt;lt++){const rt=_[lt];if(rt.cacheKey===C){k=rt,++k.usedTimes;break}}return k===void 0&&(k=new SR(o,C,w,f),_.push(k)),k}function B(w){if(--w.usedTimes===0){const C=_.indexOf(w);_[C]=_[_.length-1],_.pop(),w.destroy()}}function O(w){v.remove(w)}function j(){v.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:D,acquireProgram:G,releaseProgram:B,releaseShaderCache:O,programs:_,dispose:j}}function bR(){let o=new WeakMap;function n(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,v){o.get(d)[h]=v}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function AR(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function tx(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function ex(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function d(p,x,y,A,R,M){let S=o[n];return S===void 0?(S={id:p.id,object:p,geometry:x,material:y,groupOrder:A,renderOrder:p.renderOrder,z:R,group:M},o[n]=S):(S.id=p.id,S.object=p,S.geometry=x,S.material=y,S.groupOrder=A,S.renderOrder=p.renderOrder,S.z=R,S.group=M),n++,S}function h(p,x,y,A,R,M){const S=d(p,x,y,A,R,M);y.transmission>0?s.push(S):y.transparent===!0?u.push(S):a.push(S)}function v(p,x,y,A,R,M){const S=d(p,x,y,A,R,M);y.transmission>0?s.unshift(S):y.transparent===!0?u.unshift(S):a.unshift(S)}function m(p,x){a.length>1&&a.sort(p||AR),s.length>1&&s.sort(x||tx),u.length>1&&u.sort(x||tx)}function _(){for(let p=n,x=o.length;p<x;p++){const y=o[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:h,unshift:v,finish:_,sort:m}}function RR(){let o=new WeakMap;function n(s,u){const f=o.get(s);let d;return f===void 0?(d=new ex,o.set(s,[d])):u>=f.length?(d=new ex,f.push(d)):d=f[u],d}function a(){o=new WeakMap}return{get:n,dispose:a}}function CR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ct,color:new $e};break;case"SpotLight":a={position:new ct,direction:new ct,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ct,color:new $e,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ct,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":a={color:new $e,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return o[n.id]=a,a}}}function wR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let DR=0;function UR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function NR(o){const n=new CR,a=wR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ct);const u=new ct,f=new En,d=new En;function h(m){let _=0,p=0,x=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let y=0,A=0,R=0,M=0,S=0,P=0,L=0,D=0,G=0,B=0,O=0;m.sort(UR);for(let w=0,C=m.length;w<C;w++){const k=m[w],lt=k.color,dt=k.intensity,rt=k.distance,ut=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)_+=lt.r*dt,p+=lt.g*dt,x+=lt.b*dt;else if(k.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(k.sh.coefficients[q],dt);O++}else if(k.isDirectionalLight){const q=n.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ot=k.shadow,Y=a.get(k);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,s.directionalShadow[y]=Y,s.directionalShadowMap[y]=ut,s.directionalShadowMatrix[y]=k.shadow.matrix,P++}s.directional[y]=q,y++}else if(k.isSpotLight){const q=n.get(k);q.position.setFromMatrixPosition(k.matrixWorld),q.color.copy(lt).multiplyScalar(dt),q.distance=rt,q.coneCos=Math.cos(k.angle),q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),q.decay=k.decay,s.spot[R]=q;const ot=k.shadow;if(k.map&&(s.spotLightMap[G]=k.map,G++,ot.updateMatrices(k),k.castShadow&&B++),s.spotLightMatrix[R]=ot.matrix,k.castShadow){const Y=a.get(k);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,s.spotShadow[R]=Y,s.spotShadowMap[R]=ut,D++}R++}else if(k.isRectAreaLight){const q=n.get(k);q.color.copy(lt).multiplyScalar(dt),q.halfWidth.set(k.width*.5,0,0),q.halfHeight.set(0,k.height*.5,0),s.rectArea[M]=q,M++}else if(k.isPointLight){const q=n.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),q.distance=k.distance,q.decay=k.decay,k.castShadow){const ot=k.shadow,Y=a.get(k);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,Y.shadowCameraNear=ot.camera.near,Y.shadowCameraFar=ot.camera.far,s.pointShadow[A]=Y,s.pointShadowMap[A]=ut,s.pointShadowMatrix[A]=k.shadow.matrix,L++}s.point[A]=q,A++}else if(k.isHemisphereLight){const q=n.get(k);q.skyColor.copy(k.color).multiplyScalar(dt),q.groundColor.copy(k.groundColor).multiplyScalar(dt),s.hemi[S]=q,S++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_FLOAT_1,s.rectAreaLTC2=Ft.LTC_FLOAT_2):(s.rectAreaLTC1=Ft.LTC_HALF_1,s.rectAreaLTC2=Ft.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=p,s.ambient[2]=x;const j=s.hash;(j.directionalLength!==y||j.pointLength!==A||j.spotLength!==R||j.rectAreaLength!==M||j.hemiLength!==S||j.numDirectionalShadows!==P||j.numPointShadows!==L||j.numSpotShadows!==D||j.numSpotMaps!==G||j.numLightProbes!==O)&&(s.directional.length=y,s.spot.length=R,s.rectArea.length=M,s.point.length=A,s.hemi.length=S,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=D+G-B,s.spotLightMap.length=G,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=O,j.directionalLength=y,j.pointLength=A,j.spotLength=R,j.rectAreaLength=M,j.hemiLength=S,j.numDirectionalShadows=P,j.numPointShadows=L,j.numSpotShadows=D,j.numSpotMaps=G,j.numLightProbes=O,s.version=DR++)}function v(m,_){let p=0,x=0,y=0,A=0,R=0;const M=_.matrixWorldInverse;for(let S=0,P=m.length;S<P;S++){const L=m[S];if(L.isDirectionalLight){const D=s.directional[p];D.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(M),p++}else if(L.isSpotLight){const D=s.spot[y];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(M),y++}else if(L.isRectAreaLight){const D=s.rectArea[A];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),d.identity(),f.copy(L.matrixWorld),f.premultiply(M),d.extractRotation(f),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),A++}else if(L.isPointLight){const D=s.point[x];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),x++}else if(L.isHemisphereLight){const D=s.hemi[R];D.direction.setFromMatrixPosition(L.matrixWorld),D.direction.transformDirection(M),R++}}}return{setup:h,setupView:v,state:s}}function nx(o){const n=new NR(o),a=[],s=[];function u(_){m.camera=_,a.length=0,s.length=0}function f(_){a.push(_)}function d(_){s.push(_)}function h(){n.setup(a)}function v(_){n.setupView(a,_)}const m={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:m,setupLights:h,setupLightsView:v,pushLight:f,pushShadow:d}}function LR(o){let n=new WeakMap;function a(u,f=0){const d=n.get(u);let h;return d===void 0?(h=new nx(o),n.set(u,[h])):f>=d.length?(h=new nx(o),d.push(h)):h=d[f],h}function s(){n=new WeakMap}return{get:a,dispose:s}}const OR=`void main() {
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
}`;function zR(o,n,a){let s=new Cx;const u=new ke,f=new ke,d=new sn,h=new oT({depthPacking:iE}),v=new lT,m={},_=a.maxTextureSize,p={[Mr]:ri,[ri]:Mr,[oa]:oa},x=new ca({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:OR,fragmentShader:PR}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const A=new rs;A.setAttribute("position",new ua(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Wi(A,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sx;let S=this.type;this.render=function(B,O,j){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||B.length===0)return;const w=o.getRenderTarget(),C=o.getActiveCubeFace(),k=o.getActiveMipmapLevel(),lt=o.state;lt.setBlending(yr),lt.buffers.depth.getReversed()===!0?lt.buffers.color.setClear(0,0,0,0):lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);const dt=S!==Da&&this.type===Da,rt=S===Da&&this.type!==Da;for(let ut=0,q=B.length;ut<q;ut++){const ot=B[ut],Y=ot.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;u.copy(Y.mapSize);const Mt=Y.getFrameExtents();if(u.multiply(Mt),f.copy(Y.mapSize),(u.x>_||u.y>_)&&(u.x>_&&(f.x=Math.floor(_/Mt.x),u.x=f.x*Mt.x,Y.mapSize.x=f.x),u.y>_&&(f.y=Math.floor(_/Mt.y),u.y=f.y*Mt.y,Y.mapSize.y=f.y)),Y.map===null||dt===!0||rt===!0){const Xt=this.type!==Da?{minFilter:_i,magFilter:_i}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Er(u.x,u.y,Xt),Y.map.texture.name=ot.name+".shadowMap",Y.camera.updateProjectionMatrix()}o.setRenderTarget(Y.map),o.clear();const Tt=Y.getViewportCount();for(let Xt=0;Xt<Tt;Xt++){const ue=Y.getViewport(Xt);d.set(f.x*ue.x,f.y*ue.y,f.x*ue.z,f.y*ue.w),lt.viewport(d),Y.updateMatrices(ot,Xt),s=Y.getFrustum(),D(O,j,Y.camera,ot,this.type)}Y.isPointLightShadow!==!0&&this.type===Da&&P(Y,j),Y.needsUpdate=!1}S=this.type,M.needsUpdate=!1,o.setRenderTarget(w,C,k)};function P(B,O){const j=n.update(R);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,y.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Er(u.x,u.y)),x.uniforms.shadow_pass.value=B.map.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(O,null,j,x,R,null),y.uniforms.shadow_pass.value=B.mapPass.texture,y.uniforms.resolution.value=B.mapSize,y.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(O,null,j,y,R,null)}function L(B,O,j,w){let C=null;const k=j.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(k!==void 0)C=k;else if(C=j.isPointLight===!0?v:h,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const lt=C.uuid,dt=O.uuid;let rt=m[lt];rt===void 0&&(rt={},m[lt]=rt);let ut=rt[dt];ut===void 0&&(ut=C.clone(),rt[dt]=ut,O.addEventListener("dispose",G)),C=ut}if(C.visible=O.visible,C.wireframe=O.wireframe,w===Da?C.side=O.shadowSide!==null?O.shadowSide:O.side:C.side=O.shadowSide!==null?O.shadowSide:p[O.side],C.alphaMap=O.alphaMap,C.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,C.map=O.map,C.clipShadows=O.clipShadows,C.clippingPlanes=O.clippingPlanes,C.clipIntersection=O.clipIntersection,C.displacementMap=O.displacementMap,C.displacementScale=O.displacementScale,C.displacementBias=O.displacementBias,C.wireframeLinewidth=O.wireframeLinewidth,C.linewidth=O.linewidth,j.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const lt=o.properties.get(C);lt.light=j}return C}function D(B,O,j,w,C){if(B.visible===!1)return;if(B.layers.test(O.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&C===Da)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,B.matrixWorld);const dt=n.update(B),rt=B.material;if(Array.isArray(rt)){const ut=dt.groups;for(let q=0,ot=ut.length;q<ot;q++){const Y=ut[q],Mt=rt[Y.materialIndex];if(Mt&&Mt.visible){const Tt=L(B,Mt,w,C);B.onBeforeShadow(o,B,O,j,dt,Tt,Y),o.renderBufferDirect(j,null,dt,Tt,B,Y),B.onAfterShadow(o,B,O,j,dt,Tt,Y)}}}else if(rt.visible){const ut=L(B,rt,w,C);B.onBeforeShadow(o,B,O,j,dt,ut,null),o.renderBufferDirect(j,null,dt,ut,B,null),B.onAfterShadow(o,B,O,j,dt,ut,null)}}const lt=B.children;for(let dt=0,rt=lt.length;dt<rt;dt++)D(lt[dt],O,j,w,C)}function G(B){B.target.removeEventListener("dispose",G);for(const j in m){const w=m[j],C=B.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}const IR={[Qh]:Jh,[$h]:np,[tp]:ip,[po]:ep,[Jh]:Qh,[np]:$h,[ip]:tp,[ep]:po};function BR(o,n){function a(){let H=!1;const wt=new sn;let Nt=null;const qt=new sn(0,0,0,0);return{setMask:function(yt){Nt!==yt&&!H&&(o.colorMask(yt,yt,yt,yt),Nt=yt)},setLocked:function(yt){H=yt},setClear:function(yt,xt,Zt,Yt,Ie){Ie===!0&&(yt*=Yt,xt*=Yt,Zt*=Yt),wt.set(yt,xt,Zt,Yt),qt.equals(wt)===!1&&(o.clearColor(yt,xt,Zt,Yt),qt.copy(wt))},reset:function(){H=!1,Nt=null,qt.set(-1,0,0,0)}}}function s(){let H=!1,wt=!1,Nt=null,qt=null,yt=null;return{setReversed:function(xt){if(wt!==xt){const Zt=n.get("EXT_clip_control");xt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),wt=xt;const Yt=yt;yt=null,this.setClear(Yt)}},getReversed:function(){return wt},setTest:function(xt){xt?at(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(xt){Nt!==xt&&!H&&(o.depthMask(xt),Nt=xt)},setFunc:function(xt){if(wt&&(xt=IR[xt]),qt!==xt){switch(xt){case Qh:o.depthFunc(o.NEVER);break;case Jh:o.depthFunc(o.ALWAYS);break;case $h:o.depthFunc(o.LESS);break;case po:o.depthFunc(o.LEQUAL);break;case tp:o.depthFunc(o.EQUAL);break;case ep:o.depthFunc(o.GEQUAL);break;case np:o.depthFunc(o.GREATER);break;case ip:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}qt=xt}},setLocked:function(xt){H=xt},setClear:function(xt){yt!==xt&&(wt&&(xt=1-xt),o.clearDepth(xt),yt=xt)},reset:function(){H=!1,Nt=null,qt=null,yt=null,wt=!1}}}function u(){let H=!1,wt=null,Nt=null,qt=null,yt=null,xt=null,Zt=null,Yt=null,Ie=null;return{setTest:function(Me){H||(Me?at(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(Me){wt!==Me&&!H&&(o.stencilMask(Me),wt=Me)},setFunc:function(Me,ee,dn){(Nt!==Me||qt!==ee||yt!==dn)&&(o.stencilFunc(Me,ee,dn),Nt=Me,qt=ee,yt=dn)},setOp:function(Me,ee,dn){(xt!==Me||Zt!==ee||Yt!==dn)&&(o.stencilOp(Me,ee,dn),xt=Me,Zt=ee,Yt=dn)},setLocked:function(Me){H=Me},setClear:function(Me){Ie!==Me&&(o.clearStencil(Me),Ie=Me)},reset:function(){H=!1,wt=null,Nt=null,qt=null,yt=null,xt=null,Zt=null,Yt=null,Ie=null}}}const f=new a,d=new s,h=new u,v=new WeakMap,m=new WeakMap;let _={},p={},x=new WeakMap,y=[],A=null,R=!1,M=null,S=null,P=null,L=null,D=null,G=null,B=null,O=new $e(0,0,0),j=0,w=!1,C=null,k=null,lt=null,dt=null,rt=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ot=0;const Y=o.getParameter(o.VERSION);Y.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=ot>=1):Y.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=ot>=2);let Mt=null,Tt={};const Xt=o.getParameter(o.SCISSOR_BOX),ue=o.getParameter(o.VIEWPORT),De=new sn().fromArray(Xt),I=new sn().fromArray(ue);function ft(H,wt,Nt,qt){const yt=new Uint8Array(4),xt=o.createTexture();o.bindTexture(H,xt),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Zt=0;Zt<Nt;Zt++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(wt,0,o.RGBA,1,1,qt,0,o.RGBA,o.UNSIGNED_BYTE,yt):o.texImage2D(wt+Zt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,yt);return xt}const $={};$[o.TEXTURE_2D]=ft(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=ft(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=ft(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=ft(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),at(o.DEPTH_TEST),d.setFunc(po),Kt(!1),Pt(r0),at(o.CULL_FACE),ze(yr);function at(H){_[H]!==!0&&(o.enable(H),_[H]=!0)}function bt(H){_[H]!==!1&&(o.disable(H),_[H]=!1)}function Ot(H,wt){return p[H]!==wt?(o.bindFramebuffer(H,wt),p[H]=wt,H===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=wt),H===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=wt),!0):!1}function At(H,wt){let Nt=y,qt=!1;if(H){Nt=x.get(wt),Nt===void 0&&(Nt=[],x.set(wt,Nt));const yt=H.textures;if(Nt.length!==yt.length||Nt[0]!==o.COLOR_ATTACHMENT0){for(let xt=0,Zt=yt.length;xt<Zt;xt++)Nt[xt]=o.COLOR_ATTACHMENT0+xt;Nt.length=yt.length,qt=!0}}else Nt[0]!==o.BACK&&(Nt[0]=o.BACK,qt=!0);qt&&o.drawBuffers(Nt)}function St(H){return A!==H?(o.useProgram(H),A=H,!0):!1}const Ht={[ts]:o.FUNC_ADD,[wM]:o.FUNC_SUBTRACT,[DM]:o.FUNC_REVERSE_SUBTRACT};Ht[UM]=o.MIN,Ht[NM]=o.MAX;const z={[LM]:o.ZERO,[OM]:o.ONE,[PM]:o.SRC_COLOR,[Zh]:o.SRC_ALPHA,[VM]:o.SRC_ALPHA_SATURATE,[FM]:o.DST_COLOR,[IM]:o.DST_ALPHA,[zM]:o.ONE_MINUS_SRC_COLOR,[Kh]:o.ONE_MINUS_SRC_ALPHA,[HM]:o.ONE_MINUS_DST_COLOR,[BM]:o.ONE_MINUS_DST_ALPHA,[GM]:o.CONSTANT_COLOR,[XM]:o.ONE_MINUS_CONSTANT_COLOR,[kM]:o.CONSTANT_ALPHA,[qM]:o.ONE_MINUS_CONSTANT_ALPHA};function ze(H,wt,Nt,qt,yt,xt,Zt,Yt,Ie,Me){if(H===yr){R===!0&&(bt(o.BLEND),R=!1);return}if(R===!1&&(at(o.BLEND),R=!0),H!==CM){if(H!==M||Me!==w){if((S!==ts||D!==ts)&&(o.blendEquation(o.FUNC_ADD),S=ts,D=ts),Me)switch(H){case fo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case s0:o.blendFunc(o.ONE,o.ONE);break;case o0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case l0:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case fo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case s0:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case o0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case l0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}P=null,L=null,G=null,B=null,O.set(0,0,0),j=0,M=H,w=Me}return}yt=yt||wt,xt=xt||Nt,Zt=Zt||qt,(wt!==S||yt!==D)&&(o.blendEquationSeparate(Ht[wt],Ht[yt]),S=wt,D=yt),(Nt!==P||qt!==L||xt!==G||Zt!==B)&&(o.blendFuncSeparate(z[Nt],z[qt],z[xt],z[Zt]),P=Nt,L=qt,G=xt,B=Zt),(Yt.equals(O)===!1||Ie!==j)&&(o.blendColor(Yt.r,Yt.g,Yt.b,Ie),O.copy(Yt),j=Ie),M=H,w=!1}function ce(H,wt){H.side===oa?bt(o.CULL_FACE):at(o.CULL_FACE);let Nt=H.side===ri;wt&&(Nt=!Nt),Kt(Nt),H.blending===fo&&H.transparent===!1?ze(yr):ze(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),d.setFunc(H.depthFunc),d.setTest(H.depthTest),d.setMask(H.depthWrite),f.setMask(H.colorWrite);const qt=H.stencilWrite;h.setTest(qt),qt&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),J(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?at(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(H){C!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),C=H)}function Pt(H){H!==bM?(at(o.CULL_FACE),H!==k&&(H===r0?o.cullFace(o.BACK):H===AM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),k=H}function te(H){H!==lt&&(q&&o.lineWidth(H),lt=H)}function J(H,wt,Nt){H?(at(o.POLYGON_OFFSET_FILL),(dt!==wt||rt!==Nt)&&(o.polygonOffset(wt,Nt),dt=wt,rt=Nt)):bt(o.POLYGON_OFFSET_FILL)}function de(H){H?at(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function qe(H){H===void 0&&(H=o.TEXTURE0+ut-1),Mt!==H&&(o.activeTexture(H),Mt=H)}function We(H,wt,Nt){Nt===void 0&&(Mt===null?Nt=o.TEXTURE0+ut-1:Nt=Mt);let qt=Tt[Nt];qt===void 0&&(qt={type:void 0,texture:void 0},Tt[Nt]=qt),(qt.type!==H||qt.texture!==wt)&&(Mt!==Nt&&(o.activeTexture(Nt),Mt=Nt),o.bindTexture(H,wt||$[H]),qt.type=H,qt.texture=wt)}function U(){const H=Tt[Mt];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{o.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{o.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{o.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ht(){try{o.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function kt(){try{o.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{o.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qt(){try{o.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{o.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Rt(){try{o.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Bt(H){De.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),De.copy(H))}function ae(H){I.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),I.copy(H))}function jt(H,wt){let Nt=m.get(wt);Nt===void 0&&(Nt=new WeakMap,m.set(wt,Nt));let qt=Nt.get(H);qt===void 0&&(qt=o.getUniformBlockIndex(wt,H.name),Nt.set(H,qt))}function zt(H,wt){const qt=m.get(wt).get(H);v.get(wt)!==qt&&(o.uniformBlockBinding(wt,qt,H.__bindingPointIndex),v.set(wt,qt))}function he(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},Mt=null,Tt={},p={},x=new WeakMap,y=[],A=null,R=!1,M=null,S=null,P=null,L=null,D=null,G=null,B=null,O=new $e(0,0,0),j=0,w=!1,C=null,k=null,lt=null,dt=null,rt=null,De.set(0,0,o.canvas.width,o.canvas.height),I.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:at,disable:bt,bindFramebuffer:Ot,drawBuffers:At,useProgram:St,setBlending:ze,setMaterial:ce,setFlipSided:Kt,setCullFace:Pt,setLineWidth:te,setPolygonOffset:J,setScissorTest:de,activeTexture:qe,bindTexture:We,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:nt,texImage2D:ie,texImage3D:Rt,updateUBOMapping:jt,uniformBlockBinding:zt,texStorage2D:Dt,texStorage3D:Qt,texSubImage2D:gt,texSubImage3D:Et,compressedTexSubImage2D:ht,compressedTexSubImage3D:kt,scissor:Bt,viewport:ae,reset:he}}function FR(o,n,a,s,u,f,d){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,v=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ke,_=new WeakMap;let p;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(U,T){return y?new OffscreenCanvas(U,T):Fc("canvas")}function R(U,T,nt){let gt=1;const Et=We(U);if((Et.width>nt||Et.height>nt)&&(gt=nt/Math.max(Et.width,Et.height)),gt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ht=Math.floor(gt*Et.width),kt=Math.floor(gt*Et.height);p===void 0&&(p=A(ht,kt));const Dt=T?A(ht,kt):p;return Dt.width=ht,Dt.height=kt,Dt.getContext("2d").drawImage(U,0,0,ht,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+ht+"x"+kt+")."),Dt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),U;return U}function M(U){return U.generateMipmaps}function S(U){o.generateMipmap(U)}function P(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(U,T,nt,gt,Et=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ht=T;if(T===o.RED&&(nt===o.FLOAT&&(ht=o.R32F),nt===o.HALF_FLOAT&&(ht=o.R16F),nt===o.UNSIGNED_BYTE&&(ht=o.R8)),T===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.R8UI),nt===o.UNSIGNED_SHORT&&(ht=o.R16UI),nt===o.UNSIGNED_INT&&(ht=o.R32UI),nt===o.BYTE&&(ht=o.R8I),nt===o.SHORT&&(ht=o.R16I),nt===o.INT&&(ht=o.R32I)),T===o.RG&&(nt===o.FLOAT&&(ht=o.RG32F),nt===o.HALF_FLOAT&&(ht=o.RG16F),nt===o.UNSIGNED_BYTE&&(ht=o.RG8)),T===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RG8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RG16UI),nt===o.UNSIGNED_INT&&(ht=o.RG32UI),nt===o.BYTE&&(ht=o.RG8I),nt===o.SHORT&&(ht=o.RG16I),nt===o.INT&&(ht=o.RG32I)),T===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),nt===o.UNSIGNED_INT&&(ht=o.RGB32UI),nt===o.BYTE&&(ht=o.RGB8I),nt===o.SHORT&&(ht=o.RGB16I),nt===o.INT&&(ht=o.RGB32I)),T===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),nt===o.UNSIGNED_INT&&(ht=o.RGBA32UI),nt===o.BYTE&&(ht=o.RGBA8I),nt===o.SHORT&&(ht=o.RGBA16I),nt===o.INT&&(ht=o.RGBA32I)),T===o.RGB&&(nt===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),nt===o.UNSIGNED_INT_10F_11F_11F_REV&&(ht=o.R11F_G11F_B10F)),T===o.RGBA){const kt=Et?Ic:Ge.getTransfer(gt);nt===o.FLOAT&&(ht=o.RGBA32F),nt===o.HALF_FLOAT&&(ht=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(ht=kt===Je?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&n.get("EXT_color_buffer_float"),ht}function D(U,T){let nt;return U?T===null||T===as||T===wl?nt=o.DEPTH24_STENCIL8:T===La?nt=o.DEPTH32F_STENCIL8:T===Cl&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===as||T===wl?nt=o.DEPTH_COMPONENT24:T===La?nt=o.DEPTH_COMPONENT32F:T===Cl&&(nt=o.DEPTH_COMPONENT16),nt}function G(U,T){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==_i&&U.minFilter!==vi?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function B(U){const T=U.target;T.removeEventListener("dispose",B),j(T),T.isVideoTexture&&_.delete(T)}function O(U){const T=U.target;T.removeEventListener("dispose",O),C(T)}function j(U){const T=s.get(U);if(T.__webglInit===void 0)return;const nt=U.source,gt=x.get(nt);if(gt){const Et=gt[T.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&w(U),Object.keys(gt).length===0&&x.delete(nt)}s.remove(U)}function w(U){const T=s.get(U);o.deleteTexture(T.__webglTexture);const nt=U.source,gt=x.get(nt);delete gt[T.__cacheKey],d.memory.textures--}function C(U){const T=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Et=0;Et<T.__webglFramebuffer[gt].length;Et++)o.deleteFramebuffer(T.__webglFramebuffer[gt][Et]);else o.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)o.deleteFramebuffer(T.__webglFramebuffer[gt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const nt=U.textures;for(let gt=0,Et=nt.length;gt<Et;gt++){const ht=s.get(nt[gt]);ht.__webglTexture&&(o.deleteTexture(ht.__webglTexture),d.memory.textures--),s.remove(nt[gt])}s.remove(U)}let k=0;function lt(){k=0}function dt(){const U=k;return U>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+u.maxTextures),k+=1,U}function rt(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function ut(U,T){const nt=s.get(U);if(U.isVideoTexture&&de(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&nt.__version!==U.version){const gt=U.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(nt,U,T);return}}else U.isExternalTexture&&(nt.__webglTexture=U.sourceTexture?U.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+T)}function q(U,T){const nt=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){$(nt,U,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+T)}function ot(U,T){const nt=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){$(nt,U,T);return}a.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+T)}function Y(U,T){const nt=s.get(U);if(U.version>0&&nt.__version!==U.version){at(nt,U,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+T)}const Mt={[sp]:o.REPEAT,[ns]:o.CLAMP_TO_EDGE,[op]:o.MIRRORED_REPEAT},Tt={[_i]:o.NEAREST,[eE]:o.NEAREST_MIPMAP_NEAREST,[lc]:o.NEAREST_MIPMAP_LINEAR,[vi]:o.LINEAR,[xh]:o.LINEAR_MIPMAP_NEAREST,[Sr]:o.LINEAR_MIPMAP_LINEAR},Xt={[sE]:o.NEVER,[dE]:o.ALWAYS,[oE]:o.LESS,[vx]:o.LEQUAL,[lE]:o.EQUAL,[fE]:o.GEQUAL,[uE]:o.GREATER,[cE]:o.NOTEQUAL};function ue(U,T){if(T.type===La&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===vi||T.magFilter===xh||T.magFilter===lc||T.magFilter===Sr||T.minFilter===vi||T.minFilter===xh||T.minFilter===lc||T.minFilter===Sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,Mt[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,Mt[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,Mt[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,Tt[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,Tt[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Xt[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_i||T.minFilter!==lc&&T.minFilter!==Sr||T.type===La&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const nt=n.get("EXT_texture_filter_anisotropic");o.texParameterf(U,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function De(U,T){let nt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",B));const gt=T.source;let Et=x.get(gt);Et===void 0&&(Et={},x.set(gt,Et));const ht=rt(T);if(ht!==U.__cacheKey){Et[ht]===void 0&&(Et[ht]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,nt=!0),Et[ht].usedTimes++;const kt=Et[U.__cacheKey];kt!==void 0&&(Et[U.__cacheKey].usedTimes--,kt.usedTimes===0&&w(T)),U.__cacheKey=ht,U.__webglTexture=Et[ht].texture}return nt}function I(U,T,nt){return Math.floor(Math.floor(U/nt)/T)}function ft(U,T,nt,gt){const ht=U.updateRanges;if(ht.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,nt,gt,T.data);else{ht.sort((Rt,Bt)=>Rt.start-Bt.start);let kt=0;for(let Rt=1;Rt<ht.length;Rt++){const Bt=ht[kt],ae=ht[Rt],jt=Bt.start+Bt.count,zt=I(ae.start,T.width,4),he=I(Bt.start,T.width,4);ae.start<=jt+1&&zt===he&&I(ae.start+ae.count-1,T.width,4)===zt?Bt.count=Math.max(Bt.count,ae.start+ae.count-Bt.start):(++kt,ht[kt]=ae)}ht.length=kt+1;const Dt=o.getParameter(o.UNPACK_ROW_LENGTH),Qt=o.getParameter(o.UNPACK_SKIP_PIXELS),ie=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let Rt=0,Bt=ht.length;Rt<Bt;Rt++){const ae=ht[Rt],jt=Math.floor(ae.start/4),zt=Math.ceil(ae.count/4),he=jt%T.width,H=Math.floor(jt/T.width),wt=zt,Nt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,he),o.pixelStorei(o.UNPACK_SKIP_ROWS,H),a.texSubImage2D(o.TEXTURE_2D,0,he,H,wt,Nt,nt,gt,T.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Dt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Qt),o.pixelStorei(o.UNPACK_SKIP_ROWS,ie)}}function $(U,T,nt){let gt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=o.TEXTURE_3D);const Et=De(U,T),ht=T.source;a.bindTexture(gt,U.__webglTexture,o.TEXTURE0+nt);const kt=s.get(ht);if(ht.version!==kt.__version||Et===!0){a.activeTexture(o.TEXTURE0+nt);const Dt=Ge.getPrimaries(Ge.workingColorSpace),Qt=T.colorSpace===Na?null:Ge.getPrimaries(T.colorSpace),ie=T.colorSpace===Na||Dt===Qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Rt=R(T.image,!1,u.maxTextureSize);Rt=qe(T,Rt);const Bt=f.convert(T.format,T.colorSpace),ae=f.convert(T.type);let jt=L(T.internalFormat,Bt,ae,T.colorSpace,T.isVideoTexture);ue(gt,T);let zt;const he=T.mipmaps,H=T.isVideoTexture!==!0,wt=kt.__version===void 0||Et===!0,Nt=ht.dataReady,qt=G(T,Rt);if(T.isDepthTexture)jt=D(T.format===Ul,T.type),wt&&(H?a.texStorage2D(o.TEXTURE_2D,1,jt,Rt.width,Rt.height):a.texImage2D(o.TEXTURE_2D,0,jt,Rt.width,Rt.height,0,Bt,ae,null));else if(T.isDataTexture)if(he.length>0){H&&wt&&a.texStorage2D(o.TEXTURE_2D,qt,jt,he[0].width,he[0].height);for(let yt=0,xt=he.length;yt<xt;yt++)zt=he[yt],H?Nt&&a.texSubImage2D(o.TEXTURE_2D,yt,0,0,zt.width,zt.height,Bt,ae,zt.data):a.texImage2D(o.TEXTURE_2D,yt,jt,zt.width,zt.height,0,Bt,ae,zt.data);T.generateMipmaps=!1}else H?(wt&&a.texStorage2D(o.TEXTURE_2D,qt,jt,Rt.width,Rt.height),Nt&&ft(T,Rt,Bt,ae)):a.texImage2D(o.TEXTURE_2D,0,jt,Rt.width,Rt.height,0,Bt,ae,Rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){H&&wt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,qt,jt,he[0].width,he[0].height,Rt.depth);for(let yt=0,xt=he.length;yt<xt;yt++)if(zt=he[yt],T.format!==Yi)if(Bt!==null)if(H){if(Nt)if(T.layerUpdates.size>0){const Zt=N0(zt.width,zt.height,T.format,T.type);for(const Yt of T.layerUpdates){const Ie=zt.data.subarray(Yt*Zt/zt.data.BYTES_PER_ELEMENT,(Yt+1)*Zt/zt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,Yt,zt.width,zt.height,1,Bt,Ie)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,zt.width,zt.height,Rt.depth,Bt,zt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,yt,jt,zt.width,zt.height,Rt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Nt&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,zt.width,zt.height,Rt.depth,Bt,ae,zt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,yt,jt,zt.width,zt.height,Rt.depth,0,Bt,ae,zt.data)}else{H&&wt&&a.texStorage2D(o.TEXTURE_2D,qt,jt,he[0].width,he[0].height);for(let yt=0,xt=he.length;yt<xt;yt++)zt=he[yt],T.format!==Yi?Bt!==null?H?Nt&&a.compressedTexSubImage2D(o.TEXTURE_2D,yt,0,0,zt.width,zt.height,Bt,zt.data):a.compressedTexImage2D(o.TEXTURE_2D,yt,jt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Nt&&a.texSubImage2D(o.TEXTURE_2D,yt,0,0,zt.width,zt.height,Bt,ae,zt.data):a.texImage2D(o.TEXTURE_2D,yt,jt,zt.width,zt.height,0,Bt,ae,zt.data)}else if(T.isDataArrayTexture)if(H){if(wt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,qt,jt,Rt.width,Rt.height,Rt.depth),Nt)if(T.layerUpdates.size>0){const yt=N0(Rt.width,Rt.height,T.format,T.type);for(const xt of T.layerUpdates){const Zt=Rt.data.subarray(xt*yt/Rt.data.BYTES_PER_ELEMENT,(xt+1)*yt/Rt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,Rt.width,Rt.height,1,Bt,ae,Zt)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Bt,ae,Rt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,jt,Rt.width,Rt.height,Rt.depth,0,Bt,ae,Rt.data);else if(T.isData3DTexture)H?(wt&&a.texStorage3D(o.TEXTURE_3D,qt,jt,Rt.width,Rt.height,Rt.depth),Nt&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Bt,ae,Rt.data)):a.texImage3D(o.TEXTURE_3D,0,jt,Rt.width,Rt.height,Rt.depth,0,Bt,ae,Rt.data);else if(T.isFramebufferTexture){if(wt)if(H)a.texStorage2D(o.TEXTURE_2D,qt,jt,Rt.width,Rt.height);else{let yt=Rt.width,xt=Rt.height;for(let Zt=0;Zt<qt;Zt++)a.texImage2D(o.TEXTURE_2D,Zt,jt,yt,xt,0,Bt,ae,null),yt>>=1,xt>>=1}}else if(he.length>0){if(H&&wt){const yt=We(he[0]);a.texStorage2D(o.TEXTURE_2D,qt,jt,yt.width,yt.height)}for(let yt=0,xt=he.length;yt<xt;yt++)zt=he[yt],H?Nt&&a.texSubImage2D(o.TEXTURE_2D,yt,0,0,Bt,ae,zt):a.texImage2D(o.TEXTURE_2D,yt,jt,Bt,ae,zt);T.generateMipmaps=!1}else if(H){if(wt){const yt=We(Rt);a.texStorage2D(o.TEXTURE_2D,qt,jt,yt.width,yt.height)}Nt&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Bt,ae,Rt)}else a.texImage2D(o.TEXTURE_2D,0,jt,Bt,ae,Rt);M(T)&&S(gt),kt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function at(U,T,nt){if(T.image.length!==6)return;const gt=De(U,T),Et=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+nt);const ht=s.get(Et);if(Et.version!==ht.__version||gt===!0){a.activeTexture(o.TEXTURE0+nt);const kt=Ge.getPrimaries(Ge.workingColorSpace),Dt=T.colorSpace===Na?null:Ge.getPrimaries(T.colorSpace),Qt=T.colorSpace===Na||kt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);const ie=T.isCompressedTexture||T.image[0].isCompressedTexture,Rt=T.image[0]&&T.image[0].isDataTexture,Bt=[];for(let xt=0;xt<6;xt++)!ie&&!Rt?Bt[xt]=R(T.image[xt],!0,u.maxCubemapSize):Bt[xt]=Rt?T.image[xt].image:T.image[xt],Bt[xt]=qe(T,Bt[xt]);const ae=Bt[0],jt=f.convert(T.format,T.colorSpace),zt=f.convert(T.type),he=L(T.internalFormat,jt,zt,T.colorSpace),H=T.isVideoTexture!==!0,wt=ht.__version===void 0||gt===!0,Nt=Et.dataReady;let qt=G(T,ae);ue(o.TEXTURE_CUBE_MAP,T);let yt;if(ie){H&&wt&&a.texStorage2D(o.TEXTURE_CUBE_MAP,qt,he,ae.width,ae.height);for(let xt=0;xt<6;xt++){yt=Bt[xt].mipmaps;for(let Zt=0;Zt<yt.length;Zt++){const Yt=yt[Zt];T.format!==Yi?jt!==null?H?Nt&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,0,0,Yt.width,Yt.height,jt,Yt.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,he,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,0,0,Yt.width,Yt.height,jt,zt,Yt.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,he,Yt.width,Yt.height,0,jt,zt,Yt.data)}}}else{if(yt=T.mipmaps,H&&wt){yt.length>0&&qt++;const xt=We(Bt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,qt,he,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Rt){H?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Bt[xt].width,Bt[xt].height,jt,zt,Bt[xt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,he,Bt[xt].width,Bt[xt].height,0,jt,zt,Bt[xt].data);for(let Zt=0;Zt<yt.length;Zt++){const Ie=yt[Zt].image[xt].image;H?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,0,0,Ie.width,Ie.height,jt,zt,Ie.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,he,Ie.width,Ie.height,0,jt,zt,Ie.data)}}else{H?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,jt,zt,Bt[xt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,he,jt,zt,Bt[xt]);for(let Zt=0;Zt<yt.length;Zt++){const Yt=yt[Zt];H?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,0,0,jt,zt,Yt.image[xt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,he,jt,zt,Yt.image[xt])}}}M(T)&&S(o.TEXTURE_CUBE_MAP),ht.__version=Et.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function bt(U,T,nt,gt,Et,ht){const kt=f.convert(nt.format,nt.colorSpace),Dt=f.convert(nt.type),Qt=L(nt.internalFormat,kt,Dt,nt.colorSpace),ie=s.get(T),Rt=s.get(nt);if(Rt.__renderTarget=T,!ie.__hasExternalTextures){const Bt=Math.max(1,T.width>>ht),ae=Math.max(1,T.height>>ht);Et===o.TEXTURE_3D||Et===o.TEXTURE_2D_ARRAY?a.texImage3D(Et,ht,Qt,Bt,ae,T.depth,0,kt,Dt,null):a.texImage2D(Et,ht,Qt,Bt,ae,0,kt,Dt,null)}a.bindFramebuffer(o.FRAMEBUFFER,U),J(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,Et,Rt.__webglTexture,0,te(T)):(Et===o.TEXTURE_2D||Et>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,Et,Rt.__webglTexture,ht),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ot(U,T,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const gt=T.depthTexture,Et=gt&&gt.isDepthTexture?gt.type:null,ht=D(T.stencilBuffer,Et),kt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=te(T);J(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,ht,T.width,T.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,ht,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ht,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,kt,o.RENDERBUFFER,U)}else{const gt=T.textures;for(let Et=0;Et<gt.length;Et++){const ht=gt[Et],kt=f.convert(ht.format,ht.colorSpace),Dt=f.convert(ht.type),Qt=L(ht.internalFormat,kt,Dt,ht.colorSpace),ie=te(T);nt&&J(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,Qt,T.width,T.height):J(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ie,Qt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Qt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function At(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(T.depthTexture);gt.__renderTarget=T,(!gt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ut(T.depthTexture,0);const Et=gt.__webglTexture,ht=te(T);if(T.depthTexture.format===Dl)J(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0);else if(T.depthTexture.format===Ul)J(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function St(U){const T=s.get(U),nt=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const gt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){const Et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",Et)};gt.addEventListener("dispose",Et),T.__depthDisposeCallback=Et}T.__boundDepthTexture=gt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");const gt=U.texture.mipmaps;gt&&gt.length>0?At(T.__webglFramebuffer[0],U):At(T.__webglFramebuffer,U)}else if(nt){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=o.createRenderbuffer(),Ot(T.__webglDepthbuffer[gt],U,!1);else{const Et=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,ht)}}else{const gt=U.texture.mipmaps;if(gt&&gt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Ot(T.__webglDepthbuffer,U,!1);else{const Et=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,ht)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ht(U,T,nt){const gt=s.get(U);T!==void 0&&bt(gt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&St(U)}function z(U){const T=U.texture,nt=s.get(U),gt=s.get(T);U.addEventListener("dispose",O);const Et=U.textures,ht=U.isWebGLCubeRenderTarget===!0,kt=Et.length>1;if(kt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=T.version,d.memory.textures++),ht){nt.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer[Dt]=[];for(let Qt=0;Qt<T.mipmaps.length;Qt++)nt.__webglFramebuffer[Dt][Qt]=o.createFramebuffer()}else nt.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Dt=0;Dt<T.mipmaps.length;Dt++)nt.__webglFramebuffer[Dt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(kt)for(let Dt=0,Qt=Et.length;Dt<Qt;Dt++){const ie=s.get(Et[Dt]);ie.__webglTexture===void 0&&(ie.__webglTexture=o.createTexture(),d.memory.textures++)}if(U.samples>0&&J(U)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Et.length;Dt++){const Qt=Et[Dt];nt.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt]);const ie=f.convert(Qt.format,Qt.colorSpace),Rt=f.convert(Qt.type),Bt=L(Qt.internalFormat,ie,Rt,Qt.colorSpace,U.isXRRenderTarget===!0),ae=te(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ae,Bt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),Ot(nt.__webglDepthRenderbuffer,U,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ht){a.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),ue(o.TEXTURE_CUBE_MAP,T);for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Qt=0;Qt<T.mipmaps.length;Qt++)bt(nt.__webglFramebuffer[Dt][Qt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Qt);else bt(nt.__webglFramebuffer[Dt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(T)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(kt){for(let Dt=0,Qt=Et.length;Dt<Qt;Dt++){const ie=Et[Dt],Rt=s.get(ie);let Bt=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Bt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Bt,Rt.__webglTexture),ue(Bt,ie),bt(nt.__webglFramebuffer,U,ie,o.COLOR_ATTACHMENT0+Dt,Bt,0),M(ie)&&S(Bt)}a.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Dt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Dt,gt.__webglTexture),ue(Dt,T),T.mipmaps&&T.mipmaps.length>0)for(let Qt=0;Qt<T.mipmaps.length;Qt++)bt(nt.__webglFramebuffer[Qt],U,T,o.COLOR_ATTACHMENT0,Dt,Qt);else bt(nt.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,Dt,0);M(T)&&S(Dt),a.unbindTexture()}U.depthBuffer&&St(U)}function ze(U){const T=U.textures;for(let nt=0,gt=T.length;nt<gt;nt++){const Et=T[nt];if(M(Et)){const ht=P(U),kt=s.get(Et).__webglTexture;a.bindTexture(ht,kt),S(ht),a.unbindTexture()}}}const ce=[],Kt=[];function Pt(U){if(U.samples>0){if(J(U)===!1){const T=U.textures,nt=U.width,gt=U.height;let Et=o.COLOR_BUFFER_BIT;const ht=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,kt=s.get(U),Dt=T.length>1;if(Dt)for(let ie=0;ie<T.length;ie++)a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ie,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ie,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const Qt=U.texture.mipmaps;Qt&&Qt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let ie=0;ie<T.length;ie++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Et|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Et|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,kt.__webglColorRenderbuffer[ie]);const Rt=s.get(T[ie]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Rt,0)}o.blitFramebuffer(0,0,nt,gt,0,0,nt,gt,Et,o.NEAREST),v===!0&&(ce.length=0,Kt.length=0,ce.push(o.COLOR_ATTACHMENT0+ie),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ce.push(ht),Kt.push(ht),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Kt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ce))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let ie=0;ie<T.length;ie++){a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ie,o.RENDERBUFFER,kt.__webglColorRenderbuffer[ie]);const Rt=s.get(T[ie]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ie,o.TEXTURE_2D,Rt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&v){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function te(U){return Math.min(u.maxSamples,U.samples)}function J(U){const T=s.get(U);return U.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function de(U){const T=d.render.frame;_.get(U)!==T&&(_.set(U,T),U.update())}function qe(U,T){const nt=U.colorSpace,gt=U.format,Et=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||nt!==vo&&nt!==Na&&(Ge.getTransfer(nt)===Je?(gt!==Yi||Et!==za)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),T}function We(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(m.width=U.naturalWidth||U.width,m.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(m.width=U.displayWidth,m.height=U.displayHeight):(m.width=U.width,m.height=U.height),m}this.allocateTextureUnit=dt,this.resetTextureUnits=lt,this.setTexture2D=ut,this.setTexture2DArray=q,this.setTexture3D=ot,this.setTextureCube=Y,this.rebindTextures=Ht,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=J}function HR(o,n){function a(s,u=Na){let f;const d=Ge.getTransfer(u);if(s===za)return o.UNSIGNED_BYTE;if(s===Vp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Gp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===fx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===dx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===ux)return o.BYTE;if(s===cx)return o.SHORT;if(s===Cl)return o.UNSIGNED_SHORT;if(s===Hp)return o.INT;if(s===as)return o.UNSIGNED_INT;if(s===La)return o.FLOAT;if(s===Ol)return o.HALF_FLOAT;if(s===hx)return o.ALPHA;if(s===px)return o.RGB;if(s===Yi)return o.RGBA;if(s===Dl)return o.DEPTH_COMPONENT;if(s===Ul)return o.DEPTH_STENCIL;if(s===mx)return o.RED;if(s===Xp)return o.RED_INTEGER;if(s===gx)return o.RG;if(s===kp)return o.RG_INTEGER;if(s===qp)return o.RGBA_INTEGER;if(s===Uc||s===Nc||s===Lc||s===Oc)if(d===Je)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Uc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Lc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Oc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Uc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Lc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Oc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===lp||s===up||s===cp||s===fp)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===lp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===up)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===cp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===fp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===dp||s===hp||s===pp)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===dp||s===hp)return d===Je?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===pp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===mp||s===gp||s===vp||s===_p||s===xp||s===Sp||s===yp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===mp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===gp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===vp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===_p)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===xp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Sp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===yp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Mp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ep)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Tp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===bp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ap)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Rp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Cp)return d===Je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===wp||s===Dp||s===Up)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===wp)return d===Je?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Dp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Up)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Np||s===Lp||s===Op||s===Pp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===Np)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Lp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Op)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Pp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===wl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const VR=`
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

}`;class XR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new Dx(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new ca({vertexShader:VR,fragmentShader:GR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Wi(new yo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kR extends xo{constructor(n,a){super();const s=this;let u=null,f=1,d=null,h="local-floor",v=1,m=null,_=null,p=null,x=null,y=null,A=null;const R=typeof XRWebGLBinding<"u",M=new XR,S={},P=a.getContextAttributes();let L=null,D=null;const G=[],B=[],O=new ke;let j=null;const w=new Ni;w.viewport=new sn;const C=new Ni;C.viewport=new sn;const k=[w,C],lt=new cT;let dt=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let at=G[$];return at===void 0&&(at=new Hh,G[$]=at),at.getTargetRaySpace()},this.getControllerGrip=function($){let at=G[$];return at===void 0&&(at=new Hh,G[$]=at),at.getGripSpace()},this.getHand=function($){let at=G[$];return at===void 0&&(at=new Hh,G[$]=at),at.getHandSpace()};function ut($){const at=B.indexOf($.inputSource);if(at===-1)return;const bt=G[at];bt!==void 0&&(bt.update($.inputSource,$.frame,m||d),bt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){u.removeEventListener("select",ut),u.removeEventListener("selectstart",ut),u.removeEventListener("selectend",ut),u.removeEventListener("squeeze",ut),u.removeEventListener("squeezestart",ut),u.removeEventListener("squeezeend",ut),u.removeEventListener("end",q),u.removeEventListener("inputsourceschange",ot);for(let $=0;$<G.length;$++){const at=B[$];at!==null&&(B[$]=null,G[$].disconnect(at))}dt=null,rt=null,M.reset();for(const $ in S)delete S[$];n.setRenderTarget(L),y=null,x=null,p=null,u=null,D=null,ft.stop(),s.isPresenting=!1,n.setPixelRatio(j),n.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){h=$,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function($){m=$},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(u,a)),p},this.getFrame=function(){return A},this.getSession=function(){return u},this.setSession=async function($){if(u=$,u!==null){if(L=n.getRenderTarget(),u.addEventListener("select",ut),u.addEventListener("selectstart",ut),u.addEventListener("selectend",ut),u.addEventListener("squeeze",ut),u.addEventListener("squeezestart",ut),u.addEventListener("squeezeend",ut),u.addEventListener("end",q),u.addEventListener("inputsourceschange",ot),P.xrCompatible!==!0&&await a.makeXRCompatible(),j=n.getPixelRatio(),n.getSize(O),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ot=null,At=null;P.depth&&(At=P.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,bt=P.stencil?Ul:Dl,Ot=P.stencil?wl:as);const St={colorFormat:a.RGBA8,depthFormat:At,scaleFactor:f};p=this.getBinding(),x=p.createProjectionLayer(St),u.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),D=new Er(x.textureWidth,x.textureHeight,{format:Yi,type:za,depthTexture:new wx(x.textureWidth,x.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:P.stencil,colorSpace:n.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const bt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:f};y=new XRWebGLLayer(u,a,bt),u.updateRenderState({baseLayer:y}),n.setPixelRatio(1),n.setSize(y.framebufferWidth,y.framebufferHeight,!1),D=new Er(y.framebufferWidth,y.framebufferHeight,{format:Yi,type:za,colorSpace:n.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(v),m=null,d=await u.requestReferenceSpace(h),ft.setContext(u),ft.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ot($){for(let at=0;at<$.removed.length;at++){const bt=$.removed[at],Ot=B.indexOf(bt);Ot>=0&&(B[Ot]=null,G[Ot].disconnect(bt))}for(let at=0;at<$.added.length;at++){const bt=$.added[at];let Ot=B.indexOf(bt);if(Ot===-1){for(let St=0;St<G.length;St++)if(St>=B.length){B.push(bt),Ot=St;break}else if(B[St]===null){B[St]=bt,Ot=St;break}if(Ot===-1)break}const At=G[Ot];At&&At.connect(bt)}}const Y=new ct,Mt=new ct;function Tt($,at,bt){Y.setFromMatrixPosition(at.matrixWorld),Mt.setFromMatrixPosition(bt.matrixWorld);const Ot=Y.distanceTo(Mt),At=at.projectionMatrix.elements,St=bt.projectionMatrix.elements,Ht=At[14]/(At[10]-1),z=At[14]/(At[10]+1),ze=(At[9]+1)/At[5],ce=(At[9]-1)/At[5],Kt=(At[8]-1)/At[0],Pt=(St[8]+1)/St[0],te=Ht*Kt,J=Ht*Pt,de=Ot/(-Kt+Pt),qe=de*-Kt;if(at.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qe),$.translateZ(de),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),At[10]===-1)$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const We=Ht+de,U=z+de,T=te-qe,nt=J+(Ot-qe),gt=ze*z/U*We,Et=ce*z/U*We;$.projectionMatrix.makePerspective(T,nt,gt,Et,We,U),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Xt($,at){at===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(at.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(u===null)return;let at=$.near,bt=$.far;M.texture!==null&&(M.depthNear>0&&(at=M.depthNear),M.depthFar>0&&(bt=M.depthFar)),lt.near=C.near=w.near=at,lt.far=C.far=w.far=bt,(dt!==lt.near||rt!==lt.far)&&(u.updateRenderState({depthNear:lt.near,depthFar:lt.far}),dt=lt.near,rt=lt.far),lt.layers.mask=$.layers.mask|6,w.layers.mask=lt.layers.mask&3,C.layers.mask=lt.layers.mask&5;const Ot=$.parent,At=lt.cameras;Xt(lt,Ot);for(let St=0;St<At.length;St++)Xt(At[St],Ot);At.length===2?Tt(lt,w,C):lt.projectionMatrix.copy(w.projectionMatrix),ue($,lt,Ot)};function ue($,at,bt){bt===null?$.matrix.copy(at.matrixWorld):($.matrix.copy(bt.matrixWorld),$.matrix.invert(),$.matrix.multiply(at.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Nl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(x===null&&y===null))return v},this.setFoveation=function($){v=$,x!==null&&(x.fixedFoveation=$),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=$)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(lt)},this.getCameraTexture=function($){return S[$]};let De=null;function I($,at){if(_=at.getViewerPose(m||d),A=at,_!==null){const bt=_.views;y!==null&&(n.setRenderTargetFramebuffer(D,y.framebuffer),n.setRenderTarget(D));let Ot=!1;bt.length!==lt.cameras.length&&(lt.cameras.length=0,Ot=!0);for(let z=0;z<bt.length;z++){const ze=bt[z];let ce=null;if(y!==null)ce=y.getViewport(ze);else{const Pt=p.getViewSubImage(x,ze);ce=Pt.viewport,z===0&&(n.setRenderTargetTextures(D,Pt.colorTexture,Pt.depthStencilTexture),n.setRenderTarget(D))}let Kt=k[z];Kt===void 0&&(Kt=new Ni,Kt.layers.enable(z),Kt.viewport=new sn,k[z]=Kt),Kt.matrix.fromArray(ze.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ze.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ce.x,ce.y,ce.width,ce.height),z===0&&(lt.matrix.copy(Kt.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),Ot===!0&&lt.cameras.push(Kt)}const At=u.enabledFeatures;if(At&&At.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&R){p=s.getBinding();const z=p.getDepthInformation(bt[0]);z&&z.isValid&&z.texture&&M.init(z,u.renderState)}if(At&&At.includes("camera-access")&&R){n.state.unbindTexture(),p=s.getBinding();for(let z=0;z<bt.length;z++){const ze=bt[z].camera;if(ze){let ce=S[ze];ce||(ce=new Dx,S[ze]=ce);const Kt=p.getCameraImage(ze);ce.sourceTexture=Kt}}}}for(let bt=0;bt<G.length;bt++){const Ot=B[bt],At=G[bt];Ot!==null&&At!==void 0&&At.update(Ot,at,m||d)}De&&De($,at),at.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:at}),A=null}const ft=new Ux;ft.setAnimationLoop(I),this.setAnimationLoop=function($){De=$},this.dispose=function(){}}}const Kr=new Ia,qR=new En;function YR(o,n){function a(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function s(M,S){S.color.getRGB(M.fogColor.value,bx(o)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function u(M,S,P,L,D){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(M,S):S.isMeshToonMaterial?(f(M,S),p(M,S)):S.isMeshPhongMaterial?(f(M,S),_(M,S)):S.isMeshStandardMaterial?(f(M,S),x(M,S),S.isMeshPhysicalMaterial&&y(M,S,D)):S.isMeshMatcapMaterial?(f(M,S),A(M,S)):S.isMeshDepthMaterial?f(M,S):S.isMeshDistanceMaterial?(f(M,S),R(M,S)):S.isMeshNormalMaterial?f(M,S):S.isLineBasicMaterial?(d(M,S),S.isLineDashedMaterial&&h(M,S)):S.isPointsMaterial?v(M,S,P,L):S.isSpriteMaterial?m(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,a(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,a(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,a(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===ri&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,a(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===ri&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,a(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,a(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const P=n.get(S),L=P.envMap,D=P.envMapRotation;L&&(M.envMap.value=L,Kr.copy(D),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),M.envMapRotation.value.setFromMatrix4(qR.makeRotationFromEuler(Kr)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,M.aoMapTransform))}function d(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,a(S.map,M.mapTransform))}function h(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function v(M,S,P,L){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*P,M.scale.value=L*.5,S.map&&(M.map.value=S.map,a(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,a(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function m(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,a(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,a(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function _(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function p(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function x(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,P){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ri&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=P.texture,M.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,M.specularIntensityMapTransform))}function A(M,S){S.matcap&&(M.matcap.value=S.matcap)}function R(M,S){const P=n.get(S).light;M.referencePosition.value.setFromMatrixPosition(P.matrixWorld),M.nearDistance.value=P.shadow.camera.near,M.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function WR(o,n,a,s){let u={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function v(P,L){const D=L.program;s.uniformBlockBinding(P,D)}function m(P,L){let D=u[P.id];D===void 0&&(A(P),D=_(P),u[P.id]=D,P.addEventListener("dispose",M));const G=L.program;s.updateUBOMapping(P,G);const B=n.render.frame;f[P.id]!==B&&(x(P),f[P.id]=B)}function _(P){const L=p();P.__bindingPointIndex=L;const D=o.createBuffer(),G=P.__size,B=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,G,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,D),D}function p(){for(let P=0;P<h;P++)if(d.indexOf(P)===-1)return d.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(P){const L=u[P.id],D=P.uniforms,G=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let B=0,O=D.length;B<O;B++){const j=Array.isArray(D[B])?D[B]:[D[B]];for(let w=0,C=j.length;w<C;w++){const k=j[w];if(y(k,B,w,G)===!0){const lt=k.__offset,dt=Array.isArray(k.value)?k.value:[k.value];let rt=0;for(let ut=0;ut<dt.length;ut++){const q=dt[ut],ot=R(q);typeof q=="number"||typeof q=="boolean"?(k.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,lt+rt,k.__data)):q.isMatrix3?(k.__data[0]=q.elements[0],k.__data[1]=q.elements[1],k.__data[2]=q.elements[2],k.__data[3]=0,k.__data[4]=q.elements[3],k.__data[5]=q.elements[4],k.__data[6]=q.elements[5],k.__data[7]=0,k.__data[8]=q.elements[6],k.__data[9]=q.elements[7],k.__data[10]=q.elements[8],k.__data[11]=0):(q.toArray(k.__data,rt),rt+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,lt,k.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(P,L,D,G){const B=P.value,O=L+"_"+D;if(G[O]===void 0)return typeof B=="number"||typeof B=="boolean"?G[O]=B:G[O]=B.clone(),!0;{const j=G[O];if(typeof B=="number"||typeof B=="boolean"){if(j!==B)return G[O]=B,!0}else if(j.equals(B)===!1)return j.copy(B),!0}return!1}function A(P){const L=P.uniforms;let D=0;const G=16;for(let O=0,j=L.length;O<j;O++){const w=Array.isArray(L[O])?L[O]:[L[O]];for(let C=0,k=w.length;C<k;C++){const lt=w[C],dt=Array.isArray(lt.value)?lt.value:[lt.value];for(let rt=0,ut=dt.length;rt<ut;rt++){const q=dt[rt],ot=R(q),Y=D%G,Mt=Y%ot.boundary,Tt=Y+Mt;D+=Mt,Tt!==0&&G-Tt<ot.storage&&(D+=G-Tt),lt.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=D,D+=ot.storage}}}const B=D%G;return B>0&&(D+=G-B),P.__size=D,P.__cache={},this}function R(P){const L={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(L.boundary=4,L.storage=4):P.isVector2?(L.boundary=8,L.storage=8):P.isVector3||P.isColor?(L.boundary=16,L.storage=12):P.isVector4?(L.boundary=16,L.storage=16):P.isMatrix3?(L.boundary=48,L.storage=48):P.isMatrix4?(L.boundary=64,L.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),L}function M(P){const L=P.target;L.removeEventListener("dispose",M);const D=d.indexOf(L.__bindingPointIndex);d.splice(D,1),o.deleteBuffer(u[L.id]),delete u[L.id],delete f[L.id]}function S(){for(const P in u)o.deleteBuffer(u[P]);d=[],u={},f={}}return{bind:v,update:m,dispose:S}}class jR{constructor(n={}){const{canvas:a=wE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:v=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:x=!1}=n;this.isWebGLRenderer=!0;let y;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=s.getContextAttributes().alpha}else y=d;const A=new Uint32Array(4),R=new Int32Array(4);let M=null,S=null;const P=[],L=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let G=!1;this._outputColorSpace=Ui;let B=0,O=0,j=null,w=-1,C=null;const k=new sn,lt=new sn;let dt=null;const rt=new $e(0);let ut=0,q=a.width,ot=a.height,Y=1,Mt=null,Tt=null;const Xt=new sn(0,0,q,ot),ue=new sn(0,0,q,ot);let De=!1;const I=new Cx;let ft=!1,$=!1;const at=new En,bt=new ct,Ot=new sn,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function Ht(){return j===null?Y:1}let z=s;function ze(b,X){return a.getContext(b,X)}try{const b={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:v,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Fp}`),a.addEventListener("webglcontextlost",Nt,!1),a.addEventListener("webglcontextrestored",qt,!1),a.addEventListener("webglcontextcreationerror",yt,!1),z===null){const X="webgl2";if(z=ze(X,b),z===null)throw ze(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ce,Kt,Pt,te,J,de,qe,We,U,T,nt,gt,Et,ht,kt,Dt,Qt,ie,Rt,Bt,ae,jt,zt,he;function H(){ce=new aA(z),ce.init(),jt=new HR(z,ce),Kt=new Qb(z,ce,n,jt),Pt=new BR(z,ce),Kt.reversedDepthBuffer&&x&&Pt.buffers.depth.setReversed(!0),te=new oA(z),J=new bR,de=new FR(z,ce,Pt,J,Kt,jt,te),qe=new $b(D),We=new iA(D),U=new hT(z),zt=new Zb(z,U),T=new rA(z,U,te,zt),nt=new uA(z,T,U,te),Rt=new lA(z,Kt,de),Dt=new Jb(J),gt=new TR(D,qe,We,ce,Kt,zt,Dt),Et=new YR(D,J),ht=new RR,kt=new LR(ce),ie=new jb(D,qe,We,Pt,nt,y,v),Qt=new zR(D,nt,Kt),he=new WR(z,te,Kt,Pt),Bt=new Kb(z,ce,te),ae=new sA(z,ce,te),te.programs=gt.programs,D.capabilities=Kt,D.extensions=ce,D.properties=J,D.renderLists=ht,D.shadowMap=Qt,D.state=Pt,D.info=te}H();const wt=new kR(D,z);this.xr=wt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const b=ce.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ce.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(b){b!==void 0&&(Y=b,this.setSize(q,ot,!1))},this.getSize=function(b){return b.set(q,ot)},this.setSize=function(b,X,Q=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,ot=X,a.width=Math.floor(b*Y),a.height=Math.floor(X*Y),Q===!0&&(a.style.width=b+"px",a.style.height=X+"px"),this.setViewport(0,0,b,X)},this.getDrawingBufferSize=function(b){return b.set(q*Y,ot*Y).floor()},this.setDrawingBufferSize=function(b,X,Q){q=b,ot=X,Y=Q,a.width=Math.floor(b*Q),a.height=Math.floor(X*Q),this.setViewport(0,0,b,X)},this.getCurrentViewport=function(b){return b.copy(k)},this.getViewport=function(b){return b.copy(Xt)},this.setViewport=function(b,X,Q,et){b.isVector4?Xt.set(b.x,b.y,b.z,b.w):Xt.set(b,X,Q,et),Pt.viewport(k.copy(Xt).multiplyScalar(Y).round())},this.getScissor=function(b){return b.copy(ue)},this.setScissor=function(b,X,Q,et){b.isVector4?ue.set(b.x,b.y,b.z,b.w):ue.set(b,X,Q,et),Pt.scissor(lt.copy(ue).multiplyScalar(Y).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(b){Pt.setScissorTest(De=b)},this.setOpaqueSort=function(b){Mt=b},this.setTransparentSort=function(b){Tt=b},this.getClearColor=function(b){return b.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(b=!0,X=!0,Q=!0){let et=0;if(b){let F=!1;if(j!==null){const mt=j.texture.format;F=mt===qp||mt===kp||mt===Xp}if(F){const mt=j.texture.type,Ct=mt===za||mt===as||mt===Cl||mt===wl||mt===Vp||mt===Gp,Lt=ie.getClearColor(),Ut=ie.getClearAlpha(),Gt=Lt.r,$t=Lt.g,se=Lt.b;Ct?(A[0]=Gt,A[1]=$t,A[2]=se,A[3]=Ut,z.clearBufferuiv(z.COLOR,0,A)):(R[0]=Gt,R[1]=$t,R[2]=se,R[3]=Ut,z.clearBufferiv(z.COLOR,0,R))}else et|=z.COLOR_BUFFER_BIT}X&&(et|=z.DEPTH_BUFFER_BIT),Q&&(et|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Nt,!1),a.removeEventListener("webglcontextrestored",qt,!1),a.removeEventListener("webglcontextcreationerror",yt,!1),ie.dispose(),ht.dispose(),kt.dispose(),J.dispose(),qe.dispose(),We.dispose(),nt.dispose(),zt.dispose(),he.dispose(),gt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",dn),wt.removeEventListener("sessionend",gn),si.stop()};function Nt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const b=te.autoReset,X=Qt.enabled,Q=Qt.autoUpdate,et=Qt.needsUpdate,F=Qt.type;H(),te.autoReset=b,Qt.enabled=X,Qt.autoUpdate=Q,Qt.needsUpdate=et,Qt.type=F}function yt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function xt(b){const X=b.target;X.removeEventListener("dispose",xt),Zt(X)}function Zt(b){Yt(b),J.remove(b)}function Yt(b){const X=J.get(b).programs;X!==void 0&&(X.forEach(function(Q){gt.releaseProgram(Q)}),b.isShaderMaterial&&gt.releaseShaderCache(b))}this.renderBufferDirect=function(b,X,Q,et,F,mt){X===null&&(X=At);const Ct=F.isMesh&&F.matrixWorld.determinant()<0,Lt=Tr(b,X,Q,et,F);Pt.setMaterial(et,Ct);let Ut=Q.index,Gt=1;if(et.wireframe===!0){if(Ut=T.getWireframeAttribute(Q),Ut===void 0)return;Gt=2}const $t=Q.drawRange,se=Q.attributes.position;let ve=$t.start*Gt,Be=($t.start+$t.count)*Gt;mt!==null&&(ve=Math.max(ve,mt.start*Gt),Be=Math.min(Be,(mt.start+mt.count)*Gt)),Ut!==null?(ve=Math.max(ve,0),Be=Math.min(Be,Ut.count)):se!=null&&(ve=Math.max(ve,0),Be=Math.min(Be,se.count));const tn=Be-ve;if(tn<0||tn===1/0)return;zt.setup(F,et,Lt,Q,Ut);let Ve,Oe=Bt;if(Ut!==null&&(Ve=U.get(Ut),Oe=ae,Oe.setIndex(Ve)),F.isMesh)et.wireframe===!0?(Pt.setLineWidth(et.wireframeLinewidth*Ht()),Oe.setMode(z.LINES)):Oe.setMode(z.TRIANGLES);else if(F.isLine){let re=et.linewidth;re===void 0&&(re=1),Pt.setLineWidth(re*Ht()),F.isLineSegments?Oe.setMode(z.LINES):F.isLineLoop?Oe.setMode(z.LINE_LOOP):Oe.setMode(z.LINE_STRIP)}else F.isPoints?Oe.setMode(z.POINTS):F.isSprite&&Oe.setMode(z.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ll("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Oe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Oe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const re=F._multiDrawStarts,Fe=F._multiDrawCounts,_e=F._multiDrawCount,un=Ut?U.get(Ut).bytesPerElement:1,Nn=J.get(et).currentProgram.getUniforms();for(let Re=0;Re<_e;Re++)Nn.setValue(z,"_gl_DrawID",Re),Oe.render(re[Re]/un,Fe[Re])}else if(F.isInstancedMesh)Oe.renderInstances(ve,tn,F.count);else if(Q.isInstancedBufferGeometry){const re=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Fe=Math.min(Q.instanceCount,re);Oe.renderInstances(ve,tn,Fe)}else Oe.render(ve,tn)};function Ie(b,X,Q){b.transparent===!0&&b.side===oa&&b.forceSinglePass===!1?(b.side=ri,b.needsUpdate=!0,Fn(b,X,Q),b.side=Mr,b.needsUpdate=!0,Fn(b,X,Q),b.side=oa):Fn(b,X,Q)}this.compile=function(b,X,Q=null){Q===null&&(Q=b),S=kt.get(Q),S.init(X),L.push(S),Q.traverseVisible(function(F){F.isLight&&F.layers.test(X.layers)&&(S.pushLight(F),F.castShadow&&S.pushShadow(F))}),b!==Q&&b.traverseVisible(function(F){F.isLight&&F.layers.test(X.layers)&&(S.pushLight(F),F.castShadow&&S.pushShadow(F))}),S.setupLights();const et=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const mt=F.material;if(mt)if(Array.isArray(mt))for(let Ct=0;Ct<mt.length;Ct++){const Lt=mt[Ct];Ie(Lt,Q,F),et.add(Lt)}else Ie(mt,Q,F),et.add(mt)}),S=L.pop(),et},this.compileAsync=function(b,X,Q=null){const et=this.compile(b,X,Q);return new Promise(F=>{function mt(){if(et.forEach(function(Ct){J.get(Ct).currentProgram.isReady()&&et.delete(Ct)}),et.size===0){F(b);return}setTimeout(mt,10)}ce.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Me=null;function ee(b){Me&&Me(b)}function dn(){si.stop()}function gn(){si.start()}const si=new Ux;si.setAnimationLoop(ee),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(b){Me=b,wt.setAnimationLoop(b),b===null?si.stop():si.start()},wt.addEventListener("sessionstart",dn),wt.addEventListener("sessionend",gn),this.render=function(b,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(X),X=wt.getCamera()),b.isScene===!0&&b.onBeforeRender(D,b,X,j),S=kt.get(b,L.length),S.init(X),L.push(S),at.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),I.setFromProjectionMatrix(at,la,X.reversedDepth),$=this.localClippingEnabled,ft=Dt.init(this.clippingPlanes,$),M=ht.get(b,P.length),M.init(),P.push(M),wt.enabled===!0&&wt.isPresenting===!0){const mt=D.xr.getDepthSensingMesh();mt!==null&&Ba(mt,X,-1/0,D.sortObjects)}Ba(b,X,0,D.sortObjects),M.finish(),D.sortObjects===!0&&M.sort(Mt,Tt),St=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,St&&ie.addToRenderList(M,b),this.info.render.frame++,ft===!0&&Dt.beginShadows();const Q=S.state.shadowsArray;Qt.render(Q,b,X),ft===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=M.opaque,F=M.transmissive;if(S.setupLights(),X.isArrayCamera){const mt=X.cameras;if(F.length>0)for(let Ct=0,Lt=mt.length;Ct<Lt;Ct++){const Ut=mt[Ct];Qn(et,F,b,Ut)}St&&ie.render(b);for(let Ct=0,Lt=mt.length;Ct<Lt;Ct++){const Ut=mt[Ct];ss(M,b,Ut,Ut.viewport)}}else F.length>0&&Qn(et,F,b,X),St&&ie.render(b),ss(M,b,X);j!==null&&O===0&&(de.updateMultisampleRenderTarget(j),de.updateRenderTargetMipmap(j)),b.isScene===!0&&b.onAfterRender(D,b,X),zt.resetDefaultState(),w=-1,C=null,L.pop(),L.length>0?(S=L[L.length-1],ft===!0&&Dt.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,P.pop(),P.length>0?M=P[P.length-1]:M=null};function Ba(b,X,Q,et){if(b.visible===!1)return;if(b.layers.test(X.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(X);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||I.intersectsSprite(b)){et&&Ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(at);const Ct=nt.update(b),Lt=b.material;Lt.visible&&M.push(b,Ct,Lt,Q,Ot.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||I.intersectsObject(b))){const Ct=nt.update(b),Lt=b.material;if(et&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ot.copy(b.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ot.copy(Ct.boundingSphere.center)),Ot.applyMatrix4(b.matrixWorld).applyMatrix4(at)),Array.isArray(Lt)){const Ut=Ct.groups;for(let Gt=0,$t=Ut.length;Gt<$t;Gt++){const se=Ut[Gt],ve=Lt[se.materialIndex];ve&&ve.visible&&M.push(b,Ct,ve,Q,Ot.z,se)}}else Lt.visible&&M.push(b,Ct,Lt,Q,Ot.z,null)}}const mt=b.children;for(let Ct=0,Lt=mt.length;Ct<Lt;Ct++)Ba(mt[Ct],X,Q,et)}function ss(b,X,Q,et){const F=b.opaque,mt=b.transmissive,Ct=b.transparent;S.setupLightsView(Q),ft===!0&&Dt.setGlobalState(D.clippingPlanes,Q),et&&Pt.viewport(k.copy(et)),F.length>0&&oi(F,X,Q),mt.length>0&&oi(mt,X,Q),Ct.length>0&&oi(Ct,X,Q),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Qn(b,X,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[et.id]===void 0&&(S.state.transmissionRenderTarget[et.id]=new Er(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Ol:za,minFilter:Sr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));const mt=S.state.transmissionRenderTarget[et.id],Ct=et.viewport||k;mt.setSize(Ct.z*D.transmissionResolutionScale,Ct.w*D.transmissionResolutionScale);const Lt=D.getRenderTarget(),Ut=D.getActiveCubeFace(),Gt=D.getActiveMipmapLevel();D.setRenderTarget(mt),D.getClearColor(rt),ut=D.getClearAlpha(),ut<1&&D.setClearColor(16777215,.5),D.clear(),St&&ie.render(Q);const $t=D.toneMapping;D.toneMapping=Oa;const se=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),S.setupLightsView(et),ft===!0&&Dt.setGlobalState(D.clippingPlanes,et),oi(b,Q,et),de.updateMultisampleRenderTarget(mt),de.updateRenderTargetMipmap(mt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Be=0,tn=X.length;Be<tn;Be++){const Ve=X[Be],Oe=Ve.object,re=Ve.geometry,Fe=Ve.material,_e=Ve.group;if(Fe.side===oa&&Oe.layers.test(et.layers)){const un=Fe.side;Fe.side=ri,Fe.needsUpdate=!0,Si(Oe,Q,et,re,Fe,_e),Fe.side=un,Fe.needsUpdate=!0,ve=!0}}ve===!0&&(de.updateMultisampleRenderTarget(mt),de.updateRenderTargetMipmap(mt))}D.setRenderTarget(Lt,Ut,Gt),D.setClearColor(rt,ut),se!==void 0&&(et.viewport=se),D.toneMapping=$t}function oi(b,X,Q){const et=X.isScene===!0?X.overrideMaterial:null;for(let F=0,mt=b.length;F<mt;F++){const Ct=b[F],Lt=Ct.object,Ut=Ct.geometry,Gt=Ct.group;let $t=Ct.material;$t.allowOverride===!0&&et!==null&&($t=et),Lt.layers.test(Q.layers)&&Si(Lt,X,Q,Ut,$t,Gt)}}function Si(b,X,Q,et,F,mt){b.onBeforeRender(D,X,Q,et,F,mt),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(D,X,Q,et,b,mt),F.transparent===!0&&F.side===oa&&F.forceSinglePass===!1?(F.side=ri,F.needsUpdate=!0,D.renderBufferDirect(Q,X,et,F,b,mt),F.side=Mr,F.needsUpdate=!0,D.renderBufferDirect(Q,X,et,F,b,mt),F.side=oa):D.renderBufferDirect(Q,X,et,F,b,mt),b.onAfterRender(D,X,Q,et,F,mt)}function Fn(b,X,Q){X.isScene!==!0&&(X=At);const et=J.get(b),F=S.state.lights,mt=S.state.shadowsArray,Ct=F.state.version,Lt=gt.getParameters(b,F.state,mt,X,Q),Ut=gt.getProgramCacheKey(Lt);let Gt=et.programs;et.environment=b.isMeshStandardMaterial?X.environment:null,et.fog=X.fog,et.envMap=(b.isMeshStandardMaterial?We:qe).get(b.envMap||et.environment),et.envMapRotation=et.environment!==null&&b.envMap===null?X.environmentRotation:b.envMapRotation,Gt===void 0&&(b.addEventListener("dispose",xt),Gt=new Map,et.programs=Gt);let $t=Gt.get(Ut);if($t!==void 0){if(et.currentProgram===$t&&et.lightsStateVersion===Ct)return Li(b,Lt),$t}else Lt.uniforms=gt.getUniforms(b),b.onBeforeCompile(Lt,D),$t=gt.acquireProgram(Lt,Ut),Gt.set(Ut,$t),et.uniforms=Lt.uniforms;const se=et.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(se.clippingPlanes=Dt.uniform),Li(b,Lt),et.needsLights=Vt(b),et.lightsStateVersion=Ct,et.needsLights&&(se.ambientLightColor.value=F.state.ambient,se.lightProbe.value=F.state.probe,se.directionalLights.value=F.state.directional,se.directionalLightShadows.value=F.state.directionalShadow,se.spotLights.value=F.state.spot,se.spotLightShadows.value=F.state.spotShadow,se.rectAreaLights.value=F.state.rectArea,se.ltc_1.value=F.state.rectAreaLTC1,se.ltc_2.value=F.state.rectAreaLTC2,se.pointLights.value=F.state.point,se.pointLightShadows.value=F.state.pointShadow,se.hemisphereLights.value=F.state.hemi,se.directionalShadowMap.value=F.state.directionalShadowMap,se.directionalShadowMatrix.value=F.state.directionalShadowMatrix,se.spotShadowMap.value=F.state.spotShadowMap,se.spotLightMatrix.value=F.state.spotLightMatrix,se.spotLightMap.value=F.state.spotLightMap,se.pointShadowMap.value=F.state.pointShadowMap,se.pointShadowMatrix.value=F.state.pointShadowMatrix),et.currentProgram=$t,et.uniformsList=null,$t}function ji(b){if(b.uniformsList===null){const X=b.currentProgram.getUniforms();b.uniformsList=Pc.seqWithValue(X.seq,b.uniforms)}return b.uniformsList}function Li(b,X){const Q=J.get(b);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function Tr(b,X,Q,et,F){X.isScene!==!0&&(X=At),de.resetTextureUnits();const mt=X.fog,Ct=et.isMeshStandardMaterial?X.environment:null,Lt=j===null?D.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:vo,Ut=(et.isMeshStandardMaterial?We:qe).get(et.envMap||Ct),Gt=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,$t=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),se=!!Q.morphAttributes.position,ve=!!Q.morphAttributes.normal,Be=!!Q.morphAttributes.color;let tn=Oa;et.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(tn=D.toneMapping);const Ve=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Oe=Ve!==void 0?Ve.length:0,re=J.get(et),Fe=S.state.lights;if(ft===!0&&($===!0||b!==C)){const ln=b===C&&et.id===w;Dt.setState(et,b,ln)}let _e=!1;et.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Fe.state.version||re.outputColorSpace!==Lt||F.isBatchedMesh&&re.batching===!1||!F.isBatchedMesh&&re.batching===!0||F.isBatchedMesh&&re.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&re.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&re.instancing===!1||!F.isInstancedMesh&&re.instancing===!0||F.isSkinnedMesh&&re.skinning===!1||!F.isSkinnedMesh&&re.skinning===!0||F.isInstancedMesh&&re.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&re.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&re.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&re.instancingMorph===!1&&F.morphTexture!==null||re.envMap!==Ut||et.fog===!0&&re.fog!==mt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==Dt.numPlanes||re.numIntersection!==Dt.numIntersection)||re.vertexAlphas!==Gt||re.vertexTangents!==$t||re.morphTargets!==se||re.morphNormals!==ve||re.morphColors!==Be||re.toneMapping!==tn||re.morphTargetsCount!==Oe)&&(_e=!0):(_e=!0,re.__version=et.version);let un=re.currentProgram;_e===!0&&(un=Fn(et,X,F));let Nn=!1,Re=!1,yi=!1;const ge=un.getUniforms(),Pe=re.uniforms;if(Pt.useProgram(un.program)&&(Nn=!0,Re=!0,yi=!0),et.id!==w&&(w=et.id,Re=!0),Nn||C!==b){Pt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ge.setValue(z,"projectionMatrix",b.projectionMatrix),ge.setValue(z,"viewMatrix",b.matrixWorldInverse);const cn=ge.map.cameraPosition;cn!==void 0&&cn.setValue(z,bt.setFromMatrixPosition(b.matrixWorld)),Kt.logarithmicDepthBuffer&&ge.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ge.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),C!==b&&(C=b,Re=!0,yi=!0)}if(F.isSkinnedMesh){ge.setOptional(z,F,"bindMatrix"),ge.setOptional(z,F,"bindMatrixInverse");const ln=F.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),ge.setValue(z,"boneTexture",ln.boneTexture,de))}F.isBatchedMesh&&(ge.setOptional(z,F,"batchingTexture"),ge.setValue(z,"batchingTexture",F._matricesTexture,de),ge.setOptional(z,F,"batchingIdTexture"),ge.setValue(z,"batchingIdTexture",F._indirectTexture,de),ge.setOptional(z,F,"batchingColorTexture"),F._colorsTexture!==null&&ge.setValue(z,"batchingColorTexture",F._colorsTexture,de));const Te=Q.morphAttributes;if((Te.position!==void 0||Te.normal!==void 0||Te.color!==void 0)&&Rt.update(F,Q,un),(Re||re.receiveShadow!==F.receiveShadow)&&(re.receiveShadow=F.receiveShadow,ge.setValue(z,"receiveShadow",F.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Pe.envMap.value=Ut,Pe.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&X.environment!==null&&(Pe.envMapIntensity.value=X.environmentIntensity),Re&&(ge.setValue(z,"toneMappingExposure",D.toneMappingExposure),re.needsLights&&pt(Pe,yi),mt&&et.fog===!0&&Et.refreshFogUniforms(Pe,mt),Et.refreshMaterialUniforms(Pe,et,Y,ot,S.state.transmissionRenderTarget[b.id]),Pc.upload(z,ji(re),Pe,de)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Pc.upload(z,ji(re),Pe,de),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ge.setValue(z,"center",F.center),ge.setValue(z,"modelViewMatrix",F.modelViewMatrix),ge.setValue(z,"normalMatrix",F.normalMatrix),ge.setValue(z,"modelMatrix",F.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const ln=et.uniformsGroups;for(let cn=0,Fa=ln.length;cn<Fa;cn++){const Hn=ln[cn];he.update(Hn,un),he.bind(Hn,un)}}return un}function pt(b,X){b.ambientLightColor.needsUpdate=X,b.lightProbe.needsUpdate=X,b.directionalLights.needsUpdate=X,b.directionalLightShadows.needsUpdate=X,b.pointLights.needsUpdate=X,b.pointLightShadows.needsUpdate=X,b.spotLights.needsUpdate=X,b.spotLightShadows.needsUpdate=X,b.rectAreaLights.needsUpdate=X,b.hemisphereLights.needsUpdate=X}function Vt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(b,X,Q){const et=J.get(b);et.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),J.get(b.texture).__webglTexture=X,J.get(b.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:Q,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,X){const Q=J.get(b);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};const Jt=z.createFramebuffer();this.setRenderTarget=function(b,X=0,Q=0){j=b,B=X,O=Q;let et=!0,F=null,mt=!1,Ct=!1;if(b){const Ut=J.get(b);if(Ut.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(z.FRAMEBUFFER,null),et=!1;else if(Ut.__webglFramebuffer===void 0)de.setupRenderTarget(b);else if(Ut.__hasExternalTextures)de.rebindTextures(b,J.get(b.texture).__webglTexture,J.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const se=b.depthTexture;if(Ut.__boundDepthTexture!==se){if(se!==null&&J.has(se)&&(b.width!==se.image.width||b.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(b)}}const Gt=b.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Ct=!0);const $t=J.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($t[X])?F=$t[X][Q]:F=$t[X],mt=!0):b.samples>0&&de.useMultisampledRTT(b)===!1?F=J.get(b).__webglMultisampledFramebuffer:Array.isArray($t)?F=$t[Q]:F=$t,k.copy(b.viewport),lt.copy(b.scissor),dt=b.scissorTest}else k.copy(Xt).multiplyScalar(Y).floor(),lt.copy(ue).multiplyScalar(Y).floor(),dt=De;if(Q!==0&&(F=Jt),Pt.bindFramebuffer(z.FRAMEBUFFER,F)&&et&&Pt.drawBuffers(b,F),Pt.viewport(k),Pt.scissor(lt),Pt.setScissorTest(dt),mt){const Ut=J.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ut.__webglTexture,Q)}else if(Ct){const Ut=X;for(let Gt=0;Gt<b.textures.length;Gt++){const $t=J.get(b.textures[Gt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Gt,$t.__webglTexture,Q,Ut)}}else if(b!==null&&Q!==0){const Ut=J.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ut.__webglTexture,Q)}w=-1},this.readRenderTargetPixels=function(b,X,Q,et,F,mt,Ct,Lt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=J.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ut=Ut[Ct]),Ut){Pt.bindFramebuffer(z.FRAMEBUFFER,Ut);try{const Gt=b.textures[Lt],$t=Gt.format,se=Gt.type;if(!Kt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=b.width-et&&Q>=0&&Q<=b.height-F&&(b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Lt),z.readPixels(X,Q,et,F,jt.convert($t),jt.convert(se),mt))}finally{const Gt=j!==null?J.get(j).__webglFramebuffer:null;Pt.bindFramebuffer(z.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(b,X,Q,et,F,mt,Ct,Lt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=J.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ut=Ut[Ct]),Ut)if(X>=0&&X<=b.width-et&&Q>=0&&Q<=b.height-F){Pt.bindFramebuffer(z.FRAMEBUFFER,Ut);const Gt=b.textures[Lt],$t=Gt.format,se=Gt.type;if(!Kt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ve),z.bufferData(z.PIXEL_PACK_BUFFER,mt.byteLength,z.STREAM_READ),b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Lt),z.readPixels(X,Q,et,F,jt.convert($t),jt.convert(se),0);const Be=j!==null?J.get(j).__webglFramebuffer:null;Pt.bindFramebuffer(z.FRAMEBUFFER,Be);const tn=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await DE(z,tn,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ve),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,mt),z.deleteBuffer(ve),z.deleteSync(tn),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,X=null,Q=0){const et=Math.pow(2,-Q),F=Math.floor(b.image.width*et),mt=Math.floor(b.image.height*et),Ct=X!==null?X.x:0,Lt=X!==null?X.y:0;de.setTexture2D(b,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Ct,Lt,F,mt),Pt.unbindTexture()};const le=z.createFramebuffer(),on=z.createFramebuffer();this.copyTextureToTexture=function(b,X,Q=null,et=null,F=0,mt=null){mt===null&&(F!==0?(Ll("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=F,F=0):mt=0);let Ct,Lt,Ut,Gt,$t,se,ve,Be,tn;const Ve=b.isCompressedTexture?b.mipmaps[mt]:b.image;if(Q!==null)Ct=Q.max.x-Q.min.x,Lt=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,Gt=Q.min.x,$t=Q.min.y,se=Q.isBox3?Q.min.z:0;else{const Te=Math.pow(2,-F);Ct=Math.floor(Ve.width*Te),Lt=Math.floor(Ve.height*Te),b.isDataArrayTexture?Ut=Ve.depth:b.isData3DTexture?Ut=Math.floor(Ve.depth*Te):Ut=1,Gt=0,$t=0,se=0}et!==null?(ve=et.x,Be=et.y,tn=et.z):(ve=0,Be=0,tn=0);const Oe=jt.convert(X.format),re=jt.convert(X.type);let Fe;X.isData3DTexture?(de.setTexture3D(X,0),Fe=z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(de.setTexture2DArray(X,0),Fe=z.TEXTURE_2D_ARRAY):(de.setTexture2D(X,0),Fe=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);const _e=z.getParameter(z.UNPACK_ROW_LENGTH),un=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Nn=z.getParameter(z.UNPACK_SKIP_PIXELS),Re=z.getParameter(z.UNPACK_SKIP_ROWS),yi=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ve.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ve.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Gt),z.pixelStorei(z.UNPACK_SKIP_ROWS,$t),z.pixelStorei(z.UNPACK_SKIP_IMAGES,se);const ge=b.isDataArrayTexture||b.isData3DTexture,Pe=X.isDataArrayTexture||X.isData3DTexture;if(b.isDepthTexture){const Te=J.get(b),ln=J.get(X),cn=J.get(Te.__renderTarget),Fa=J.get(ln.__renderTarget);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,cn.__webglFramebuffer),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Fa.__webglFramebuffer);for(let Hn=0;Hn<Ut;Hn++)ge&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,J.get(b).__webglTexture,F,se+Hn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,J.get(X).__webglTexture,mt,tn+Hn)),z.blitFramebuffer(Gt,$t,Ct,Lt,ve,Be,Ct,Lt,z.DEPTH_BUFFER_BIT,z.NEAREST);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||J.has(b)){const Te=J.get(b),ln=J.get(X);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,le),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,on);for(let cn=0;cn<Ut;cn++)ge?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.__webglTexture,F,se+cn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,F),Pe?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ln.__webglTexture,mt,tn+cn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ln.__webglTexture,mt),F!==0?z.blitFramebuffer(Gt,$t,Ct,Lt,ve,Be,Ct,Lt,z.COLOR_BUFFER_BIT,z.NEAREST):Pe?z.copyTexSubImage3D(Fe,mt,ve,Be,tn+cn,Gt,$t,Ct,Lt):z.copyTexSubImage2D(Fe,mt,ve,Be,Gt,$t,Ct,Lt);Pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Pe?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Fe,mt,ve,Be,tn,Ct,Lt,Ut,Oe,re,Ve.data):X.isCompressedArrayTexture?z.compressedTexSubImage3D(Fe,mt,ve,Be,tn,Ct,Lt,Ut,Oe,Ve.data):z.texSubImage3D(Fe,mt,ve,Be,tn,Ct,Lt,Ut,Oe,re,Ve):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,mt,ve,Be,Ct,Lt,Oe,re,Ve.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,mt,ve,Be,Ve.width,Ve.height,Oe,Ve.data):z.texSubImage2D(z.TEXTURE_2D,mt,ve,Be,Ct,Lt,Oe,re,Ve);z.pixelStorei(z.UNPACK_ROW_LENGTH,_e),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,un),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Nn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Re),z.pixelStorei(z.UNPACK_SKIP_IMAGES,yi),mt===0&&X.generateMipmaps&&z.generateMipmap(Fe),Pt.unbindTexture()},this.initRenderTarget=function(b){J.get(b).__webglFramebuffer===void 0&&de.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?de.setTextureCube(b,0):b.isData3DTexture?de.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?de.setTexture2DArray(b,0):de.setTexture2D(b,0),Pt.unbindTexture()},this.resetState=function(){B=0,O=0,j=null,Pt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return la}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(n),a.unpackColorSpace=Ge._getUnpackColorSpace()}}const ZR=`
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
`;function QR(o,n,a){const u=()=>new Er(256,256,{depthBuffer:!1}),f=u(),d=u(),h=n.clone(),v=new ct,m=new ke,_=new yo(2,2);function p(M,S){const P=new ca({vertexShader:ZR,fragmentShader:KR,depthWrite:!1,depthTest:!1,transparent:S,premultipliedAlpha:!0,uniforms:{source:{value:M.texture},stepUV:{value:new ke},region:{value:new sn(0,0,1,1)}}}),L=new Wi(_,P);return L.frustumCulled=!1,L}const x=p(f,!1),y=p(d,!0),A=[];function R(M,S){if(S<.045){o.render(M,n);return}const{x:P,y:L}=m;v.setFromMatrixPosition(M.matrixWorld).applyMatrix4(n.matrixWorldInverse);const G=.5*L*n.projectionMatrix.elements[5]/-v.z*Math.max(M.scale.x,M.scale.y*.64)*4.25;v.applyMatrix4(n.projectionMatrix);const B=(v.x+1)*P/2-G/2,O=(1-v.y)*L/2-G/2;if(B>=P||O>=L||B+G<0||O+G<0)return;h.setViewOffset(P,L,B,O,G,G),o.setRenderTarget(f),o.clear(),o.render(M,h);const j=S/256;x.material.uniforms.stepUV.value.set(j,0),o.setRenderTarget(d),o.render(x,n),y.material.uniforms.stepUV.value.set(0,j),y.material.uniforms.region.value.set(v.x,v.y,G/P,G/L),o.setRenderTarget(null),o.render(y,n)}return{render(M){o.getSize(m),n.updateMatrixWorld(),h.position.copy(n.position),h.quaternion.copy(n.quaternion),a.updateMatrixWorld(!0),A.length=0;for(const P of M)P.material.uniforms.uOpacity.value>.001&&A.push(P);A.sort((P,L)=>P.renderOrder-L.renderOrder);const S=o.autoClear;o.autoClear=!1;try{o.clear();for(const P of A)R(P,P.userData.defocus)}finally{o.setRenderTarget(null),o.autoClear=S}},dispose(){f.dispose(),d.dispose(),_.dispose(),x.material.dispose(),y.material.dispose()}}}function JR(o,n=!1){const a=nn.useRef(null),s=nn.useRef(null),u=nn.useRef(void 0),f=nn.useRef(!1),[d,h]=nn.useState(!1);function v(){var y;(y=s.current)!=null&&y.matches(":popover-open")&&s.current.hidePopover()}function m(){window.clearTimeout(u.current),v(),h(f.current)}nn.useEffect(()=>{let y=window.scrollY;f.current=y>24,m();function A(){y!==window.scrollY&&(y=window.scrollY,f.current=y>24,m())}function R(L){var D;(D=a.current)!=null&&D.contains(L.target)||(f.current=!0,m())}function M(L){var D;(D=a.current)!=null&&D.contains(L.target)||m()}function S(L){var D,G,B,O;L.key!=="Escape"||L.defaultPrevented||document.querySelector("dialog[open]")||((D=s.current)!=null&&D.matches(":popover-open")||(G=a.current)!=null&&G.contains(document.activeElement)?(L.preventDefault(),m(),(O=(B=a.current)==null?void 0:B.querySelector("button"))==null||O.focus({preventScroll:!0})):m())}const P=new ResizeObserver(()=>{var L;(L=s.current)!=null&&L.matches(":popover-open")&&x(s.current)});return a.current&&P.observe(a.current),window.addEventListener("resize",m),window.addEventListener("scroll",A,{passive:!0}),n&&(window.addEventListener("wheel",R,{passive:!0,capture:!0}),window.addEventListener("touchmove",R,{passive:!0,capture:!0})),document.addEventListener("pointerdown",M),document.addEventListener("keydown",S),()=>{window.clearTimeout(u.current),P.disconnect(),window.removeEventListener("resize",m),window.removeEventListener("scroll",A),window.removeEventListener("wheel",R,!0),window.removeEventListener("touchmove",R,!0),document.removeEventListener("pointerdown",M),document.removeEventListener("keydown",S)}},[o,n]);const _={ref:a,"data-compact":d,onPointerEnter:()=>window.clearTimeout(u.current),onPointerMove(y){y.pointerType==="mouse"&&(d&&h(!1),y.target.closest(".project-links > a, .project-links > button")&&v())},onPointerLeave(y){y.pointerType==="mouse"&&(u.current=window.setTimeout(()=>{var A;(A=a.current)!=null&&A.querySelector("#chapter-menu :focus-visible, .project-links :focus-visible")||m()},200))},onBlur(y){y.relatedTarget&&!y.currentTarget.contains(y.relatedTarget)&&m()}};function p(y){return{type:"button",disabled:!y&&!f.current&&!d,popoverTarget:y&&!d?"chapter-menu":void 0,"aria-controls":y&&!d?"chapter-menu":"project-actions","aria-expanded":y&&!d?void 0:!d,onPointerEnter(A){var R,M;!d&&A.pointerType==="mouse"&&!((R=s.current)!=null&&R.matches(":popover-open"))&&((M=s.current)==null||M.showPopover())},onClick(A){var R;d?(A.preventDefault(),h(!1)):y?A.nativeEvent.pointerType==="mouse"&&((R=s.current)!=null&&R.matches(":popover-open"))&&A.preventDefault():m()}}}function x(y){if(!a.current)return;const{left:A,width:R}=a.current.getBoundingClientRect();y.style.left=A+"px",y.style.maxWidth=R+"px"}return{navProps:_,brandProps:p,menu:s,compact:d,collapse:m,alignMenu:x}}function $R(o){if(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)return;const n=document.referrer&&new URL(document.referrer);history.length>1&&n&&n.origin===location.origin&&n.pathname===new URL("../",location.href).pathname&&(o.preventDefault(),history.back())}function tC({works:o,current:n,select:a}){const{navProps:s,brandProps:u,menu:f,compact:d,collapse:h,alignMenu:v}=JR("gallery",!0),m=nn.useRef(null);return me.jsxs("nav",{...s,className:"project-nav",lang:"en","aria-label":"XING PLUS navigation",children:[me.jsxs("button",{ref:m,className:"project-name",...u(!0),children:["XING PLUS",me.jsx("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:me.jsx("path",{d:"m4.5 7.5 5.5 5.4 5.5-5.4"})})]}),me.jsx("div",{id:"chapter-menu",ref:f,popover:"auto",onBeforeToggle:_=>{_.newState==="open"&&v(_.currentTarget)},children:o.map((_,p)=>me.jsxs("button",{type:"button","aria-current":n===p||void 0,onClick:()=>{a(p),h(),m.current.focus({preventScroll:!0})},children:[me.jsx("span",{children:String(p+1).padStart(2,"0")}),_.menuTitle??_.title]},_.id))}),me.jsx("div",{className:"project-actions",id:"project-actions",inert:d,children:me.jsxs("div",{className:"project-links",children:[me.jsx("a",{href:"../#/index",children:"Index"}),me.jsx("a",{href:"../#/",children:"Court"}),me.jsx("a",{href:"../#/about#lets-talk",children:"Let’s Talk"}),me.jsxs("a",{className:"project-back",href:"../#/",onClick:$R,children:[me.jsx("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:me.jsx("path",{d:"m12.5 4-6 6 6 6"})}),"Back"]})]})})]})}const eC="_stage_9jsx8_1",nC="_canvasHost_9jsx8_12",iC="_bottomFade_9jsx8_30",aC="_fallbackStrip_9jsx8_45",rC="_fallbackCard_9jsx8_56",sC="_badge_9jsx8_73",oC="_light_9jsx8_109",lC="_counter_9jsx8_119",uC="_rail_9jsx8_119",Ua={stage:eC,canvasHost:nC,bottomFade:iC,fallbackStrip:aC,fallbackCard:rC,badge:sC,light:oC,counter:lC,rail:uC},jh=o=>String(o).padStart(2,"0");function cC({works:o,current:n,select:a}){return me.jsxs(me.Fragment,{children:[!1,me.jsxs("div",{className:Ua.counter,"aria-label":`第 ${n+1} 件，共 ${o.length} 件作品`,children:[me.jsx("span",{children:jh(n+1)},n),me.jsx("i",{"aria-hidden":"true",children:"/"}),jh(o.length)]}),o.length>1&&me.jsx("nav",{"aria-label":"切换作品",className:Ua.rail,children:o.map((s,u)=>me.jsx("button",{"aria-current":u===n?"true":void 0,title:s.title,"aria-label":jh(u+1)+" "+s.title,onClick:()=>a(u)},s.id))})]})}function ix(o){const n=document.createElement("canvas");n.width=32,n.height=18;const a=n.getContext("2d");a.drawImage(o,0,0,32,18);const s=a.getImageData(0,0,32,18).data,u=Array.from({length:12},()=>[0,0,0,0]);for(let _=0;_<s.length;_+=4){const p=s[_],x=s[_+1],y=s[_+2],A=Math.max(p,x,y),R=A-Math.min(p,x,y);if(R<12||A<34||s[_+3]<140)continue;const M=A===p?(x-y)/R:A===x?2+(y-p)/R:4+(p-x)/R,S=u[(Math.round(M*2)+12)%12],P=R*(R/A);S[0]+=P*p,S[1]+=P*x,S[2]+=P*y,S[3]+=P}const[f,d,h,v]=u.sort((_,p)=>p[3]-_[3])[0];if(!v)return"rgb(142 151 165)";const m=Math.max(f,d,h);return"rgb("+[f,d,h].map(_=>Math.round(255*_/m)).join(" ")+")"}const zx=[{id:"work-01",title:"作品 01",imageUrl:"/images/work-01.webp"},{id:"work-02",title:"作品 02",imageUrl:"/images/work-02.webp"},{id:"work-03",title:"作品 03",imageUrl:"/images/work-03.webp"},{id:"work-04",title:"作品 04",imageUrl:"/images/work-04.webp"},{id:"work-05",title:"作品 05",imageUrl:"/images/work-05.webp"},{id:"work-06",title:"作品 06",imageUrl:"/images/work-06.webp"},{id:"work-07",title:"作品 07",imageUrl:"/images/work-07.webp"},{id:"work-08",title:"作品 08",imageUrl:"/images/work-08.webp"},{id:"work-09",title:"作品 09",imageUrl:"/images/work-09.webp"},{id:"work-10",title:"作品 10",imageUrl:"/images/work-10.webp"},{id:"work-11",title:"作品 11",imageUrl:"/images/work-11.webp"},{id:"work-12",title:"作品 12",imageUrl:"/images/work-12.webp"}],Rl=2.64,Tl=Rl*694/1180,wc=Rl/Tl,fC=`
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
`,dC=`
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
`,zc=new Map,yl=new Map;let Qr=0;function hC(o){if(zc.has(o))return Promise.resolve(zc.get(o));if(yl.has(o))return yl.get(o);const n=new Promise(a=>{const s=new Image;s.crossOrigin="anonymous",s.decoding="async";const u=()=>{o.startsWith("blob:")||zc.set(o,s),yl.delete(o),a(s)};s.onload=()=>{typeof s.decode=="function"?s.decode().then(u,u):u()},s.onerror=()=>{yl.delete(o),a(null)},s.src=o});return yl.set(o,n),n}function ax(o){const n=(o||[]).filter(s=>s==null?void 0:s.imageUrl);if(n.length===0)return[];if(n.length>=10)return n;const a=[];for(let s=0;s<Math.ceil(12/n.length)*n.length;s+=1){const u=n[s%n.length];a.push({...u,id:`${u.id||s}-${s}`})}return a}function pC(o){const n=o.findIndex(s=>s.portrait);if(n<=0){const s=ax(o);return{items:s,count:s.length,split:-1}}const a=o.slice();for(const[s,u]of[[0,n],[n,o.length]]){const f=ax(o.slice(s,u));f.forEach((d,h)=>{const v={...d,workIndex:s+h%(u-s),offset:h,cycle:f.length};h<u-s?a[s+h]=v:a.push(v)})}return{items:a,count:o.length,split:n}}function mC(o,n,a,s){if(!o||!n||!a)return 0;const u=Math.min(.26,.25*n/Math.max(1,o)),f=Math.min(s,o/n),d=(o-f*u/2)/(n-u/2),h=Math.min(1,a/u),v=u*(h-h**3+.5*h**4);return d*a-(d-f)*v}function Dc(o,n){let a=(o%n+n)%n;return a>n/2&&(a-=n),a}function gC(o){var a;const n=(a=window.matchMedia)==null?void 0:a.call(window,"(prefers-reduced-motion: reduce)");return n?(n.addEventListener("change",o),()=>n.removeEventListener("change",o)):()=>{}}function vC(){var o,n;return!!((n=(o=window.matchMedia)==null?void 0:o.call(window,"(prefers-reduced-motion: reduce)"))!=null&&n.matches)}function _C({items:o=zx,entrance:n,appearance:a,autoRotateSpeed:s=.22,radiusX:u=3.25,radiusZ:f=2.4,verticalStep:d=.74,angleStep:h=1.06,cornerRadius:v=.065,showBottomFade:m=!0,backgroundOnly:_=!1,onCardClick:p}){const{items:x,count:y,split:A}=nn.useMemo(()=>pC(o),[o]),R=nn.useSyncExternalStore(gC,vC,()=>!1),[M,S]=nn.useState(!1),[P,L]=nn.useState(!1),D=!R&&!P,G=nn.useRef(null),B=nn.useRef(null),O=nn.useMemo(()=>{const rt=new URLSearchParams(location.search);if(rt.get("section")==="posters")return o.findIndex(Y=>Y.portrait);const ut=rt.get("work");if(!ut)return-1;const q=Y=>(Y==null?void 0:Y.imageUrl.split("/").pop())===ut,ot=Number(rt.get("item"));return q(o[ot])?ot:o.findIndex(q)},[o]),[j,w]=nn.useState(Math.max(0,O)),C=nn.useRef(!1),k=nn.useRef(null),lt=nn.useRef(null),dt=nn.useRef(p);return nn.useEffect(()=>{dt.current=p},[p]),nn.useEffect(()=>{var Li,Tr;if(!D){O>=0&&((Tr=(Li=G.current)==null?void 0:Li.querySelectorAll("[data-work]")[O])==null||Tr.scrollIntoView({block:"nearest",inline:"center"}));return}const rt=lt.current,ut=G.current;if(!rt||!ut||x.length===0)return;let q;try{q=new jR({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{queueMicrotask(()=>L(!0));return}q.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),q.setClearColor(0,0),q.toneMapping=Oa,rt.appendChild(q.domElement);const ot=new eT,Y=new Ni(42,1,.1,100);Y.position.set(0,0,8.2);const Mt=new Ml;ot.add(Mt);const Tt=QR(q,Y,Mt),Xt=new yo(Rl,Tl,32,20),ue=new nT(new Uint8Array([0,0,0,0]),1,1);ue.needsUpdate=!0;const De=Math.min(4,q.capabilities.getMaxAnisotropy()),I=[ue];let ft=!1;const $=new Map,at=new Map,bt=(pt,Vt,Jt)=>{if(at.has(Jt)){pt.uniforms.uTexture.value=at.get(Jt),pt.uniforms.uHasTexture.value=1;const X=pt.uniforms.uTexture.value.userData.bounds;pt.uniforms.uBounds.value=X,pt.uniforms.uTexAspect.value=Vt.naturalWidth*X.z/(Vt.naturalHeight*X.w);return}$.has(Jt)||$.set(Jt,ix(Vt));const le=new Un(Vt);le.colorSpace=Na,le.premultiplyAlpha=!0,le.minFilter=Sr,le.magFilter=vi,le.anisotropy=De,le.needsUpdate=!0,le.userData.bounds=pt.uniforms.uPlaneAspect.value<1?new sn(...rx(Vt)):new sn(0,0,1,1),pt.uniforms.uBounds.value=le.userData.bounds,at.set(Jt,le),I.push(le);const on=Vt.naturalWidth||Vt.width,b=Vt.naturalHeight||Vt.height;on&&b&&(pt.uniforms.uTexAspect.value=on*le.userData.bounds.z/(b*le.userData.bounds.w)),pt.uniforms.uTexture.value=le,pt.uniforms.uHasTexture.value=1},Ot=new Map,At=x.some(pt=>pt.video||pt.portrait);At&&(Qr=0);const St=x.map((pt,Vt)=>{const Jt=new ca({vertexShader:fC,fragmentShader:dC,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:oa,uniforms:{uTexture:{value:ue},uHasTexture:{value:0},uBounds:{value:new sn(0,0,1,1)},uNextBounds:{value:new sn(0,0,1,1)},uNext:{value:ue},uNextAspect:{value:wc},uMix:{value:0},uTexAspect:{value:wc},uPlaneAspect:{value:pt.portrait?pt.aspect:wc},uCurve:{value:.24},uAxis:{value:0},uVelocity:{value:0},uBendDir:{value:1},uOpacity:{value:0},uBrightness:{value:1},uBlur:{value:0},uCornerRadius:{value:pt.portrait?v*pt.aspect:v}}}),le=new Wi(Xt,Jt),on=zc.get(pt.imageUrl);if(pt.video){let b=Ot.get(pt.imageUrl);if(!b){const X=document.createElement("video");X.muted=X.playsInline=!0,X.loop=!1,X.preload=Vt>0&&pt.cover?"none":"auto";const Q=new sT(X);I.push(Q),b={v:X,texture:Q,cards:[]},Ot.set(pt.imageUrl,b);const et=mt=>{if(!(ft||b.cover)){$.set(pt.imageUrl,ix(mt)),b.cover=new Un(mt),b.cover.premultiplyAlpha=!0,b.cover.needsUpdate=!0,I.push(b.cover),b.aspect=mt.width/mt.height;for(const Ct of b.cards)Ct.userData.ready=!0,Ct!==Yt&&gn(Ct)}},F=()=>{if(ft||b.cover||!X.videoWidth)return;const mt=document.createElement("canvas");mt.width=X.videoWidth,mt.height=X.videoHeight,mt.getContext("2d").drawImage(X,0,0),et(mt)};if(pt.cover){const mt=new Image;mt.onload=()=>et(mt),mt.onerror=()=>X.readyState>=2?F():X.addEventListener("loadeddata",F,{once:!0}),mt.src=pt.cover}else X.addEventListener("loadeddata",F,{once:!0});X.src=pt.imageUrl}b.cards.push(le),le.userData={index:Vt,reveal:0,ready:!1,entry:b}}else on?(bt(Jt,on,pt.imageUrl),le.userData={index:Vt,reveal:1,ready:!0}):(le.userData={index:Vt,reveal:0,ready:!1},hC(pt.imageUrl).then(b=>{ft||!b||(bt(Jt,b,pt.imageUrl),le.userData.ready=!0)}));return Mt.add(le),le}),Ht=y,z=new fT,ze=k.current,ce=new ct,Kt=new ke(99,99);O>=0&&(Qr=O,C.current=!0);let Pt=!1;At&&(n==null?void 0:n.current.startIndex)!=null&&(Qr=n.current.startIndex,delete n.current.startIndex,Pt=Qr>0,C.current=Pt);const te=.115,J={progress:_?0:Qr-(Pt?.885:O>=0?te:0),target:_?0:Qr,velocity:0,autoResumeAt:0,dragging:!1,dragMoved:!1,pointerId:null,lastX:0,lastY:0,mouseX:0,mouseY:0,camX:0,camY:0,hoveredIndex:-1,inView:!0,disposed:!1,lastScrollY:window.scrollY},de=()=>{const pt=Math.max(1,rt.clientWidth),Vt=Math.max(1,rt.clientHeight);q.setSize(pt,Vt,!1),Y.aspect=pt/Vt,Y.position.z=Math.max(8.2,6.22/Y.aspect),Y.updateProjectionMatrix()};de();const qe=new ResizeObserver(de);qe.observe(rt);const We=new IntersectionObserver(pt=>{J.inView=pt.some(Vt=>Vt.isIntersecting)},{threshold:.02});We.observe(ut);const U=(pt=2400)=>{J.autoResumeAt=performance.now()+pt},T=pt=>{ee!=null&&ee.swap||(J.target=Math.round(J.target)+pt,U(2600))},nt=(pt,Vt)=>{const Jt=rt.getBoundingClientRect();if(Jt.width<=0||Jt.height<=0)return-1;Kt.x=(pt-Jt.left)/Jt.width*2-1,Kt.y=-((Vt-Jt.top)/Jt.height)*2+1,z.setFromCamera(Kt,Y);const on=z.intersectObjects(St,!1).find(b=>b.object.material.uniforms.uOpacity.value>.035);return on?on.object.userData.index:-1},gt=pt=>{if(!(ee!=null&&ee.swap)&&!(pt.button!==0&&pt.pointerType==="mouse")){J.dragging=!0,J.dragMoved=!1,J.pointerId=pt.pointerId,J.lastX=pt.clientX,J.lastY=pt.clientY,S(!0),U(3600);try{rt.setPointerCapture(pt.pointerId)}catch{}}},Et=pt=>{const Vt=rt.getBoundingClientRect();if(Vt.width>0&&Vt.height>0&&(J.mouseX=((pt.clientX-Vt.left)/Vt.width-.5)*2,J.mouseY=((pt.clientY-Vt.top)/Vt.height-.5)*2),J.dragging&&J.pointerId===pt.pointerId){const Jt=pt.clientX-J.lastX,le=pt.clientY-J.lastY;J.lastX=pt.clientX,J.lastY=pt.clientY,Math.abs(Jt)+Math.abs(le)>3&&(J.dragMoved=!0);const b=x[yt(Math.round(J.progress))].portrait?-le*.0055+Jt*.002:-Jt*.0052+le*.0024;J.target+=b,U(3200);return}pt.pointerType==="mouse"&&(J.hoveredIndex=nt(pt.clientX,pt.clientY))},ht=pt=>{var Jt;if(!J.dragging||J.pointerId!==pt.pointerId)return;const Vt=J.dragMoved;J.dragging=!1,J.pointerId=null,S(!1);try{rt.releasePointerCapture(pt.pointerId)}catch{}if(!Vt){const le=nt(pt.clientX,pt.clientY);if(le>=0){const on=Dc((x[le].workIndex??le)-J.progress,Ht);Math.abs(on)>.28?(A>=0?(Jt=B.current)==null||Jt.call(B,x[le].workIndex):J.target=J.progress+on,U(2600)):typeof dt.current=="function"&&dt.current(x[le],le)}}},kt=()=>{Kt.set(99,99),J.mouseX=0,J.mouseY=0,J.hoveredIndex=-1},Dt=pt=>{if(At){const Vt=Math.abs(pt.deltaY)>Math.abs(pt.deltaX)?pt.deltaY:pt.deltaX;performance.now()>=oi&&Math.abs(Vt)>2&&T(Math.sign(Vt)),oi=performance.now()+180;return}Math.abs(pt.deltaX)>Math.abs(pt.deltaY)&&Math.abs(pt.deltaX)>3&&(pt.preventDefault(),J.target+=pt.deltaX*.0038,U(2200))},Qt=()=>{const pt=window.scrollY,Vt=pt-J.lastScrollY;J.lastScrollY=pt,J.inView&&!J.dragging&&Math.abs(Vt)<220&&(J.target+=Vt*.0022)},ie=pt=>{var Vt,Jt;!J.inView||document.querySelector("dialog[open]")||(Jt=(Vt=pt.target)==null?void 0:Vt.closest)!=null&&Jt.call(Vt,"input, textarea, select, [contenteditable]")||(pt.key==="ArrowRight"||pt.key==="ArrowDown"?T(1):(pt.key==="ArrowLeft"||pt.key==="ArrowUp")&&T(-1))};_||(rt.addEventListener("pointerdown",gt),rt.addEventListener("pointermove",Et),rt.addEventListener("pointerup",ht),rt.addEventListener("pointercancel",ht),rt.addEventListener("pointerleave",kt),rt.addEventListener("wheel",Dt,{passive:!1}),window.addEventListener("scroll",Qt,{passive:!0}),window.addEventListener("keydown",ie));let Rt=0,Bt=performance.now();const ae=n==null?void 0:n.current;let jt=(ae==null?void 0:ae.settings)||MM,zt=0,he=C.current?1:0,H=null,wt=-1,Nt=null,qt=null;const yt=pt=>(pt%Ht+Ht)%Ht,xt=new ct,Zt=pt=>{Y.position.x=J.camX,Y.position.y=J.camY,Y.lookAt(0,0,-.45);const{light:Vt,blur:Jt,size:le,opacity:on=a0.opacity}=(a==null?void 0:a.current)||a0;Vt!==qt&&(ut.style.setProperty("--light-strength",Vt/100),qt=Vt);const b=le/100,X=1-ai.smoothstep(Y.aspect,.78,1.05),Q=Math.round(J.progress),et=yt(Q),F=ee!=null&&ee.swap?ee:null,mt=F?F.from:J.progress,Ct=yt(Math.round(mt)),Lt=!!x[Ct].portrait,Ut=Lt?-1:1,Gt=(F==null?void 0:F.mix)??0,$t=Lt?1-Gt:Gt,se=$t*Math.PI/2,ve=Math.cos(se),Be=Math.sin(se);xt.set(-Be,ve,0);const tn=Math.min(1.6,Math.abs(J.velocity)),Ve=Ct-(Lt?A:0),Oe=Lt?0:A,re=Lt?A:Ht-A,Fe=Ut*(Math.round(mt)-mt);let _e=Fe;if(F){const ge=F.elapsed/F.duration,Pe=s*F.duration*ge*(1-ge)*(Lt?1-ge:-ge);_e=ai.lerp(Fe,-Ut*te,Gt)*(1-.78*Math.sin(Math.PI*Gt))+Pe}for(let ge=0;ge<St.length;ge+=1){const Pe=St[ge],Te=Pe.material.uniforms;if(Pe.userData.ready&&Pe.userData.reveal<1&&(Pe.userData.reveal=pt>0?Math.min(1,Pe.userData.reveal+pt*5.2):1),!!x[ge].portrait!==Lt){Te.uOpacity.value=0;continue}const ln=A<0?Dc(ge-Ct,Ht):Dc(x[ge].offset-Ve,x[ge].cycle),cn=Ut*ln+_e+Ut*zt,Fa=F?Oe+((yt(F.slot)-Oe-ln)%re+re)%re:ge,Hn=St[Fa].material.uniforms;Te.uMix.value=F&&Hn.uHasTexture.value?ai.smoothstep(Gt,.1,.9):0,Te.uNext.value=Hn.uTexture.value,Te.uNextAspect.value=Hn.uTexAspect.value,Te.uNextBounds.value=Hn.uBounds.value;const Bl=Math.abs(cn),Ae=cn*h,Oi=Math.exp(-(cn*cn)*.9),os=cn*d+Math.sign(cn)*(1-Oi)*.24,Ha=ai.smoothstep(Bl,.22,3.05),Pi=X*Math.max(0,b-1)*3.4*Oi**6,kn=ai.lerp(u,3.38+X*.69,$t),Eo=Math.sin(Ae)*kn*(1-Pi),Fl=os*(1+$t*(.48-X*.54)),To=ve*Eo+Be*Fl-J.camX*.13*Oi,Hl=Be*Eo-ve*Fl-J.camY*.13*Oi,Vl=Math.cos(Ae)*f-f;Pe.position.set(To,Hl,Vl),Pe.quaternion.setFromAxisAngle(xt,Ae*.96),Pe.rotateX(cn*.04*(1-$t)),Pe.rotateZ(-Math.sin(Ae)*.09-J.velocity*.025);const Jn=J.hoveredIndex===ge?.04:0,ls=.71+.6*Oi**1.5+1.31*(b-1)*Oi**4+Jn*.5,bo=Lt?Te:Hn,us=bo.uHasTexture.value?bo.uTexAspect.value:.75,fa=Math.min(2.27+X*.92,(2.36-X*.12)/us),cs=ai.lerp(Rl,fa*us,$t),fs=ai.lerp(Tl,fa,$t);Pe.scale.set(ls*cs/Rl,ls*fs/Tl,1),Te.uPlaneAspect.value=cs/fs,Te.uCornerRadius.value=v*Math.min(1,cs/fs);const Va=Pe.userData.ready?Pe.userData.reveal:0,Xc=1-ai.smoothstep(Bl,4.1,5.5),Gl=ai.lerp(1,on/100,Ha),Xl=Xc*Va*he*Gl,Ao=.89+.11*Oi-.16*Ha,kc=.14+(1-Oi)*.34,qc=Math.max(0,tn-.35)*.008;Pe.userData.defocus=Jt/100*Ha,Te.uAxis.value=$t,Te.uCurve.value=kc,Te.uVelocity.value=J.velocity,Te.uBendDir.value=Math.sign(Math.sin(Ae)||1),Te.uOpacity.value=Xl,Te.uBrightness.value=Ao,Te.uBlur.value=Math.min(.018,qc),Pe.renderOrder=Math.round((Vl+10)*100)}Jt>0?Tt.render(St):q.render(ot,Y);const un=St[et],Nn=et%o.length;Nn!==wt&&(wt=Nn,w(Nn));const Re=$.get(x[et].imageUrl);Re&&Re!==Nt&&(ut.style.setProperty("--cover-light",Re),Nt=Re);let yi=!1;if(C.current&&!J.dragging&&Math.abs(Kt.x)<=1&&(At?Yt===un:Math.abs(Q-J.progress)<.32)&&(z.setFromCamera(Kt,Y),yi=z.intersectObject(un,!1).length>0),yi){const ge=ai.clamp(J.velocity,-1.6,1.6);ce.set(-ge*.04,-Tl/2+ge*.12*(1-$t),-un.material.uniforms.uCurve.value*$t*$t).applyMatrix4(un.matrixWorld).project(Y);const Pe=ze.lastElementChild;Pe.textContent!==x[et].title&&(Pe.textContent=x[et].title);const Te=ze.offsetWidth/2+8;ze.style.left=ai.clamp((1+ce.x)*rt.clientWidth/2,Te,rt.clientWidth-Te)+"px",ze.style.top=(1-ce.y)*rt.clientHeight/2+"px"}ze.dataset.visible=String(yi)};let Yt=null,Ie=null,Me=!1,ee=null,dn=0;function gn(pt){const{entry:Vt}=pt.userData,Jt=pt.material.uniforms;Jt.uTexture.value=Vt.cover||ue,Jt.uTexAspect.value=Vt.aspect||wc,Jt.uHasTexture.value=Vt.cover?1:0}const si=document.createElement("canvas");si.width=si.height=12;const Ba=si.getContext("2d",{willReadFrequently:!0});function ss(pt){const{v:Vt,texture:Jt,cover:le}=pt.userData.entry,on=pt.material.uniforms;!pt.userData.videoReady||on.uTexture.value===Jt||Vt.readyState<2||le&&Vt.currentTime<Math.min(.6,Vt.duration/2)&&(Ba.drawImage(Vt,0,0,12,12),!Ba.getImageData(0,0,12,12).data.some((X,Q)=>Q%4!==3&&X>12))||(on.uTexture.value=Jt,on.uHasTexture.value=1,on.uTexAspect.value=Vt.videoWidth/Vt.videoHeight,pt.userData.ready=!0)}function Qn(pt){if(Yt===pt)return;if(Yt!=null&&Yt.userData.entry){const{v:Jt}=Yt.userData.entry;Jt.pause(),Yt.userData.videoReady=!1,Jt.ended?Ie=Yt:(Jt.currentTime=0,gn(Yt))}if(Ie&&pt&&(gn(Ie),Ie.userData.entry.v.currentTime=0,Ie=null),Yt=pt,Me=!1,!(pt!=null&&pt.userData.entry))return;const{v:Vt}=pt.userData.entry;Vt.play().then(()=>{var Jt;if(!(ft||Yt!==pt)){{const le=(Jt=St[(pt.userData.index+1)%Ht].userData.entry)==null?void 0:Jt.v;(le==null?void 0:le.preload)==="none"&&(le.preload="auto")}pt.userData.videoReady=!0}}).catch(()=>{Yt===pt&&(Me=!0,gn(pt))})}let oi=0,Si=0,Fn=0;ae&&(ae.replay=()=>{jt=ae.settings,Qn(null),ee=null,C.current=!1,H=null,Si=Fn=oi=0,J.progress=J.target=J.velocity=J.autoResumeAt=0,J.camX=J.camY=0,kt()}),B.current=pt=>{const Vt=Math.round(J.progress),Jt=yt(Vt),le=A>=0&&!!x[pt].portrait==!!x[Jt].portrait?pt-Jt:Dc(pt-Vt,o.length);!le&&C.current&&Math.round(J.target)===Vt||(C.current=!0,zt=0,he=1,ee=null,J.target=Vt+le,U())};const ji=pt=>{var X;if(J.disposed)return;Rt=requestAnimationFrame(ji);const Vt=Math.max(0,(pt-Bt)/1e3),Jt=Math.min(.05,Math.max(.001,Vt));if(Bt=pt,!J.inView||document.hidden){Yt!=null&&Yt.userData.entry&&Qn(null);return}if(!C.current){if(Fn+=Jt,!St[0].userData.ready&&Fn<1.5)return;Si+=Jt;const Q=EM(jt),et=Math.max(0,Q-Si);C.current=et<=Jt/2;const F=At?te:0;if(H===null){const Ct=(X=St[0].userData.entry)==null?void 0:X.v.duration;H=x[0].video?2*te*1.45/Math.max(.5,Ct||4):s}const mt=jt.turns*2*Math.PI/h;if(zt=F+mC(mt,Q,et,H),he=jt.fade?ai.smoothstep(Si,0,jt.fade):1,C.current&&(he=1),!C.current){Zt(Jt);return}J.progress-=F,zt=0,At||(J.target=J.progress+H/5.33)}const le=J.progress;if(At)if(J.dragging){if(ee=null,J.dragMoved){Qn(null);const Q=Math.round(J.progress),et=Q+Math.sign(J.target-Q),F=!!x[yt(Q)].portrait!=!!x[yt(et)].portrait,mt=Q+Math.sign(et-Q)*te,Ct=F&&Math.abs(J.target-Q)>te?mt:J.target;J.progress+=(Ct-J.progress)*(1-Math.pow(.78,Jt*60))}}else{const Q=Math.round(J.target);J.target=Q;const et=St[(Q%Ht+Ht)%Ht];if(Yt!==et){if(Qn(null),(ee==null?void 0:ee.slot)===Q||Math.abs(Q-J.progress)>te+.001){if((ee==null?void 0:ee.slot)!==Q){const mt=J.progress,Ct=!!x[yt(Q)].portrait,Lt=!!x[yt(Math.round(mt))].portrait!==Ct;ee={slot:Q,from:mt,elapsed:0,mix:0,swap:Lt,wait:0,duration:Lt?1.86:Ct?1.12:.85}}ee.swap&&(!et.userData.ready||!St[yt(Math.round(ee.from))].userData.ready)&&ee.wait<1.5?ee.wait+=Jt:ee.elapsed+=Jt;const F=Math.min(1,ee.elapsed/ee.duration);if(ee.mix=F*F*(3-2*F),ee.swap)J.progress=ee.mix<.5?ee.from:Q-te;else{const mt=et.userData.entry?0:s*ee.duration;J.progress=ai.lerp(ee.from,Q-te,ee.mix)-mt*F*F*(1-F)}F===1&&(ee=null)}else ee=null;ee||(dn=J.progress,Qn(et))}if(Yt&&!Yt.userData.entry){const F=yt(Q+1);J.progress+=s*Math.min(Vt,.12);const mt=!!x[F].portrait!=!!x[yt(Q)].portrait,Ct=St[F].userData.entry,Lt=mt?te:Ct?1-te:.5;J.progress>=Q+Lt&&(J.target=Q+1,mt||(dn=J.progress,Qn(St[F])))}else if(Yt){ss(Yt);const{v:F}=Yt.userData.entry,mt=F.duration>0?Math.min(1,F.currentTime/F.duration):0,Ct=mt+.45*Math.sin(2*Math.PI*mt)/(2*Math.PI);J.progress=ai.lerp(dn,Q+te,Ct),(F.ended||F.error||Me)&&(J.target=Q+1)}}else{if(!J.dragging&&pt>=J.autoResumeAt&&s>0){const et=J.hoveredIndex>=0?s*.36:s;J.target+=Jt*et}const Q=J.dragging?.22:.085;J.progress+=(J.target-J.progress)*(1-Math.pow(1-Q,Jt*60))}const on=ee!=null&&ee.swap?0:(J.progress-le)/Jt;J.velocity+=(on-J.velocity)*.16;const b=1-Math.exp(-4.2*Jt);J.camX+=(J.mouseX*.65-J.camX)*b,J.camY+=(-J.mouseY*.39-J.camY)*b,Zt(Jt)};return Zt(0),Rt=requestAnimationFrame(ji),()=>{B.current=null,ae&&(ae.replay=null),ft=!0,Yt=null,Ot.forEach(({v:pt})=>{pt.pause(),pt.removeAttribute("src"),pt.load()}),J.disposed=!0,_||(Qr=J.progress),cancelAnimationFrame(Rt),qe.disconnect(),We.disconnect(),_||(rt.removeEventListener("pointerdown",gt),rt.removeEventListener("pointermove",Et),rt.removeEventListener("pointerup",ht),rt.removeEventListener("pointercancel",ht),rt.removeEventListener("pointerleave",kt),rt.removeEventListener("wheel",Dt),window.removeEventListener("scroll",Qt),window.removeEventListener("keydown",ie)),Tt.dispose(),Xt.dispose(),St.forEach(pt=>pt.material.dispose()),I.forEach(pt=>pt.dispose()),q.dispose(),q.domElement.remove()}},[a,n,x,y,A,O,D,s,u,f,d,h,v,_]),me.jsxs("div",{ref:G,className:Ua.stage,"aria-label":"3D 螺旋作品展示",children:[me.jsx(tC,{works:o,current:D?j%o.length:null,select:rt=>{var ut,q;D?(ut=B.current)==null||ut.call(B,rt):(q=G.current.querySelectorAll("[data-work]")[rt])==null||q.scrollIntoView({block:"nearest",inline:"center"})}}),D?me.jsxs(me.Fragment,{children:[me.jsx("div",{className:Ua.light,"aria-hidden":"true"}),me.jsx(cC,{works:o,current:j%o.length,select:rt=>{var ut;return(ut=B.current)==null?void 0:ut.call(B,rt)}}),me.jsx("div",{ref:lt,className:Ua.canvasHost,"data-dragging":M}),me.jsxs("div",{ref:k,className:Ua.badge,children:[me.jsx("span",{children:me.jsx("img",{src:"./banner-arrow.svg",alt:""})}),me.jsx("strong",{})]}),m?me.jsx("div",{className:Ua.bottomFade,"aria-hidden":"true"}):null]}):me.jsx("div",{className:Ua.fallbackStrip,children:o.map(rt=>me.jsx("div",{"data-work":"",className:Ua.fallbackCard,style:rt.portrait?{background:"transparent",border:"none",aspectRatio:rt.aspect,flexBasis:"min(68vw,"+rt.aspect*62+"svh)"}:void 0,children:rt.video?me.jsx("video",{src:rt.imageUrl,poster:rt.cover,preload:"none",controls:!0,muted:!0,playsInline:!0,style:{width:"100%"}}):me.jsx("img",{onLoad:rt.portrait?TM:void 0,src:rt.imageUrl,alt:rt.title||"",loading:"lazy",decoding:"async"})},rt.id))})]})}const xC=[{id:"work-0",title:"嫁金钗 联名Banner",menuTitle:"Jia Jin Chai Collab Banner",imageUrl:"./media/jiajinchai.mp4",video:!0,cover:"./media/jiajinchai.jpg"},{id:"work-1",title:"NCT WISH 联名Banner",menuTitle:"NCT WISH Collab Banner",imageUrl:"./media/nct.mp4",video:!0,cover:"./media/nct.png"},{id:"work-2",title:"AND2BLE 联名Banner",menuTitle:"AND2BLE Collab Banner",imageUrl:"./media/and2ble.mp4",video:!0,cover:"./media/and2ble.png"},{id:"work-3",title:"H2H 联名Banner",menuTitle:"H2H Collab Banner",imageUrl:"./media/h2h.mp4",video:!0,cover:"./media/h2h.png"},{id:"work-4",title:"泡泡玛特 联名Banner",menuTitle:"POP MART Collab Banner",imageUrl:"./media/popmart.mp4",video:!0,cover:"./media/d0af68e16c32e8c085a35b0527fef78d3546aefc.png"},{id:"work-5",title:"多邻国 · 活动海报",menuTitle:"多邻国 · 活动海报",imageUrl:"./media/25ea09ded43f2162755782bf4c4e23475de4df88.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-6",title:"剪映 · 活动海报",menuTitle:"剪映 · 活动海报",imageUrl:"./media/ea4407e662da0f772aa2734f7b91e4c53be4703e.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-7",title:"瑞幸咖啡 · 活动海报",menuTitle:"瑞幸咖啡 · 活动海报",imageUrl:"./media/eac3648e7f09d62be4053ffa15701c3ab6ccb478.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-8",title:"淘宝 · 活动海报",menuTitle:"淘宝 · 活动海报",imageUrl:"./media/8bce99ad64f6161d072af93141d6623e1751db9c.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-9",title:"卫龙 · 活动海报",menuTitle:"卫龙 · 活动海报",imageUrl:"./media/52faa81db316cd6a737624f1c00d8becae243ba7.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-10",title:"闲鱼 · 活动海报",menuTitle:"闲鱼 · 活动海报",imageUrl:"./media/3cb2ce6772e7861e6da731bcbb5fe4ec40c141e1.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-11",title:"Keep · 活动海报",menuTitle:"Keep · 活动海报",imageUrl:"./media/9e9e251a725f7b05288d4ad121c1bbb4c11b883d.png",video:!1,portrait:!0,aspect:.7692307692307693}],SC={light:5,blur:0,opacity:80,size:100},yC={turns:.2,speed:.95,fade:2.2};function MC(){const o=nn.useRef(null);o.current||(o.current=SC);const n=nn.useRef(null);n.current||(n.current={settings:yC});const[a,s]=nn.useState(xC),[u,f]=nn.useState(()=>"dark");return nn.useEffect(()=>{document.documentElement.dataset.theme=u},[u]),me.jsxs("main",{className:"hero-shell",children:[!1,a&&me.jsx(_C,{appearance:o,entrance:n,items:a.length?a:zx}),me.jsx("button",{type:"button",className:"theme-toggle","aria-label":u==="dark"?"切换纯白底":"切换纯黑底",title:u==="dark"?"切换纯白底":"切换纯黑底",onClick:()=>f(d=>d==="dark"?"light":"dark"),children:me.jsxs("svg",{width:"19",height:"19",viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:[me.jsx("circle",{cx:"10",cy:"10",r:"8",stroke:"currentColor",strokeWidth:"1.4"}),me.jsx("path",{d:"M10 2a8 8 0 1 0 0 16Z",fill:"currentColor"})]})})]})}yM.createRoot(document.getElementById("root")).render(me.jsx(nn.StrictMode,{children:me.jsx(MC,{})}));
