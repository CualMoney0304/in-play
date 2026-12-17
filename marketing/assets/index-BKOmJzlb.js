(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var hh={exports:{}},gl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var j_;function pM(){if(j_)return gl;j_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return gl.Fragment=n,gl.jsx=a,gl.jsxs=a,gl}var Z_;function mM(){return Z_||(Z_=1,hh.exports=pM()),hh.exports}var ge=mM(),ph={exports:{}},me={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K_;function gM(){if(K_)return me;K_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),y=Symbol.iterator;function b(I){return I===null||typeof I!="object"?null:(I=y&&I[y]||I["@@iterator"],typeof I=="function"?I:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function z(I,ct,$){this.props=I,this.context=ct,this.refs=S,this.updater=$||R}z.prototype.isReactComponent={},z.prototype.setState=function(I,ct){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ct,"setState")},z.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function O(){}O.prototype=z.prototype;function D(I,ct,$){this.props=I,this.context=ct,this.refs=S,this.updater=$||R}var B=D.prototype=new O;B.constructor=D,M(B,z.prototype),B.isPureReactComponent=!0;var F=Array.isArray;function L(){}var Y={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function C(I,ct,$){var rt=$.ref;return{$$typeof:o,type:I,key:ct,ref:rt!==void 0?rt:null,props:$}}function H(I,ct){return C(I.type,ct,I.props)}function lt(I){return typeof I=="object"&&I!==null&&I.$$typeof===o}function dt(I){var ct={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function($){return ct[$]})}var St=/\/+/g;function J(I,ct){return typeof I=="object"&&I!==null&&I.key!=null?dt(""+I.key):ct.toString(36)}function k(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(L,L):(I.status="pending",I.then(function(ct){I.status==="pending"&&(I.status="fulfilled",I.value=ct)},function(ct){I.status==="pending"&&(I.status="rejected",I.reason=ct)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function nt(I,ct,$,rt,bt){var zt=typeof I;(zt==="undefined"||zt==="boolean")&&(I=null);var Dt=!1;if(I===null)Dt=!0;else switch(zt){case"bigint":case"string":case"number":Dt=!0;break;case"object":switch(I.$$typeof){case o:case n:Dt=!0;break;case _:return Dt=I._init,nt(Dt(I._payload),ct,$,rt,bt)}}if(Dt)return bt=bt(I),Dt=rt===""?"."+J(I,0):rt,F(bt)?($="",Dt!=null&&($=Dt.replace(St,"$&/")+"/"),nt(bt,ct,$,"",function(P){return P})):bt!=null&&(lt(bt)&&(bt=H(bt,$+(bt.key==null||I&&I.key===bt.key?"":(""+bt.key).replace(St,"$&/")+"/")+Dt)),ct.push(bt)),1;Dt=0;var Et=rt===""?".":rt+":";if(F(I))for(var Ht=0;Ht<I.length;Ht++)rt=I[Ht],zt=Et+J(rt,Ht),Dt+=nt(rt,ct,$,zt,bt);else if(Ht=b(I),typeof Ht=="function")for(I=Ht.call(I),Ht=0;!(rt=I.next()).done;)rt=rt.value,zt=Et+J(rt,Ht++),Dt+=nt(rt,ct,$,zt,bt);else if(zt==="object"){if(typeof I.then=="function")return nt(k(I),ct,$,rt,bt);throw ct=String(I),Error("Objects are not valid as a React child (found: "+(ct==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ct)+"). If you meant to render a collection of children, use an array instead.")}return Dt}function K(I,ct,$){if(I==null)return I;var rt=[],bt=0;return nt(I,rt,"","",function(zt){return ct.call($,zt,bt++)}),rt}function vt(I){if(I._status===-1){var ct=I._result,$=ct();$.then(function(rt){(I._status===0||I._status===-1)&&(I._status=1,I._result=rt,$.status===void 0&&($.status="fulfilled",$.value=rt))},function(rt){(I._status===0||I._status===-1)&&(I._status=2,I._result=rt,$.status===void 0&&($.status="rejected",$.reason=rt))}),I._status===-1&&(I._status=0,I._result=$)}if(I._status===1)return I._result.default;throw I._result}var Tt=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ct=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(ct))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)};function qt(I){var ct=Y.T,$={};$.types=ct!==null?ct.types:null,Y.T=$;try{var rt=I(),bt=Y.S;bt!==null&&bt($,rt),typeof rt=="object"&&rt!==null&&typeof rt.then=="function"&&rt.then(L,Tt)}catch(zt){Tt(zt)}finally{ct!==null&&$.types!==null&&(ct.types=$.types),Y.T=ct}}function fe(I){var ct=Y.T;if(ct!==null){var $=ct.types;$===null?ct.types=[I]:$.indexOf(I)===-1&&$.push(I)}else qt(fe.bind(null,I))}var Te={map:K,forEach:function(I,ct,$){K(I,function(){ct.apply(this,arguments)},$)},count:function(I){var ct=0;return K(I,function(){ct++}),ct},toArray:function(I){return K(I,function(ct){return ct})||[]},only:function(I){if(!lt(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return me.Activity=p,me.Children=Te,me.Component=z,me.Fragment=a,me.Profiler=u,me.PureComponent=D,me.StrictMode=s,me.Suspense=v,me.ViewTransition=x,me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Y,me.__COMPILER_RUNTIME={__proto__:null,c:function(I){return Y.H.useMemoCache(I)}},me.addTransitionType=fe,me.cache=function(I){return function(){return I.apply(null,arguments)}},me.cacheSignal=function(){return null},me.cloneElement=function(I,ct,$){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var rt=M({},I.props),bt=I.key;if(ct!=null)for(zt in ct.key!==void 0&&(bt=""+ct.key),ct)!w.call(ct,zt)||zt==="key"||zt==="__self"||zt==="__source"||zt==="ref"&&ct.ref===void 0||(rt[zt]=ct[zt]);var zt=arguments.length-2;if(zt===1)rt.children=$;else if(1<zt){for(var Dt=Array(zt),Et=0;Et<zt;Et++)Dt[Et]=arguments[Et+2];rt.children=Dt}return C(I.type,bt,rt)},me.createContext=function(I){return I={$$typeof:d,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:f,_context:I},I},me.createElement=function(I,ct,$){var rt,bt={},zt=null;if(ct!=null)for(rt in ct.key!==void 0&&(zt=""+ct.key),ct)w.call(ct,rt)&&rt!=="key"&&rt!=="__self"&&rt!=="__source"&&(bt[rt]=ct[rt]);var Dt=arguments.length-2;if(Dt===1)bt.children=$;else if(1<Dt){for(var Et=Array(Dt),Ht=0;Ht<Dt;Ht++)Et[Ht]=arguments[Ht+2];bt.children=Et}if(I&&I.defaultProps)for(rt in Dt=I.defaultProps,Dt)bt[rt]===void 0&&(bt[rt]=Dt[rt]);return C(I,zt,bt)},me.createRef=function(){return{current:null}},me.forwardRef=function(I){return{$$typeof:h,render:I}},me.isValidElement=lt,me.lazy=function(I){return{$$typeof:_,_payload:{_status:-1,_result:I},_init:vt}},me.memo=function(I,ct){return{$$typeof:m,type:I,compare:ct===void 0?null:ct}},me.startTransition=qt,me.unstable_useCacheRefresh=function(){return Y.H.useCacheRefresh()},me.use=function(I){return Y.H.use(I)},me.useActionState=function(I,ct,$){return Y.H.useActionState(I,ct,$)},me.useCallback=function(I,ct){return Y.H.useCallback(I,ct)},me.useContext=function(I){return Y.H.useContext(I)},me.useDebugValue=function(){},me.useDeferredValue=function(I,ct){return Y.H.useDeferredValue(I,ct)},me.useEffect=function(I,ct){return Y.H.useEffect(I,ct)},me.useEffectEvent=function(I){return Y.H.useEffectEvent(I)},me.useId=function(){return Y.H.useId()},me.useImperativeHandle=function(I,ct,$){return Y.H.useImperativeHandle(I,ct,$)},me.useInsertionEffect=function(I,ct){return Y.H.useInsertionEffect(I,ct)},me.useLayoutEffect=function(I,ct){return Y.H.useLayoutEffect(I,ct)},me.useMemo=function(I,ct){return Y.H.useMemo(I,ct)},me.useOptimistic=function(I,ct){return Y.H.useOptimistic(I,ct)},me.useReducer=function(I,ct,$){return Y.H.useReducer(I,ct,$)},me.useRef=function(I){return Y.H.useRef(I)},me.useState=function(I){return Y.H.useState(I)},me.useSyncExternalStore=function(I,ct,$){return Y.H.useSyncExternalStore(I,ct,$)},me.useTransition=function(){return Y.H.useTransition()},me.version="19.3.1",me}var Q_;function Bp(){return Q_||(Q_=1,ph.exports=gM()),ph.exports}var en=Bp(),mh={exports:{}},vl={},gh={exports:{}},vh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var J_;function vM(){return J_||(J_=1,(function(o){function n(k,nt){var K=k.length;k.push(nt);t:for(;0<K;){var vt=K-1>>>1,Tt=k[vt];if(0<u(Tt,nt))k[vt]=nt,k[K]=Tt,K=vt;else break t}}function a(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var nt=k[0],K=k.pop();if(K!==nt){k[0]=K;t:for(var vt=0,Tt=k.length,qt=Tt>>>1;vt<qt;){var fe=2*(vt+1)-1,Te=k[fe],I=fe+1,ct=k[I];if(0>u(Te,K))I<Tt&&0>u(ct,Te)?(k[vt]=ct,k[I]=K,vt=I):(k[vt]=Te,k[fe]=K,vt=fe);else if(I<Tt&&0>u(ct,K))k[vt]=ct,k[I]=K,vt=I;else break t}}return nt}function u(k,nt){var K=k.sortIndex-nt.sortIndex;return K!==0?K:k.id-nt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var v=[],m=[],_=1,p=null,x=3,y=!1,b=!1,R=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function D(k){for(var nt=a(m);nt!==null;){if(nt.callback===null)s(m);else if(nt.startTime<=k)s(m),nt.sortIndex=nt.expirationTime,n(v,nt);else break;nt=a(m)}}function B(k){if(R=!1,D(k),!b)if(a(v)!==null)b=!0,F||(F=!0,lt());else{var nt=a(m);nt!==null&&J(B,nt.startTime-k)}}var F=!1,L=-1,Y=5,w=-1;function C(){return M?!0:!(o.unstable_now()-w<Y)}function H(){if(M=!1,F){var k=o.unstable_now();w=k;var nt=!0;try{t:{b=!1,R&&(R=!1,z(L),L=-1),y=!0;var K=x;try{e:{for(D(k),p=a(v);p!==null&&!(p.expirationTime>k&&C());){var vt=p.callback;if(typeof vt=="function"){p.callback=null,x=p.priorityLevel;var Tt=vt(p.expirationTime<=k);if(k=o.unstable_now(),typeof Tt=="function"){p.callback=Tt,D(k),nt=!0;break e}p===a(v)&&s(v),D(k)}else s(v);p=a(v)}if(p!==null)nt=!0;else{var qt=a(m);qt!==null&&J(B,qt.startTime-k),nt=!1}}break t}finally{p=null,x=K,y=!1}nt=void 0}}finally{nt?lt():F=!1}}}var lt;if(typeof O=="function")lt=function(){O(H)};else if(typeof MessageChannel<"u"){var dt=new MessageChannel,St=dt.port2;dt.port1.onmessage=H,lt=function(){St.postMessage(null)}}else lt=function(){S(H,0)};function J(k,nt){L=S(function(){k(o.unstable_now())},nt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(k){switch(x){case 1:case 2:case 3:var nt=3;break;default:nt=x}var K=x;x=nt;try{return k()}finally{x=K}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(k,nt){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var K=x;x=k;try{return nt()}finally{x=K}},o.unstable_scheduleCallback=function(k,nt,K){var vt=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?vt+K:vt):K=vt,k){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=K+Tt,k={id:_++,callback:nt,priorityLevel:k,startTime:K,expirationTime:Tt,sortIndex:-1},K>vt?(k.sortIndex=K,n(m,k),a(v)===null&&k===a(m)&&(R?(z(L),L=-1):R=!0,J(B,K-vt))):(k.sortIndex=Tt,n(v,k),b||y||(b=!0,F||(F=!0,lt()))),k},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(k){var nt=x;return function(){var K=x;x=nt;try{return k.apply(this,arguments)}finally{x=K}}}})(vh)),vh}var $_;function _M(){return $_||($_=1,gh.exports=vM()),gh.exports}var _h={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var t0;function xM(){if(t0)return Bn;t0=1;var o=Bp();function n(_){var p="https://react.dev/errors/"+_;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,p,x){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:y==null?null:y===d?d:""+y,children:_,containerInfo:p,implementation:x}}var v=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,p){if(_==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Bn.browser=function(_){return{$$typeof:f,_reason:_}},Bn.createPortal=function(_,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(n(299));return h(_,p,null,x)},Bn.flushSync=function(_){var p=v.T,x=s.p;try{if(v.T=null,s.p=2,_)return _()}finally{v.T=p,s.p=x,s.d.f()}},Bn.preconnect=function(_,p){typeof _=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(_,p))},Bn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Bn.preinit=function(_,p){if(typeof _=="string"&&p&&typeof p.as=="string"){var x=p.as,y=m(x,p.crossOrigin),b=typeof p.integrity=="string"?p.integrity:void 0,R=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(_,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:y,integrity:b,fetchPriority:R}):x==="script"&&s.d.X(_,{crossOrigin:y,integrity:b,fetchPriority:R,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Bn.preinitModule=function(_,p){if(typeof _=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=m(p.as,p.crossOrigin);s.d.M(_,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(_)},Bn.preload=function(_,p){if(typeof _=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,y=m(x,p.crossOrigin);s.d.L(_,x,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Bn.preloadModule=function(_,p){if(typeof _=="string")if(p){var x=m(p.as,p.crossOrigin);s.d.m(_,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(_)},Bn.requestFormReset=function(_){s.d.r(_)},Bn.unstable_batchedUpdates=function(_,p){return _(p)},Bn.useFormState=function(_,p,x){return v.H.useFormState(_,p,x)},Bn.useFormStatus=function(){return v.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var e0;function SM(){if(e0)return _h.exports;e0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),_h.exports=xM(),_h.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n0;function yM(){if(n0)return vl;n0=1;var o=_M(),n=Bp(),a=SM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function d(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function h(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function v(t){if(f(t)!==t)throw Error(s(188))}function m(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return v(l),t;if(c===r)return v(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var g=!1,E=l.child;E;){if(E===i){g=!0,i=l,r=c;break}if(E===r){g=!0,r=l,i=c;break}E=E.sibling}if(!g){for(E=c.child;E;){if(E===i){g=!0,i=c,r=l;break}if(E===r){g=!0,r=c,i=l;break}E=E.sibling}if(!g)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function _(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=_(t),e!==null)return e;t=t.sibling}return null}function p(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&p(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function b(t){var e=[null,null],i=x(t);return i===null||R(e,t,i.child,{foundSelf:!1}),e}function R(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&R(t,e,i.child,r))return!0;i=i.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,z=null;function O(t,e,i){return t===i?!0:t===e?(S=t,!0):!1}function D(t,e,i){return t===i?(z=t,!1):t===e?(z!==null&&(S=t),!0):!1}function B(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var L=Object.assign,Y=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),lt=Symbol.for("react.strict_mode"),dt=Symbol.for("react.profiler"),St=Symbol.for("react.consumer"),J=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),nt=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),Tt=Symbol.for("react.lazy"),qt=Symbol.for("react.activity"),fe=Symbol.for("react.legacy_hidden"),Te=Symbol.for("react.memo_cache_sentinel"),I=Symbol.for("react.view_transition"),ct=Symbol.for("react.recoverable"),$=Symbol.iterator;function rt(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function zt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case dt:return"Profiler";case lt:return"StrictMode";case nt:return"Suspense";case K:return"SuspenseList";case qt:return"Activity";case I:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case J:return t.displayName||"Context";case St:return(t._context.displayName||"Context")+".Consumer";case k:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return e=t.displayName||null,e!==null?e:zt(t.type)||"Memo";case Tt:e=t._payload,t=t._init;try{return zt(t(e))}catch{}}return null}var Dt=Array.isArray,Et=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ht=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P={pending:!1,data:null,method:null,action:null},Fe=[],se=-1;function te(t){return{current:t}}function Ot(t){0>se||(t.current=Fe[se],Fe[se]=null,se--)}function oe(t,e){se++,Fe[se]=t.current,t.current=e}var Pt=te(null),st=te(null),qe=te(null),je=te(null);function U(t,e){switch(oe(qe,e),oe(st,t),oe(Pt,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?i_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=i_(e),t=a_(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ot(Pt),oe(Pt,t)}function T(){Ot(Pt),Ot(st),Ot(qe)}function it(t){var e=t.memoizedState;e!==null&&(Ws._currentValue=e.memoizedState,oe(je,t)),e=Pt.current;var i=a_(e,t.type);e!==i&&(oe(st,t),oe(Pt,i))}function mt(t){st.current===t&&(Ot(Pt),Ot(st)),je.current===t&&(Ot(je),Ws._currentValue=P)}var Mt,pt;function Xt(t){if(Mt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);Mt=e&&e[1]||"",pt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mt+t+pt}var Ut=!1;function Jt(t,e){if(!t||Ut)return"";Ut=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(Bt){var W=Bt}Reflect.construct(t,[],xt)}else{try{xt.call()}catch(Bt){W=Bt}xt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xt=!0,new t}finally{xt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(Bt){W=Bt}(xt=t())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(Bt){if(Bt&&W&&typeof Bt.stack=="string")return[Bt.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],E=c[1];if(g&&E){var N=g.split(`
`),Z=E.split(`
`);for(l=r=0;r<N.length&&!N[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Z.length&&!Z[l].includes("DetermineComponentFrameRoot");)l++;if(r===N.length||l===Z.length)for(r=N.length-1,l=Z.length-1;1<=r&&0<=l&&N[r]!==Z[l];)l--;for(;1<=r&&0<=l;r--,l--)if(N[r]!==Z[l]){if(r!==1||l!==1)do if(r--,l--,0>l||N[r]!==Z[l]){var ot=`
`+N[r].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=r&&0<=l);break}}}finally{Ut=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Xt(i):""}function ee(t,e){switch(t.tag){case 26:case 27:case 5:return Xt(t.type);case 16:return Xt("Lazy");case 13:return t.child!==e&&e!==null?Xt("Suspense Fallback"):Xt("Suspense");case 19:return Xt("SuspenseList");case 0:case 15:return Jt(t.type,!1);case 11:return Jt(t.type.render,!1);case 1:return Jt(t.type,!0);case 31:return Xt("Activity");case 30:return Xt("ViewTransition");default:return""}}function wt(t){try{var e="",i=null;do e+=ee(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ft=Object.prototype.hasOwnProperty,le=o.unstable_scheduleCallback,kt=o.unstable_cancelCallback,It=o.unstable_shouldYield,pe=o.unstable_requestPaint,V=o.unstable_now,Ct=o.unstable_getCurrentPriorityLevel,Lt=o.unstable_ImmediatePriority,Yt=o.unstable_UserBlockingPriority,At=o.unstable_NormalPriority,_t=o.unstable_LowPriority,Qt=o.unstable_IdlePriority,he=o.log,ue=o.unstable_setDisableYieldValue,ve=null,an=null;function ne(t){if(typeof he=="function"&&ue(t),an&&typeof an.setStrictMode=="function")try{an.setStrictMode(ve,t)}catch{}}var mn=Math.clz32?Math.clz32:Er,Qn=Math.log,fa=Math.LN2;function Er(t){return t>>>=0,t===0?32:31-(Qn(t)/fa|0)|0}var da=256,Fn=262144,Li=4194304;function Nn(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Oi(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=Nn(r):(g&=E,g!==0?l=Nn(g):i||(i=E&~t,i!==0&&(l=Nn(i))))):(E=r&~c,E!==0?l=Nn(E):g!==0?l=Nn(g):i||(i=r&~t,i!==0&&(l=Nn(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Pi(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Tr(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-mn(i),l=1<<r;e|=t[r],i&=~l}return e}function os(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ht(){var t=Li;return Li<<=1,(Li&62914560)===0&&(Li=4194304),t}function Gt(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function Zt(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ce(t,e,i,r,l,c){var g=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,N=t.expirationTimes,Z=t.hiddenUpdates;for(i=g&~i;0<i;){var ot=31-mn(i),xt=1<<ot;E[ot]=0,N[ot]=-1;var W=Z[ot];if(W!==null)for(Z[ot]=null,ot=0;ot<W.length;ot++){var at=W[ot];at!==null&&(at.lane&=-536870913)}i&=~xt}r!==0&&A(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~e))}function A(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-mn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function X(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-mn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function tt(t,e){var i=e&-e;return i=(i&42)!==0?1:Q(i),(i&(t.suspendedLanes|e))!==0?0:i}function Q(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function q(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function ft(){var t=Ht.p;return t!==0?t:(t=window.event,t===void 0?32:V_(t.type))}function yt(t,e){var i=Ht.p;try{return Ht.p=t,e()}finally{Ht.p=i}}var Nt=Math.random().toString(36).slice(2),Rt="__reactFiber$"+Nt,Wt="__reactProps$"+Nt,ie="__reactContainer$"+Nt,Kt="__reactEvents$"+Nt,ye="__reactListeners$"+Nt,ze="__reactHandles$"+Nt,Ze="__reactResources$"+Nt,He="__reactMarker$"+Nt,Ie="__reactLoad$"+Nt;function ae(t){delete t[Rt],delete t[Wt],delete t[ye],delete t[ze]}function Oe(t){var e;if(e=t[Rt])return e;for(var i=t.parentNode;i;){if(e=i[ie]||i[Rt]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=y_(t);t!==null;){if(i=t[Rt])return i;t=y_(t)}return e}t=i,i=t.parentNode}return null}function _e(t){if(t=t[Rt]||t[ie]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function fn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function An(t){var e=t[Ze];return e||(e=t[Ze]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function De(t){t[He]=!0}function si(t){t[Ie]=void 0}var Ye=new Set,Ve={};function be(t,e){Me(t,e),Me(t+"Capture",e)}function Me(t,e){for(Ve[t]=e,t=0;t<e.length;t++)Ye.add(e[t])}var Mn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Jn={},yi={};function br(t){return Ft.call(yi,t)?!0:Ft.call(Jn,t)?!1:Mn.test(t)?yi[t]=!0:(Jn[t]=!0,!1)}var Pe=!1;function Ha(){var t=Pe;return Pe=!1,t}function oi(t,e,i){if(br(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function ls(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function li(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function Xn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Fl(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Hl(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(g){i=""+g,c.call(this,g)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(g){i=""+g},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function us(t){if(!t._valueTracker){var e=Fl(t)?"checked":"value";t._valueTracker=Hl(t,e,""+t[e])}}function Vl(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Fl(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var Gc=/[\n"\\]/g;function kn(t){return t.replace(Gc,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function To(t,e,i,r,l,c,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),e!=null?g==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Xn(e)):t.value!==""+Xn(e)&&(t.value=""+Xn(e)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),e!=null?g==="number"&&t.value==e?cs(t,Xn(t.value)):cs(t,Xn(e)):i!=null?cs(t,Xn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+Xn(E):t.removeAttribute("name")}function bo(t,e,i,r,l,c,g,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){us(t);return}i=i!=null?""+Xn(i):"",e=e!=null?""+Xn(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),us(t)}function cs(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function ha(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+Xn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Ao(t,e,i){if(e!=null&&(e=""+Xn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+Xn(i):""}function fs(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(Dt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=Xn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),us(t)}function ji(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var Xc=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gl(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||Xc.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Xl(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Pe=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Gl(t,l,r),Pe=!0)}else for(var c in e)e.hasOwnProperty(c)&&Gl(t,c,e[c])}function Ro(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kc=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),qc=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ds(t){return qc.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zi(){}var Yc=null;function Wc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var hs=null,ps=null;function Qp(t){var e=_e(t);if(e&&(t=e.stateNode)){var i=t[Wt]||null;t:switch(t=e.stateNode,e.type){case"input":if(To(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+kn(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Wt]||null;if(!l)throw Error(s(90));To(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Vl(r)}break t;case"textarea":Ao(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&ha(t,!!i.multiple,e,!1)}}}var jc=!1;function Jp(t,e,i){if(jc)return t(e,i);jc=!0;try{var r=t(e);return r}finally{if(jc=!1,(hs!==null||ps!==null)&&(Xu(),hs&&(e=hs,t=ps,ps=hs=null,Qp(e),t)))for(e=0;e<t.length;e++)Qp(t[e])}}function Co(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Wt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var pa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zc=!1;if(pa)try{var wo={};Object.defineProperty(wo,"passive",{get:function(){Zc=!0}}),window.addEventListener("test",wo,wo),window.removeEventListener("test",wo,wo)}catch{Zc=!1}var Va=null,Kc=null,kl=null;function $p(){if(kl)return kl;var t,e=Kc,i=e.length,r,l="value"in Va?Va.value:Va.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var g=i-t;for(r=1;r<=g&&e[i-r]===l[c-r];r++);return kl=l.slice(t,1<r?1-r:void 0)}function ql(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Yl(){return!0}function tm(){return!1}function qn(t){function e(i,r,l,c,g){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Yl:tm,this.isPropagationStopped=tm,this}return L(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Yl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Yl)},persist:function(){},isPersistent:Yl}),e}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wl=qn(Ga),Do=L({},Ga,{view:0,detail:0}),Fx=qn(Do),Qc,Jc,Uo,jl=L({},Do,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Uo&&(Uo&&t.type==="mousemove"?(Qc=t.screenX-Uo.screenX,Jc=t.screenY-Uo.screenY):Jc=Qc=0,Uo=t),Qc)},movementY:function(t){return"movementY"in t?t.movementY:Jc}}),em=qn(jl),Hx=L({},jl,{dataTransfer:0}),Vx=qn(Hx),Gx=L({},Do,{relatedTarget:0}),$c=qn(Gx),Xx=L({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),kx=qn(Xx),qx=L({},Ga,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Yx=qn(qx),Wx=L({},Ga,{data:0}),nm=qn(Wx),jx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Kx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Kx[t])?!!e[t]:!1}function tf(){return Qx}var Jx=L({},Do,{key:function(t){if(t.key){var e=jx[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=ql(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Zx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?ql(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ql(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),$x=qn(Jx),tS=L({},jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),im=qn(tS),eS=L({},Ga,{submitter:0}),nS=qn(eS),iS=L({},Do,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),aS=qn(iS),rS=L({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),sS=qn(rS),oS=L({},jl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),lS=qn(oS),uS=L({},Ga,{newState:0,oldState:0,source:0}),cS=qn(uS),fS=[9,13,27,32],ef=pa&&"CompositionEvent"in window,No=null;pa&&"documentMode"in document&&(No=document.documentMode);var dS=pa&&"TextEvent"in window&&!No,am=pa&&(!ef||No&&8<No&&11>=No),rm=" ",sm=!1;function om(t,e){switch(t){case"keyup":return fS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ms=!1;function hS(t,e){switch(t){case"compositionend":return lm(e);case"keypress":return e.which!==32?null:(sm=!0,rm);case"textInput":return t=e.data,t===rm&&sm?null:t;default:return null}}function pS(t,e){if(ms)return t==="compositionend"||!ef&&om(t,e)?(t=$p(),kl=Kc=Va=null,ms=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return am&&e.locale!=="ko"?null:e.data;default:return null}}var mS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function um(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!mS[t.type]:e==="textarea"}function cm(t,e,i,r){hs?ps?ps.push(r):ps=[r]:hs=r,e=Zu(e,"onChange"),0<e.length&&(i=new Wl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var Lo=null,Oo=null;function gS(t){Qv(t,0)}function Zl(t){var e=fn(t);if(Vl(e))return t}function fm(t,e){if(t==="change")return e}var dm=!1;if(pa){var nf;if(pa){var af="oninput"in document;if(!af){var hm=document.createElement("div");hm.setAttribute("oninput","return;"),af=typeof hm.oninput=="function"}nf=af}else nf=!1;dm=nf&&(!document.documentMode||9<document.documentMode)}function pm(){Lo&&(Lo.detachEvent("onpropertychange",mm),Oo=Lo=null)}function mm(t){if(t.propertyName==="value"&&Zl(Oo)){var e=[];cm(e,Oo,t,Wc(t)),Jp(gS,e)}}function vS(t,e,i){t==="focusin"?(pm(),Lo=e,Oo=i,Lo.attachEvent("onpropertychange",mm)):t==="focusout"&&pm()}function _S(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Zl(Oo)}function xS(t,e){if(t==="click")return Zl(e)}function SS(t,e){if(t==="input"||t==="change")return Zl(e)}function yS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ui=typeof Object.is=="function"?Object.is:yS;function Po(t,e){if(ui(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Ft.call(e,l)||!ui(t[l],e[l]))return!1}return!0}function rf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function gm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function vm(t,e){var i=gm(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=gm(i)}}function _m(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?_m(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function xm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=rf(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=rf(t.document)}return e}function sf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var MS=pa&&"documentMode"in document&&11>=document.documentMode,gs=null,of=null,zo=null,lf=!1;function Sm(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;lf||gs==null||gs!==rf(r)||(r=gs,"selectionStart"in r&&sf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),zo&&Po(zo,r)||(zo=r,r=Zu(of,"onSelect"),0<r.length&&(e=new Wl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=gs)))}function Ar(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var vs={animationend:Ar("Animation","AnimationEnd"),animationiteration:Ar("Animation","AnimationIteration"),animationstart:Ar("Animation","AnimationStart"),transitionrun:Ar("Transition","TransitionRun"),transitionstart:Ar("Transition","TransitionStart"),transitioncancel:Ar("Transition","TransitionCancel"),transitionend:Ar("Transition","TransitionEnd")},uf={},ym={};pa&&(ym=document.createElement("div").style,"AnimationEvent"in window||(delete vs.animationend.animation,delete vs.animationiteration.animation,delete vs.animationstart.animation),"TransitionEvent"in window||delete vs.transitionend.transition);function Rr(t){if(uf[t])return uf[t];if(!vs[t])return t;var e=vs[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in ym)return uf[t]=e[i];return t}var Mm=Rr("animationend"),Em=Rr("animationiteration"),Tm=Rr("animationstart"),ES=Rr("transitionrun"),TS=Rr("transitionstart"),bS=Rr("transitioncancel"),bm=Rr("transitionend"),Am=new Map,cf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cf.push("scrollEnd");function zi(t,e){Am.set(t,e),be(e,[t])}var AS=0;function ma(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Hi.identifierPrefix;var i=AS++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function Rm(t){if(t==null||typeof t=="string")return t;var e=null,i=Is;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function ga(t,e){return t=Rm(t),e=Rm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Kl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Mi=[],_s=0,ff=0;function Ql(){for(var t=_s,e=ff=_s=0;e<t;){var i=Mi[e];Mi[e++]=null;var r=Mi[e];Mi[e++]=null;var l=Mi[e];Mi[e++]=null;var c=Mi[e];if(Mi[e++]=null,r!==null&&l!==null){var g=r.pending;g===null?l.next=l:(l.next=g.next,g.next=l),r.pending=l}c!==0&&Cm(i,l,c)}}function Jl(t,e,i,r){Mi[_s++]=t,Mi[_s++]=e,Mi[_s++]=i,Mi[_s++]=r,ff|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function df(t,e,i,r){return Jl(t,e,i,r),$l(t)}function Cr(t,e){return Jl(t,null,null,e),$l(t)}function Cm(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-mn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function $l(t){if(50<al)throw al=0,Gu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var xs={};function RS(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,e,i,r){return new RS(t,e,i,r)}function hf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function va(t,e){var i=t.alternate;return i===null?(i=$n(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function wm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function tu(t,e,i,r,l,c){var g=0;if(r=t,typeof r=="function")hf(r)&&(g=1);else if(typeof r=="string")g=eM(t,i,Pt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case qt:return t=$n(31,i,e,l),t.elementType=qt,t.lanes=c,t;case H:return wr(i.children,l,c,e);case lt:g=8,l|=24;break;case dt:return t=$n(12,i,e,l|2),t.elementType=dt,t.lanes=c,t;case nt:return t=$n(13,i,e,l),t.elementType=nt,t.lanes=c,t;case K:return t=$n(19,i,e,l),t.elementType=K,t.lanes=c,t;case fe:case I:return t=l|32,t=$n(30,i,e,t),t.elementType=I,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case J:g=10;break t;case St:g=9;break t;case k:g=11;break t;case vt:g=14;break t;case Tt:g=16,r=null;break t}g=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=$n(g,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function wr(t,e,i,r){return t=$n(7,t,r,e),t.lanes=i,t}function pf(t,e,i){return t=$n(6,t,null,e),t.lanes=i,t}function Dm(t){var e=$n(18,null,null,0);return e.stateNode=t,e}function mf(t,e,i){return e=$n(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Um=new WeakMap;function Ei(t,e){if(typeof t=="object"&&t!==null){var i=Um.get(t);return i!==void 0?i:(e={value:t,source:e,stack:wt(e)},Um.set(t,e),e)}return{value:t,source:e,stack:wt(e)}}var Ss=[],ys=0,eu=null,Io=0,Ti=[],bi=0,Xa=null,Ki=1,Qi="";function _a(t,e){Ss[ys++]=Io,Ss[ys++]=eu,eu=t,Io=e}function Nm(t,e,i){Ti[bi++]=Ki,Ti[bi++]=Qi,Ti[bi++]=Xa,Xa=t;var r=Ki;t=Qi;var l=32-mn(r)-1;r&=~(1<<l),i+=1;var c=32-mn(e)+l;if(30<c){var g=l-l%5;c=(r&(1<<g)-1).toString(32),r>>=g,l-=g,Ki=1<<32-mn(e)+l|i<<l|r,Qi=c+t}else Ki=1<<c|i<<l|r,Qi=t}function nu(t){t.return!==null&&(_a(t,1),Nm(t,1,0))}function gf(t){for(;t===eu;)eu=Ss[--ys],Ss[ys]=null,Io=Ss[--ys],Ss[ys]=null;for(;t===Xa;)Xa=Ti[--bi],Ti[bi]=null,Qi=Ti[--bi],Ti[bi]=null,Ki=Ti[--bi],Ti[bi]=null}function Lm(t,e){Ti[bi++]=Ki,Ti[bi++]=Qi,Ti[bi++]=Xa,Ki=e.id,Qi=e.overflow,Xa=t}var Rn=null,sn=null,Re=!1,ka=null,Ai=!1,vf=Error(s(519));function qa(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Bo(Ei(e,t)),vf}function Om(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Rt]=t,e[Wt]=r,i){case"dialog":we("cancel",e),we("close",e);break;case"iframe":case"object":case"embed":we("load",e);break;case"video":case"audio":for(i=0;i<sl.length;i++)we(sl[i],e);break;case"source":we("error",e);break;case"img":case"image":case"link":we("error",e),we("load",e);break;case"details":we("toggle",e);break;case"input":we("invalid",e),bo(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":we("invalid",e);break;case"textarea":we("invalid",e),fs(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||e_(e.textContent,i)?(r.popover!=null&&(we("beforetoggle",e),we("toggle",e)),r.onScroll!=null&&we("scroll",e),r.onScrollEnd!=null&&we("scrollend",e),r.onClick!=null&&(e.onclick=Zi),e=!0):e=!1,e||qa(t,!0)}function iu(t){for(Rn=t.return;Rn;)switch(Rn.tag){case 5:case 31:case 13:Ai=!1;return;case 27:case 3:Ai=!0;return;default:Rn=Rn.return}}function Ms(t){if(t!==Rn)return!1;if(!Re)return iu(t),Re=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Wd(t.type,t.memoizedProps)),i=!i),i&&sn&&qa(t),iu(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));sn=S_(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));sn=S_(t)}else e===27?(e=sn,or(t.type)?(t=nh,nh=null,sn=t):sn=e):sn=Rn?Ci(t.stateNode.nextSibling):null;return!0}function Dr(){sn=Rn=null,Re=!1}function _f(){var t=ka;return t!==null&&(ni===null?ni=t:ni.push.apply(ni,t),ka=null),t}function Bo(t){ka===null?ka=[t]:ka.push(t)}var xf=te(null),Ur=null,xa=null;function Ya(t,e,i){oe(xf,e._currentValue),e._currentValue=i}function Sa(t){t._currentValue=xf.current,Ot(xf)}function au(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function Sf(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var N=0;N<e.length;N++)if(E.context===e[N]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),au(c.return,i,t),r||(g=null);break t}c=E.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(s(341));g.lanes|=i,c=g.alternate,c!==null&&(c.lanes|=i),au(g,i,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,g=l.alternate,g!==null&&(g.lanes|=i),au(l.return,i,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Nr(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var E=l.type;ui(l.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(l===je.current){if(g=l.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ws):t=[Ws])}l=l.return}return t!==null&&Sf(e,t,i,r),e.flags|=262144,t!==null}function ru(t){for(t=t.firstContext;t!==null;){if(!ui(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Lr(t){Ur=t,xa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ln(t){return Pm(Ur,t)}function su(t,e){return Ur===null&&Lr(t),Pm(t,e)}function Pm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},xa===null){if(t===null)throw Error(s(308));xa=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else xa=xa.next=e;return i}var CS=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},wS=o.unstable_scheduleCallback,DS=o.unstable_NormalPriority,gn={$$typeof:J,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new CS,data:new Map,refCount:0}}function Fo(t){t.refCount--,t.refCount===0&&wS(DS,function(){t.controller.abort()})}function zm(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var Ho=null;function US(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Vo=null,Mf=0,Or=0,Es=null;function NS(t,e){if(Vo===null){var i=Vo=[];Mf=0,Or=Bd(),Es={status:"pending",value:void 0,then:function(r){i.push(r)}}}return Mf++,e.then(Im,Im),e}function Im(){if(--Mf===0&&(Ho=null,Vo!==null)){Es!==null&&(Es.status="fulfilled");var t=Vo;Vo=null,Or=0,Es=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function LS(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Bm=Et.S;Et.S=function(t,e){if(Dv=V(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&NS(t,e),Ho!==null)for(var i=Vs;i!==null;)zm(i,Ho),i=i.next;if(i=t.types,i!==null){for(var r=Vs;r!==null;)zm(r,i),r=r.next;if(Or!==0){r=Ho,r===null&&(r=Ho=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Bm!==null&&Bm(t,e)};var Pr=te(null);function Ef(){var t=Pr.current;return t!==null?t:rn.pooledCache}function ou(t,e){e===null?oe(Pr,Pr.current):oe(Pr,e.pool)}function Fm(){var t=Ef();return t===null?null:{parent:gn._currentValue,pool:t}}var Ts=Error(s(460)),Tf=Error(s(474)),lu=Error(s(542)),uu={then:function(){}};function Hm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Vm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Zi,Zi),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Xm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Zi,Zi);else{if(t=rn,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Xm(t),t}throw Ir=e,Ts}}function zr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Ir=i,Ts):i}}var Ir=null;function Gm(){if(Ir===null)throw Error(s(459));var t=Ir;return Ir=null,t}function Xm(t){if(t===Ts||t===lu)throw Error(s(483))}var bs=null,Go=0;function cu(t){var e=Go;return Go+=1,bs===null&&(bs=[]),Vm(bs,t,e)}function Wa(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function fu(t,e){throw e.$$typeof===Y?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function km(t){function e(j,G){if(t){var et=j.deletions;et===null?(j.deletions=[G],j.flags|=16):et.push(G)}}function i(j,G){if(!t)return null;for(;G!==null;)e(j,G),G=G.sibling;return null}function r(j){for(var G=new Map;j!==null;)j.key===null?G.set(j.index,j):G.set(j.key,j),j=j.sibling;return G}function l(j,G){return j=va(j,G),j.index=0,j.sibling=null,j}function c(j,G,et){return j.index=et,t?(et=j.alternate,et!==null?(et=et.index,et<G?(j.flags|=2,G):et):(j.flags|=134217730,G)):(j.flags|=1048576,G)}function g(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function E(j,G,et,gt){return G===null||G.tag!==6?(G=pf(et,j.mode,gt),G.return=j,G):(G=l(G,et),G.return=j,G)}function N(j,G,et,gt){var jt=et.type;return jt===H?(j=ot(j,G,et.props.children,gt,et.key),Wa(j,et),j):G!==null&&(G.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===Tt&&zr(jt)===G.type)?(G=l(G,et.props),Wa(G,et),G.return=j,G):(G=tu(et.type,et.key,et.props,null,j.mode,gt),Wa(G,et),G.return=j,G)}function Z(j,G,et,gt){return G===null||G.tag!==4||G.stateNode.containerInfo!==et.containerInfo||G.stateNode.implementation!==et.implementation?(G=mf(et,j.mode,gt),G.return=j,G):(G=l(G,et.children||[]),G.return=j,G)}function ot(j,G,et,gt,jt){return G===null||G.tag!==7?(G=wr(et,j.mode,gt,jt),G.return=j,G):(G=l(G,et),G.return=j,G)}function xt(j,G,et){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=pf(""+G,j.mode,et),G.return=j,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case w:return et=tu(G.type,G.key,G.props,null,j.mode,et),Wa(et,G),et.return=j,et;case C:return G=mf(G,j.mode,et),G.return=j,G;case Tt:return G=zr(G),xt(j,G,et)}if(Dt(G)||rt(G))return G=wr(G,j.mode,et,null),G.return=j,G;if(typeof G.then=="function")return xt(j,cu(G),et);if(G.$$typeof===J)return xt(j,su(j,G),et);fu(j,G)}return null}function W(j,G,et,gt){var jt=G!==null?G.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return jt!==null?null:E(j,G,""+et,gt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case w:return et.key===jt?N(j,G,et,gt):null;case C:return et.key===jt?Z(j,G,et,gt):null;case Tt:return et=zr(et),W(j,G,et,gt)}if(Dt(et)||rt(et))return jt!==null?null:ot(j,G,et,gt,null);if(typeof et.then=="function")return W(j,G,cu(et),gt);if(et.$$typeof===J)return W(j,G,su(j,et),gt);fu(j,et)}return null}function at(j,G,et,gt,jt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return j=j.get(et)||null,E(G,j,""+gt,jt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case w:return j=j.get(gt.key===null?et:gt.key)||null,N(G,j,gt,jt);case C:return j=j.get(gt.key===null?et:gt.key)||null,Z(G,j,gt,jt);case Tt:return gt=zr(gt),at(j,G,et,gt,jt)}if(Dt(gt)||rt(gt))return j=j.get(et)||null,ot(G,j,gt,jt,null);if(typeof gt.then=="function")return at(j,G,et,cu(gt),jt);if(gt.$$typeof===J)return at(j,G,et,su(G,gt),jt);fu(G,gt)}return null}function Bt(j,G,et,gt){for(var jt=null,Ne=null,re=G,de=G=0,xn=null;re!==null&&de<et.length;de++){re.index>de?(xn=re,re=null):xn=re.sibling;var Be=W(j,re,et[de],gt);if(Be===null){re===null&&(re=xn);break}t&&re&&Be.alternate===null&&e(j,re),G=c(Be,G,de),Ne===null?jt=Be:Ne.sibling=Be,Ne=Be,re=xn}if(de===et.length)return i(j,re),Re&&_a(j,de),jt;if(re===null){for(;de<et.length;de++)re=xt(j,et[de],gt),re!==null&&(G=c(re,G,de),Ne===null?jt=re:Ne.sibling=re,Ne=re);return Re&&_a(j,de),jt}for(re=r(re);de<et.length;de++)xn=at(re,j,de,et[de],gt),xn!==null&&(t&&(Be=xn.alternate,Be!==null&&re.delete(Be.key===null?de:Be.key)),G=c(xn,G,de),Ne===null?jt=xn:Ne.sibling=xn,Ne=xn);return t&&re.forEach(function(dr){return e(j,dr)}),Re&&_a(j,de),jt}function $t(j,G,et,gt){if(et==null)throw Error(s(151));for(var jt=null,Ne=null,re=G,de=G=0,xn=null,Be=et.next();re!==null&&!Be.done;de++,Be=et.next()){re.index>de?(xn=re,re=null):xn=re.sibling;var dr=W(j,re,Be.value,gt);if(dr===null){re===null&&(re=xn);break}t&&re&&dr.alternate===null&&e(j,re),G=c(dr,G,de),Ne===null?jt=dr:Ne.sibling=dr,Ne=dr,re=xn}if(Be.done)return i(j,re),Re&&_a(j,de),jt;if(re===null){for(;!Be.done;de++,Be=et.next())Be=xt(j,Be.value,gt),Be!==null&&(G=c(Be,G,de),Ne===null?jt=Be:Ne.sibling=Be,Ne=Be);return Re&&_a(j,de),jt}for(re=r(re);!Be.done;de++,Be=et.next())Be=at(re,j,de,Be.value,gt),Be!==null&&(t&&(xn=Be.alternate,xn!==null&&re.delete(xn.key===null?de:xn.key)),G=c(Be,G,de),Ne===null?jt=Be:Ne.sibling=Be,Ne=Be);return t&&re.forEach(function(hM){return e(j,hM)}),Re&&_a(j,de),jt}function Se(j,G,et,gt){if(typeof et=="object"&&et!==null&&et.type===H&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case w:t:{for(var jt=et.key;G!==null;){if(G.key===jt){if(jt=et.type,jt===H){if(G.tag===7){i(j,G.sibling),gt=l(G,et.props.children),Wa(gt,et),gt.return=j,j=gt;break t}}else if(G.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===Tt&&zr(jt)===G.type){i(j,G.sibling),gt=l(G,et.props),Wa(gt,et),gt.return=j,j=gt;break t}i(j,G);break}else e(j,G);G=G.sibling}et.type===H?(gt=wr(et.props.children,j.mode,gt,et.key),Wa(gt,et),gt.return=j,j=gt):(gt=tu(et.type,et.key,et.props,null,j.mode,gt),Wa(gt,et),gt.return=j,j=gt)}return g(j);case C:t:{for(jt=et.key;G!==null;){if(G.key===jt)if(G.tag===4&&G.stateNode.containerInfo===et.containerInfo&&G.stateNode.implementation===et.implementation){i(j,G.sibling),gt=l(G,et.children||[]),gt.return=j,j=gt;break t}else{i(j,G);break}else e(j,G);G=G.sibling}gt=mf(et,j.mode,gt),gt.return=j,j=gt}return g(j);case Tt:return et=zr(et),Se(j,G,et,gt)}if(Dt(et))return Bt(j,G,et,gt);if(rt(et)){if(jt=rt(et),typeof jt!="function")throw Error(s(150));return et=jt.call(et),$t(j,G,et,gt)}if(typeof et.then=="function")return Se(j,G,cu(et),gt);if(et.$$typeof===J)return Se(j,G,su(j,et),gt);fu(j,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,G!==null&&G.tag===6?(i(j,G.sibling),gt=l(G,et),gt.return=j,j=gt):(i(j,G),gt=pf(et,j.mode,gt),gt.return=j,j=gt),g(j)):i(j,G)}return function(j,G,et,gt){try{Go=0;var jt=Se(j,G,et,gt);return bs=null,jt}catch(re){if(re===Ts||re===lu)throw re;var Ne=$n(29,re,null,j.mode);return Ne.lanes=gt,Ne.return=j,Ne}finally{}}}var Br=km(!0),qm=km(!1),ja=!1;function bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ka(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Xe&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=$l(t),Cm(t,null,i),e}return Jl(t,r,e,i),$l(t)}function Xo(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,X(t,i)}}function Rf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var g={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var Cf=!1;function ko(){if(Cf){var t=Es;if(t!==null)throw t}}function qo(t,e,i,r){Cf=!1;var l=t.updateQueue;ja=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var N=E,Z=N.next;N.next=null,g===null?c=Z:g.next=Z,g=N;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,E=ot.lastBaseUpdate,E!==g&&(E===null?ot.firstBaseUpdate=Z:E.next=Z,ot.lastBaseUpdate=N))}if(c!==null){var xt=l.baseState;g=0,ot=Z=N=null,E=c;do{var W=E.lane&-536870913,at=W!==E.lane;if(at?(Ue&W)===W:(r&W)===W){W!==0&&W===Or&&(Cf=!0),ot!==null&&(ot=ot.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Bt=t,$t=E;W=e;var Se=i;switch($t.tag){case 1:if(Bt=$t.payload,typeof Bt=="function"){xt=Bt.call(Se,xt,W);break t}xt=Bt;break t;case 3:Bt.flags=Bt.flags&-65537|128;case 0:if(Bt=$t.payload,W=typeof Bt=="function"?Bt.call(Se,xt,W):Bt,W==null)break t;xt=L({},xt,W);break t;case 2:ja=!0}}W=E.callback,W!==null&&(t.flags|=64,at&&(t.flags|=8192),at=l.callbacks,at===null?l.callbacks=[W]:at.push(W))}else at={lane:W,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ot===null?(Z=ot=at,N=xt):ot=ot.next=at,g|=W;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;at=E,E=at.next,at.next=null,l.lastBaseUpdate=at,l.shared.pending=null}}while(!0);ot===null&&(N=xt),l.baseState=N,l.firstBaseUpdate=Z,l.lastBaseUpdate=ot,c===null&&(l.shared.lanes=0),ir|=g,t.lanes=g,t.memoizedState=xt}}function Ym(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function Wm(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Ym(i[t],e)}var Qa=te(null),du=te(0);function jm(t,e){t=ba,oe(du,t),oe(Qa,e),ba=t|e.baseLanes}function wf(){oe(du,ba),oe(Qa,Qa.current)}function Df(){ba=du.current,Ot(Qa),Ot(du)}var On=te(null),Hn=null;function Ja(t){var e=t.alternate;oe(Pn,Pn.current&1),oe(On,t),Hn===null&&(e===null||Qa.current!==null||e.memoizedState!==null)&&(Hn=t)}function Uf(t){oe(Pn,Pn.current),oe(On,t),Hn===null&&(Hn=t)}function Zm(t){t.tag===22?(oe(Pn,Pn.current),oe(On,t),Hn===null&&(Hn=t)):$a()}function $a(){oe(Pn,Pn.current),oe(On,On.current)}function ci(t){Ot(On),Hn===t&&(Hn=null),Ot(Pn)}var Pn=te(0);function Yo(t,e){oe(On,On.current),oe(Pn,e)}function Nf(t){Ot(Pn),Ot(On),Hn===t&&(Hn=null)}function hu(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||th(i)||eh(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ya=0,xe=null,$e=null,vn=null,pu=!1,As=!1,Fr=!1,mu=0,Wo=0,Rs=null,OS=0;function dn(){throw Error(s(321))}function Lf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!ui(t[i],e[i]))return!1;return!0}function Of(t,e,i,r,l,c){return ya=c,xe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Et.H=t===null||t.memoizedState===null?Ng:Lg,Fr=!1,c=i(r,l),Fr=!1,As&&(c=Qm(e,i,r,l)),Km(t),c}function Km(t){Et.H=Mu;var e=$e!==null&&$e.next!==null;if(ya=0,vn=$e=xe=null,pu=!1,Wo=0,Rs=null,e)throw Error(s(300));t===null||_n||(t=t.dependencies,t!==null&&ru(t)&&(_n=!0))}function Qm(t,e,i,r){xe=t;var l=0;do{if(As&&(Rs=null),Wo=0,As=!1,25<=l)throw Error(s(301));if(l+=1,vn=$e=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Et.H=GS,c=e(i,r)}while(As);return c}function PS(){var t=Et.H,e=t.useState()[0];return e=typeof e.then=="function"?jo(e):e,t=t.useState()[0],($e!==null?$e.memoizedState:null)!==t&&(xe.flags|=1024),e}function Pf(){var t=mu!==0;return mu=0,t}function zf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function If(t){if(pu){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}pu=!1}ya=0,vn=$e=xe=null,As=!1,Wo=mu=0,Rs=null}function Yn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?xe.memoizedState=vn=t:vn=vn.next=t,vn}function pn(){if($e===null){var t=xe.alternate;t=t!==null?t.memoizedState:null}else t=$e.next;var e=vn===null?xe.memoizedState:vn.next;if(e!==null)vn=e,$e=t;else{if(t===null)throw xe.alternate===null?Error(s(467)):Error(s(310));$e=t,t={memoizedState:$e.memoizedState,baseState:$e.baseState,baseQueue:$e.baseQueue,queue:$e.queue,next:null},vn===null?xe.memoizedState=vn=t:vn=vn.next=t}return vn}function gu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(t){var e=Wo;return Wo+=1,Rs===null&&(Rs=[]),t=Vm(Rs,t,e),e=xe,(vn===null?e.memoizedState:vn.next)===null&&(e=e.alternate,Et.H=e===null||e.memoizedState===null?Ng:Lg),t}function vu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return jo(t);if(t.$$typeof===ct)return;if(t.$$typeof===J)return Ln(t)}throw Error(s(438,String(t)))}function Bf(t){var e=null,i=xe.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=xe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=gu(),xe.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=Te;return e.index++,i}function Ma(t,e){return typeof e=="function"?e(t):e}function _u(t){var e=pn();return Ff(e,$e,t)}function Ff(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=g=null,N=null,Z=e,ot=!1;do{var xt=Z.lane&-536870913;if(xt!==Z.lane?(Ue&xt)===xt:(ya&xt)===xt){var W=Z.revertLane;if(W===0)N!==null&&(N=N.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),xt===Or&&(ot=!0);else if((ya&W)===W){Z=Z.next,W===Or&&(ot=!0);continue}else xt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},N===null?(E=N=xt,g=c):N=N.next=xt,xe.lanes|=W,ir|=W;xt=Z.action,Fr&&i(c,xt),c=Z.hasEagerState?Z.eagerState:i(c,xt)}else W={lane:xt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},N===null?(E=N=W,g=c):N=N.next=W,xe.lanes|=xt,ir|=xt;Z=Z.next}while(Z!==null&&Z!==e);if(N===null?g=c:N.next=E,!ui(c,t.memoizedState)&&(_n=!0,ot&&(i=Es,i!==null)))throw i;t.memoizedState=c,t.baseState=g,t.baseQueue=N,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Hf(t){var e=pn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);ui(c,e.memoizedState)||(_n=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function Jm(t,e,i){var r=xe,l=pn(),c=Re;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var g=!ui(($e||l).memoizedState,i);if(g&&(l.memoizedState=i,_n=!0),l=l.queue,Xf(eg.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||g||vn!==null&&(vn.memoizedState.tag&1)!==0,Cs(t?9:8,{destroy:void 0},tg.bind(null,r,l,i,e),null),t){if(r.flags|=2048,rn===null)throw Error(s(349));c||(ya&127)!==0||$m(r,e,i)}return i}function $m(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=xe.updateQueue,e===null?(e=gu(),xe.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function tg(t,e,i,r){e.value=i,e.getSnapshot=r,ng(e)&&ig(t)}function eg(t,e,i){return i(function(){ng(e)&&ig(t)})}function ng(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!ui(t,i)}catch{return!0}}function ig(t){var e=Cr(t,2);e!==null&&ii(e,t,2)}function Vf(t){var e=Yn();if(typeof t=="function"){var i=t;if(t=i(),Fr){ne(!0);try{i()}finally{ne(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:t},e}function ag(t,e,i,r){return t.baseState=i,Ff(t,$e,typeof r=="function"?r:Ma)}function zS(t,e,i,r,l){if(yu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};Et.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,rg(e,c)):(c.next=i.next,e.pending=i.next=c)}}function rg(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Et.T,g={};g.types=c!==null?c.types:null,Et.T=g;try{var E=i(l,r),N=Et.S;N!==null&&N(g,E),sg(t,e,E)}catch(Z){Gf(t,e,Z)}finally{c!==null&&g.types!==null&&(c.types=g.types),Et.T=c}}else try{c=i(l,r),sg(t,e,c)}catch(Z){Gf(t,e,Z)}}function sg(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){og(t,e,r)},function(r){return Gf(t,e,r)}):og(t,e,i)}function og(t,e,i){e.status="fulfilled",e.value=i,lg(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,rg(t,i)))}function Gf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,lg(e),e=e.next;while(e!==r)}t.action=null}function lg(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function ug(t,e){return e}function cg(t,e){if(Re){var i=rn.formState;if(i!==null){t:{var r=xe;if(Re){if(sn){e:{for(var l=sn,c=Ai;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ci(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){sn=Ci(l.nextSibling),r=l.data==="F!";break t}}qa(r)}r=!1}r&&(e=i[0])}}return i=Yn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ug,lastRenderedState:e},i.queue=r,i=wg.bind(null,xe,r),r.dispatch=i,r=Vf(!1),c=jf.bind(null,xe,!1,r.queue),r=Yn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=zS.bind(null,xe,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function fg(t){var e=pn();return dg(e,$e,t)}function dg(t,e,i){if(e=Ff(t,e,ug)[0],t=_u(Ma)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=jo(e)}catch(g){throw g===Ts?lu:g}else r=e;e=pn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(xe.flags|=2048,Cs(9,{destroy:void 0},IS.bind(null,l,i),null)),[r,c,t]}function IS(t,e){t.action=e}function hg(t){var e=pn(),i=$e;if(i!==null)return dg(e,i,t);pn(),e=e.memoizedState,i=pn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function Cs(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=xe.updateQueue,e===null&&(e=gu(),xe.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function pg(){return pn().memoizedState}function xu(t,e,i,r){var l=Yn();xe.flags|=t,l.memoizedState=Cs(1|e,{destroy:void 0},i,r===void 0?null:r)}function Su(t,e,i,r){var l=pn();r=r===void 0?null:r;var c=l.memoizedState.inst;$e!==null&&r!==null&&Lf(r,$e.memoizedState.deps)?l.memoizedState=Cs(e,c,i,r):(xe.flags|=t,l.memoizedState=Cs(1|e,c,i,r))}function mg(t,e){xu(8390656,8,t,e)}function Xf(t,e){Su(2048,8,t,e)}function BS(t){xe.flags|=4;var e=xe.updateQueue;if(e===null)e=gu(),xe.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function gg(t){var e=pn().memoizedState;return BS({ref:e,nextImpl:t}),function(){if((Xe&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function vg(t,e){return Su(4,2,t,e)}function _g(t,e){return Su(4,4,t,e)}function xg(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Sg(t,e,i){i=i!=null?i.concat([t]):null,Su(4,4,xg.bind(null,e,t),i)}function kf(){}function yg(t,e){var i=pn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&Lf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function Mg(t,e){var i=pn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&Lf(e,r[1]))return r[0];if(r=t(),Fr){ne(!0);try{t()}finally{ne(!1)}}return i.memoizedState=[r,e],r}function qf(t,e,i){return i===void 0||(ya&1073741824)!==0&&(Ue&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=Nv(),xe.lanes|=t,ir|=t,i)}function Eg(t,e,i,r){return ui(i,e)?i:Qa.current!==null?(t=qf(t,i,r),ui(t,e)||(_n=!0),t):(ya&106)===0||(ya&1073741824)!==0&&(Ue&261930)===0?(_n=!0,t.memoizedState=i):(t=Nv(),xe.lanes|=t,ir|=t,e)}function Tg(t,e,i,r,l){var c=Ht.p;Ht.p=c!==0&&8>c?c:8;var g=Et.T,E={};E.types=g!==null?g.types:null,Et.T=E,jf(t,!1,e,i);try{var N=l(),Z=Et.S;if(Z!==null&&Z(E,N),N!==null&&typeof N=="object"&&typeof N.then=="function"){var ot=LS(N,r);Zo(t,e,ot,pi(t))}else Zo(t,e,r,pi(t))}catch(xt){Zo(t,e,{then:function(){},status:"rejected",reason:xt},pi())}finally{Ht.p=c,g!==null&&E.types!==null&&(g.types=E.types),Et.T=g}}function FS(){}function Yf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=bg(t).queue;Tg(t,l,e,P,i===null?FS:function(){return Ag(t),i(r)})}function bg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:P,baseState:P,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:P},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Ag(t){var e=bg(t);e.next===null&&(e=t.alternate.memoizedState),Zo(t,e.next.queue,{},pi())}function Wf(){return Ln(Ws)}function Rg(){return pn().memoizedState}function Cg(){return pn().memoizedState}function HS(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=pi();t=Za(i);var r=Ka(e,t,i);r!==null&&(ii(r,e,i),Xo(r,e,i)),e={cache:yf()},t.payload=e;return}e=e.return}}function VS(t,e,i){var r=pi();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},yu(t)?Dg(e,i):(i=df(t,e,i,r),i!==null&&(ii(i,t,r),Ug(i,e,r)))}function wg(t,e,i){var r=pi();Zo(t,e,i,r)}function Zo(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(yu(t))Dg(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var g=e.lastRenderedState,E=c(g,i);if(l.hasEagerState=!0,l.eagerState=E,ui(E,g))return Jl(t,e,l,0),rn===null&&Ql(),!1}catch{}finally{}if(i=df(t,e,l,r),i!==null)return ii(i,t,r),Ug(i,e,r),!0}return!1}function jf(t,e,i,r){if(r={lane:2,revertLane:Bd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},yu(t)){if(e)throw Error(s(479))}else e=df(t,i,r,2),e!==null&&ii(e,t,2)}function yu(t){var e=t.alternate;return t===xe||e!==null&&e===xe}function Dg(t,e){As=pu=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function Ug(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,X(t,i)}}var Mu={readContext:Ln,use:vu,useCallback:dn,useContext:dn,useEffect:dn,useImperativeHandle:dn,useLayoutEffect:dn,useInsertionEffect:dn,useMemo:dn,useReducer:dn,useRef:dn,useState:dn,useDebugValue:dn,useDeferredValue:dn,useTransition:dn,useSyncExternalStore:dn,useId:dn,useHostTransitionStatus:dn,useFormState:dn,useActionState:dn,useOptimistic:dn,useMemoCache:dn,useCacheRefresh:dn,useEffectEvent:dn},Ng={readContext:Ln,use:vu,useCallback:function(t,e){return Yn().memoizedState=[t,e===void 0?null:e],t},useContext:Ln,useEffect:mg,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,xu(4194308,4,xg.bind(null,e,t),i)},useLayoutEffect:function(t,e){return xu(4194308,4,t,e)},useInsertionEffect:function(t,e){xu(4,2,t,e)},useMemo:function(t,e){var i=Yn();e=e===void 0?null:e;var r=t();if(Fr){ne(!0);try{t()}finally{ne(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Yn();if(i!==void 0){var l=i(e);if(Fr){ne(!0);try{i(e)}finally{ne(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=VS.bind(null,xe,t),[r.memoizedState,t]},useRef:function(t){var e=Yn();return t={current:t},e.memoizedState=t},useState:function(t){t=Vf(t);var e=t.queue,i=wg.bind(null,xe,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:kf,useDeferredValue:function(t,e){var i=Yn();return qf(i,t,e)},useTransition:function(){var t=Vf(!1);return t=Tg.bind(null,xe,t.queue,!0,!1),Yn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=xe,l=Yn();if(Re){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),rn===null)throw Error(s(349));(Ue&127)!==0||$m(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,mg(eg.bind(null,r,c,t),[t]),r.flags|=2048,Cs(9,{destroy:void 0},tg.bind(null,r,c,i,e),null),i},useId:function(){var t=Yn(),e=rn.identifierPrefix;if(Re){var i=Qi,r=Ki;i=(r&~(1<<32-mn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=mu++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=OS++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Wf,useFormState:cg,useActionState:cg,useOptimistic:function(t){var e=Yn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=jf.bind(null,xe,!0,i),i.dispatch=e,[t,e]},useMemoCache:Bf,useCacheRefresh:function(){return Yn().memoizedState=HS.bind(null,xe)},useEffectEvent:function(t){var e=Yn(),i={impl:t};return e.memoizedState=i,function(){if((Xe&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},Lg={readContext:Ln,use:vu,useCallback:yg,useContext:Ln,useEffect:Xf,useImperativeHandle:Sg,useInsertionEffect:vg,useLayoutEffect:_g,useMemo:Mg,useReducer:_u,useRef:pg,useState:function(){return _u(Ma)},useDebugValue:kf,useDeferredValue:function(t,e){var i=pn();return Eg(i,$e.memoizedState,t,e)},useTransition:function(){var t=_u(Ma)[0],e=pn().memoizedState;return[typeof t=="boolean"?t:jo(t),e]},useSyncExternalStore:Jm,useId:Rg,useHostTransitionStatus:Wf,useFormState:fg,useActionState:fg,useOptimistic:function(t,e){var i=pn();return ag(i,$e,t,e)},useMemoCache:Bf,useCacheRefresh:Cg,useEffectEvent:gg},GS={readContext:Ln,use:vu,useCallback:yg,useContext:Ln,useEffect:Xf,useImperativeHandle:Sg,useInsertionEffect:vg,useLayoutEffect:_g,useMemo:Mg,useReducer:Hf,useRef:pg,useState:function(){return Hf(Ma)},useDebugValue:kf,useDeferredValue:function(t,e){var i=pn();return $e===null?qf(i,t,e):Eg(i,$e.memoizedState,t,e)},useTransition:function(){var t=Hf(Ma)[0],e=pn().memoizedState;return[typeof t=="boolean"?t:jo(t),e]},useSyncExternalStore:Jm,useId:Rg,useHostTransitionStatus:Wf,useFormState:hg,useActionState:hg,useOptimistic:function(t,e){var i=pn();return $e!==null?ag(i,$e,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:Cg,useEffectEvent:gg};function Zf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:L({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Kf={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=pi(),l=Za(r);l.payload=e,i!=null&&(l.callback=i),e=Ka(t,l,r),e!==null&&(ii(e,t,r),Xo(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=pi(),l=Za(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Ka(t,l,r),e!==null&&(ii(e,t,r),Xo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=pi(),r=Za(i);r.tag=2,e!=null&&(r.callback=e),e=Ka(t,r,i),e!==null&&(ii(e,t,i),Xo(e,t,i))}};function Og(t,e,i,r,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,g):e.prototype&&e.prototype.isPureReactComponent?!Po(i,r)||!Po(l,c):!0}function Pg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Kf.enqueueReplaceState(e,e.state,null)}function Hr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=L({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function zg(t){Kl(t)}function Ig(t){console.error(t)}function Bg(t){Kl(t)}function Eu(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Fg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Qf(t,e,i){return i=Za(i),i.tag=3,i.payload={element:null},i.callback=function(){Eu(t,e)},i}function Hg(t){return t=Za(t),t.tag=3,t}function Vg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Fg(e,i,r)}}var g=i.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Fg(e,i,r),typeof l!="function"&&(ar===null?ar=new Set([this]):ar.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function XS(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&Nr(e,i,l,!0),i=On.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Hn===null?ku():i.alternate===null&&hn===0&&(hn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===uu?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),Pd(t,r,l)),!1;case 22:return i.flags|=65536,r===uu?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),Pd(t,r,l)),!1}throw Error(s(435,i.tag))}return Pd(t,r,l),ku(),!1}if(Re)return e=On.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==vf&&(t=Error(s(422),{cause:r}),Bo(Ei(t,i)))):(r!==vf&&(e=Error(s(423),{cause:r}),Bo(Ei(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=Ei(r,i),l=Qf(t.stateNode,r,l),Rf(t,l),hn!==4&&(hn=2)),!1;var c=Error(s(520),{cause:r});if(c=Ei(c,i),il===null?il=[c]:il.push(c),hn!==4&&(hn=2),e===null)return!0;r=Ei(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Qf(i.stateNode,r,t),Rf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ar===null||!ar.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Hg(l),Vg(l,t,i,r),Rf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Jf=Error(s(461)),_n=!1;function En(t,e,i,r){e.child=t===null?qm(e,null,i,r):Br(e,t.child,i,r)}function Gg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var g={};for(var E in r)E!=="ref"&&(g[E]=r[E])}else g=r;return Lr(e),r=Of(t,e,i,g,c,l),E=Pf(),t!==null&&!_n?(zf(t,e,l),Ea(t,e,l)):(Re&&E&&nu(e),e.flags|=1,En(t,e,r,l),e.child)}function Xg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!hf(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,kg(t,e,c,r,l)):(t=tu(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!sd(t,l)){var g=c.memoizedProps;if(i=i.compare,i=i!==null?i:Po,i(g,r)&&t.ref===e.ref)return Ea(t,e,l)}return e.flags|=1,t=va(c,r),t.ref=e.ref,t.return=e,e.child=t}function kg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(Po(c,r)&&t.ref===e.ref)if(_n=!1,e.pendingProps=r=c,sd(t,l))(t.flags&131072)!==0&&(_n=!0);else return e.lanes=t.lanes,Ea(t,e,l)}return $f(t,e,i,r,l)}function qg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return Yg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&ou(e,c!==null?c.cachePool:null),c!==null?jm(e,c):wf(),Zm(e);else return r=e.lanes=536870912,Yg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(ou(e,c.cachePool),jm(e,c),$a(),e.memoizedState=null):(t!==null&&ou(e,null),wf(),$a());return En(t,e,l,i),e.child}function Ko(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Yg(t,e,i,r,l){var c=Ef();return c=c===null?null:{parent:gn._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&ou(e,null),wf(),Zm(e),t!==null&&Nr(t,e,r,!0),e.childLanes=l,null}function Tu(t,e){return e=bu({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Wg(t,e,i){return Br(e,t.child,null,i),t=Tu(e,e.pendingProps),t.flags|=2,ci(e),e.memoizedState=null,t}function kS(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Re){if(r.mode==="hidden")return t=Tu(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Ko(null,t);if(Uf(e),(t=sn)?(t=x_(t,Ai),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Xa!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},i=Dm(t),i.return=e,e.child=i,Rn=e,sn=null)):t=null,t===null)throw qa(e);return e.lanes=536870912,null}return Tu(e,r)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(Uf(e),l)if(e.flags&256)e.flags&=-257,e=Wg(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(_n||Nr(t,e,i,!1),l=(i&t.childLanes)!==0,_n||l){if(Qa.current===null){if(r=rn,r!==null&&(g=tt(r,i),g!==0&&g!==c.retryLane))throw c.retryLane=g,Cr(t,g),ii(r,t,g),Jf;ku()}e=Wg(t,e,i)}else t=c.treeContext,sn=Ci(g.nextSibling),Rn=e,Re=!0,ka=null,Ai=!1,t!==null&&Lm(e,t),e=Tu(e,r),e.flags|=134221824;return e}return t=va(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ws(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function $f(t,e,i,r,l){return Lr(e),i=Of(t,e,i,r,void 0,l),r=Pf(),t!==null&&!_n?(zf(t,e,l),Ea(t,e,l)):(Re&&r&&nu(e),e.flags|=1,En(t,e,i,l),e.child)}function jg(t,e,i,r,l,c){return Lr(e),e.updateQueue=null,i=Qm(e,r,i,l),Km(t),r=Pf(),t!==null&&!_n?(zf(t,e,c),Ea(t,e,c)):(Re&&r&&nu(e),e.flags|=1,En(t,e,i,c),e.child)}function Zg(t,e,i,r,l){if(Lr(e),e.stateNode===null){var c=xs,g=i.contextType;typeof g=="object"&&g!==null&&(c=Ln(g)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Kf,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},bf(e),g=i.contextType,c.context=typeof g=="object"&&g!==null?Ln(g):xs,c.state=e.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Zf(e,i,g,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&Kf.enqueueReplaceState(c,c.state,null),qo(e,r,c,l),ko(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,N=Hr(i,E);c.props=N;var Z=c.context,ot=i.contextType;g=xs,typeof ot=="object"&&ot!==null&&(g=Ln(ot));var xt=i.getDerivedStateFromProps;ot=typeof xt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,ot||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||Z!==g)&&Pg(e,c,r,g),ja=!1;var W=e.memoizedState;c.state=W,qo(e,r,c,l),ko(),Z=e.memoizedState,E||W!==Z||ja?(typeof xt=="function"&&(Zf(e,i,xt,r),Z=e.memoizedState),(N=ja||Og(e,i,N,r,W,Z,g))?(ot||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=Z),c.props=r,c.state=Z,c.context=g,r=N):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,Af(t,e),g=e.memoizedProps,ot=Hr(i,g),c.props=ot,xt=e.pendingProps,W=c.context,Z=i.contextType,N=xs,typeof Z=="object"&&Z!==null&&(N=Ln(Z)),E=i.getDerivedStateFromProps,(Z=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==xt||W!==N)&&Pg(e,c,r,N),ja=!1,W=e.memoizedState,c.state=W,qo(e,r,c,l),ko();var at=e.memoizedState;g!==xt||W!==at||ja||t!==null&&t.dependencies!==null&&ru(t.dependencies)?(typeof E=="function"&&(Zf(e,i,E,r),at=e.memoizedState),(ot=ja||Og(e,i,ot,r,W,at,N)||t!==null&&t.dependencies!==null&&ru(t.dependencies))?(Z||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,at,N),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,at,N)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=at),c.props=r,c.state=at,c.context=N,r=ot):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,ws(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Br(e,t.child,null,l),e.child=Br(e,null,i,l)):En(t,e,i,l),e.memoizedState=c.state,t=e.child):t=Ea(t,e,l),t}function Kg(t,e,i,r){return Dr(),e.flags|=256,En(t,e,i,r),e.child}var td={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ed(t){return{baseLanes:t,cachePool:Fm()}}function nd(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=hi),t}function Qg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(Pn.current&2)!==0),g&&(l=!0,e.flags&=-129),g=(e.flags&32)!==0,e.flags&=-33,t===null){if(Re){if(l?Ja(e):$a(),(t=sn)?(t=x_(t,Ai),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Xa!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},i=Dm(t),i.return=e,e.child=i,Rn=e,sn=null)):t=null,t===null)throw qa(e);return eh(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?($a(),l=e.mode,c=bu({mode:"hidden",children:c},l),r=wr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=ed(i),r.childLanes=nd(t,g,i),e.memoizedState=td,Ko(null,r)):(Ja(e),id(e,c))}var E=t.memoizedState;if(E!==null){var N=E.dehydrated;if(N!==null)return qS(t,e,c,g,r,N,E,i)}return l?($a(),l=r.fallback,c=e.mode,E=t.child,N=E.sibling,r=va(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,N!==null?l=va(N,l):(l=wr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Ko(null,r),r=e.child,l=t.child.memoizedState,l===null?l=ed(i):(c=l.cachePool,c!==null?(E=gn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Fm(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=nd(t,g,i),e.memoizedState=td,Ko(t.child,r)):(Ja(e),i=t.child,t=i.sibling,i=va(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(g=e.deletions,g===null?(e.deletions=[t],e.flags|=16):g.push(t)),e.child=i,e.memoizedState=null,i)}function id(t,e){return e=bu({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function bu(t,e){return t=$n(22,t,null,e),t.lanes=0,t}function Au(t,e,i){return Br(e,t.child,null,i),t=id(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function qS(t,e,i,r,l,c,g,E){if(i)return e.flags&256?(Ja(e),e.flags&=-257,Au(t,e,E)):e.memoizedState!==null?($a(),e.child=t.child,e.flags|=128,null):($a(),c=l.fallback,g=e.mode,l=bu({mode:"visible",children:l.children},g),c=wr(c,g,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Br(e,t.child,null,E),l=e.child,l.memoizedState=ed(E),l.childLanes=nd(t,r,E),e.memoizedState=td,Ko(null,l));if(Ja(e),eh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var N=r.dgst;return r=N,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Bo({value:l,source:null,stack:null})),Au(t,e,E)}if(_n||Nr(t,e,E,!1),r=(E&t.childLanes)!==0,_n||r){if(Qa.current!==null)return Au(t,e,E);if(r=rn,r!==null&&(l=tt(r,E),l!==0&&l!==g.retryLane))throw g.retryLane=l,Cr(t,l),ii(r,t,l),Jf;return th(c)||ku(),Au(t,e,E)}return th(c)?(e.flags|=192,e.child=t.child,null):(t=g.treeContext,sn=Ci(c.nextSibling),Rn=e,Re=!0,ka=null,Ai=!1,t!==null&&Lm(e,t),e=id(e,l.children),e.flags|=134221824,e)}function Jg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),au(t.return,e,i)}function $g(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&hu(i)===null&&(e=t),t=t.sibling}return e}function Ru(t,e,i,r,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(g.isBackwards=e,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=i,g.tailMode=l,g.treeForkCount=c)}function ad(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function rd(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var g=Pn.current;if(e.flags&128)return Yo(e,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,e.flags|=128):g&=1,Yo(e,g),l==="backwards"&&t!==null?(ad(t),En(t,e,r,i),ad(t)):En(t,e,r,i),r=Re?Io:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Jg(t,i,e);else if(t.tag===19)Jg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=$g(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,ad(e)),Ru(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&hu(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}Ru(e,!0,i,null,c,r);break;case"together":Ru(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=$g(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),Ru(e,!1,l,i,c,r)}return e.child}function tv(t,e,i){var r=e.pendingProps;return Ya(e,e.type,r.value),En(t,e,r.children,i),e.child}function Ea(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),ir|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(Nr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=va(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=va(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function sd(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&ru(t)))}function YS(t,e,i){switch(e.tag){case 3:U(e,e.stateNode.containerInfo),Ya(e,gn,t.memoizedState.cache),Dr();break;case 27:case 5:it(e);break;case 4:U(e,e.stateNode.containerInfo);break;case 10:Ya(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Uf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ja(e),e.flags|=128,null;r=Nr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Qg(t,e,i):(Ja(e),t=Ea(t,e,i),t!==null?t.sibling:null)}Ja(e);break;case 19:if(e.flags&128)return rd(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(Nr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return rd(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Yo(e,Pn.current),r)break;return null;case 22:return e.lanes=0,qg(t,e,i,e.pendingProps);case 24:Ya(e,gn,t.memoizedState.cache)}return Ea(t,e,i)}function ev(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)_n=!0;else{if(!sd(t,i)&&(e.flags&128)===0)return _n=!1,YS(t,e,i);_n=(t.flags&131072)!==0}else _n=!1,Re&&(e.flags&1048576)!==0&&Nm(e,Io,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=zr(e.elementType),e.type=t,typeof t=="function")hf(t)?(r=Hr(t,r),e.tag=1,e=Zg(null,e,t,r,i)):(e.tag=0,e=$f(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===k){e.tag=11,e=Gg(null,e,t,r,i);break t}else if(l===vt){e.tag=14,e=Xg(null,e,t,r,i);break t}else if(l===J){e.tag=10,e.type=t,e=tv(null,e,i);break t}}throw e=zt(t)||t,Error(s(306,e,""))}}return e;case 0:return $f(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Hr(r,e.pendingProps),Zg(t,e,r,l,i);case 3:t:{if(U(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,Af(t,e),qo(e,r,null,i);var g=e.memoizedState;if(r=g.cache,Ya(e,gn,r),r!==c.cache&&Sf(e,[gn],i,!0),ko(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=Kg(t,e,r,i);break t}else if(r!==l){l=Ei(Error(s(424)),e),Bo(l),e=Kg(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(sn=Ci(t.firstChild),Rn=e,Re=!0,ka=null,Ai=!0,i=qm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(Dr(),r===l){e=Ea(t,e,i);break t}En(t,e,r,i)}e=e.child}return e;case 26:return ws(t,e),t===null?(i=A_(e.type,null,e.pendingProps,null))?e.memoizedState=i:Re||(e.stateNode=r_(e.type,e.pendingProps,qe.current,e)):e.memoizedState=A_(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return it(e),t===null&&Re&&(r=e.stateNode=M_(e.type,e.pendingProps,qe.current),Rn=e,Ai=!0,l=sn,or(e.type)?(nh=l,sn=Ci(r.firstChild)):sn=l),En(t,e,e.pendingProps.children,i),ws(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Re&&((l=r=sn)&&(r=Hy(r,e.type,e.pendingProps,Ai),r!==null?(e.stateNode=r,Rn=e,sn=Ci(r.firstChild),Ai=!1,l=!0):l=!1),l||qa(e)),it(e),l=e.type,c=e.pendingProps,g=t!==null?t.memoizedProps:null,r=c.children,Wd(l,c)?r=null:g!==null&&Wd(l,g)&&(e.flags|=32),e.memoizedState!==null&&(l=Of(t,e,PS,null,null,i),Ws._currentValue=l),ws(t,e),En(t,e,r,i),e.child;case 6:return t===null&&Re&&((t=i=sn)&&(i=Vy(i,e.pendingProps,Ai),i!==null?(e.stateNode=i,Rn=e,sn=null,t=!0):t=!1),t||qa(e)),null;case 13:return Qg(t,e,i);case 4:return U(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Br(e,null,r,i):En(t,e,r,i),e.child;case 11:return Gg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,ws(t,e),En(t,e,r,i),e.child;case 8:return En(t,e,e.pendingProps.children,i),e.child;case 12:return En(t,e,e.pendingProps.children,i),e.child;case 10:return tv(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Lr(e),l=Ln(l),r=r(l),e.flags|=1,En(t,e,r,i),e.child;case 14:return Xg(t,e,e.type,e.pendingProps,i);case 15:return kg(t,e,e.type,e.pendingProps,i);case 19:return rd(t,e,i);case 31:return kS(t,e,i);case 22:return qg(t,e,i,e.pendingProps);case 24:return Lr(e),r=Ln(gn),t===null?(l=Ef(),l===null&&(l=rn,c=yf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},bf(e),Ya(e,gn,l)):((t.lanes&i)!==0&&(Af(t,e),qo(e,null,null,i),ko()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Ya(e,gn,r)):(r=c.cache,Ya(e,gn,r),r!==l.cache&&Sf(e,[gn],i,!0))),En(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:Re&&nu(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:ws(t,e),En(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function Ta(t){t.flags|=4}function od(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?D_(e,r):D_(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(zv())t.flags|=8192;else throw Ir=uu,Tf}else t.flags&=-16777217}function nv(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!U_(e))if(zv())t.flags|=8192;else throw Ir=uu,Tf}function Cu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?ht():536870912,t.lanes|=e,Os|=e)}function Qo(t,e){if(!Re)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function on(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function WS(t,e,i){var r=e.pendingProps;switch(gf(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return on(e),null;case 1:return on(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),Sa(gn),T(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ms(e)?Ta(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,_f())),on(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(Ta(e),c!==null?(on(e),nv(e,c)):(on(e),od(e,l,null,r,i))):c?c!==t.memoizedState?(Ta(e),on(e),nv(e,c)):(on(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ta(e),on(e),od(e,l,t,r,i)),null;case 27:if(mt(e),i=qe.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&Ta(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return on(e),e.subtreeFlags&=-33554433,null}t=Pt.current,Ms(e)?Om(e):(t=M_(l,r,i),e.stateNode=t,Ta(e))}return on(e),e.subtreeFlags&=-33554433,null;case 5:if(mt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&Ta(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return on(e),e.subtreeFlags&=-33554433,null}if(c=Pt.current,Ms(e))Om(e);else{var g=ll(qe.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(l,{is:r.is}):g.createElement(l)}}c[Rt]=e,c[Wt]=r;t:for(g=e.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break t;for(;g.sibling===null;){if(g.return===null||g.return===e)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}e.stateNode=c;t:switch(In(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ta(e)}}return on(e),e.subtreeFlags&=-33554433,od(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&Ta(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=qe.current,Ms(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=Rn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Rt]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||e_(t.nodeValue,i)),t||qa(e,!0)}else t=ll(t).createTextNode(r),t[Rt]=e,e.stateNode=t}return on(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=Ms(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Rt]=e}else Dr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;on(e),t=!1}else i=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(ci(e),e):(ci(e),null);if((e.flags&128)!==0)throw Error(s(558))}return on(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Ms(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Rt]=e}else Dr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;on(e),l=!1}else l=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ci(e),e):(ci(e),null)}return ci(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),Cu(e,e.updateQueue),on(e),null);case 4:return T(),t===null&&Gd(e.stateNode.containerInfo),e.flags|=67108864,on(e),null;case 10:return Sa(e.type),on(e),null;case 19:if(Nf(e),r=e.memoizedState,r===null)return on(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Qo(r,!1);else{if(hn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=hu(t),c!==null){for(e.flags|=128,Qo(r,!1),t=c.updateQueue,e.updateQueue=t,Cu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)wm(i,t),i=i.sibling;return Yo(e,Pn.current&1|2),Re&&_a(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&V()>Hu&&(e.flags|=128,l=!0,Qo(r,!1),e.lanes=4194304)}else{if(!l)if(t=hu(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,Cu(e,t),Qo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Re)return on(e),null}else 2*V()-r.renderingStartTime>Hu&&i!==536870912&&(e.flags|=128,l=!0,Qo(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=V(),t.sibling=null,c=Pn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||Re?Yo(e,c):(i=c,oe(On,e),oe(Pn,i),Hn===null&&(Hn=e)),Re&&_a(e,r.treeForkCount),t}return on(e),null;case 22:case 23:return ci(e),Df(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(on(e),e.subtreeFlags&6&&(e.flags|=8192)):on(e),i=e.updateQueue,i!==null&&Cu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&Ot(Pr),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),Sa(gn),on(e),null;case 25:return null;case 30:return e.flags|=33554432,on(e),null}throw Error(s(156,e.tag))}function jS(t,e){switch(gf(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Sa(gn),T(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return mt(e),null;case 31:if(e.memoizedState!==null){if(ci(e),e.alternate===null)throw Error(s(340));Dr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ci(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));Dr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Nf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return T(),null;case 10:return Sa(e.type),null;case 22:case 23:return ci(e),Df(),t!==null&&Ot(Pr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Sa(gn),null;case 25:return null;default:return null}}function iv(t,e){switch(gf(e),e.tag){case 3:Sa(gn),T();break;case 26:case 27:case 5:mt(e);break;case 4:T();break;case 31:e.memoizedState!==null&&ci(e);break;case 13:ci(e);break;case 19:Nf(e);break;case 10:Sa(e.type);break;case 22:case 23:ci(e),Df(),t!==null&&Ot(Pr);break;case 24:Sa(gn)}}function Jo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,g=i.inst;r=c(),g.destroy=r}i=i.next}while(i!==l)}}catch(E){Qe(e,e.return,E)}}function tr(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var g=r.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,l=e;var N=i,Z=E;try{Z()}catch(ot){Qe(l,N,ot)}}}r=r.next}while(r!==c)}}catch(ot){Qe(e,e.return,ot)}}function av(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{Wm(e,i)}catch(r){Qe(t,t.return,r)}}}function rv(t,e,i){i.props=Hr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Qe(t,e,r)}}function Ji(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=ma(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=d_(c)),r=l.ref;break;case 7:if(t.stateNode===null){var g=new mi(t);p(t.child,!1,By,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){Qe(t,e,E)}}function zn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Qe(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Qe(t,e,l)}else i.current=null}function wu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)__(t.stateNode,e[i])}function sv(t){for(var e=t.return;e!==null&&(ud(e)&&__(t.stateNode,e.stateNode),!ld(e));)e=e.return}function $o(t){for(var e=t.return;e!==null&&(ud(e)&&Fy(t.stateNode,e.stateNode),!ld(e));)e=e.return}function ld(t){return t.tag===5||t.tag===3||t.tag===27}function ud(t){return t&&t.tag===7&&t.stateNode!==null}function cd(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Qe(t,t.return,l)}}function fd(t,e,i){try{var r=t.stateNode;Sy(r,t.type,i,e),r[Wt]=e}catch(l){Qe(t,t.return,l)}}function ov(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&or(t.type)||t.tag===4}function dd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||ov(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&or(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function hd(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Zi)),wu(t,r),Pe=!0;else if(l!==4&&(l===27&&(wu(t,r),r=null,or(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(hd(t,e,i,r),t=t.sibling;t!==null;)hd(t,e,i,r),t=t.sibling}function Du(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),wu(t,r),Pe=!0;else if(l!==4&&(l===27&&(wu(t,r),r=null,or(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(Du(t,e,i,r),t=t.sibling;t!==null;)Du(t,e,i,r),t=t.sibling}function lv(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);In(e,r,i),e[Rt]=t,e[Wt]=i}catch(c){Qe(t,t.return,c)}}var Uu=!1,fi=null;function uv(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Uu=!0)}var $i=null;function cv(){var t=$i;return $i=null,t}var ti=0;function Ds(t,e,i,r,l){return ti=0,fv(t.child,e,i,r,l)}function fv(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var E=Kd(g);r.push(E),E.view&&(c=!0)}else c||Kd(g).view&&(c=!0);Uu=!0,c_(g,ti===0?e:e+"_"+ti,i),ti++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||fv(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function ta(t,e){for(;t!==null;)t.tag===5?f_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||ta(t.child,e)),t=t.sibling}function Nu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Nu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=ga(e.default,e.share),e!=="none"&&(Ds(t,i,e,null,!1)||ta(t.child,!1))}t=t.sibling}}function pd(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=ma(r,i),c=ga(r.default,i.paired?r.share:r.enter);c!=="none"?Ds(t,l,c,null,!1)?(Nu(t),i.paired||e||Bs(t,r.onEnter)):ta(t.child,!1):Nu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pd(t,e),t=t.sibling;else Nu(t)}function md(t){if(fi!==null&&fi.size!==0){var e=fi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=ga(i.default,i.share);if(c!=="none"&&(Ds(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Bs(t,i.onShare)):ta(t.child,!1)),e.delete(r),e.size===0)break}}}md(t)}t=t.sibling}}}function gd(t){if(t.tag===30){var e=t.memoizedProps,i=ma(e,t.stateNode),r=fi!==null?fi.get(i):void 0,l=ga(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(Ds(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,fi.delete(i),Bs(t,e.onShare)):Bs(t,e.onExit):ta(t.child,!1)),fi!==null&&md(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gd(t),t=t.sibling;else fi!==null&&md(t)}function dv(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=ma(e,t.stateNode);e=ga(e.default,e.update),t.flags&=-5,e!=="none"&&Ds(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&dv(t);t=t.sibling}}function vd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,ta(t.child,!1))}vd(t)}t=t.sibling}}function Lu(t){if(t.tag===30)t.stateNode.paired=null,ta(t.child,!1),vd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Lu(t),t=t.sibling;else vd(t)}function hv(t){for(t=t.child;t!==null;)t.tag===30?ta(t.child,!1):(t.subtreeFlags&33554432)!==0&&hv(t),t=t.sibling}function _d(t,e,i,r,l,c,g){for(var E=!1;e!==null;){if(e.tag===5){var N=e.stateNode;if(c!==null&&ti<c.length){var Z=c[ti],ot=Kd(N);(Z.view||ot.view)&&(E=!0);var xt;if(xt=(t.flags&4)===0)if(ot.clip)xt=!0;else{xt=Z.rect;var W=ot.rect;xt=xt.y!==W.y||xt.x!==W.x||xt.height!==W.height||xt.width!==W.width}xt&&(t.flags|=4),ot.abs?ot=!Z.abs:(Z=Z.rect,ot=ot.rect,ot=Z.height!==ot.height||Z.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&c_(N,ti===0?i:i+"_"+ti,l),E&&(t.flags&4)!==0||($i===null&&($i=[]),$i.push(N,ti===0?r:r+"_"+ti,e.memoizedProps)),ti++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&g?t.flags|=e.flags&32:_d(t,e.child,i,r,l,c,g)&&(E=!0));e=e.sibling}return E}function pv(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=ma(i,r),c=ga(i.default,i.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;ti=0,l=_d(r,E,l,l,c,g,!1),(t.flags&4)!==0&&l&&Bs(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&pv(t);t=t.sibling}}var Cn=!1,We=!1,ea=!1,xd=!1,mv=typeof WeakSet=="function"?WeakSet:Set,wn=null,na=!1,tl=!1,Ou=!1,Sd=!1;function ZS(t,e,i){if(t=t.containerInfo,qd=js,t=xm(t),sf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var E=0,N=-1,Z=-1,ot=0,xt=0,W=t,at=null;e:for(;;){for(var Bt;W!==r||c!==0&&W.nodeType!==3||(N=E+c),W!==g||l!==0&&W.nodeType!==3||(Z=E+l),W.nodeType===3&&(E+=W.nodeValue.length),(Bt=W.firstChild)!==null;)at=W,W=Bt;for(;;){if(W===t)break e;if(at===r&&++ot===c&&(N=E),at===g&&++xt===l&&(Z=E),(Bt=W.nextSibling)!==null)break;W=at,at=W.parentNode}W=Bt}r=N===-1||Z===-1?null:{start:N,end:Z}}else r=null}r=r||{start:0,end:0}}else r=null;for(Yd={focusedElem:t,selectionRange:r},js=!1,i=(i&335544064)===i,wn=e,e=i?9270:1024;wn!==null;){if(t=wn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&gd(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&uv(t),Pu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&gd(r),Pu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&uv(t),Pu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,wn=r):(i&&dv(t),Pu(i))}}fi=null}function Pu(t){for(;wn!==null;){var e=wn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var g=Hr(e.type,l);i=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){Qe(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)$d(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":$d(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ma(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=ga(l.default,l.update),l!=="none"&&Ds(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,wn=r;break}wn=e.return}}function gv(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:ia(t,i),r&4&&Jo(5,i);break;case 1:if(ia(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(g){Qe(i,i.return,g)}else{var l=Hr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Qe(i,i.return,g)}}r&64&&av(i),r&512&&Ji(i,i.return);break;case 3:if(ia(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{Wm(t,e)}catch(g){Qe(i,i.return,g)}}break;case 27:e===null&&r&4&&lv(i);case 26:case 5:ia(t,i),e===null&&r&4&&cd(i),r&512&&Ji(i,i.return);break;case 12:ia(t,i);break;case 31:ia(t,i),r&4&&Sv(t,i);break;case 13:ia(t,i),r&4&&yv(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=oy.bind(null,i),Gy(t,i))));break;case 22:if(r=i.memoizedState!==null||Cn,!r){var c=e!==null&&e.memoizedState!==null||We;e=Cn,l=We,Cn=r,(We=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Fi(t,i,r)):ia(t,i),Cn=e,We=l}break;case 30:ia(t,i),r&512&&Ji(i,i.return);break;case 7:r&512&&Ji(i,i.return);default:ia(t,i)}}function yd(t,e){for(t=t.child;t!==null;)vv(t,e),t=t.sibling}function vv(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(N){Qe(t,t.return,N)}Md(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Pe=!0}catch(N){Qe(t,t.return,N)}break;case 18:try{var E=t.stateNode;e?u_(E,!0):u_(t.stateNode,!1)}catch(N){Qe(t,t.return,N)}break;case 22:case 23:t.memoizedState===null&&yd(t,e);break;default:yd(t,e)}}function Md(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:vv(i,r);break t;case 22:i.memoizedState===null&&Md(i,r);break t;default:Md(i,r)}}t=t.sibling}}function _v(t){var e=t.alternate;e!==null&&(t.alternate=null,_v(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&ae(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var un=null,ei=!1;function Ii(t,e,i){for(i=i.child;i!==null;)xv(t,e,i),i=i.sibling}function xv(t,e,i){if(an&&typeof an.onCommitFiberUnmount=="function")try{an.onCommitFiberUnmount(ve,i)}catch{}switch(i.tag){case 26:We||zn(i,e),Ii(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!We&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:We||zn(i,e),$o(i);var r=un,l=ei;or(i.type)&&(un=i.stateNode,ei=!1),Ii(t,e,i),E_(i.stateNode,i.type,i.memoizedProps),un=r,ei=l;break;case 5:We||zn(i,e),$o(i);case 6:if(i.tag===6&&$o(i),r=un,l=ei,un=null,Ii(t,e,i),un=r,ei=l,un!==null)if(ei)try{(un.nodeType===9?un.body:un.nodeName==="HTML"?un.ownerDocument.body:un).removeChild(i.stateNode),Pe=!0}catch(c){Qe(i,e,c)}else try{un.removeChild(i.stateNode),Pe=!0}catch(c){Qe(i,e,c)}break;case 18:un!==null&&(ei?(t=un,l_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Zs(t)):l_(un,i.stateNode));break;case 4:r=un,l=ei,un=i.stateNode.containerInfo,ei=!0,Ii(t,e,i),un=r,ei=l;break;case 0:case 11:case 14:case 15:tr(2,i,e),We||tr(4,i,e),Ii(t,e,i);break;case 1:We||(zn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&rv(i,e,r)),Ii(t,e,i);break;case 21:Ii(t,e,i);break;case 22:We=(r=We)||i.memoizedState!==null,Ii(t,e,i),We=r;break;case 30:zn(i,e),Ii(t,e,i);break;case 7:We||zn(i,e),Ii(t,e,i);break;default:Ii(t,e,i)}}function Sv(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Zs(t)}catch(i){Qe(e,e.return,i)}}}function yv(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Zs(t)}catch(i){Qe(e,e.return,i)}}function KS(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new mv),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new mv),e;default:throw Error(s(435,t.tag))}}function zu(t,e){var i=KS(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=ly.bind(null,t,r);r.then(l,l)}})}function Wn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],g=t,E=e,N=E;t:for(;N!==null;){switch(N.tag){case 27:if(or(N.type)){un=N.stateNode,ei=!1;break t}break;case 5:un=N.stateNode,ei=!1;break t;case 3:case 4:un=N.stateNode.containerInfo,ei=!0;break t}N=N.return}if(un===null)throw Error(s(160));xv(g,E,c),un=null,ei=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Mv(e,t,i),e=e.sibling}var Bi=null;function Mv(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}Wn(e,t,i),jn(t),l&4&&(tr(3,t,t.return),Jo(3,t),tr(5,t,t.return));break;case 1:Wn(e,t,i),jn(t),l&512&&(We||r===null||zn(r,r.return)),l&64&&Cn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Bi,Wn(e,t,i),jn(t),l&512&&(We||r===null||zn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Cn)t.stateNode=r_(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[He]||r[Rt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),In(r,e,i),r[Rt]=t,De(r),e=r;break t;case"link":if(c=w_("link","href",l).get(e+(i.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(g,1);break e}}r=l.createElement(e),In(r,e,i),l.head.appendChild(r);break;case"meta":if(c=w_("meta","content",l).get(e+(i.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(g,1);break e}}r=l.createElement(e),In(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Rt]=t,De(r),e=r}t.stateNode=e}else Cn||sh(c,t.type,t.stateNode);else t.stateNode=C_(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||We||e.parentNode.removeChild(e)):l.count--,i===null?Cn||sh(c,t.type,t.stateNode):C_(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&fd(t,t.memoizedProps,r.memoizedProps);break;case 27:Wn(e,t,i),jn(t),l&512&&(We||r===null||zn(r,r.return)),r!==null&&l&4&&fd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=ea,ea=!1,Wn(e,t,i),ea=c,jn(t),l&512&&(We||r===null||zn(r,r.return)),t.flags&32){e=t.stateNode;try{ji(e,""),Pe=!0}catch(ot){Qe(t,t.return,ot)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,fd(t,e,r!==null?r.memoizedProps:e)),l&1024&&(xd=!0);break;case 6:if(Wn(e,t,i),jn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Pe=!0}catch(ot){Qe(t,t.return,ot)}}break;case 3:if(Pe=!1,Qu=null,c=Bi,Bi=ul(e.containerInfo),Wn(e,t,i),Bi=c,jn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Zs(e.containerInfo)}catch(ot){Qe(t,t.return,ot)}xd&&(xd=!1,Ev(t)),Pe=!1;break;case 4:l=ea,ea=Cn,r=Ha(),c=Bi,Bi=ul(t.stateNode.containerInfo),Wn(e,t,i),jn(t),Bi=c,Pe&&tl&&(Ou=!0),Pe=r,ea=l;break;case 12:Wn(e,t,i),jn(t);break;case 31:Wn(e,t,i),jn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,zu(t,e)));break;case 13:Wn(e,t,i),jn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Fu=V()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,zu(t,e)));break;case 22:c=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var E=Cn,N=We,Z=ea;Cn=E||c,ea=Z||c,We=N||g,Wn(e,t,i),We=N,ea=Z,Cn=E,jn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||g||Cn||We||(e=g||We,i=Cn,r=We,Cn=c||Cn,We=e,er(t,2),Cn=i,We=r),!c&&ea||yd(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,zu(t,i))));break;case 19:Wn(e,t,i),jn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,zu(t,e)));break;case 30:l&512&&(We||r===null||zn(r,r.return)),l=Ha(),c=tl,g=(i&335544064)===i,E=t.memoizedProps,tl=g&&ga(E.default,E.update)!=="none",Wn(e,t,i),jn(t),g&&r!==null&&Pe&&(t.flags|=4),tl=c,Pe=l;break;case 21:break;case 7:l&512&&(We||r===null||zn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Wn(e,t,i),jn(t)}}function jn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(ov(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(ud(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(ld(l))break;l=l.return}var g=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,N=dd(t);Du(t,N,E,g);break;case 5:var Z=i.stateNode;i.flags&32&&(ji(Z,""),i.flags&=-33);var ot=dd(t);Du(t,ot,Z,g);break;case 3:case 4:var xt=i.stateNode.containerInfo,W=dd(t);hd(t,W,xt,g);break;default:throw Error(s(161))}}catch(at){Qe(t,t.return,at)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Ev(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;Ev(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,js=!0,e.reset(),js=!1),t=t.sibling}}function Us(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)Tv(e,t),e=e.sibling;else pv(e)}function Tv(t,e){var i=t.alternate;if(i===null)pd(t,!1);else switch(t.tag){case 3:if(Sd=na=!1,cv(),Us(e,t),!na&&!Ou){if(t=$i,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];f_(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sd=!0}$i=null;break;case 5:Us(e,t);break;case 4:r=na,na=!1,Us(e,t),na&&(Ou=!0),na=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?pd(t,!1):Us(e,t));break;case 30:r=na,l=cv(),na=!1,Us(e,t),na&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;e=ma(c,g),g=ma(i.memoizedProps,g);var E=ga(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,ti=0,e=_d(t,i,e,g,E,c,!0),ti!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Bs(t,t.memoizedProps.onUpdate),$i=l):l!==null&&(l.push.apply(l,$i),$i=l),na=(t.flags&32)!==0?!0:r;break;default:Us(e,t)}}function ia(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)gv(t,e.alternate,e),e=e.sibling}function er(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:tr(4,i,i.return),er(i,r);break;case 1:zn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&rv(i,i.return,l),er(i,r);break;case 27:(r&2)!==0&&E_(i.stateNode,i.type,i.memoizedProps);case 5:zn(i,i.return),i.tag!==5&&i.tag!==27||$o(i),er(i,r);break;case 6:$o(i);break;case 26:zn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||We||l.parentNode.removeChild(l),er(i,r);break;case 22:i.memoizedState===null&&er(i,r);break;case 30:zn(i,i.return),er(i,r);break;case 7:zn(i,i.return);default:er(i,r)}t=t.sibling}}function Fi(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,g=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Fi(l,c,i),Jo(4,c);break;case 1:if(Fi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ot){Qe(r,r.return,ot)}if(r=c,l=r.updateQueue,l!==null){var N=r.stateNode;try{var Z=l.shared.hiddenCallbacks;if(Z!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Z.length;l++)Ym(Z[l],N)}catch(ot){Qe(r,r.return,ot)}}E&&g&64&&av(c),Ji(c,c.return);break;case 27:(i&2)!==0&&lv(c);case 5:c.tag!==5&&c.tag!==27||sv(c),Fi(l,c,i),E&&r===null&&g&4&&cd(c),Ji(c,c.return);break;case 6:sv(c);break;case 26:N=c.stateNode,c.memoizedState!==null||N===null||Cn||sh(ul(N.ownerDocument),c.type,N),Fi(l,c,i),E&&r===null&&g&4&&cd(c),Ji(c,c.return);break;case 12:Fi(l,c,i);break;case 31:Fi(l,c,i),E&&g&4&&Sv(l,c);break;case 13:Fi(l,c,i),E&&g&4&&yv(l,c);break;case 22:c.memoizedState===null&&Fi(l,c,i),Ji(c,c.return);break;case 30:Fi(l,c,i),Ji(c,c.return);break;case 7:Ji(c,c.return);default:Fi(l,c,i)}e=e.sibling}}function Ed(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Fo(i))}function Td(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Fo(t))}function Ri(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)bv(t,e,i,r),e=e.sibling;else l&&hv(e)}function bv(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Lu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:Ri(t,e,i,r),c&2048&&Jo(9,e);break;case 1:Ri(t,e,i,r);break;case 3:Ri(t,e,i,r),l&&Sd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&Fo(c)));break;case 12:if(c&2048){Ri(t,e,i,r),c=e.stateNode;try{var g=e.memoizedProps,E=g.id,N=g.onPostCommit;typeof N=="function"&&N(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Z){Qe(e,e.return,Z)}}else Ri(t,e,i,r);break;case 31:Ri(t,e,i,r);break;case 13:Ri(t,e,i,r);break;case 23:break;case 22:g=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&Lu(E),g._visibility&2?Ri(t,e,i,r):el(t,e)):(l&&E!==null&&E.memoizedState!==null&&Lu(e),g._visibility&2?Ri(t,e,i,r):(g._visibility|=2,Ns(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&Ed(E,e);break;case 24:Ri(t,e,i,r),c&2048&&Td(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(ta(c.child,!0),ta(e.child,!0))),Ri(t,e,i,r);break;default:Ri(t,e,i,r)}}function Ns(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,g=e,E=i,N=r,Z=g.flags;switch(g.tag){case 0:case 11:case 15:Ns(c,g,E,N,l),Jo(8,g);break;case 23:break;case 22:var ot=g.stateNode;g.memoizedState!==null?ot._visibility&2?Ns(c,g,E,N,l):el(c,g):(ot._visibility|=2,Ns(c,g,E,N,l)),l&&Z&2048&&Ed(g.alternate,g);break;case 24:Ns(c,g,E,N,l),l&&Z&2048&&Td(g.alternate,g);break;default:Ns(c,g,E,N,l)}e=e.sibling}}function el(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:el(i,r),l&2048&&Ed(r.alternate,r);break;case 24:el(i,r),l&2048&&Td(r.alternate,r);break;default:el(i,r)}e=e.sibling}}var Vr=8192;function Gr(t,e,i){if(t.subtreeFlags&Vr)for(t=t.child;t!==null;)Av(t,e,i),t=t.sibling}function Av(t,e,i){switch(t.tag){case 26:Gr(t,e,i),t.flags&Vr&&(t.memoizedState!==null?nM(i,Bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&L_(i,t)));break;case 5:Gr(t,e,i),t.flags&Vr&&(t=t.stateNode,(e&335544128)===e&&L_(i,t));break;case 3:case 4:var r=Bi;Bi=ul(t.stateNode.containerInfo),Gr(t,e,i),Bi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Vr,Vr=16777216,Gr(t,e,i),Vr=r):Gr(t,e,i));break;case 30:if((t.flags&Vr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,fi===null&&(fi=new Map),fi.set(r,l)}Gr(t,e,i);break;default:Gr(t,e,i)}}function Rv(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function nl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];wn=r,wv(r,t)}Rv(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Cv(t),t=t.sibling}function Cv(t){switch(t.tag){case 0:case 11:case 15:nl(t),t.flags&2048&&tr(9,t,t.return);break;case 3:nl(t);break;case 12:nl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Iu(t)):nl(t);break;default:nl(t)}}function Iu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];wn=r,wv(r,t)}Rv(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:tr(8,e,e.return),Iu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,Iu(e));break;default:Iu(e)}t=t.sibling}}function wv(t,e){for(;wn!==null;){var i=wn;switch(i.tag){case 0:case 11:case 15:tr(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Fo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,wn=r;else t:for(i=t;wn!==null;){r=wn;var l=r.sibling,c=r.return;if(_v(r),r===i){wn=null;break t}if(l!==null){l.return=c,wn=l;break t}wn=c}}}var QS={getCacheForType:function(t){var e=Ln(gn),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Ln(gn).controller.signal}},JS=typeof WeakMap=="function"?WeakMap:Map,Xe=0,rn=null,Ce=null,Ue=0,Ke=0,di=null,nr=!1,Ls=!1,bd=!1,ba=0,hn=0,ir=0,Xr=0,Bu=0,hi=0,Os=0,il=null,ni=null,Ad=!1,Fu=0,Dv=0,Hu=1/0,Vu=null,ar=null,cn=0,Hi=null,kr=null,aa=0,Rd=0,Cd=null,Uv=null,Ps=null,zs=null,Is=null,al=0,Gu=null;function pi(){return(Xe&2)!==0&&Ue!==0?Ue&-Ue:Et.T!==null?Bd():ft()}function Nv(){if(hi===0)if((Ue&536870912)===0||Re){var t=Fn;Fn<<=1,(Fn&3932160)===0&&(Fn=262144),hi=t}else hi=536870912;return t=On.current,t!==null&&(t.flags|=32),hi}function Bs(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=d_(ma(t.memoizedProps,i))),zs===null&&(zs=[]),zs.push(e.bind(null,r))}}function ii(t,e,i){(t===rn&&(Ke===2||Ke===9)||t.cancelPendingCommit!==null)&&(Fs(t,0),rr(t,Ue,hi,!1)),Zt(t,i),((Xe&2)===0||t!==rn)&&(t===rn&&((Xe&2)===0&&(Xr|=i),hn===4&&rr(t,Ue,hi,!1)),ra(t))}function Lv(t,e,i){if((Xe&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Pi(t,e),l=r?ey(t,e):Dd(t,e,!0),c=r;do{if(l===0){Ls&&!r&&rr(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!$S(i)){l=Dd(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){e=g;t:{var E=t;l=il;var N=E.current.memoizedState.isDehydrated;if(N&&(Fs(E,g).flags|=256),g=Dd(E,g,!1),g!==2&&g!==6){if(bd&&!N){E.errorRecoveryDisabledLanes|=c,Xr|=c,l=4;break t}c=ni,ni=l,c!==null&&(ni===null?ni=c:ni.push.apply(ni,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){Fs(t,0),rr(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:rr(r,e,hi,!nr);break t;case 2:ni=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=Fu+300-V(),10<l)){if(rr(r,e,hi,!nr),Oi(r,0,!0)!==0)break t;aa=e,r.timeoutHandle=Zd(Ov.bind(null,r,i,ni,Vu,Ad,e,hi,Xr,Os,nr,c,"Throttled",-0,0),l);break t}Ov(r,i,ni,Vu,Ad,e,hi,Xr,Os,nr,c,null,-0,0)}}break}while(!0);ra(t)}function Ov(t,e,i,r,l,c,g,E,N,Z,ot,xt,W,at){t.timeoutHandle=-1;var Bt=e.subtreeFlags,$t=(c&335544064)===c;if(xt=null,($t||Bt&8192||(Bt&16785408)===16785408)&&(xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},fi=null,Av(e,c,xt),$t&&(Bt=xt,$t=t.containerInfo,$t=($t.nodeType===9?$t:$t.ownerDocument).__reactViewTransition,$t!=null&&(Bt.count++,Bt.waitingForViewTransition=!0,Bt=dl.bind(Bt),$t.finished.then(Bt,Bt))),Bt=(c&62914560)===c?Fu-V():(c&4194048)===c?Dv-V():0,Bt=iM(xt,Bt),Bt!==null)){aa=c,t.cancelPendingCommit=Bt(Gv.bind(null,t,e,c,i,r,l,g,E,N,Z,ot,xt,null,W,at)),rr(t,c,g,!Z);return}Gv(t,e,c,i,r,l,g,E,N,Z,ot,xt)}function $S(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!ui(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function rr(t,e,i,r){e=Tr(t,e),e&=~Bu,e&=~Xr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-mn(l),g=1<<c;r[c]=-1,l&=~g}i!==0&&A(t,i,e)}function Xu(){return(Xe&6)===0?(rl(0),!1):!0}function wd(){if(Ce!==null){if(Ke===0)var t=Ce.return;else t=Ce,xa=Ur=null,If(t),bs=null,Go=0,t=Ce;for(;t!==null;)iv(t.alternate,t),t=t.return;Ce=null}}function Fs(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,Ey(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),aa=0,wd(),rn=t,Ce=i=va(t.current,null),Ue=e,Ke=0,di=null,nr=!1,Ls=Pi(t,e),bd=!1,Os=hi=Bu=Xr=ir=hn=0,ni=il=null,Ad=!1,ba=Tr(t,e),Ql(),i}function Pv(t,e){xe=null,Et.H=Mu,e===Ts||e===lu?(e=Gm(),Ke=3):e===Tf?(e=Gm(),Ke=4):Ke=e===Jf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,di=e,Ce===null&&(hn=1,Eu(t,Ei(e,t.current)))}function zv(){var t=On.current;return t===null?!0:(Ue&4194048)===Ue?Hn===null:(Ue&62914560)===Ue||(Ue&536870912)!==0?t===Hn:!1}function Iv(){var t=Et.H;return Et.H=Mu,t===null?Mu:t}function Bv(){var t=Et.A;return Et.A=QS,t}function ku(){hn=4,nr||(Ue&4194048)!==Ue&&On.current!==null||(Ls=!0),(ir&134217727)===0&&(Xr&134217727)===0||rn===null||rr(rn,Ue,hi,!1)}function Dd(t,e,i){var r=Xe;Xe|=2;var l=Iv(),c=Bv();(rn!==t||Ue!==e)&&(Vu=null,Fs(t,e)),e=!1;var g=hn;t:do try{if(Ke!==0&&Ce!==null){var E=Ce,N=di;switch(Ke){case 8:wd(),g=6;break t;case 3:case 2:case 9:case 6:On.current===null&&(e=!0);var Z=Ke;if(Ke=0,di=null,Hs(t,E,N,Z),i&&Ls){g=0;break t}break;default:Z=Ke,Ke=0,di=null,Hs(t,E,N,Z)}}ty(),g=hn;break}catch(ot){Pv(t,ot)}while(!0);return e&&t.shellSuspendCounter++,xa=Ur=null,Xe=r,Et.H=l,Et.A=c,Ce===null&&(rn=null,Ue=0,Ql()),g}function ty(){for(;Ce!==null;)Fv(Ce)}function ey(t,e){var i=Xe;Xe|=2;var r=Iv(),l=Bv();rn!==t||Ue!==e?(Vu=null,Hu=V()+500,Fs(t,e)):Ls=Pi(t,e);t:do try{if(Ke!==0&&Ce!==null){e=Ce;var c=di;e:switch(Ke){case 1:Ke=0,di=null,Hs(t,e,c,1);break;case 2:case 9:if(Hm(c)){Ke=0,di=null,Hv(e);break}e=function(){Ke!==2&&Ke!==9||rn!==t||(Ke=7),ra(t)},c.then(e,e);break t;case 3:Ke=7;break t;case 4:Ke=5;break t;case 7:Hm(c)?(Ke=0,di=null,Hv(e)):(Ke=0,di=null,Hs(t,e,c,7));break;case 5:var g=null;switch(Ce.tag){case 26:g=Ce.memoizedState;case 5:case 27:var E=Ce;if(g?U_(g):E.stateNode.complete){Ke=0,di=null;var N=E.sibling;if(N!==null)Ce=N;else{var Z=E.return;Z!==null?(Ce=Z,qu(Z)):Ce=null}break e}}Ke=0,di=null,Hs(t,e,c,5);break;case 6:Ke=0,di=null,Hs(t,e,c,6);break;case 8:wd(),hn=6;break t;default:throw Error(s(462))}}ny();break}catch(ot){Pv(t,ot)}while(!0);return xa=Ur=null,Et.H=r,Et.A=l,Xe=i,Ce!==null?0:(rn=null,Ue=0,Ql(),hn)}function ny(){for(;Ce!==null&&!It();)Fv(Ce)}function Fv(t){var e=ev(t.alternate,t,ba);t.memoizedProps=t.pendingProps,e===null?qu(t):Ce=e}function Hv(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=jg(i,e,e.pendingProps,e.type,void 0,Ue);break;case 11:e=jg(i,e,e.pendingProps,e.type.render,e.ref,Ue);break;case 5:If(e);var r=e;r===Rn&&(Re?(iu(r),r.tag===5&&r.stateNode!=null&&(sn=r.stateNode)):(iu(r),Re=!0));default:iv(i,e),e=Ce=wm(e,ba),e=ev(i,e,ba)}t.memoizedProps=t.pendingProps,e===null?qu(t):Ce=e}function Hs(t,e,i,r){xa=Ur=null,If(e),bs=null,Go=0;var l=e.return;try{if(XS(t,l,e,i,Ue)){hn=1,Eu(t,Ei(i,t.current)),Ce=null;return}}catch(c){if(l!==null)throw Ce=l,c;hn=1,Eu(t,Ei(i,t.current)),Ce=null;return}e.flags&32768?(Re||r===1?t=!0:Ls||(Ue&536870912)!==0?t=!1:(nr=t=!0,(r===2||r===9||r===3||r===6)&&(r=On.current,r!==null&&r.tag===13&&(r.flags|=16384))),Vv(e,t)):qu(e)}function qu(t){var e=t;do{if((e.flags&32768)!==0){Vv(e,nr);return}t=e.return;var i=WS(e.alternate,e,ba);if(i!==null){Ce=i;return}if(e=e.sibling,e!==null){Ce=e;return}Ce=e=t}while(e!==null);hn===0&&(hn=5)}function Vv(t,e){do{var i=jS(t.alternate,t);if(i!==null){i.flags&=32767,Ce=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){Ce=t;return}Ce=t=i}while(t!==null);hn=6,Ce=null}function Gv(t,e,i,r,l,c,g,E,N,Z,ot,xt){t.cancelPendingCommit=null;do Yu();while(cn!==0);if((Xe&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===rn&&(Ce=rn=null,Ue=0),kr=e,Hi=t,aa=i,Cd=l,Uv=r,iy(t,e,i,g,E,N,xt)}}function iy(t,e,i,r,l,c,g){var E=e.lanes|e.childLanes;if(Rd=E,E|=ff,ce(t,i,E,r,l,c),zs=null,(i&335544064)===i?(Is=US(t),r=10262):(Is=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,uy(At,function(){return Od(),null})):(t.callbackNode=null,t.callbackPriority=0),Uu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null,l=Ht.p,Ht.p=2,c=Xe,Xe|=4;try{ZS(t,e,i)}finally{Xe=c,Ht.p=l,Et.T=r}}cn=1,Uu?Ps=wy(g,t.containerInfo,Is,Ud,Nd,ry,Ld,Od,ay):(Ud(),Nd(),Ld())}function ay(t){if(cn!==0){var e=Hi.onRecoverableError;e(t,{componentStack:null})}}function ry(){cn===3&&(cn=0,Tv(kr,Hi),cn=4)}function Ud(){if(cn===1){cn=0;var t=Hi,e=kr,i=aa,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null;var l=Ht.p;Ht.p=2;var c=Xe;Xe|=4;try{tl=Ou=!1,Mv(e,t,i),i=Yd;var g=xm(t.containerInfo),E=i.focusedElem,N=i.selectionRange;if(g!==E&&E&&E.ownerDocument&&_m(E.ownerDocument.documentElement,E)){if(N!==null&&sf(E)){var Z=N.start,ot=N.end;if(ot===void 0&&(ot=Z),"selectionStart"in E)E.selectionStart=Z,E.selectionEnd=Math.min(ot,E.value.length);else{var xt=E.ownerDocument||document,W=xt&&xt.defaultView||window;if(W.getSelection){var at=W.getSelection(),Bt=E.textContent.length,$t=Math.min(N.start,Bt),Se=N.end===void 0?$t:Math.min(N.end,Bt);!at.extend&&$t>Se&&(g=Se,Se=$t,$t=g);var j=vm(E,$t),G=vm(E,Se);if(j&&G&&(at.rangeCount!==1||at.anchorNode!==j.node||at.anchorOffset!==j.offset||at.focusNode!==G.node||at.focusOffset!==G.offset)){var et=xt.createRange();et.setStart(j.node,j.offset),at.removeAllRanges(),$t>Se?(at.addRange(et),at.extend(G.node,G.offset)):(et.setEnd(G.node,G.offset),at.addRange(et))}}}}for(xt=[],at=E;at=at.parentNode;)at.nodeType===1&&xt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<xt.length;E++){var gt=xt[E];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}js=!!qd,Yd=qd=null}finally{Xe=c,Ht.p=l,Et.T=r}}t.current=e,cn=2}}function Nd(){if(cn===2){cn=0;var t=Hi,e=kr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Et.T,Et.T=null;var r=Ht.p;Ht.p=2;var l=Xe;Xe|=4;try{gv(t,e.alternate,e)}finally{Xe=l,Ht.p=r,Et.T=i}}cn=3}}function Ld(){if(cn===4||cn===3){cn=0;var t=Ps;Ps=null,pe();var e=Hi,i=kr,r=aa,l=Uv,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?cn=5:(cn=0,kr=Hi=null,Xv(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(ar=null),q(r),i=i.stateNode,an&&typeof an.onCommitFiberRoot=="function")try{an.onCommitFiberRoot(ve,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Et.T,c=Ht.p,Ht.p=2,Et.T=null;try{for(var g=e.onRecoverableError,E=0;E<l.length;E++){var N=l[E];g(N.value,{componentStack:N.stack})}}finally{Et.T=i,Ht.p=c}}if(l=zs,g=Is,Is=null,l!==null&&(zs=null,g===null&&(g=[]),t!==null))for(N=0;N<l.length;N++)i=(0,l[N])(g),i!==void 0&&t.finished.finally(i);(aa&3)!==0&&Yu(),ra(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===Gu?al++:(al=0,Gu=e):(al=0,Gu=null),rl(0)}}function Xv(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Fo(e)))}function Yu(){return Ps!==null&&(Ps.skipTransition(),Ps=null),Ud(),Nd(),Ld(),Od()}function Od(){if(cn!==5)return!1;var t=Hi,e=Rd;Rd=0;var i=q(aa),r=Et.T,l=Ht.p;try{Ht.p=32>i?32:i,Et.T=null,i=Cd,Cd=null;var c=Hi,g=aa;if(cn=0,kr=Hi=null,aa=0,(Xe&6)!==0)throw Error(s(331));var E=Xe;if(Xe|=4,Cv(c.current),bv(c,c.current,g,i),Xe=E,rl(0,!1),an&&typeof an.onPostCommitFiberRoot=="function")try{an.onPostCommitFiberRoot(ve,c)}catch{}return!0}finally{Ht.p=l,Et.T=r,Xv(t,e)}}function kv(t,e,i){e=Ei(i,e),e=Qf(t.stateNode,e,2),t=Ka(t,e,2),t!==null&&(Zt(t,2),ra(t))}function Qe(t,e,i){if(t.tag===3)kv(t,t,i);else for(;e!==null;){if(e.tag===3){kv(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ar===null||!ar.has(r))){t=Ei(i,t),i=Hg(2),r=Ka(e,i,2),r!==null&&(Vg(i,r,e,t),Zt(r,2),ra(r));break}}e=e.return}}function Pd(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new JS;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(bd=!0,l.add(i),t=sy.bind(null,t,e,i),e.then(t,t))}function sy(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,rn===t&&(Ue&i)===i&&((hn===4||hn===3&&(Ue&62914560)===Ue&&300>V()-Fu)&&(Xe&2)===0?Fs(t,0):Bu|=i,Os===Ue&&(Os=0)),ra(t)}function qv(t,e){e===0&&(e=ht()),t=Cr(t,e),t!==null&&(Zt(t,e),ra(t))}function oy(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),qv(t,i)}function ly(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),qv(t,i)}function uy(t,e){return le(t,e)}var Vs=null,Gs=null,zd=!1,Wu=!1,Id=!1,sr=0;function ra(t){t!==Gs&&t.next===null&&(Gs===null?Vs=Gs=t:Gs=Gs.next=t),Wu=!0,zd||(zd=!0,fy())}function rl(t,e){if(!Id&&Wu){Id=!0;do for(var i=!1,r=Vs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var g=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-mn(42|t)+1)-1,c&=l&~(g&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,Zv(r,c))}else c=Ue,c=Oi(r,r===rn?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Pi(r,c)||(i=!0,Zv(r,c));r=r.next}while(i);Id=!1}}function cy(){Yv()}function Yv(){Wu=zd=!1;var t=0;sr!==0&&My()&&(t=sr);for(var e=V(),i=null,r=Vs;r!==null;){var l=r.next,c=Wv(r,e);c===0?(r.next=null,i===null?Vs=l:i.next=l,l===null&&(Gs=i)):(i=r,(t!==0||(c&3)!==0)&&(Wu=!0)),r=l}cn!==0&&cn!==5||rl(t),sr!==0&&(sr=0)}function Wv(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-mn(c),E=1<<g,N=l[g];N===-1?((E&i)===0||(E&r)!==0)&&(l[g]=os(E,e)):N<=e&&(t.expiredLanes|=E),c&=~E}if(e=rn,i=Ue,i=Oi(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(Ke===2||Ke===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&kt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Pi(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&kt(r),q(i)){case 2:case 8:i=Yt;break;case 32:i=At;break;case 268435456:i=Qt;break;default:i=At}return r=jv.bind(null,t),i=le(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&kt(r),t.callbackPriority=2,t.callbackNode=null,2}function jv(t,e){if(cn!==0&&cn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Yu()&&t.callbackNode!==i)return null;var r=Ue;return r=Oi(t,t===rn?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Lv(t,r,e),Wv(t,V()),t.callbackNode!=null&&t.callbackNode===i?jv.bind(null,t):null)}function Zv(t,e){if(Yu())return null;Lv(t,e,!0)}function fy(){Ty(function(){(Xe&6)!==0?le(Lt,cy):Yv()})}function Bd(){if(sr===0){var t=Or;t===0&&(t=da,da<<=1,(da&261888)===0&&(da=256)),sr=t}return sr}function Kv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:ds(t)}function dy(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=Kv((l[Wt]||null).action),g=r.submitter;g&&(e=(e=g[Wt]||null)?Kv(e.formAction):g.getAttribute("formAction"),e!==null&&(c=e,g=null));var E=new Wl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(sr!==0){var N=new FormData(l,g);Yf(i,{pending:!0,data:N,method:l.method,action:c},null,N)}}else typeof c=="function"&&(E.preventDefault(),N=new FormData(l,g),Yf(i,{pending:!0,data:N,method:l.method,action:c},c,N))},currentTarget:l}]})}}for(var Fd=0;Fd<cf.length;Fd++){var Hd=cf[Fd],hy=Hd.toLowerCase(),py=Hd[0].toUpperCase()+Hd.slice(1);zi(hy,"on"+py)}zi(Mm,"onAnimationEnd"),zi(Em,"onAnimationIteration"),zi(Tm,"onAnimationStart"),zi("dblclick","onDoubleClick"),zi("focusin","onFocus"),zi("focusout","onBlur"),zi(ES,"onTransitionRun"),zi(TS,"onTransitionStart"),zi(bS,"onTransitionCancel"),zi(bm,"onTransitionEnd"),Me("onMouseEnter",["mouseout","mouseover"]),Me("onMouseLeave",["mouseout","mouseover"]),Me("onPointerEnter",["pointerout","pointerover"]),Me("onPointerLeave",["pointerout","pointerover"]),be("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),be("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),be("onBeforeInput",["compositionend","keypress","textInput","paste"]),be("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),be("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),be("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),my=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));function Qv(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var g=r.length-1;0<=g;g--){var E=r[g],N=E.instance,Z=E.currentTarget;if(E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Z;try{c(l)}catch(ot){Kl(ot)}l.currentTarget=null,c=N}else for(g=0;g<r.length;g++){if(E=r[g],N=E.instance,Z=E.currentTarget,E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Z;try{c(l)}catch(ot){Kl(ot)}l.currentTarget=null,c=N}}}}function we(t,e){var i=e[Kt];i===void 0&&(i=e[Kt]=new Set);var r=t+"__bubble";i.has(r)||(Jv(e,t,2,!1),i.add(r))}function Vd(t,e,i){var r=0;e&&(r|=4),Jv(i,t,r,e)}var ju="_reactListening"+Math.random().toString(36).slice(2);function Gd(t){if(!t[ju]){t[ju]=!0,Ye.forEach(function(i){i!=="selectionchange"&&(my.has(i)||Vd(i,!1,t),Vd(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ju]||(e[ju]=!0,Vd("selectionchange",!1,e))}}function Jv(t,e,i,r){switch(V_(e)){case 2:var l=oM;break;case 8:l=lM;break;default:l=lh}i=l.bind(null,e,i,t),l=void 0,!Zc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Xd(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var E=r.stateNode.containerInfo;if(E===l)break;if(g===4)for(g=r.return;g!==null;){var N=g.tag;if((N===3||N===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;E!==null;){if(g=Oe(E),g===null)return;if(N=g.tag,N===5||N===6||N===26||N===27){r=c=g;continue t}E=E.parentNode}}r=r.return}Jp(function(){var Z=c,ot=Wc(i),xt=[];t:{var W=Am.get(t);if(W!==void 0){var at=Wl,Bt=t;switch(t){case"keypress":if(ql(i)===0)break t;case"keydown":case"keyup":at=$x;break;case"focusin":Bt="focus",at=$c;break;case"focusout":Bt="blur",at=$c;break;case"beforeblur":case"afterblur":at=$c;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=Vx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=aS;break;case Mm:case Em:case Tm:at=kx;break;case bm:at=sS;break;case"scroll":case"scrollend":at=Fx;break;case"wheel":at=lS;break;case"copy":case"cut":case"paste":at=Yx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=im;break;case"submit":at=nS;break;case"toggle":case"beforetoggle":at=cS}var $t=(e&4)!==0,Se=!$t&&(t==="scroll"||t==="scrollend"),j=$t?W!==null?W+"Capture":null:W;$t=[];for(var G=Z,et;G!==null;){var gt=G;if(et=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||et===null||j===null||(gt=Co(G,j),gt!=null&&$t.push(ol(G,gt,et))),Se)break;G=G.return}0<$t.length&&(W=new at(W,Bt,null,i,ot),xt.push({event:W,listeners:$t}))}}if((e&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",at&&i!==Yc&&(Bt=i.relatedTarget||i.fromElement)&&(Oe(Bt)||Bt[ie]))break t;(W||at)&&(Bt=ot.window===ot?ot:(at=ot.ownerDocument)?at.defaultView||at.parentWindow:window,W?(at=i.relatedTarget||i.toElement,W=Z,at=at?Oe(at):null,at!==null&&(Se=f(at),$t=at.tag,at!==Se||$t!==5&&$t!==27&&$t!==6)&&(at=null)):(W=null,at=Z),W!==at&&($t=em,gt="onMouseLeave",j="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&($t=im,gt="onPointerLeave",j="onPointerEnter",G="pointer"),Se=W==null?Bt:fn(W),et=at==null?Bt:fn(at),Bt=new $t(gt,G+"leave",W,i,ot),Bt.target=Se,Bt.relatedTarget=et,gt=null,Oe(ot)===Z&&($t=new $t(j,G+"enter",at,i,ot),$t.target=et,$t.relatedTarget=Se,gt=$t),Se=gt,$t=W&&at?F(W,at,gy):null,W!==null&&$v(xt,Bt,W,$t,!1),at!==null&&Se!==null&&$v(xt,Se,at,$t,!0)))}t:{if(W=Z?fn(Z):window,at=W.nodeName&&W.nodeName.toLowerCase(),at==="select"||at==="input"&&W.type==="file")var jt=fm;else if(um(W))if(dm)jt=SS;else{jt=_S;var Ne=vS}else at=W.nodeName,!at||at.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Z&&Ro(Z.elementType)&&(jt=fm):jt=xS;if(jt&&(jt=jt(t,Z))){cm(xt,jt,i,ot);break t}Ne&&Ne(t,W,Z)}switch(Ne=Z?fn(Z):window,t){case"focusin":(um(Ne)||Ne.contentEditable==="true")&&(gs=Ne,of=Z,zo=null);break;case"focusout":zo=of=gs=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Sm(xt,i,ot);break;case"selectionchange":if(MS)break;case"keydown":case"keyup":Sm(xt,i,ot)}var re;if(ef)t:{switch(t){case"compositionstart":var de="onCompositionStart";break t;case"compositionend":de="onCompositionEnd";break t;case"compositionupdate":de="onCompositionUpdate";break t}de=void 0}else ms?om(t,i)&&(de="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(de="onCompositionStart");de&&(am&&i.locale!=="ko"&&(ms||de!=="onCompositionStart"?de==="onCompositionEnd"&&ms&&(re=$p()):(Va=ot,Kc="value"in Va?Va.value:Va.textContent,ms=!0)),Ne=Zu(Z,de),0<Ne.length&&(de=new nm(de,t,null,i,ot),xt.push({event:de,listeners:Ne}),re?de.data=re:(re=lm(i),re!==null&&(de.data=re)))),(re=dS?hS(t,i):pS(t,i))&&(de=Zu(Z,"onBeforeInput"),0<de.length&&(Ne=new nm("onBeforeInput","beforeinput",null,i,ot),xt.push({event:Ne,listeners:de}),Ne.data=re)),dy(xt,t,Z,i,ot)}Qv(xt,e)})}function ol(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Zu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Co(t,i),l!=null&&r.unshift(ol(t,l,c)),l=Co(t,e),l!=null&&r.push(ol(t,l,c))),t.tag===3)return r;t=t.return}return[]}function gy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function $v(t,e,i,r,l){for(var c=e._reactName,g=[];i!==null&&i!==r;){var E=i,N=E.alternate,Z=E.stateNode;if(E=E.tag,N!==null&&N===r)break;E!==5&&E!==26&&E!==27||Z===null||(N=Z,l?(Z=Co(i,c),Z!=null&&g.unshift(ol(i,Z,N))):l||(Z=Co(i,c),Z!=null&&g.push(ol(i,Z,N)))),i=i.return}g.length!==0&&t.push({event:e,listeners:g})}var vy=/\r\n?/g,_y=/\u0000|\uFFFD/g;function t_(t){return(typeof t=="string"?t:""+t).replace(vy,`
`).replace(_y,"")}function e_(t,e){return e=t_(e),t_(t)===e}function Je(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||ji(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&ji(t,""+r);else return;break;case"className":ls(t,"class",r);break;case"tabIndex":ls(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":ls(t,i,r);break;case"style":Xl(t,r,c);return;case"data":if(e!=="object"){ls(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=ds(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Je(t,e,"name",l.name,l,null),Je(t,e,"formEncType",l.formEncType,l,null),Je(t,e,"formMethod",l.formMethod,l,null),Je(t,e,"formTarget",l.formTarget,l,null)):(Je(t,e,"encType",l.encType,l,null),Je(t,e,"method",l.method,l,null),Je(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=ds(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Zi);return;case"onScroll":r!=null&&we("scroll",t);return;case"onScrollEnd":r!=null&&we("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=ds(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":we("beforetoggle",t),we("toggle",t),oi(t,"popover",r);break;case"xlinkActuate":li(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":li(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":li(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":li(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":li(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":li(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":li(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":li(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":li(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":oi(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=kc.get(i)||i,oi(t,i,r);else return}Pe=!0}function kd(t,e,i,r,l,c){switch(i){case"style":Xl(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")ji(t,r);else if(typeof r=="number"||typeof r=="bigint")ji(t,""+r);else return;break;case"onScroll":r!=null&&we("scroll",t);return;case"onScrollEnd":r!=null&&we("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ve.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Wt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}Pe=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):oi(t,i,r)}return}Pe=!0}function In(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":we("error",t),we("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var g=i[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Je(t,e,c,g,i,null)}}l&&Je(t,e,"srcSet",i.srcSet,i,null),r&&Je(t,e,"src",i.src,i,null);return;case"input":we("invalid",t);var E=c=g=l=null,N=null,Z=null;for(r in i)if(i.hasOwnProperty(r)){var ot=i[r];if(ot!=null)switch(r){case"name":l=ot;break;case"type":g=ot;break;case"checked":N=ot;break;case"defaultChecked":Z=ot;break;case"value":c=ot;break;case"defaultValue":E=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,e));break;default:Je(t,e,r,ot,i,null)}}bo(t,c,E,N,Z,g,l,!1);return;case"select":we("invalid",t),r=g=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":g=E;break;case"multiple":r=E;default:Je(t,e,l,E,i,null)}e=c,i=g,t.multiple=!!r,e!=null?ha(t,!!r,e,!1):i!=null&&ha(t,!!r,i,!0);return;case"textarea":we("invalid",t),c=l=r=null;for(g in i)if(i.hasOwnProperty(g)&&(E=i[g],E!=null))switch(g){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Je(t,e,g,E,i,null)}fs(t,r,l,c);return;case"option":for(N in i)if(i.hasOwnProperty(N)&&(r=i[N],r!=null))switch(N){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Je(t,e,N,r,i,null)}return;case"dialog":we("beforetoggle",t),we("toggle",t),we("cancel",t),we("close",t);break;case"iframe":case"object":we("load",t);break;case"video":case"audio":for(r=0;r<sl.length;r++)we(sl[r],t);break;case"image":we("error",t),we("load",t);break;case"details":we("toggle",t);break;case"embed":case"source":case"link":we("error",t),we("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in i)if(i.hasOwnProperty(Z)&&(r=i[Z],r!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Je(t,e,Z,r,i,null)}return;default:if(Ro(e)){for(ot in i)i.hasOwnProperty(ot)&&(r=i[ot],r!==void 0&&kd(t,e,ot,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&Je(t,e,E,r,i,null))}var xy={};function Sy(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,E=null,N=null,Z=null,ot=null;for(at in i){var xt=i[at];if(i.hasOwnProperty(at)&&xt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":N=xt;default:r.hasOwnProperty(at)||Je(t,e,at,null,r,xt)}}for(var W in r){var at=r[W];if(xt=i[W],r.hasOwnProperty(W)&&(at!=null||xt!=null))switch(W){case"type":at!==xt&&(Pe=!0),c=at;break;case"name":at!==xt&&(Pe=!0),l=at;break;case"checked":at!==xt&&(Pe=!0),Z=at;break;case"defaultChecked":at!==xt&&(Pe=!0),ot=at;break;case"value":at!==xt&&(Pe=!0),g=at;break;case"defaultValue":at!==xt&&(Pe=!0),E=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,e));break;default:at!==xt&&Je(t,e,W,at,r,xt)}}To(t,g,E,N,Z,ot,c,l);return;case"select":at=g=E=W=null;for(c in i)if(N=i[c],i.hasOwnProperty(c)&&N!=null)switch(c){case"value":break;case"multiple":at=N;default:r.hasOwnProperty(c)||Je(t,e,c,null,r,N)}for(l in r)if(c=r[l],N=i[l],r.hasOwnProperty(l)&&(c!=null||N!=null))switch(l){case"value":c!==N&&(Pe=!0),W=c;break;case"defaultValue":c!==N&&(Pe=!0),E=c;break;case"multiple":c!==N&&(Pe=!0),g=c;default:c!==N&&Je(t,e,l,c,r,N)}e=E,i=g,r=at,W!=null?ha(t,!!i,W,!1):!!r!=!!i&&(e!=null?ha(t,!!i,e,!0):ha(t,!!i,i?[]:"",!1));return;case"textarea":at=W=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Je(t,e,E,null,r,l)}for(g in r)if(l=r[g],c=i[g],r.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(Pe=!0),W=l;break;case"defaultValue":l!==c&&(Pe=!0),at=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Je(t,e,g,l,r,c)}Ao(t,W,at);return;case"option":for(var Bt in i)if(W=i[Bt],i.hasOwnProperty(Bt)&&W!=null&&!r.hasOwnProperty(Bt))switch(Bt){case"selected":t.selected=!1;break;default:Je(t,e,Bt,null,r,W)}for(N in r)if(W=r[N],at=i[N],r.hasOwnProperty(N)&&W!==at&&(W!=null||at!=null))switch(N){case"selected":W!==at&&(Pe=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:Je(t,e,N,W,r,at)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var $t in i)W=i[$t],i.hasOwnProperty($t)&&W!=null&&!r.hasOwnProperty($t)&&Je(t,e,$t,null,r,W);for(Z in r)if(W=r[Z],at=i[Z],r.hasOwnProperty(Z)&&W!==at&&(W!=null||at!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,e));break;default:Je(t,e,Z,W,r,at)}return;default:if(Ro(e)){for(var Se in i)W=i[Se],i.hasOwnProperty(Se)&&W!==void 0&&!r.hasOwnProperty(Se)&&kd(t,e,Se,void 0,r,W);for(ot in r)W=r[ot],at=i[ot],!r.hasOwnProperty(ot)||W===at||W===void 0&&at===void 0||kd(t,e,ot,W,r,at);return}}for(var j in i)W=i[j],i.hasOwnProperty(j)&&W!=null&&!r.hasOwnProperty(j)&&Je(t,e,j,null,r,W);for(xt in r)W=r[xt],at=i[xt],!r.hasOwnProperty(xt)||W===at||W==null&&at==null||Je(t,e,xt,W,r,at)}function n_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function yy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,g=l.initiatorType,E=l.duration;if(c&&E&&n_(g)){for(g=0,E=l.responseEnd,r+=1;r<i.length;r++){var N=i[r],Z=N.startTime;if(Z>E)break;var ot=N.transferSize,xt=N.initiatorType;ot&&n_(xt)&&(N=N.responseEnd,g+=ot*(N<E?1:(E-Z)/(N-Z)))}if(--r,e+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var qd=null,Yd=null;function ll(t){return t.nodeType===9?t:t.ownerDocument}function i_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function a_(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function r_(t,e,i,r){return i=ll(i).createElement(t),i[Rt]=r,i[Wt]=e,In(i,t,e),De(i),i}function Wd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var jd=null;function My(){var t=window.event;return t&&t.type==="popstate"?t===jd?!1:(jd=t,!0):(jd=null,!1)}var Zd=typeof setTimeout=="function"?setTimeout:void 0,Ey=typeof clearTimeout=="function"?clearTimeout:void 0,s_=typeof Promise=="function"?Promise:void 0,o_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Zd,Ty=typeof queueMicrotask=="function"?queueMicrotask:typeof s_<"u"?function(t){return s_.resolve(null).then(t).catch(by)}:Zd;function by(t){setTimeout(function(){throw t})}function or(t){return t==="head"}function l_(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Zs(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")ih(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,ih(i);for(var c=i.firstChild;c;){var g=c.nextSibling,E=c.nodeName;c[He]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=g}}else i==="body"&&ih(t.ownerDocument.body);i=l}while(i);Zs(e)}function u_(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function c_(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function f_(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function Ay(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Kd(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return Ay(e,i,t)}function Ry(t){return t.documentElement.clientHeight}function Cy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function wy(t,e,i,r,l,c,g,E,N){var Z=e.nodeType===9?e:e.ownerDocument;try{var ot=Z.startViewTransition({update:function(){var W=Z.defaultView,at=W.navigation&&W.navigation.transition,Bt=Z.fonts.status;r();var $t=[];if(Bt==="loaded"&&(Ry(Z),Z.fonts.status==="loading"&&$t.push(Z.fonts.ready)),Bt=$t.length,t!==null)for(var Se=t.suspenseyImages,j=0,G=0;G<Se.length;G++){var et=Se[G];if(!et.complete){var gt=et.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<W.innerHeight&&gt.left<W.innerWidth){if(j+=N_(et),j>Ju){$t.length=Bt;break}et=new Promise(Cy.bind(et)),$t.push(et)}}}if(0<$t.length)return W=Promise.race([Promise.all($t),new Promise(function(jt){return setTimeout(jt,500)})]).then(l,l),(at?Promise.allSettled([at.finished,W]):W).then(c,c);if(l(),at)return at.finished.then(c,c);c()},types:i});Z.__reactViewTransition=ot;var xt=[];return ot.ready.then(function(){for(var W=Z.documentElement.getAnimations({subtree:!0}),at=0;at<W.length;at++){var Bt=W[at],$t=Bt.effect,Se=$t.pseudoElement;if(Se!=null&&Se.startsWith("::view-transition")){xt.push(Bt),Bt=$t.getKeyframes();for(var j=Se=void 0,G=!0,et=0;et<Bt.length;et++){var gt=Bt[et],jt=gt.width;if(Se===void 0)Se=jt;else if(Se!==jt){G=!1;break}if(jt=gt.height,j===void 0)j=jt;else if(j!==jt){G=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}G&&Se!==void 0&&j!==void 0&&($t.setKeyframes(Bt),G=getComputedStyle($t.target,$t.pseudoElement),G.width!==Se||G.height!==j)&&(G=Bt[0],G.width=Se,G.height=j,G=Bt[Bt.length-1],G.width=Se,G.height=j,$t.setKeyframes(Bt))}}g()},function(W){Z.__reactViewTransition===ot&&(Z.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&N(W)}finally{r(),l(),g()}}),ot.finished.finally(function(){for(var W=0;W<xt.length;W++)xt[W].cancel();Z.__reactViewTransition===ot&&(Z.__reactViewTransition=null),E()}),ot}catch{return r(),l(),g(),null}}function qr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}qr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:L({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},qr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},qr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function d_(t){return{name:t,group:new qr("group",t),imagePair:new qr("image-pair",t),old:new qr("old",t),new:new qr("new",t)}}function mi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}mi.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(p_(c,t,e,i)===-1){var g=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(N){g.removeEventListener(t,e,i),typeof e=="function"?e.call(this,N):e.handleEvent(N)}),r!==null&&(l=g.removeEventListener.bind(g,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Xs(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,Dy,t,E,r)}this._eventListeners=c}};function Dy(t,e,i,r){return M(t).addEventListener(e,i,r),!1}mi.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=p_(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Xs(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Uy,t,i,l),r.splice(e,1),c!==null&&c()}};function Uy(t,e,i,r){return M(t).removeEventListener(e,i,r),!1}function Xs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function h_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function p_(t,e,i,r){if(t.length===0)return-1;r=h_(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&h_(c.optionsOrUseCapture)===r)return l}return-1}mi.prototype.dispatchEvent=function(t){var e=x(this._fragmentFiber);if(e===null)return!0;e=M(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Xs(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Xs(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},mi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,m_,t,void 0,void 0)};function m_(t,e){return t.tag===6?!1:(t=M(t),Xy(t,e))}mi.prototype.focusLast=function(t){var e=[];p(this._fragmentFiber.child,!0,Qd,e,void 0,void 0);for(var i=e.length-1;0<=i&&!m_(e[i],t);i--);};function Qd(t,e){return e.push(t),!1}mi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=ll(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,Ny,t,void 0,void 0))};function Ny(t,e){return t.tag===6?!1:(t=M(t),t===e||t.contains(e)?(e.blur(),!0):!1)}mi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,Ly,t,void 0,void 0)};function Ly(t,e){return t.tag===6||(t=M(t),e.observe(t)),!1}mi.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),p(this._fragmentFiber.child,!1,Oy,t,void 0,void 0);for(var i=e=0;i<Vi.length;i++){var r=Vi[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Vi[e++]=r}Vi.length=e}};function Oy(t,e){return t.tag===6||(t=M(t),e.unobserve(t)),!1}var Vi=[],Jd=!1;function Py(t,e,i){Vi.push({fragmentInstance:t,observer:e,instance:i}),Jd||(Jd=!0,ky(function(){Jd=!1;var r=Vi;Vi=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}mi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,zy,t,void 0,void 0),t};function zy(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=M(t),e.push.apply(e,t.getClientRects());return!1}mi.prototype.getRootNode=function(t){var e=x(this._fragmentFiber);return e===null?this:M(e).getRootNode(t)},mi.prototype.compareDocumentPosition=function(t){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Qd,i,void 0,void 0);var r=M(e);if(i.length===0){if(i=r,y(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=b(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=M(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=M(i[0]),l=M(i[i.length-1]);var c=y(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),N=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||N||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Iy(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Iy(t,e,i,r,l){var c=Oe(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=x(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=F(i,c,B),e===null?e=!1:(p(e,!0,O,c,i),c=S,S=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=F(r,c,B),e===null?e=!1:(p(e,!0,D,c,r),c=S,z=S=null,e=c!==null)),e):!1}function g_(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}mi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];p(this._fragmentFiber.child,!1,Qd,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=b(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),g_(t,i);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=M(l),g_(l,i)):M(l).scrollIntoView(t),r+=i?-1:1}};function By(t,e){return t=M(t),v_(t,e),!1}function v_(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function __(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Xs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var g=0,E=0;E<Vi.length;E++){var N=Vi[E];(N.fragmentInstance!==e||N.observer!==c||N.instance!==t)&&(Vi[g++]=N)}Vi.length=g,c.observe(t)}),v_(t,e))}function Fy(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Xs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Py(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function $d(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":$d(i),ae(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function Hy(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[He])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ci(t.nextSibling),t===null)break}return null}function Vy(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=Ci(t.nextSibling),t===null))return null;return t}function x_(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Ci(t.nextSibling),t===null))return null;return t}function th(t){return t.data==="$?"||t.data==="$~"}function eh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Gy(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ci(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var nh=null;function S_(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return Ci(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function y_(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Xy(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function ky(t){o_(function(){o_(function(e){return t(e)})})}function M_(t,e,i){switch(e=ll(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function E_(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Je(t,e,r,null,xy,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Zi&&(t.onclick=null),ae(t)}function ih(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);ae(t)}var wi=new Map,T_=new Set;function ul(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Aa=Ht.d;Ht.d={f:qy,r:Yy,D:Wy,C:jy,L:Zy,m:Ky,X:Jy,S:Qy,M:$y};function qy(){var t=Aa.f(),e=Xu();return t||e}function Yy(t){var e=_e(t);e!==null&&e.tag===5&&e.type==="form"?Ag(e):Aa.r(t)}var ks=typeof document>"u"?null:document;function b_(t,e,i){var r=ks;if(r&&typeof e=="string"&&e){var l=kn(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),T_.has(l)||(T_.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),In(e,"link",t),De(e),r.head.appendChild(e)))}}function Wy(t){Aa.D(t),b_("dns-prefetch",t,null)}function jy(t,e){Aa.C(t,e),b_("preconnect",t,e)}function Zy(t,e,i){Aa.L(t,e,i);var r=ks;if(r&&t&&e){var l='link[rel="preload"][as="'+kn(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+kn(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+kn(i.imageSizes)+'"]')):l+='[href="'+kn(t)+'"]';var c=l;switch(e){case"style":c=qs(t);break;case"script":c=Ys(t)}if(!(wi.has(c)||(t=L({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),wi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(cl(c))||e==="script"&&r.querySelector(fl(c))))){var g=r.createElement("link");In(g,"link",t),e==="style"&&(g[Ie]=!0,g.onload=g.onerror=function(){si(g)}),De(g),r.head.appendChild(g)}}}function Ky(t,e){Aa.m(t,e);var i=ks;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+kn(r)+'"][href="'+kn(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ys(t)}if(!wi.has(c)&&(t=L({rel:"modulepreload",href:t},e),wi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(fl(c)))return}r=i.createElement("link"),In(r,"link",t),De(r),i.head.appendChild(r)}}}function Qy(t,e,i){Aa.S(t,e,i);var r=ks;if(r&&t){var l=An(r).hoistableStyles,c=qs(t);e=e||"default";var g=l.get(c);if(!g){var E={loading:0,preload:null};if(g=r.querySelector(cl(c)))E.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":e},i),(i=wi.get(c))&&ah(t,i);var N=g=r.createElement("link");De(N),In(N,"link",t),N._p=new Promise(function(Z,ot){N.onload=Z,N.onerror=ot}),N.addEventListener("load",function(){E.loading|=1}),N.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Ku(g,e,r)}g={type:"stylesheet",instance:g,count:1,state:E},l.set(c,g)}}}function Jy(t,e){Aa.X(t,e);var i=ks;if(i&&t){var r=An(i).hoistableScripts,l=Ys(t),c=r.get(l);c||(c=i.querySelector(fl(l)),c||(t=L({src:t,async:!0},e),(e=wi.get(l))&&rh(t,e),c=i.createElement("script"),De(c),In(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function $y(t,e){Aa.M(t,e);var i=ks;if(i&&t){var r=An(i).hoistableScripts,l=Ys(t),c=r.get(l);c||(c=i.querySelector(fl(l)),c||(t=L({src:t,async:!0,type:"module"},e),(e=wi.get(l))&&rh(t,e),c=i.createElement("script"),De(c),In(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function A_(t,e,i,r){var l=(l=qe.current)?ul(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=qs(i.href),e=An(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=qs(i.href);var c=An(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector(cl(t)))?c._p||(g.instance=c,g.state.loading=5):(c=wi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},wi.set(t,c)),tM(l,t,c,g.state))),e&&r===null)throw Error(s(528,""));return g}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Ys(i),e=An(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function qs(t){return'href="'+kn(t)+'"'}function cl(t){return'link[rel="stylesheet"]['+t+"]"}function R_(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function tM(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Ie]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[Ie]=!0,e.onload=e.onerror=si.bind(null,e),In(e,"link",i),De(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Ys(t){return'[src="'+kn(t)+'"]'}function fl(t){return"script[async]"+t}function C_(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+kn(i.href)+'"]');if(r)return e.instance=r,De(r),r;var l=L({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),De(r),In(r,"style",l),Ku(r,i.precedence,t),e.instance=r;case"stylesheet":l=qs(i.href);var c=t.querySelector(cl(l));if(c)return e.state.loading|=4,e.instance=c,De(c),c;r=R_(i),(l=wi.get(l))&&ah(r,l),c=(t.ownerDocument||t).createElement("link"),De(c);var g=c;return g._p=new Promise(function(E,N){g.onload=E,g.onerror=N}),In(c,"link",r),e.state.loading|=4,Ku(c,i.precedence,t),e.instance=c;case"script":return c=Ys(i.src),(l=t.querySelector(fl(c)))?(e.instance=l,De(l),l):(r=i,(l=wi.get(c))&&(r=L({},i),rh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),De(l),In(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Ku(r,i.precedence,t));return e.instance}function Ku(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,g=0;g<r.length;g++){var E=r[g];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function ah(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function rh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Qu=null;function w_(t,e,i){if(Qu===null){var r=new Map,l=Qu=new Map;l.set(i,r)}else l=Qu,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[He]||c[Rt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(e)||"";g=t+g;var E=r.get(g);E?E.push(c):r.set(g,[c])}}return r}function sh(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function eM(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function D_(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function U_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function N_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function L_(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=N_(e),t.suspenseyImages.push(e)),t=aM.bind(t),e.decode().then(t,t))}function nM(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=qs(r.href),c=e.querySelector(cl(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=dl.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,De(c);return}c=e.ownerDocument||e,r=R_(r),(l=wi.get(l))&&ah(r,l),c=c.createElement("link"),De(c);var g=c;g._p=new Promise(function(E,N){g.onload=E,g.onerror=N}),In(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=dl.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Ju=0;function iM(t,e){return t.stylesheets&&t.count===0&&tc(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&tc(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Ju===0&&(Ju=62500*yy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&tc(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Ju?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function O_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)tc(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function dl(){this.count--,O_(this)}function aM(){this.imgCount--,O_(this)}var $u=null;function tc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,$u=new Map,e.forEach(rM,t),$u=null,dl.call(t))}function rM(t,e){if(!(e.state.loading&4)){var i=$u.get(t);if(i)var r=i.get(null);else{i=new Map,$u.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(i.set(g.dataset.precedence,g),r=g)}r&&i.set(null,r)}l=e.instance,g=l.getAttribute("data-precedence"),c=i.get(g)||r,c===r&&i.set(null,l),i.set(g,l),this.count++,r=dl.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Ws={$$typeof:J,Provider:null,Consumer:null,_currentValue:P,_currentValue2:P,_threadCount:0};function sM(t,e,i,r,l,c,g,E,N){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Gt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Gt(0),this.hiddenUpdates=Gt(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=N,this.transitionTypes=null,this.incompleteTransitions=new Map}function P_(t,e,i,r,l,c,g,E,N,Z,ot,xt){return t=new sM(t,e,i,g,N,Z,ot,xt,E),e=1,c===!0&&(e|=24),c=$n(3,null,null,e),t.current=c,c.stateNode=t,e=yf(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},bf(c),t}function z_(t){return t?(t=xs,t):xs}function I_(t,e,i,r,l,c){l=z_(l),r.context===null?r.context=l:r.pendingContext=l,r=Za(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Ka(t,r,e),i!==null&&(ii(i,t,e),Xo(i,t,e))}function B_(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function oh(t,e){B_(t,e),(t=t.alternate)&&B_(t,e)}function F_(t){if(t.tag===13||t.tag===31){var e=Cr(t,67108864);e!==null&&ii(e,t,67108864),oh(t,67108864)}}function H_(t){if(t.tag===13||t.tag===31){var e=pi();e=Q(e);var i=Cr(t,e);i!==null&&ii(i,t,e),oh(t,e)}}var js=!0;function oM(t,e,i,r){var l=Et.T;Et.T=null;var c=Ht.p;try{Ht.p=2,lh(t,e,i,r)}finally{Ht.p=c,Et.T=l}}function lM(t,e,i,r){var l=Et.T;Et.T=null;var c=Ht.p;try{Ht.p=8,lh(t,e,i,r)}finally{Ht.p=c,Et.T=l}}function lh(t,e,i,r){if(js){var l=uh(r);if(l===null)Xd(t,e,r,ec,i),G_(t,r);else if(cM(l,t,e,i,r))r.stopPropagation();else if(G_(t,r),e&4&&-1<uM.indexOf(t)){for(;l!==null;){var c=_e(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Nn(c.pendingLanes);if(g!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var N=1<<31-mn(g);E.entanglements[1]|=N,g&=~N}ra(c),(Xe&6)===0&&(Hu=V()+500,rl(0))}}break;case 31:case 13:E=Cr(c,2),E!==null&&ii(E,c,2),Xu(),oh(c,2)}if(c=uh(r),c===null&&Xd(t,e,r,ec,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Xd(t,e,r,null,i)}}function uh(t){return t=Wc(t),ch(t)}var ec=null;function ch(t){if(ec=null,t=Oe(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=d(e),t!==null)return t;t=null}else if(i===31){if(t=h(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return ec=t,null}function V_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ct()){case Lt:return 2;case Yt:return 8;case At:case _t:return 32;case Qt:return 268435456;default:return 32}default:return 32}}var fh=!1,lr=null,ur=null,cr=null,hl=new Map,pl=new Map,fr=[],uM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function G_(t,e){switch(t){case"focusin":case"focusout":lr=null;break;case"dragenter":case"dragleave":ur=null;break;case"mouseover":case"mouseout":cr=null;break;case"pointerover":case"pointerout":hl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":pl.delete(e.pointerId)}}function ml(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=_e(e),e!==null&&F_(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function cM(t,e,i,r,l){switch(e){case"focusin":return lr=ml(lr,t,e,i,r,l),!0;case"dragenter":return ur=ml(ur,t,e,i,r,l),!0;case"mouseover":return cr=ml(cr,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return hl.set(c,ml(hl.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,pl.set(c,ml(pl.get(c)||null,t,e,i,r,l)),!0}return!1}function X_(t){var e=Oe(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=d(i),e!==null){t.blockedOn=e,yt(t.priority,function(){H_(i)});return}}else if(e===31){if(e=h(i),e!==null){t.blockedOn=e,yt(t.priority,function(){H_(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function nc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=uh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Yc=r,i.target.dispatchEvent(r),Yc=null}else return e=_e(i),e!==null&&F_(e),t.blockedOn=i,!1;e.shift()}return!0}function k_(t,e,i){nc(t)&&i.delete(e)}function fM(){fh=!1,lr!==null&&nc(lr)&&(lr=null),ur!==null&&nc(ur)&&(ur=null),cr!==null&&nc(cr)&&(cr=null),hl.forEach(k_),pl.forEach(k_)}function ic(t,e){t.blockedOn===e&&(t.blockedOn=null,fh||(fh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,fM)))}var ac=null;function q_(t){ac!==t&&(ac=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ac===t&&(ac=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(ch(r||i)===null)continue;break}var c=_e(i);c!==null&&(t.splice(e,3),e-=3,Yf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Zs(t){function e(N){return ic(N,t)}lr!==null&&ic(lr,t),ur!==null&&ic(ur,t),cr!==null&&ic(cr,t),hl.forEach(e),pl.forEach(e);for(var i=0;i<fr.length;i++){var r=fr[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<fr.length&&(i=fr[0],i.blockedOn===null);)X_(i),i.blockedOn===null&&fr.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],g=l[Wt]||null;if(typeof c=="function")g||q_(i);else if(g){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[Wt]||null)E=g.formAction;else if(ch(l)!==null)continue}else E=g.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),q_(i)}}}function Y_(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function dh(t){this._internalRoot=t}rc.prototype.render=dh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=pi();I_(i,r,t,e,null,null)},rc.prototype.unmount=dh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;I_(t.current,2,null,t,null,null),Xu(),e[ie]=null}};function rc(t){this._internalRoot=t}rc.prototype.unstable_scheduleHydration=function(t){if(t){var e=ft();t={blockedOn:null,target:t,priority:e};for(var i=0;i<fr.length&&e!==0&&e<fr[i].priority;i++);fr.splice(i,0,t),i===0&&X_(t)}};var W_=n.version;if(W_!=="19.3.1")throw Error(s(527,W_,"19.3.1"));Ht.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(e),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var dM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sc.isDisabled&&sc.supportsFiber)try{ve=sc.inject(dM),an=sc}catch{}}return vl.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=zg,c=Ig,g=Bg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(g=e.onRecoverableError)),e=P_(t,1,!1,null,null,i,r,null,l,c,g,Y_),t[ie]=e.current,Gd(t),new dh(e)},vl.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=zg,g=Ig,E=Bg,N=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(g=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(N=i.formState)),e=P_(t,1,!0,e,i??null,r,l,N,c,g,E,Y_),e.context=z_(null),i=e.current,r=pi(),r=Q(r),l=Za(r),l.callback=null,Ka(i,l,r),i=r,e.current.lanes=i,Zt(e,i),ra(e),t[ie]=e.current,Gd(t),new rc(e)},vl.version="19.3.1",vl}var i0;function MM(){if(i0)return mh.exports;i0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),mh.exports=yM(),mh.exports}var EM=MM();const TM={turns:.5,speed:1,fade:1.4};function bM({turns:o,speed:n,fade:a}){return o?3.3/n:a}const a0={light:19,blur:50,opacity:50,size:100};function sx(o){const n=Math.min(o.naturalWidth,1024),a=Math.min(o.naturalHeight,1400),s=document.createElement("canvas");s.width=n,s.height=a;const u=s.getContext("2d",{willReadFrequently:!0});u.drawImage(o,0,0,n,a);const f=u.getImageData(0,0,n,a).data,d=(x,y)=>f[(y*n+x)*4+3]>=215;function h(x,y){for(let b=0;b<x*.18;b++){let R=0;for(let M=1;M<10;M++)y(b,M/10)&&R++;if(R>=7)return b}return-1}const v=h(n,(x,y)=>d(x,Math.floor(y*a))),m=h(n,(x,y)=>d(n-1-x,Math.floor(y*a))),_=h(a,(x,y)=>d(Math.floor(y*n),x)),p=h(a,(x,y)=>d(Math.floor(y*n),a-1-x));return Math.min(v,m,_,p)<0?[0,0,1,1]:[v/n,p/a,1-(v+m)/n,1-(_+p)/a]}function AM(o){const n=o.currentTarget,[a,s,u,f]=sx(n),d=[1-s-f,1-a-u,s,a].map(h=>Math.max(0,100*h)+"%").join(" ");n.style.clipPath="inset("+d+" round "+6.5*u+"% / "+6.5*u*n.naturalWidth/n.naturalHeight+"%)"}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fp="180",RM=0,r0=1,CM=2,ox=1,wM=2,Na=3,yr=0,ri=1,oa=2,Sr=0,ho=1,s0=2,o0=3,l0=4,DM=5,es=100,UM=101,NM=102,LM=103,OM=104,PM=200,zM=201,IM=202,BM=203,Zh=204,Kh=205,FM=206,HM=207,VM=208,GM=209,XM=210,kM=211,qM=212,YM=213,WM=214,Qh=0,Jh=1,$h=2,mo=3,tp=4,ep=5,np=6,ip=7,lx=0,jM=1,ZM=2,za=0,KM=1,QM=2,JM=3,$M=4,tE=5,eE=6,nE=7,ux=300,go=301,vo=302,ap=303,rp=304,Fc=306,sp=1e3,is=1001,op=1002,xi=1003,iE=1004,oc=1005,_i=1006,xh=1007,xr=1008,Ba=1009,cx=1010,fx=1011,wl=1012,Hp=1013,rs=1014,Pa=1015,Pl=1016,Vp=1017,Gp=1018,Dl=1020,dx=35902,hx=35899,px=1021,mx=1022,Yi=1023,Ul=1026,Nl=1027,gx=1028,Xp=1029,vx=1030,kp=1031,qp=1033,Dc=33776,Uc=33777,Nc=33778,Lc=33779,lp=35840,up=35841,cp=35842,fp=35843,dp=36196,hp=37492,pp=37496,mp=37808,gp=37809,vp=37810,_p=37811,xp=37812,Sp=37813,yp=37814,Mp=37815,Ep=37816,Tp=37817,bp=37818,Ap=37819,Rp=37820,Cp=37821,wp=36492,Dp=36494,Up=36495,Np=36283,Lp=36284,Op=36285,Pp=36286,aE=3200,rE=3201,sE=0,oE=1,Oa="",Ui="srgb",_o="srgb-linear",zc="linear",tn="srgb",Ks=7680,u0=519,lE=512,uE=513,cE=514,_x=515,fE=516,dE=517,hE=518,pE=519,c0=35044,f0="300 es",la=2e3,Ic=2001;class So{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,n);n.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let d0=1234567;const Al=Math.PI/180,Ll=180/Math.PI;function yo(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[n&255]+Vn[n>>8&255]+"-"+Vn[n>>16&15|64]+Vn[n>>24&255]+"-"+Vn[a&63|128]+Vn[a>>8&255]+"-"+Vn[a>>16&255]+Vn[a>>24&255]+Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]).toLowerCase()}function Le(o,n,a){return Math.max(n,Math.min(a,o))}function Yp(o,n){return(o%n+n)%n}function mE(o,n,a,s,u){return s+(o-n)*(u-s)/(a-n)}function gE(o,n,a){return o!==n?(a-o)/(n-o):0}function Rl(o,n,a){return(1-a)*o+a*n}function vE(o,n,a,s){return Rl(o,n,1-Math.exp(-a*s))}function _E(o,n=1){return n-Math.abs(Yp(o,n*2)-n)}function xE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*(3-2*o))}function SE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*o*(o*(o*6-15)+10))}function yE(o,n){return o+Math.floor(Math.random()*(n-o+1))}function ME(o,n){return o+Math.random()*(n-o)}function EE(o){return o*(.5-Math.random())}function TE(o){o!==void 0&&(d0=o);let n=d0+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function bE(o){return o*Al}function AE(o){return o*Ll}function RE(o){return(o&o-1)===0&&o!==0}function CE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function wE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function DE(o,n,a,s,u){const f=Math.cos,d=Math.sin,h=f(a/2),v=d(a/2),m=f((n+s)/2),_=d((n+s)/2),p=f((n-s)/2),x=d((n-s)/2),y=f((s-n)/2),b=d((s-n)/2);switch(u){case"XYX":o.set(h*_,v*p,v*x,h*m);break;case"YZY":o.set(v*x,h*_,v*p,h*m);break;case"ZXZ":o.set(v*p,v*x,h*_,h*m);break;case"XZX":o.set(h*_,v*b,v*y,h*m);break;case"YXY":o.set(v*y,h*_,v*b,h*m);break;case"ZYZ":o.set(v*b,v*y,h*_,h*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function co(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Zn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const ai={DEG2RAD:Al,RAD2DEG:Ll,generateUUID:yo,clamp:Le,euclideanModulo:Yp,mapLinear:mE,inverseLerp:gE,lerp:Rl,damp:vE,pingpong:_E,smoothstep:xE,smootherstep:SE,randInt:yE,randFloat:ME,randFloatSpread:EE,seededRandom:TE,degToRad:bE,radToDeg:AE,isPowerOfTwo:RE,ceilPowerOfTwo:CE,floorPowerOfTwo:wE,setQuaternionFromProperEuler:DE,normalize:Zn,denormalize:co};class ke{constructor(n=0,a=0){ke.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Le(this.x,n.x,a.x),this.y=Le(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Le(this.x,n,a),this.y=Le(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Le(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Le(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,d=this.y-n.y;return this.x=f*s-d*u+n.x,this.y=f*u+d*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zl{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,d,h){let v=s[u+0],m=s[u+1],_=s[u+2],p=s[u+3];const x=f[d+0],y=f[d+1],b=f[d+2],R=f[d+3];if(h===0){n[a+0]=v,n[a+1]=m,n[a+2]=_,n[a+3]=p;return}if(h===1){n[a+0]=x,n[a+1]=y,n[a+2]=b,n[a+3]=R;return}if(p!==R||v!==x||m!==y||_!==b){let M=1-h;const S=v*x+m*y+_*b+p*R,z=S>=0?1:-1,O=1-S*S;if(O>Number.EPSILON){const B=Math.sqrt(O),F=Math.atan2(B,S*z);M=Math.sin(M*F)/B,h=Math.sin(h*F)/B}const D=h*z;if(v=v*M+x*D,m=m*M+y*D,_=_*M+b*D,p=p*M+R*D,M===1-h){const B=1/Math.sqrt(v*v+m*m+_*_+p*p);v*=B,m*=B,_*=B,p*=B}}n[a]=v,n[a+1]=m,n[a+2]=_,n[a+3]=p}static multiplyQuaternionsFlat(n,a,s,u,f,d){const h=s[u],v=s[u+1],m=s[u+2],_=s[u+3],p=f[d],x=f[d+1],y=f[d+2],b=f[d+3];return n[a]=h*b+_*p+v*y-m*x,n[a+1]=v*b+_*x+m*p-h*y,n[a+2]=m*b+_*y+h*x-v*p,n[a+3]=_*b-h*p-v*x-m*y,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,d=n._order,h=Math.cos,v=Math.sin,m=h(s/2),_=h(u/2),p=h(f/2),x=v(s/2),y=v(u/2),b=v(f/2);switch(d){case"XYZ":this._x=x*_*p+m*y*b,this._y=m*y*p-x*_*b,this._z=m*_*b+x*y*p,this._w=m*_*p-x*y*b;break;case"YXZ":this._x=x*_*p+m*y*b,this._y=m*y*p-x*_*b,this._z=m*_*b-x*y*p,this._w=m*_*p+x*y*b;break;case"ZXY":this._x=x*_*p-m*y*b,this._y=m*y*p+x*_*b,this._z=m*_*b+x*y*p,this._w=m*_*p-x*y*b;break;case"ZYX":this._x=x*_*p-m*y*b,this._y=m*y*p+x*_*b,this._z=m*_*b-x*y*p,this._w=m*_*p+x*y*b;break;case"YZX":this._x=x*_*p+m*y*b,this._y=m*y*p+x*_*b,this._z=m*_*b-x*y*p,this._w=m*_*p-x*y*b;break;case"XZY":this._x=x*_*p-m*y*b,this._y=m*y*p-x*_*b,this._z=m*_*b+x*y*p,this._w=m*_*p+x*y*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],d=a[1],h=a[5],v=a[9],m=a[2],_=a[6],p=a[10],x=s+h+p;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(_-v)*y,this._y=(f-m)*y,this._z=(d-u)*y}else if(s>h&&s>p){const y=2*Math.sqrt(1+s-h-p);this._w=(_-v)/y,this._x=.25*y,this._y=(u+d)/y,this._z=(f+m)/y}else if(h>p){const y=2*Math.sqrt(1+h-s-p);this._w=(f-m)/y,this._x=(u+d)/y,this._y=.25*y,this._z=(v+_)/y}else{const y=2*Math.sqrt(1+p-s-h);this._w=(d-u)/y,this._x=(f+m)/y,this._y=(v+_)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Le(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,d=n._w,h=a._x,v=a._y,m=a._z,_=a._w;return this._x=s*_+d*h+u*m-f*v,this._y=u*_+d*v+f*h-s*m,this._z=f*_+d*m+s*v-u*h,this._w=d*_-s*h-u*v-f*m,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,d=this._w;let h=d*n._w+s*n._x+u*n._y+f*n._z;if(h<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,h=-h):this.copy(n),h>=1)return this._w=d,this._x=s,this._y=u,this._z=f,this;const v=1-h*h;if(v<=Number.EPSILON){const y=1-a;return this._w=y*d+a*this._w,this._x=y*s+a*this._x,this._y=y*u+a*this._y,this._z=y*f+a*this._z,this.normalize(),this}const m=Math.sqrt(v),_=Math.atan2(m,h),p=Math.sin((1-a)*_)/m,x=Math.sin(a*_)/m;return this._w=d*p+this._w*x,this._x=s*p+this._x*x,this._y=u*p+this._y*x,this._z=f*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ut{constructor(n=0,a=0,s=0){ut.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(h0.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(h0.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,d=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,d=n.y,h=n.z,v=n.w,m=2*(d*u-h*s),_=2*(h*a-f*u),p=2*(f*s-d*a);return this.x=a+v*m+d*p-h*_,this.y=s+v*_+h*m-f*p,this.z=u+v*p+f*_-d*m,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Le(this.x,n.x,a.x),this.y=Le(this.y,n.y,a.y),this.z=Le(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Le(this.x,n,a),this.y=Le(this.y,n,a),this.z=Le(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Le(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,d=a.x,h=a.y,v=a.z;return this.x=u*v-f*h,this.y=f*d-s*v,this.z=s*h-u*d,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return Sh.copy(this).projectOnVector(n),this.sub(Sh)}reflect(n){return this.sub(Sh.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Le(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sh=new ut,h0=new zl;class Ee{constructor(n,a,s,u,f,d,h,v,m){Ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,v,m)}set(n,a,s,u,f,d,h,v,m){const _=this.elements;return _[0]=n,_[1]=u,_[2]=h,_[3]=a,_[4]=f,_[5]=v,_[6]=s,_[7]=d,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[3],v=s[6],m=s[1],_=s[4],p=s[7],x=s[2],y=s[5],b=s[8],R=u[0],M=u[3],S=u[6],z=u[1],O=u[4],D=u[7],B=u[2],F=u[5],L=u[8];return f[0]=d*R+h*z+v*B,f[3]=d*M+h*O+v*F,f[6]=d*S+h*D+v*L,f[1]=m*R+_*z+p*B,f[4]=m*M+_*O+p*F,f[7]=m*S+_*D+p*L,f[2]=x*R+y*z+b*B,f[5]=x*M+y*O+b*F,f[8]=x*S+y*D+b*L,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],v=n[6],m=n[7],_=n[8];return a*d*_-a*h*m-s*f*_+s*h*v+u*f*m-u*d*v}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],v=n[6],m=n[7],_=n[8],p=_*d-h*m,x=h*v-_*f,y=m*f-d*v,b=a*p+s*x+u*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return n[0]=p*R,n[1]=(u*m-_*s)*R,n[2]=(h*s-u*d)*R,n[3]=x*R,n[4]=(_*a-u*v)*R,n[5]=(u*f-h*a)*R,n[6]=y*R,n[7]=(s*v-m*a)*R,n[8]=(d*a-s*f)*R,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,d,h){const v=Math.cos(f),m=Math.sin(f);return this.set(s*v,s*m,-s*(v*d+m*h)+d+n,-u*m,u*v,-u*(-m*d+v*h)+h+a,0,0,1),this}scale(n,a){return this.premultiply(yh.makeScale(n,a)),this}rotate(n){return this.premultiply(yh.makeRotation(-n)),this}translate(n,a){return this.premultiply(yh.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const yh=new Ee;function xx(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function Bc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function UE(){const o=Bc("canvas");return o.style.display="block",o}const p0={};function Ol(o){o in p0||(p0[o]=!0,console.warn(o))}function NE(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const m0=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),g0=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function LE(){const o={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===tn&&(u.r=Ia(u.r),u.g=Ia(u.g),u.b=Ia(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===tn&&(u.r=po(u.r),u.g=po(u.g),u.b=po(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Oa?zc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return Ol("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return Ol("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[_o]:{primaries:n,whitePoint:s,transfer:zc,toXYZ:m0,fromXYZ:g0,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:n,whitePoint:s,transfer:tn,toXYZ:m0,fromXYZ:g0,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),o}const Ge=LE();function Ia(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function po(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Qs;class OE{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Qs===void 0&&(Qs=Bc("canvas")),Qs.width=n.width,Qs.height=n.height;const u=Qs.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Qs}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=Bc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Ia(f[d]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Ia(a[s]/255)*255):a[s]=Ia(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let PE=0;class Wp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:PE++}),this.uuid=yo(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(Mh(u[d].image)):f.push(Mh(u[d]))}else f=Mh(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function Mh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?OE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zE=0;const Eh=new ut;class Un extends So{constructor(n=Un.DEFAULT_IMAGE,a=Un.DEFAULT_MAPPING,s=is,u=is,f=_i,d=xr,h=Yi,v=Ba,m=Un.DEFAULT_ANISOTROPY,_=Oa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zE++}),this.uuid=yo(),this.name="",this.source=new Wp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=v,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==ux)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case sp:n.x=n.x-Math.floor(n.x);break;case is:n.x=n.x<0?0:1;break;case op:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case sp:n.y=n.y-Math.floor(n.y);break;case is:n.y=n.y<0?0:1;break;case op:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=ux;Un.DEFAULT_ANISOTROPY=1;class ln{constructor(n=0,a=0,s=0,u=1){ln.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,d=n.elements;return this.x=d[0]*a+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*u+d[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const v=n.elements,m=v[0],_=v[4],p=v[8],x=v[1],y=v[5],b=v[9],R=v[2],M=v[6],S=v[10];if(Math.abs(_-x)<.01&&Math.abs(p-R)<.01&&Math.abs(b-M)<.01){if(Math.abs(_+x)<.1&&Math.abs(p+R)<.1&&Math.abs(b+M)<.1&&Math.abs(m+y+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const O=(m+1)/2,D=(y+1)/2,B=(S+1)/2,F=(_+x)/4,L=(p+R)/4,Y=(b+M)/4;return O>D&&O>B?O<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(O),u=F/s,f=L/s):D>B?D<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),s=F/u,f=Y/u):B<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(B),s=L/f,u=Y/f),this.set(s,u,f,a),this}let z=Math.sqrt((M-b)*(M-b)+(p-R)*(p-R)+(x-_)*(x-_));return Math.abs(z)<.001&&(z=1),this.x=(M-b)/z,this.y=(p-R)/z,this.z=(x-_)/z,this.w=Math.acos((m+y+S-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Le(this.x,n.x,a.x),this.y=Le(this.y,n.y,a.y),this.z=Le(this.z,n.z,a.z),this.w=Le(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Le(this.x,n,a),this.y=Le(this.y,n,a),this.z=Le(this.z,n,a),this.w=Le(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Le(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class IE extends So{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new ln(0,0,n,a),this.scissorTest=!1,this.viewport=new ln(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new Un(u);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:_i,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new Wp(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mr extends IE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class Sx extends Un{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=xi,this.minFilter=xi,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class BE extends Un{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=xi,this.minFilter=xi,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il{constructor(n=new ut(1/0,1/0,1/0),a=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Gi.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Gi.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Gi.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)n.isMesh===!0?n.getVertexPosition(d,Gi):Gi.fromBufferAttribute(f,d),Gi.applyMatrix4(n.matrixWorld),this.expandByPoint(Gi);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),lc.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),lc.copy(s.boundingBox)),lc.applyMatrix4(n.matrixWorld),this.union(lc)}const u=n.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Gi),Gi.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(_l),uc.subVectors(this.max,_l),Js.subVectors(n.a,_l),$s.subVectors(n.b,_l),to.subVectors(n.c,_l),hr.subVectors($s,Js),pr.subVectors(to,$s),Yr.subVectors(Js,to);let a=[0,-hr.z,hr.y,0,-pr.z,pr.y,0,-Yr.z,Yr.y,hr.z,0,-hr.x,pr.z,0,-pr.x,Yr.z,0,-Yr.x,-hr.y,hr.x,0,-pr.y,pr.x,0,-Yr.y,Yr.x,0];return!Th(a,Js,$s,to,uc)||(a=[1,0,0,0,1,0,0,0,1],!Th(a,Js,$s,to,uc))?!1:(cc.crossVectors(hr,pr),a=[cc.x,cc.y,cc.z],Th(a,Js,$s,to,uc))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Gi).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Gi).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(Ra[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),Ra[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),Ra[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),Ra[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),Ra[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),Ra[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),Ra[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),Ra[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(Ra),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const Ra=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],Gi=new ut,lc=new Il,Js=new ut,$s=new ut,to=new ut,hr=new ut,pr=new ut,Yr=new ut,_l=new ut,uc=new ut,cc=new ut,Wr=new ut;function Th(o,n,a,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Wr.fromArray(o,f);const h=u.x*Math.abs(Wr.x)+u.y*Math.abs(Wr.y)+u.z*Math.abs(Wr.z),v=n.dot(Wr),m=a.dot(Wr),_=s.dot(Wr);if(Math.max(-Math.max(v,m,_),Math.min(v,m,_))>h)return!1}return!0}const FE=new Il,xl=new ut,bh=new ut;class jp{constructor(n=new ut,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):FE.setFromPoints(n).getCenter(s);let u=0;for(let f=0,d=n.length;f<d;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;xl.subVectors(n,this.center);const a=xl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(xl,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(bh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(xl.copy(n.center).add(bh)),this.expandByPoint(xl.copy(n.center).sub(bh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const Ca=new ut,Ah=new ut,fc=new ut,mr=new ut,Rh=new ut,dc=new ut,Ch=new ut;class yx{constructor(n=new ut,a=new ut(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,Ca)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=Ca.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(Ca.copy(this.origin).addScaledVector(this.direction,a),Ca.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){Ah.copy(n).add(a).multiplyScalar(.5),fc.copy(a).sub(n).normalize(),mr.copy(this.origin).sub(Ah);const f=n.distanceTo(a)*.5,d=-this.direction.dot(fc),h=mr.dot(this.direction),v=-mr.dot(fc),m=mr.lengthSq(),_=Math.abs(1-d*d);let p,x,y,b;if(_>0)if(p=d*v-h,x=d*h-v,b=f*_,p>=0)if(x>=-b)if(x<=b){const R=1/_;p*=R,x*=R,y=p*(p+d*x+2*h)+x*(d*p+x+2*v)+m}else x=f,p=Math.max(0,-(d*x+h)),y=-p*p+x*(x+2*v)+m;else x=-f,p=Math.max(0,-(d*x+h)),y=-p*p+x*(x+2*v)+m;else x<=-b?(p=Math.max(0,-(-d*f+h)),x=p>0?-f:Math.min(Math.max(-f,-v),f),y=-p*p+x*(x+2*v)+m):x<=b?(p=0,x=Math.min(Math.max(-f,-v),f),y=x*(x+2*v)+m):(p=Math.max(0,-(d*f+h)),x=p>0?f:Math.min(Math.max(-f,-v),f),y=-p*p+x*(x+2*v)+m);else x=d>0?-f:f,p=Math.max(0,-(d*x+h)),y=-p*p+x*(x+2*v)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(Ah).addScaledVector(fc,x),y}intersectSphere(n,a){Ca.subVectors(n.center,this.origin);const s=Ca.dot(this.direction),u=Ca.dot(Ca)-s*s,f=n.radius*n.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,v=s+d;return v<0?null:h<0?this.at(v,a):this.at(h,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,d,h,v;const m=1/this.direction.x,_=1/this.direction.y,p=1/this.direction.z,x=this.origin;return m>=0?(s=(n.min.x-x.x)*m,u=(n.max.x-x.x)*m):(s=(n.max.x-x.x)*m,u=(n.min.x-x.x)*m),_>=0?(f=(n.min.y-x.y)*_,d=(n.max.y-x.y)*_):(f=(n.max.y-x.y)*_,d=(n.min.y-x.y)*_),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),p>=0?(h=(n.min.z-x.z)*p,v=(n.max.z-x.z)*p):(h=(n.max.z-x.z)*p,v=(n.min.z-x.z)*p),s>v||h>u)||((h>s||s!==s)&&(s=h),(v<u||u!==u)&&(u=v),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,Ca)!==null}intersectTriangle(n,a,s,u,f){Rh.subVectors(a,n),dc.subVectors(s,n),Ch.crossVectors(Rh,dc);let d=this.direction.dot(Ch),h;if(d>0){if(u)return null;h=1}else if(d<0)h=-1,d=-d;else return null;mr.subVectors(this.origin,n);const v=h*this.direction.dot(dc.crossVectors(mr,dc));if(v<0)return null;const m=h*this.direction.dot(Rh.cross(mr));if(m<0||v+m>d)return null;const _=-h*mr.dot(Ch);return _<0?null:this.at(_/d,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yn{constructor(n,a,s,u,f,d,h,v,m,_,p,x,y,b,R,M){yn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,v,m,_,p,x,y,b,R,M)}set(n,a,s,u,f,d,h,v,m,_,p,x,y,b,R,M){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=d,S[9]=h,S[13]=v,S[2]=m,S[6]=_,S[10]=p,S[14]=x,S[3]=y,S[7]=b,S[11]=R,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/eo.setFromMatrixColumn(n,0).length(),f=1/eo.setFromMatrixColumn(n,1).length(),d=1/eo.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,d=Math.cos(s),h=Math.sin(s),v=Math.cos(u),m=Math.sin(u),_=Math.cos(f),p=Math.sin(f);if(n.order==="XYZ"){const x=d*_,y=d*p,b=h*_,R=h*p;a[0]=v*_,a[4]=-v*p,a[8]=m,a[1]=y+b*m,a[5]=x-R*m,a[9]=-h*v,a[2]=R-x*m,a[6]=b+y*m,a[10]=d*v}else if(n.order==="YXZ"){const x=v*_,y=v*p,b=m*_,R=m*p;a[0]=x+R*h,a[4]=b*h-y,a[8]=d*m,a[1]=d*p,a[5]=d*_,a[9]=-h,a[2]=y*h-b,a[6]=R+x*h,a[10]=d*v}else if(n.order==="ZXY"){const x=v*_,y=v*p,b=m*_,R=m*p;a[0]=x-R*h,a[4]=-d*p,a[8]=b+y*h,a[1]=y+b*h,a[5]=d*_,a[9]=R-x*h,a[2]=-d*m,a[6]=h,a[10]=d*v}else if(n.order==="ZYX"){const x=d*_,y=d*p,b=h*_,R=h*p;a[0]=v*_,a[4]=b*m-y,a[8]=x*m+R,a[1]=v*p,a[5]=R*m+x,a[9]=y*m-b,a[2]=-m,a[6]=h*v,a[10]=d*v}else if(n.order==="YZX"){const x=d*v,y=d*m,b=h*v,R=h*m;a[0]=v*_,a[4]=R-x*p,a[8]=b*p+y,a[1]=p,a[5]=d*_,a[9]=-h*_,a[2]=-m*_,a[6]=y*p+b,a[10]=x-R*p}else if(n.order==="XZY"){const x=d*v,y=d*m,b=h*v,R=h*m;a[0]=v*_,a[4]=-p,a[8]=m*_,a[1]=x*p+R,a[5]=d*_,a[9]=y*p-b,a[2]=b*p-y,a[6]=h*_,a[10]=R*p+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(HE,n,VE)}lookAt(n,a,s){const u=this.elements;return gi.subVectors(n,a),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),gr.crossVectors(s,gi),gr.lengthSq()===0&&(Math.abs(s.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),gr.crossVectors(s,gi)),gr.normalize(),hc.crossVectors(gi,gr),u[0]=gr.x,u[4]=hc.x,u[8]=gi.x,u[1]=gr.y,u[5]=hc.y,u[9]=gi.y,u[2]=gr.z,u[6]=hc.z,u[10]=gi.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[4],v=s[8],m=s[12],_=s[1],p=s[5],x=s[9],y=s[13],b=s[2],R=s[6],M=s[10],S=s[14],z=s[3],O=s[7],D=s[11],B=s[15],F=u[0],L=u[4],Y=u[8],w=u[12],C=u[1],H=u[5],lt=u[9],dt=u[13],St=u[2],J=u[6],k=u[10],nt=u[14],K=u[3],vt=u[7],Tt=u[11],qt=u[15];return f[0]=d*F+h*C+v*St+m*K,f[4]=d*L+h*H+v*J+m*vt,f[8]=d*Y+h*lt+v*k+m*Tt,f[12]=d*w+h*dt+v*nt+m*qt,f[1]=_*F+p*C+x*St+y*K,f[5]=_*L+p*H+x*J+y*vt,f[9]=_*Y+p*lt+x*k+y*Tt,f[13]=_*w+p*dt+x*nt+y*qt,f[2]=b*F+R*C+M*St+S*K,f[6]=b*L+R*H+M*J+S*vt,f[10]=b*Y+R*lt+M*k+S*Tt,f[14]=b*w+R*dt+M*nt+S*qt,f[3]=z*F+O*C+D*St+B*K,f[7]=z*L+O*H+D*J+B*vt,f[11]=z*Y+O*lt+D*k+B*Tt,f[15]=z*w+O*dt+D*nt+B*qt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],d=n[1],h=n[5],v=n[9],m=n[13],_=n[2],p=n[6],x=n[10],y=n[14],b=n[3],R=n[7],M=n[11],S=n[15];return b*(+f*v*p-u*m*p-f*h*x+s*m*x+u*h*y-s*v*y)+R*(+a*v*y-a*m*x+f*d*x-u*d*y+u*m*_-f*v*_)+M*(+a*m*p-a*h*y-f*d*p+s*d*y+f*h*_-s*m*_)+S*(-u*h*_-a*v*p+a*h*x+u*d*p-s*d*x+s*v*_)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],v=n[6],m=n[7],_=n[8],p=n[9],x=n[10],y=n[11],b=n[12],R=n[13],M=n[14],S=n[15],z=p*M*m-R*x*m+R*v*y-h*M*y-p*v*S+h*x*S,O=b*x*m-_*M*m-b*v*y+d*M*y+_*v*S-d*x*S,D=_*R*m-b*p*m+b*h*y-d*R*y-_*h*S+d*p*S,B=b*p*v-_*R*v-b*h*x+d*R*x+_*h*M-d*p*M,F=a*z+s*O+u*D+f*B;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/F;return n[0]=z*L,n[1]=(R*x*f-p*M*f-R*u*y+s*M*y+p*u*S-s*x*S)*L,n[2]=(h*M*f-R*v*f+R*u*m-s*M*m-h*u*S+s*v*S)*L,n[3]=(p*v*f-h*x*f-p*u*m+s*x*m+h*u*y-s*v*y)*L,n[4]=O*L,n[5]=(_*M*f-b*x*f+b*u*y-a*M*y-_*u*S+a*x*S)*L,n[6]=(b*v*f-d*M*f-b*u*m+a*M*m+d*u*S-a*v*S)*L,n[7]=(d*x*f-_*v*f+_*u*m-a*x*m-d*u*y+a*v*y)*L,n[8]=D*L,n[9]=(b*p*f-_*R*f-b*s*y+a*R*y+_*s*S-a*p*S)*L,n[10]=(d*R*f-b*h*f+b*s*m-a*R*m-d*s*S+a*h*S)*L,n[11]=(_*h*f-d*p*f-_*s*m+a*p*m+d*s*y-a*h*y)*L,n[12]=B*L,n[13]=(_*R*u-b*p*u+b*s*x-a*R*x-_*s*M+a*p*M)*L,n[14]=(b*h*u-d*R*u-b*s*v+a*R*v+d*s*M-a*h*M)*L,n[15]=(d*p*u-_*h*u+_*s*v-a*p*v-d*s*x+a*h*x)*L,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,d=n.x,h=n.y,v=n.z,m=f*d,_=f*h;return this.set(m*d+s,m*h-u*v,m*v+u*h,0,m*h+u*v,_*h+s,_*v-u*d,0,m*v-u*h,_*v+u*d,f*v*v+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,d){return this.set(1,s,f,0,n,1,d,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,d=a._y,h=a._z,v=a._w,m=f+f,_=d+d,p=h+h,x=f*m,y=f*_,b=f*p,R=d*_,M=d*p,S=h*p,z=v*m,O=v*_,D=v*p,B=s.x,F=s.y,L=s.z;return u[0]=(1-(R+S))*B,u[1]=(y+D)*B,u[2]=(b-O)*B,u[3]=0,u[4]=(y-D)*F,u[5]=(1-(x+S))*F,u[6]=(M+z)*F,u[7]=0,u[8]=(b+O)*L,u[9]=(M-z)*L,u[10]=(1-(x+R))*L,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=eo.set(u[0],u[1],u[2]).length();const d=eo.set(u[4],u[5],u[6]).length(),h=eo.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Xi.copy(this);const m=1/f,_=1/d,p=1/h;return Xi.elements[0]*=m,Xi.elements[1]*=m,Xi.elements[2]*=m,Xi.elements[4]*=_,Xi.elements[5]*=_,Xi.elements[6]*=_,Xi.elements[8]*=p,Xi.elements[9]*=p,Xi.elements[10]*=p,a.setFromRotationMatrix(Xi),s.x=f,s.y=d,s.z=h,this}makePerspective(n,a,s,u,f,d,h=la,v=!1){const m=this.elements,_=2*f/(a-n),p=2*f/(s-u),x=(a+n)/(a-n),y=(s+u)/(s-u);let b,R;if(v)b=f/(d-f),R=d*f/(d-f);else if(h===la)b=-(d+f)/(d-f),R=-2*d*f/(d-f);else if(h===Ic)b=-d/(d-f),R=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=p,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(n,a,s,u,f,d,h=la,v=!1){const m=this.elements,_=2/(a-n),p=2/(s-u),x=-(a+n)/(a-n),y=-(s+u)/(s-u);let b,R;if(v)b=1/(d-f),R=d/(d-f);else if(h===la)b=-2/(d-f),R=-(d+f)/(d-f);else if(h===Ic)b=-1/(d-f),R=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=p,m[9]=0,m[13]=y,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const eo=new ut,Xi=new yn,HE=new ut(0,0,0),VE=new ut(1,1,1),gr=new ut,hc=new ut,gi=new ut,v0=new yn,_0=new zl;class Fa{constructor(n=0,a=0,s=0,u=Fa.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],d=u[4],h=u[8],v=u[1],m=u[5],_=u[9],p=u[2],x=u[6],y=u[10];switch(a){case"XYZ":this._y=Math.asin(Le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,y),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(v,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Le(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,y),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(v,f));break;case"ZYX":this._y=Math.asin(-Le(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(v,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Le(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-Le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-_,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return v0.makeRotationFromQuaternion(n),this.setFromRotationMatrix(v0,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return _0.setFromEuler(this),this.setFromQuaternion(_0,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fa.DEFAULT_ORDER="XYZ";class Zp{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let GE=0;const x0=new ut,no=new zl,wa=new yn,pc=new ut,Sl=new ut,XE=new ut,kE=new zl,S0=new ut(1,0,0),y0=new ut(0,1,0),M0=new ut(0,0,1),E0={type:"added"},qE={type:"removed"},io={type:"childadded",child:null},wh={type:"childremoved",child:null};class Si extends So{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:GE++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Si.DEFAULT_UP.clone();const n=new ut,a=new Fa,s=new zl,u=new ut(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new yn},normalMatrix:{value:new Ee}}),this.matrix=new yn,this.matrixWorld=new yn,this.matrixAutoUpdate=Si.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return no.setFromAxisAngle(n,a),this.quaternion.multiply(no),this}rotateOnWorldAxis(n,a){return no.setFromAxisAngle(n,a),this.quaternion.premultiply(no),this}rotateX(n){return this.rotateOnAxis(S0,n)}rotateY(n){return this.rotateOnAxis(y0,n)}rotateZ(n){return this.rotateOnAxis(M0,n)}translateOnAxis(n,a){return x0.copy(n).applyQuaternion(this.quaternion),this.position.add(x0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(S0,n)}translateY(n){return this.translateOnAxis(y0,n)}translateZ(n){return this.translateOnAxis(M0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(wa.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?pc.copy(n):pc.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),Sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wa.lookAt(Sl,pc,this.up):wa.lookAt(pc,Sl,this.up),this.quaternion.setFromRotationMatrix(wa),u&&(wa.extractRotation(u.matrixWorld),no.setFromRotationMatrix(wa),this.quaternion.premultiply(no.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(E0),io.child=n,this.dispatchEvent(io),io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(qE),wh.child=n,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),wa.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),wa.multiply(n.parent.matrixWorld)),n.applyMatrix4(wa),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(E0),io.child=n,this.dispatchEvent(io),io.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(n,a);if(d!==void 0)return d}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,n,XE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,kE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,v){return h[v.uuid]===void 0&&(h[v.uuid]=v.toJSON(n)),v.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const v=h.shapes;if(Array.isArray(v))for(let m=0,_=v.length;m<_;m++){const p=v[m];f(n.shapes,p)}else f(n.shapes,v)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let v=0,m=this.material.length;v<m;v++)h.push(f(n.materials,this.material[v]));u.material=h}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const v=this.animations[h];u.animations.push(f(n.animations,v))}}if(a){const h=d(n.geometries),v=d(n.materials),m=d(n.textures),_=d(n.images),p=d(n.shapes),x=d(n.skeletons),y=d(n.animations),b=d(n.nodes);h.length>0&&(s.geometries=h),v.length>0&&(s.materials=v),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),p.length>0&&(s.shapes=p),x.length>0&&(s.skeletons=x),y.length>0&&(s.animations=y),b.length>0&&(s.nodes=b)}return s.object=u,s;function d(h){const v=[];for(const m in h){const _=h[m];delete _.metadata,v.push(_)}return v}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}Si.DEFAULT_UP=new ut(0,1,0);Si.DEFAULT_MATRIX_AUTO_UPDATE=!0;Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ki=new ut,Da=new ut,Dh=new ut,Ua=new ut,ao=new ut,ro=new ut,T0=new ut,Uh=new ut,Nh=new ut,Lh=new ut,Oh=new ln,Ph=new ln,zh=new ln;class qi{constructor(n=new ut,a=new ut,s=new ut){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),ki.subVectors(n,a),u.cross(ki);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){ki.subVectors(u,a),Da.subVectors(s,a),Dh.subVectors(n,a);const d=ki.dot(ki),h=ki.dot(Da),v=ki.dot(Dh),m=Da.dot(Da),_=Da.dot(Dh),p=d*m-h*h;if(p===0)return f.set(0,0,0),null;const x=1/p,y=(m*v-h*_)*x,b=(d*_-h*v)*x;return f.set(1-y-b,b,y)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,Ua)===null?!1:Ua.x>=0&&Ua.y>=0&&Ua.x+Ua.y<=1}static getInterpolation(n,a,s,u,f,d,h,v){return this.getBarycoord(n,a,s,u,Ua)===null?(v.x=0,v.y=0,"z"in v&&(v.z=0),"w"in v&&(v.w=0),null):(v.setScalar(0),v.addScaledVector(f,Ua.x),v.addScaledVector(d,Ua.y),v.addScaledVector(h,Ua.z),v)}static getInterpolatedAttribute(n,a,s,u,f,d){return Oh.setScalar(0),Ph.setScalar(0),zh.setScalar(0),Oh.fromBufferAttribute(n,a),Ph.fromBufferAttribute(n,s),zh.fromBufferAttribute(n,u),d.setScalar(0),d.addScaledVector(Oh,f.x),d.addScaledVector(Ph,f.y),d.addScaledVector(zh,f.z),d}static isFrontFacing(n,a,s,u){return ki.subVectors(s,a),Da.subVectors(n,a),ki.cross(Da).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return ki.subVectors(this.c,this.b),Da.subVectors(this.a,this.b),ki.cross(Da).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return qi.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return qi.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return qi.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return qi.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return qi.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let d,h;ao.subVectors(u,s),ro.subVectors(f,s),Uh.subVectors(n,s);const v=ao.dot(Uh),m=ro.dot(Uh);if(v<=0&&m<=0)return a.copy(s);Nh.subVectors(n,u);const _=ao.dot(Nh),p=ro.dot(Nh);if(_>=0&&p<=_)return a.copy(u);const x=v*p-_*m;if(x<=0&&v>=0&&_<=0)return d=v/(v-_),a.copy(s).addScaledVector(ao,d);Lh.subVectors(n,f);const y=ao.dot(Lh),b=ro.dot(Lh);if(b>=0&&y<=b)return a.copy(f);const R=y*m-v*b;if(R<=0&&m>=0&&b<=0)return h=m/(m-b),a.copy(s).addScaledVector(ro,h);const M=_*b-y*p;if(M<=0&&p-_>=0&&y-b>=0)return T0.subVectors(f,u),h=(p-_)/(p-_+(y-b)),a.copy(u).addScaledVector(T0,h);const S=1/(M+R+x);return d=R*S,h=x*S,a.copy(s).addScaledVector(ao,d).addScaledVector(ro,h)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const Mx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},mc={h:0,s:0,l:0};function Ih(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class nn{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=Ui){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Ge.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=Ge.workingColorSpace){return this.r=n,this.g=a,this.b=s,Ge.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=Ge.workingColorSpace){if(n=Yp(n,1),a=Le(a,0,1),s=Le(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=Ih(d,f,n+1/3),this.g=Ih(d,f,n),this.b=Ih(d,f,n-1/3)}return Ge.colorSpaceToWorking(this,u),this}setStyle(n,a=Ui){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=Ui){const s=Mx[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Ia(n.r),this.g=Ia(n.g),this.b=Ia(n.b),this}copyLinearToSRGB(n){return this.r=po(n.r),this.g=po(n.g),this.b=po(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=Ui){return Ge.workingToColorSpace(Gn.copy(this),n),Math.round(Le(Gn.r*255,0,255))*65536+Math.round(Le(Gn.g*255,0,255))*256+Math.round(Le(Gn.b*255,0,255))}getHexString(n=Ui){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Ge.workingColorSpace){Ge.workingToColorSpace(Gn.copy(this),a);const s=Gn.r,u=Gn.g,f=Gn.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let v,m;const _=(h+d)/2;if(h===d)v=0,m=0;else{const p=d-h;switch(m=_<=.5?p/(d+h):p/(2-d-h),d){case s:v=(u-f)/p+(u<f?6:0);break;case u:v=(f-s)/p+2;break;case f:v=(s-u)/p+4;break}v/=6}return n.h=v,n.s=m,n.l=_,n}getRGB(n,a=Ge.workingColorSpace){return Ge.workingToColorSpace(Gn.copy(this),a),n.r=Gn.r,n.g=Gn.g,n.b=Gn.b,n}getStyle(n=Ui){Ge.workingToColorSpace(Gn.copy(this),n);const a=Gn.r,s=Gn.g,u=Gn.b;return n!==Ui?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(vr),this.setHSL(vr.h+n,vr.s+a,vr.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(vr),n.getHSL(mc);const s=Rl(vr.h,mc.h,a),u=Rl(vr.s,mc.s,a),f=Rl(vr.l,mc.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new nn;nn.NAMES=Mx;let YE=0;class Hc extends So{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=yo(),this.name="",this.type="Material",this.blending=ho,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=Kh,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nn(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==ho&&(s.blending=this.blending),this.side!==yr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Zh&&(s.blendSrc=this.blendSrc),this.blendDst!==Kh&&(s.blendDst=this.blendDst),this.blendEquation!==es&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==u0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const v=f[h];delete v.metadata,d.push(v)}return d}if(a){const f=u(n.textures),d=u(n.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class Ex extends Hc{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fa,this.combine=lx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const Sn=new ut,gc=new ke;let WE=0;class ua{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:WE++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=c0,this.updateRanges=[],this.gpuType=Pa,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)gc.fromBufferAttribute(this,a),gc.applyMatrix3(n),this.setXY(a,gc.x,gc.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)Sn.fromBufferAttribute(this,a),Sn.applyMatrix3(n),this.setXYZ(a,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)Sn.fromBufferAttribute(this,a),Sn.applyMatrix4(n),this.setXYZ(a,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)Sn.fromBufferAttribute(this,a),Sn.applyNormalMatrix(n),this.setXYZ(a,Sn.x,Sn.y,Sn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)Sn.fromBufferAttribute(this,a),Sn.transformDirection(n),this.setXYZ(a,Sn.x,Sn.y,Sn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=co(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Zn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=co(a,this.array)),a}setX(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=co(a,this.array)),a}setY(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=co(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=co(a,this.array)),a}setW(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array),u=Zn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array),u=Zn(u,this.array),f=Zn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==c0&&(n.usage=this.usage),n}}class Tx extends ua{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class bx extends ua{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class as extends ua{constructor(n,a,s){super(new Float32Array(n),a,s)}}let jE=0;const Di=new yn,Bh=new Si,so=new ut,vi=new Il,yl=new Il,Dn=new ut;class ss extends So{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jE++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(xx(n)?bx:Tx)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new Ee().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return Di.makeRotationFromQuaternion(n),this.applyMatrix4(Di),this}rotateX(n){return Di.makeRotationX(n),this.applyMatrix4(Di),this}rotateY(n){return Di.makeRotationY(n),this.applyMatrix4(Di),this}rotateZ(n){return Di.makeRotationZ(n),this.applyMatrix4(Di),this}translate(n,a,s){return Di.makeTranslation(n,a,s),this.applyMatrix4(Di),this}scale(n,a,s){return Di.makeScale(n,a,s),this.applyMatrix4(Di),this}lookAt(n){return Bh.lookAt(n),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const d=n[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new as(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Il);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];vi.setFromBufferAttribute(f),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jp);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(n){const s=this.boundingSphere.center;if(vi.setFromBufferAttribute(n),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];yl.setFromBufferAttribute(h),this.morphTargetsRelative?(Dn.addVectors(vi.min,yl.min),vi.expandByPoint(Dn),Dn.addVectors(vi.max,yl.max),vi.expandByPoint(Dn)):(vi.expandByPoint(yl.min),vi.expandByPoint(yl.max))}vi.getCenter(s);let u=0;for(let f=0,d=n.count;f<d;f++)Dn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(Dn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],v=this.morphTargetsRelative;for(let m=0,_=h.count;m<_;m++)Dn.fromBufferAttribute(h,m),v&&(so.fromBufferAttribute(n,m),Dn.add(so)),u=Math.max(u,s.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ua(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],v=[];for(let Y=0;Y<s.count;Y++)h[Y]=new ut,v[Y]=new ut;const m=new ut,_=new ut,p=new ut,x=new ke,y=new ke,b=new ke,R=new ut,M=new ut;function S(Y,w,C){m.fromBufferAttribute(s,Y),_.fromBufferAttribute(s,w),p.fromBufferAttribute(s,C),x.fromBufferAttribute(f,Y),y.fromBufferAttribute(f,w),b.fromBufferAttribute(f,C),_.sub(m),p.sub(m),y.sub(x),b.sub(x);const H=1/(y.x*b.y-b.x*y.y);isFinite(H)&&(R.copy(_).multiplyScalar(b.y).addScaledVector(p,-y.y).multiplyScalar(H),M.copy(p).multiplyScalar(y.x).addScaledVector(_,-b.x).multiplyScalar(H),h[Y].add(R),h[w].add(R),h[C].add(R),v[Y].add(M),v[w].add(M),v[C].add(M))}let z=this.groups;z.length===0&&(z=[{start:0,count:n.count}]);for(let Y=0,w=z.length;Y<w;++Y){const C=z[Y],H=C.start,lt=C.count;for(let dt=H,St=H+lt;dt<St;dt+=3)S(n.getX(dt+0),n.getX(dt+1),n.getX(dt+2))}const O=new ut,D=new ut,B=new ut,F=new ut;function L(Y){B.fromBufferAttribute(u,Y),F.copy(B);const w=h[Y];O.copy(w),O.sub(B.multiplyScalar(B.dot(w))).normalize(),D.crossVectors(F,w);const H=D.dot(v[Y])<0?-1:1;d.setXYZW(Y,O.x,O.y,O.z,H)}for(let Y=0,w=z.length;Y<w;++Y){const C=z[Y],H=C.start,lt=C.count;for(let dt=H,St=H+lt;dt<St;dt+=3)L(n.getX(dt+0)),L(n.getX(dt+1)),L(n.getX(dt+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ua(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,y=s.count;x<y;x++)s.setXYZ(x,0,0,0);const u=new ut,f=new ut,d=new ut,h=new ut,v=new ut,m=new ut,_=new ut,p=new ut;if(n)for(let x=0,y=n.count;x<y;x+=3){const b=n.getX(x+0),R=n.getX(x+1),M=n.getX(x+2);u.fromBufferAttribute(a,b),f.fromBufferAttribute(a,R),d.fromBufferAttribute(a,M),_.subVectors(d,f),p.subVectors(u,f),_.cross(p),h.fromBufferAttribute(s,b),v.fromBufferAttribute(s,R),m.fromBufferAttribute(s,M),h.add(_),v.add(_),m.add(_),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(R,v.x,v.y,v.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let x=0,y=a.count;x<y;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),d.fromBufferAttribute(a,x+2),_.subVectors(d,f),p.subVectors(u,f),_.cross(p),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)Dn.fromBufferAttribute(n,a),Dn.normalize(),n.setXYZ(a,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function n(h,v){const m=h.array,_=h.itemSize,p=h.normalized,x=new m.constructor(v.length*_);let y=0,b=0;for(let R=0,M=v.length;R<M;R++){h.isInterleavedBufferAttribute?y=v[R]*h.data.stride+h.offset:y=v[R]*_;for(let S=0;S<_;S++)x[b++]=m[y++]}return new ua(x,_,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new ss,s=this.index.array,u=this.attributes;for(const h in u){const v=u[h],m=n(v,s);a.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const v=[],m=f[h];for(let _=0,p=m.length;_<p;_++){const x=m[_],y=n(x,s);v.push(y)}a.morphAttributes[h]=v}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,v=d.length;h<v;h++){const m=d[h];a.addGroup(m.start,m.count,m.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const v=this.parameters;for(const m in v)v[m]!==void 0&&(n[m]=v[m]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const v in s){const m=s[v];n.data.attributes[v]=m.toJSON(n.data)}const u={};let f=!1;for(const v in this.morphAttributes){const m=this.morphAttributes[v],_=[];for(let p=0,x=m.length;p<x;p++){const y=m[p];_.push(y.toJSON(n.data))}_.length>0&&(u[v]=_,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(n.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(n.data.boundingSphere=h.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const m in u){const _=u[m];this.setAttribute(m,_.clone(a))}const f=n.morphAttributes;for(const m in f){const _=[],p=f[m];for(let x=0,y=p.length;x<y;x++)_.push(p[x].clone(a));this.morphAttributes[m]=_}this.morphTargetsRelative=n.morphTargetsRelative;const d=n.groups;for(let m=0,_=d.length;m<_;m++){const p=d[m];this.addGroup(p.start,p.count,p.materialIndex)}const h=n.boundingBox;h!==null&&(this.boundingBox=h.clone());const v=n.boundingSphere;return v!==null&&(this.boundingSphere=v.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const b0=new yn,jr=new yx,vc=new jp,A0=new ut,_c=new ut,xc=new ut,Sc=new ut,Fh=new ut,yc=new ut,R0=new ut,Mc=new ut;class Wi extends Si{constructor(n=new ss,a=new Ex){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const h=this.morphTargetInfluences;if(f&&h){yc.set(0,0,0);for(let v=0,m=f.length;v<m;v++){const _=h[v],p=f[v];_!==0&&(Fh.fromBufferAttribute(p,n),d?yc.addScaledVector(Fh,_):yc.addScaledVector(Fh.sub(a),_))}a.add(yc)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),vc.copy(s.boundingSphere),vc.applyMatrix4(f),jr.copy(n.ray).recast(n.near),!(vc.containsPoint(jr.origin)===!1&&(jr.intersectSphere(vc,A0)===null||jr.origin.distanceToSquared(A0)>(n.far-n.near)**2))&&(b0.copy(f).invert(),jr.copy(n.ray).applyMatrix4(b0),!(s.boundingBox!==null&&jr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,jr)))}_computeIntersections(n,a,s){let u;const f=this.geometry,d=this.material,h=f.index,v=f.attributes.position,m=f.attributes.uv,_=f.attributes.uv1,p=f.attributes.normal,x=f.groups,y=f.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,R=x.length;b<R;b++){const M=x[b],S=d[M.materialIndex],z=Math.max(M.start,y.start),O=Math.min(h.count,Math.min(M.start+M.count,y.start+y.count));for(let D=z,B=O;D<B;D+=3){const F=h.getX(D),L=h.getX(D+1),Y=h.getX(D+2);u=Ec(this,S,n,s,m,_,p,F,L,Y),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=M.materialIndex,a.push(u))}}else{const b=Math.max(0,y.start),R=Math.min(h.count,y.start+y.count);for(let M=b,S=R;M<S;M+=3){const z=h.getX(M),O=h.getX(M+1),D=h.getX(M+2);u=Ec(this,d,n,s,m,_,p,z,O,D),u&&(u.faceIndex=Math.floor(M/3),a.push(u))}}else if(v!==void 0)if(Array.isArray(d))for(let b=0,R=x.length;b<R;b++){const M=x[b],S=d[M.materialIndex],z=Math.max(M.start,y.start),O=Math.min(v.count,Math.min(M.start+M.count,y.start+y.count));for(let D=z,B=O;D<B;D+=3){const F=D,L=D+1,Y=D+2;u=Ec(this,S,n,s,m,_,p,F,L,Y),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=M.materialIndex,a.push(u))}}else{const b=Math.max(0,y.start),R=Math.min(v.count,y.start+y.count);for(let M=b,S=R;M<S;M+=3){const z=M,O=M+1,D=M+2;u=Ec(this,d,n,s,m,_,p,z,O,D),u&&(u.faceIndex=Math.floor(M/3),a.push(u))}}}}function ZE(o,n,a,s,u,f,d,h){let v;if(n.side===ri?v=s.intersectTriangle(d,f,u,!0,h):v=s.intersectTriangle(u,f,d,n.side===yr,h),v===null)return null;Mc.copy(h),Mc.applyMatrix4(o.matrixWorld);const m=a.ray.origin.distanceTo(Mc);return m<a.near||m>a.far?null:{distance:m,point:Mc.clone(),object:o}}function Ec(o,n,a,s,u,f,d,h,v,m){o.getVertexPosition(h,_c),o.getVertexPosition(v,xc),o.getVertexPosition(m,Sc);const _=ZE(o,n,a,s,_c,xc,Sc,R0);if(_){const p=new ut;qi.getBarycoord(R0,_c,xc,Sc,p),u&&(_.uv=qi.getInterpolatedAttribute(u,h,v,m,p,new ke)),f&&(_.uv1=qi.getInterpolatedAttribute(f,h,v,m,p,new ke)),d&&(_.normal=qi.getInterpolatedAttribute(d,h,v,m,p,new ut),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:h,b:v,c:m,normal:new ut,materialIndex:0};qi.getNormal(_c,xc,Sc,x.normal),_.face=x,_.barycoord=p}return _}class Bl extends ss{constructor(n=1,a=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const v=[],m=[],_=[],p=[];let x=0,y=0;b("z","y","x",-1,-1,s,a,n,d,f,0),b("z","y","x",1,-1,s,a,-n,d,f,1),b("x","z","y",1,1,n,s,a,u,d,2),b("x","z","y",1,-1,n,s,-a,u,d,3),b("x","y","z",1,-1,n,a,s,u,f,4),b("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(v),this.setAttribute("position",new as(m,3)),this.setAttribute("normal",new as(_,3)),this.setAttribute("uv",new as(p,2));function b(R,M,S,z,O,D,B,F,L,Y,w){const C=D/L,H=B/Y,lt=D/2,dt=B/2,St=F/2,J=L+1,k=Y+1;let nt=0,K=0;const vt=new ut;for(let Tt=0;Tt<k;Tt++){const qt=Tt*H-dt;for(let fe=0;fe<J;fe++){const Te=fe*C-lt;vt[R]=Te*z,vt[M]=qt*O,vt[S]=St,m.push(vt.x,vt.y,vt.z),vt[R]=0,vt[M]=0,vt[S]=F>0?1:-1,_.push(vt.x,vt.y,vt.z),p.push(fe/L),p.push(1-Tt/Y),nt+=1}}for(let Tt=0;Tt<Y;Tt++)for(let qt=0;qt<L;qt++){const fe=x+qt+J*Tt,Te=x+qt+J*(Tt+1),I=x+(qt+1)+J*(Tt+1),ct=x+(qt+1)+J*Tt;v.push(fe,Te,ct),v.push(Te,I,ct),K+=6}h.addGroup(y,K,w),y+=K,x+=nt}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Bl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function xo(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Kn(o){const n={};for(let a=0;a<o.length;a++){const s=xo(o[a]);for(const u in s)n[u]=s[u]}return n}function KE(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function Ax(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Ge.workingColorSpace}const QE={clone:xo,merge:Kn};var JE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$E=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ca extends Hc{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=JE,this.fragmentShader=$E,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=xo(n.uniforms),this.uniformsGroups=KE(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?a.uniforms[u]={type:"t",value:d.toJSON(n).uuid}:d&&d.isColor?a.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[u]={type:"m4",value:d.toArray()}:a.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class Rx extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yn,this.projectionMatrix=new yn,this.projectionMatrixInverse=new yn,this.coordinateSystem=la,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _r=new ut,C0=new ke,w0=new ke;class Ni extends Rx{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=Ll*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(_r.x,_r.y).multiplyScalar(-n/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(_r.x,_r.y).multiplyScalar(-n/_r.z)}getViewSize(n,a){return this.getViewBounds(n,C0,w0),a.subVectors(w0,C0)}setViewOffset(n,a,s,u,f,d){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(Al*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const v=d.fullWidth,m=d.fullHeight;f+=d.offsetX*u/v,a-=d.offsetY*s/m,u*=d.width/v,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=n*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const oo=-90,lo=1;class tT extends Si{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ni(oo,lo,n,a);u.layers=this.layers,this.add(u);const f=new Ni(oo,lo,n,a);f.layers=this.layers,this.add(f);const d=new Ni(oo,lo,n,a);d.layers=this.layers,this.add(d);const h=new Ni(oo,lo,n,a);h.layers=this.layers,this.add(h);const v=new Ni(oo,lo,n,a);v.layers=this.layers,this.add(v);const m=new Ni(oo,lo,n,a);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,d,h,v]=a;for(const m of a)this.remove(m);if(n===la)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),v.up.set(0,1,0),v.lookAt(0,0,-1);else if(n===Ic)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),v.up.set(0,-1,0),v.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const m of a)this.add(m),m.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,v,m,_]=this.children,p=n.getRenderTarget(),x=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),b=n.xr.enabled;n.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,d),n.setRenderTarget(s,2,u),n.render(a,h),n.setRenderTarget(s,3,u),n.render(a,v),n.setRenderTarget(s,4,u),n.render(a,m),s.texture.generateMipmaps=R,n.setRenderTarget(s,5,u),n.render(a,_),n.setRenderTarget(p,x,y),n.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Cx extends Un{constructor(n=[],a=go,s,u,f,d,h,v,m,_){super(n,a,s,u,f,d,h,v,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class eT extends Mr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new Cx(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Bl(5,5,5),f=new ca({name:"CubemapFromEquirect",uniforms:xo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ri,blending:Sr});f.uniforms.tEquirect.value=a;const d=new Wi(u,f),h=a.minFilter;return a.minFilter===xr&&(a.minFilter=_i),new tT(1,10,this).update(n,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(a,s,u);n.setRenderTarget(f)}}class El extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nT={type:"move"};class Hh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new El,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new El,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new El,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,d=null;const h=this._targetRay,v=this._grip,m=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(m&&n.hand){d=!0;for(const R of n.hand.values()){const M=a.getJointPose(R,s),S=this._getHandJoint(m,R);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const _=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],x=_.position.distanceTo(p.position),y=.02,b=.005;m.inputState.pinching&&x>y+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!m.inputState.pinching&&x<=y-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else v!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,f.linearVelocity?(v.hasLinearVelocity=!0,v.linearVelocity.copy(f.linearVelocity)):v.hasLinearVelocity=!1,f.angularVelocity?(v.hasAngularVelocity=!0,v.angularVelocity.copy(f.angularVelocity)):v.hasAngularVelocity=!1));h!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(nT)))}return h!==null&&(h.visible=u!==null),v!==null&&(v.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new El;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class iT extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fa,this.environmentIntensity=1,this.environmentRotation=new Fa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class aT extends Un{constructor(n=null,a=1,s=1,u,f,d,h,v,m=xi,_=xi,p,x){super(null,d,h,v,m,_,u,f,p,x),this.isDataTexture=!0,this.image={data:n,width:a,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vh=new ut,rT=new ut,sT=new Ee;class $r{constructor(n=new ut(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Vh.subVectors(s,a).cross(rT.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Vh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||sT.getNormalMatrix(n),u=this.coplanarPoint(Vh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zr=new jp,oT=new ke(.5,.5),Tc=new ut;class wx{constructor(n=new $r,a=new $r,s=new $r,u=new $r,f=new $r,d=new $r){this.planes=[n,a,s,u,f,d]}set(n,a,s,u,f,d){const h=this.planes;return h[0].copy(n),h[1].copy(a),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=la,s=!1){const u=this.planes,f=n.elements,d=f[0],h=f[1],v=f[2],m=f[3],_=f[4],p=f[5],x=f[6],y=f[7],b=f[8],R=f[9],M=f[10],S=f[11],z=f[12],O=f[13],D=f[14],B=f[15];if(u[0].setComponents(m-d,y-_,S-b,B-z).normalize(),u[1].setComponents(m+d,y+_,S+b,B+z).normalize(),u[2].setComponents(m+h,y+p,S+R,B+O).normalize(),u[3].setComponents(m-h,y-p,S-R,B-O).normalize(),s)u[4].setComponents(v,x,M,D).normalize(),u[5].setComponents(m-v,y-x,S-M,B-D).normalize();else if(u[4].setComponents(m-v,y-x,S-M,B-D).normalize(),a===la)u[5].setComponents(m+v,y+x,S+M,B+D).normalize();else if(a===Ic)u[5].setComponents(v,x,M,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Zr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(n){Zr.center.set(0,0,0);const a=oT.distanceTo(n.center);return Zr.radius=.7071067811865476+a,Zr.applyMatrix4(n.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(Tc.x=u.normal.x>0?n.max.x:n.min.x,Tc.y=u.normal.y>0?n.max.y:n.min.y,Tc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lT extends Un{constructor(n,a,s,u,f=_i,d=_i,h,v,m){super(n,a,s,u,f,d,h,v,m),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const _=this;function p(){_.needsUpdate=!0,_._requestVideoFrameCallbackId=n.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in n&&(this._requestVideoFrameCallbackId=n.requestVideoFrameCallback(p))}clone(){return new this.constructor(this.image).copy(this)}update(){const n=this.image;"requestVideoFrameCallback"in n===!1&&n.readyState>=n.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}}class Dx extends Un{constructor(n,a,s=rs,u,f,d,h=xi,v=xi,m,_=Ul,p=1){if(_!==Ul&&_!==Nl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:n,height:a,depth:p};super(x,u,f,d,h,v,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new Wp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Ux extends Un{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class Mo extends ss{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,d=a/2,h=Math.floor(s),v=Math.floor(u),m=h+1,_=v+1,p=n/h,x=a/v,y=[],b=[],R=[],M=[];for(let S=0;S<_;S++){const z=S*x-d;for(let O=0;O<m;O++){const D=O*p-f;b.push(D,-z,0),R.push(0,0,1),M.push(O/h),M.push(1-S/v)}}for(let S=0;S<v;S++)for(let z=0;z<h;z++){const O=z+m*S,D=z+m*(S+1),B=z+1+m*(S+1),F=z+1+m*S;y.push(O,D,F),y.push(D,B,F)}this.setIndex(y),this.setAttribute("position",new as(b,3)),this.setAttribute("normal",new as(R,3)),this.setAttribute("uv",new as(M,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Mo(n.width,n.height,n.widthSegments,n.heightSegments)}}class uT extends Hc{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=aE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class cT extends Hc{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class fT extends Rx{constructor(n=-1,a=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,d=s+n,h=u+a,v=u-a;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=_*this.view.offsetY,v=h-_*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,v,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class dT extends Ni{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}const D0=new yn;class hT{constructor(n,a,s=0,u=1/0){this.ray=new yx(n,a),this.near=s,this.far=u,this.camera=null,this.layers=new Zp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(n,a){this.ray.set(n,a)}setFromCamera(n,a){a.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(a.matrixWorld),this.ray.direction.set(n.x,n.y,.5).unproject(a).sub(this.ray.origin).normalize(),this.camera=a):a.isOrthographicCamera?(this.ray.origin.set(n.x,n.y,(a.near+a.far)/(a.near-a.far)).unproject(a),this.ray.direction.set(0,0,-1).transformDirection(a.matrixWorld),this.camera=a):console.error("THREE.Raycaster: Unsupported camera type: "+a.type)}setFromXRController(n){return D0.identity().extractRotation(n.matrixWorld),this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(D0),this}intersectObject(n,a=!0,s=[]){return zp(n,this,s,a),s.sort(U0),s}intersectObjects(n,a=!0,s=[]){for(let u=0,f=n.length;u<f;u++)zp(n[u],this,s,a);return s.sort(U0),s}}function U0(o,n){return o.distance-n.distance}function zp(o,n,a,s){let u=!0;if(o.layers.test(n.layers)&&o.raycast(n,a)===!1&&(u=!1),u===!0&&s===!0){const f=o.children;for(let d=0,h=f.length;d<h;d++)zp(f[d],n,a,!0)}}function N0(o,n,a,s){const u=pT(s);switch(a){case px:return o*n;case gx:return o*n/u.components*u.byteLength;case Xp:return o*n/u.components*u.byteLength;case vx:return o*n*2/u.components*u.byteLength;case kp:return o*n*2/u.components*u.byteLength;case mx:return o*n*3/u.components*u.byteLength;case Yi:return o*n*4/u.components*u.byteLength;case qp:return o*n*4/u.components*u.byteLength;case Dc:case Uc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Nc:case Lc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case up:case fp:return Math.max(o,16)*Math.max(n,8)/4;case lp:case cp:return Math.max(o,8)*Math.max(n,8)/2;case dp:case hp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case pp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case mp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case gp:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case _p:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case xp:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case yp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case bp:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case Rp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case Cp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case wp:case Dp:case Up:return Math.ceil(o/4)*Math.ceil(n/4)*16;case Np:case Lp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case Op:case Pp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function pT(o){switch(o){case Ba:case cx:return{byteLength:1,components:1};case wl:case fx:case Pl:return{byteLength:2,components:1};case Vp:case Gp:return{byteLength:2,components:4};case rs:case Hp:case Pa:return{byteLength:4,components:1};case dx:case hx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nx(){let o=null,n=!1,a=null,s=null;function u(f,d){a(f,d),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function mT(o){const n=new WeakMap;function a(h,v){const m=h.array,_=h.usage,p=m.byteLength,x=o.createBuffer();o.bindBuffer(v,x),o.bufferData(v,m,_),h.onUploadCallback();let y;if(m instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=o.SHORT;else if(m instanceof Uint32Array)y=o.UNSIGNED_INT;else if(m instanceof Int32Array)y=o.INT;else if(m instanceof Int8Array)y=o.BYTE;else if(m instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,v,m){const _=v.array,p=v.updateRanges;if(o.bindBuffer(m,h),p.length===0)o.bufferSubData(m,0,_);else{p.sort((y,b)=>y.start-b.start);let x=0;for(let y=1;y<p.length;y++){const b=p[x],R=p[y];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++x,p[x]=R)}p.length=x+1;for(let y=0,b=p.length;y<b;y++){const R=p[y];o.bufferSubData(m,R.start*_.BYTES_PER_ELEMENT,_,R.start,R.count)}v.clearUpdateRanges()}v.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const v=n.get(h);v&&(o.deleteBuffer(v.buffer),n.delete(h))}function d(h,v){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=n.get(h);(!_||_.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=n.get(h);if(m===void 0)n.set(h,a(h,v));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,v),m.version=h.version}}return{get:u,remove:f,update:d}}var gT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vT=`#ifdef USE_ALPHAHASH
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
#endif`,xT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ST=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,MT=`#ifdef USE_AOMAP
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
#endif`,ET=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TT=`#ifdef USE_BATCHING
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
#endif`,bT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,AT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,CT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wT=`#ifdef USE_IRIDESCENCE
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
#endif`,DT=`#ifdef USE_BUMPMAP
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
#endif`,UT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,NT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,IT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,BT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,FT=`#define PI 3.141592653589793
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
} // validated`,HT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,VT=`vec3 transformedNormal = objectNormal;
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
#endif`,GT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,XT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,YT="gl_FragColor = linearToOutputTexel( gl_FragColor );",WT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jT=`#ifdef USE_ENVMAP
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
	
#endif`,KT=`#ifdef USE_ENVMAP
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
#endif`,QT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,JT=`#ifdef USE_ENVMAP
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
#endif`,$T=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i1=`#ifdef USE_GRADIENTMAP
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
}`,a1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o1=`uniform bool receiveShadow;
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
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,u1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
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
#endif`,p1=`struct PhysicalMaterial {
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
}`,m1=`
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b1=`#if defined( USE_POINTS_UV )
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
#endif`,A1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`#ifdef USE_MORPHTARGETS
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
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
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
#endif`,I1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B1=`#ifdef USE_NORMALMAP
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
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j1=`#ifdef DITHERING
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
#endif`,K1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tb=`float getShadowMask() {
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
}`,eb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nb=`#ifdef USE_SKINNING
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
#endif`,ib=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ab=`#ifdef USE_SKINNING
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
#endif`,rb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ob=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ub=`#ifdef USE_TRANSMISSION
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
#endif`,cb=`#ifdef USE_TRANSMISSION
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
#endif`,fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gb=`uniform sampler2D t2D;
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
}`,vb=`varying vec3 vWorldDirection;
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
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yb=`#include <common>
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
}`,Mb=`#if DEPTH_PACKING == 3200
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
}`,Eb=`#define DISTANCE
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
}`,Tb=`#define DISTANCE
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ab=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rb=`uniform float scale;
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
}`,Cb=`uniform vec3 diffuse;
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
}`,wb=`#include <common>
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
}`,Db=`uniform vec3 diffuse;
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
}`,Ub=`#define LAMBERT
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
}`,Nb=`#define LAMBERT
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
}`,Lb=`#define MATCAP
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
}`,Ob=`#define MATCAP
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
}`,Pb=`#define NORMAL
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
}`,Ib=`#define PHONG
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
}`,Bb=`#define PHONG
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
}`,Fb=`#define STANDARD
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
}`,Hb=`#define STANDARD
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
}`,Vb=`#define TOON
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
}`,Gb=`#define TOON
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
}`,Xb=`uniform float size;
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
}`,kb=`uniform vec3 diffuse;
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
}`,qb=`#include <common>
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
}`,Yb=`uniform vec3 color;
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
}`,Wb=`uniform float rotation;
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
}`,jb=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:gT,alphahash_pars_fragment:vT,alphamap_fragment:_T,alphamap_pars_fragment:xT,alphatest_fragment:ST,alphatest_pars_fragment:yT,aomap_fragment:MT,aomap_pars_fragment:ET,batching_pars_vertex:TT,batching_vertex:bT,begin_vertex:AT,beginnormal_vertex:RT,bsdfs:CT,iridescence_fragment:wT,bumpmap_pars_fragment:DT,clipping_planes_fragment:UT,clipping_planes_pars_fragment:NT,clipping_planes_pars_vertex:LT,clipping_planes_vertex:OT,color_fragment:PT,color_pars_fragment:zT,color_pars_vertex:IT,color_vertex:BT,common:FT,cube_uv_reflection_fragment:HT,defaultnormal_vertex:VT,displacementmap_pars_vertex:GT,displacementmap_vertex:XT,emissivemap_fragment:kT,emissivemap_pars_fragment:qT,colorspace_fragment:YT,colorspace_pars_fragment:WT,envmap_fragment:jT,envmap_common_pars_fragment:ZT,envmap_pars_fragment:KT,envmap_pars_vertex:QT,envmap_physical_pars_fragment:l1,envmap_vertex:JT,fog_vertex:$T,fog_pars_vertex:t1,fog_fragment:e1,fog_pars_fragment:n1,gradientmap_pars_fragment:i1,lightmap_pars_fragment:a1,lights_lambert_fragment:r1,lights_lambert_pars_fragment:s1,lights_pars_begin:o1,lights_toon_fragment:u1,lights_toon_pars_fragment:c1,lights_phong_fragment:f1,lights_phong_pars_fragment:d1,lights_physical_fragment:h1,lights_physical_pars_fragment:p1,lights_fragment_begin:m1,lights_fragment_maps:g1,lights_fragment_end:v1,logdepthbuf_fragment:_1,logdepthbuf_pars_fragment:x1,logdepthbuf_pars_vertex:S1,logdepthbuf_vertex:y1,map_fragment:M1,map_pars_fragment:E1,map_particle_fragment:T1,map_particle_pars_fragment:b1,metalnessmap_fragment:A1,metalnessmap_pars_fragment:R1,morphinstance_vertex:C1,morphcolor_vertex:w1,morphnormal_vertex:D1,morphtarget_pars_vertex:U1,morphtarget_vertex:N1,normal_fragment_begin:L1,normal_fragment_maps:O1,normal_pars_fragment:P1,normal_pars_vertex:z1,normal_vertex:I1,normalmap_pars_fragment:B1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:H1,clearcoat_pars_fragment:V1,iridescence_pars_fragment:G1,opaque_fragment:X1,packing:k1,premultiplied_alpha_fragment:q1,project_vertex:Y1,dithering_fragment:W1,dithering_pars_fragment:j1,roughnessmap_fragment:Z1,roughnessmap_pars_fragment:K1,shadowmap_pars_fragment:Q1,shadowmap_pars_vertex:J1,shadowmap_vertex:$1,shadowmask_pars_fragment:tb,skinbase_vertex:eb,skinning_pars_vertex:nb,skinning_vertex:ib,skinnormal_vertex:ab,specularmap_fragment:rb,specularmap_pars_fragment:sb,tonemapping_fragment:ob,tonemapping_pars_fragment:lb,transmission_fragment:ub,transmission_pars_fragment:cb,uv_pars_fragment:fb,uv_pars_vertex:db,uv_vertex:hb,worldpos_vertex:pb,background_vert:mb,background_frag:gb,backgroundCube_vert:vb,backgroundCube_frag:_b,cube_vert:xb,cube_frag:Sb,depth_vert:yb,depth_frag:Mb,distanceRGBA_vert:Eb,distanceRGBA_frag:Tb,equirect_vert:bb,equirect_frag:Ab,linedashed_vert:Rb,linedashed_frag:Cb,meshbasic_vert:wb,meshbasic_frag:Db,meshlambert_vert:Ub,meshlambert_frag:Nb,meshmatcap_vert:Lb,meshmatcap_frag:Ob,meshnormal_vert:Pb,meshnormal_frag:zb,meshphong_vert:Ib,meshphong_frag:Bb,meshphysical_vert:Fb,meshphysical_frag:Hb,meshtoon_vert:Vb,meshtoon_frag:Gb,points_vert:Xb,points_frag:kb,shadow_vert:qb,shadow_frag:Yb,sprite_vert:Wb,sprite_frag:jb},Vt={common:{diffuse:{value:new nn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new nn(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},sa={basic:{uniforms:Kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new nn(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new nn(0)},specular:{value:new nn(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Kn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new nn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Kn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new nn(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Kn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Kn([Vt.points,Vt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Kn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Kn([Vt.common,Vt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Kn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Kn([Vt.sprite,Vt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:Kn([Vt.common,Vt.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:Kn([Vt.lights,Vt.fog,{color:{value:new nn(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};sa.physical={uniforms:Kn([sa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new nn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new nn(0)},specularColor:{value:new nn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};const bc={r:0,b:0,g:0},Kr=new Fa,Zb=new yn;function Kb(o,n,a,s,u,f,d){const h=new nn(0);let v=f===!0?0:1,m,_,p=null,x=0,y=null;function b(O){let D=O.isScene===!0?O.background:null;return D&&D.isTexture&&(D=(O.backgroundBlurriness>0?a:n).get(D)),D}function R(O){let D=!1;const B=b(O);B===null?S(h,v):B&&B.isColor&&(S(B,1),D=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?s.buffers.color.setClear(0,0,0,1,d):F==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(O,D){const B=b(D);B&&(B.isCubeTexture||B.mapping===Fc)?(_===void 0&&(_=new Wi(new Bl(1,1,1),new ca({name:"BackgroundCubeMaterial",uniforms:xo(sa.backgroundCube.uniforms),vertexShader:sa.backgroundCube.vertexShader,fragmentShader:sa.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(F,L,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(_)),Kr.copy(D.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),_.material.uniforms.envMap.value=B,_.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Zb.makeRotationFromEuler(Kr)),_.material.toneMapped=Ge.getTransfer(B.colorSpace)!==tn,(p!==B||x!==B.version||y!==o.toneMapping)&&(_.material.needsUpdate=!0,p=B,x=B.version,y=o.toneMapping),_.layers.enableAll(),O.unshift(_,_.geometry,_.material,0,0,null)):B&&B.isTexture&&(m===void 0&&(m=new Wi(new Mo(2,2),new ca({name:"BackgroundMaterial",uniforms:xo(sa.background.uniforms),vertexShader:sa.background.vertexShader,fragmentShader:sa.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(m)),m.material.uniforms.t2D.value=B,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Ge.getTransfer(B.colorSpace)!==tn,B.matrixAutoUpdate===!0&&B.updateMatrix(),m.material.uniforms.uvTransform.value.copy(B.matrix),(p!==B||x!==B.version||y!==o.toneMapping)&&(m.material.needsUpdate=!0,p=B,x=B.version,y=o.toneMapping),m.layers.enableAll(),O.unshift(m,m.geometry,m.material,0,0,null))}function S(O,D){O.getRGB(bc,Ax(o)),s.buffers.color.setClear(bc.r,bc.g,bc.b,D,d)}function z(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(O,D=1){h.set(O),v=D,S(h,v)},getClearAlpha:function(){return v},setClearAlpha:function(O){v=O,S(h,v)},render:R,addToRenderList:M,dispose:z}}function Qb(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,d=!1;function h(C,H,lt,dt,St){let J=!1;const k=p(dt,lt,H);f!==k&&(f=k,m(f.object)),J=y(C,dt,lt,St),J&&b(C,dt,lt,St),St!==null&&n.update(St,o.ELEMENT_ARRAY_BUFFER),(J||d)&&(d=!1,D(C,H,lt,dt),St!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(St).buffer))}function v(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function _(C){return o.deleteVertexArray(C)}function p(C,H,lt){const dt=lt.wireframe===!0;let St=s[C.id];St===void 0&&(St={},s[C.id]=St);let J=St[H.id];J===void 0&&(J={},St[H.id]=J);let k=J[dt];return k===void 0&&(k=x(v()),J[dt]=k),k}function x(C){const H=[],lt=[],dt=[];for(let St=0;St<a;St++)H[St]=0,lt[St]=0,dt[St]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:lt,attributeDivisors:dt,object:C,attributes:{},index:null}}function y(C,H,lt,dt){const St=f.attributes,J=H.attributes;let k=0;const nt=lt.getAttributes();for(const K in nt)if(nt[K].location>=0){const Tt=St[K];let qt=J[K];if(qt===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(qt=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(qt=C.instanceColor)),Tt===void 0||Tt.attribute!==qt||qt&&Tt.data!==qt.data)return!0;k++}return f.attributesNum!==k||f.index!==dt}function b(C,H,lt,dt){const St={},J=H.attributes;let k=0;const nt=lt.getAttributes();for(const K in nt)if(nt[K].location>=0){let Tt=J[K];Tt===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Tt=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Tt=C.instanceColor));const qt={};qt.attribute=Tt,Tt&&Tt.data&&(qt.data=Tt.data),St[K]=qt,k++}f.attributes=St,f.attributesNum=k,f.index=dt}function R(){const C=f.newAttributes;for(let H=0,lt=C.length;H<lt;H++)C[H]=0}function M(C){S(C,0)}function S(C,H){const lt=f.newAttributes,dt=f.enabledAttributes,St=f.attributeDivisors;lt[C]=1,dt[C]===0&&(o.enableVertexAttribArray(C),dt[C]=1),St[C]!==H&&(o.vertexAttribDivisor(C,H),St[C]=H)}function z(){const C=f.newAttributes,H=f.enabledAttributes;for(let lt=0,dt=H.length;lt<dt;lt++)H[lt]!==C[lt]&&(o.disableVertexAttribArray(lt),H[lt]=0)}function O(C,H,lt,dt,St,J,k){k===!0?o.vertexAttribIPointer(C,H,lt,St,J):o.vertexAttribPointer(C,H,lt,dt,St,J)}function D(C,H,lt,dt){R();const St=dt.attributes,J=lt.getAttributes(),k=H.defaultAttributeValues;for(const nt in J){const K=J[nt];if(K.location>=0){let vt=St[nt];if(vt===void 0&&(nt==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),nt==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),vt!==void 0){const Tt=vt.normalized,qt=vt.itemSize,fe=n.get(vt);if(fe===void 0)continue;const Te=fe.buffer,I=fe.type,ct=fe.bytesPerElement,$=I===o.INT||I===o.UNSIGNED_INT||vt.gpuType===Hp;if(vt.isInterleavedBufferAttribute){const rt=vt.data,bt=rt.stride,zt=vt.offset;if(rt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<K.locationSize;Dt++)S(K.location+Dt,rt.meshPerAttribute);C.isInstancedMesh!==!0&&dt._maxInstanceCount===void 0&&(dt._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Dt=0;Dt<K.locationSize;Dt++)M(K.location+Dt);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let Dt=0;Dt<K.locationSize;Dt++)O(K.location+Dt,qt/K.locationSize,I,Tt,bt*ct,(zt+qt/K.locationSize*Dt)*ct,$)}else{if(vt.isInstancedBufferAttribute){for(let rt=0;rt<K.locationSize;rt++)S(K.location+rt,vt.meshPerAttribute);C.isInstancedMesh!==!0&&dt._maxInstanceCount===void 0&&(dt._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let rt=0;rt<K.locationSize;rt++)M(K.location+rt);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let rt=0;rt<K.locationSize;rt++)O(K.location+rt,qt/K.locationSize,I,Tt,qt*ct,qt/K.locationSize*rt*ct,$)}}else if(k!==void 0){const Tt=k[nt];if(Tt!==void 0)switch(Tt.length){case 2:o.vertexAttrib2fv(K.location,Tt);break;case 3:o.vertexAttrib3fv(K.location,Tt);break;case 4:o.vertexAttrib4fv(K.location,Tt);break;default:o.vertexAttrib1fv(K.location,Tt)}}}}z()}function B(){Y();for(const C in s){const H=s[C];for(const lt in H){const dt=H[lt];for(const St in dt)_(dt[St].object),delete dt[St];delete H[lt]}delete s[C]}}function F(C){if(s[C.id]===void 0)return;const H=s[C.id];for(const lt in H){const dt=H[lt];for(const St in dt)_(dt[St].object),delete dt[St];delete H[lt]}delete s[C.id]}function L(C){for(const H in s){const lt=s[H];if(lt[C.id]===void 0)continue;const dt=lt[C.id];for(const St in dt)_(dt[St].object),delete dt[St];delete lt[C.id]}}function Y(){w(),d=!0,f!==u&&(f=u,m(f.object))}function w(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:Y,resetDefaultState:w,dispose:B,releaseStatesOfGeometry:F,releaseStatesOfProgram:L,initAttributes:R,enableAttribute:M,disableUnusedAttributes:z}}function Jb(o,n,a){let s;function u(m){s=m}function f(m,_){o.drawArrays(s,m,_),a.update(_,s,1)}function d(m,_,p){p!==0&&(o.drawArraysInstanced(s,m,_,p),a.update(_,s,p))}function h(m,_,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,p);let y=0;for(let b=0;b<p;b++)y+=_[b];a.update(y,s,1)}function v(m,_,p,x){if(p===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let b=0;b<m.length;b++)d(m[b],_[b],x[b]);else{y.multiDrawArraysInstancedWEBGL(s,m,0,_,0,x,0,p);let b=0;for(let R=0;R<p;R++)b+=_[R]*x[R];a.update(b,s,1)}}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=v}function $b(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const L=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(L){return!(L!==Yi&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(L){const Y=L===Pl&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(L!==Ba&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Pa&&!Y)}function v(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=a.precision!==void 0?a.precision:"highp";const _=v(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const p=a.logarithmicDepthBuffer===!0,x=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),z=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),B=b>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:v,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:z,maxVaryings:O,maxFragmentUniforms:D,vertexTextures:B,maxSamples:F}}function tA(o){const n=this;let a=null,s=0,u=!1,f=!1;const d=new $r,h=new Ee,v={value:null,needsUpdate:!1};this.uniform=v,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const y=p.length!==0||x||s!==0||u;return u=x,s=p.length,y},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,x){a=_(p,x,0)},this.setState=function(p,x,y){const b=p.clippingPlanes,R=p.clipIntersection,M=p.clipShadows,S=o.get(p);if(!u||b===null||b.length===0||f&&!M)f?_(null):m();else{const z=f?0:s,O=z*4;let D=S.clippingState||null;v.value=D,D=_(b,x,O,y);for(let B=0;B!==O;++B)D[B]=a[B];S.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=z}};function m(){v.value!==a&&(v.value=a,v.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function _(p,x,y,b){const R=p!==null?p.length:0;let M=null;if(R!==0){if(M=v.value,b!==!0||M===null){const S=y+R*4,z=x.matrixWorldInverse;h.getNormalMatrix(z),(M===null||M.length<S)&&(M=new Float32Array(S));for(let O=0,D=y;O!==R;++O,D+=4)d.copy(p[O]).applyMatrix4(z,h),d.normal.toArray(M,D),M[D+3]=d.constant}v.value=M,v.needsUpdate=!0}return n.numPlanes=R,n.numIntersection=0,M}}function eA(o){let n=new WeakMap;function a(d,h){return h===ap?d.mapping=go:h===rp&&(d.mapping=vo),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===ap||h===rp)if(n.has(d)){const v=n.get(d).texture;return a(v,d.mapping)}else{const v=d.image;if(v&&v.height>0){const m=new eT(v.height);return m.fromEquirectangularTexture(o,d),n.set(d,m),d.addEventListener("dispose",u),a(m.texture,d.mapping)}else return null}}return d}function u(d){const h=d.target;h.removeEventListener("dispose",u);const v=n.get(h);v!==void 0&&(n.delete(h),v.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const fo=4,L0=[.125,.215,.35,.446,.526,.582],ns=20,Gh=new fT,O0=new nn;let Xh=null,kh=0,qh=0,Yh=!1;const ts=(1+Math.sqrt(5))/2,uo=1/ts,P0=[new ut(-ts,uo,0),new ut(ts,uo,0),new ut(-uo,0,ts),new ut(uo,0,ts),new ut(0,ts,-uo),new ut(0,ts,uo),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)],nA=new ut;class z0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100,f={}){const{size:d=256,position:h=nA}=f;Xh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const v=this._allocateTargets();return v.depthBuffer=!0,this._sceneToCubeUV(n,s,u,v,h),a>0&&this._blur(v,0,0,a),this._applyPMREM(v),this._cleanup(v),v}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Xh,kh,qh),this._renderer.xr.enabled=Yh,n.scissorTest=!1,Ac(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===go||n.mapping===vo?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Xh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:Pl,format:Yi,colorSpace:_o,depthBuffer:!1},u=I0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=I0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iA(f)),this._blurMaterial=aA(f,n,a)}return u}_compileMaterial(n){const a=new Wi(this._lodPlanes[0],n);this._renderer.compile(a,Gh)}_sceneToCubeUV(n,a,s,u,f){const v=new Ni(90,1,a,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],p=this._renderer,x=p.autoClear,y=p.toneMapping;p.getClearColor(O0),p.toneMapping=za,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null));const R=new Ex({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),M=new Wi(new Bl,R);let S=!1;const z=n.background;z?z.isColor&&(R.color.copy(z),n.background=null,S=!0):(R.color.copy(O0),S=!0);for(let O=0;O<6;O++){const D=O%3;D===0?(v.up.set(0,m[O],0),v.position.set(f.x,f.y,f.z),v.lookAt(f.x+_[O],f.y,f.z)):D===1?(v.up.set(0,0,m[O]),v.position.set(f.x,f.y,f.z),v.lookAt(f.x,f.y+_[O],f.z)):(v.up.set(0,m[O],0),v.position.set(f.x,f.y,f.z),v.lookAt(f.x,f.y,f.z+_[O]));const B=this._cubeSize;Ac(u,D*B,O>2?B:0,B,B),p.setRenderTarget(u),S&&p.render(M,v),p.render(n,v)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=y,p.autoClear=x,n.background=z}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===go||n.mapping===vo;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=B0());const f=u?this._cubemapMaterial:this._equirectMaterial,d=new Wi(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=n;const v=this._cubeSize;Ac(a,0,0,3*v,2*v),s.setRenderTarget(a),s.render(d,Gh)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=P0[(u-f-1)%P0.length];this._blur(n,f-1,f,d,h)}a.autoClear=s}_blur(n,a,s,u,f){const d=this._pingPongRenderTarget;this._halfBlur(n,d,a,s,u,"latitudinal",f),this._halfBlur(d,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,d,h){const v=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,p=new Wi(this._lodPlanes[u],m),x=m.uniforms,y=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*y):2*Math.PI/(2*ns-1),R=f/b,M=isFinite(f)?1+Math.floor(_*R):ns;M>ns&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${ns}`);const S=[];let z=0;for(let L=0;L<ns;++L){const Y=L/R,w=Math.exp(-Y*Y/2);S.push(w),L===0?z+=w:L<M&&(z+=2*w)}for(let L=0;L<S.length;L++)S[L]=S[L]/z;x.envMap.value=n.texture,x.samples.value=M,x.weights.value=S,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:O}=this;x.dTheta.value=b,x.mipInt.value=O-s;const D=this._sizeLods[u],B=3*D*(u>O-fo?u-O+fo:0),F=4*(this._cubeSize-D);Ac(a,B,F,3*D,2*D),v.setRenderTarget(a),v.render(p,Gh)}}function iA(o){const n=[],a=[],s=[];let u=o;const f=o-fo+1+L0.length;for(let d=0;d<f;d++){const h=Math.pow(2,u);a.push(h);let v=1/h;d>o-fo?v=L0[d-o+fo-1]:d===0&&(v=0),s.push(v);const m=1/(h-2),_=-m,p=1+m,x=[_,_,p,_,p,p,_,_,p,p,_,p],y=6,b=6,R=3,M=2,S=1,z=new Float32Array(R*b*y),O=new Float32Array(M*b*y),D=new Float32Array(S*b*y);for(let F=0;F<y;F++){const L=F%3*2/3-1,Y=F>2?0:-1,w=[L,Y,0,L+2/3,Y,0,L+2/3,Y+1,0,L,Y,0,L+2/3,Y+1,0,L,Y+1,0];z.set(w,R*b*F),O.set(x,M*b*F);const C=[F,F,F,F,F,F];D.set(C,S*b*F)}const B=new ss;B.setAttribute("position",new ua(z,R)),B.setAttribute("uv",new ua(O,M)),B.setAttribute("faceIndex",new ua(D,S)),n.push(B),u>fo&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function I0(o,n,a){const s=new Mr(o,n,a);return s.texture.mapping=Fc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Ac(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function aA(o,n,a){const s=new Float32Array(ns),u=new ut(0,1,0);return new ca({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Kp(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function B0(){return new ca({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kp(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function F0(){return new ca({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function Kp(){return`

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
	`}function rA(o){let n=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const v=h.mapping,m=v===ap||v===rp,_=v===go||v===vo;if(m||_){let p=n.get(h);const x=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return a===null&&(a=new z0(o)),p=m?a.fromEquirectangular(h,p):a.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture;if(p!==void 0)return p.texture;{const y=h.image;return m&&y&&y.height>0||_&&y&&u(y)?(a===null&&(a=new z0(o)),p=m?a.fromEquirectangular(h):a.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function u(h){let v=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&v++;return v===m}function f(h){const v=h.target;v.removeEventListener("dispose",f);const m=n.get(v);m!==void 0&&(n.delete(v),m.dispose())}function d(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function sA(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&Ol("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function oA(o,n,a,s){const u={},f=new WeakMap;function d(p){const x=p.target;x.index!==null&&n.remove(x.index);for(const b in x.attributes)n.remove(x.attributes[b]);x.removeEventListener("dispose",d),delete u[x.id];const y=f.get(x);y&&(n.remove(y),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function h(p,x){return u[x.id]===!0||(x.addEventListener("dispose",d),u[x.id]=!0,a.memory.geometries++),x}function v(p){const x=p.attributes;for(const y in x)n.update(x[y],o.ARRAY_BUFFER)}function m(p){const x=[],y=p.index,b=p.attributes.position;let R=0;if(y!==null){const z=y.array;R=y.version;for(let O=0,D=z.length;O<D;O+=3){const B=z[O+0],F=z[O+1],L=z[O+2];x.push(B,F,F,L,L,B)}}else if(b!==void 0){const z=b.array;R=b.version;for(let O=0,D=z.length/3-1;O<D;O+=3){const B=O+0,F=O+1,L=O+2;x.push(B,F,F,L,L,B)}}else return;const M=new(xx(x)?bx:Tx)(x,1);M.version=R;const S=f.get(p);S&&n.remove(S),f.set(p,M)}function _(p){const x=f.get(p);if(x){const y=p.index;y!==null&&x.version<y.version&&m(p)}else m(p);return f.get(p)}return{get:h,update:v,getWireframeAttribute:_}}function lA(o,n,a){let s;function u(x){s=x}let f,d;function h(x){f=x.type,d=x.bytesPerElement}function v(x,y){o.drawElements(s,y,f,x*d),a.update(y,s,1)}function m(x,y,b){b!==0&&(o.drawElementsInstanced(s,y,f,x*d,b),a.update(y,s,b))}function _(x,y,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,f,x,0,b);let M=0;for(let S=0;S<b;S++)M+=y[S];a.update(M,s,1)}function p(x,y,b,R){if(b===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<x.length;S++)m(x[S]/d,y[S],R[S]);else{M.multiDrawElementsInstancedWEBGL(s,y,0,f,x,0,R,0,b);let S=0;for(let z=0;z<b;z++)S+=y[z]*R[z];a.update(S,s,1)}}this.setMode=u,this.setIndex=h,this.render=v,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=p}function uA(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function cA(o,n,a){const s=new WeakMap,u=new ln;function f(d,h,v){const m=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=_!==void 0?_.length:0;let x=s.get(h);if(x===void 0||x.count!==p){let C=function(){Y.dispose(),s.delete(h),h.removeEventListener("dispose",C)};var y=C;x!==void 0&&x.texture.dispose();const b=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],z=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let D=0;b===!0&&(D=1),R===!0&&(D=2),M===!0&&(D=3);let B=h.attributes.position.count*D,F=1;B>n.maxTextureSize&&(F=Math.ceil(B/n.maxTextureSize),B=n.maxTextureSize);const L=new Float32Array(B*F*4*p),Y=new Sx(L,B,F,p);Y.type=Pa,Y.needsUpdate=!0;const w=D*4;for(let H=0;H<p;H++){const lt=S[H],dt=z[H],St=O[H],J=B*F*4*H;for(let k=0;k<lt.count;k++){const nt=k*w;b===!0&&(u.fromBufferAttribute(lt,k),L[J+nt+0]=u.x,L[J+nt+1]=u.y,L[J+nt+2]=u.z,L[J+nt+3]=0),R===!0&&(u.fromBufferAttribute(dt,k),L[J+nt+4]=u.x,L[J+nt+5]=u.y,L[J+nt+6]=u.z,L[J+nt+7]=0),M===!0&&(u.fromBufferAttribute(St,k),L[J+nt+8]=u.x,L[J+nt+9]=u.y,L[J+nt+10]=u.z,L[J+nt+11]=St.itemSize===4?u.w:1)}}x={count:p,texture:Y,size:new ke(B,F)},s.set(h,x),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)v.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let b=0;for(let M=0;M<m.length;M++)b+=m[M];const R=h.morphTargetsRelative?1:1-b;v.getUniforms().setValue(o,"morphTargetBaseInfluence",R),v.getUniforms().setValue(o,"morphTargetInfluences",m)}v.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),v.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function fA(o,n,a,s){let u=new WeakMap;function f(v){const m=s.render.frame,_=v.geometry,p=n.get(v,_);if(u.get(p)!==m&&(n.update(p),u.set(p,m)),v.isInstancedMesh&&(v.hasEventListener("dispose",h)===!1&&v.addEventListener("dispose",h),u.get(v)!==m&&(a.update(v.instanceMatrix,o.ARRAY_BUFFER),v.instanceColor!==null&&a.update(v.instanceColor,o.ARRAY_BUFFER),u.set(v,m))),v.isSkinnedMesh){const x=v.skeleton;u.get(x)!==m&&(x.update(),u.set(x,m))}return p}function d(){u=new WeakMap}function h(v){const m=v.target;m.removeEventListener("dispose",h),a.remove(m.instanceMatrix),m.instanceColor!==null&&a.remove(m.instanceColor)}return{update:f,dispose:d}}const Lx=new Un,H0=new Dx(1,1),Ox=new Sx,Px=new BE,zx=new Cx,V0=[],G0=[],X0=new Float32Array(16),k0=new Float32Array(9),q0=new Float32Array(4);function Eo(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=V0[u];if(f===void 0&&(f=new Float32Array(u),V0[u]=f),n!==0){s.toArray(f,0);for(let d=1,h=0;d!==n;++d)h+=a,o[d].toArray(f,h)}return f}function Tn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function bn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Vc(o,n){let a=G0[n];a===void 0&&(a=new Int32Array(n),G0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function dA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function hA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Tn(a,n))return;o.uniform2fv(this.addr,n),bn(a,n)}}function pA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(Tn(a,n))return;o.uniform3fv(this.addr,n),bn(a,n)}}function mA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Tn(a,n))return;o.uniform4fv(this.addr,n),bn(a,n)}}function gA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Tn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),bn(a,n)}else{if(Tn(a,s))return;q0.set(s),o.uniformMatrix2fv(this.addr,!1,q0),bn(a,s)}}function vA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Tn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),bn(a,n)}else{if(Tn(a,s))return;k0.set(s),o.uniformMatrix3fv(this.addr,!1,k0),bn(a,s)}}function _A(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Tn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),bn(a,n)}else{if(Tn(a,s))return;X0.set(s),o.uniformMatrix4fv(this.addr,!1,X0),bn(a,s)}}function xA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function SA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Tn(a,n))return;o.uniform2iv(this.addr,n),bn(a,n)}}function yA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(Tn(a,n))return;o.uniform3iv(this.addr,n),bn(a,n)}}function MA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Tn(a,n))return;o.uniform4iv(this.addr,n),bn(a,n)}}function EA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function TA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Tn(a,n))return;o.uniform2uiv(this.addr,n),bn(a,n)}}function bA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(Tn(a,n))return;o.uniform3uiv(this.addr,n),bn(a,n)}}function AA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Tn(a,n))return;o.uniform4uiv(this.addr,n),bn(a,n)}}function RA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(H0.compareFunction=_x,f=H0):f=Lx,a.setTexture2D(n||f,u)}function CA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||Px,u)}function wA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||zx,u)}function DA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||Ox,u)}function UA(o){switch(o){case 5126:return dA;case 35664:return hA;case 35665:return pA;case 35666:return mA;case 35674:return gA;case 35675:return vA;case 35676:return _A;case 5124:case 35670:return xA;case 35667:case 35671:return SA;case 35668:case 35672:return yA;case 35669:case 35673:return MA;case 5125:return EA;case 36294:return TA;case 36295:return bA;case 36296:return AA;case 35678:case 36198:case 36298:case 36306:case 35682:return RA;case 35679:case 36299:case 36307:return CA;case 35680:case 36300:case 36308:case 36293:return wA;case 36289:case 36303:case 36311:case 36292:return DA}}function NA(o,n){o.uniform1fv(this.addr,n)}function LA(o,n){const a=Eo(n,this.size,2);o.uniform2fv(this.addr,a)}function OA(o,n){const a=Eo(n,this.size,3);o.uniform3fv(this.addr,a)}function PA(o,n){const a=Eo(n,this.size,4);o.uniform4fv(this.addr,a)}function zA(o,n){const a=Eo(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function IA(o,n){const a=Eo(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function BA(o,n){const a=Eo(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function FA(o,n){o.uniform1iv(this.addr,n)}function HA(o,n){o.uniform2iv(this.addr,n)}function VA(o,n){o.uniform3iv(this.addr,n)}function GA(o,n){o.uniform4iv(this.addr,n)}function XA(o,n){o.uniform1uiv(this.addr,n)}function kA(o,n){o.uniform2uiv(this.addr,n)}function qA(o,n){o.uniform3uiv(this.addr,n)}function YA(o,n){o.uniform4uiv(this.addr,n)}function WA(o,n,a){const s=this.cache,u=n.length,f=Vc(a,u);Tn(s,f)||(o.uniform1iv(this.addr,f),bn(s,f));for(let d=0;d!==u;++d)a.setTexture2D(n[d]||Lx,f[d])}function jA(o,n,a){const s=this.cache,u=n.length,f=Vc(a,u);Tn(s,f)||(o.uniform1iv(this.addr,f),bn(s,f));for(let d=0;d!==u;++d)a.setTexture3D(n[d]||Px,f[d])}function ZA(o,n,a){const s=this.cache,u=n.length,f=Vc(a,u);Tn(s,f)||(o.uniform1iv(this.addr,f),bn(s,f));for(let d=0;d!==u;++d)a.setTextureCube(n[d]||zx,f[d])}function KA(o,n,a){const s=this.cache,u=n.length,f=Vc(a,u);Tn(s,f)||(o.uniform1iv(this.addr,f),bn(s,f));for(let d=0;d!==u;++d)a.setTexture2DArray(n[d]||Ox,f[d])}function QA(o){switch(o){case 5126:return NA;case 35664:return LA;case 35665:return OA;case 35666:return PA;case 35674:return zA;case 35675:return IA;case 35676:return BA;case 5124:case 35670:return FA;case 35667:case 35671:return HA;case 35668:case 35672:return VA;case 35669:case 35673:return GA;case 5125:return XA;case 36294:return kA;case 36295:return qA;case 36296:return YA;case 35678:case 36198:case 36298:case 36306:case 35682:return WA;case 35679:case 36299:case 36307:return jA;case 35680:case 36300:case 36308:case 36293:return ZA;case 36289:case 36303:case 36311:case 36292:return KA}}class JA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=UA(a.type)}}class $A{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=QA(a.type)}}class tR{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(n,a[h.id],s)}}}const Wh=/(\w+)(\])?(\[|\.)?/g;function Y0(o,n){o.seq.push(n),o.map[n.id]=n}function eR(o,n,a){const s=o.name,u=s.length;for(Wh.lastIndex=0;;){const f=Wh.exec(s),d=Wh.lastIndex;let h=f[1];const v=f[2]==="]",m=f[3];if(v&&(h=h|0),m===void 0||m==="["&&d+2===u){Y0(a,m===void 0?new JA(h,o,n):new $A(h,o,n));break}else{let p=a.map[h];p===void 0&&(p=new tR(h),Y0(a,p)),a=p}}}class Oc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),d=n.getUniformLocation(a,f.name);eR(f,d,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,d=a.length;f!==d;++f){const h=a[f],v=s[h.id];v.needsUpdate!==!1&&h.setValue(n,v.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const d=n[u];d.id in a&&s.push(d)}return s}}function W0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const nR=37297;let iR=0;function aR(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===n?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const j0=new Ee;function rR(o){Ge._getMatrix(j0,Ge.workingColorSpace,o);const n=`mat3( ${j0.elements.map(a=>a.toFixed(4))} )`;switch(Ge.getTransfer(o)){case zc:return[n,"LinearTransferOETF"];case tn:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function Z0(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+aR(o.getShaderSource(n),h)}else return f}function sR(o,n){const a=rR(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function oR(o,n){let a;switch(n){case KM:a="Linear";break;case QM:a="Reinhard";break;case JM:a="Cineon";break;case $M:a="ACESFilmic";break;case eE:a="AgX";break;case nE:a="Neutral";break;case tE:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const Rc=new ut;function lR(){Ge.getLuminanceCoefficients(Rc);const o=Rc.x.toFixed(4),n=Rc.y.toFixed(4),a=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tl).join(`
`)}function cR(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function fR(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(n,d),locationSize:h}}return a}function Tl(o){return o!==""}function K0(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Q0(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const dR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ip(o){return o.replace(dR,pR)}const hR=new Map;function pR(o,n){let a=Ae[n];if(a===void 0){const s=hR.get(n);if(s!==void 0)a=Ae[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Ip(a)}const mR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(o){return o.replace(mR,gR)}function gR(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function $0(o){let n=`precision ${o.precision} float;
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
#define LOW_PRECISION`),n}function vR(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ox?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===wM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Na&&(n="SHADOWMAP_TYPE_VSM"),n}function _R(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case go:case vo:n="ENVMAP_TYPE_CUBE";break;case Fc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function xR(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case vo:n="ENVMAP_MODE_REFRACTION";break}return n}function SR(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case lx:n="ENVMAP_BLENDING_MULTIPLY";break;case jM:n="ENVMAP_BLENDING_MIX";break;case ZM:n="ENVMAP_BLENDING_ADD";break}return n}function yR(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function MR(o,n,a,s){const u=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const v=vR(a),m=_R(a),_=xR(a),p=SR(a),x=yR(a),y=uR(a),b=cR(f),R=u.createProgram();let M,S,z=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(M=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(Tl).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(Tl).join(`
`),S.length>0&&(S+=`
`)):(M=[$0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+v:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tl).join(`
`),S=[$0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+m:"",a.envMap?"#define "+_:"",a.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+v:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==za?"#define TONE_MAPPING":"",a.toneMapping!==za?Ae.tonemapping_pars_fragment:"",a.toneMapping!==za?oR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,sR("linearToOutputTexel",a.outputColorSpace),lR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Tl).join(`
`)),d=Ip(d),d=K0(d,a),d=Q0(d,a),h=Ip(h),h=K0(h,a),h=Q0(h,a),d=J0(d),h=J0(h),a.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",a.glslVersion===f0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===f0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const O=z+M+d,D=z+S+h,B=W0(u,u.VERTEX_SHADER,O),F=W0(u,u.FRAGMENT_SHADER,D);u.attachShader(R,B),u.attachShader(R,F),a.index0AttributeName!==void 0?u.bindAttribLocation(R,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function L(H){if(o.debug.checkShaderErrors){const lt=u.getProgramInfoLog(R)||"",dt=u.getShaderInfoLog(B)||"",St=u.getShaderInfoLog(F)||"",J=lt.trim(),k=dt.trim(),nt=St.trim();let K=!0,vt=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(K=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,B,F);else{const Tt=Z0(u,B,"vertex"),qt=Z0(u,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+J+`
`+Tt+`
`+qt)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(k===""||nt==="")&&(vt=!1);vt&&(H.diagnostics={runnable:K,programLog:J,vertexShader:{log:k,prefix:M},fragmentShader:{log:nt,prefix:S}})}u.deleteShader(B),u.deleteShader(F),Y=new Oc(u,R),w=fR(u,R)}let Y;this.getUniforms=function(){return Y===void 0&&L(this),Y};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=u.getProgramParameter(R,nR)),C},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=iR++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=B,this.fragmentShader=F,this}let ER=0;class TR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(n);return d.has(u)===!1&&(d.add(u),u.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new bR(n),a.set(n,s)),s}}class bR{constructor(n){this.id=ER++,this.code=n,this.usedTimes=0}}function AR(o,n,a,s,u,f,d){const h=new Zp,v=new TR,m=new Set,_=[],p=u.logarithmicDepthBuffer,x=u.vertexTextures;let y=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(w){return m.add(w),w===0?"uv":`uv${w}`}function M(w,C,H,lt,dt){const St=lt.fog,J=dt.geometry,k=w.isMeshStandardMaterial?lt.environment:null,nt=(w.isMeshStandardMaterial?a:n).get(w.envMap||k),K=nt&&nt.mapping===Fc?nt.image.height:null,vt=b[w.type];w.precision!==null&&(y=u.getMaxPrecision(w.precision),y!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",y,"instead."));const Tt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,qt=Tt!==void 0?Tt.length:0;let fe=0;J.morphAttributes.position!==void 0&&(fe=1),J.morphAttributes.normal!==void 0&&(fe=2),J.morphAttributes.color!==void 0&&(fe=3);let Te,I,ct,$;if(vt){const ve=sa[vt];Te=ve.vertexShader,I=ve.fragmentShader}else Te=w.vertexShader,I=w.fragmentShader,v.update(w),ct=v.getVertexShaderID(w),$=v.getFragmentShaderID(w);const rt=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),zt=dt.isInstancedMesh===!0,Dt=dt.isBatchedMesh===!0,Et=!!w.map,Ht=!!w.matcap,P=!!nt,Fe=!!w.aoMap,se=!!w.lightMap,te=!!w.bumpMap,Ot=!!w.normalMap,oe=!!w.displacementMap,Pt=!!w.emissiveMap,st=!!w.metalnessMap,qe=!!w.roughnessMap,je=w.anisotropy>0,U=w.clearcoat>0,T=w.dispersion>0,it=w.iridescence>0,mt=w.sheen>0,Mt=w.transmission>0,pt=je&&!!w.anisotropyMap,Xt=U&&!!w.clearcoatMap,Ut=U&&!!w.clearcoatNormalMap,Jt=U&&!!w.clearcoatRoughnessMap,ee=it&&!!w.iridescenceMap,wt=it&&!!w.iridescenceThicknessMap,Ft=mt&&!!w.sheenColorMap,le=mt&&!!w.sheenRoughnessMap,kt=!!w.specularMap,It=!!w.specularColorMap,pe=!!w.specularIntensityMap,V=Mt&&!!w.transmissionMap,Ct=Mt&&!!w.thicknessMap,Lt=!!w.gradientMap,Yt=!!w.alphaMap,At=w.alphaTest>0,_t=!!w.alphaHash,Qt=!!w.extensions;let he=za;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(he=o.toneMapping);const ue={shaderID:vt,shaderType:w.type,shaderName:w.name,vertexShader:Te,fragmentShader:I,defines:w.defines,customVertexShaderID:ct,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:y,batching:Dt,batchingColor:Dt&&dt._colorsTexture!==null,instancing:zt,instancingColor:zt&&dt.instanceColor!==null,instancingMorph:zt&&dt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:rt===null?o.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:_o,alphaToCoverage:!!w.alphaToCoverage,map:Et,matcap:Ht,envMap:P,envMapMode:P&&nt.mapping,envMapCubeUVHeight:K,aoMap:Fe,lightMap:se,bumpMap:te,normalMap:Ot,displacementMap:x&&oe,emissiveMap:Pt,normalMapObjectSpace:Ot&&w.normalMapType===oE,normalMapTangentSpace:Ot&&w.normalMapType===sE,metalnessMap:st,roughnessMap:qe,anisotropy:je,anisotropyMap:pt,clearcoat:U,clearcoatMap:Xt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:Jt,dispersion:T,iridescence:it,iridescenceMap:ee,iridescenceThicknessMap:wt,sheen:mt,sheenColorMap:Ft,sheenRoughnessMap:le,specularMap:kt,specularColorMap:It,specularIntensityMap:pe,transmission:Mt,transmissionMap:V,thicknessMap:Ct,gradientMap:Lt,opaque:w.transparent===!1&&w.blending===ho&&w.alphaToCoverage===!1,alphaMap:Yt,alphaTest:At,alphaHash:_t,combine:w.combine,mapUv:Et&&R(w.map.channel),aoMapUv:Fe&&R(w.aoMap.channel),lightMapUv:se&&R(w.lightMap.channel),bumpMapUv:te&&R(w.bumpMap.channel),normalMapUv:Ot&&R(w.normalMap.channel),displacementMapUv:oe&&R(w.displacementMap.channel),emissiveMapUv:Pt&&R(w.emissiveMap.channel),metalnessMapUv:st&&R(w.metalnessMap.channel),roughnessMapUv:qe&&R(w.roughnessMap.channel),anisotropyMapUv:pt&&R(w.anisotropyMap.channel),clearcoatMapUv:Xt&&R(w.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&R(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Jt&&R(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&R(w.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&R(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&R(w.sheenColorMap.channel),sheenRoughnessMapUv:le&&R(w.sheenRoughnessMap.channel),specularMapUv:kt&&R(w.specularMap.channel),specularColorMapUv:It&&R(w.specularColorMap.channel),specularIntensityMapUv:pe&&R(w.specularIntensityMap.channel),transmissionMapUv:V&&R(w.transmissionMap.channel),thicknessMapUv:Ct&&R(w.thicknessMap.channel),alphaMapUv:Yt&&R(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Ot||je),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:dt.isPoints===!0&&!!J.attributes.uv&&(Et||Yt),fog:!!St,useFog:w.fog===!0,fogExp2:!!St&&St.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:bt,skinning:dt.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:qt,morphTextureStride:fe,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:he,decodeVideoTexture:Et&&w.map.isVideoTexture===!0&&Ge.getTransfer(w.map.colorSpace)===tn,decodeVideoTextureEmissive:Pt&&w.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(w.emissiveMap.colorSpace)===tn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===oa,flipSided:w.side===ri,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Qt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&w.extensions.multiDraw===!0||Dt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ue.vertexUv1s=m.has(1),ue.vertexUv2s=m.has(2),ue.vertexUv3s=m.has(3),m.clear(),ue}function S(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const H in w.defines)C.push(H),C.push(w.defines[H]);return w.isRawShaderMaterial===!1&&(z(C,w),O(C,w),C.push(o.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function z(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function O(w,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),w.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),w.push(h.mask)}function D(w){const C=b[w.type];let H;if(C){const lt=sa[C];H=QE.clone(lt.uniforms)}else H=w.uniforms;return H}function B(w,C){let H;for(let lt=0,dt=_.length;lt<dt;lt++){const St=_[lt];if(St.cacheKey===C){H=St,++H.usedTimes;break}}return H===void 0&&(H=new MR(o,C,w,f),_.push(H)),H}function F(w){if(--w.usedTimes===0){const C=_.indexOf(w);_[C]=_[_.length-1],_.pop(),w.destroy()}}function L(w){v.remove(w)}function Y(){v.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:D,acquireProgram:B,releaseProgram:F,releaseShaderCache:L,programs:_,dispose:Y}}function RR(){let o=new WeakMap;function n(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,v){o.get(d)[h]=v}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function CR(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function tx(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function ex(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function d(p,x,y,b,R,M){let S=o[n];return S===void 0?(S={id:p.id,object:p,geometry:x,material:y,groupOrder:b,renderOrder:p.renderOrder,z:R,group:M},o[n]=S):(S.id=p.id,S.object=p,S.geometry=x,S.material=y,S.groupOrder=b,S.renderOrder=p.renderOrder,S.z=R,S.group=M),n++,S}function h(p,x,y,b,R,M){const S=d(p,x,y,b,R,M);y.transmission>0?s.push(S):y.transparent===!0?u.push(S):a.push(S)}function v(p,x,y,b,R,M){const S=d(p,x,y,b,R,M);y.transmission>0?s.unshift(S):y.transparent===!0?u.unshift(S):a.unshift(S)}function m(p,x){a.length>1&&a.sort(p||CR),s.length>1&&s.sort(x||tx),u.length>1&&u.sort(x||tx)}function _(){for(let p=n,x=o.length;p<x;p++){const y=o[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:h,unshift:v,finish:_,sort:m}}function wR(){let o=new WeakMap;function n(s,u){const f=o.get(s);let d;return f===void 0?(d=new ex,o.set(s,[d])):u>=f.length?(d=new ex,f.push(d)):d=f[u],d}function a(){o=new WeakMap}return{get:n,dispose:a}}function DR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ut,color:new nn};break;case"SpotLight":a={position:new ut,direction:new ut,color:new nn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ut,color:new nn,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ut,skyColor:new nn,groundColor:new nn};break;case"RectAreaLight":a={color:new nn,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return o[n.id]=a,a}}}function UR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let NR=0;function LR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function OR(o){const n=new DR,a=UR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ut);const u=new ut,f=new yn,d=new yn;function h(m){let _=0,p=0,x=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let y=0,b=0,R=0,M=0,S=0,z=0,O=0,D=0,B=0,F=0,L=0;m.sort(LR);for(let w=0,C=m.length;w<C;w++){const H=m[w],lt=H.color,dt=H.intensity,St=H.distance,J=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)_+=lt.r*dt,p+=lt.g*dt,x+=lt.b*dt;else if(H.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(H.sh.coefficients[k],dt);L++}else if(H.isDirectionalLight){const k=n.get(H);if(k.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const nt=H.shadow,K=a.get(H);K.shadowIntensity=nt.intensity,K.shadowBias=nt.bias,K.shadowNormalBias=nt.normalBias,K.shadowRadius=nt.radius,K.shadowMapSize=nt.mapSize,s.directionalShadow[y]=K,s.directionalShadowMap[y]=J,s.directionalShadowMatrix[y]=H.shadow.matrix,z++}s.directional[y]=k,y++}else if(H.isSpotLight){const k=n.get(H);k.position.setFromMatrixPosition(H.matrixWorld),k.color.copy(lt).multiplyScalar(dt),k.distance=St,k.coneCos=Math.cos(H.angle),k.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),k.decay=H.decay,s.spot[R]=k;const nt=H.shadow;if(H.map&&(s.spotLightMap[B]=H.map,B++,nt.updateMatrices(H),H.castShadow&&F++),s.spotLightMatrix[R]=nt.matrix,H.castShadow){const K=a.get(H);K.shadowIntensity=nt.intensity,K.shadowBias=nt.bias,K.shadowNormalBias=nt.normalBias,K.shadowRadius=nt.radius,K.shadowMapSize=nt.mapSize,s.spotShadow[R]=K,s.spotShadowMap[R]=J,D++}R++}else if(H.isRectAreaLight){const k=n.get(H);k.color.copy(lt).multiplyScalar(dt),k.halfWidth.set(H.width*.5,0,0),k.halfHeight.set(0,H.height*.5,0),s.rectArea[M]=k,M++}else if(H.isPointLight){const k=n.get(H);if(k.color.copy(H.color).multiplyScalar(H.intensity),k.distance=H.distance,k.decay=H.decay,H.castShadow){const nt=H.shadow,K=a.get(H);K.shadowIntensity=nt.intensity,K.shadowBias=nt.bias,K.shadowNormalBias=nt.normalBias,K.shadowRadius=nt.radius,K.shadowMapSize=nt.mapSize,K.shadowCameraNear=nt.camera.near,K.shadowCameraFar=nt.camera.far,s.pointShadow[b]=K,s.pointShadowMap[b]=J,s.pointShadowMatrix[b]=H.shadow.matrix,O++}s.point[b]=k,b++}else if(H.isHemisphereLight){const k=n.get(H);k.skyColor.copy(H.color).multiplyScalar(dt),k.groundColor.copy(H.groundColor).multiplyScalar(dt),s.hemi[S]=k,S++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Vt.LTC_FLOAT_1,s.rectAreaLTC2=Vt.LTC_FLOAT_2):(s.rectAreaLTC1=Vt.LTC_HALF_1,s.rectAreaLTC2=Vt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=p,s.ambient[2]=x;const Y=s.hash;(Y.directionalLength!==y||Y.pointLength!==b||Y.spotLength!==R||Y.rectAreaLength!==M||Y.hemiLength!==S||Y.numDirectionalShadows!==z||Y.numPointShadows!==O||Y.numSpotShadows!==D||Y.numSpotMaps!==B||Y.numLightProbes!==L)&&(s.directional.length=y,s.spot.length=R,s.rectArea.length=M,s.point.length=b,s.hemi.length=S,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=z,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=D+B-F,s.spotLightMap.length=B,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=L,Y.directionalLength=y,Y.pointLength=b,Y.spotLength=R,Y.rectAreaLength=M,Y.hemiLength=S,Y.numDirectionalShadows=z,Y.numPointShadows=O,Y.numSpotShadows=D,Y.numSpotMaps=B,Y.numLightProbes=L,s.version=NR++)}function v(m,_){let p=0,x=0,y=0,b=0,R=0;const M=_.matrixWorldInverse;for(let S=0,z=m.length;S<z;S++){const O=m[S];if(O.isDirectionalLight){const D=s.directional[p];D.direction.setFromMatrixPosition(O.matrixWorld),u.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(M),p++}else if(O.isSpotLight){const D=s.spot[y];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(O.matrixWorld),u.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(M),y++}else if(O.isRectAreaLight){const D=s.rectArea[b];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(M),d.identity(),f.copy(O.matrixWorld),f.premultiply(M),d.extractRotation(f),D.halfWidth.set(O.width*.5,0,0),D.halfHeight.set(0,O.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),b++}else if(O.isPointLight){const D=s.point[x];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(M),x++}else if(O.isHemisphereLight){const D=s.hemi[R];D.direction.setFromMatrixPosition(O.matrixWorld),D.direction.transformDirection(M),R++}}}return{setup:h,setupView:v,state:s}}function nx(o){const n=new OR(o),a=[],s=[];function u(_){m.camera=_,a.length=0,s.length=0}function f(_){a.push(_)}function d(_){s.push(_)}function h(){n.setup(a)}function v(_){n.setupView(a,_)}const m={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:m,setupLights:h,setupLightsView:v,pushLight:f,pushShadow:d}}function PR(o){let n=new WeakMap;function a(u,f=0){const d=n.get(u);let h;return d===void 0?(h=new nx(o),n.set(u,[h])):f>=d.length?(h=new nx(o),d.push(h)):h=d[f],h}function s(){n=new WeakMap}return{get:a,dispose:s}}const zR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IR=`uniform sampler2D shadow_pass;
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
}`;function BR(o,n,a){let s=new wx;const u=new ke,f=new ke,d=new ln,h=new uT({depthPacking:rE}),v=new cT,m={},_=a.maxTextureSize,p={[yr]:ri,[ri]:yr,[oa]:oa},x=new ca({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:zR,fragmentShader:IR}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const b=new ss;b.setAttribute("position",new ua(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Wi(b,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ox;let S=this.type;this.render=function(F,L,Y){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||F.length===0)return;const w=o.getRenderTarget(),C=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),lt=o.state;lt.setBlending(Sr),lt.buffers.depth.getReversed()===!0?lt.buffers.color.setClear(0,0,0,0):lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);const dt=S!==Na&&this.type===Na,St=S===Na&&this.type!==Na;for(let J=0,k=F.length;J<k;J++){const nt=F[J],K=nt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;u.copy(K.mapSize);const vt=K.getFrameExtents();if(u.multiply(vt),f.copy(K.mapSize),(u.x>_||u.y>_)&&(u.x>_&&(f.x=Math.floor(_/vt.x),u.x=f.x*vt.x,K.mapSize.x=f.x),u.y>_&&(f.y=Math.floor(_/vt.y),u.y=f.y*vt.y,K.mapSize.y=f.y)),K.map===null||dt===!0||St===!0){const qt=this.type!==Na?{minFilter:xi,magFilter:xi}:{};K.map!==null&&K.map.dispose(),K.map=new Mr(u.x,u.y,qt),K.map.texture.name=nt.name+".shadowMap",K.camera.updateProjectionMatrix()}o.setRenderTarget(K.map),o.clear();const Tt=K.getViewportCount();for(let qt=0;qt<Tt;qt++){const fe=K.getViewport(qt);d.set(f.x*fe.x,f.y*fe.y,f.x*fe.z,f.y*fe.w),lt.viewport(d),K.updateMatrices(nt,qt),s=K.getFrustum(),D(L,Y,K.camera,nt,this.type)}K.isPointLightShadow!==!0&&this.type===Na&&z(K,Y),K.needsUpdate=!1}S=this.type,M.needsUpdate=!1,o.setRenderTarget(w,C,H)};function z(F,L){const Y=n.update(R);x.defines.VSM_SAMPLES!==F.blurSamples&&(x.defines.VSM_SAMPLES=F.blurSamples,y.defines.VSM_SAMPLES=F.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Mr(u.x,u.y)),x.uniforms.shadow_pass.value=F.map.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(L,null,Y,x,R,null),y.uniforms.shadow_pass.value=F.mapPass.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(L,null,Y,y,R,null)}function O(F,L,Y,w){let C=null;const H=Y.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(H!==void 0)C=H;else if(C=Y.isPointLight===!0?v:h,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const lt=C.uuid,dt=L.uuid;let St=m[lt];St===void 0&&(St={},m[lt]=St);let J=St[dt];J===void 0&&(J=C.clone(),St[dt]=J,L.addEventListener("dispose",B)),C=J}if(C.visible=L.visible,C.wireframe=L.wireframe,w===Na?C.side=L.shadowSide!==null?L.shadowSide:L.side:C.side=L.shadowSide!==null?L.shadowSide:p[L.side],C.alphaMap=L.alphaMap,C.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,C.map=L.map,C.clipShadows=L.clipShadows,C.clippingPlanes=L.clippingPlanes,C.clipIntersection=L.clipIntersection,C.displacementMap=L.displacementMap,C.displacementScale=L.displacementScale,C.displacementBias=L.displacementBias,C.wireframeLinewidth=L.wireframeLinewidth,C.linewidth=L.linewidth,Y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const lt=o.properties.get(C);lt.light=Y}return C}function D(F,L,Y,w,C){if(F.visible===!1)return;if(F.layers.test(L.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===Na)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,F.matrixWorld);const dt=n.update(F),St=F.material;if(Array.isArray(St)){const J=dt.groups;for(let k=0,nt=J.length;k<nt;k++){const K=J[k],vt=St[K.materialIndex];if(vt&&vt.visible){const Tt=O(F,vt,w,C);F.onBeforeShadow(o,F,L,Y,dt,Tt,K),o.renderBufferDirect(Y,null,dt,Tt,F,K),F.onAfterShadow(o,F,L,Y,dt,Tt,K)}}}else if(St.visible){const J=O(F,St,w,C);F.onBeforeShadow(o,F,L,Y,dt,J,null),o.renderBufferDirect(Y,null,dt,J,F,null),F.onAfterShadow(o,F,L,Y,dt,J,null)}}const lt=F.children;for(let dt=0,St=lt.length;dt<St;dt++)D(lt[dt],L,Y,w,C)}function B(F){F.target.removeEventListener("dispose",B);for(const Y in m){const w=m[Y],C=F.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}const FR={[Qh]:Jh,[$h]:np,[tp]:ip,[mo]:ep,[Jh]:Qh,[np]:$h,[ip]:tp,[ep]:mo};function HR(o,n){function a(){let V=!1;const Ct=new ln;let Lt=null;const Yt=new ln(0,0,0,0);return{setMask:function(At){Lt!==At&&!V&&(o.colorMask(At,At,At,At),Lt=At)},setLocked:function(At){V=At},setClear:function(At,_t,Qt,he,ue){ue===!0&&(At*=he,_t*=he,Qt*=he),Ct.set(At,_t,Qt,he),Yt.equals(Ct)===!1&&(o.clearColor(At,_t,Qt,he),Yt.copy(Ct))},reset:function(){V=!1,Lt=null,Yt.set(-1,0,0,0)}}}function s(){let V=!1,Ct=!1,Lt=null,Yt=null,At=null;return{setReversed:function(_t){if(Ct!==_t){const Qt=n.get("EXT_clip_control");_t?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),Ct=_t;const he=At;At=null,this.setClear(he)}},getReversed:function(){return Ct},setTest:function(_t){_t?rt(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(_t){Lt!==_t&&!V&&(o.depthMask(_t),Lt=_t)},setFunc:function(_t){if(Ct&&(_t=FR[_t]),Yt!==_t){switch(_t){case Qh:o.depthFunc(o.NEVER);break;case Jh:o.depthFunc(o.ALWAYS);break;case $h:o.depthFunc(o.LESS);break;case mo:o.depthFunc(o.LEQUAL);break;case tp:o.depthFunc(o.EQUAL);break;case ep:o.depthFunc(o.GEQUAL);break;case np:o.depthFunc(o.GREATER);break;case ip:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Yt=_t}},setLocked:function(_t){V=_t},setClear:function(_t){At!==_t&&(Ct&&(_t=1-_t),o.clearDepth(_t),At=_t)},reset:function(){V=!1,Lt=null,Yt=null,At=null,Ct=!1}}}function u(){let V=!1,Ct=null,Lt=null,Yt=null,At=null,_t=null,Qt=null,he=null,ue=null;return{setTest:function(ve){V||(ve?rt(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(ve){Ct!==ve&&!V&&(o.stencilMask(ve),Ct=ve)},setFunc:function(ve,an,ne){(Lt!==ve||Yt!==an||At!==ne)&&(o.stencilFunc(ve,an,ne),Lt=ve,Yt=an,At=ne)},setOp:function(ve,an,ne){(_t!==ve||Qt!==an||he!==ne)&&(o.stencilOp(ve,an,ne),_t=ve,Qt=an,he=ne)},setLocked:function(ve){V=ve},setClear:function(ve){ue!==ve&&(o.clearStencil(ve),ue=ve)},reset:function(){V=!1,Ct=null,Lt=null,Yt=null,At=null,_t=null,Qt=null,he=null,ue=null}}}const f=new a,d=new s,h=new u,v=new WeakMap,m=new WeakMap;let _={},p={},x=new WeakMap,y=[],b=null,R=!1,M=null,S=null,z=null,O=null,D=null,B=null,F=null,L=new nn(0,0,0),Y=0,w=!1,C=null,H=null,lt=null,dt=null,St=null;const J=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,nt=0;const K=o.getParameter(o.VERSION);K.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=nt>=1):K.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=nt>=2);let vt=null,Tt={};const qt=o.getParameter(o.SCISSOR_BOX),fe=o.getParameter(o.VIEWPORT),Te=new ln().fromArray(qt),I=new ln().fromArray(fe);function ct(V,Ct,Lt,Yt){const At=new Uint8Array(4),_t=o.createTexture();o.bindTexture(V,_t),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qt=0;Qt<Lt;Qt++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(Ct,0,o.RGBA,1,1,Yt,0,o.RGBA,o.UNSIGNED_BYTE,At):o.texImage2D(Ct+Qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,At);return _t}const $={};$[o.TEXTURE_2D]=ct(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=ct(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=ct(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=ct(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),rt(o.DEPTH_TEST),d.setFunc(mo),te(!1),Ot(r0),rt(o.CULL_FACE),Fe(Sr);function rt(V){_[V]!==!0&&(o.enable(V),_[V]=!0)}function bt(V){_[V]!==!1&&(o.disable(V),_[V]=!1)}function zt(V,Ct){return p[V]!==Ct?(o.bindFramebuffer(V,Ct),p[V]=Ct,V===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Ct),V===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Dt(V,Ct){let Lt=y,Yt=!1;if(V){Lt=x.get(Ct),Lt===void 0&&(Lt=[],x.set(Ct,Lt));const At=V.textures;if(Lt.length!==At.length||Lt[0]!==o.COLOR_ATTACHMENT0){for(let _t=0,Qt=At.length;_t<Qt;_t++)Lt[_t]=o.COLOR_ATTACHMENT0+_t;Lt.length=At.length,Yt=!0}}else Lt[0]!==o.BACK&&(Lt[0]=o.BACK,Yt=!0);Yt&&o.drawBuffers(Lt)}function Et(V){return b!==V?(o.useProgram(V),b=V,!0):!1}const Ht={[es]:o.FUNC_ADD,[UM]:o.FUNC_SUBTRACT,[NM]:o.FUNC_REVERSE_SUBTRACT};Ht[LM]=o.MIN,Ht[OM]=o.MAX;const P={[PM]:o.ZERO,[zM]:o.ONE,[IM]:o.SRC_COLOR,[Zh]:o.SRC_ALPHA,[XM]:o.SRC_ALPHA_SATURATE,[VM]:o.DST_COLOR,[FM]:o.DST_ALPHA,[BM]:o.ONE_MINUS_SRC_COLOR,[Kh]:o.ONE_MINUS_SRC_ALPHA,[GM]:o.ONE_MINUS_DST_COLOR,[HM]:o.ONE_MINUS_DST_ALPHA,[kM]:o.CONSTANT_COLOR,[qM]:o.ONE_MINUS_CONSTANT_COLOR,[YM]:o.CONSTANT_ALPHA,[WM]:o.ONE_MINUS_CONSTANT_ALPHA};function Fe(V,Ct,Lt,Yt,At,_t,Qt,he,ue,ve){if(V===Sr){R===!0&&(bt(o.BLEND),R=!1);return}if(R===!1&&(rt(o.BLEND),R=!0),V!==DM){if(V!==M||ve!==w){if((S!==es||D!==es)&&(o.blendEquation(o.FUNC_ADD),S=es,D=es),ve)switch(V){case ho:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case s0:o.blendFunc(o.ONE,o.ONE);break;case o0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case l0:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ho:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case s0:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case o0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case l0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}z=null,O=null,B=null,F=null,L.set(0,0,0),Y=0,M=V,w=ve}return}At=At||Ct,_t=_t||Lt,Qt=Qt||Yt,(Ct!==S||At!==D)&&(o.blendEquationSeparate(Ht[Ct],Ht[At]),S=Ct,D=At),(Lt!==z||Yt!==O||_t!==B||Qt!==F)&&(o.blendFuncSeparate(P[Lt],P[Yt],P[_t],P[Qt]),z=Lt,O=Yt,B=_t,F=Qt),(he.equals(L)===!1||ue!==Y)&&(o.blendColor(he.r,he.g,he.b,ue),L.copy(he),Y=ue),M=V,w=!1}function se(V,Ct){V.side===oa?bt(o.CULL_FACE):rt(o.CULL_FACE);let Lt=V.side===ri;Ct&&(Lt=!Lt),te(Lt),V.blending===ho&&V.transparent===!1?Fe(Sr):Fe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),d.setFunc(V.depthFunc),d.setTest(V.depthTest),d.setMask(V.depthWrite),f.setMask(V.colorWrite);const Yt=V.stencilWrite;h.setTest(Yt),Yt&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Pt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?rt(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function te(V){C!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),C=V)}function Ot(V){V!==RM?(rt(o.CULL_FACE),V!==H&&(V===r0?o.cullFace(o.BACK):V===CM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),H=V}function oe(V){V!==lt&&(k&&o.lineWidth(V),lt=V)}function Pt(V,Ct,Lt){V?(rt(o.POLYGON_OFFSET_FILL),(dt!==Ct||St!==Lt)&&(o.polygonOffset(Ct,Lt),dt=Ct,St=Lt)):bt(o.POLYGON_OFFSET_FILL)}function st(V){V?rt(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function qe(V){V===void 0&&(V=o.TEXTURE0+J-1),vt!==V&&(o.activeTexture(V),vt=V)}function je(V,Ct,Lt){Lt===void 0&&(vt===null?Lt=o.TEXTURE0+J-1:Lt=vt);let Yt=Tt[Lt];Yt===void 0&&(Yt={type:void 0,texture:void 0},Tt[Lt]=Yt),(Yt.type!==V||Yt.texture!==Ct)&&(vt!==Lt&&(o.activeTexture(Lt),vt=Lt),o.bindTexture(V,Ct||$[V]),Yt.type=V,Yt.texture=Ct)}function U(){const V=Tt[vt];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{o.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(){try{o.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{o.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{o.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(){try{o.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(){try{o.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Jt(){try{o.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{o.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function wt(){try{o.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ft(V){Te.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),Te.copy(V))}function le(V){I.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),I.copy(V))}function kt(V,Ct){let Lt=m.get(Ct);Lt===void 0&&(Lt=new WeakMap,m.set(Ct,Lt));let Yt=Lt.get(V);Yt===void 0&&(Yt=o.getUniformBlockIndex(Ct,V.name),Lt.set(V,Yt))}function It(V,Ct){const Yt=m.get(Ct).get(V);v.get(Ct)!==Yt&&(o.uniformBlockBinding(Ct,Yt,V.__bindingPointIndex),v.set(Ct,Yt))}function pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},vt=null,Tt={},p={},x=new WeakMap,y=[],b=null,R=!1,M=null,S=null,z=null,O=null,D=null,B=null,F=null,L=new nn(0,0,0),Y=0,w=!1,C=null,H=null,lt=null,dt=null,St=null,Te.set(0,0,o.canvas.width,o.canvas.height),I.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:rt,disable:bt,bindFramebuffer:zt,drawBuffers:Dt,useProgram:Et,setBlending:Fe,setMaterial:se,setFlipSided:te,setCullFace:Ot,setLineWidth:oe,setPolygonOffset:Pt,setScissorTest:st,activeTexture:qe,bindTexture:je,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:it,texImage2D:ee,texImage3D:wt,updateUBOMapping:kt,uniformBlockBinding:It,texStorage2D:Ut,texStorage3D:Jt,texSubImage2D:mt,texSubImage3D:Mt,compressedTexSubImage2D:pt,compressedTexSubImage3D:Xt,scissor:Ft,viewport:le,reset:pe}}function VR(o,n,a,s,u,f,d){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,v=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ke,_=new WeakMap;let p;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(U,T){return y?new OffscreenCanvas(U,T):Bc("canvas")}function R(U,T,it){let mt=1;const Mt=je(U);if((Mt.width>it||Mt.height>it)&&(mt=it/Math.max(Mt.width,Mt.height)),mt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const pt=Math.floor(mt*Mt.width),Xt=Math.floor(mt*Mt.height);p===void 0&&(p=b(pt,Xt));const Ut=T?b(pt,Xt):p;return Ut.width=pt,Ut.height=Xt,Ut.getContext("2d").drawImage(U,0,0,pt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+pt+"x"+Xt+")."),Ut}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),U;return U}function M(U){return U.generateMipmaps}function S(U){o.generateMipmap(U)}function z(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(U,T,it,mt,Mt=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let pt=T;if(T===o.RED&&(it===o.FLOAT&&(pt=o.R32F),it===o.HALF_FLOAT&&(pt=o.R16F),it===o.UNSIGNED_BYTE&&(pt=o.R8)),T===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.R8UI),it===o.UNSIGNED_SHORT&&(pt=o.R16UI),it===o.UNSIGNED_INT&&(pt=o.R32UI),it===o.BYTE&&(pt=o.R8I),it===o.SHORT&&(pt=o.R16I),it===o.INT&&(pt=o.R32I)),T===o.RG&&(it===o.FLOAT&&(pt=o.RG32F),it===o.HALF_FLOAT&&(pt=o.RG16F),it===o.UNSIGNED_BYTE&&(pt=o.RG8)),T===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RG8UI),it===o.UNSIGNED_SHORT&&(pt=o.RG16UI),it===o.UNSIGNED_INT&&(pt=o.RG32UI),it===o.BYTE&&(pt=o.RG8I),it===o.SHORT&&(pt=o.RG16I),it===o.INT&&(pt=o.RG32I)),T===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),it===o.UNSIGNED_INT&&(pt=o.RGB32UI),it===o.BYTE&&(pt=o.RGB8I),it===o.SHORT&&(pt=o.RGB16I),it===o.INT&&(pt=o.RGB32I)),T===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),it===o.UNSIGNED_INT&&(pt=o.RGBA32UI),it===o.BYTE&&(pt=o.RGBA8I),it===o.SHORT&&(pt=o.RGBA16I),it===o.INT&&(pt=o.RGBA32I)),T===o.RGB&&(it===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),it===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),T===o.RGBA){const Xt=Mt?zc:Ge.getTransfer(mt);it===o.FLOAT&&(pt=o.RGBA32F),it===o.HALF_FLOAT&&(pt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(pt=Xt===tn?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&n.get("EXT_color_buffer_float"),pt}function D(U,T){let it;return U?T===null||T===rs||T===Dl?it=o.DEPTH24_STENCIL8:T===Pa?it=o.DEPTH32F_STENCIL8:T===wl&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===rs||T===Dl?it=o.DEPTH_COMPONENT24:T===Pa?it=o.DEPTH_COMPONENT32F:T===wl&&(it=o.DEPTH_COMPONENT16),it}function B(U,T){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==xi&&U.minFilter!==_i?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function F(U){const T=U.target;T.removeEventListener("dispose",F),Y(T),T.isVideoTexture&&_.delete(T)}function L(U){const T=U.target;T.removeEventListener("dispose",L),C(T)}function Y(U){const T=s.get(U);if(T.__webglInit===void 0)return;const it=U.source,mt=x.get(it);if(mt){const Mt=mt[T.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&w(U),Object.keys(mt).length===0&&x.delete(it)}s.remove(U)}function w(U){const T=s.get(U);o.deleteTexture(T.__webglTexture);const it=U.source,mt=x.get(it);delete mt[T.__cacheKey],d.memory.textures--}function C(U){const T=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let Mt=0;Mt<T.__webglFramebuffer[mt].length;Mt++)o.deleteFramebuffer(T.__webglFramebuffer[mt][Mt]);else o.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)o.deleteFramebuffer(T.__webglFramebuffer[mt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const it=U.textures;for(let mt=0,Mt=it.length;mt<Mt;mt++){const pt=s.get(it[mt]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),d.memory.textures--),s.remove(it[mt])}s.remove(U)}let H=0;function lt(){H=0}function dt(){const U=H;return U>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+u.maxTextures),H+=1,U}function St(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function J(U,T){const it=s.get(U);if(U.isVideoTexture&&st(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&it.__version!==U.version){const mt=U.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(it,U,T);return}}else U.isExternalTexture&&(it.__webglTexture=U.sourceTexture?U.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+T)}function k(U,T){const it=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&it.__version!==U.version){$(it,U,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+T)}function nt(U,T){const it=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&it.__version!==U.version){$(it,U,T);return}a.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+T)}function K(U,T){const it=s.get(U);if(U.version>0&&it.__version!==U.version){rt(it,U,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+T)}const vt={[sp]:o.REPEAT,[is]:o.CLAMP_TO_EDGE,[op]:o.MIRRORED_REPEAT},Tt={[xi]:o.NEAREST,[iE]:o.NEAREST_MIPMAP_NEAREST,[oc]:o.NEAREST_MIPMAP_LINEAR,[_i]:o.LINEAR,[xh]:o.LINEAR_MIPMAP_NEAREST,[xr]:o.LINEAR_MIPMAP_LINEAR},qt={[lE]:o.NEVER,[pE]:o.ALWAYS,[uE]:o.LESS,[_x]:o.LEQUAL,[cE]:o.EQUAL,[hE]:o.GEQUAL,[fE]:o.GREATER,[dE]:o.NOTEQUAL};function fe(U,T){if(T.type===Pa&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===_i||T.magFilter===xh||T.magFilter===oc||T.magFilter===xr||T.minFilter===_i||T.minFilter===xh||T.minFilter===oc||T.minFilter===xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,vt[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,vt[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,vt[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,Tt[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,Tt[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,qt[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xi||T.minFilter!==oc&&T.minFilter!==xr||T.type===Pa&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const it=n.get("EXT_texture_filter_anisotropic");o.texParameterf(U,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Te(U,T){let it=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",F));const mt=T.source;let Mt=x.get(mt);Mt===void 0&&(Mt={},x.set(mt,Mt));const pt=St(T);if(pt!==U.__cacheKey){Mt[pt]===void 0&&(Mt[pt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,it=!0),Mt[pt].usedTimes++;const Xt=Mt[U.__cacheKey];Xt!==void 0&&(Mt[U.__cacheKey].usedTimes--,Xt.usedTimes===0&&w(T)),U.__cacheKey=pt,U.__webglTexture=Mt[pt].texture}return it}function I(U,T,it){return Math.floor(Math.floor(U/it)/T)}function ct(U,T,it,mt){const pt=U.updateRanges;if(pt.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,it,mt,T.data);else{pt.sort((wt,Ft)=>wt.start-Ft.start);let Xt=0;for(let wt=1;wt<pt.length;wt++){const Ft=pt[Xt],le=pt[wt],kt=Ft.start+Ft.count,It=I(le.start,T.width,4),pe=I(Ft.start,T.width,4);le.start<=kt+1&&It===pe&&I(le.start+le.count-1,T.width,4)===It?Ft.count=Math.max(Ft.count,le.start+le.count-Ft.start):(++Xt,pt[Xt]=le)}pt.length=Xt+1;const Ut=o.getParameter(o.UNPACK_ROW_LENGTH),Jt=o.getParameter(o.UNPACK_SKIP_PIXELS),ee=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let wt=0,Ft=pt.length;wt<Ft;wt++){const le=pt[wt],kt=Math.floor(le.start/4),It=Math.ceil(le.count/4),pe=kt%T.width,V=Math.floor(kt/T.width),Ct=It,Lt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,pe),o.pixelStorei(o.UNPACK_SKIP_ROWS,V),a.texSubImage2D(o.TEXTURE_2D,0,pe,V,Ct,Lt,it,mt,T.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ut),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Jt),o.pixelStorei(o.UNPACK_SKIP_ROWS,ee)}}function $(U,T,it){let mt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=o.TEXTURE_3D);const Mt=Te(U,T),pt=T.source;a.bindTexture(mt,U.__webglTexture,o.TEXTURE0+it);const Xt=s.get(pt);if(pt.version!==Xt.__version||Mt===!0){a.activeTexture(o.TEXTURE0+it);const Ut=Ge.getPrimaries(Ge.workingColorSpace),Jt=T.colorSpace===Oa?null:Ge.getPrimaries(T.colorSpace),ee=T.colorSpace===Oa||Ut===Jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let wt=R(T.image,!1,u.maxTextureSize);wt=qe(T,wt);const Ft=f.convert(T.format,T.colorSpace),le=f.convert(T.type);let kt=O(T.internalFormat,Ft,le,T.colorSpace,T.isVideoTexture);fe(mt,T);let It;const pe=T.mipmaps,V=T.isVideoTexture!==!0,Ct=Xt.__version===void 0||Mt===!0,Lt=pt.dataReady,Yt=B(T,wt);if(T.isDepthTexture)kt=D(T.format===Nl,T.type),Ct&&(V?a.texStorage2D(o.TEXTURE_2D,1,kt,wt.width,wt.height):a.texImage2D(o.TEXTURE_2D,0,kt,wt.width,wt.height,0,Ft,le,null));else if(T.isDataTexture)if(pe.length>0){V&&Ct&&a.texStorage2D(o.TEXTURE_2D,Yt,kt,pe[0].width,pe[0].height);for(let At=0,_t=pe.length;At<_t;At++)It=pe[At],V?Lt&&a.texSubImage2D(o.TEXTURE_2D,At,0,0,It.width,It.height,Ft,le,It.data):a.texImage2D(o.TEXTURE_2D,At,kt,It.width,It.height,0,Ft,le,It.data);T.generateMipmaps=!1}else V?(Ct&&a.texStorage2D(o.TEXTURE_2D,Yt,kt,wt.width,wt.height),Lt&&ct(T,wt,Ft,le)):a.texImage2D(o.TEXTURE_2D,0,kt,wt.width,wt.height,0,Ft,le,wt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){V&&Ct&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Yt,kt,pe[0].width,pe[0].height,wt.depth);for(let At=0,_t=pe.length;At<_t;At++)if(It=pe[At],T.format!==Yi)if(Ft!==null)if(V){if(Lt)if(T.layerUpdates.size>0){const Qt=N0(It.width,It.height,T.format,T.type);for(const he of T.layerUpdates){const ue=It.data.subarray(he*Qt/It.data.BYTES_PER_ELEMENT,(he+1)*Qt/It.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,he,It.width,It.height,1,Ft,ue)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,It.width,It.height,wt.depth,Ft,It.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,At,kt,It.width,It.height,wt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Lt&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,It.width,It.height,wt.depth,Ft,le,It.data):a.texImage3D(o.TEXTURE_2D_ARRAY,At,kt,It.width,It.height,wt.depth,0,Ft,le,It.data)}else{V&&Ct&&a.texStorage2D(o.TEXTURE_2D,Yt,kt,pe[0].width,pe[0].height);for(let At=0,_t=pe.length;At<_t;At++)It=pe[At],T.format!==Yi?Ft!==null?V?Lt&&a.compressedTexSubImage2D(o.TEXTURE_2D,At,0,0,It.width,It.height,Ft,It.data):a.compressedTexImage2D(o.TEXTURE_2D,At,kt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Lt&&a.texSubImage2D(o.TEXTURE_2D,At,0,0,It.width,It.height,Ft,le,It.data):a.texImage2D(o.TEXTURE_2D,At,kt,It.width,It.height,0,Ft,le,It.data)}else if(T.isDataArrayTexture)if(V){if(Ct&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Yt,kt,wt.width,wt.height,wt.depth),Lt)if(T.layerUpdates.size>0){const At=N0(wt.width,wt.height,T.format,T.type);for(const _t of T.layerUpdates){const Qt=wt.data.subarray(_t*At/wt.data.BYTES_PER_ELEMENT,(_t+1)*At/wt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,wt.width,wt.height,1,Ft,le,Qt)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Ft,le,wt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,kt,wt.width,wt.height,wt.depth,0,Ft,le,wt.data);else if(T.isData3DTexture)V?(Ct&&a.texStorage3D(o.TEXTURE_3D,Yt,kt,wt.width,wt.height,wt.depth),Lt&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Ft,le,wt.data)):a.texImage3D(o.TEXTURE_3D,0,kt,wt.width,wt.height,wt.depth,0,Ft,le,wt.data);else if(T.isFramebufferTexture){if(Ct)if(V)a.texStorage2D(o.TEXTURE_2D,Yt,kt,wt.width,wt.height);else{let At=wt.width,_t=wt.height;for(let Qt=0;Qt<Yt;Qt++)a.texImage2D(o.TEXTURE_2D,Qt,kt,At,_t,0,Ft,le,null),At>>=1,_t>>=1}}else if(pe.length>0){if(V&&Ct){const At=je(pe[0]);a.texStorage2D(o.TEXTURE_2D,Yt,kt,At.width,At.height)}for(let At=0,_t=pe.length;At<_t;At++)It=pe[At],V?Lt&&a.texSubImage2D(o.TEXTURE_2D,At,0,0,Ft,le,It):a.texImage2D(o.TEXTURE_2D,At,kt,Ft,le,It);T.generateMipmaps=!1}else if(V){if(Ct){const At=je(wt);a.texStorage2D(o.TEXTURE_2D,Yt,kt,At.width,At.height)}Lt&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Ft,le,wt)}else a.texImage2D(o.TEXTURE_2D,0,kt,Ft,le,wt);M(T)&&S(mt),Xt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function rt(U,T,it){if(T.image.length!==6)return;const mt=Te(U,T),Mt=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+it);const pt=s.get(Mt);if(Mt.version!==pt.__version||mt===!0){a.activeTexture(o.TEXTURE0+it);const Xt=Ge.getPrimaries(Ge.workingColorSpace),Ut=T.colorSpace===Oa?null:Ge.getPrimaries(T.colorSpace),Jt=T.colorSpace===Oa||Xt===Ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);const ee=T.isCompressedTexture||T.image[0].isCompressedTexture,wt=T.image[0]&&T.image[0].isDataTexture,Ft=[];for(let _t=0;_t<6;_t++)!ee&&!wt?Ft[_t]=R(T.image[_t],!0,u.maxCubemapSize):Ft[_t]=wt?T.image[_t].image:T.image[_t],Ft[_t]=qe(T,Ft[_t]);const le=Ft[0],kt=f.convert(T.format,T.colorSpace),It=f.convert(T.type),pe=O(T.internalFormat,kt,It,T.colorSpace),V=T.isVideoTexture!==!0,Ct=pt.__version===void 0||mt===!0,Lt=Mt.dataReady;let Yt=B(T,le);fe(o.TEXTURE_CUBE_MAP,T);let At;if(ee){V&&Ct&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,pe,le.width,le.height);for(let _t=0;_t<6;_t++){At=Ft[_t].mipmaps;for(let Qt=0;Qt<At.length;Qt++){const he=At[Qt];T.format!==Yi?kt!==null?V?Lt&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt,0,0,he.width,he.height,kt,he.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt,pe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Lt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt,0,0,he.width,he.height,kt,It,he.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt,pe,he.width,he.height,0,kt,It,he.data)}}}else{if(At=T.mipmaps,V&&Ct){At.length>0&&Yt++;const _t=je(Ft[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,pe,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(wt){V?Lt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Ft[_t].width,Ft[_t].height,kt,It,Ft[_t].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,pe,Ft[_t].width,Ft[_t].height,0,kt,It,Ft[_t].data);for(let Qt=0;Qt<At.length;Qt++){const ue=At[Qt].image[_t].image;V?Lt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt+1,0,0,ue.width,ue.height,kt,It,ue.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt+1,pe,ue.width,ue.height,0,kt,It,ue.data)}}else{V?Lt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,kt,It,Ft[_t]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,pe,kt,It,Ft[_t]);for(let Qt=0;Qt<At.length;Qt++){const he=At[Qt];V?Lt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt+1,0,0,kt,It,he.image[_t]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt+1,pe,kt,It,he.image[_t])}}}M(T)&&S(o.TEXTURE_CUBE_MAP),pt.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function bt(U,T,it,mt,Mt,pt){const Xt=f.convert(it.format,it.colorSpace),Ut=f.convert(it.type),Jt=O(it.internalFormat,Xt,Ut,it.colorSpace),ee=s.get(T),wt=s.get(it);if(wt.__renderTarget=T,!ee.__hasExternalTextures){const Ft=Math.max(1,T.width>>pt),le=Math.max(1,T.height>>pt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?a.texImage3D(Mt,pt,Jt,Ft,le,T.depth,0,Xt,Ut,null):a.texImage2D(Mt,pt,Jt,Ft,le,0,Xt,Ut,null)}a.bindFramebuffer(o.FRAMEBUFFER,U),Pt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,Mt,wt.__webglTexture,0,oe(T)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,Mt,wt.__webglTexture,pt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function zt(U,T,it){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const mt=T.depthTexture,Mt=mt&&mt.isDepthTexture?mt.type:null,pt=D(T.stencilBuffer,Mt),Xt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ut=oe(T);Pt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ut,pt,T.width,T.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ut,pt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,pt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,U)}else{const mt=T.textures;for(let Mt=0;Mt<mt.length;Mt++){const pt=mt[Mt],Xt=f.convert(pt.format,pt.colorSpace),Ut=f.convert(pt.type),Jt=O(pt.internalFormat,Xt,Ut,pt.colorSpace),ee=oe(T);it&&Pt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Jt,T.width,T.height):Pt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ee,Jt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Jt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Dt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(T.depthTexture);mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),J(T.depthTexture,0);const Mt=mt.__webglTexture,pt=oe(T);if(T.depthTexture.format===Ul)Pt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(T.depthTexture.format===Nl)Pt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Et(U){const T=s.get(U),it=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const mt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){const Mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",Mt)};mt.addEventListener("dispose",Mt),T.__depthDisposeCallback=Mt}T.__boundDepthTexture=mt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");const mt=U.texture.mipmaps;mt&&mt.length>0?Dt(T.__webglFramebuffer[0],U):Dt(T.__webglFramebuffer,U)}else if(it){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=o.createRenderbuffer(),zt(T.__webglDepthbuffer[mt],U,!1);else{const Mt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}else{const mt=U.texture.mipmaps;if(mt&&mt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),zt(T.__webglDepthbuffer,U,!1);else{const Mt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ht(U,T,it){const mt=s.get(U);T!==void 0&&bt(mt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&Et(U)}function P(U){const T=U.texture,it=s.get(U),mt=s.get(T);U.addEventListener("dispose",L);const Mt=U.textures,pt=U.isWebGLCubeRenderTarget===!0,Xt=Mt.length>1;if(Xt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=T.version,d.memory.textures++),pt){it.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(T.mipmaps&&T.mipmaps.length>0){it.__webglFramebuffer[Ut]=[];for(let Jt=0;Jt<T.mipmaps.length;Jt++)it.__webglFramebuffer[Ut][Jt]=o.createFramebuffer()}else it.__webglFramebuffer[Ut]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ut=0;Ut<T.mipmaps.length;Ut++)it.__webglFramebuffer[Ut]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let Ut=0,Jt=Mt.length;Ut<Jt;Ut++){const ee=s.get(Mt[Ut]);ee.__webglTexture===void 0&&(ee.__webglTexture=o.createTexture(),d.memory.textures++)}if(U.samples>0&&Pt(U)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Mt.length;Ut++){const Jt=Mt[Ut];it.__webglColorRenderbuffer[Ut]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Ut]);const ee=f.convert(Jt.format,Jt.colorSpace),wt=f.convert(Jt.type),Ft=O(Jt.internalFormat,ee,wt,Jt.colorSpace,U.isXRRenderTarget===!0),le=oe(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,le,Ft,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,it.__webglColorRenderbuffer[Ut])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),zt(it.__webglDepthRenderbuffer,U,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){a.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),fe(o.TEXTURE_CUBE_MAP,T);for(let Ut=0;Ut<6;Ut++)if(T.mipmaps&&T.mipmaps.length>0)for(let Jt=0;Jt<T.mipmaps.length;Jt++)bt(it.__webglFramebuffer[Ut][Jt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Jt);else bt(it.__webglFramebuffer[Ut],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);M(T)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Xt){for(let Ut=0,Jt=Mt.length;Ut<Jt;Ut++){const ee=Mt[Ut],wt=s.get(ee);let Ft=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ft=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ft,wt.__webglTexture),fe(Ft,ee),bt(it.__webglFramebuffer,U,ee,o.COLOR_ATTACHMENT0+Ut,Ft,0),M(ee)&&S(Ft)}a.unbindTexture()}else{let Ut=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ut=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ut,mt.__webglTexture),fe(Ut,T),T.mipmaps&&T.mipmaps.length>0)for(let Jt=0;Jt<T.mipmaps.length;Jt++)bt(it.__webglFramebuffer[Jt],U,T,o.COLOR_ATTACHMENT0,Ut,Jt);else bt(it.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,Ut,0);M(T)&&S(Ut),a.unbindTexture()}U.depthBuffer&&Et(U)}function Fe(U){const T=U.textures;for(let it=0,mt=T.length;it<mt;it++){const Mt=T[it];if(M(Mt)){const pt=z(U),Xt=s.get(Mt).__webglTexture;a.bindTexture(pt,Xt),S(pt),a.unbindTexture()}}}const se=[],te=[];function Ot(U){if(U.samples>0){if(Pt(U)===!1){const T=U.textures,it=U.width,mt=U.height;let Mt=o.COLOR_BUFFER_BIT;const pt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=s.get(U),Ut=T.length>1;if(Ut)for(let ee=0;ee<T.length;ee++)a.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);const Jt=U.texture.mipmaps;Jt&&Jt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let ee=0;ee<T.length;ee++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Ut){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[ee]);const wt=s.get(T[ee]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,wt,0)}o.blitFramebuffer(0,0,it,mt,0,0,it,mt,Mt,o.NEAREST),v===!0&&(se.length=0,te.length=0,se.push(o.COLOR_ATTACHMENT0+ee),U.depthBuffer&&U.resolveDepthBuffer===!1&&(se.push(pt),te.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,te)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,se))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ut)for(let ee=0;ee<T.length;ee++){a.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[ee]);const wt=s.get(T[ee]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.TEXTURE_2D,wt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&v){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function oe(U){return Math.min(u.maxSamples,U.samples)}function Pt(U){const T=s.get(U);return U.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function st(U){const T=d.render.frame;_.get(U)!==T&&(_.set(U,T),U.update())}function qe(U,T){const it=U.colorSpace,mt=U.format,Mt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||it!==_o&&it!==Oa&&(Ge.getTransfer(it)===tn?(mt!==Yi||Mt!==Ba)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),T}function je(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(m.width=U.naturalWidth||U.width,m.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(m.width=U.displayWidth,m.height=U.displayHeight):(m.width=U.width,m.height=U.height),m}this.allocateTextureUnit=dt,this.resetTextureUnits=lt,this.setTexture2D=J,this.setTexture2DArray=k,this.setTexture3D=nt,this.setTextureCube=K,this.rebindTextures=Ht,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Pt}function GR(o,n){function a(s,u=Oa){let f;const d=Ge.getTransfer(u);if(s===Ba)return o.UNSIGNED_BYTE;if(s===Vp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Gp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===dx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===hx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===cx)return o.BYTE;if(s===fx)return o.SHORT;if(s===wl)return o.UNSIGNED_SHORT;if(s===Hp)return o.INT;if(s===rs)return o.UNSIGNED_INT;if(s===Pa)return o.FLOAT;if(s===Pl)return o.HALF_FLOAT;if(s===px)return o.ALPHA;if(s===mx)return o.RGB;if(s===Yi)return o.RGBA;if(s===Ul)return o.DEPTH_COMPONENT;if(s===Nl)return o.DEPTH_STENCIL;if(s===gx)return o.RED;if(s===Xp)return o.RED_INTEGER;if(s===vx)return o.RG;if(s===kp)return o.RG_INTEGER;if(s===qp)return o.RGBA_INTEGER;if(s===Dc||s===Uc||s===Nc||s===Lc)if(d===tn)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Dc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Uc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Lc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Dc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Uc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Lc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===lp||s===up||s===cp||s===fp)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===lp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===up)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===cp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===fp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===dp||s===hp||s===pp)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===dp||s===hp)return d===tn?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===pp)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===mp||s===gp||s===vp||s===_p||s===xp||s===Sp||s===yp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===mp)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===gp)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===vp)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===_p)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===xp)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Sp)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===yp)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Mp)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ep)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Tp)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===bp)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ap)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Rp)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Cp)return d===tn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===wp||s===Dp||s===Up)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===wp)return d===tn?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Dp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Up)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Np||s===Lp||s===Op||s===Pp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===Np)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Lp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Op)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Pp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Dl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const XR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kR=`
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

}`;class qR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new Ux(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new ca({vertexShader:XR,fragmentShader:kR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Wi(new Mo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class YR extends So{constructor(n,a){super();const s=this;let u=null,f=1,d=null,h="local-floor",v=1,m=null,_=null,p=null,x=null,y=null,b=null;const R=typeof XRWebGLBinding<"u",M=new qR,S={},z=a.getContextAttributes();let O=null,D=null;const B=[],F=[],L=new ke;let Y=null;const w=new Ni;w.viewport=new ln;const C=new Ni;C.viewport=new ln;const H=[w,C],lt=new dT;let dt=null,St=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let rt=B[$];return rt===void 0&&(rt=new Hh,B[$]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function($){let rt=B[$];return rt===void 0&&(rt=new Hh,B[$]=rt),rt.getGripSpace()},this.getHand=function($){let rt=B[$];return rt===void 0&&(rt=new Hh,B[$]=rt),rt.getHandSpace()};function J($){const rt=F.indexOf($.inputSource);if(rt===-1)return;const bt=B[rt];bt!==void 0&&(bt.update($.inputSource,$.frame,m||d),bt.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){u.removeEventListener("select",J),u.removeEventListener("selectstart",J),u.removeEventListener("selectend",J),u.removeEventListener("squeeze",J),u.removeEventListener("squeezestart",J),u.removeEventListener("squeezeend",J),u.removeEventListener("end",k),u.removeEventListener("inputsourceschange",nt);for(let $=0;$<B.length;$++){const rt=F[$];rt!==null&&(F[$]=null,B[$].disconnect(rt))}dt=null,St=null,M.reset();for(const $ in S)delete S[$];n.setRenderTarget(O),y=null,x=null,p=null,u=null,D=null,ct.stop(),s.isPresenting=!1,n.setPixelRatio(Y),n.setSize(L.width,L.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){h=$,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function($){m=$},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(u,a)),p},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function($){if(u=$,u!==null){if(O=n.getRenderTarget(),u.addEventListener("select",J),u.addEventListener("selectstart",J),u.addEventListener("selectend",J),u.addEventListener("squeeze",J),u.addEventListener("squeezestart",J),u.addEventListener("squeezeend",J),u.addEventListener("end",k),u.addEventListener("inputsourceschange",nt),z.xrCompatible!==!0&&await a.makeXRCompatible(),Y=n.getPixelRatio(),n.getSize(L),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,zt=null,Dt=null;z.depth&&(Dt=z.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,bt=z.stencil?Nl:Ul,zt=z.stencil?Dl:rs);const Et={colorFormat:a.RGBA8,depthFormat:Dt,scaleFactor:f};p=this.getBinding(),x=p.createProjectionLayer(Et),u.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),D=new Mr(x.textureWidth,x.textureHeight,{format:Yi,type:Ba,depthTexture:new Dx(x.textureWidth,x.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:z.stencil,colorSpace:n.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const bt={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:f};y=new XRWebGLLayer(u,a,bt),u.updateRenderState({baseLayer:y}),n.setPixelRatio(1),n.setSize(y.framebufferWidth,y.framebufferHeight,!1),D=new Mr(y.framebufferWidth,y.framebufferHeight,{format:Yi,type:Ba,colorSpace:n.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(v),m=null,d=await u.requestReferenceSpace(h),ct.setContext(u),ct.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function nt($){for(let rt=0;rt<$.removed.length;rt++){const bt=$.removed[rt],zt=F.indexOf(bt);zt>=0&&(F[zt]=null,B[zt].disconnect(bt))}for(let rt=0;rt<$.added.length;rt++){const bt=$.added[rt];let zt=F.indexOf(bt);if(zt===-1){for(let Et=0;Et<B.length;Et++)if(Et>=F.length){F.push(bt),zt=Et;break}else if(F[Et]===null){F[Et]=bt,zt=Et;break}if(zt===-1)break}const Dt=B[zt];Dt&&Dt.connect(bt)}}const K=new ut,vt=new ut;function Tt($,rt,bt){K.setFromMatrixPosition(rt.matrixWorld),vt.setFromMatrixPosition(bt.matrixWorld);const zt=K.distanceTo(vt),Dt=rt.projectionMatrix.elements,Et=bt.projectionMatrix.elements,Ht=Dt[14]/(Dt[10]-1),P=Dt[14]/(Dt[10]+1),Fe=(Dt[9]+1)/Dt[5],se=(Dt[9]-1)/Dt[5],te=(Dt[8]-1)/Dt[0],Ot=(Et[8]+1)/Et[0],oe=Ht*te,Pt=Ht*Ot,st=zt/(-te+Ot),qe=st*-te;if(rt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qe),$.translateZ(st),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Dt[10]===-1)$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const je=Ht+st,U=P+st,T=oe-qe,it=Pt+(zt-qe),mt=Fe*P/U*je,Mt=se*P/U*je;$.projectionMatrix.makePerspective(T,it,mt,Mt,je,U),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function qt($,rt){rt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(rt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(u===null)return;let rt=$.near,bt=$.far;M.texture!==null&&(M.depthNear>0&&(rt=M.depthNear),M.depthFar>0&&(bt=M.depthFar)),lt.near=C.near=w.near=rt,lt.far=C.far=w.far=bt,(dt!==lt.near||St!==lt.far)&&(u.updateRenderState({depthNear:lt.near,depthFar:lt.far}),dt=lt.near,St=lt.far),lt.layers.mask=$.layers.mask|6,w.layers.mask=lt.layers.mask&3,C.layers.mask=lt.layers.mask&5;const zt=$.parent,Dt=lt.cameras;qt(lt,zt);for(let Et=0;Et<Dt.length;Et++)qt(Dt[Et],zt);Dt.length===2?Tt(lt,w,C):lt.projectionMatrix.copy(w.projectionMatrix),fe($,lt,zt)};function fe($,rt,bt){bt===null?$.matrix.copy(rt.matrixWorld):($.matrix.copy(bt.matrixWorld),$.matrix.invert(),$.matrix.multiply(rt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ll*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(x===null&&y===null))return v},this.setFoveation=function($){v=$,x!==null&&(x.fixedFoveation=$),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=$)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(lt)},this.getCameraTexture=function($){return S[$]};let Te=null;function I($,rt){if(_=rt.getViewerPose(m||d),b=rt,_!==null){const bt=_.views;y!==null&&(n.setRenderTargetFramebuffer(D,y.framebuffer),n.setRenderTarget(D));let zt=!1;bt.length!==lt.cameras.length&&(lt.cameras.length=0,zt=!0);for(let P=0;P<bt.length;P++){const Fe=bt[P];let se=null;if(y!==null)se=y.getViewport(Fe);else{const Ot=p.getViewSubImage(x,Fe);se=Ot.viewport,P===0&&(n.setRenderTargetTextures(D,Ot.colorTexture,Ot.depthStencilTexture),n.setRenderTarget(D))}let te=H[P];te===void 0&&(te=new Ni,te.layers.enable(P),te.viewport=new ln,H[P]=te),te.matrix.fromArray(Fe.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Fe.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(se.x,se.y,se.width,se.height),P===0&&(lt.matrix.copy(te.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),zt===!0&&lt.cameras.push(te)}const Dt=u.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&R){p=s.getBinding();const P=p.getDepthInformation(bt[0]);P&&P.isValid&&P.texture&&M.init(P,u.renderState)}if(Dt&&Dt.includes("camera-access")&&R){n.state.unbindTexture(),p=s.getBinding();for(let P=0;P<bt.length;P++){const Fe=bt[P].camera;if(Fe){let se=S[Fe];se||(se=new Ux,S[Fe]=se);const te=p.getCameraImage(Fe);se.sourceTexture=te}}}}for(let bt=0;bt<B.length;bt++){const zt=F[bt],Dt=B[bt];zt!==null&&Dt!==void 0&&Dt.update(zt,rt,m||d)}Te&&Te($,rt),rt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:rt}),b=null}const ct=new Nx;ct.setAnimationLoop(I),this.setAnimationLoop=function($){Te=$},this.dispose=function(){}}}const Qr=new Fa,WR=new yn;function jR(o,n){function a(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function s(M,S){S.color.getRGB(M.fogColor.value,Ax(o)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function u(M,S,z,O,D){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(M,S):S.isMeshToonMaterial?(f(M,S),p(M,S)):S.isMeshPhongMaterial?(f(M,S),_(M,S)):S.isMeshStandardMaterial?(f(M,S),x(M,S),S.isMeshPhysicalMaterial&&y(M,S,D)):S.isMeshMatcapMaterial?(f(M,S),b(M,S)):S.isMeshDepthMaterial?f(M,S):S.isMeshDistanceMaterial?(f(M,S),R(M,S)):S.isMeshNormalMaterial?f(M,S):S.isLineBasicMaterial?(d(M,S),S.isLineDashedMaterial&&h(M,S)):S.isPointsMaterial?v(M,S,z,O):S.isSpriteMaterial?m(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,a(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,a(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,a(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===ri&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,a(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===ri&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,a(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,a(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const z=n.get(S),O=z.envMap,D=z.envMapRotation;O&&(M.envMap.value=O,Qr.copy(D),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),M.envMapRotation.value.setFromMatrix4(WR.makeRotationFromEuler(Qr)),M.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,M.aoMapTransform))}function d(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,a(S.map,M.mapTransform))}function h(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function v(M,S,z,O){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*z,M.scale.value=O*.5,S.map&&(M.map.value=S.map,a(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,a(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function m(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,a(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,a(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function _(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function p(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function x(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,z){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ri&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=z.texture,M.transmissionSamplerSize.value.set(z.width,z.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,S){S.matcap&&(M.matcap.value=S.matcap)}function R(M,S){const z=n.get(S).light;M.referencePosition.value.setFromMatrixPosition(z.matrixWorld),M.nearDistance.value=z.shadow.camera.near,M.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function ZR(o,n,a,s){let u={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function v(z,O){const D=O.program;s.uniformBlockBinding(z,D)}function m(z,O){let D=u[z.id];D===void 0&&(b(z),D=_(z),u[z.id]=D,z.addEventListener("dispose",M));const B=O.program;s.updateUBOMapping(z,B);const F=n.render.frame;f[z.id]!==F&&(x(z),f[z.id]=F)}function _(z){const O=p();z.__bindingPointIndex=O;const D=o.createBuffer(),B=z.__size,F=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,B,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,D),D}function p(){for(let z=0;z<h;z++)if(d.indexOf(z)===-1)return d.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(z){const O=u[z.id],D=z.uniforms,B=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let F=0,L=D.length;F<L;F++){const Y=Array.isArray(D[F])?D[F]:[D[F]];for(let w=0,C=Y.length;w<C;w++){const H=Y[w];if(y(H,F,w,B)===!0){const lt=H.__offset,dt=Array.isArray(H.value)?H.value:[H.value];let St=0;for(let J=0;J<dt.length;J++){const k=dt[J],nt=R(k);typeof k=="number"||typeof k=="boolean"?(H.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,lt+St,H.__data)):k.isMatrix3?(H.__data[0]=k.elements[0],H.__data[1]=k.elements[1],H.__data[2]=k.elements[2],H.__data[3]=0,H.__data[4]=k.elements[3],H.__data[5]=k.elements[4],H.__data[6]=k.elements[5],H.__data[7]=0,H.__data[8]=k.elements[6],H.__data[9]=k.elements[7],H.__data[10]=k.elements[8],H.__data[11]=0):(k.toArray(H.__data,St),St+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,lt,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(z,O,D,B){const F=z.value,L=O+"_"+D;if(B[L]===void 0)return typeof F=="number"||typeof F=="boolean"?B[L]=F:B[L]=F.clone(),!0;{const Y=B[L];if(typeof F=="number"||typeof F=="boolean"){if(Y!==F)return B[L]=F,!0}else if(Y.equals(F)===!1)return Y.copy(F),!0}return!1}function b(z){const O=z.uniforms;let D=0;const B=16;for(let L=0,Y=O.length;L<Y;L++){const w=Array.isArray(O[L])?O[L]:[O[L]];for(let C=0,H=w.length;C<H;C++){const lt=w[C],dt=Array.isArray(lt.value)?lt.value:[lt.value];for(let St=0,J=dt.length;St<J;St++){const k=dt[St],nt=R(k),K=D%B,vt=K%nt.boundary,Tt=K+vt;D+=vt,Tt!==0&&B-Tt<nt.storage&&(D+=B-Tt),lt.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=D,D+=nt.storage}}}const F=D%B;return F>0&&(D+=B-F),z.__size=D,z.__cache={},this}function R(z){const O={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(O.boundary=4,O.storage=4):z.isVector2?(O.boundary=8,O.storage=8):z.isVector3||z.isColor?(O.boundary=16,O.storage=12):z.isVector4?(O.boundary=16,O.storage=16):z.isMatrix3?(O.boundary=48,O.storage=48):z.isMatrix4?(O.boundary=64,O.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),O}function M(z){const O=z.target;O.removeEventListener("dispose",M);const D=d.indexOf(O.__bindingPointIndex);d.splice(D,1),o.deleteBuffer(u[O.id]),delete u[O.id],delete f[O.id]}function S(){for(const z in u)o.deleteBuffer(u[z]);d=[],u={},f={}}return{bind:v,update:m,dispose:S}}class KR{constructor(n={}){const{canvas:a=UE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:v=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:x=!1}=n;this.isWebGLRenderer=!0;let y;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=s.getContextAttributes().alpha}else y=d;const b=new Uint32Array(4),R=new Int32Array(4);let M=null,S=null;const z=[],O=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=za,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let B=!1;this._outputColorSpace=Ui;let F=0,L=0,Y=null,w=-1,C=null;const H=new ln,lt=new ln;let dt=null;const St=new nn(0);let J=0,k=a.width,nt=a.height,K=1,vt=null,Tt=null;const qt=new ln(0,0,k,nt),fe=new ln(0,0,k,nt);let Te=!1;const I=new wx;let ct=!1,$=!1;const rt=new yn,bt=new ut,zt=new ln,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Ht(){return Y===null?K:1}let P=s;function Fe(A,X){return a.getContext(A,X)}try{const A={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:v,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Fp}`),a.addEventListener("webglcontextlost",Lt,!1),a.addEventListener("webglcontextrestored",Yt,!1),a.addEventListener("webglcontextcreationerror",At,!1),P===null){const X="webgl2";if(P=Fe(X,A),P===null)throw Fe(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let se,te,Ot,oe,Pt,st,qe,je,U,T,it,mt,Mt,pt,Xt,Ut,Jt,ee,wt,Ft,le,kt,It,pe;function V(){se=new sA(P),se.init(),kt=new GR(P,se),te=new $b(P,se,n,kt),Ot=new HR(P,se),te.reversedDepthBuffer&&x&&Ot.buffers.depth.setReversed(!0),oe=new uA(P),Pt=new RR,st=new VR(P,se,Ot,Pt,te,kt,oe),qe=new eA(D),je=new rA(D),U=new mT(P),It=new Qb(P,U),T=new oA(P,U,oe,It),it=new fA(P,T,U,oe),wt=new cA(P,te,st),Ut=new tA(Pt),mt=new AR(D,qe,je,se,te,It,Ut),Mt=new jR(D,Pt),pt=new wR,Xt=new PR(se),ee=new Kb(D,qe,je,Ot,it,y,v),Jt=new BR(D,it,te),pe=new ZR(P,oe,te,Ot),Ft=new Jb(P,se,oe),le=new lA(P,se,oe),oe.programs=mt.programs,D.capabilities=te,D.extensions=se,D.properties=Pt,D.renderLists=pt,D.shadowMap=Jt,D.state=Ot,D.info=oe}V();const Ct=new YR(D,P);this.xr=Ct,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const A=se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(A){A!==void 0&&(K=A,this.setSize(k,nt,!1))},this.getSize=function(A){return A.set(k,nt)},this.setSize=function(A,X,tt=!0){if(Ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,nt=X,a.width=Math.floor(A*K),a.height=Math.floor(X*K),tt===!0&&(a.style.width=A+"px",a.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(k*K,nt*K).floor()},this.setDrawingBufferSize=function(A,X,tt){k=A,nt=X,K=tt,a.width=Math.floor(A*tt),a.height=Math.floor(X*tt),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(qt)},this.setViewport=function(A,X,tt,Q){A.isVector4?qt.set(A.x,A.y,A.z,A.w):qt.set(A,X,tt,Q),Ot.viewport(H.copy(qt).multiplyScalar(K).round())},this.getScissor=function(A){return A.copy(fe)},this.setScissor=function(A,X,tt,Q){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,X,tt,Q),Ot.scissor(lt.copy(fe).multiplyScalar(K).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(A){Ot.setScissorTest(Te=A)},this.setOpaqueSort=function(A){vt=A},this.setTransparentSort=function(A){Tt=A},this.getClearColor=function(A){return A.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,tt=!0){let Q=0;if(A){let q=!1;if(Y!==null){const ft=Y.texture.format;q=ft===qp||ft===kp||ft===Xp}if(q){const ft=Y.texture.type,yt=ft===Ba||ft===rs||ft===wl||ft===Dl||ft===Vp||ft===Gp,Nt=ee.getClearColor(),Rt=ee.getClearAlpha(),Wt=Nt.r,ie=Nt.g,Kt=Nt.b;yt?(b[0]=Wt,b[1]=ie,b[2]=Kt,b[3]=Rt,P.clearBufferuiv(P.COLOR,0,b)):(R[0]=Wt,R[1]=ie,R[2]=Kt,R[3]=Rt,P.clearBufferiv(P.COLOR,0,R))}else Q|=P.COLOR_BUFFER_BIT}X&&(Q|=P.DEPTH_BUFFER_BIT),tt&&(Q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Lt,!1),a.removeEventListener("webglcontextrestored",Yt,!1),a.removeEventListener("webglcontextcreationerror",At,!1),ee.dispose(),pt.dispose(),Xt.dispose(),Pt.dispose(),qe.dispose(),je.dispose(),it.dispose(),It.dispose(),pe.dispose(),mt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",ne),Ct.removeEventListener("sessionend",mn),Qn.stop()};function Lt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const A=oe.autoReset,X=Jt.enabled,tt=Jt.autoUpdate,Q=Jt.needsUpdate,q=Jt.type;V(),oe.autoReset=A,Jt.enabled=X,Jt.autoUpdate=tt,Jt.needsUpdate=Q,Jt.type=q}function At(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _t(A){const X=A.target;X.removeEventListener("dispose",_t),Qt(X)}function Qt(A){he(A),Pt.remove(A)}function he(A){const X=Pt.get(A).programs;X!==void 0&&(X.forEach(function(tt){mt.releaseProgram(tt)}),A.isShaderMaterial&&mt.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,tt,Q,q,ft){X===null&&(X=Dt);const yt=q.isMesh&&q.matrixWorld.determinant()<0,Nt=Tr(A,X,tt,Q,q);Ot.setMaterial(Q,yt);let Rt=tt.index,Wt=1;if(Q.wireframe===!0){if(Rt=T.getWireframeAttribute(tt),Rt===void 0)return;Wt=2}const ie=tt.drawRange,Kt=tt.attributes.position;let ye=ie.start*Wt,ze=(ie.start+ie.count)*Wt;ft!==null&&(ye=Math.max(ye,ft.start*Wt),ze=Math.min(ze,(ft.start+ft.count)*Wt)),Rt!==null?(ye=Math.max(ye,0),ze=Math.min(ze,Rt.count)):Kt!=null&&(ye=Math.max(ye,0),ze=Math.min(ze,Kt.count));const Ze=ze-ye;if(Ze<0||Ze===1/0)return;It.setup(q,Q,Nt,tt,Rt);let He,Ie=Ft;if(Rt!==null&&(He=U.get(Rt),Ie=le,Ie.setIndex(He)),q.isMesh)Q.wireframe===!0?(Ot.setLineWidth(Q.wireframeLinewidth*Ht()),Ie.setMode(P.LINES)):Ie.setMode(P.TRIANGLES);else if(q.isLine){let ae=Q.linewidth;ae===void 0&&(ae=1),Ot.setLineWidth(ae*Ht()),q.isLineSegments?Ie.setMode(P.LINES):q.isLineLoop?Ie.setMode(P.LINE_LOOP):Ie.setMode(P.LINE_STRIP)}else q.isPoints?Ie.setMode(P.POINTS):q.isSprite&&Ie.setMode(P.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ol("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ie.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const ae=q._multiDrawStarts,Oe=q._multiDrawCounts,_e=q._multiDrawCount,fn=Rt?U.get(Rt).bytesPerElement:1,An=Pt.get(Q).currentProgram.getUniforms();for(let De=0;De<_e;De++)An.setValue(P,"_gl_DrawID",De),Ie.render(ae[De]/fn,Oe[De])}else if(q.isInstancedMesh)Ie.renderInstances(ye,Ze,q.count);else if(tt.isInstancedBufferGeometry){const ae=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Oe=Math.min(tt.instanceCount,ae);Ie.renderInstances(ye,Ze,Oe)}else Ie.render(ye,Ze)};function ue(A,X,tt){A.transparent===!0&&A.side===oa&&A.forceSinglePass===!1?(A.side=ri,A.needsUpdate=!0,Nn(A,X,tt),A.side=yr,A.needsUpdate=!0,Nn(A,X,tt),A.side=oa):Nn(A,X,tt)}this.compile=function(A,X,tt=null){tt===null&&(tt=A),S=Xt.get(tt),S.init(X),O.push(S),tt.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),A!==tt&&A.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights();const Q=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ft=q.material;if(ft)if(Array.isArray(ft))for(let yt=0;yt<ft.length;yt++){const Nt=ft[yt];ue(Nt,tt,q),Q.add(Nt)}else ue(ft,tt,q),Q.add(ft)}),S=O.pop(),Q},this.compileAsync=function(A,X,tt=null){const Q=this.compile(A,X,tt);return new Promise(q=>{function ft(){if(Q.forEach(function(yt){Pt.get(yt).currentProgram.isReady()&&Q.delete(yt)}),Q.size===0){q(A);return}setTimeout(ft,10)}se.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ve=null;function an(A){ve&&ve(A)}function ne(){Qn.stop()}function mn(){Qn.start()}const Qn=new Nx;Qn.setAnimationLoop(an),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(A){ve=A,Ct.setAnimationLoop(A),A===null?Qn.stop():Qn.start()},Ct.addEventListener("sessionstart",ne),Ct.addEventListener("sessionend",mn),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(X),X=Ct.getCamera()),A.isScene===!0&&A.onBeforeRender(D,A,X,Y),S=Xt.get(A,O.length),S.init(X),O.push(S),rt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),I.setFromProjectionMatrix(rt,la,X.reversedDepth),$=this.localClippingEnabled,ct=Ut.init(this.clippingPlanes,$),M=pt.get(A,z.length),M.init(),z.push(M),Ct.enabled===!0&&Ct.isPresenting===!0){const ft=D.xr.getDepthSensingMesh();ft!==null&&fa(ft,X,-1/0,D.sortObjects)}fa(A,X,0,D.sortObjects),M.finish(),D.sortObjects===!0&&M.sort(vt,Tt),Et=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Et&&ee.addToRenderList(M,A),this.info.render.frame++,ct===!0&&Ut.beginShadows();const tt=S.state.shadowsArray;Jt.render(tt,A,X),ct===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=M.opaque,q=M.transmissive;if(S.setupLights(),X.isArrayCamera){const ft=X.cameras;if(q.length>0)for(let yt=0,Nt=ft.length;yt<Nt;yt++){const Rt=ft[yt];da(Q,q,A,Rt)}Et&&ee.render(A);for(let yt=0,Nt=ft.length;yt<Nt;yt++){const Rt=ft[yt];Er(M,A,Rt,Rt.viewport)}}else q.length>0&&da(Q,q,A,X),Et&&ee.render(A),Er(M,A,X);Y!==null&&L===0&&(st.updateMultisampleRenderTarget(Y),st.updateRenderTargetMipmap(Y)),A.isScene===!0&&A.onAfterRender(D,A,X),It.resetDefaultState(),w=-1,C=null,O.pop(),O.length>0?(S=O[O.length-1],ct===!0&&Ut.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,z.pop(),z.length>0?M=z[z.length-1]:M=null};function fa(A,X,tt,Q){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)tt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||I.intersectsSprite(A)){Q&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(rt);const yt=it.update(A),Nt=A.material;Nt.visible&&M.push(A,yt,Nt,tt,zt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||I.intersectsObject(A))){const yt=it.update(A),Nt=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),zt.copy(yt.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(rt)),Array.isArray(Nt)){const Rt=yt.groups;for(let Wt=0,ie=Rt.length;Wt<ie;Wt++){const Kt=Rt[Wt],ye=Nt[Kt.materialIndex];ye&&ye.visible&&M.push(A,yt,ye,tt,zt.z,Kt)}}else Nt.visible&&M.push(A,yt,Nt,tt,zt.z,null)}}const ft=A.children;for(let yt=0,Nt=ft.length;yt<Nt;yt++)fa(ft[yt],X,tt,Q)}function Er(A,X,tt,Q){const q=A.opaque,ft=A.transmissive,yt=A.transparent;S.setupLightsView(tt),ct===!0&&Ut.setGlobalState(D.clippingPlanes,tt),Q&&Ot.viewport(H.copy(Q)),q.length>0&&Fn(q,X,tt),ft.length>0&&Fn(ft,X,tt),yt.length>0&&Fn(yt,X,tt),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function da(A,X,tt,Q){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[Q.id]===void 0&&(S.state.transmissionRenderTarget[Q.id]=new Mr(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Pl:Ba,minFilter:xr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));const ft=S.state.transmissionRenderTarget[Q.id],yt=Q.viewport||H;ft.setSize(yt.z*D.transmissionResolutionScale,yt.w*D.transmissionResolutionScale);const Nt=D.getRenderTarget(),Rt=D.getActiveCubeFace(),Wt=D.getActiveMipmapLevel();D.setRenderTarget(ft),D.getClearColor(St),J=D.getClearAlpha(),J<1&&D.setClearColor(16777215,.5),D.clear(),Et&&ee.render(tt);const ie=D.toneMapping;D.toneMapping=za;const Kt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),ct===!0&&Ut.setGlobalState(D.clippingPlanes,Q),Fn(A,tt,Q),st.updateMultisampleRenderTarget(ft),st.updateRenderTargetMipmap(ft),se.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let ze=0,Ze=X.length;ze<Ze;ze++){const He=X[ze],Ie=He.object,ae=He.geometry,Oe=He.material,_e=He.group;if(Oe.side===oa&&Ie.layers.test(Q.layers)){const fn=Oe.side;Oe.side=ri,Oe.needsUpdate=!0,Li(Ie,tt,Q,ae,Oe,_e),Oe.side=fn,Oe.needsUpdate=!0,ye=!0}}ye===!0&&(st.updateMultisampleRenderTarget(ft),st.updateRenderTargetMipmap(ft))}D.setRenderTarget(Nt,Rt,Wt),D.setClearColor(St,J),Kt!==void 0&&(Q.viewport=Kt),D.toneMapping=ie}function Fn(A,X,tt){const Q=X.isScene===!0?X.overrideMaterial:null;for(let q=0,ft=A.length;q<ft;q++){const yt=A[q],Nt=yt.object,Rt=yt.geometry,Wt=yt.group;let ie=yt.material;ie.allowOverride===!0&&Q!==null&&(ie=Q),Nt.layers.test(tt.layers)&&Li(Nt,X,tt,Rt,ie,Wt)}}function Li(A,X,tt,Q,q,ft){A.onBeforeRender(D,X,tt,Q,q,ft),A.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(D,X,tt,Q,A,ft),q.transparent===!0&&q.side===oa&&q.forceSinglePass===!1?(q.side=ri,q.needsUpdate=!0,D.renderBufferDirect(tt,X,Q,q,A,ft),q.side=yr,q.needsUpdate=!0,D.renderBufferDirect(tt,X,Q,q,A,ft),q.side=oa):D.renderBufferDirect(tt,X,Q,q,A,ft),A.onAfterRender(D,X,tt,Q,q,ft)}function Nn(A,X,tt){X.isScene!==!0&&(X=Dt);const Q=Pt.get(A),q=S.state.lights,ft=S.state.shadowsArray,yt=q.state.version,Nt=mt.getParameters(A,q.state,ft,X,tt),Rt=mt.getProgramCacheKey(Nt);let Wt=Q.programs;Q.environment=A.isMeshStandardMaterial?X.environment:null,Q.fog=X.fog,Q.envMap=(A.isMeshStandardMaterial?je:qe).get(A.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",_t),Wt=new Map,Q.programs=Wt);let ie=Wt.get(Rt);if(ie!==void 0){if(Q.currentProgram===ie&&Q.lightsStateVersion===yt)return Pi(A,Nt),ie}else Nt.uniforms=mt.getUniforms(A),A.onBeforeCompile(Nt,D),ie=mt.acquireProgram(Nt,Rt),Wt.set(Rt,ie),Q.uniforms=Nt.uniforms;const Kt=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Kt.clippingPlanes=Ut.uniform),Pi(A,Nt),Q.needsLights=ht(A),Q.lightsStateVersion=yt,Q.needsLights&&(Kt.ambientLightColor.value=q.state.ambient,Kt.lightProbe.value=q.state.probe,Kt.directionalLights.value=q.state.directional,Kt.directionalLightShadows.value=q.state.directionalShadow,Kt.spotLights.value=q.state.spot,Kt.spotLightShadows.value=q.state.spotShadow,Kt.rectAreaLights.value=q.state.rectArea,Kt.ltc_1.value=q.state.rectAreaLTC1,Kt.ltc_2.value=q.state.rectAreaLTC2,Kt.pointLights.value=q.state.point,Kt.pointLightShadows.value=q.state.pointShadow,Kt.hemisphereLights.value=q.state.hemi,Kt.directionalShadowMap.value=q.state.directionalShadowMap,Kt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Kt.spotShadowMap.value=q.state.spotShadowMap,Kt.spotLightMatrix.value=q.state.spotLightMatrix,Kt.spotLightMap.value=q.state.spotLightMap,Kt.pointShadowMap.value=q.state.pointShadowMap,Kt.pointShadowMatrix.value=q.state.pointShadowMatrix),Q.currentProgram=ie,Q.uniformsList=null,ie}function Oi(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Oc.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Pi(A,X){const tt=Pt.get(A);tt.outputColorSpace=X.outputColorSpace,tt.batching=X.batching,tt.batchingColor=X.batchingColor,tt.instancing=X.instancing,tt.instancingColor=X.instancingColor,tt.instancingMorph=X.instancingMorph,tt.skinning=X.skinning,tt.morphTargets=X.morphTargets,tt.morphNormals=X.morphNormals,tt.morphColors=X.morphColors,tt.morphTargetsCount=X.morphTargetsCount,tt.numClippingPlanes=X.numClippingPlanes,tt.numIntersection=X.numClipIntersection,tt.vertexAlphas=X.vertexAlphas,tt.vertexTangents=X.vertexTangents,tt.toneMapping=X.toneMapping}function Tr(A,X,tt,Q,q){X.isScene!==!0&&(X=Dt),st.resetTextureUnits();const ft=X.fog,yt=Q.isMeshStandardMaterial?X.environment:null,Nt=Y===null?D.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:_o,Rt=(Q.isMeshStandardMaterial?je:qe).get(Q.envMap||yt),Wt=Q.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ie=!!tt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Kt=!!tt.morphAttributes.position,ye=!!tt.morphAttributes.normal,ze=!!tt.morphAttributes.color;let Ze=za;Q.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ze=D.toneMapping);const He=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ie=He!==void 0?He.length:0,ae=Pt.get(Q),Oe=S.state.lights;if(ct===!0&&($===!0||A!==C)){const Me=A===C&&Q.id===w;Ut.setState(Q,A,Me)}let _e=!1;Q.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==Oe.state.version||ae.outputColorSpace!==Nt||q.isBatchedMesh&&ae.batching===!1||!q.isBatchedMesh&&ae.batching===!0||q.isBatchedMesh&&ae.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ae.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ae.instancing===!1||!q.isInstancedMesh&&ae.instancing===!0||q.isSkinnedMesh&&ae.skinning===!1||!q.isSkinnedMesh&&ae.skinning===!0||q.isInstancedMesh&&ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ae.instancingMorph===!1&&q.morphTexture!==null||ae.envMap!==Rt||Q.fog===!0&&ae.fog!==ft||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==Ut.numPlanes||ae.numIntersection!==Ut.numIntersection)||ae.vertexAlphas!==Wt||ae.vertexTangents!==ie||ae.morphTargets!==Kt||ae.morphNormals!==ye||ae.morphColors!==ze||ae.toneMapping!==Ze||ae.morphTargetsCount!==Ie)&&(_e=!0):(_e=!0,ae.__version=Q.version);let fn=ae.currentProgram;_e===!0&&(fn=Nn(Q,X,q));let An=!1,De=!1,si=!1;const Ye=fn.getUniforms(),Ve=ae.uniforms;if(Ot.useProgram(fn.program)&&(An=!0,De=!0,si=!0),Q.id!==w&&(w=Q.id,De=!0),An||C!==A){Ot.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ye.setValue(P,"projectionMatrix",A.projectionMatrix),Ye.setValue(P,"viewMatrix",A.matrixWorldInverse);const Mn=Ye.map.cameraPosition;Mn!==void 0&&Mn.setValue(P,bt.setFromMatrixPosition(A.matrixWorld)),te.logarithmicDepthBuffer&&Ye.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ye.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,De=!0,si=!0)}if(q.isSkinnedMesh){Ye.setOptional(P,q,"bindMatrix"),Ye.setOptional(P,q,"bindMatrixInverse");const Me=q.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),Ye.setValue(P,"boneTexture",Me.boneTexture,st))}q.isBatchedMesh&&(Ye.setOptional(P,q,"batchingTexture"),Ye.setValue(P,"batchingTexture",q._matricesTexture,st),Ye.setOptional(P,q,"batchingIdTexture"),Ye.setValue(P,"batchingIdTexture",q._indirectTexture,st),Ye.setOptional(P,q,"batchingColorTexture"),q._colorsTexture!==null&&Ye.setValue(P,"batchingColorTexture",q._colorsTexture,st));const be=tt.morphAttributes;if((be.position!==void 0||be.normal!==void 0||be.color!==void 0)&&wt.update(q,tt,fn),(De||ae.receiveShadow!==q.receiveShadow)&&(ae.receiveShadow=q.receiveShadow,Ye.setValue(P,"receiveShadow",q.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Ve.envMap.value=Rt,Ve.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&X.environment!==null&&(Ve.envMapIntensity.value=X.environmentIntensity),De&&(Ye.setValue(P,"toneMappingExposure",D.toneMappingExposure),ae.needsLights&&os(Ve,si),ft&&Q.fog===!0&&Mt.refreshFogUniforms(Ve,ft),Mt.refreshMaterialUniforms(Ve,Q,K,nt,S.state.transmissionRenderTarget[A.id]),Oc.upload(P,Oi(ae),Ve,st)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Oc.upload(P,Oi(ae),Ve,st),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ye.setValue(P,"center",q.center),Ye.setValue(P,"modelViewMatrix",q.modelViewMatrix),Ye.setValue(P,"normalMatrix",q.normalMatrix),Ye.setValue(P,"modelMatrix",q.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Me=Q.uniformsGroups;for(let Mn=0,Jn=Me.length;Mn<Jn;Mn++){const yi=Me[Mn];pe.update(yi,fn),pe.bind(yi,fn)}}return fn}function os(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function ht(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,X,tt){const Q=Pt.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Pt.get(A.texture).__webglTexture=X,Pt.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:tt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const tt=Pt.get(A);tt.__webglFramebuffer=X,tt.__useDefaultFramebuffer=X===void 0};const Gt=P.createFramebuffer();this.setRenderTarget=function(A,X=0,tt=0){Y=A,F=X,L=tt;let Q=!0,q=null,ft=!1,yt=!1;if(A){const Rt=Pt.get(A);if(Rt.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(P.FRAMEBUFFER,null),Q=!1;else if(Rt.__webglFramebuffer===void 0)st.setupRenderTarget(A);else if(Rt.__hasExternalTextures)st.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Kt=A.depthTexture;if(Rt.__boundDepthTexture!==Kt){if(Kt!==null&&Pt.has(Kt)&&(A.width!==Kt.image.width||A.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(A)}}const Wt=A.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(yt=!0);const ie=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ie[X])?q=ie[X][tt]:q=ie[X],ft=!0):A.samples>0&&st.useMultisampledRTT(A)===!1?q=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(ie)?q=ie[tt]:q=ie,H.copy(A.viewport),lt.copy(A.scissor),dt=A.scissorTest}else H.copy(qt).multiplyScalar(K).floor(),lt.copy(fe).multiplyScalar(K).floor(),dt=Te;if(tt!==0&&(q=Gt),Ot.bindFramebuffer(P.FRAMEBUFFER,q)&&Q&&Ot.drawBuffers(A,q),Ot.viewport(H),Ot.scissor(lt),Ot.setScissorTest(dt),ft){const Rt=Pt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+X,Rt.__webglTexture,tt)}else if(yt){const Rt=X;for(let Wt=0;Wt<A.textures.length;Wt++){const ie=Pt.get(A.textures[Wt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Wt,ie.__webglTexture,tt,Rt)}}else if(A!==null&&tt!==0){const Rt=Pt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Rt.__webglTexture,tt)}w=-1},this.readRenderTargetPixels=function(A,X,tt,Q,q,ft,yt,Nt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Rt=Rt[yt]),Rt){Ot.bindFramebuffer(P.FRAMEBUFFER,Rt);try{const Wt=A.textures[Nt],ie=Wt.format,Kt=Wt.type;if(!te.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-Q&&tt>=0&&tt<=A.height-q&&(A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Nt),P.readPixels(X,tt,Q,q,kt.convert(ie),kt.convert(Kt),ft))}finally{const Wt=Y!==null?Pt.get(Y).__webglFramebuffer:null;Ot.bindFramebuffer(P.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,X,tt,Q,q,ft,yt,Nt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Rt=Rt[yt]),Rt)if(X>=0&&X<=A.width-Q&&tt>=0&&tt<=A.height-q){Ot.bindFramebuffer(P.FRAMEBUFFER,Rt);const Wt=A.textures[Nt],ie=Wt.format,Kt=Wt.type;if(!te.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ye),P.bufferData(P.PIXEL_PACK_BUFFER,ft.byteLength,P.STREAM_READ),A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Nt),P.readPixels(X,tt,Q,q,kt.convert(ie),kt.convert(Kt),0);const ze=Y!==null?Pt.get(Y).__webglFramebuffer:null;Ot.bindFramebuffer(P.FRAMEBUFFER,ze);const Ze=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await NE(P,Ze,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ye),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ft),P.deleteBuffer(ye),P.deleteSync(Ze),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,tt=0){const Q=Math.pow(2,-tt),q=Math.floor(A.image.width*Q),ft=Math.floor(A.image.height*Q),yt=X!==null?X.x:0,Nt=X!==null?X.y:0;st.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,tt,0,0,yt,Nt,q,ft),Ot.unbindTexture()};const Zt=P.createFramebuffer(),ce=P.createFramebuffer();this.copyTextureToTexture=function(A,X,tt=null,Q=null,q=0,ft=null){ft===null&&(q!==0?(Ol("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=q,q=0):ft=0);let yt,Nt,Rt,Wt,ie,Kt,ye,ze,Ze;const He=A.isCompressedTexture?A.mipmaps[ft]:A.image;if(tt!==null)yt=tt.max.x-tt.min.x,Nt=tt.max.y-tt.min.y,Rt=tt.isBox3?tt.max.z-tt.min.z:1,Wt=tt.min.x,ie=tt.min.y,Kt=tt.isBox3?tt.min.z:0;else{const be=Math.pow(2,-q);yt=Math.floor(He.width*be),Nt=Math.floor(He.height*be),A.isDataArrayTexture?Rt=He.depth:A.isData3DTexture?Rt=Math.floor(He.depth*be):Rt=1,Wt=0,ie=0,Kt=0}Q!==null?(ye=Q.x,ze=Q.y,Ze=Q.z):(ye=0,ze=0,Ze=0);const Ie=kt.convert(X.format),ae=kt.convert(X.type);let Oe;X.isData3DTexture?(st.setTexture3D(X,0),Oe=P.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(st.setTexture2DArray(X,0),Oe=P.TEXTURE_2D_ARRAY):(st.setTexture2D(X,0),Oe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,X.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,X.unpackAlignment);const _e=P.getParameter(P.UNPACK_ROW_LENGTH),fn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),An=P.getParameter(P.UNPACK_SKIP_PIXELS),De=P.getParameter(P.UNPACK_SKIP_ROWS),si=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,He.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,He.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Wt),P.pixelStorei(P.UNPACK_SKIP_ROWS,ie),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Kt);const Ye=A.isDataArrayTexture||A.isData3DTexture,Ve=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const be=Pt.get(A),Me=Pt.get(X),Mn=Pt.get(be.__renderTarget),Jn=Pt.get(Me.__renderTarget);Ot.bindFramebuffer(P.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let yi=0;yi<Rt;yi++)Ye&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,q,Kt+yi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pt.get(X).__webglTexture,ft,Ze+yi)),P.blitFramebuffer(Wt,ie,yt,Nt,ye,ze,yt,Nt,P.DEPTH_BUFFER_BIT,P.NEAREST);Ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Pt.has(A)){const be=Pt.get(A),Me=Pt.get(X);Ot.bindFramebuffer(P.READ_FRAMEBUFFER,Zt),Ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,ce);for(let Mn=0;Mn<Rt;Mn++)Ye?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,be.__webglTexture,q,Kt+Mn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,be.__webglTexture,q),Ve?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.__webglTexture,ft,Ze+Mn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Me.__webglTexture,ft),q!==0?P.blitFramebuffer(Wt,ie,yt,Nt,ye,ze,yt,Nt,P.COLOR_BUFFER_BIT,P.NEAREST):Ve?P.copyTexSubImage3D(Oe,ft,ye,ze,Ze+Mn,Wt,ie,yt,Nt):P.copyTexSubImage2D(Oe,ft,ye,ze,Wt,ie,yt,Nt);Ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ve?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Oe,ft,ye,ze,Ze,yt,Nt,Rt,Ie,ae,He.data):X.isCompressedArrayTexture?P.compressedTexSubImage3D(Oe,ft,ye,ze,Ze,yt,Nt,Rt,Ie,He.data):P.texSubImage3D(Oe,ft,ye,ze,Ze,yt,Nt,Rt,Ie,ae,He):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ft,ye,ze,yt,Nt,Ie,ae,He.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ft,ye,ze,He.width,He.height,Ie,He.data):P.texSubImage2D(P.TEXTURE_2D,ft,ye,ze,yt,Nt,Ie,ae,He);P.pixelStorei(P.UNPACK_ROW_LENGTH,_e),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,fn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,An),P.pixelStorei(P.UNPACK_SKIP_ROWS,De),P.pixelStorei(P.UNPACK_SKIP_IMAGES,si),ft===0&&X.generateMipmaps&&P.generateMipmap(Oe),Ot.unbindTexture()},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&st.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?st.setTextureCube(A,0):A.isData3DTexture?st.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?st.setTexture2DArray(A,0):st.setTexture2D(A,0),Ot.unbindTexture()},this.resetState=function(){F=0,L=0,Y=null,Ot.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return la}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(n),a.unpackColorSpace=Ge._getUnpackColorSpace()}}const QR=`
  varying vec2 vUv;
  uniform vec4 region;
  void main() {
    vUv = uv;
    gl_Position = vec4(region.xy + position.xy * region.zw, 0., 1.);
  }
`,JR=`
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
`;function $R(o,n,a){const u=()=>new Mr(256,256,{depthBuffer:!1}),f=u(),d=u(),h=n.clone(),v=new ut,m=new ke,_=new Mo(2,2);function p(M,S){const z=new ca({vertexShader:QR,fragmentShader:JR,depthWrite:!1,depthTest:!1,transparent:S,premultipliedAlpha:!0,uniforms:{source:{value:M.texture},stepUV:{value:new ke},region:{value:new ln(0,0,1,1)}}}),O=new Wi(_,z);return O.frustumCulled=!1,O}const x=p(f,!1),y=p(d,!0),b=[];function R(M,S){if(S<.045){o.render(M,n);return}const{x:z,y:O}=m;v.setFromMatrixPosition(M.matrixWorld).applyMatrix4(n.matrixWorldInverse);const B=.5*O*n.projectionMatrix.elements[5]/-v.z*Math.max(M.scale.x,M.scale.y*.64)*4.25;v.applyMatrix4(n.projectionMatrix);const F=(v.x+1)*z/2-B/2,L=(1-v.y)*O/2-B/2;if(F>=z||L>=O||F+B<0||L+B<0)return;h.setViewOffset(z,O,F,L,B,B),o.setRenderTarget(f),o.clear(),o.render(M,h);const Y=S/256;x.material.uniforms.stepUV.value.set(Y,0),o.setRenderTarget(d),o.render(x,n),y.material.uniforms.stepUV.value.set(0,Y),y.material.uniforms.region.value.set(v.x,v.y,B/z,B/O),o.setRenderTarget(null),o.render(y,n)}return{render(M){o.getSize(m),n.updateMatrixWorld(),h.position.copy(n.position),h.quaternion.copy(n.quaternion),a.updateMatrixWorld(!0),b.length=0;for(const z of M)z.material.uniforms.uOpacity.value>.001&&b.push(z);b.sort((z,O)=>z.renderOrder-O.renderOrder);const S=o.autoClear;o.autoClear=!1;try{o.clear();for(const z of b)R(z,z.userData.defocus)}finally{o.setRenderTarget(null),o.autoClear=S}},dispose(){f.dispose(),d.dispose(),_.dispose(),x.material.dispose(),y.material.dispose()}}}function tC(o,n=!1){const a=en.useRef(null),s=en.useRef(null),u=en.useRef(void 0),f=en.useRef(!1),[d,h]=en.useState(!1);function v(){var y;(y=s.current)!=null&&y.matches(":popover-open")&&s.current.hidePopover()}function m(){window.clearTimeout(u.current),v(),h(f.current)}en.useEffect(()=>{let y=window.scrollY;f.current=y>24,m();function b(){y!==window.scrollY&&(y=window.scrollY,f.current=y>24,m())}function R(O){var D;(D=a.current)!=null&&D.contains(O.target)||(f.current=!0,m())}function M(O){var D;(D=a.current)!=null&&D.contains(O.target)||m()}function S(O){var D,B,F,L;O.key!=="Escape"||O.defaultPrevented||document.querySelector("dialog[open]")||((D=s.current)!=null&&D.matches(":popover-open")||(B=a.current)!=null&&B.contains(document.activeElement)?(O.preventDefault(),m(),(L=(F=a.current)==null?void 0:F.querySelector("button"))==null||L.focus({preventScroll:!0})):m())}const z=new ResizeObserver(()=>{var O;(O=s.current)!=null&&O.matches(":popover-open")&&x(s.current)});return a.current&&z.observe(a.current),window.addEventListener("resize",m),window.addEventListener("scroll",b,{passive:!0}),n&&(window.addEventListener("wheel",R,{passive:!0,capture:!0}),window.addEventListener("touchmove",R,{passive:!0,capture:!0})),document.addEventListener("pointerdown",M),document.addEventListener("keydown",S),()=>{window.clearTimeout(u.current),z.disconnect(),window.removeEventListener("resize",m),window.removeEventListener("scroll",b),window.removeEventListener("wheel",R,!0),window.removeEventListener("touchmove",R,!0),document.removeEventListener("pointerdown",M),document.removeEventListener("keydown",S)}},[o,n]);const _={ref:a,"data-compact":d,onPointerEnter:()=>window.clearTimeout(u.current),onPointerMove(y){y.pointerType==="mouse"&&(d&&h(!1),y.target.closest(".project-links > a, .project-links > button")&&v())},onPointerLeave(y){y.pointerType==="mouse"&&(u.current=window.setTimeout(()=>{var b;(b=a.current)!=null&&b.querySelector("#chapter-menu :focus-visible, .project-links :focus-visible")||m()},200))},onBlur(y){y.relatedTarget&&!y.currentTarget.contains(y.relatedTarget)&&m()}};function p(y){return{type:"button",disabled:!y&&!f.current&&!d,popoverTarget:y&&!d?"chapter-menu":void 0,"aria-controls":y&&!d?"chapter-menu":"project-actions","aria-expanded":y&&!d?void 0:!d,onPointerEnter(b){var R,M;!d&&b.pointerType==="mouse"&&!((R=s.current)!=null&&R.matches(":popover-open"))&&((M=s.current)==null||M.showPopover())},onClick(b){var R;d?(b.preventDefault(),h(!1)):y?b.nativeEvent.pointerType==="mouse"&&((R=s.current)!=null&&R.matches(":popover-open"))&&b.preventDefault():m()}}}function x(y){if(!a.current)return;const{left:b,width:R}=a.current.getBoundingClientRect();y.style.left=b+"px",y.style.maxWidth=R+"px"}return{navProps:_,brandProps:p,menu:s,compact:d,collapse:m,alignMenu:x}}function eC(o){if(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)return;const n=document.referrer&&new URL(document.referrer);history.length>1&&n&&n.origin===location.origin&&n.pathname===new URL("../",location.href).pathname&&(o.preventDefault(),history.back())}function nC({works:o,current:n,select:a,themeControl:s}){const{navProps:u,brandProps:f,menu:d,compact:h,collapse:v,alignMenu:m}=tC("gallery",!0),_=en.useRef(null);return ge.jsxs("nav",{...u,className:"project-nav",lang:"en","aria-label":"XING PLUS navigation",children:[ge.jsxs("button",{ref:_,className:"project-name",...f(!0),children:["XING PLUS",ge.jsx("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:ge.jsx("path",{d:"m4.5 7.5 5.5 5.4 5.5-5.4"})})]}),ge.jsx("div",{id:"chapter-menu",ref:d,popover:"auto",onBeforeToggle:p=>{p.newState==="open"&&m(p.currentTarget)},children:o.map((p,x)=>ge.jsxs("button",{type:"button","aria-current":n===x||void 0,onClick:()=>{a(x),v(),_.current.focus({preventScroll:!0})},children:[ge.jsx("span",{children:String(x+1).padStart(2,"0")}),p.menuTitle??p.title]},p.id))}),ge.jsx("div",{className:"project-actions",id:"project-actions",inert:h,children:ge.jsxs("div",{className:"project-links",children:[s,ge.jsx("a",{href:"../#/index",children:"Index"}),ge.jsx("a",{href:"../#/",children:"Court"}),ge.jsx("a",{href:"../#/about#lets-talk",children:"Let’s Talk"}),ge.jsxs("a",{className:"project-back",href:"../#/",onClick:eC,children:[ge.jsx("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:ge.jsx("path",{d:"m12.5 4-6 6 6 6"})}),"Back"]})]})})]})}const iC="_stage_9jsx8_1",aC="_canvasHost_9jsx8_12",rC="_bottomFade_9jsx8_30",sC="_fallbackStrip_9jsx8_45",oC="_fallbackCard_9jsx8_56",lC="_badge_9jsx8_73",uC="_light_9jsx8_109",cC="_counter_9jsx8_119",fC="_rail_9jsx8_119",La={stage:iC,canvasHost:aC,bottomFade:rC,fallbackStrip:sC,fallbackCard:oC,badge:lC,light:uC,counter:cC,rail:fC},jh=o=>String(o).padStart(2,"0");function dC({works:o,current:n,select:a}){return ge.jsxs(ge.Fragment,{children:[!1,ge.jsxs("div",{className:La.counter,"aria-label":`第 ${n+1} 件，共 ${o.length} 件作品`,children:[ge.jsx("span",{children:jh(n+1)},n),ge.jsx("i",{"aria-hidden":"true",children:"/"}),jh(o.length)]}),o.length>1&&ge.jsx("nav",{"aria-label":"切换作品",className:La.rail,children:o.map((s,u)=>ge.jsx("button",{"aria-current":u===n?"true":void 0,title:s.title,"aria-label":jh(u+1)+" "+s.title,onClick:()=>a(u)},s.id))})]})}function ix(o){const n=document.createElement("canvas");n.width=32,n.height=18;const a=n.getContext("2d");a.drawImage(o,0,0,32,18);const s=a.getImageData(0,0,32,18).data,u=Array.from({length:12},()=>[0,0,0,0]);for(let _=0;_<s.length;_+=4){const p=s[_],x=s[_+1],y=s[_+2],b=Math.max(p,x,y),R=b-Math.min(p,x,y);if(R<12||b<34||s[_+3]<140)continue;const M=b===p?(x-y)/R:b===x?2+(y-p)/R:4+(p-x)/R,S=u[(Math.round(M*2)+12)%12],z=R*(R/b);S[0]+=z*p,S[1]+=z*x,S[2]+=z*y,S[3]+=z}const[f,d,h,v]=u.sort((_,p)=>p[3]-_[3])[0];if(!v)return"rgb(142 151 165)";const m=Math.max(f,d,h);return"rgb("+[f,d,h].map(_=>Math.round(255*_/m)).join(" ")+")"}const Ix=[{id:"work-01",title:"作品 01",imageUrl:"/images/work-01.webp"},{id:"work-02",title:"作品 02",imageUrl:"/images/work-02.webp"},{id:"work-03",title:"作品 03",imageUrl:"/images/work-03.webp"},{id:"work-04",title:"作品 04",imageUrl:"/images/work-04.webp"},{id:"work-05",title:"作品 05",imageUrl:"/images/work-05.webp"},{id:"work-06",title:"作品 06",imageUrl:"/images/work-06.webp"},{id:"work-07",title:"作品 07",imageUrl:"/images/work-07.webp"},{id:"work-08",title:"作品 08",imageUrl:"/images/work-08.webp"},{id:"work-09",title:"作品 09",imageUrl:"/images/work-09.webp"},{id:"work-10",title:"作品 10",imageUrl:"/images/work-10.webp"},{id:"work-11",title:"作品 11",imageUrl:"/images/work-11.webp"},{id:"work-12",title:"作品 12",imageUrl:"/images/work-12.webp"}],Cl=2.64,bl=Cl*694/1180,Cc=Cl/bl,hC=`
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
`,pC=`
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
`,Pc=new Map,Ml=new Map;let Jr=0;function mC(o){if(Pc.has(o))return Promise.resolve(Pc.get(o));if(Ml.has(o))return Ml.get(o);const n=new Promise(a=>{const s=new Image;s.crossOrigin="anonymous",s.decoding="async";const u=()=>{o.startsWith("blob:")||Pc.set(o,s),Ml.delete(o),a(s)};s.onload=()=>{typeof s.decode=="function"?s.decode().then(u,u):u()},s.onerror=()=>{Ml.delete(o),a(null)},s.src=o});return Ml.set(o,n),n}function ax(o){const n=(o||[]).filter(s=>s==null?void 0:s.imageUrl);if(n.length===0)return[];if(n.length>=10)return n;const a=[];for(let s=0;s<Math.ceil(12/n.length)*n.length;s+=1){const u=n[s%n.length];a.push({...u,id:`${u.id||s}-${s}`})}return a}function gC(o){const n=o.findIndex(s=>s.portrait);if(n<=0){const s=ax(o);return{items:s,count:s.length,split:-1}}const a=o.slice();for(const[s,u]of[[0,n],[n,o.length]]){const f=ax(o.slice(s,u));f.forEach((d,h)=>{const v={...d,workIndex:s+h%(u-s),offset:h,cycle:f.length};h<u-s?a[s+h]=v:a.push(v)})}return{items:a,count:o.length,split:n}}function vC(o,n,a,s){if(!o||!n||!a)return 0;const u=Math.min(.26,.25*n/Math.max(1,o)),f=Math.min(s,o/n),d=(o-f*u/2)/(n-u/2),h=Math.min(1,a/u),v=u*(h-h**3+.5*h**4);return d*a-(d-f)*v}function wc(o,n){let a=(o%n+n)%n;return a>n/2&&(a-=n),a}function _C(o){var a;const n=(a=window.matchMedia)==null?void 0:a.call(window,"(prefers-reduced-motion: reduce)");return n?(n.addEventListener("change",o),()=>n.removeEventListener("change",o)):()=>{}}function xC(){var o,n;return!!((n=(o=window.matchMedia)==null?void 0:o.call(window,"(prefers-reduced-motion: reduce)"))!=null&&n.matches)}function SC({items:o=Ix,themeControl:n,entrance:a,appearance:s,autoRotateSpeed:u=.22,radiusX:f=3.25,radiusZ:d=2.4,verticalStep:h=.74,angleStep:v=1.06,cornerRadius:m=.065,showBottomFade:_=!0,backgroundOnly:p=!1,onCardClick:x}){const{items:y,count:b,split:R}=en.useMemo(()=>gC(o),[o]),M=en.useSyncExternalStore(_C,xC,()=>!1),[S,z]=en.useState(!1),[O,D]=en.useState(!1),B=!M&&!O,F=en.useRef(null),L=en.useRef(null),Y=en.useMemo(()=>{const J=new URLSearchParams(location.search);if(J.get("section")==="posters")return o.findIndex(vt=>vt.portrait);const k=J.get("work");if(!k)return-1;const nt=vt=>(vt==null?void 0:vt.imageUrl.split("/").pop())===k,K=Number(J.get("item"));return nt(o[K])?K:o.findIndex(nt)},[o]),[w,C]=en.useState(Math.max(0,Y)),H=en.useRef(!1),lt=en.useRef(null),dt=en.useRef(null),St=en.useRef(x);return en.useEffect(()=>{St.current=x},[x]),en.useEffect(()=>{var Tr,os;if(!B){Y>=0&&((os=(Tr=F.current)==null?void 0:Tr.querySelectorAll("[data-work]")[Y])==null||os.scrollIntoView({block:"nearest",inline:"center"}));return}const J=dt.current,k=F.current;if(!J||!k||y.length===0)return;let nt;try{nt=new KR({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{queueMicrotask(()=>D(!0));return}nt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),nt.setClearColor(0,0),nt.toneMapping=za,J.appendChild(nt.domElement);const K=new iT,vt=new Ni(42,1,.1,100);vt.position.set(0,0,8.2);const Tt=new El;K.add(Tt);const qt=$R(nt,vt,Tt),fe=new Mo(Cl,bl,32,20),Te=new aT(new Uint8Array([0,0,0,0]),1,1);Te.needsUpdate=!0;const I=Math.min(4,nt.capabilities.getMaxAnisotropy()),ct=[Te];let $=!1;const rt=new Map,bt=new Map,zt=(ht,Gt,Zt)=>{if(bt.has(Zt)){ht.uniforms.uTexture.value=bt.get(Zt),ht.uniforms.uHasTexture.value=1;const tt=ht.uniforms.uTexture.value.userData.bounds;ht.uniforms.uBounds.value=tt,ht.uniforms.uTexAspect.value=Gt.naturalWidth*tt.z/(Gt.naturalHeight*tt.w);return}rt.has(Zt)||rt.set(Zt,ix(Gt));const ce=new Un(Gt);ce.colorSpace=Oa,ce.premultiplyAlpha=!0,ce.minFilter=xr,ce.magFilter=_i,ce.anisotropy=I,ce.needsUpdate=!0,ce.userData.bounds=ht.uniforms.uPlaneAspect.value<1?new ln(...sx(Gt)):new ln(0,0,1,1),ht.uniforms.uBounds.value=ce.userData.bounds,bt.set(Zt,ce),ct.push(ce);const A=Gt.naturalWidth||Gt.width,X=Gt.naturalHeight||Gt.height;A&&X&&(ht.uniforms.uTexAspect.value=A*ce.userData.bounds.z/(X*ce.userData.bounds.w)),ht.uniforms.uTexture.value=ce,ht.uniforms.uHasTexture.value=1},Dt=new Map,Et=y.some(ht=>ht.video||ht.portrait);Et&&(Jr=0);const Ht=y.map((ht,Gt)=>{const Zt=new ca({vertexShader:hC,fragmentShader:pC,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:oa,uniforms:{uTexture:{value:Te},uHasTexture:{value:0},uBounds:{value:new ln(0,0,1,1)},uNextBounds:{value:new ln(0,0,1,1)},uNext:{value:Te},uNextAspect:{value:Cc},uMix:{value:0},uTexAspect:{value:Cc},uPlaneAspect:{value:ht.portrait?ht.aspect:Cc},uCurve:{value:.24},uAxis:{value:0},uVelocity:{value:0},uBendDir:{value:1},uOpacity:{value:0},uBrightness:{value:1},uBlur:{value:0},uCornerRadius:{value:ht.portrait?m*ht.aspect:m}}}),ce=new Wi(fe,Zt),A=Pc.get(ht.imageUrl);if(ht.video){let X=Dt.get(ht.imageUrl);if(!X){const tt=document.createElement("video");tt.muted=tt.playsInline=!0,tt.loop=!1,tt.preload=Gt>0&&ht.cover?"none":"auto";const Q=new lT(tt);ct.push(Q),X={v:tt,texture:Q,cards:[]},Dt.set(ht.imageUrl,X);const q=yt=>{if(!($||X.cover)){rt.set(ht.imageUrl,ix(yt)),X.cover=new Un(yt),X.cover.premultiplyAlpha=!0,X.cover.needsUpdate=!0,ct.push(X.cover),X.aspect=yt.width/yt.height;for(const Nt of X.cards)Nt.userData.ready=!0,Nt!==ue&&Qn(Nt)}},ft=()=>{if($||X.cover||!tt.videoWidth)return;const yt=document.createElement("canvas");yt.width=tt.videoWidth,yt.height=tt.videoHeight,yt.getContext("2d").drawImage(tt,0,0),q(yt)};if(ht.cover){const yt=new Image;yt.onload=()=>q(yt),yt.onerror=()=>tt.readyState>=2?ft():tt.addEventListener("loadeddata",ft,{once:!0}),yt.src=ht.cover}else tt.addEventListener("loadeddata",ft,{once:!0});tt.src=ht.imageUrl}X.cards.push(ce),ce.userData={index:Gt,reveal:0,ready:!1,entry:X}}else A?(zt(Zt,A,ht.imageUrl),ce.userData={index:Gt,reveal:1,ready:!0}):(ce.userData={index:Gt,reveal:0,ready:!1},mC(ht.imageUrl).then(X=>{$||!X||(zt(Zt,X,ht.imageUrl),ce.userData.ready=!0)}));return Tt.add(ce),ce}),P=b,Fe=new hT,se=lt.current,te=new ut,Ot=new ke(99,99);Y>=0&&(Jr=Y,H.current=!0);let oe=!1;Et&&(a==null?void 0:a.current.startIndex)!=null&&(Jr=a.current.startIndex,delete a.current.startIndex,oe=Jr>0,H.current=oe);const Pt=.115,st={progress:p?0:Jr-(oe?.885:Y>=0?Pt:0),target:p?0:Jr,velocity:0,autoResumeAt:0,dragging:!1,dragMoved:!1,pointerId:null,lastX:0,lastY:0,mouseX:0,mouseY:0,camX:0,camY:0,hoveredIndex:-1,inView:!0,disposed:!1,lastScrollY:window.scrollY},qe=()=>{const ht=Math.max(1,J.clientWidth),Gt=Math.max(1,J.clientHeight);nt.setSize(ht,Gt,!1),vt.aspect=ht/Gt,vt.position.z=Math.max(8.2,6.22/vt.aspect),vt.updateProjectionMatrix()};qe();const je=new ResizeObserver(qe);je.observe(J);const U=new IntersectionObserver(ht=>{st.inView=ht.some(Gt=>Gt.isIntersecting)},{threshold:.02});U.observe(k);const T=(ht=2400)=>{st.autoResumeAt=performance.now()+ht},it=ht=>{ne!=null&&ne.swap||(st.target=Math.round(st.target)+ht,T(2600))},mt=(ht,Gt)=>{const Zt=J.getBoundingClientRect();if(Zt.width<=0||Zt.height<=0)return-1;Ot.x=(ht-Zt.left)/Zt.width*2-1,Ot.y=-((Gt-Zt.top)/Zt.height)*2+1,Fe.setFromCamera(Ot,vt);const A=Fe.intersectObjects(Ht,!1).find(X=>X.object.material.uniforms.uOpacity.value>.035);return A?A.object.userData.index:-1},Mt=ht=>{if(!(ne!=null&&ne.swap)&&!(ht.button!==0&&ht.pointerType==="mouse")){st.dragging=!0,st.dragMoved=!1,st.pointerId=ht.pointerId,st.lastX=ht.clientX,st.lastY=ht.clientY,z(!0),T(3600);try{J.setPointerCapture(ht.pointerId)}catch{}}},pt=ht=>{const Gt=J.getBoundingClientRect();if(Gt.width>0&&Gt.height>0&&(st.mouseX=((ht.clientX-Gt.left)/Gt.width-.5)*2,st.mouseY=((ht.clientY-Gt.top)/Gt.height-.5)*2),st.dragging&&st.pointerId===ht.pointerId){const Zt=ht.clientX-st.lastX,ce=ht.clientY-st.lastY;st.lastX=ht.clientX,st.lastY=ht.clientY,Math.abs(Zt)+Math.abs(ce)>3&&(st.dragMoved=!0);const X=y[_t(Math.round(st.progress))].portrait?-ce*.0055+Zt*.002:-Zt*.0052+ce*.0024;st.target+=X,T(3200);return}ht.pointerType==="mouse"&&(st.hoveredIndex=mt(ht.clientX,ht.clientY))},Xt=ht=>{var Zt;if(!st.dragging||st.pointerId!==ht.pointerId)return;const Gt=st.dragMoved;st.dragging=!1,st.pointerId=null,z(!1);try{J.releasePointerCapture(ht.pointerId)}catch{}if(!Gt){const ce=mt(ht.clientX,ht.clientY);if(ce>=0){const A=wc((y[ce].workIndex??ce)-st.progress,P);Math.abs(A)>.28?(R>=0?(Zt=L.current)==null||Zt.call(L,y[ce].workIndex):st.target=st.progress+A,T(2600)):typeof St.current=="function"&&St.current(y[ce],ce)}}},Ut=()=>{Ot.set(99,99),st.mouseX=0,st.mouseY=0,st.hoveredIndex=-1},Jt=ht=>{if(Et){const Gt=Math.abs(ht.deltaY)>Math.abs(ht.deltaX)?ht.deltaY:ht.deltaX;performance.now()>=Li&&Math.abs(Gt)>2&&it(Math.sign(Gt)),Li=performance.now()+180;return}Math.abs(ht.deltaX)>Math.abs(ht.deltaY)&&Math.abs(ht.deltaX)>3&&(ht.preventDefault(),st.target+=ht.deltaX*.0038,T(2200))},ee=()=>{const ht=window.scrollY,Gt=ht-st.lastScrollY;st.lastScrollY=ht,st.inView&&!st.dragging&&Math.abs(Gt)<220&&(st.target+=Gt*.0022)},wt=ht=>{var Gt,Zt;!st.inView||document.querySelector("dialog[open]")||(Zt=(Gt=ht.target)==null?void 0:Gt.closest)!=null&&Zt.call(Gt,"input, textarea, select, [contenteditable]")||(ht.key==="ArrowRight"||ht.key==="ArrowDown"?it(1):(ht.key==="ArrowLeft"||ht.key==="ArrowUp")&&it(-1))};p||(J.addEventListener("pointerdown",Mt),J.addEventListener("pointermove",pt),J.addEventListener("pointerup",Xt),J.addEventListener("pointercancel",Xt),J.addEventListener("pointerleave",Ut),J.addEventListener("wheel",Jt,{passive:!1}),window.addEventListener("scroll",ee,{passive:!0}),window.addEventListener("keydown",wt));let Ft=0,le=performance.now();const kt=a==null?void 0:a.current;let It=(kt==null?void 0:kt.settings)||TM,pe=0,V=H.current?1:0,Ct=null,Lt=-1,Yt=null,At=null;const _t=ht=>(ht%P+P)%P,Qt=new ut,he=ht=>{vt.position.x=st.camX,vt.position.y=st.camY,vt.lookAt(0,0,-.45);const{light:Gt,blur:Zt,size:ce,opacity:A=a0.opacity}=(s==null?void 0:s.current)||a0;Gt!==At&&(k.style.setProperty("--light-strength",Gt/100),At=Gt);const X=ce/100,tt=1-ai.smoothstep(vt.aspect,.78,1.05),Q=Math.round(st.progress),q=_t(Q),ft=ne!=null&&ne.swap?ne:null,yt=ft?ft.from:st.progress,Nt=_t(Math.round(yt)),Rt=!!y[Nt].portrait,Wt=Rt?-1:1,ie=(ft==null?void 0:ft.mix)??0,Kt=Rt?1-ie:ie,ye=Kt*Math.PI/2,ze=Math.cos(ye),Ze=Math.sin(ye);Qt.set(-Ze,ze,0);const He=Math.min(1.6,Math.abs(st.velocity)),Ie=Nt-(Rt?R:0),ae=Rt?0:R,Oe=Rt?R:P-R,_e=Wt*(Math.round(yt)-yt);let fn=_e;if(ft){const Ve=ft.elapsed/ft.duration,be=u*ft.duration*Ve*(1-Ve)*(Rt?1-Ve:-Ve);fn=ai.lerp(_e,-Wt*Pt,ie)*(1-.78*Math.sin(Math.PI*ie))+be}for(let Ve=0;Ve<Ht.length;Ve+=1){const be=Ht[Ve],Me=be.material.uniforms;if(be.userData.ready&&be.userData.reveal<1&&(be.userData.reveal=ht>0?Math.min(1,be.userData.reveal+ht*5.2):1),!!y[Ve].portrait!==Rt){Me.uOpacity.value=0;continue}const Mn=R<0?wc(Ve-Nt,P):wc(y[Ve].offset-Ie,y[Ve].cycle),Jn=Wt*Mn+fn+Wt*pe,yi=ft?ae+((_t(ft.slot)-ae-Mn)%Oe+Oe)%Oe:Ve,br=Ht[yi].material.uniforms;Me.uMix.value=ft&&br.uHasTexture.value?ai.smoothstep(ie,.1,.9):0,Me.uNext.value=br.uTexture.value,Me.uNextAspect.value=br.uTexAspect.value,Me.uNextBounds.value=br.uBounds.value;const Pe=Math.abs(Jn),Ha=Jn*v,oi=Math.exp(-(Jn*Jn)*.9),ls=Jn*h+Math.sign(Jn)*(1-oi)*.24,li=ai.smoothstep(Pe,.22,3.05),Xn=tt*Math.max(0,X-1)*3.4*oi**6,Fl=ai.lerp(f,3.38+tt*.69,Kt),Hl=Math.sin(Ha)*Fl*(1-Xn),us=ls*(1+Kt*(.48-tt*.54)),Vl=ze*Hl+Ze*us-st.camX*.13*oi,Gc=Ze*Hl-ze*us-st.camY*.13*oi,kn=Math.cos(Ha)*d-d;be.position.set(Vl,Gc,kn),be.quaternion.setFromAxisAngle(Qt,Ha*.96),be.rotateX(Jn*.04*(1-Kt)),be.rotateZ(-Math.sin(Ha)*.09-st.velocity*.025);const To=st.hoveredIndex===Ve?.04:0,bo=.71+.6*oi**1.5+1.31*(X-1)*oi**4+To*.5,cs=Rt?Me:br,ha=cs.uHasTexture.value?cs.uTexAspect.value:.75,Ao=Math.min(2.27+tt*.92,(2.36-tt*.12)/ha),fs=ai.lerp(Cl,Ao*ha,Kt),ji=ai.lerp(bl,Ao,Kt);be.scale.set(bo*fs/Cl,bo*ji/bl,1),Me.uPlaneAspect.value=fs/ji,Me.uCornerRadius.value=m*Math.min(1,fs/ji);const Xc=be.userData.ready?be.userData.reveal:0,Gl=1-ai.smoothstep(Pe,4.1,5.5),Xl=ai.lerp(1,A/100,li),Ro=Gl*Xc*V*Xl,kc=.89+.11*oi-.16*li,qc=.14+(1-oi)*.34,ds=Math.max(0,He-.35)*.008;be.userData.defocus=Zt/100*li,Me.uAxis.value=Kt,Me.uCurve.value=qc,Me.uVelocity.value=st.velocity,Me.uBendDir.value=Math.sign(Math.sin(Ha)||1),Me.uOpacity.value=Ro,Me.uBrightness.value=kc,Me.uBlur.value=Math.min(.018,ds),be.renderOrder=Math.round((kn+10)*100)}Zt>0?qt.render(Ht):nt.render(K,vt);const An=Ht[q],De=q%o.length;De!==Lt&&(Lt=De,C(De));const si=rt.get(y[q].imageUrl);si&&si!==Yt&&(k.style.setProperty("--cover-light",si),Yt=si);let Ye=!1;if(H.current&&!st.dragging&&Math.abs(Ot.x)<=1&&(Et?ue===An:Math.abs(Q-st.progress)<.32)&&(Fe.setFromCamera(Ot,vt),Ye=Fe.intersectObject(An,!1).length>0),Ye){const Ve=ai.clamp(st.velocity,-1.6,1.6);te.set(-Ve*.04,-bl/2+Ve*.12*(1-Kt),-An.material.uniforms.uCurve.value*Kt*Kt).applyMatrix4(An.matrixWorld).project(vt);const be=se.lastElementChild;be.textContent!==y[q].title&&(be.textContent=y[q].title);const Me=se.offsetWidth/2+8;se.style.left=ai.clamp((1+te.x)*J.clientWidth/2,Me,J.clientWidth-Me)+"px",se.style.top=(1-te.y)*J.clientHeight/2+"px"}se.dataset.visible=String(Ye)};let ue=null,ve=null,an=!1,ne=null,mn=0;function Qn(ht){const{entry:Gt}=ht.userData,Zt=ht.material.uniforms;Zt.uTexture.value=Gt.cover||Te,Zt.uTexAspect.value=Gt.aspect||Cc,Zt.uHasTexture.value=Gt.cover?1:0}const fa=document.createElement("canvas");fa.width=fa.height=12;const Er=fa.getContext("2d",{willReadFrequently:!0});function da(ht){const{v:Gt,texture:Zt,cover:ce}=ht.userData.entry,A=ht.material.uniforms;!ht.userData.videoReady||A.uTexture.value===Zt||Gt.readyState<2||ce&&Gt.currentTime<Math.min(.6,Gt.duration/2)&&(Er.drawImage(Gt,0,0,12,12),!Er.getImageData(0,0,12,12).data.some((tt,Q)=>Q%4!==3&&tt>12))||(A.uTexture.value=Zt,A.uHasTexture.value=1,A.uTexAspect.value=Gt.videoWidth/Gt.videoHeight,ht.userData.ready=!0)}function Fn(ht){if(ue===ht)return;if(ue!=null&&ue.userData.entry){const{v:Zt}=ue.userData.entry;Zt.pause(),ue.userData.videoReady=!1,Zt.ended?ve=ue:(Zt.currentTime=0,Qn(ue))}if(ve&&ht&&(Qn(ve),ve.userData.entry.v.currentTime=0,ve=null),ue=ht,an=!1,!(ht!=null&&ht.userData.entry))return;const{v:Gt}=ht.userData.entry;Gt.play().then(()=>{var Zt;if(!($||ue!==ht)){{const ce=(Zt=Ht[(ht.userData.index+1)%P].userData.entry)==null?void 0:Zt.v;(ce==null?void 0:ce.preload)==="none"&&(ce.preload="auto")}ht.userData.videoReady=!0}}).catch(()=>{ue===ht&&(an=!0,Qn(ht))})}let Li=0,Nn=0,Oi=0;kt&&(kt.replay=()=>{It=kt.settings,Fn(null),ne=null,H.current=!1,Ct=null,Nn=Oi=Li=0,st.progress=st.target=st.velocity=st.autoResumeAt=0,st.camX=st.camY=0,Ut()}),L.current=ht=>{const Gt=Math.round(st.progress),Zt=_t(Gt),ce=R>=0&&!!y[ht].portrait==!!y[Zt].portrait?ht-Zt:wc(ht-Gt,o.length);!ce&&H.current&&Math.round(st.target)===Gt||(H.current=!0,pe=0,V=1,ne=null,st.target=Gt+ce,T())};const Pi=ht=>{var tt;if(st.disposed)return;Ft=requestAnimationFrame(Pi);const Gt=Math.max(0,(ht-le)/1e3),Zt=Math.min(.05,Math.max(.001,Gt));if(le=ht,!st.inView||document.hidden){ue!=null&&ue.userData.entry&&Fn(null);return}if(!H.current){if(Oi+=Zt,!Ht[0].userData.ready&&Oi<1.5)return;Nn+=Zt;const Q=bM(It),q=Math.max(0,Q-Nn);H.current=q<=Zt/2;const ft=Et?Pt:0;if(Ct===null){const Nt=(tt=Ht[0].userData.entry)==null?void 0:tt.v.duration;Ct=y[0].video?2*Pt*1.45/Math.max(.5,Nt||4):u}const yt=It.turns*2*Math.PI/v;if(pe=ft+vC(yt,Q,q,Ct),V=It.fade?ai.smoothstep(Nn,0,It.fade):1,H.current&&(V=1),!H.current){he(Zt);return}st.progress-=ft,pe=0,Et||(st.target=st.progress+Ct/5.33)}const ce=st.progress;if(Et)if(st.dragging){if(ne=null,st.dragMoved){Fn(null);const Q=Math.round(st.progress),q=Q+Math.sign(st.target-Q),ft=!!y[_t(Q)].portrait!=!!y[_t(q)].portrait,yt=Q+Math.sign(q-Q)*Pt,Nt=ft&&Math.abs(st.target-Q)>Pt?yt:st.target;st.progress+=(Nt-st.progress)*(1-Math.pow(.78,Zt*60))}}else{const Q=Math.round(st.target);st.target=Q;const q=Ht[(Q%P+P)%P];if(ue!==q){if(Fn(null),(ne==null?void 0:ne.slot)===Q||Math.abs(Q-st.progress)>Pt+.001){if((ne==null?void 0:ne.slot)!==Q){const yt=st.progress,Nt=!!y[_t(Q)].portrait,Rt=!!y[_t(Math.round(yt))].portrait!==Nt;ne={slot:Q,from:yt,elapsed:0,mix:0,swap:Rt,wait:0,duration:Rt?1.86:Nt?1.12:.85}}ne.swap&&(!q.userData.ready||!Ht[_t(Math.round(ne.from))].userData.ready)&&ne.wait<1.5?ne.wait+=Zt:ne.elapsed+=Zt;const ft=Math.min(1,ne.elapsed/ne.duration);if(ne.mix=ft*ft*(3-2*ft),ne.swap)st.progress=ne.mix<.5?ne.from:Q-Pt;else{const yt=q.userData.entry?0:u*ne.duration;st.progress=ai.lerp(ne.from,Q-Pt,ne.mix)-yt*ft*ft*(1-ft)}ft===1&&(ne=null)}else ne=null;ne||(mn=st.progress,Fn(q))}if(ue&&!ue.userData.entry){const ft=_t(Q+1);st.progress+=u*Math.min(Gt,.12);const yt=!!y[ft].portrait!=!!y[_t(Q)].portrait,Nt=Ht[ft].userData.entry,Rt=yt?Pt:Nt?1-Pt:.5;st.progress>=Q+Rt&&(st.target=Q+1,yt||(mn=st.progress,Fn(Ht[ft])))}else if(ue){da(ue);const{v:ft}=ue.userData.entry,yt=ft.duration>0?Math.min(1,ft.currentTime/ft.duration):0,Nt=yt+.45*Math.sin(2*Math.PI*yt)/(2*Math.PI);st.progress=ai.lerp(mn,Q+Pt,Nt),(ft.ended||ft.error||an)&&(st.target=Q+1)}}else{if(!st.dragging&&ht>=st.autoResumeAt&&u>0){const q=st.hoveredIndex>=0?u*.36:u;st.target+=Zt*q}const Q=st.dragging?.22:.085;st.progress+=(st.target-st.progress)*(1-Math.pow(1-Q,Zt*60))}const A=ne!=null&&ne.swap?0:(st.progress-ce)/Zt;st.velocity+=(A-st.velocity)*.16;const X=1-Math.exp(-4.2*Zt);st.camX+=(st.mouseX*.65-st.camX)*X,st.camY+=(-st.mouseY*.39-st.camY)*X,he(Zt)};return he(0),Ft=requestAnimationFrame(Pi),()=>{L.current=null,kt&&(kt.replay=null),$=!0,ue=null,Dt.forEach(({v:ht})=>{ht.pause(),ht.removeAttribute("src"),ht.load()}),st.disposed=!0,p||(Jr=st.progress),cancelAnimationFrame(Ft),je.disconnect(),U.disconnect(),p||(J.removeEventListener("pointerdown",Mt),J.removeEventListener("pointermove",pt),J.removeEventListener("pointerup",Xt),J.removeEventListener("pointercancel",Xt),J.removeEventListener("pointerleave",Ut),J.removeEventListener("wheel",Jt),window.removeEventListener("scroll",ee),window.removeEventListener("keydown",wt)),qt.dispose(),fe.dispose(),Ht.forEach(ht=>ht.material.dispose()),ct.forEach(ht=>ht.dispose()),nt.dispose(),nt.domElement.remove()}},[s,a,y,b,R,Y,B,u,f,d,h,v,m,p]),ge.jsxs("div",{ref:F,className:La.stage,"aria-label":"3D 螺旋作品展示",children:[ge.jsx(nC,{themeControl:n,works:o,current:B?w%o.length:null,select:J=>{var k,nt;B?(k=L.current)==null||k.call(L,J):(nt=F.current.querySelectorAll("[data-work]")[J])==null||nt.scrollIntoView({block:"nearest",inline:"center"})}}),B?ge.jsxs(ge.Fragment,{children:[ge.jsx("div",{className:La.light,"aria-hidden":"true"}),ge.jsx(dC,{works:o,current:w%o.length,select:J=>{var k;return(k=L.current)==null?void 0:k.call(L,J)}}),ge.jsx("div",{ref:dt,className:La.canvasHost,"data-dragging":S}),ge.jsxs("div",{ref:lt,className:La.badge,children:[ge.jsx("span",{children:ge.jsx("img",{src:"./banner-arrow.svg",alt:""})}),ge.jsx("strong",{})]}),_?ge.jsx("div",{className:La.bottomFade,"aria-hidden":"true"}):null]}):ge.jsx("div",{className:La.fallbackStrip,children:o.map(J=>ge.jsx("div",{"data-work":"",className:La.fallbackCard,style:J.portrait?{background:"transparent",border:"none",aspectRatio:J.aspect,flexBasis:"min(68vw,"+J.aspect*62+"svh)"}:void 0,children:J.video?ge.jsx("video",{src:J.imageUrl,poster:J.cover,preload:"none",controls:!0,muted:!0,playsInline:!0,style:{width:"100%"}}):ge.jsx("img",{onLoad:J.portrait?AM:void 0,src:J.imageUrl,alt:J.title||"",loading:"lazy",decoding:"async"})},J.id))})]})}const yC=[{id:"work-0",title:"嫁金钗 联名Banner",menuTitle:"Jia Jin Chai Collab Banner",imageUrl:"./media/jiajinchai.mp4",video:!0,cover:"./media/jiajinchai.jpg"},{id:"work-1",title:"NCT WISH 联名Banner",menuTitle:"NCT WISH Collab Banner",imageUrl:"./media/nct.mp4",video:!0,cover:"./media/nct.png"},{id:"work-2",title:"AND2BLE 联名Banner",menuTitle:"AND2BLE Collab Banner",imageUrl:"./media/and2ble.mp4",video:!0,cover:"./media/and2ble.png"},{id:"work-3",title:"H2H 联名Banner",menuTitle:"H2H Collab Banner",imageUrl:"./media/h2h.mp4",video:!0,cover:"./media/h2h.png"},{id:"work-4",title:"泡泡玛特 联名Banner",menuTitle:"POP MART Collab Banner",imageUrl:"./media/popmart.mp4",video:!0,cover:"./media/d0af68e16c32e8c085a35b0527fef78d3546aefc.png"},{id:"work-5",title:"多邻国 · 活动海报",menuTitle:"多邻国 · 活动海报",imageUrl:"./media/25ea09ded43f2162755782bf4c4e23475de4df88.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-6",title:"剪映 · 活动海报",menuTitle:"剪映 · 活动海报",imageUrl:"./media/ea4407e662da0f772aa2734f7b91e4c53be4703e.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-7",title:"瑞幸咖啡 · 活动海报",menuTitle:"瑞幸咖啡 · 活动海报",imageUrl:"./media/eac3648e7f09d62be4053ffa15701c3ab6ccb478.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-8",title:"淘宝 · 活动海报",menuTitle:"淘宝 · 活动海报",imageUrl:"./media/8bce99ad64f6161d072af93141d6623e1751db9c.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-9",title:"卫龙 · 活动海报",menuTitle:"卫龙 · 活动海报",imageUrl:"./media/52faa81db316cd6a737624f1c00d8becae243ba7.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-10",title:"闲鱼 · 活动海报",menuTitle:"闲鱼 · 活动海报",imageUrl:"./media/3cb2ce6772e7861e6da731bcbb5fe4ec40c141e1.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-11",title:"Keep · 活动海报",menuTitle:"Keep · 活动海报",imageUrl:"./media/9e9e251a725f7b05288d4ad121c1bbb4c11b883d.png",video:!1,portrait:!0,aspect:.7692307692307693}],MC={light:5,blur:0,opacity:80,size:100},EC={turns:.2,speed:.95,fade:2.2},Bx="in-play-index-theme";function rx(){try{const o=localStorage.getItem(Bx);if(o)return o}catch{}return matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function TC(){const o=en.useRef(null);o.current||(o.current=MC);const n=en.useRef(null);n.current||(n.current={settings:EC});const[a,s]=en.useState(yC),[u,f]=en.useState(rx);en.useEffect(()=>{const v=matchMedia("(prefers-color-scheme: dark)"),m=()=>f(rx());return v.addEventListener("change",m),window.addEventListener("pageshow",m),window.addEventListener("storage",m),()=>{v.removeEventListener("change",m),window.removeEventListener("pageshow",m),window.removeEventListener("storage",m)}},[]);function d(){const v=u==="dark"?"light":"dark";f(v);try{localStorage.setItem(Bx,v)}catch{}}en.useEffect(()=>{document.documentElement.dataset.theme=u},[u]);const h=ge.jsx("button",{type:"button",className:"gallery-theme","aria-label":u==="dark"?"切换到日间模式":"切换到暗夜模式",title:u==="dark"?"切换到日间模式":"切换到暗夜模式",onClick:d,children:ge.jsxs("svg",{width:"19",height:"19",viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:[ge.jsx("circle",{cx:"10",cy:"10",r:"8",stroke:"currentColor",strokeWidth:"1.4"}),ge.jsx("path",{d:"M10 2a8 8 0 1 0 0 16Z",fill:"currentColor"})]})});return ge.jsxs("main",{className:"hero-shell",children:[!1,a&&ge.jsx(SC,{themeControl:h,appearance:o,entrance:n,items:a.length?a:Ix}),!1]})}EM.createRoot(document.getElementById("root")).render(ge.jsx(en.StrictMode,{children:ge.jsx(TC,{})}));
