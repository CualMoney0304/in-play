(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var fh={exports:{}},fl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y_;function dM(){if(Y_)return fl;Y_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return fl.Fragment=n,fl.jsx=a,fl.jsxs=a,fl}var W_;function hM(){return W_||(W_=1,fh.exports=dM()),fh.exports}var ge=hM(),dh={exports:{}},me={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var j_;function pM(){if(j_)return me;j_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),y=Symbol.iterator;function b(I){return I===null||typeof I!="object"?null:(I=y&&I[y]||I["@@iterator"],typeof I=="function"?I:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function O(I,dt,$){this.props=I,this.context=dt,this.refs=S,this.updater=$||R}O.prototype.isReactComponent={},O.prototype.setState=function(I,dt){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,dt,"setState")},O.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function L(){}L.prototype=O.prototype;function D(I,dt,$){this.props=I,this.context=dt,this.refs=S,this.updater=$||R}var V=D.prototype=new L;V.constructor=D,M(V,O.prototype),V.isPureReactComponent=!0;var B=Array.isArray;function P(){}var q={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function C(I,dt,$){var st=$.ref;return{$$typeof:o,type:I,key:dt,ref:st!==void 0?st:null,props:$}}function X(I,dt){return C(I.type,dt,I.props)}function lt(I){return typeof I=="object"&&I!==null&&I.$$typeof===o}function tt(I){var dt={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function($){return dt[$]})}var _t=/\/+/g;function ut(I,dt){return typeof I=="object"&&I!==null&&I.key!=null?tt(""+I.key):dt.toString(36)}function j(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(P,P):(I.status="pending",I.then(function(dt){I.status==="pending"&&(I.status="fulfilled",I.value=dt)},function(dt){I.status==="pending"&&(I.status="rejected",I.reason=dt)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function at(I,dt,$,st,At){var Ut=typeof I;(Ut==="undefined"||Ut==="boolean")&&(I=null);var Mt=!1;if(I===null)Mt=!0;else switch(Ut){case"bigint":case"string":case"number":Mt=!0;break;case"object":switch(I.$$typeof){case o:case n:Mt=!0;break;case _:return Mt=I._init,at(Mt(I._payload),dt,$,st,At)}}if(Mt)return At=At(I),Mt=st===""?"."+ut(I,0):st,B(At)?($="",Mt!=null&&($=Mt.replace(_t,"$&/")+"/"),at(At,dt,$,"",function(z){return z})):At!=null&&(lt(At)&&(At=X(At,$+(At.key==null||I&&I.key===At.key?"":(""+At.key).replace(_t,"$&/")+"/")+Mt)),dt.push(At)),1;Mt=0;var yt=st===""?".":st+":";if(B(I))for(var qt=0;qt<I.length;qt++)st=I[qt],Ut=yt+ut(st,qt),Mt+=at(st,dt,$,Ut,At);else if(qt=b(I),typeof qt=="function")for(I=qt.call(I),qt=0;!(st=I.next()).done;)st=st.value,Ut=yt+ut(st,qt++),Mt+=at(st,dt,$,Ut,At);else if(Ut==="object"){if(typeof I.then=="function")return at(j(I),dt,$,st,At);throw dt=String(I),Error("Objects are not valid as a React child (found: "+(dt==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":dt)+"). If you meant to render a collection of children, use an array instead.")}return Mt}function Q(I,dt,$){if(I==null)return I;var st=[],At=0;return at(I,st,"","",function(Ut){return dt.call($,Ut,At++)}),st}function St(I){if(I._status===-1){var dt=I._result,$=dt();$.then(function(st){(I._status===0||I._status===-1)&&(I._status=1,I._result=st,$.status===void 0&&($.status="fulfilled",$.value=st))},function(st){(I._status===0||I._status===-1)&&(I._status=2,I._result=st,$.status===void 0&&($.status="rejected",$.reason=st))}),I._status===-1&&(I._status=0,I._result=$)}if(I._status===1)return I._result.default;throw I._result}var Et=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var dt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(dt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)};function Vt(I){var dt=q.T,$={};$.types=dt!==null?dt.types:null,q.T=$;try{var st=I(),At=q.S;At!==null&&At($,st),typeof st=="object"&&st!==null&&typeof st.then=="function"&&st.then(P,Et)}catch(Ut){Et(Ut)}finally{dt!==null&&$.types!==null&&(dt.types=$.types),q.T=dt}}function fe(I){var dt=q.T;if(dt!==null){var $=dt.types;$===null?dt.types=[I]:$.indexOf(I)===-1&&$.push(I)}else Vt(fe.bind(null,I))}var Te={map:Q,forEach:function(I,dt,$){Q(I,function(){dt.apply(this,arguments)},$)},count:function(I){var dt=0;return Q(I,function(){dt++}),dt},toArray:function(I){return Q(I,function(dt){return dt})||[]},only:function(I){if(!lt(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return me.Activity=p,me.Children=Te,me.Component=O,me.Fragment=a,me.Profiler=u,me.PureComponent=D,me.StrictMode=s,me.Suspense=v,me.ViewTransition=x,me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=q,me.__COMPILER_RUNTIME={__proto__:null,c:function(I){return q.H.useMemoCache(I)}},me.addTransitionType=fe,me.cache=function(I){return function(){return I.apply(null,arguments)}},me.cacheSignal=function(){return null},me.cloneElement=function(I,dt,$){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var st=M({},I.props),At=I.key;if(dt!=null)for(Ut in dt.key!==void 0&&(At=""+dt.key),dt)!w.call(dt,Ut)||Ut==="key"||Ut==="__self"||Ut==="__source"||Ut==="ref"&&dt.ref===void 0||(st[Ut]=dt[Ut]);var Ut=arguments.length-2;if(Ut===1)st.children=$;else if(1<Ut){for(var Mt=Array(Ut),yt=0;yt<Ut;yt++)Mt[yt]=arguments[yt+2];st.children=Mt}return C(I.type,At,st)},me.createContext=function(I){return I={$$typeof:d,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:f,_context:I},I},me.createElement=function(I,dt,$){var st,At={},Ut=null;if(dt!=null)for(st in dt.key!==void 0&&(Ut=""+dt.key),dt)w.call(dt,st)&&st!=="key"&&st!=="__self"&&st!=="__source"&&(At[st]=dt[st]);var Mt=arguments.length-2;if(Mt===1)At.children=$;else if(1<Mt){for(var yt=Array(Mt),qt=0;qt<Mt;qt++)yt[qt]=arguments[qt+2];At.children=yt}if(I&&I.defaultProps)for(st in Mt=I.defaultProps,Mt)At[st]===void 0&&(At[st]=Mt[st]);return C(I,Ut,At)},me.createRef=function(){return{current:null}},me.forwardRef=function(I){return{$$typeof:h,render:I}},me.isValidElement=lt,me.lazy=function(I){return{$$typeof:_,_payload:{_status:-1,_result:I},_init:St}},me.memo=function(I,dt){return{$$typeof:m,type:I,compare:dt===void 0?null:dt}},me.startTransition=Vt,me.unstable_useCacheRefresh=function(){return q.H.useCacheRefresh()},me.use=function(I){return q.H.use(I)},me.useActionState=function(I,dt,$){return q.H.useActionState(I,dt,$)},me.useCallback=function(I,dt){return q.H.useCallback(I,dt)},me.useContext=function(I){return q.H.useContext(I)},me.useDebugValue=function(){},me.useDeferredValue=function(I,dt){return q.H.useDeferredValue(I,dt)},me.useEffect=function(I,dt){return q.H.useEffect(I,dt)},me.useEffectEvent=function(I){return q.H.useEffectEvent(I)},me.useId=function(){return q.H.useId()},me.useImperativeHandle=function(I,dt,$){return q.H.useImperativeHandle(I,dt,$)},me.useInsertionEffect=function(I,dt){return q.H.useInsertionEffect(I,dt)},me.useLayoutEffect=function(I,dt){return q.H.useLayoutEffect(I,dt)},me.useMemo=function(I,dt){return q.H.useMemo(I,dt)},me.useOptimistic=function(I,dt){return q.H.useOptimistic(I,dt)},me.useReducer=function(I,dt,$){return q.H.useReducer(I,dt,$)},me.useRef=function(I){return q.H.useRef(I)},me.useState=function(I){return q.H.useState(I)},me.useSyncExternalStore=function(I,dt,$){return q.H.useSyncExternalStore(I,dt,$)},me.useTransition=function(){return q.H.useTransition()},me.version="19.3.1",me}var Z_;function zp(){return Z_||(Z_=1,dh.exports=pM()),dh.exports}var cn=zp(),hh={exports:{}},dl={},ph={exports:{}},mh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K_;function mM(){return K_||(K_=1,(function(o){function n(j,at){var Q=j.length;j.push(at);t:for(;0<Q;){var St=Q-1>>>1,Et=j[St];if(0<u(Et,at))j[St]=at,j[Q]=Et,Q=St;else break t}}function a(j){return j.length===0?null:j[0]}function s(j){if(j.length===0)return null;var at=j[0],Q=j.pop();if(Q!==at){j[0]=Q;t:for(var St=0,Et=j.length,Vt=Et>>>1;St<Vt;){var fe=2*(St+1)-1,Te=j[fe],I=fe+1,dt=j[I];if(0>u(Te,Q))I<Et&&0>u(dt,Te)?(j[St]=dt,j[I]=Q,St=I):(j[St]=Te,j[fe]=Q,St=fe);else if(I<Et&&0>u(dt,Q))j[St]=dt,j[I]=Q,St=I;else break t}}return at}function u(j,at){var Q=j.sortIndex-at.sortIndex;return Q!==0?Q:j.id-at.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var v=[],m=[],_=1,p=null,x=3,y=!1,b=!1,R=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function D(j){for(var at=a(m);at!==null;){if(at.callback===null)s(m);else if(at.startTime<=j)s(m),at.sortIndex=at.expirationTime,n(v,at);else break;at=a(m)}}function V(j){if(R=!1,D(j),!b)if(a(v)!==null)b=!0,B||(B=!0,lt());else{var at=a(m);at!==null&&ut(V,at.startTime-j)}}var B=!1,P=-1,q=5,w=-1;function C(){return M?!0:!(o.unstable_now()-w<q)}function X(){if(M=!1,B){var j=o.unstable_now();w=j;var at=!0;try{t:{b=!1,R&&(R=!1,O(P),P=-1),y=!0;var Q=x;try{e:{for(D(j),p=a(v);p!==null&&!(p.expirationTime>j&&C());){var St=p.callback;if(typeof St=="function"){p.callback=null,x=p.priorityLevel;var Et=St(p.expirationTime<=j);if(j=o.unstable_now(),typeof Et=="function"){p.callback=Et,D(j),at=!0;break e}p===a(v)&&s(v),D(j)}else s(v);p=a(v)}if(p!==null)at=!0;else{var Vt=a(m);Vt!==null&&ut(V,Vt.startTime-j),at=!1}}break t}finally{p=null,x=Q,y=!1}at=void 0}}finally{at?lt():B=!1}}}var lt;if(typeof L=="function")lt=function(){L(X)};else if(typeof MessageChannel<"u"){var tt=new MessageChannel,_t=tt.port2;tt.port1.onmessage=X,lt=function(){_t.postMessage(null)}}else lt=function(){S(X,0)};function ut(j,at){P=S(function(){j(o.unstable_now())},at)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(j){j.callback=null},o.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<j?Math.floor(1e3/j):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(j){switch(x){case 1:case 2:case 3:var at=3;break;default:at=x}var Q=x;x=at;try{return j()}finally{x=Q}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(j,at){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var Q=x;x=j;try{return at()}finally{x=Q}},o.unstable_scheduleCallback=function(j,at,Q){var St=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?St+Q:St):Q=St,j){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=Q+Et,j={id:_++,callback:at,priorityLevel:j,startTime:Q,expirationTime:Et,sortIndex:-1},Q>St?(j.sortIndex=Q,n(m,j),a(v)===null&&j===a(m)&&(R?(O(P),P=-1):R=!0,ut(V,Q-St))):(j.sortIndex=Et,n(v,j),b||y||(b=!0,B||(B=!0,lt()))),j},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(j){var at=x;return function(){var Q=x;x=at;try{return j.apply(this,arguments)}finally{x=Q}}}})(mh)),mh}var Q_;function gM(){return Q_||(Q_=1,ph.exports=mM()),ph.exports}var gh={exports:{}},Xn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var J_;function vM(){if(J_)return Xn;J_=1;var o=zp();function n(_){var p="https://react.dev/errors/"+_;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,p,x){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:y==null?null:y===d?d:""+y,children:_,containerInfo:p,implementation:x}}var v=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,p){if(_==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Xn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Xn.browser=function(_){return{$$typeof:f,_reason:_}},Xn.createPortal=function(_,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(n(299));return h(_,p,null,x)},Xn.flushSync=function(_){var p=v.T,x=s.p;try{if(v.T=null,s.p=2,_)return _()}finally{v.T=p,s.p=x,s.d.f()}},Xn.preconnect=function(_,p){typeof _=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(_,p))},Xn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Xn.preinit=function(_,p){if(typeof _=="string"&&p&&typeof p.as=="string"){var x=p.as,y=m(x,p.crossOrigin),b=typeof p.integrity=="string"?p.integrity:void 0,R=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(_,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:y,integrity:b,fetchPriority:R}):x==="script"&&s.d.X(_,{crossOrigin:y,integrity:b,fetchPriority:R,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Xn.preinitModule=function(_,p){if(typeof _=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=m(p.as,p.crossOrigin);s.d.M(_,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(_)},Xn.preload=function(_,p){if(typeof _=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,y=m(x,p.crossOrigin);s.d.L(_,x,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Xn.preloadModule=function(_,p){if(typeof _=="string")if(p){var x=m(p.as,p.crossOrigin);s.d.m(_,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(_)},Xn.requestFormReset=function(_){s.d.r(_)},Xn.unstable_batchedUpdates=function(_,p){return _(p)},Xn.useFormState=function(_,p,x){return v.H.useFormState(_,p,x)},Xn.useFormStatus=function(){return v.H.useHostTransitionStatus()},Xn.version="19.3.1",Xn}var $_;function _M(){if($_)return gh.exports;$_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),gh.exports=vM(),gh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var t0;function xM(){if(t0)return dl;t0=1;var o=gM(),n=zp(),a=_M();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function d(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function h(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function v(t){if(f(t)!==t)throw Error(s(188))}function m(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return v(l),t;if(c===r)return v(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var g=!1,E=l.child;E;){if(E===i){g=!0,i=l,r=c;break}if(E===r){g=!0,r=l,i=c;break}E=E.sibling}if(!g){for(E=c.child;E;){if(E===i){g=!0,i=c,r=l;break}if(E===r){g=!0,r=c,i=l;break}E=E.sibling}if(!g)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function _(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=_(t),e!==null)return e;t=t.sibling}return null}function p(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&p(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function b(t){var e=[null,null],i=x(t);return i===null||R(e,t,i.child,{foundSelf:!1}),e}function R(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&R(t,e,i.child,r))return!0;i=i.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,O=null;function L(t,e,i){return t===i?!0:t===e?(S=t,!0):!1}function D(t,e,i){return t===i?(O=t,!1):t===e?(O!==null&&(S=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var P=Object.assign,q=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),X=Symbol.for("react.fragment"),lt=Symbol.for("react.strict_mode"),tt=Symbol.for("react.profiler"),_t=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),at=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),St=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Vt=Symbol.for("react.activity"),fe=Symbol.for("react.legacy_hidden"),Te=Symbol.for("react.memo_cache_sentinel"),I=Symbol.for("react.view_transition"),dt=Symbol.for("react.recoverable"),$=Symbol.iterator;function st(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var At=Symbol.for("react.client.reference");function Ut(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===At?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case X:return"Fragment";case tt:return"Profiler";case lt:return"StrictMode";case at:return"Suspense";case Q:return"SuspenseList";case Vt:return"Activity";case I:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ut:return t.displayName||"Context";case _t:return(t._context.displayName||"Context")+".Consumer";case j:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case St:return e=t.displayName||null,e!==null?e:Ut(t.type)||"Memo";case Et:e=t._payload,t=t._init;try{return Ut(t(e))}catch{}}return null}var Mt=Array.isArray,yt=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z={pending:!1,data:null,method:null,action:null},Ge=[],se=-1;function $t(t){return{current:t}}function W(t){0>se||(t.current=Ge[se],Ge[se]=null,se--)}function oe(t,e){se++,Ge[se]=t.current,t.current=e}var Ht=$t(null),de=$t(null),Be=$t(null),We=$t(null);function U(t,e){switch(oe(Be,e),oe(de,t),oe(Ht,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?e_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=e_(e),t=n_(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}W(Ht),oe(Ht,t)}function T(){W(Ht),W(de),W(Be)}function nt(t){var e=t.memoizedState;e!==null&&(Xs._currentValue=e.memoizedState,oe(We,t)),e=Ht.current;var i=n_(e,t.type);e!==i&&(oe(de,t),oe(Ht,i))}function mt(t){de.current===t&&(W(Ht),W(de)),We.current===t&&(W(We),Xs._currentValue=z)}var xt,pt;function Yt(t){if(xt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);xt=e&&e[1]||"",pt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+xt+t+pt}var Dt=!1;function Zt(t,e){if(!t||Dt)return"";Dt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(It){var k=It}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(It){k=It}vt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(It){k=It}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(It){if(It&&k&&typeof It.stack=="string")return[It.stack,k.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],E=c[1];if(g&&E){var N=g.split(`
`),K=E.split(`
`);for(l=r=0;r<N.length&&!N[r].includes("DetermineComponentFrameRoot");)r++;for(;l<K.length&&!K[l].includes("DetermineComponentFrameRoot");)l++;if(r===N.length||l===K.length)for(r=N.length-1,l=K.length-1;1<=r&&0<=l&&N[r]!==K[l];)l--;for(;1<=r&&0<=l;r--,l--)if(N[r]!==K[l]){if(r!==1||l!==1)do if(r--,l--,0>l||N[r]!==K[l]){var ot=`
`+N[r].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=r&&0<=l);break}}}finally{Dt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Yt(i):""}function te(t,e){switch(t.tag){case 26:case 27:case 5:return Yt(t.type);case 16:return Yt("Lazy");case 13:return t.child!==e&&e!==null?Yt("Suspense Fallback"):Yt("Suspense");case 19:return Yt("SuspenseList");case 0:case 15:return Zt(t.type,!1);case 11:return Zt(t.type.render,!1);case 1:return Zt(t.type,!0);case 31:return Yt("Activity");case 30:return Yt("ViewTransition");default:return""}}function Tt(t){try{var e="",i=null;do e+=te(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ot=Object.prototype.hasOwnProperty,ae=o.unstable_scheduleCallback,Kt=o.unstable_cancelCallback,Pt=o.unstable_shouldYield,pe=o.unstable_requestPaint,G=o.unstable_now,wt=o.unstable_getCurrentPriorityLevel,Ct=o.unstable_ImmediatePriority,Gt=o.unstable_UserBlockingPriority,bt=o.unstable_NormalPriority,ft=o.unstable_LowPriority,Xt=o.unstable_IdlePriority,he=o.log,kt=o.unstable_setDisableYieldValue,ye=null,Pe=null;function dn(t){if(typeof he=="function"&&kt(t),Pe&&typeof Pe.setStrictMode=="function")try{Pe.setStrictMode(ye,t)}catch{}}var yn=Math.clz32?Math.clz32:zi,Mi=Math.log,Er=Math.LN2;function zi(t){return t>>>=0,t===0?32:31-(Mi(t)/Er|0)|0}var Ii=256,ni=262144,Bi=4194304;function Wn(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ht(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=Wn(r):(g&=E,g!==0?l=Wn(g):i||(i=E&~t,i!==0&&(l=Wn(i))))):(E=r&~c,E!==0?l=Wn(E):g!==0?l=Wn(g):i||(i=r&~t,i!==0&&(l=Wn(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Bt(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Qt(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-yn(i),l=1<<r;e|=t[r],i&=~l}return e}function ue(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function on(){var t=Bi;return Bi<<=1,(Bi&62914560)===0&&(Bi=4194304),t}function De(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function Re(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function be(t,e,i,r,l,c){var g=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,N=t.expirationTimes,K=t.hiddenUpdates;for(i=g&~i;0<i;){var ot=31-yn(i),vt=1<<ot;E[ot]=0,N[ot]=-1;var k=K[ot];if(k!==null)for(K[ot]=null,ot=0;ot<k.length;ot++){var it=k[ot];it!==null&&(it.lane&=-536870913)}i&=~vt}r!==0&&A(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~e))}function A(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-yn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function F(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-yn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function J(t,e){var i=e&-e;return i=(i&42)!==0?1:rt(i),(i&(t.suspendedLanes|e))!==0?0:i}function rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Y(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Rt(){var t=qt.p;return t!==0?t:(t=window.event,t===void 0?32:F_(t.type))}function zt(t,e){var i=qt.p;try{return qt.p=t,e()}finally{qt.p=i}}var Lt=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Lt,Wt="__reactProps$"+Lt,ne="__reactContainer$"+Lt,ie="__reactEvents$"+Lt,Me="__reactListeners$"+Lt,Ve="__reactHandles$"+Lt,Ze="__reactResources$"+Lt,Fe="__reactMarker$"+Lt,ze="__reactLoad$"+Lt;function ee(t){delete t[Nt],delete t[Wt],delete t[Me],delete t[Ve]}function Ie(t){var e;if(e=t[Nt])return e;for(var i=t.parentNode;i;){if(e=i[ne]||i[Nt]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=x_(t);t!==null;){if(i=t[Nt])return i;t=x_(t)}return e}t=i,i=t.parentNode}return null}function ve(t){if(t=t[Nt]||t[ne]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function pn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function ke(t){var e=t[Ze];return e||(e=t[Ze]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function le(t){t[Fe]=!0}function rn(t){t[ze]=void 0}var Ke=new Set,mn={};function vn(t,e){tn(t,e),tn(t+"Capture",e)}function tn(t,e){for(mn[t]=e,t=0;t<e.length;t++)Ke.add(e[t])}var Cn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ei={},wn={};function Vc(t){return Ot.call(wn,t)?!0:Ot.call(Ei,t)?!1:Cn.test(t)?wn[t]=!0:(Ei[t]=!0,!1)}var Ue=!1;function Ol(){var t=Ue;return Ue=!1,t}function ss(t,e,i){if(Vc(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function Tr(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function Ti(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function jn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pl(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function zl(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(g){i=""+g,c.call(this,g)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(g){i=""+g},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function yo(t){if(!t._valueTracker){var e=Pl(t)?"checked":"value";t._valueTracker=zl(t,e,""+t[e])}}function Mo(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Pl(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var Il=/[\n"\\]/g;function Zn(t){return t.replace(Il,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function os(t,e,i,r,l,c,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),e!=null?g==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+jn(e)):t.value!==""+jn(e)&&(t.value=""+jn(e)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),e!=null?g==="number"&&t.value==e?br(t,jn(t.value)):br(t,jn(e)):i!=null?br(t,jn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+jn(E):t.removeAttribute("name")}function ls(t,e,i,r,l,c,g,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){yo(t);return}i=i!=null?""+jn(i):"",e=e!=null?""+jn(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),yo(t)}function br(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Fa(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+jn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Bl(t,e,i){if(e!=null&&(e=""+jn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+jn(i):""}function Fl(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(Mt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=jn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),yo(t)}function Ha(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var Gc=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Hl(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||Gc.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Vl(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ue=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Hl(t,l,r),Ue=!0)}else for(var c in e)e.hasOwnProperty(c)&&Hl(t,c,e[c])}function Xc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Px=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gl(t){return zx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Qi(){}var kc=null;function qc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var us=null,cs=null;function Zp(t){var e=ve(t);if(e&&(t=e.stateNode)){var i=t[Wt]||null;t:switch(t=e.stateNode,e.type){case"input":if(os(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+Zn(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Wt]||null;if(!l)throw Error(s(90));os(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Mo(r)}break t;case"textarea":Bl(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&Fa(t,!!i.multiple,e,!1)}}}var Yc=!1;function Kp(t,e,i){if(Yc)return t(e,i);Yc=!0;try{var r=t(e);return r}finally{if(Yc=!1,(us!==null||cs!==null)&&(Gu(),us&&(e=us,t=cs,cs=us=null,Zp(e),t)))for(e=0;e<t.length;e++)Zp(t[e])}}function Eo(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Wt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wc=!1;if(ha)try{var To={};Object.defineProperty(To,"passive",{get:function(){Wc=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{Wc=!1}var Va=null,jc=null,Xl=null;function Qp(){if(Xl)return Xl;var t,e=jc,i=e.length,r,l="value"in Va?Va.value:Va.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var g=i-t;for(r=1;r<=g&&e[i-r]===l[c-r];r++);return Xl=l.slice(t,1<r?1-r:void 0)}function kl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ql(){return!0}function Jp(){return!1}function Kn(t){function e(i,r,l,c,g){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?ql:Jp,this.isPropagationStopped=Jp,this}return P(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=ql)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=ql)},persist:function(){},isPersistent:ql}),e}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yl=Kn(Ga),bo=P({},Ga,{view:0,detail:0}),Ix=Kn(bo),Zc,Kc,Ao,Wl=P({},bo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ao&&(Ao&&t.type==="mousemove"?(Zc=t.screenX-Ao.screenX,Kc=t.screenY-Ao.screenY):Kc=Zc=0,Ao=t),Zc)},movementY:function(t){return"movementY"in t?t.movementY:Kc}}),$p=Kn(Wl),Bx=P({},Wl,{dataTransfer:0}),Fx=Kn(Bx),Hx=P({},bo,{relatedTarget:0}),Qc=Kn(Hx),Vx=P({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),Gx=Kn(Vx),Xx=P({},Ga,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),kx=Kn(Xx),qx=P({},Ga,{data:0}),tm=Kn(qx),Yx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=jx[t])?!!e[t]:!1}function Jc(){return Zx}var Kx=P({},bo,{key:function(t){if(t.key){var e=Yx[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=kl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Wx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jc,charCode:function(t){return t.type==="keypress"?kl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?kl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Qx=Kn(Kx),Jx=P({},Wl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),em=Kn(Jx),$x=P({},Ga,{submitter:0}),tS=Kn($x),eS=P({},bo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jc}),nS=Kn(eS),iS=P({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),aS=Kn(iS),rS=P({},Wl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),sS=Kn(rS),oS=P({},Ga,{newState:0,oldState:0,source:0}),lS=Kn(oS),uS=[9,13,27,32],$c=ha&&"CompositionEvent"in window,Ro=null;ha&&"documentMode"in document&&(Ro=document.documentMode);var cS=ha&&"TextEvent"in window&&!Ro,nm=ha&&(!$c||Ro&&8<Ro&&11>=Ro),im=" ",am=!1;function rm(t,e){switch(t){case"keyup":return uS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var fs=!1;function fS(t,e){switch(t){case"compositionend":return sm(e);case"keypress":return e.which!==32?null:(am=!0,im);case"textInput":return t=e.data,t===im&&am?null:t;default:return null}}function dS(t,e){if(fs)return t==="compositionend"||!$c&&rm(t,e)?(t=Qp(),Xl=jc=Va=null,fs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return nm&&e.locale!=="ko"?null:e.data;default:return null}}var hS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function om(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!hS[t.type]:e==="textarea"}function lm(t,e,i,r){us?cs?cs.push(r):cs=[r]:us=r,e=ju(e,"onChange"),0<e.length&&(i=new Yl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var Co=null,wo=null;function pS(t){Zv(t,0)}function jl(t){var e=pn(t);if(Mo(e))return t}function um(t,e){if(t==="change")return e}var cm=!1;if(ha){var tf;if(ha){var ef="oninput"in document;if(!ef){var fm=document.createElement("div");fm.setAttribute("oninput","return;"),ef=typeof fm.oninput=="function"}tf=ef}else tf=!1;cm=tf&&(!document.documentMode||9<document.documentMode)}function dm(){Co&&(Co.detachEvent("onpropertychange",hm),wo=Co=null)}function hm(t){if(t.propertyName==="value"&&jl(wo)){var e=[];lm(e,wo,t,qc(t)),Kp(pS,e)}}function mS(t,e,i){t==="focusin"?(dm(),Co=e,wo=i,Co.attachEvent("onpropertychange",hm)):t==="focusout"&&dm()}function gS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return jl(wo)}function vS(t,e){if(t==="click")return jl(e)}function _S(t,e){if(t==="input"||t==="change")return jl(e)}function xS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ci=typeof Object.is=="function"?Object.is:xS;function Do(t,e){if(ci(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Ot.call(e,l)||!ci(t[l],e[l]))return!1}return!0}function nf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function pm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function mm(t,e){var i=pm(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=pm(i)}}function gm(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?gm(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function vm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=nf(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=nf(t.document)}return e}function af(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var SS=ha&&"documentMode"in document&&11>=document.documentMode,ds=null,rf=null,Uo=null,sf=!1;function _m(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;sf||ds==null||ds!==nf(r)||(r=ds,"selectionStart"in r&&af(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Uo&&Do(Uo,r)||(Uo=r,r=ju(rf,"onSelect"),0<r.length&&(e=new Yl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=ds)))}function Ar(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var hs={animationend:Ar("Animation","AnimationEnd"),animationiteration:Ar("Animation","AnimationIteration"),animationstart:Ar("Animation","AnimationStart"),transitionrun:Ar("Transition","TransitionRun"),transitionstart:Ar("Transition","TransitionStart"),transitioncancel:Ar("Transition","TransitionCancel"),transitionend:Ar("Transition","TransitionEnd")},of={},xm={};ha&&(xm=document.createElement("div").style,"AnimationEvent"in window||(delete hs.animationend.animation,delete hs.animationiteration.animation,delete hs.animationstart.animation),"TransitionEvent"in window||delete hs.transitionend.transition);function Rr(t){if(of[t])return of[t];if(!hs[t])return t;var e=hs[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in xm)return of[t]=e[i];return t}var Sm=Rr("animationend"),ym=Rr("animationiteration"),Mm=Rr("animationstart"),yS=Rr("transitionrun"),MS=Rr("transitionstart"),ES=Rr("transitioncancel"),Em=Rr("transitionend"),Tm=new Map,lf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");lf.push("scrollEnd");function Fi(t,e){Tm.set(t,e),vn(e,[t])}var TS=0;function pa(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Xi.identifierPrefix;var i=TS++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function bm(t){if(t==null||typeof t=="string")return t;var e=null,i=Ls;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function ma(t,e){return t=bm(t),e=bm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Zl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},bi=[],ps=0,uf=0;function Kl(){for(var t=ps,e=uf=ps=0;e<t;){var i=bi[e];bi[e++]=null;var r=bi[e];bi[e++]=null;var l=bi[e];bi[e++]=null;var c=bi[e];if(bi[e++]=null,r!==null&&l!==null){var g=r.pending;g===null?l.next=l:(l.next=g.next,g.next=l),r.pending=l}c!==0&&Am(i,l,c)}}function Ql(t,e,i,r){bi[ps++]=t,bi[ps++]=e,bi[ps++]=i,bi[ps++]=r,uf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function cf(t,e,i,r){return Ql(t,e,i,r),Jl(t)}function Cr(t,e){return Ql(t,null,null,e),Jl(t)}function Am(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-yn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function Jl(t){if(50<$o)throw $o=0,Vu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ms={};function bS(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(t,e,i,r){return new bS(t,e,i,r)}function ff(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ga(t,e){var i=t.alternate;return i===null?(i=ii(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Rm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function $l(t,e,i,r,l,c){var g=0;if(r=t,typeof r=="function")ff(r)&&(g=1);else if(typeof r=="string")g=$y(t,i,Ht.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Vt:return t=ii(31,i,e,l),t.elementType=Vt,t.lanes=c,t;case X:return wr(i.children,l,c,e);case lt:g=8,l|=24;break;case tt:return t=ii(12,i,e,l|2),t.elementType=tt,t.lanes=c,t;case at:return t=ii(13,i,e,l),t.elementType=at,t.lanes=c,t;case Q:return t=ii(19,i,e,l),t.elementType=Q,t.lanes=c,t;case fe:case I:return t=l|32,t=ii(30,i,e,t),t.elementType=I,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ut:g=10;break t;case _t:g=9;break t;case j:g=11;break t;case St:g=14;break t;case Et:g=16,r=null;break t}g=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=ii(g,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function wr(t,e,i,r){return t=ii(7,t,r,e),t.lanes=i,t}function df(t,e,i){return t=ii(6,t,null,e),t.lanes=i,t}function Cm(t){var e=ii(18,null,null,0);return e.stateNode=t,e}function hf(t,e,i){return e=ii(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var wm=new WeakMap;function Ai(t,e){if(typeof t=="object"&&t!==null){var i=wm.get(t);return i!==void 0?i:(e={value:t,source:e,stack:Tt(e)},wm.set(t,e),e)}return{value:t,source:e,stack:Tt(e)}}var gs=[],vs=0,tu=null,No=0,Ri=[],Ci=0,Xa=null,Ji=1,$i="";function va(t,e){gs[vs++]=No,gs[vs++]=tu,tu=t,No=e}function Dm(t,e,i){Ri[Ci++]=Ji,Ri[Ci++]=$i,Ri[Ci++]=Xa,Xa=t;var r=Ji;t=$i;var l=32-yn(r)-1;r&=~(1<<l),i+=1;var c=32-yn(e)+l;if(30<c){var g=l-l%5;c=(r&(1<<g)-1).toString(32),r>>=g,l-=g,Ji=1<<32-yn(e)+l|i<<l|r,$i=c+t}else Ji=1<<c|i<<l|r,$i=t}function eu(t){t.return!==null&&(va(t,1),Dm(t,1,0))}function pf(t){for(;t===tu;)tu=gs[--vs],gs[vs]=null,No=gs[--vs],gs[vs]=null;for(;t===Xa;)Xa=Ri[--Ci],Ri[Ci]=null,$i=Ri[--Ci],Ri[Ci]=null,Ji=Ri[--Ci],Ri[Ci]=null}function Um(t,e){Ri[Ci++]=Ji,Ri[Ci++]=$i,Ri[Ci++]=Xa,Ji=e.id,$i=e.overflow,Xa=t}var Ln=null,ln=null,Ae=!1,ka=null,wi=!1,mf=Error(s(519));function qa(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Lo(Ai(e,t)),mf}function Nm(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Nt]=t,e[Wt]=r,i){case"dialog":we("cancel",e),we("close",e);break;case"iframe":case"object":case"embed":we("load",e);break;case"video":case"audio":for(i=0;i<el.length;i++)we(el[i],e);break;case"source":we("error",e);break;case"img":case"image":case"link":we("error",e),we("load",e);break;case"details":we("toggle",e);break;case"input":we("invalid",e),ls(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":we("invalid",e);break;case"textarea":we("invalid",e),Fl(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||$v(e.textContent,i)?(r.popover!=null&&(we("beforetoggle",e),we("toggle",e)),r.onScroll!=null&&we("scroll",e),r.onScrollEnd!=null&&we("scrollend",e),r.onClick!=null&&(e.onclick=Qi),e=!0):e=!1,e||qa(t,!0)}function nu(t){for(Ln=t.return;Ln;)switch(Ln.tag){case 5:case 31:case 13:wi=!1;return;case 27:case 3:wi=!0;return;default:Ln=Ln.return}}function _s(t){if(t!==Ln)return!1;if(!Ae)return nu(t),Ae=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||qd(t.type,t.memoizedProps)),i=!i),i&&ln&&qa(t),nu(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));ln=__(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));ln=__(t)}else e===27?(e=ln,or(t.type)?(t=th,th=null,ln=t):ln=e):ln=Ln?Ui(t.stateNode.nextSibling):null;return!0}function Dr(){ln=Ln=null,Ae=!1}function gf(){var t=ka;return t!==null&&(si===null?si=t:si.push.apply(si,t),ka=null),t}function Lo(t){ka===null?ka=[t]:ka.push(t)}var vf=$t(null),Ur=null,_a=null;function Ya(t,e,i){oe(vf,e._currentValue),e._currentValue=i}function xa(t){t._currentValue=vf.current,W(vf)}function iu(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function _f(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var N=0;N<e.length;N++)if(E.context===e[N]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),iu(c.return,i,t),r||(g=null);break t}c=E.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(s(341));g.lanes|=i,c=g.alternate,c!==null&&(c.lanes|=i),iu(g,i,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,g=l.alternate,g!==null&&(g.lanes|=i),iu(l.return,i,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Nr(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var E=l.type;ci(l.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(l===We.current){if(g=l.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Xs):t=[Xs])}l=l.return}return t!==null&&_f(e,t,i,r),e.flags|=262144,t!==null}function au(t){for(t=t.firstContext;t!==null;){if(!ci(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Lr(t){Ur=t,_a=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Bn(t){return Lm(Ur,t)}function ru(t,e){return Ur===null&&Lr(t),Lm(t,e)}function Lm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},_a===null){if(t===null)throw Error(s(308));_a=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else _a=_a.next=e;return i}var AS=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},RS=o.unstable_scheduleCallback,CS=o.unstable_NormalPriority,Mn={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function xf(){return{controller:new AS,data:new Map,refCount:0}}function Oo(t){t.refCount--,t.refCount===0&&RS(CS,function(){t.controller.abort()})}function Om(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var Po=null;function wS(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var zo=null,Sf=0,Or=0,xs=null;function DS(t,e){if(zo===null){var i=zo=[];Sf=0,Or=zd(),xs={status:"pending",value:void 0,then:function(r){i.push(r)}}}return Sf++,e.then(Pm,Pm),e}function Pm(){if(--Sf===0&&(Po=null,zo!==null)){xs!==null&&(xs.status="fulfilled");var t=zo;zo=null,Or=0,xs=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function US(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var zm=yt.S;yt.S=function(t,e){if(Cv=G(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&DS(t,e),Po!==null)for(var i=Is;i!==null;)Om(i,Po),i=i.next;if(i=t.types,i!==null){for(var r=Is;r!==null;)Om(r,i),r=r.next;if(Or!==0){r=Po,r===null&&(r=Po=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}zm!==null&&zm(t,e)};var Pr=$t(null);function yf(){var t=Pr.current;return t!==null?t:sn.pooledCache}function su(t,e){e===null?oe(Pr,Pr.current):oe(Pr,e.pool)}function Im(){var t=yf();return t===null?null:{parent:Mn._currentValue,pool:t}}var Ss=Error(s(460)),Mf=Error(s(474)),ou=Error(s(542)),lu={then:function(){}};function Bm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Fm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Qi,Qi),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Vm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Qi,Qi);else{if(t=sn,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Vm(t),t}throw Ir=e,Ss}}function zr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Ir=i,Ss):i}}var Ir=null;function Hm(){if(Ir===null)throw Error(s(459));var t=Ir;return Ir=null,t}function Vm(t){if(t===Ss||t===ou)throw Error(s(483))}var ys=null,Io=0;function uu(t){var e=Io;return Io+=1,ys===null&&(ys=[]),Fm(ys,t,e)}function Wa(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function cu(t,e){throw e.$$typeof===q?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Gm(t){function e(Z,H){if(t){var et=Z.deletions;et===null?(Z.deletions=[H],Z.flags|=16):et.push(H)}}function i(Z,H){if(!t)return null;for(;H!==null;)e(Z,H),H=H.sibling;return null}function r(Z){for(var H=new Map;Z!==null;)Z.key===null?H.set(Z.index,Z):H.set(Z.key,Z),Z=Z.sibling;return H}function l(Z,H){return Z=ga(Z,H),Z.index=0,Z.sibling=null,Z}function c(Z,H,et){return Z.index=et,t?(et=Z.alternate,et!==null?(et=et.index,et<H?(Z.flags|=2,H):et):(Z.flags|=134217730,H)):(Z.flags|=1048576,H)}function g(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function E(Z,H,et,gt){return H===null||H.tag!==6?(H=df(et,Z.mode,gt),H.return=Z,H):(H=l(H,et),H.return=Z,H)}function N(Z,H,et,gt){var jt=et.type;return jt===X?(Z=ot(Z,H,et.props.children,gt,et.key),Wa(Z,et),Z):H!==null&&(H.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===Et&&zr(jt)===H.type)?(H=l(H,et.props),Wa(H,et),H.return=Z,H):(H=$l(et.type,et.key,et.props,null,Z.mode,gt),Wa(H,et),H.return=Z,H)}function K(Z,H,et,gt){return H===null||H.tag!==4||H.stateNode.containerInfo!==et.containerInfo||H.stateNode.implementation!==et.implementation?(H=hf(et,Z.mode,gt),H.return=Z,H):(H=l(H,et.children||[]),H.return=Z,H)}function ot(Z,H,et,gt,jt){return H===null||H.tag!==7?(H=wr(et,Z.mode,gt,jt),H.return=Z,H):(H=l(H,et),H.return=Z,H)}function vt(Z,H,et){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=df(""+H,Z.mode,et),H.return=Z,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case w:return et=$l(H.type,H.key,H.props,null,Z.mode,et),Wa(et,H),et.return=Z,et;case C:return H=hf(H,Z.mode,et),H.return=Z,H;case Et:return H=zr(H),vt(Z,H,et)}if(Mt(H)||st(H))return H=wr(H,Z.mode,et,null),H.return=Z,H;if(typeof H.then=="function")return vt(Z,uu(H),et);if(H.$$typeof===ut)return vt(Z,ru(Z,H),et);cu(Z,H)}return null}function k(Z,H,et,gt){var jt=H!==null?H.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return jt!==null?null:E(Z,H,""+et,gt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case w:return et.key===jt?N(Z,H,et,gt):null;case C:return et.key===jt?K(Z,H,et,gt):null;case Et:return et=zr(et),k(Z,H,et,gt)}if(Mt(et)||st(et))return jt!==null?null:ot(Z,H,et,gt,null);if(typeof et.then=="function")return k(Z,H,uu(et),gt);if(et.$$typeof===ut)return k(Z,H,ru(Z,et),gt);cu(Z,et)}return null}function it(Z,H,et,gt,jt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return Z=Z.get(et)||null,E(H,Z,""+gt,jt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case w:return Z=Z.get(gt.key===null?et:gt.key)||null,N(H,Z,gt,jt);case C:return Z=Z.get(gt.key===null?et:gt.key)||null,K(H,Z,gt,jt);case Et:return gt=zr(gt),it(Z,H,et,gt,jt)}if(Mt(gt)||st(gt))return Z=Z.get(et)||null,ot(H,Z,gt,jt,null);if(typeof gt.then=="function")return it(Z,H,et,uu(gt),jt);if(gt.$$typeof===ut)return it(Z,H,et,ru(H,gt),jt);cu(H,gt)}return null}function It(Z,H,et,gt){for(var jt=null,Le=null,re=H,ce=H=0,bn=null;re!==null&&ce<et.length;ce++){re.index>ce?(bn=re,re=null):bn=re.sibling;var He=k(Z,re,et[ce],gt);if(He===null){re===null&&(re=bn);break}t&&re&&He.alternate===null&&e(Z,re),H=c(He,H,ce),Le===null?jt=He:Le.sibling=He,Le=He,re=bn}if(ce===et.length)return i(Z,re),Ae&&va(Z,ce),jt;if(re===null){for(;ce<et.length;ce++)re=vt(Z,et[ce],gt),re!==null&&(H=c(re,H,ce),Le===null?jt=re:Le.sibling=re,Le=re);return Ae&&va(Z,ce),jt}for(re=r(re);ce<et.length;ce++)bn=it(re,Z,ce,et[ce],gt),bn!==null&&(t&&(He=bn.alternate,He!==null&&re.delete(He.key===null?ce:He.key)),H=c(bn,H,ce),Le===null?jt=bn:Le.sibling=bn,Le=bn);return t&&re.forEach(function(dr){return e(Z,dr)}),Ae&&va(Z,ce),jt}function Jt(Z,H,et,gt){if(et==null)throw Error(s(151));for(var jt=null,Le=null,re=H,ce=H=0,bn=null,He=et.next();re!==null&&!He.done;ce++,He=et.next()){re.index>ce?(bn=re,re=null):bn=re.sibling;var dr=k(Z,re,He.value,gt);if(dr===null){re===null&&(re=bn);break}t&&re&&dr.alternate===null&&e(Z,re),H=c(dr,H,ce),Le===null?jt=dr:Le.sibling=dr,Le=dr,re=bn}if(He.done)return i(Z,re),Ae&&va(Z,ce),jt;if(re===null){for(;!He.done;ce++,He=et.next())He=vt(Z,He.value,gt),He!==null&&(H=c(He,H,ce),Le===null?jt=He:Le.sibling=He,Le=He);return Ae&&va(Z,ce),jt}for(re=r(re);!He.done;ce++,He=et.next())He=it(re,Z,ce,He.value,gt),He!==null&&(t&&(bn=He.alternate,bn!==null&&re.delete(bn.key===null?ce:bn.key)),H=c(He,H,ce),Le===null?jt=He:Le.sibling=He,Le=He);return t&&re.forEach(function(fM){return e(Z,fM)}),Ae&&va(Z,ce),jt}function xe(Z,H,et,gt){if(typeof et=="object"&&et!==null&&et.type===X&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case w:t:{for(var jt=et.key;H!==null;){if(H.key===jt){if(jt=et.type,jt===X){if(H.tag===7){i(Z,H.sibling),gt=l(H,et.props.children),Wa(gt,et),gt.return=Z,Z=gt;break t}}else if(H.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===Et&&zr(jt)===H.type){i(Z,H.sibling),gt=l(H,et.props),Wa(gt,et),gt.return=Z,Z=gt;break t}i(Z,H);break}else e(Z,H);H=H.sibling}et.type===X?(gt=wr(et.props.children,Z.mode,gt,et.key),Wa(gt,et),gt.return=Z,Z=gt):(gt=$l(et.type,et.key,et.props,null,Z.mode,gt),Wa(gt,et),gt.return=Z,Z=gt)}return g(Z);case C:t:{for(jt=et.key;H!==null;){if(H.key===jt)if(H.tag===4&&H.stateNode.containerInfo===et.containerInfo&&H.stateNode.implementation===et.implementation){i(Z,H.sibling),gt=l(H,et.children||[]),gt.return=Z,Z=gt;break t}else{i(Z,H);break}else e(Z,H);H=H.sibling}gt=hf(et,Z.mode,gt),gt.return=Z,Z=gt}return g(Z);case Et:return et=zr(et),xe(Z,H,et,gt)}if(Mt(et))return It(Z,H,et,gt);if(st(et)){if(jt=st(et),typeof jt!="function")throw Error(s(150));return et=jt.call(et),Jt(Z,H,et,gt)}if(typeof et.then=="function")return xe(Z,H,uu(et),gt);if(et.$$typeof===ut)return xe(Z,H,ru(Z,et),gt);cu(Z,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,H!==null&&H.tag===6?(i(Z,H.sibling),gt=l(H,et),gt.return=Z,Z=gt):(i(Z,H),gt=df(et,Z.mode,gt),gt.return=Z,Z=gt),g(Z)):i(Z,H)}return function(Z,H,et,gt){try{Io=0;var jt=xe(Z,H,et,gt);return ys=null,jt}catch(re){if(re===Ss||re===ou)throw re;var Le=ii(29,re,null,Z.mode);return Le.lanes=gt,Le.return=Z,Le}finally{}}}var Br=Gm(!0),Xm=Gm(!1),ja=!1;function Ef(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Tf(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ka(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(qe&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=Jl(t),Am(t,null,i),e}return Ql(t,r,e,i),Jl(t)}function Bo(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,F(t,i)}}function bf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var g={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var Af=!1;function Fo(){if(Af){var t=xs;if(t!==null)throw t}}function Ho(t,e,i,r){Af=!1;var l=t.updateQueue;ja=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var N=E,K=N.next;N.next=null,g===null?c=K:g.next=K,g=N;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,E=ot.lastBaseUpdate,E!==g&&(E===null?ot.firstBaseUpdate=K:E.next=K,ot.lastBaseUpdate=N))}if(c!==null){var vt=l.baseState;g=0,ot=K=N=null,E=c;do{var k=E.lane&-536870913,it=k!==E.lane;if(it?(Ne&k)===k:(r&k)===k){k!==0&&k===Or&&(Af=!0),ot!==null&&(ot=ot.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var It=t,Jt=E;k=e;var xe=i;switch(Jt.tag){case 1:if(It=Jt.payload,typeof It=="function"){vt=It.call(xe,vt,k);break t}vt=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Jt.payload,k=typeof It=="function"?It.call(xe,vt,k):It,k==null)break t;vt=P({},vt,k);break t;case 2:ja=!0}}k=E.callback,k!==null&&(t.flags|=64,it&&(t.flags|=8192),it=l.callbacks,it===null?l.callbacks=[k]:it.push(k))}else it={lane:k,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ot===null?(K=ot=it,N=vt):ot=ot.next=it,g|=k;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;it=E,E=it.next,it.next=null,l.lastBaseUpdate=it,l.shared.pending=null}}while(!0);ot===null&&(N=vt),l.baseState=N,l.firstBaseUpdate=K,l.lastBaseUpdate=ot,c===null&&(l.shared.lanes=0),ir|=g,t.lanes=g,t.memoizedState=vt}}function km(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function qm(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)km(i[t],e)}var Qa=$t(null),fu=$t(0);function Ym(t,e){t=Ta,oe(fu,t),oe(Qa,e),Ta=t|e.baseLanes}function Rf(){oe(fu,Ta),oe(Qa,Qa.current)}function Cf(){Ta=fu.current,W(Qa),W(fu)}var Fn=$t(null),kn=null;function Ja(t){var e=t.alternate;oe(Hn,Hn.current&1),oe(Fn,t),kn===null&&(e===null||Qa.current!==null||e.memoizedState!==null)&&(kn=t)}function wf(t){oe(Hn,Hn.current),oe(Fn,t),kn===null&&(kn=t)}function Wm(t){t.tag===22?(oe(Hn,Hn.current),oe(Fn,t),kn===null&&(kn=t)):$a()}function $a(){oe(Hn,Hn.current),oe(Fn,Fn.current)}function fi(t){W(Fn),kn===t&&(kn=null),W(Hn)}var Hn=$t(0);function Vo(t,e){oe(Fn,Fn.current),oe(Hn,e)}function Df(t){W(Hn),W(Fn),kn===t&&(kn=null)}function du(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Jd(i)||$d(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Sa=0,_e=null,en=null,En=null,hu=!1,Ms=!1,Fr=!1,pu=0,Go=0,Es=null,NS=0;function _n(){throw Error(s(321))}function Uf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!ci(t[i],e[i]))return!1;return!0}function Nf(t,e,i,r,l,c){return Sa=c,_e=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,yt.H=t===null||t.memoizedState===null?Dg:Ug,Fr=!1,c=i(r,l),Fr=!1,Ms&&(c=Zm(e,i,r,l)),jm(t),c}function jm(t){yt.H=yu;var e=en!==null&&en.next!==null;if(Sa=0,En=en=_e=null,hu=!1,Go=0,Es=null,e)throw Error(s(300));t===null||Tn||(t=t.dependencies,t!==null&&au(t)&&(Tn=!0))}function Zm(t,e,i,r){_e=t;var l=0;do{if(Ms&&(Es=null),Go=0,Ms=!1,25<=l)throw Error(s(301));if(l+=1,En=en=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}yt.H=HS,c=e(i,r)}while(Ms);return c}function LS(){var t=yt.H,e=t.useState()[0];return e=typeof e.then=="function"?Xo(e):e,t=t.useState()[0],(en!==null?en.memoizedState:null)!==t&&(_e.flags|=1024),e}function Lf(){var t=pu!==0;return pu=0,t}function Of(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function Pf(t){if(hu){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}hu=!1}Sa=0,En=en=_e=null,Ms=!1,Go=pu=0,Es=null}function Qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return En===null?_e.memoizedState=En=t:En=En.next=t,En}function Sn(){if(en===null){var t=_e.alternate;t=t!==null?t.memoizedState:null}else t=en.next;var e=En===null?_e.memoizedState:En.next;if(e!==null)En=e,en=t;else{if(t===null)throw _e.alternate===null?Error(s(467)):Error(s(310));en=t,t={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},En===null?_e.memoizedState=En=t:En=En.next=t}return En}function mu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xo(t){var e=Go;return Go+=1,Es===null&&(Es=[]),t=Fm(Es,t,e),e=_e,(En===null?e.memoizedState:En.next)===null&&(e=e.alternate,yt.H=e===null||e.memoizedState===null?Dg:Ug),t}function gu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Xo(t);if(t.$$typeof===dt)return;if(t.$$typeof===ut)return Bn(t)}throw Error(s(438,String(t)))}function zf(t){var e=null,i=_e.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=_e.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=mu(),_e.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=Te;return e.index++,i}function ya(t,e){return typeof e=="function"?e(t):e}function vu(t){var e=Sn();return If(e,en,t)}function If(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=g=null,N=null,K=e,ot=!1;do{var vt=K.lane&-536870913;if(vt!==K.lane?(Ne&vt)===vt:(Sa&vt)===vt){var k=K.revertLane;if(k===0)N!==null&&(N=N.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),vt===Or&&(ot=!0);else if((Sa&k)===k){K=K.next,k===Or&&(ot=!0);continue}else vt={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},N===null?(E=N=vt,g=c):N=N.next=vt,_e.lanes|=k,ir|=k;vt=K.action,Fr&&i(c,vt),c=K.hasEagerState?K.eagerState:i(c,vt)}else k={lane:vt,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},N===null?(E=N=k,g=c):N=N.next=k,_e.lanes|=vt,ir|=vt;K=K.next}while(K!==null&&K!==e);if(N===null?g=c:N.next=E,!ci(c,t.memoizedState)&&(Tn=!0,ot&&(i=xs,i!==null)))throw i;t.memoizedState=c,t.baseState=g,t.baseQueue=N,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Bf(t){var e=Sn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);ci(c,e.memoizedState)||(Tn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function Km(t,e,i){var r=_e,l=Sn(),c=Ae;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var g=!ci((en||l).memoizedState,i);if(g&&(l.memoizedState=i,Tn=!0),l=l.queue,Vf($m.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||g||En!==null&&(En.memoizedState.tag&1)!==0,Ts(t?9:8,{destroy:void 0},Jm.bind(null,r,l,i,e),null),t){if(r.flags|=2048,sn===null)throw Error(s(349));c||(Sa&127)!==0||Qm(r,e,i)}return i}function Qm(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=_e.updateQueue,e===null?(e=mu(),_e.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function Jm(t,e,i,r){e.value=i,e.getSnapshot=r,tg(e)&&eg(t)}function $m(t,e,i){return i(function(){tg(e)&&eg(t)})}function tg(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!ci(t,i)}catch{return!0}}function eg(t){var e=Cr(t,2);e!==null&&oi(e,t,2)}function Ff(t){var e=Qn();if(typeof t=="function"){var i=t;if(t=i(),Fr){dn(!0);try{i()}finally{dn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:t},e}function ng(t,e,i,r){return t.baseState=i,If(t,en,typeof r=="function"?r:ya)}function OS(t,e,i,r,l){if(Su(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};yt.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,ig(e,c)):(c.next=i.next,e.pending=i.next=c)}}function ig(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=yt.T,g={};g.types=c!==null?c.types:null,yt.T=g;try{var E=i(l,r),N=yt.S;N!==null&&N(g,E),ag(t,e,E)}catch(K){Hf(t,e,K)}finally{c!==null&&g.types!==null&&(c.types=g.types),yt.T=c}}else try{c=i(l,r),ag(t,e,c)}catch(K){Hf(t,e,K)}}function ag(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){rg(t,e,r)},function(r){return Hf(t,e,r)}):rg(t,e,i)}function rg(t,e,i){e.status="fulfilled",e.value=i,sg(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,ig(t,i)))}function Hf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,sg(e),e=e.next;while(e!==r)}t.action=null}function sg(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function og(t,e){return e}function lg(t,e){if(Ae){var i=sn.formState;if(i!==null){t:{var r=_e;if(Ae){if(ln){e:{for(var l=ln,c=wi;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ui(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){ln=Ui(l.nextSibling),r=l.data==="F!";break t}}qa(r)}r=!1}r&&(e=i[0])}}return i=Qn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:og,lastRenderedState:e},i.queue=r,i=Rg.bind(null,_e,r),r.dispatch=i,r=Ff(!1),c=Yf.bind(null,_e,!1,r.queue),r=Qn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=OS.bind(null,_e,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function ug(t){var e=Sn();return cg(e,en,t)}function cg(t,e,i){if(e=If(t,e,og)[0],t=vu(ya)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Xo(e)}catch(g){throw g===Ss?ou:g}else r=e;e=Sn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(_e.flags|=2048,Ts(9,{destroy:void 0},PS.bind(null,l,i),null)),[r,c,t]}function PS(t,e){t.action=e}function fg(t){var e=Sn(),i=en;if(i!==null)return cg(e,i,t);Sn(),e=e.memoizedState,i=Sn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function Ts(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=_e.updateQueue,e===null&&(e=mu(),_e.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function dg(){return Sn().memoizedState}function _u(t,e,i,r){var l=Qn();_e.flags|=t,l.memoizedState=Ts(1|e,{destroy:void 0},i,r===void 0?null:r)}function xu(t,e,i,r){var l=Sn();r=r===void 0?null:r;var c=l.memoizedState.inst;en!==null&&r!==null&&Uf(r,en.memoizedState.deps)?l.memoizedState=Ts(e,c,i,r):(_e.flags|=t,l.memoizedState=Ts(1|e,c,i,r))}function hg(t,e){_u(8390656,8,t,e)}function Vf(t,e){xu(2048,8,t,e)}function zS(t){_e.flags|=4;var e=_e.updateQueue;if(e===null)e=mu(),_e.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function pg(t){var e=Sn().memoizedState;return zS({ref:e,nextImpl:t}),function(){if((qe&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function mg(t,e){return xu(4,2,t,e)}function gg(t,e){return xu(4,4,t,e)}function vg(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function _g(t,e,i){i=i!=null?i.concat([t]):null,xu(4,4,vg.bind(null,e,t),i)}function Gf(){}function xg(t,e){var i=Sn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&Uf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function Sg(t,e){var i=Sn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&Uf(e,r[1]))return r[0];if(r=t(),Fr){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[r,e],r}function Xf(t,e,i){return i===void 0||(Sa&1073741824)!==0&&(Ne&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=Dv(),_e.lanes|=t,ir|=t,i)}function yg(t,e,i,r){return ci(i,e)?i:Qa.current!==null?(t=Xf(t,i,r),ci(t,e)||(Tn=!0),t):(Sa&106)===0||(Sa&1073741824)!==0&&(Ne&261930)===0?(Tn=!0,t.memoizedState=i):(t=Dv(),_e.lanes|=t,ir|=t,e)}function Mg(t,e,i,r,l){var c=qt.p;qt.p=c!==0&&8>c?c:8;var g=yt.T,E={};E.types=g!==null?g.types:null,yt.T=E,Yf(t,!1,e,i);try{var N=l(),K=yt.S;if(K!==null&&K(E,N),N!==null&&typeof N=="object"&&typeof N.then=="function"){var ot=US(N,r);ko(t,e,ot,mi(t))}else ko(t,e,r,mi(t))}catch(vt){ko(t,e,{then:function(){},status:"rejected",reason:vt},mi())}finally{qt.p=c,g!==null&&E.types!==null&&(g.types=E.types),yt.T=g}}function IS(){}function kf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=Eg(t).queue;Mg(t,l,e,z,i===null?IS:function(){return Tg(t),i(r)})}function Eg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:z,baseState:z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:z},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Tg(t){var e=Eg(t);e.next===null&&(e=t.alternate.memoizedState),ko(t,e.next.queue,{},mi())}function qf(){return Bn(Xs)}function bg(){return Sn().memoizedState}function Ag(){return Sn().memoizedState}function BS(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=mi();t=Za(i);var r=Ka(e,t,i);r!==null&&(oi(r,e,i),Bo(r,e,i)),e={cache:xf()},t.payload=e;return}e=e.return}}function FS(t,e,i){var r=mi();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Su(t)?Cg(e,i):(i=cf(t,e,i,r),i!==null&&(oi(i,t,r),wg(i,e,r)))}function Rg(t,e,i){var r=mi();ko(t,e,i,r)}function ko(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Su(t))Cg(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var g=e.lastRenderedState,E=c(g,i);if(l.hasEagerState=!0,l.eagerState=E,ci(E,g))return Ql(t,e,l,0),sn===null&&Kl(),!1}catch{}finally{}if(i=cf(t,e,l,r),i!==null)return oi(i,t,r),wg(i,e,r),!0}return!1}function Yf(t,e,i,r){if(r={lane:2,revertLane:zd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Su(t)){if(e)throw Error(s(479))}else e=cf(t,i,r,2),e!==null&&oi(e,t,2)}function Su(t){var e=t.alternate;return t===_e||e!==null&&e===_e}function Cg(t,e){Ms=hu=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function wg(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,F(t,i)}}var yu={readContext:Bn,use:gu,useCallback:_n,useContext:_n,useEffect:_n,useImperativeHandle:_n,useLayoutEffect:_n,useInsertionEffect:_n,useMemo:_n,useReducer:_n,useRef:_n,useState:_n,useDebugValue:_n,useDeferredValue:_n,useTransition:_n,useSyncExternalStore:_n,useId:_n,useHostTransitionStatus:_n,useFormState:_n,useActionState:_n,useOptimistic:_n,useMemoCache:_n,useCacheRefresh:_n,useEffectEvent:_n},Dg={readContext:Bn,use:gu,useCallback:function(t,e){return Qn().memoizedState=[t,e===void 0?null:e],t},useContext:Bn,useEffect:hg,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,_u(4194308,4,vg.bind(null,e,t),i)},useLayoutEffect:function(t,e){return _u(4194308,4,t,e)},useInsertionEffect:function(t,e){_u(4,2,t,e)},useMemo:function(t,e){var i=Qn();e=e===void 0?null:e;var r=t();if(Fr){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Qn();if(i!==void 0){var l=i(e);if(Fr){dn(!0);try{i(e)}finally{dn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=FS.bind(null,_e,t),[r.memoizedState,t]},useRef:function(t){var e=Qn();return t={current:t},e.memoizedState=t},useState:function(t){t=Ff(t);var e=t.queue,i=Rg.bind(null,_e,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:Gf,useDeferredValue:function(t,e){var i=Qn();return Xf(i,t,e)},useTransition:function(){var t=Ff(!1);return t=Mg.bind(null,_e,t.queue,!0,!1),Qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=_e,l=Qn();if(Ae){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),sn===null)throw Error(s(349));(Ne&127)!==0||Qm(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,hg($m.bind(null,r,c,t),[t]),r.flags|=2048,Ts(9,{destroy:void 0},Jm.bind(null,r,c,i,e),null),i},useId:function(){var t=Qn(),e=sn.identifierPrefix;if(Ae){var i=$i,r=Ji;i=(r&~(1<<32-yn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=pu++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=NS++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:qf,useFormState:lg,useActionState:lg,useOptimistic:function(t){var e=Qn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Yf.bind(null,_e,!0,i),i.dispatch=e,[t,e]},useMemoCache:zf,useCacheRefresh:function(){return Qn().memoizedState=BS.bind(null,_e)},useEffectEvent:function(t){var e=Qn(),i={impl:t};return e.memoizedState=i,function(){if((qe&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},Ug={readContext:Bn,use:gu,useCallback:xg,useContext:Bn,useEffect:Vf,useImperativeHandle:_g,useInsertionEffect:mg,useLayoutEffect:gg,useMemo:Sg,useReducer:vu,useRef:dg,useState:function(){return vu(ya)},useDebugValue:Gf,useDeferredValue:function(t,e){var i=Sn();return yg(i,en.memoizedState,t,e)},useTransition:function(){var t=vu(ya)[0],e=Sn().memoizedState;return[typeof t=="boolean"?t:Xo(t),e]},useSyncExternalStore:Km,useId:bg,useHostTransitionStatus:qf,useFormState:ug,useActionState:ug,useOptimistic:function(t,e){var i=Sn();return ng(i,en,t,e)},useMemoCache:zf,useCacheRefresh:Ag,useEffectEvent:pg},HS={readContext:Bn,use:gu,useCallback:xg,useContext:Bn,useEffect:Vf,useImperativeHandle:_g,useInsertionEffect:mg,useLayoutEffect:gg,useMemo:Sg,useReducer:Bf,useRef:dg,useState:function(){return Bf(ya)},useDebugValue:Gf,useDeferredValue:function(t,e){var i=Sn();return en===null?Xf(i,t,e):yg(i,en.memoizedState,t,e)},useTransition:function(){var t=Bf(ya)[0],e=Sn().memoizedState;return[typeof t=="boolean"?t:Xo(t),e]},useSyncExternalStore:Km,useId:bg,useHostTransitionStatus:qf,useFormState:fg,useActionState:fg,useOptimistic:function(t,e){var i=Sn();return en!==null?ng(i,en,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:zf,useCacheRefresh:Ag,useEffectEvent:pg};function Wf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:P({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var jf={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=mi(),l=Za(r);l.payload=e,i!=null&&(l.callback=i),e=Ka(t,l,r),e!==null&&(oi(e,t,r),Bo(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=mi(),l=Za(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Ka(t,l,r),e!==null&&(oi(e,t,r),Bo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=mi(),r=Za(i);r.tag=2,e!=null&&(r.callback=e),e=Ka(t,r,i),e!==null&&(oi(e,t,i),Bo(e,t,i))}};function Ng(t,e,i,r,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,g):e.prototype&&e.prototype.isPureReactComponent?!Do(i,r)||!Do(l,c):!0}function Lg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&jf.enqueueReplaceState(e,e.state,null)}function Hr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=P({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Og(t){Zl(t)}function Pg(t){console.error(t)}function zg(t){Zl(t)}function Mu(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Ig(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Zf(t,e,i){return i=Za(i),i.tag=3,i.payload={element:null},i.callback=function(){Mu(t,e)},i}function Bg(t){return t=Za(t),t.tag=3,t}function Fg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Ig(e,i,r)}}var g=i.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Ig(e,i,r),typeof l!="function"&&(ar===null?ar=new Set([this]):ar.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function VS(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&Nr(e,i,l,!0),i=Fn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return kn===null?Xu():i.alternate===null&&xn===0&&(xn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===lu?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),Ld(t,r,l)),!1;case 22:return i.flags|=65536,r===lu?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),Ld(t,r,l)),!1}throw Error(s(435,i.tag))}return Ld(t,r,l),Xu(),!1}if(Ae)return e=Fn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==mf&&(t=Error(s(422),{cause:r}),Lo(Ai(t,i)))):(r!==mf&&(e=Error(s(423),{cause:r}),Lo(Ai(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=Ai(r,i),l=Zf(t.stateNode,r,l),bf(t,l),xn!==4&&(xn=2)),!1;var c=Error(s(520),{cause:r});if(c=Ai(c,i),Jo===null?Jo=[c]:Jo.push(c),xn!==4&&(xn=2),e===null)return!0;r=Ai(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Zf(i.stateNode,r,t),bf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ar===null||!ar.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Bg(l),Fg(l,t,i,r),bf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Kf=Error(s(461)),Tn=!1;function Dn(t,e,i,r){e.child=t===null?Xm(e,null,i,r):Br(e,t.child,i,r)}function Hg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var g={};for(var E in r)E!=="ref"&&(g[E]=r[E])}else g=r;return Lr(e),r=Nf(t,e,i,g,c,l),E=Lf(),t!==null&&!Tn?(Of(t,e,l),Ma(t,e,l)):(Ae&&E&&eu(e),e.flags|=1,Dn(t,e,r,l),e.child)}function Vg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!ff(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,Gg(t,e,c,r,l)):(t=$l(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!ad(t,l)){var g=c.memoizedProps;if(i=i.compare,i=i!==null?i:Do,i(g,r)&&t.ref===e.ref)return Ma(t,e,l)}return e.flags|=1,t=ga(c,r),t.ref=e.ref,t.return=e,e.child=t}function Gg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(Do(c,r)&&t.ref===e.ref)if(Tn=!1,e.pendingProps=r=c,ad(t,l))(t.flags&131072)!==0&&(Tn=!0);else return e.lanes=t.lanes,Ma(t,e,l)}return Qf(t,e,i,r,l)}function Xg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return kg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&su(e,c!==null?c.cachePool:null),c!==null?Ym(e,c):Rf(),Wm(e);else return r=e.lanes=536870912,kg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(su(e,c.cachePool),Ym(e,c),$a(),e.memoizedState=null):(t!==null&&su(e,null),Rf(),$a());return Dn(t,e,l,i),e.child}function qo(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function kg(t,e,i,r,l){var c=yf();return c=c===null?null:{parent:Mn._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&su(e,null),Rf(),Wm(e),t!==null&&Nr(t,e,r,!0),e.childLanes=l,null}function Eu(t,e){return e=Tu({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function qg(t,e,i){return Br(e,t.child,null,i),t=Eu(e,e.pendingProps),t.flags|=2,fi(e),e.memoizedState=null,t}function GS(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Ae){if(r.mode==="hidden")return t=Eu(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},qo(null,t);if(wf(e),(t=ln)?(t=v_(t,wi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Xa!==null?{id:Ji,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},i=Cm(t),i.return=e,e.child=i,Ln=e,ln=null)):t=null,t===null)throw qa(e);return e.lanes=536870912,null}return Eu(e,r)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(wf(e),l)if(e.flags&256)e.flags&=-257,e=qg(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(Tn||Nr(t,e,i,!1),l=(i&t.childLanes)!==0,Tn||l){if(Qa.current===null){if(r=sn,r!==null&&(g=J(r,i),g!==0&&g!==c.retryLane))throw c.retryLane=g,Cr(t,g),oi(r,t,g),Kf;Xu()}e=qg(t,e,i)}else t=c.treeContext,ln=Ui(g.nextSibling),Ln=e,Ae=!0,ka=null,wi=!1,t!==null&&Um(e,t),e=Eu(e,r),e.flags|=134221824;return e}return t=ga(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function bs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function Qf(t,e,i,r,l){return Lr(e),i=Nf(t,e,i,r,void 0,l),r=Lf(),t!==null&&!Tn?(Of(t,e,l),Ma(t,e,l)):(Ae&&r&&eu(e),e.flags|=1,Dn(t,e,i,l),e.child)}function Yg(t,e,i,r,l,c){return Lr(e),e.updateQueue=null,i=Zm(e,r,i,l),jm(t),r=Lf(),t!==null&&!Tn?(Of(t,e,c),Ma(t,e,c)):(Ae&&r&&eu(e),e.flags|=1,Dn(t,e,i,c),e.child)}function Wg(t,e,i,r,l){if(Lr(e),e.stateNode===null){var c=ms,g=i.contextType;typeof g=="object"&&g!==null&&(c=Bn(g)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=jf,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},Ef(e),g=i.contextType,c.context=typeof g=="object"&&g!==null?Bn(g):ms,c.state=e.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Wf(e,i,g,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&jf.enqueueReplaceState(c,c.state,null),Ho(e,r,c,l),Fo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,N=Hr(i,E);c.props=N;var K=c.context,ot=i.contextType;g=ms,typeof ot=="object"&&ot!==null&&(g=Bn(ot));var vt=i.getDerivedStateFromProps;ot=typeof vt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,ot||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||K!==g)&&Lg(e,c,r,g),ja=!1;var k=e.memoizedState;c.state=k,Ho(e,r,c,l),Fo(),K=e.memoizedState,E||k!==K||ja?(typeof vt=="function"&&(Wf(e,i,vt,r),K=e.memoizedState),(N=ja||Ng(e,i,N,r,k,K,g))?(ot||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=K),c.props=r,c.state=K,c.context=g,r=N):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,Tf(t,e),g=e.memoizedProps,ot=Hr(i,g),c.props=ot,vt=e.pendingProps,k=c.context,K=i.contextType,N=ms,typeof K=="object"&&K!==null&&(N=Bn(K)),E=i.getDerivedStateFromProps,(K=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==vt||k!==N)&&Lg(e,c,r,N),ja=!1,k=e.memoizedState,c.state=k,Ho(e,r,c,l),Fo();var it=e.memoizedState;g!==vt||k!==it||ja||t!==null&&t.dependencies!==null&&au(t.dependencies)?(typeof E=="function"&&(Wf(e,i,E,r),it=e.memoizedState),(ot=ja||Ng(e,i,ot,r,k,it,N)||t!==null&&t.dependencies!==null&&au(t.dependencies))?(K||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,it,N),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,it,N)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=it),c.props=r,c.state=it,c.context=N,r=ot):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,bs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Br(e,t.child,null,l),e.child=Br(e,null,i,l)):Dn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=Ma(t,e,l),t}function jg(t,e,i,r){return Dr(),e.flags|=256,Dn(t,e,i,r),e.child}var Jf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $f(t){return{baseLanes:t,cachePool:Im()}}function td(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=pi),t}function Zg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(Hn.current&2)!==0),g&&(l=!0,e.flags&=-129),g=(e.flags&32)!==0,e.flags&=-33,t===null){if(Ae){if(l?Ja(e):$a(),(t=ln)?(t=v_(t,wi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Xa!==null?{id:Ji,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},i=Cm(t),i.return=e,e.child=i,Ln=e,ln=null)):t=null,t===null)throw qa(e);return $d(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?($a(),l=e.mode,c=Tu({mode:"hidden",children:c},l),r=wr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=$f(i),r.childLanes=td(t,g,i),e.memoizedState=Jf,qo(null,r)):(Ja(e),ed(e,c))}var E=t.memoizedState;if(E!==null){var N=E.dehydrated;if(N!==null)return XS(t,e,c,g,r,N,E,i)}return l?($a(),l=r.fallback,c=e.mode,E=t.child,N=E.sibling,r=ga(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,N!==null?l=ga(N,l):(l=wr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,qo(null,r),r=e.child,l=t.child.memoizedState,l===null?l=$f(i):(c=l.cachePool,c!==null?(E=Mn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Im(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=td(t,g,i),e.memoizedState=Jf,qo(t.child,r)):(Ja(e),i=t.child,t=i.sibling,i=ga(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(g=e.deletions,g===null?(e.deletions=[t],e.flags|=16):g.push(t)),e.child=i,e.memoizedState=null,i)}function ed(t,e){return e=Tu({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Tu(t,e){return t=ii(22,t,null,e),t.lanes=0,t}function bu(t,e,i){return Br(e,t.child,null,i),t=ed(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function XS(t,e,i,r,l,c,g,E){if(i)return e.flags&256?(Ja(e),e.flags&=-257,bu(t,e,E)):e.memoizedState!==null?($a(),e.child=t.child,e.flags|=128,null):($a(),c=l.fallback,g=e.mode,l=Tu({mode:"visible",children:l.children},g),c=wr(c,g,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Br(e,t.child,null,E),l=e.child,l.memoizedState=$f(E),l.childLanes=td(t,r,E),e.memoizedState=Jf,qo(null,l));if(Ja(e),$d(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var N=r.dgst;return r=N,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Lo({value:l,source:null,stack:null})),bu(t,e,E)}if(Tn||Nr(t,e,E,!1),r=(E&t.childLanes)!==0,Tn||r){if(Qa.current!==null)return bu(t,e,E);if(r=sn,r!==null&&(l=J(r,E),l!==0&&l!==g.retryLane))throw g.retryLane=l,Cr(t,l),oi(r,t,l),Kf;return Jd(c)||Xu(),bu(t,e,E)}return Jd(c)?(e.flags|=192,e.child=t.child,null):(t=g.treeContext,ln=Ui(c.nextSibling),Ln=e,Ae=!0,ka=null,wi=!1,t!==null&&Um(e,t),e=ed(e,l.children),e.flags|=134221824,e)}function Kg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),iu(t.return,e,i)}function Qg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&du(i)===null&&(e=t),t=t.sibling}return e}function Au(t,e,i,r,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(g.isBackwards=e,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=i,g.tailMode=l,g.treeForkCount=c)}function nd(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function id(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var g=Hn.current;if(e.flags&128)return Vo(e,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,e.flags|=128):g&=1,Vo(e,g),l==="backwards"&&t!==null?(nd(t),Dn(t,e,r,i),nd(t)):Dn(t,e,r,i),r=Ae?No:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Kg(t,i,e);else if(t.tag===19)Kg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Qg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,nd(e)),Au(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&du(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}Au(e,!0,i,null,c,r);break;case"together":Au(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Qg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),Au(e,!1,l,i,c,r)}return e.child}function Jg(t,e,i){var r=e.pendingProps;return Ya(e,e.type,r.value),Dn(t,e,r.children,i),e.child}function Ma(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),ir|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(Nr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=ga(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=ga(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function ad(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&au(t)))}function kS(t,e,i){switch(e.tag){case 3:U(e,e.stateNode.containerInfo),Ya(e,Mn,t.memoizedState.cache),Dr();break;case 27:case 5:nt(e);break;case 4:U(e,e.stateNode.containerInfo);break;case 10:Ya(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,wf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ja(e),e.flags|=128,null;r=Nr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Zg(t,e,i):(Ja(e),t=Ma(t,e,i),t!==null?t.sibling:null)}Ja(e);break;case 19:if(e.flags&128)return id(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(Nr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return id(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Vo(e,Hn.current),r)break;return null;case 22:return e.lanes=0,Xg(t,e,i,e.pendingProps);case 24:Ya(e,Mn,t.memoizedState.cache)}return Ma(t,e,i)}function $g(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)Tn=!0;else{if(!ad(t,i)&&(e.flags&128)===0)return Tn=!1,kS(t,e,i);Tn=(t.flags&131072)!==0}else Tn=!1,Ae&&(e.flags&1048576)!==0&&Dm(e,No,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=zr(e.elementType),e.type=t,typeof t=="function")ff(t)?(r=Hr(t,r),e.tag=1,e=Wg(null,e,t,r,i)):(e.tag=0,e=Qf(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===j){e.tag=11,e=Hg(null,e,t,r,i);break t}else if(l===St){e.tag=14,e=Vg(null,e,t,r,i);break t}else if(l===ut){e.tag=10,e.type=t,e=Jg(null,e,i);break t}}throw e=Ut(t)||t,Error(s(306,e,""))}}return e;case 0:return Qf(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Hr(r,e.pendingProps),Wg(t,e,r,l,i);case 3:t:{if(U(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,Tf(t,e),Ho(e,r,null,i);var g=e.memoizedState;if(r=g.cache,Ya(e,Mn,r),r!==c.cache&&_f(e,[Mn],i,!0),Fo(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=jg(t,e,r,i);break t}else if(r!==l){l=Ai(Error(s(424)),e),Lo(l),e=jg(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(ln=Ui(t.firstChild),Ln=e,Ae=!0,ka=null,wi=!0,i=Xm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(Dr(),r===l){e=Ma(t,e,i);break t}Dn(t,e,r,i)}e=e.child}return e;case 26:return bs(t,e),t===null?(i=T_(e.type,null,e.pendingProps,null))?e.memoizedState=i:Ae||(e.stateNode=i_(e.type,e.pendingProps,Be.current,e)):e.memoizedState=T_(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return nt(e),t===null&&Ae&&(r=e.stateNode=S_(e.type,e.pendingProps,Be.current),Ln=e,wi=!0,l=ln,or(e.type)?(th=l,ln=Ui(r.firstChild)):ln=l),Dn(t,e,e.pendingProps.children,i),bs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Ae&&((l=r=ln)&&(r=By(r,e.type,e.pendingProps,wi),r!==null?(e.stateNode=r,Ln=e,ln=Ui(r.firstChild),wi=!1,l=!0):l=!1),l||qa(e)),nt(e),l=e.type,c=e.pendingProps,g=t!==null?t.memoizedProps:null,r=c.children,qd(l,c)?r=null:g!==null&&qd(l,g)&&(e.flags|=32),e.memoizedState!==null&&(l=Nf(t,e,LS,null,null,i),Xs._currentValue=l),bs(t,e),Dn(t,e,r,i),e.child;case 6:return t===null&&Ae&&((t=i=ln)&&(i=Fy(i,e.pendingProps,wi),i!==null?(e.stateNode=i,Ln=e,ln=null,t=!0):t=!1),t||qa(e)),null;case 13:return Zg(t,e,i);case 4:return U(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Br(e,null,r,i):Dn(t,e,r,i),e.child;case 11:return Hg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,bs(t,e),Dn(t,e,r,i),e.child;case 8:return Dn(t,e,e.pendingProps.children,i),e.child;case 12:return Dn(t,e,e.pendingProps.children,i),e.child;case 10:return Jg(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Lr(e),l=Bn(l),r=r(l),e.flags|=1,Dn(t,e,r,i),e.child;case 14:return Vg(t,e,e.type,e.pendingProps,i);case 15:return Gg(t,e,e.type,e.pendingProps,i);case 19:return id(t,e,i);case 31:return GS(t,e,i);case 22:return Xg(t,e,i,e.pendingProps);case 24:return Lr(e),r=Bn(Mn),t===null?(l=yf(),l===null&&(l=sn,c=xf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},Ef(e),Ya(e,Mn,l)):((t.lanes&i)!==0&&(Tf(t,e),Ho(e,null,null,i),Fo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Ya(e,Mn,r)):(r=c.cache,Ya(e,Mn,r),r!==l.cache&&_f(e,[Mn],i,!0))),Dn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:Ae&&eu(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:bs(t,e),Dn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function Ea(t){t.flags|=4}function rd(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?C_(e,r):C_(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Ov())t.flags|=8192;else throw Ir=lu,Mf}else t.flags&=-16777217}function tv(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!w_(e))if(Ov())t.flags|=8192;else throw Ir=lu,Mf}function Ru(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?on():536870912,t.lanes|=e,Ds|=e)}function Yo(t,e){if(!Ae)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function un(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function qS(t,e,i){var r=e.pendingProps;switch(pf(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return un(e),null;case 1:return un(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),xa(Mn),T(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(_s(e)?Ea(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,gf())),un(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(Ea(e),c!==null?(un(e),tv(e,c)):(un(e),rd(e,l,null,r,i))):c?c!==t.memoizedState?(Ea(e),un(e),tv(e,c)):(un(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ea(e),un(e),rd(e,l,t,r,i)),null;case 27:if(mt(e),i=Be.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&Ea(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return un(e),e.subtreeFlags&=-33554433,null}t=Ht.current,_s(e)?Nm(e):(t=S_(l,r,i),e.stateNode=t,Ea(e))}return un(e),e.subtreeFlags&=-33554433,null;case 5:if(mt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&Ea(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return un(e),e.subtreeFlags&=-33554433,null}if(c=Ht.current,_s(e))Nm(e);else{var g=il(Be.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(l,{is:r.is}):g.createElement(l)}}c[Nt]=e,c[Wt]=r;t:for(g=e.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break t;for(;g.sibling===null;){if(g.return===null||g.return===e)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}e.stateNode=c;t:switch(Gn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ea(e)}}return un(e),e.subtreeFlags&=-33554433,rd(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&Ea(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=Be.current,_s(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=Ln,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Nt]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||$v(t.nodeValue,i)),t||qa(e,!0)}else t=il(t).createTextNode(r),t[Nt]=e,e.stateNode=t}return un(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=_s(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Nt]=e}else Dr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;un(e),t=!1}else i=gf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(fi(e),e):(fi(e),null);if((e.flags&128)!==0)throw Error(s(558))}return un(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=_s(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Nt]=e}else Dr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;un(e),l=!1}else l=gf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(fi(e),e):(fi(e),null)}return fi(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),Ru(e,e.updateQueue),un(e),null);case 4:return T(),t===null&&Hd(e.stateNode.containerInfo),e.flags|=67108864,un(e),null;case 10:return xa(e.type),un(e),null;case 19:if(Df(e),r=e.memoizedState,r===null)return un(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Yo(r,!1);else{if(xn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=du(t),c!==null){for(e.flags|=128,Yo(r,!1),t=c.updateQueue,e.updateQueue=t,Ru(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)Rm(i,t),i=i.sibling;return Vo(e,Hn.current&1|2),Ae&&va(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&G()>Fu&&(e.flags|=128,l=!0,Yo(r,!1),e.lanes=4194304)}else{if(!l)if(t=du(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,Ru(e,t),Yo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Ae)return un(e),null}else 2*G()-r.renderingStartTime>Fu&&i!==536870912&&(e.flags|=128,l=!0,Yo(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=G(),t.sibling=null,c=Hn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||Ae?Vo(e,c):(i=c,oe(Fn,e),oe(Hn,i),kn===null&&(kn=e)),Ae&&va(e,r.treeForkCount),t}return un(e),null;case 22:case 23:return fi(e),Cf(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(un(e),e.subtreeFlags&6&&(e.flags|=8192)):un(e),i=e.updateQueue,i!==null&&Ru(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&W(Pr),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),xa(Mn),un(e),null;case 25:return null;case 30:return e.flags|=33554432,un(e),null}throw Error(s(156,e.tag))}function YS(t,e){switch(pf(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return xa(Mn),T(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return mt(e),null;case 31:if(e.memoizedState!==null){if(fi(e),e.alternate===null)throw Error(s(340));Dr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(fi(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));Dr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Df(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return T(),null;case 10:return xa(e.type),null;case 22:case 23:return fi(e),Cf(),t!==null&&W(Pr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return xa(Mn),null;case 25:return null;default:return null}}function ev(t,e){switch(pf(e),e.tag){case 3:xa(Mn),T();break;case 26:case 27:case 5:mt(e);break;case 4:T();break;case 31:e.memoizedState!==null&&fi(e);break;case 13:fi(e);break;case 19:Df(e);break;case 10:xa(e.type);break;case 22:case 23:fi(e),Cf(),t!==null&&W(Pr);break;case 24:xa(Mn)}}function Wo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,g=i.inst;r=c(),g.destroy=r}i=i.next}while(i!==l)}}catch(E){Je(e,e.return,E)}}function tr(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var g=r.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,l=e;var N=i,K=E;try{K()}catch(ot){Je(l,N,ot)}}}r=r.next}while(r!==c)}}catch(ot){Je(e,e.return,ot)}}function nv(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{qm(e,i)}catch(r){Je(t,t.return,r)}}}function iv(t,e,i){i.props=Hr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Je(t,e,r)}}function ta(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=pa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=c_(c)),r=l.ref;break;case 7:if(t.stateNode===null){var g=new gi(t);p(t.child,!1,zy,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){Je(t,e,E)}}function Vn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Je(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Je(t,e,l)}else i.current=null}function Cu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)g_(t.stateNode,e[i])}function av(t){for(var e=t.return;e!==null&&(od(e)&&g_(t.stateNode,e.stateNode),!sd(e));)e=e.return}function jo(t){for(var e=t.return;e!==null&&(od(e)&&Iy(t.stateNode,e.stateNode),!sd(e));)e=e.return}function sd(t){return t.tag===5||t.tag===3||t.tag===27}function od(t){return t&&t.tag===7&&t.stateNode!==null}function ld(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Je(t,t.return,l)}}function ud(t,e,i){try{var r=t.stateNode;_y(r,t.type,i,e),r[Wt]=e}catch(l){Je(t,t.return,l)}}function rv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&or(t.type)||t.tag===4}function cd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||rv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&or(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function fd(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Qi)),Cu(t,r),Ue=!0;else if(l!==4&&(l===27&&(Cu(t,r),r=null,or(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(fd(t,e,i,r),t=t.sibling;t!==null;)fd(t,e,i,r),t=t.sibling}function wu(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),Cu(t,r),Ue=!0;else if(l!==4&&(l===27&&(Cu(t,r),r=null,or(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(wu(t,e,i,r),t=t.sibling;t!==null;)wu(t,e,i,r),t=t.sibling}function sv(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Gn(e,r,i),e[Nt]=t,e[Wt]=i}catch(c){Je(t,t.return,c)}}var Du=!1,di=null;function ov(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Du=!0)}var ea=null;function lv(){var t=ea;return ea=null,t}var ai=0;function As(t,e,i,r,l){return ai=0,uv(t.child,e,i,r,l)}function uv(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var E=jd(g);r.push(E),E.view&&(c=!0)}else c||jd(g).view&&(c=!0);Du=!0,l_(g,ai===0?e:e+"_"+ai,i),ai++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||uv(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function na(t,e){for(;t!==null;)t.tag===5?u_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||na(t.child,e)),t=t.sibling}function Uu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Uu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=ma(e.default,e.share),e!=="none"&&(As(t,i,e,null,!1)||na(t.child,!1))}t=t.sibling}}function dd(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=pa(r,i),c=ma(r.default,i.paired?r.share:r.enter);c!=="none"?As(t,l,c,null,!1)?(Uu(t),i.paired||e||Os(t,r.onEnter)):na(t.child,!1):Uu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)dd(t,e),t=t.sibling;else Uu(t)}function hd(t){if(di!==null&&di.size!==0){var e=di;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=ma(i.default,i.share);if(c!=="none"&&(As(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Os(t,i.onShare)):na(t.child,!1)),e.delete(r),e.size===0)break}}}hd(t)}t=t.sibling}}}function pd(t){if(t.tag===30){var e=t.memoizedProps,i=pa(e,t.stateNode),r=di!==null?di.get(i):void 0,l=ma(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(As(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,di.delete(i),Os(t,e.onShare)):Os(t,e.onExit):na(t.child,!1)),di!==null&&hd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pd(t),t=t.sibling;else di!==null&&hd(t)}function cv(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=pa(e,t.stateNode);e=ma(e.default,e.update),t.flags&=-5,e!=="none"&&As(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&cv(t);t=t.sibling}}function md(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,na(t.child,!1))}md(t)}t=t.sibling}}function Nu(t){if(t.tag===30)t.stateNode.paired=null,na(t.child,!1),md(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Nu(t),t=t.sibling;else md(t)}function fv(t){for(t=t.child;t!==null;)t.tag===30?na(t.child,!1):(t.subtreeFlags&33554432)!==0&&fv(t),t=t.sibling}function gd(t,e,i,r,l,c,g){for(var E=!1;e!==null;){if(e.tag===5){var N=e.stateNode;if(c!==null&&ai<c.length){var K=c[ai],ot=jd(N);(K.view||ot.view)&&(E=!0);var vt;if(vt=(t.flags&4)===0)if(ot.clip)vt=!0;else{vt=K.rect;var k=ot.rect;vt=vt.y!==k.y||vt.x!==k.x||vt.height!==k.height||vt.width!==k.width}vt&&(t.flags|=4),ot.abs?ot=!K.abs:(K=K.rect,ot=ot.rect,ot=K.height!==ot.height||K.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&l_(N,ai===0?i:i+"_"+ai,l),E&&(t.flags&4)!==0||(ea===null&&(ea=[]),ea.push(N,ai===0?r:r+"_"+ai,e.memoizedProps)),ai++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&g?t.flags|=e.flags&32:gd(t,e.child,i,r,l,c,g)&&(E=!0));e=e.sibling}return E}function dv(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=pa(i,r),c=ma(i.default,i.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;ai=0,l=gd(r,E,l,l,c,g,!1),(t.flags&4)!==0&&l&&Os(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&dv(t);t=t.sibling}}var On=!1,je=!1,ia=!1,vd=!1,hv=typeof WeakSet=="function"?WeakSet:Set,Pn=null,aa=!1,Zo=!1,Lu=!1,_d=!1;function WS(t,e,i){if(t=t.containerInfo,Xd=ks,t=vm(t),af(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var E=0,N=-1,K=-1,ot=0,vt=0,k=t,it=null;e:for(;;){for(var It;k!==r||c!==0&&k.nodeType!==3||(N=E+c),k!==g||l!==0&&k.nodeType!==3||(K=E+l),k.nodeType===3&&(E+=k.nodeValue.length),(It=k.firstChild)!==null;)it=k,k=It;for(;;){if(k===t)break e;if(it===r&&++ot===c&&(N=E),it===g&&++vt===l&&(K=E),(It=k.nextSibling)!==null)break;k=it,it=k.parentNode}k=It}r=N===-1||K===-1?null:{start:N,end:K}}else r=null}r=r||{start:0,end:0}}else r=null;for(kd={focusedElem:t,selectionRange:r},ks=!1,i=(i&335544064)===i,Pn=e,e=i?9270:1024;Pn!==null;){if(t=Pn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&pd(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&ov(t),Ou(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&pd(r),Ou(i);continue}else if(r!==null&&r.memoizedState!==null){i&&ov(t),Ou(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,Pn=r):(i&&cv(t),Ou(i))}}di=null}function Ou(t){for(;Pn!==null;){var e=Pn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var g=Hr(e.type,l);i=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){Je(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)Qd(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Qd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=pa(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=ma(l.default,l.update),l!=="none"&&As(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,Pn=r;break}Pn=e.return}}function pv(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:ra(t,i),r&4&&Wo(5,i);break;case 1:if(ra(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(g){Je(i,i.return,g)}else{var l=Hr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Je(i,i.return,g)}}r&64&&nv(i),r&512&&ta(i,i.return);break;case 3:if(ra(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{qm(t,e)}catch(g){Je(i,i.return,g)}}break;case 27:e===null&&r&4&&sv(i);case 26:case 5:ra(t,i),e===null&&r&4&&ld(i),r&512&&ta(i,i.return);break;case 12:ra(t,i);break;case 31:ra(t,i),r&4&&_v(t,i);break;case 13:ra(t,i),r&4&&xv(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=ry.bind(null,i),Hy(t,i))));break;case 22:if(r=i.memoizedState!==null||On,!r){var c=e!==null&&e.memoizedState!==null||je;e=On,l=je,On=r,(je=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Gi(t,i,r)):ra(t,i),On=e,je=l}break;case 30:ra(t,i),r&512&&ta(i,i.return);break;case 7:r&512&&ta(i,i.return);default:ra(t,i)}}function xd(t,e){for(t=t.child;t!==null;)mv(t,e),t=t.sibling}function mv(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(N){Je(t,t.return,N)}Sd(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Ue=!0}catch(N){Je(t,t.return,N)}break;case 18:try{var E=t.stateNode;e?o_(E,!0):o_(t.stateNode,!1)}catch(N){Je(t,t.return,N)}break;case 22:case 23:t.memoizedState===null&&xd(t,e);break;default:xd(t,e)}}function Sd(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:mv(i,r);break t;case 22:i.memoizedState===null&&Sd(i,r);break t;default:Sd(i,r)}}t=t.sibling}}function gv(t){var e=t.alternate;e!==null&&(t.alternate=null,gv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&ee(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var hn=null,ri=!1;function Hi(t,e,i){for(i=i.child;i!==null;)vv(t,e,i),i=i.sibling}function vv(t,e,i){if(Pe&&typeof Pe.onCommitFiberUnmount=="function")try{Pe.onCommitFiberUnmount(ye,i)}catch{}switch(i.tag){case 26:je||Vn(i,e),Hi(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!je&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:je||Vn(i,e),jo(i);var r=hn,l=ri;or(i.type)&&(hn=i.stateNode,ri=!1),Hi(t,e,i),y_(i.stateNode,i.type,i.memoizedProps),hn=r,ri=l;break;case 5:je||Vn(i,e),jo(i);case 6:if(i.tag===6&&jo(i),r=hn,l=ri,hn=null,Hi(t,e,i),hn=r,ri=l,hn!==null)if(ri)try{(hn.nodeType===9?hn.body:hn.nodeName==="HTML"?hn.ownerDocument.body:hn).removeChild(i.stateNode),Ue=!0}catch(c){Je(i,e,c)}else try{hn.removeChild(i.stateNode),Ue=!0}catch(c){Je(i,e,c)}break;case 18:hn!==null&&(ri?(t=hn,s_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),qs(t)):s_(hn,i.stateNode));break;case 4:r=hn,l=ri,hn=i.stateNode.containerInfo,ri=!0,Hi(t,e,i),hn=r,ri=l;break;case 0:case 11:case 14:case 15:tr(2,i,e),je||tr(4,i,e),Hi(t,e,i);break;case 1:je||(Vn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&iv(i,e,r)),Hi(t,e,i);break;case 21:Hi(t,e,i);break;case 22:je=(r=je)||i.memoizedState!==null,Hi(t,e,i),je=r;break;case 30:Vn(i,e),Hi(t,e,i);break;case 7:je||Vn(i,e),Hi(t,e,i);break;default:Hi(t,e,i)}}function _v(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{qs(t)}catch(i){Je(e,e.return,i)}}}function xv(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{qs(t)}catch(i){Je(e,e.return,i)}}function jS(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new hv),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new hv),e;default:throw Error(s(435,t.tag))}}function Pu(t,e){var i=jS(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=sy.bind(null,t,r);r.then(l,l)}})}function Jn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],g=t,E=e,N=E;t:for(;N!==null;){switch(N.tag){case 27:if(or(N.type)){hn=N.stateNode,ri=!1;break t}break;case 5:hn=N.stateNode,ri=!1;break t;case 3:case 4:hn=N.stateNode.containerInfo,ri=!0;break t}N=N.return}if(hn===null)throw Error(s(160));vv(g,E,c),hn=null,ri=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Sv(e,t,i),e=e.sibling}var Vi=null;function Sv(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}Jn(e,t,i),$n(t),l&4&&(tr(3,t,t.return),Wo(3,t),tr(5,t,t.return));break;case 1:Jn(e,t,i),$n(t),l&512&&(je||r===null||Vn(r,r.return)),l&64&&On&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Vi,Jn(e,t,i),$n(t),l&512&&(je||r===null||Vn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(On)t.stateNode=i_(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Fe]||r[Nt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Gn(r,e,i),r[Nt]=t,le(r),e=r;break t;case"link":if(c=R_("link","href",l).get(e+(i.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(g,1);break e}}r=l.createElement(e),Gn(r,e,i),l.head.appendChild(r);break;case"meta":if(c=R_("meta","content",l).get(e+(i.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(g,1);break e}}r=l.createElement(e),Gn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Nt]=t,le(r),e=r}t.stateNode=e}else On||ah(c,t.type,t.stateNode);else t.stateNode=A_(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||je||e.parentNode.removeChild(e)):l.count--,i===null?On||ah(c,t.type,t.stateNode):A_(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&ud(t,t.memoizedProps,r.memoizedProps);break;case 27:Jn(e,t,i),$n(t),l&512&&(je||r===null||Vn(r,r.return)),r!==null&&l&4&&ud(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=ia,ia=!1,Jn(e,t,i),ia=c,$n(t),l&512&&(je||r===null||Vn(r,r.return)),t.flags&32){e=t.stateNode;try{Ha(e,""),Ue=!0}catch(ot){Je(t,t.return,ot)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,ud(t,e,r!==null?r.memoizedProps:e)),l&1024&&(vd=!0);break;case 6:if(Jn(e,t,i),$n(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Ue=!0}catch(ot){Je(t,t.return,ot)}}break;case 3:if(Ue=!1,Ku=null,c=Vi,Vi=al(e.containerInfo),Jn(e,t,i),Vi=c,$n(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{qs(e.containerInfo)}catch(ot){Je(t,t.return,ot)}vd&&(vd=!1,yv(t)),Ue=!1;break;case 4:l=ia,ia=On,r=Ol(),c=Vi,Vi=al(t.stateNode.containerInfo),Jn(e,t,i),$n(t),Vi=c,Ue&&Zo&&(Lu=!0),Ue=r,ia=l;break;case 12:Jn(e,t,i),$n(t);break;case 31:Jn(e,t,i),$n(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Pu(t,e)));break;case 13:Jn(e,t,i),$n(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Bu=G()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Pu(t,e)));break;case 22:c=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var E=On,N=je,K=ia;On=E||c,ia=K||c,je=N||g,Jn(e,t,i),je=N,ia=K,On=E,$n(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||g||On||je||(e=g||je,i=On,r=je,On=c||On,je=e,er(t,2),On=i,je=r),!c&&ia||xd(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,Pu(t,i))));break;case 19:Jn(e,t,i),$n(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Pu(t,e)));break;case 30:l&512&&(je||r===null||Vn(r,r.return)),l=Ol(),c=Zo,g=(i&335544064)===i,E=t.memoizedProps,Zo=g&&ma(E.default,E.update)!=="none",Jn(e,t,i),$n(t),g&&r!==null&&Ue&&(t.flags|=4),Zo=c,Ue=l;break;case 21:break;case 7:l&512&&(je||r===null||Vn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Jn(e,t,i),$n(t)}}function $n(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(rv(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(od(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(sd(l))break;l=l.return}var g=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,N=cd(t);wu(t,N,E,g);break;case 5:var K=i.stateNode;i.flags&32&&(Ha(K,""),i.flags&=-33);var ot=cd(t);wu(t,ot,K,g);break;case 3:case 4:var vt=i.stateNode.containerInfo,k=cd(t);fd(t,k,vt,g);break;default:throw Error(s(161))}}catch(it){Je(t,t.return,it)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function yv(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;yv(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,ks=!0,e.reset(),ks=!1),t=t.sibling}}function Rs(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)Mv(e,t),e=e.sibling;else dv(e)}function Mv(t,e){var i=t.alternate;if(i===null)dd(t,!1);else switch(t.tag){case 3:if(_d=aa=!1,lv(),Rs(e,t),!aa&&!Lu){if(t=ea,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];u_(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),_d=!0}ea=null;break;case 5:Rs(e,t);break;case 4:r=aa,aa=!1,Rs(e,t),aa&&(Lu=!0),aa=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?dd(t,!1):Rs(e,t));break;case 30:r=aa,l=lv(),aa=!1,Rs(e,t),aa&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;e=pa(c,g),g=pa(i.memoizedProps,g);var E=ma(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,ai=0,e=gd(t,i,e,g,E,c,!0),ai!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Os(t,t.memoizedProps.onUpdate),ea=l):l!==null&&(l.push.apply(l,ea),ea=l),aa=(t.flags&32)!==0?!0:r;break;default:Rs(e,t)}}function ra(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)pv(t,e.alternate,e),e=e.sibling}function er(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:tr(4,i,i.return),er(i,r);break;case 1:Vn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&iv(i,i.return,l),er(i,r);break;case 27:(r&2)!==0&&y_(i.stateNode,i.type,i.memoizedProps);case 5:Vn(i,i.return),i.tag!==5&&i.tag!==27||jo(i),er(i,r);break;case 6:jo(i);break;case 26:Vn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||je||l.parentNode.removeChild(l),er(i,r);break;case 22:i.memoizedState===null&&er(i,r);break;case 30:Vn(i,i.return),er(i,r);break;case 7:Vn(i,i.return);default:er(i,r)}t=t.sibling}}function Gi(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,g=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Gi(l,c,i),Wo(4,c);break;case 1:if(Gi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ot){Je(r,r.return,ot)}if(r=c,l=r.updateQueue,l!==null){var N=r.stateNode;try{var K=l.shared.hiddenCallbacks;if(K!==null)for(l.shared.hiddenCallbacks=null,l=0;l<K.length;l++)km(K[l],N)}catch(ot){Je(r,r.return,ot)}}E&&g&64&&nv(c),ta(c,c.return);break;case 27:(i&2)!==0&&sv(c);case 5:c.tag!==5&&c.tag!==27||av(c),Gi(l,c,i),E&&r===null&&g&4&&ld(c),ta(c,c.return);break;case 6:av(c);break;case 26:N=c.stateNode,c.memoizedState!==null||N===null||On||ah(al(N.ownerDocument),c.type,N),Gi(l,c,i),E&&r===null&&g&4&&ld(c),ta(c,c.return);break;case 12:Gi(l,c,i);break;case 31:Gi(l,c,i),E&&g&4&&_v(l,c);break;case 13:Gi(l,c,i),E&&g&4&&xv(l,c);break;case 22:c.memoizedState===null&&Gi(l,c,i),ta(c,c.return);break;case 30:Gi(l,c,i),ta(c,c.return);break;case 7:ta(c,c.return);default:Gi(l,c,i)}e=e.sibling}}function yd(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Oo(i))}function Md(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Oo(t))}function Di(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)Ev(t,e,i,r),e=e.sibling;else l&&fv(e)}function Ev(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Nu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:Di(t,e,i,r),c&2048&&Wo(9,e);break;case 1:Di(t,e,i,r);break;case 3:Di(t,e,i,r),l&&_d&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&Oo(c)));break;case 12:if(c&2048){Di(t,e,i,r),c=e.stateNode;try{var g=e.memoizedProps,E=g.id,N=g.onPostCommit;typeof N=="function"&&N(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(K){Je(e,e.return,K)}}else Di(t,e,i,r);break;case 31:Di(t,e,i,r);break;case 13:Di(t,e,i,r);break;case 23:break;case 22:g=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&Nu(E),g._visibility&2?Di(t,e,i,r):Ko(t,e)):(l&&E!==null&&E.memoizedState!==null&&Nu(e),g._visibility&2?Di(t,e,i,r):(g._visibility|=2,Cs(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&yd(E,e);break;case 24:Di(t,e,i,r),c&2048&&Md(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(na(c.child,!0),na(e.child,!0))),Di(t,e,i,r);break;default:Di(t,e,i,r)}}function Cs(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,g=e,E=i,N=r,K=g.flags;switch(g.tag){case 0:case 11:case 15:Cs(c,g,E,N,l),Wo(8,g);break;case 23:break;case 22:var ot=g.stateNode;g.memoizedState!==null?ot._visibility&2?Cs(c,g,E,N,l):Ko(c,g):(ot._visibility|=2,Cs(c,g,E,N,l)),l&&K&2048&&yd(g.alternate,g);break;case 24:Cs(c,g,E,N,l),l&&K&2048&&Md(g.alternate,g);break;default:Cs(c,g,E,N,l)}e=e.sibling}}function Ko(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:Ko(i,r),l&2048&&yd(r.alternate,r);break;case 24:Ko(i,r),l&2048&&Md(r.alternate,r);break;default:Ko(i,r)}e=e.sibling}}var Vr=8192;function Gr(t,e,i){if(t.subtreeFlags&Vr)for(t=t.child;t!==null;)Tv(t,e,i),t=t.sibling}function Tv(t,e,i){switch(t.tag){case 26:Gr(t,e,i),t.flags&Vr&&(t.memoizedState!==null?tM(i,Vi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&U_(i,t)));break;case 5:Gr(t,e,i),t.flags&Vr&&(t=t.stateNode,(e&335544128)===e&&U_(i,t));break;case 3:case 4:var r=Vi;Vi=al(t.stateNode.containerInfo),Gr(t,e,i),Vi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Vr,Vr=16777216,Gr(t,e,i),Vr=r):Gr(t,e,i));break;case 30:if((t.flags&Vr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,di===null&&(di=new Map),di.set(r,l)}Gr(t,e,i);break;default:Gr(t,e,i)}}function bv(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Qo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];Pn=r,Rv(r,t)}bv(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Av(t),t=t.sibling}function Av(t){switch(t.tag){case 0:case 11:case 15:Qo(t),t.flags&2048&&tr(9,t,t.return);break;case 3:Qo(t);break;case 12:Qo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,zu(t)):Qo(t);break;default:Qo(t)}}function zu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];Pn=r,Rv(r,t)}bv(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:tr(8,e,e.return),zu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,zu(e));break;default:zu(e)}t=t.sibling}}function Rv(t,e){for(;Pn!==null;){var i=Pn;switch(i.tag){case 0:case 11:case 15:tr(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Oo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,Pn=r;else t:for(i=t;Pn!==null;){r=Pn;var l=r.sibling,c=r.return;if(gv(r),r===i){Pn=null;break t}if(l!==null){l.return=c,Pn=l;break t}Pn=c}}}var ZS={getCacheForType:function(t){var e=Bn(Mn),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Bn(Mn).controller.signal}},KS=typeof WeakMap=="function"?WeakMap:Map,qe=0,sn=null,Ce=null,Ne=0,Qe=0,hi=null,nr=!1,ws=!1,Ed=!1,Ta=0,xn=0,ir=0,Xr=0,Iu=0,pi=0,Ds=0,Jo=null,si=null,Td=!1,Bu=0,Cv=0,Fu=1/0,Hu=null,ar=null,gn=0,Xi=null,kr=null,sa=0,bd=0,Ad=null,wv=null,Us=null,Ns=null,Ls=null,$o=0,Vu=null;function mi(){return(qe&2)!==0&&Ne!==0?Ne&-Ne:yt.T!==null?zd():Rt()}function Dv(){if(pi===0)if((Ne&536870912)===0||Ae){var t=ni;ni<<=1,(ni&3932160)===0&&(ni=262144),pi=t}else pi=536870912;return t=Fn.current,t!==null&&(t.flags|=32),pi}function Os(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=c_(pa(t.memoizedProps,i))),Ns===null&&(Ns=[]),Ns.push(e.bind(null,r))}}function oi(t,e,i){(t===sn&&(Qe===2||Qe===9)||t.cancelPendingCommit!==null)&&(Ps(t,0),rr(t,Ne,pi,!1)),Re(t,i),((qe&2)===0||t!==sn)&&(t===sn&&((qe&2)===0&&(Xr|=i),xn===4&&rr(t,Ne,pi,!1)),oa(t))}function Uv(t,e,i){if((qe&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Bt(t,e),l=r?$S(t,e):Cd(t,e,!0),c=r;do{if(l===0){ws&&!r&&rr(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!QS(i)){l=Cd(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){e=g;t:{var E=t;l=Jo;var N=E.current.memoizedState.isDehydrated;if(N&&(Ps(E,g).flags|=256),g=Cd(E,g,!1),g!==2&&g!==6){if(Ed&&!N){E.errorRecoveryDisabledLanes|=c,Xr|=c,l=4;break t}c=si,si=l,c!==null&&(si===null?si=c:si.push.apply(si,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){Ps(t,0),rr(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:rr(r,e,pi,!nr);break t;case 2:si=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=Bu+300-G(),10<l)){if(rr(r,e,pi,!nr),ht(r,0,!0)!==0)break t;sa=e,r.timeoutHandle=Wd(Nv.bind(null,r,i,si,Hu,Td,e,pi,Xr,Ds,nr,c,"Throttled",-0,0),l);break t}Nv(r,i,si,Hu,Td,e,pi,Xr,Ds,nr,c,null,-0,0)}}break}while(!0);oa(t)}function Nv(t,e,i,r,l,c,g,E,N,K,ot,vt,k,it){t.timeoutHandle=-1;var It=e.subtreeFlags,Jt=(c&335544064)===c;if(vt=null,(Jt||It&8192||(It&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qi},di=null,Tv(e,c,vt),Jt&&(It=vt,Jt=t.containerInfo,Jt=(Jt.nodeType===9?Jt:Jt.ownerDocument).__reactViewTransition,Jt!=null&&(It.count++,It.waitingForViewTransition=!0,It=ol.bind(It),Jt.finished.then(It,It))),It=(c&62914560)===c?Bu-G():(c&4194048)===c?Cv-G():0,It=eM(vt,It),It!==null)){sa=c,t.cancelPendingCommit=It(Hv.bind(null,t,e,c,i,r,l,g,E,N,K,ot,vt,null,k,it)),rr(t,c,g,!K);return}Hv(t,e,c,i,r,l,g,E,N,K,ot,vt)}function QS(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!ci(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function rr(t,e,i,r){e=Qt(t,e),e&=~Iu,e&=~Xr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-yn(l),g=1<<c;r[c]=-1,l&=~g}i!==0&&A(t,i,e)}function Gu(){return(qe&6)===0?(tl(0),!1):!0}function Rd(){if(Ce!==null){if(Qe===0)var t=Ce.return;else t=Ce,_a=Ur=null,Pf(t),ys=null,Io=0,t=Ce;for(;t!==null;)ev(t.alternate,t),t=t.return;Ce=null}}function Ps(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,yy(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),sa=0,Rd(),sn=t,Ce=i=ga(t.current,null),Ne=e,Qe=0,hi=null,nr=!1,ws=Bt(t,e),Ed=!1,Ds=pi=Iu=Xr=ir=xn=0,si=Jo=null,Td=!1,Ta=Qt(t,e),Kl(),i}function Lv(t,e){_e=null,yt.H=yu,e===Ss||e===ou?(e=Hm(),Qe=3):e===Mf?(e=Hm(),Qe=4):Qe=e===Kf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,hi=e,Ce===null&&(xn=1,Mu(t,Ai(e,t.current)))}function Ov(){var t=Fn.current;return t===null?!0:(Ne&4194048)===Ne?kn===null:(Ne&62914560)===Ne||(Ne&536870912)!==0?t===kn:!1}function Pv(){var t=yt.H;return yt.H=yu,t===null?yu:t}function zv(){var t=yt.A;return yt.A=ZS,t}function Xu(){xn=4,nr||(Ne&4194048)!==Ne&&Fn.current!==null||(ws=!0),(ir&134217727)===0&&(Xr&134217727)===0||sn===null||rr(sn,Ne,pi,!1)}function Cd(t,e,i){var r=qe;qe|=2;var l=Pv(),c=zv();(sn!==t||Ne!==e)&&(Hu=null,Ps(t,e)),e=!1;var g=xn;t:do try{if(Qe!==0&&Ce!==null){var E=Ce,N=hi;switch(Qe){case 8:Rd(),g=6;break t;case 3:case 2:case 9:case 6:Fn.current===null&&(e=!0);var K=Qe;if(Qe=0,hi=null,zs(t,E,N,K),i&&ws){g=0;break t}break;default:K=Qe,Qe=0,hi=null,zs(t,E,N,K)}}JS(),g=xn;break}catch(ot){Lv(t,ot)}while(!0);return e&&t.shellSuspendCounter++,_a=Ur=null,qe=r,yt.H=l,yt.A=c,Ce===null&&(sn=null,Ne=0,Kl()),g}function JS(){for(;Ce!==null;)Iv(Ce)}function $S(t,e){var i=qe;qe|=2;var r=Pv(),l=zv();sn!==t||Ne!==e?(Hu=null,Fu=G()+500,Ps(t,e)):ws=Bt(t,e);t:do try{if(Qe!==0&&Ce!==null){e=Ce;var c=hi;e:switch(Qe){case 1:Qe=0,hi=null,zs(t,e,c,1);break;case 2:case 9:if(Bm(c)){Qe=0,hi=null,Bv(e);break}e=function(){Qe!==2&&Qe!==9||sn!==t||(Qe=7),oa(t)},c.then(e,e);break t;case 3:Qe=7;break t;case 4:Qe=5;break t;case 7:Bm(c)?(Qe=0,hi=null,Bv(e)):(Qe=0,hi=null,zs(t,e,c,7));break;case 5:var g=null;switch(Ce.tag){case 26:g=Ce.memoizedState;case 5:case 27:var E=Ce;if(g?w_(g):E.stateNode.complete){Qe=0,hi=null;var N=E.sibling;if(N!==null)Ce=N;else{var K=E.return;K!==null?(Ce=K,ku(K)):Ce=null}break e}}Qe=0,hi=null,zs(t,e,c,5);break;case 6:Qe=0,hi=null,zs(t,e,c,6);break;case 8:Rd(),xn=6;break t;default:throw Error(s(462))}}ty();break}catch(ot){Lv(t,ot)}while(!0);return _a=Ur=null,yt.H=r,yt.A=l,qe=i,Ce!==null?0:(sn=null,Ne=0,Kl(),xn)}function ty(){for(;Ce!==null&&!Pt();)Iv(Ce)}function Iv(t){var e=$g(t.alternate,t,Ta);t.memoizedProps=t.pendingProps,e===null?ku(t):Ce=e}function Bv(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=Yg(i,e,e.pendingProps,e.type,void 0,Ne);break;case 11:e=Yg(i,e,e.pendingProps,e.type.render,e.ref,Ne);break;case 5:Pf(e);var r=e;r===Ln&&(Ae?(nu(r),r.tag===5&&r.stateNode!=null&&(ln=r.stateNode)):(nu(r),Ae=!0));default:ev(i,e),e=Ce=Rm(e,Ta),e=$g(i,e,Ta)}t.memoizedProps=t.pendingProps,e===null?ku(t):Ce=e}function zs(t,e,i,r){_a=Ur=null,Pf(e),ys=null,Io=0;var l=e.return;try{if(VS(t,l,e,i,Ne)){xn=1,Mu(t,Ai(i,t.current)),Ce=null;return}}catch(c){if(l!==null)throw Ce=l,c;xn=1,Mu(t,Ai(i,t.current)),Ce=null;return}e.flags&32768?(Ae||r===1?t=!0:ws||(Ne&536870912)!==0?t=!1:(nr=t=!0,(r===2||r===9||r===3||r===6)&&(r=Fn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Fv(e,t)):ku(e)}function ku(t){var e=t;do{if((e.flags&32768)!==0){Fv(e,nr);return}t=e.return;var i=qS(e.alternate,e,Ta);if(i!==null){Ce=i;return}if(e=e.sibling,e!==null){Ce=e;return}Ce=e=t}while(e!==null);xn===0&&(xn=5)}function Fv(t,e){do{var i=YS(t.alternate,t);if(i!==null){i.flags&=32767,Ce=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){Ce=t;return}Ce=t=i}while(t!==null);xn=6,Ce=null}function Hv(t,e,i,r,l,c,g,E,N,K,ot,vt){t.cancelPendingCommit=null;do qu();while(gn!==0);if((qe&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===sn&&(Ce=sn=null,Ne=0),kr=e,Xi=t,sa=i,Ad=l,wv=r,ey(t,e,i,g,E,N,vt)}}function ey(t,e,i,r,l,c,g){var E=e.lanes|e.childLanes;if(bd=E,E|=uf,be(t,i,E,r,l,c),Ns=null,(i&335544064)===i?(Ls=wS(t),r=10262):(Ls=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,oy(bt,function(){return Nd(),null})):(t.callbackNode=null,t.callbackPriority=0),Du=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null,l=qt.p,qt.p=2,c=qe,qe|=4;try{WS(t,e,i)}finally{qe=c,qt.p=l,yt.T=r}}gn=1,Du?Us=Ry(g,t.containerInfo,Ls,wd,Dd,iy,Ud,Nd,ny):(wd(),Dd(),Ud())}function ny(t){if(gn!==0){var e=Xi.onRecoverableError;e(t,{componentStack:null})}}function iy(){gn===3&&(gn=0,Mv(kr,Xi),gn=4)}function wd(){if(gn===1){gn=0;var t=Xi,e=kr,i=sa,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null;var l=qt.p;qt.p=2;var c=qe;qe|=4;try{Zo=Lu=!1,Sv(e,t,i),i=kd;var g=vm(t.containerInfo),E=i.focusedElem,N=i.selectionRange;if(g!==E&&E&&E.ownerDocument&&gm(E.ownerDocument.documentElement,E)){if(N!==null&&af(E)){var K=N.start,ot=N.end;if(ot===void 0&&(ot=K),"selectionStart"in E)E.selectionStart=K,E.selectionEnd=Math.min(ot,E.value.length);else{var vt=E.ownerDocument||document,k=vt&&vt.defaultView||window;if(k.getSelection){var it=k.getSelection(),It=E.textContent.length,Jt=Math.min(N.start,It),xe=N.end===void 0?Jt:Math.min(N.end,It);!it.extend&&Jt>xe&&(g=xe,xe=Jt,Jt=g);var Z=mm(E,Jt),H=mm(E,xe);if(Z&&H&&(it.rangeCount!==1||it.anchorNode!==Z.node||it.anchorOffset!==Z.offset||it.focusNode!==H.node||it.focusOffset!==H.offset)){var et=vt.createRange();et.setStart(Z.node,Z.offset),it.removeAllRanges(),Jt>xe?(it.addRange(et),it.extend(H.node,H.offset)):(et.setEnd(H.node,H.offset),it.addRange(et))}}}}for(vt=[],it=E;it=it.parentNode;)it.nodeType===1&&vt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<vt.length;E++){var gt=vt[E];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}ks=!!Xd,kd=Xd=null}finally{qe=c,qt.p=l,yt.T=r}}t.current=e,gn=2}}function Dd(){if(gn===2){gn=0;var t=Xi,e=kr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=yt.T,yt.T=null;var r=qt.p;qt.p=2;var l=qe;qe|=4;try{pv(t,e.alternate,e)}finally{qe=l,qt.p=r,yt.T=i}}gn=3}}function Ud(){if(gn===4||gn===3){gn=0;var t=Us;Us=null,pe();var e=Xi,i=kr,r=sa,l=wv,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?gn=5:(gn=0,kr=Xi=null,Vv(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(ar=null),Y(r),i=i.stateNode,Pe&&typeof Pe.onCommitFiberRoot=="function")try{Pe.onCommitFiberRoot(ye,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=yt.T,c=qt.p,qt.p=2,yt.T=null;try{for(var g=e.onRecoverableError,E=0;E<l.length;E++){var N=l[E];g(N.value,{componentStack:N.stack})}}finally{yt.T=i,qt.p=c}}if(l=Ns,g=Ls,Ls=null,l!==null&&(Ns=null,g===null&&(g=[]),t!==null))for(N=0;N<l.length;N++)i=(0,l[N])(g),i!==void 0&&t.finished.finally(i);(sa&3)!==0&&qu(),oa(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===Vu?$o++:($o=0,Vu=e):($o=0,Vu=null),tl(0)}}function Vv(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Oo(e)))}function qu(){return Us!==null&&(Us.skipTransition(),Us=null),wd(),Dd(),Ud(),Nd()}function Nd(){if(gn!==5)return!1;var t=Xi,e=bd;bd=0;var i=Y(sa),r=yt.T,l=qt.p;try{qt.p=32>i?32:i,yt.T=null,i=Ad,Ad=null;var c=Xi,g=sa;if(gn=0,kr=Xi=null,sa=0,(qe&6)!==0)throw Error(s(331));var E=qe;if(qe|=4,Av(c.current),Ev(c,c.current,g,i),qe=E,tl(0,!1),Pe&&typeof Pe.onPostCommitFiberRoot=="function")try{Pe.onPostCommitFiberRoot(ye,c)}catch{}return!0}finally{qt.p=l,yt.T=r,Vv(t,e)}}function Gv(t,e,i){e=Ai(i,e),e=Zf(t.stateNode,e,2),t=Ka(t,e,2),t!==null&&(Re(t,2),oa(t))}function Je(t,e,i){if(t.tag===3)Gv(t,t,i);else for(;e!==null;){if(e.tag===3){Gv(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ar===null||!ar.has(r))){t=Ai(i,t),i=Bg(2),r=Ka(e,i,2),r!==null&&(Fg(i,r,e,t),Re(r,2),oa(r));break}}e=e.return}}function Ld(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new KS;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(Ed=!0,l.add(i),t=ay.bind(null,t,e,i),e.then(t,t))}function ay(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,sn===t&&(Ne&i)===i&&((xn===4||xn===3&&(Ne&62914560)===Ne&&300>G()-Bu)&&(qe&2)===0?Ps(t,0):Iu|=i,Ds===Ne&&(Ds=0)),oa(t)}function Xv(t,e){e===0&&(e=on()),t=Cr(t,e),t!==null&&(Re(t,e),oa(t))}function ry(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),Xv(t,i)}function sy(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),Xv(t,i)}function oy(t,e){return ae(t,e)}var Is=null,Bs=null,Od=!1,Yu=!1,Pd=!1,sr=0;function oa(t){t!==Bs&&t.next===null&&(Bs===null?Is=Bs=t:Bs=Bs.next=t),Yu=!0,Od||(Od=!0,uy())}function tl(t,e){if(!Pd&&Yu){Pd=!0;do for(var i=!1,r=Is;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var g=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-yn(42|t)+1)-1,c&=l&~(g&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,Wv(r,c))}else c=Ne,c=ht(r,r===sn?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Bt(r,c)||(i=!0,Wv(r,c));r=r.next}while(i);Pd=!1}}function ly(){kv()}function kv(){Yu=Od=!1;var t=0;sr!==0&&Sy()&&(t=sr);for(var e=G(),i=null,r=Is;r!==null;){var l=r.next,c=qv(r,e);c===0?(r.next=null,i===null?Is=l:i.next=l,l===null&&(Bs=i)):(i=r,(t!==0||(c&3)!==0)&&(Yu=!0)),r=l}gn!==0&&gn!==5||tl(t),sr!==0&&(sr=0)}function qv(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-yn(c),E=1<<g,N=l[g];N===-1?((E&i)===0||(E&r)!==0)&&(l[g]=ue(E,e)):N<=e&&(t.expiredLanes|=E),c&=~E}if(e=sn,i=Ne,i=ht(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(Qe===2||Qe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Kt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Bt(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&Kt(r),Y(i)){case 2:case 8:i=Gt;break;case 32:i=bt;break;case 268435456:i=Xt;break;default:i=bt}return r=Yv.bind(null,t),i=ae(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&Kt(r),t.callbackPriority=2,t.callbackNode=null,2}function Yv(t,e){if(gn!==0&&gn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(qu()&&t.callbackNode!==i)return null;var r=Ne;return r=ht(t,t===sn?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Uv(t,r,e),qv(t,G()),t.callbackNode!=null&&t.callbackNode===i?Yv.bind(null,t):null)}function Wv(t,e){if(qu())return null;Uv(t,e,!0)}function uy(){My(function(){(qe&6)!==0?ae(Ct,ly):kv()})}function zd(){if(sr===0){var t=Or;t===0&&(t=Ii,Ii<<=1,(Ii&261888)===0&&(Ii=256)),sr=t}return sr}function jv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Gl(t)}function cy(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=jv((l[Wt]||null).action),g=r.submitter;g&&(e=(e=g[Wt]||null)?jv(e.formAction):g.getAttribute("formAction"),e!==null&&(c=e,g=null));var E=new Yl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(sr!==0){var N=new FormData(l,g);kf(i,{pending:!0,data:N,method:l.method,action:c},null,N)}}else typeof c=="function"&&(E.preventDefault(),N=new FormData(l,g),kf(i,{pending:!0,data:N,method:l.method,action:c},c,N))},currentTarget:l}]})}}for(var Id=0;Id<lf.length;Id++){var Bd=lf[Id],fy=Bd.toLowerCase(),dy=Bd[0].toUpperCase()+Bd.slice(1);Fi(fy,"on"+dy)}Fi(Sm,"onAnimationEnd"),Fi(ym,"onAnimationIteration"),Fi(Mm,"onAnimationStart"),Fi("dblclick","onDoubleClick"),Fi("focusin","onFocus"),Fi("focusout","onBlur"),Fi(yS,"onTransitionRun"),Fi(MS,"onTransitionStart"),Fi(ES,"onTransitionCancel"),Fi(Em,"onTransitionEnd"),tn("onMouseEnter",["mouseout","mouseover"]),tn("onMouseLeave",["mouseout","mouseover"]),tn("onPointerEnter",["pointerout","pointerover"]),tn("onPointerLeave",["pointerout","pointerover"]),vn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),vn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),vn("onBeforeInput",["compositionend","keypress","textInput","paste"]),vn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),vn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),vn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var el="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(el));function Zv(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var g=r.length-1;0<=g;g--){var E=r[g],N=E.instance,K=E.currentTarget;if(E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=K;try{c(l)}catch(ot){Zl(ot)}l.currentTarget=null,c=N}else for(g=0;g<r.length;g++){if(E=r[g],N=E.instance,K=E.currentTarget,E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=K;try{c(l)}catch(ot){Zl(ot)}l.currentTarget=null,c=N}}}}function we(t,e){var i=e[ie];i===void 0&&(i=e[ie]=new Set);var r=t+"__bubble";i.has(r)||(Kv(e,t,2,!1),i.add(r))}function Fd(t,e,i){var r=0;e&&(r|=4),Kv(i,t,r,e)}var Wu="_reactListening"+Math.random().toString(36).slice(2);function Hd(t){if(!t[Wu]){t[Wu]=!0,Ke.forEach(function(i){i!=="selectionchange"&&(hy.has(i)||Fd(i,!1,t),Fd(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Wu]||(e[Wu]=!0,Fd("selectionchange",!1,e))}}function Kv(t,e,i,r){switch(F_(e)){case 2:var l=rM;break;case 8:l=sM;break;default:l=sh}i=l.bind(null,e,i,t),l=void 0,!Wc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Vd(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var E=r.stateNode.containerInfo;if(E===l)break;if(g===4)for(g=r.return;g!==null;){var N=g.tag;if((N===3||N===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;E!==null;){if(g=Ie(E),g===null)return;if(N=g.tag,N===5||N===6||N===26||N===27){r=c=g;continue t}E=E.parentNode}}r=r.return}Kp(function(){var K=c,ot=qc(i),vt=[];t:{var k=Tm.get(t);if(k!==void 0){var it=Yl,It=t;switch(t){case"keypress":if(kl(i)===0)break t;case"keydown":case"keyup":it=Qx;break;case"focusin":It="focus",it=Qc;break;case"focusout":It="blur",it=Qc;break;case"beforeblur":case"afterblur":it=Qc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=$p;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=Fx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=nS;break;case Sm:case ym:case Mm:it=Gx;break;case Em:it=aS;break;case"scroll":case"scrollend":it=Ix;break;case"wheel":it=sS;break;case"copy":case"cut":case"paste":it=kx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=em;break;case"submit":it=tS;break;case"toggle":case"beforetoggle":it=lS}var Jt=(e&4)!==0,xe=!Jt&&(t==="scroll"||t==="scrollend"),Z=Jt?k!==null?k+"Capture":null:k;Jt=[];for(var H=K,et;H!==null;){var gt=H;if(et=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||et===null||Z===null||(gt=Eo(H,Z),gt!=null&&Jt.push(nl(H,gt,et))),xe)break;H=H.return}0<Jt.length&&(k=new it(k,It,null,i,ot),vt.push({event:k,listeners:Jt}))}}if((e&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",it&&i!==kc&&(It=i.relatedTarget||i.fromElement)&&(Ie(It)||It[ne]))break t;(k||it)&&(It=ot.window===ot?ot:(it=ot.ownerDocument)?it.defaultView||it.parentWindow:window,k?(it=i.relatedTarget||i.toElement,k=K,it=it?Ie(it):null,it!==null&&(xe=f(it),Jt=it.tag,it!==xe||Jt!==5&&Jt!==27&&Jt!==6)&&(it=null)):(k=null,it=K),k!==it&&(Jt=$p,gt="onMouseLeave",Z="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Jt=em,gt="onPointerLeave",Z="onPointerEnter",H="pointer"),xe=k==null?It:pn(k),et=it==null?It:pn(it),It=new Jt(gt,H+"leave",k,i,ot),It.target=xe,It.relatedTarget=et,gt=null,Ie(ot)===K&&(Jt=new Jt(Z,H+"enter",it,i,ot),Jt.target=et,Jt.relatedTarget=xe,gt=Jt),xe=gt,Jt=k&&it?B(k,it,py):null,k!==null&&Qv(vt,It,k,Jt,!1),it!==null&&xe!==null&&Qv(vt,xe,it,Jt,!0)))}t:{if(k=K?pn(K):window,it=k.nodeName&&k.nodeName.toLowerCase(),it==="select"||it==="input"&&k.type==="file")var jt=um;else if(om(k))if(cm)jt=_S;else{jt=gS;var Le=mS}else it=k.nodeName,!it||it.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?K&&Xc(K.elementType)&&(jt=um):jt=vS;if(jt&&(jt=jt(t,K))){lm(vt,jt,i,ot);break t}Le&&Le(t,k,K)}switch(Le=K?pn(K):window,t){case"focusin":(om(Le)||Le.contentEditable==="true")&&(ds=Le,rf=K,Uo=null);break;case"focusout":Uo=rf=ds=null;break;case"mousedown":sf=!0;break;case"contextmenu":case"mouseup":case"dragend":sf=!1,_m(vt,i,ot);break;case"selectionchange":if(SS)break;case"keydown":case"keyup":_m(vt,i,ot)}var re;if($c)t:{switch(t){case"compositionstart":var ce="onCompositionStart";break t;case"compositionend":ce="onCompositionEnd";break t;case"compositionupdate":ce="onCompositionUpdate";break t}ce=void 0}else fs?rm(t,i)&&(ce="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ce="onCompositionStart");ce&&(nm&&i.locale!=="ko"&&(fs||ce!=="onCompositionStart"?ce==="onCompositionEnd"&&fs&&(re=Qp()):(Va=ot,jc="value"in Va?Va.value:Va.textContent,fs=!0)),Le=ju(K,ce),0<Le.length&&(ce=new tm(ce,t,null,i,ot),vt.push({event:ce,listeners:Le}),re?ce.data=re:(re=sm(i),re!==null&&(ce.data=re)))),(re=cS?fS(t,i):dS(t,i))&&(ce=ju(K,"onBeforeInput"),0<ce.length&&(Le=new tm("onBeforeInput","beforeinput",null,i,ot),vt.push({event:Le,listeners:ce}),Le.data=re)),cy(vt,t,K,i,ot)}Zv(vt,e)})}function nl(t,e,i){return{instance:t,listener:e,currentTarget:i}}function ju(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Eo(t,i),l!=null&&r.unshift(nl(t,l,c)),l=Eo(t,e),l!=null&&r.push(nl(t,l,c))),t.tag===3)return r;t=t.return}return[]}function py(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Qv(t,e,i,r,l){for(var c=e._reactName,g=[];i!==null&&i!==r;){var E=i,N=E.alternate,K=E.stateNode;if(E=E.tag,N!==null&&N===r)break;E!==5&&E!==26&&E!==27||K===null||(N=K,l?(K=Eo(i,c),K!=null&&g.unshift(nl(i,K,N))):l||(K=Eo(i,c),K!=null&&g.push(nl(i,K,N)))),i=i.return}g.length!==0&&t.push({event:e,listeners:g})}var my=/\r\n?/g,gy=/\u0000|\uFFFD/g;function Jv(t){return(typeof t=="string"?t:""+t).replace(my,`
`).replace(gy,"")}function $v(t,e){return e=Jv(e),Jv(t)===e}function $e(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||Ha(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&Ha(t,""+r);else return;break;case"className":Tr(t,"class",r);break;case"tabIndex":Tr(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Tr(t,i,r);break;case"style":Vl(t,r,c);return;case"data":if(e!=="object"){Tr(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Gl(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&$e(t,e,"name",l.name,l,null),$e(t,e,"formEncType",l.formEncType,l,null),$e(t,e,"formMethod",l.formMethod,l,null),$e(t,e,"formTarget",l.formTarget,l,null)):($e(t,e,"encType",l.encType,l,null),$e(t,e,"method",l.method,l,null),$e(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Gl(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Qi);return;case"onScroll":r!=null&&we("scroll",t);return;case"onScrollEnd":r!=null&&we("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=Gl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":we("beforetoggle",t),we("toggle",t),ss(t,"popover",r);break;case"xlinkActuate":Ti(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ti(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ti(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ti(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ti(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ti(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ti(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ti(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ti(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ss(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=Px.get(i)||i,ss(t,i,r);else return}Ue=!0}function Gd(t,e,i,r,l,c){switch(i){case"style":Vl(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")Ha(t,r);else if(typeof r=="number"||typeof r=="bigint")Ha(t,""+r);else return;break;case"onScroll":r!=null&&we("scroll",t);return;case"onScrollEnd":r!=null&&we("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!mn.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Wt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}Ue=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):ss(t,i,r)}return}Ue=!0}function Gn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":we("error",t),we("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var g=i[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:$e(t,e,c,g,i,null)}}l&&$e(t,e,"srcSet",i.srcSet,i,null),r&&$e(t,e,"src",i.src,i,null);return;case"input":we("invalid",t);var E=c=g=l=null,N=null,K=null;for(r in i)if(i.hasOwnProperty(r)){var ot=i[r];if(ot!=null)switch(r){case"name":l=ot;break;case"type":g=ot;break;case"checked":N=ot;break;case"defaultChecked":K=ot;break;case"value":c=ot;break;case"defaultValue":E=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,e));break;default:$e(t,e,r,ot,i,null)}}ls(t,c,E,N,K,g,l,!1);return;case"select":we("invalid",t),r=g=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":g=E;break;case"multiple":r=E;default:$e(t,e,l,E,i,null)}e=c,i=g,t.multiple=!!r,e!=null?Fa(t,!!r,e,!1):i!=null&&Fa(t,!!r,i,!0);return;case"textarea":we("invalid",t),c=l=r=null;for(g in i)if(i.hasOwnProperty(g)&&(E=i[g],E!=null))switch(g){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:$e(t,e,g,E,i,null)}Fl(t,r,l,c);return;case"option":for(N in i)if(i.hasOwnProperty(N)&&(r=i[N],r!=null))switch(N){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:$e(t,e,N,r,i,null)}return;case"dialog":we("beforetoggle",t),we("toggle",t),we("cancel",t),we("close",t);break;case"iframe":case"object":we("load",t);break;case"video":case"audio":for(r=0;r<el.length;r++)we(el[r],t);break;case"image":we("error",t),we("load",t);break;case"details":we("toggle",t);break;case"embed":case"source":case"link":we("error",t),we("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in i)if(i.hasOwnProperty(K)&&(r=i[K],r!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:$e(t,e,K,r,i,null)}return;default:if(Xc(e)){for(ot in i)i.hasOwnProperty(ot)&&(r=i[ot],r!==void 0&&Gd(t,e,ot,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&$e(t,e,E,r,i,null))}var vy={};function _y(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,E=null,N=null,K=null,ot=null;for(it in i){var vt=i[it];if(i.hasOwnProperty(it)&&vt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":N=vt;default:r.hasOwnProperty(it)||$e(t,e,it,null,r,vt)}}for(var k in r){var it=r[k];if(vt=i[k],r.hasOwnProperty(k)&&(it!=null||vt!=null))switch(k){case"type":it!==vt&&(Ue=!0),c=it;break;case"name":it!==vt&&(Ue=!0),l=it;break;case"checked":it!==vt&&(Ue=!0),K=it;break;case"defaultChecked":it!==vt&&(Ue=!0),ot=it;break;case"value":it!==vt&&(Ue=!0),g=it;break;case"defaultValue":it!==vt&&(Ue=!0),E=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,e));break;default:it!==vt&&$e(t,e,k,it,r,vt)}}os(t,g,E,N,K,ot,c,l);return;case"select":it=g=E=k=null;for(c in i)if(N=i[c],i.hasOwnProperty(c)&&N!=null)switch(c){case"value":break;case"multiple":it=N;default:r.hasOwnProperty(c)||$e(t,e,c,null,r,N)}for(l in r)if(c=r[l],N=i[l],r.hasOwnProperty(l)&&(c!=null||N!=null))switch(l){case"value":c!==N&&(Ue=!0),k=c;break;case"defaultValue":c!==N&&(Ue=!0),E=c;break;case"multiple":c!==N&&(Ue=!0),g=c;default:c!==N&&$e(t,e,l,c,r,N)}e=E,i=g,r=it,k!=null?Fa(t,!!i,k,!1):!!r!=!!i&&(e!=null?Fa(t,!!i,e,!0):Fa(t,!!i,i?[]:"",!1));return;case"textarea":it=k=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:$e(t,e,E,null,r,l)}for(g in r)if(l=r[g],c=i[g],r.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(Ue=!0),k=l;break;case"defaultValue":l!==c&&(Ue=!0),it=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&$e(t,e,g,l,r,c)}Bl(t,k,it);return;case"option":for(var It in i)if(k=i[It],i.hasOwnProperty(It)&&k!=null&&!r.hasOwnProperty(It))switch(It){case"selected":t.selected=!1;break;default:$e(t,e,It,null,r,k)}for(N in r)if(k=r[N],it=i[N],r.hasOwnProperty(N)&&k!==it&&(k!=null||it!=null))switch(N){case"selected":k!==it&&(Ue=!0),t.selected=k&&typeof k!="function"&&typeof k!="symbol";break;default:$e(t,e,N,k,r,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Jt in i)k=i[Jt],i.hasOwnProperty(Jt)&&k!=null&&!r.hasOwnProperty(Jt)&&$e(t,e,Jt,null,r,k);for(K in r)if(k=r[K],it=i[K],r.hasOwnProperty(K)&&k!==it&&(k!=null||it!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(s(137,e));break;default:$e(t,e,K,k,r,it)}return;default:if(Xc(e)){for(var xe in i)k=i[xe],i.hasOwnProperty(xe)&&k!==void 0&&!r.hasOwnProperty(xe)&&Gd(t,e,xe,void 0,r,k);for(ot in r)k=r[ot],it=i[ot],!r.hasOwnProperty(ot)||k===it||k===void 0&&it===void 0||Gd(t,e,ot,k,r,it);return}}for(var Z in i)k=i[Z],i.hasOwnProperty(Z)&&k!=null&&!r.hasOwnProperty(Z)&&$e(t,e,Z,null,r,k);for(vt in r)k=r[vt],it=i[vt],!r.hasOwnProperty(vt)||k===it||k==null&&it==null||$e(t,e,vt,k,r,it)}function t_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function xy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,g=l.initiatorType,E=l.duration;if(c&&E&&t_(g)){for(g=0,E=l.responseEnd,r+=1;r<i.length;r++){var N=i[r],K=N.startTime;if(K>E)break;var ot=N.transferSize,vt=N.initiatorType;ot&&t_(vt)&&(N=N.responseEnd,g+=ot*(N<E?1:(E-K)/(N-K)))}if(--r,e+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Xd=null,kd=null;function il(t){return t.nodeType===9?t:t.ownerDocument}function e_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function n_(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function i_(t,e,i,r){return i=il(i).createElement(t),i[Nt]=r,i[Wt]=e,Gn(i,t,e),le(i),i}function qd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Yd=null;function Sy(){var t=window.event;return t&&t.type==="popstate"?t===Yd?!1:(Yd=t,!0):(Yd=null,!1)}var Wd=typeof setTimeout=="function"?setTimeout:void 0,yy=typeof clearTimeout=="function"?clearTimeout:void 0,a_=typeof Promise=="function"?Promise:void 0,r_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Wd,My=typeof queueMicrotask=="function"?queueMicrotask:typeof a_<"u"?function(t){return a_.resolve(null).then(t).catch(Ey)}:Wd;function Ey(t){setTimeout(function(){throw t})}function or(t){return t==="head"}function s_(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),qs(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")eh(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,eh(i);for(var c=i.firstChild;c;){var g=c.nextSibling,E=c.nodeName;c[Fe]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=g}}else i==="body"&&eh(t.ownerDocument.body);i=l}while(i);qs(e)}function o_(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function l_(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function u_(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function Ty(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function jd(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return Ty(e,i,t)}function by(t){return t.documentElement.clientHeight}function Ay(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Ry(t,e,i,r,l,c,g,E,N){var K=e.nodeType===9?e:e.ownerDocument;try{var ot=K.startViewTransition({update:function(){var k=K.defaultView,it=k.navigation&&k.navigation.transition,It=K.fonts.status;r();var Jt=[];if(It==="loaded"&&(by(K),K.fonts.status==="loading"&&Jt.push(K.fonts.ready)),It=Jt.length,t!==null)for(var xe=t.suspenseyImages,Z=0,H=0;H<xe.length;H++){var et=xe[H];if(!et.complete){var gt=et.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<k.innerHeight&&gt.left<k.innerWidth){if(Z+=D_(et),Z>Qu){Jt.length=It;break}et=new Promise(Ay.bind(et)),Jt.push(et)}}}if(0<Jt.length)return k=Promise.race([Promise.all(Jt),new Promise(function(jt){return setTimeout(jt,500)})]).then(l,l),(it?Promise.allSettled([it.finished,k]):k).then(c,c);if(l(),it)return it.finished.then(c,c);c()},types:i});K.__reactViewTransition=ot;var vt=[];return ot.ready.then(function(){for(var k=K.documentElement.getAnimations({subtree:!0}),it=0;it<k.length;it++){var It=k[it],Jt=It.effect,xe=Jt.pseudoElement;if(xe!=null&&xe.startsWith("::view-transition")){vt.push(It),It=Jt.getKeyframes();for(var Z=xe=void 0,H=!0,et=0;et<It.length;et++){var gt=It[et],jt=gt.width;if(xe===void 0)xe=jt;else if(xe!==jt){H=!1;break}if(jt=gt.height,Z===void 0)Z=jt;else if(Z!==jt){H=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}H&&xe!==void 0&&Z!==void 0&&(Jt.setKeyframes(It),H=getComputedStyle(Jt.target,Jt.pseudoElement),H.width!==xe||H.height!==Z)&&(H=It[0],H.width=xe,H.height=Z,H=It[It.length-1],H.width=xe,H.height=Z,Jt.setKeyframes(It))}}g()},function(k){K.__reactViewTransition===ot&&(K.__reactViewTransition=null);try{if(typeof k=="object"&&k!==null)switch(k.name){case"InvalidStateError":(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null)}k!==null&&N(k)}finally{r(),l(),g()}}),ot.finished.finally(function(){for(var k=0;k<vt.length;k++)vt[k].cancel();K.__reactViewTransition===ot&&(K.__reactViewTransition=null),E()}),ot}catch{return r(),l(),g(),null}}function qr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}qr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:P({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},qr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},qr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function c_(t){return{name:t,group:new qr("group",t),imagePair:new qr("image-pair",t),old:new qr("old",t),new:new qr("new",t)}}function gi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(d_(c,t,e,i)===-1){var g=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(N){g.removeEventListener(t,e,i),typeof e=="function"?e.call(this,N):e.handleEvent(N)}),r!==null&&(l=g.removeEventListener.bind(g,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Fs(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,Cy,t,E,r)}this._eventListeners=c}};function Cy(t,e,i,r){return M(t).addEventListener(e,i,r),!1}gi.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=d_(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Fs(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,wy,t,i,l),r.splice(e,1),c!==null&&c()}};function wy(t,e,i,r){return M(t).removeEventListener(e,i,r),!1}function Fs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function f_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function d_(t,e,i,r){if(t.length===0)return-1;r=f_(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&f_(c.optionsOrUseCapture)===r)return l}return-1}gi.prototype.dispatchEvent=function(t){var e=x(this._fragmentFiber);if(e===null)return!0;e=M(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Fs(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Fs(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},gi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,h_,t,void 0,void 0)};function h_(t,e){return t.tag===6?!1:(t=M(t),Vy(t,e))}gi.prototype.focusLast=function(t){var e=[];p(this._fragmentFiber.child,!0,Zd,e,void 0,void 0);for(var i=e.length-1;0<=i&&!h_(e[i],t);i--);};function Zd(t,e){return e.push(t),!1}gi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=il(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,Dy,t,void 0,void 0))};function Dy(t,e){return t.tag===6?!1:(t=M(t),t===e||t.contains(e)?(e.blur(),!0):!1)}gi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,Uy,t,void 0,void 0)};function Uy(t,e){return t.tag===6||(t=M(t),e.observe(t)),!1}gi.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),p(this._fragmentFiber.child,!1,Ny,t,void 0,void 0);for(var i=e=0;i<ki.length;i++){var r=ki[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):ki[e++]=r}ki.length=e}};function Ny(t,e){return t.tag===6||(t=M(t),e.unobserve(t)),!1}var ki=[],Kd=!1;function Ly(t,e,i){ki.push({fragmentInstance:t,observer:e,instance:i}),Kd||(Kd=!0,Gy(function(){Kd=!1;var r=ki;ki=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}gi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Oy,t,void 0,void 0),t};function Oy(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=M(t),e.push.apply(e,t.getClientRects());return!1}gi.prototype.getRootNode=function(t){var e=x(this._fragmentFiber);return e===null?this:M(e).getRootNode(t)},gi.prototype.compareDocumentPosition=function(t){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Zd,i,void 0,void 0);var r=M(e);if(i.length===0){if(i=r,y(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=b(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=M(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=M(i[0]),l=M(i[i.length-1]);var c=y(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),N=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||N||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Py(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Py(t,e,i,r,l){var c=Ie(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=x(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=B(i,c,V),e===null?e=!1:(p(e,!0,L,c,i),c=S,S=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=B(r,c,V),e===null?e=!1:(p(e,!0,D,c,r),c=S,O=S=null,e=c!==null)),e):!1}function p_(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];p(this._fragmentFiber.child,!1,Zd,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=b(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),p_(t,i);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=M(l),p_(l,i)):M(l).scrollIntoView(t),r+=i?-1:1}};function zy(t,e){return t=M(t),m_(t,e),!1}function m_(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function g_(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Fs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var g=0,E=0;E<ki.length;E++){var N=ki[E];(N.fragmentInstance!==e||N.observer!==c||N.instance!==t)&&(ki[g++]=N)}ki.length=g,c.observe(t)}),m_(t,e))}function Iy(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Fs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Ly(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Qd(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Qd(i),ee(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function By(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Fe])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ui(t.nextSibling),t===null)break}return null}function Fy(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=Ui(t.nextSibling),t===null))return null;return t}function v_(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Ui(t.nextSibling),t===null))return null;return t}function Jd(t){return t.data==="$?"||t.data==="$~"}function $d(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Hy(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ui(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var th=null;function __(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return Ui(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function x_(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Vy(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function Gy(t){r_(function(){r_(function(e){return t(e)})})}function S_(t,e,i){switch(e=il(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function y_(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&$e(t,e,r,null,vy,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Qi&&(t.onclick=null),ee(t)}function eh(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);ee(t)}var Ni=new Map,M_=new Set;function al(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var ba=qt.d;qt.d={f:Xy,r:ky,D:qy,C:Yy,L:Wy,m:jy,X:Ky,S:Zy,M:Qy};function Xy(){var t=ba.f(),e=Gu();return t||e}function ky(t){var e=ve(t);e!==null&&e.tag===5&&e.type==="form"?Tg(e):ba.r(t)}var Hs=typeof document>"u"?null:document;function E_(t,e,i){var r=Hs;if(r&&typeof e=="string"&&e){var l=Zn(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),M_.has(l)||(M_.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Gn(e,"link",t),le(e),r.head.appendChild(e)))}}function qy(t){ba.D(t),E_("dns-prefetch",t,null)}function Yy(t,e){ba.C(t,e),E_("preconnect",t,e)}function Wy(t,e,i){ba.L(t,e,i);var r=Hs;if(r&&t&&e){var l='link[rel="preload"][as="'+Zn(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+Zn(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+Zn(i.imageSizes)+'"]')):l+='[href="'+Zn(t)+'"]';var c=l;switch(e){case"style":c=Vs(t);break;case"script":c=Gs(t)}if(!(Ni.has(c)||(t=P({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),Ni.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(rl(c))||e==="script"&&r.querySelector(sl(c))))){var g=r.createElement("link");Gn(g,"link",t),e==="style"&&(g[ze]=!0,g.onload=g.onerror=function(){rn(g)}),le(g),r.head.appendChild(g)}}}function jy(t,e){ba.m(t,e);var i=Hs;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Zn(r)+'"][href="'+Zn(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Gs(t)}if(!Ni.has(c)&&(t=P({rel:"modulepreload",href:t},e),Ni.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(sl(c)))return}r=i.createElement("link"),Gn(r,"link",t),le(r),i.head.appendChild(r)}}}function Zy(t,e,i){ba.S(t,e,i);var r=Hs;if(r&&t){var l=ke(r).hoistableStyles,c=Vs(t);e=e||"default";var g=l.get(c);if(!g){var E={loading:0,preload:null};if(g=r.querySelector(rl(c)))E.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":e},i),(i=Ni.get(c))&&nh(t,i);var N=g=r.createElement("link");le(N),Gn(N,"link",t),N._p=new Promise(function(K,ot){N.onload=K,N.onerror=ot}),N.addEventListener("load",function(){E.loading|=1}),N.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Zu(g,e,r)}g={type:"stylesheet",instance:g,count:1,state:E},l.set(c,g)}}}function Ky(t,e){ba.X(t,e);var i=Hs;if(i&&t){var r=ke(i).hoistableScripts,l=Gs(t),c=r.get(l);c||(c=i.querySelector(sl(l)),c||(t=P({src:t,async:!0},e),(e=Ni.get(l))&&ih(t,e),c=i.createElement("script"),le(c),Gn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Qy(t,e){ba.M(t,e);var i=Hs;if(i&&t){var r=ke(i).hoistableScripts,l=Gs(t),c=r.get(l);c||(c=i.querySelector(sl(l)),c||(t=P({src:t,async:!0,type:"module"},e),(e=Ni.get(l))&&ih(t,e),c=i.createElement("script"),le(c),Gn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function T_(t,e,i,r){var l=(l=Be.current)?al(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Vs(i.href),e=ke(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Vs(i.href);var c=ke(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector(rl(t)))?c._p||(g.instance=c,g.state.loading=5):(c=Ni.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},Ni.set(t,c)),Jy(l,t,c,g.state))),e&&r===null)throw Error(s(528,""));return g}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Gs(i),e=ke(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Vs(t){return'href="'+Zn(t)+'"'}function rl(t){return'link[rel="stylesheet"]['+t+"]"}function b_(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function Jy(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[ze]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[ze]=!0,e.onload=e.onerror=rn.bind(null,e),Gn(e,"link",i),le(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Gs(t){return'[src="'+Zn(t)+'"]'}function sl(t){return"script[async]"+t}function A_(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+Zn(i.href)+'"]');if(r)return e.instance=r,le(r),r;var l=P({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),le(r),Gn(r,"style",l),Zu(r,i.precedence,t),e.instance=r;case"stylesheet":l=Vs(i.href);var c=t.querySelector(rl(l));if(c)return e.state.loading|=4,e.instance=c,le(c),c;r=b_(i),(l=Ni.get(l))&&nh(r,l),c=(t.ownerDocument||t).createElement("link"),le(c);var g=c;return g._p=new Promise(function(E,N){g.onload=E,g.onerror=N}),Gn(c,"link",r),e.state.loading|=4,Zu(c,i.precedence,t),e.instance=c;case"script":return c=Gs(i.src),(l=t.querySelector(sl(c)))?(e.instance=l,le(l),l):(r=i,(l=Ni.get(c))&&(r=P({},i),ih(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),le(l),Gn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Zu(r,i.precedence,t));return e.instance}function Zu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,g=0;g<r.length;g++){var E=r[g];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function nh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function ih(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Ku=null;function R_(t,e,i){if(Ku===null){var r=new Map,l=Ku=new Map;l.set(i,r)}else l=Ku,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[Fe]||c[Nt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(e)||"";g=t+g;var E=r.get(g);E?E.push(c):r.set(g,[c])}}return r}function ah(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function $y(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function C_(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function w_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function D_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function U_(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=D_(e),t.suspenseyImages.push(e)),t=nM.bind(t),e.decode().then(t,t))}function tM(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Vs(r.href),c=e.querySelector(rl(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=ol.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,le(c);return}c=e.ownerDocument||e,r=b_(r),(l=Ni.get(l))&&nh(r,l),c=c.createElement("link"),le(c);var g=c;g._p=new Promise(function(E,N){g.onload=E,g.onerror=N}),Gn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=ol.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Qu=0;function eM(t,e){return t.stylesheets&&t.count===0&&$u(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&$u(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Qu===0&&(Qu=62500*xy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&$u(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Qu?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function N_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)$u(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function ol(){this.count--,N_(this)}function nM(){this.imgCount--,N_(this)}var Ju=null;function $u(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ju=new Map,e.forEach(iM,t),Ju=null,ol.call(t))}function iM(t,e){if(!(e.state.loading&4)){var i=Ju.get(t);if(i)var r=i.get(null);else{i=new Map,Ju.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(i.set(g.dataset.precedence,g),r=g)}r&&i.set(null,r)}l=e.instance,g=l.getAttribute("data-precedence"),c=i.get(g)||r,c===r&&i.set(null,l),i.set(g,l),this.count++,r=ol.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Xs={$$typeof:ut,Provider:null,Consumer:null,_currentValue:z,_currentValue2:z,_threadCount:0};function aM(t,e,i,r,l,c,g,E,N){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=De(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=De(0),this.hiddenUpdates=De(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=N,this.transitionTypes=null,this.incompleteTransitions=new Map}function L_(t,e,i,r,l,c,g,E,N,K,ot,vt){return t=new aM(t,e,i,g,N,K,ot,vt,E),e=1,c===!0&&(e|=24),c=ii(3,null,null,e),t.current=c,c.stateNode=t,e=xf(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},Ef(c),t}function O_(t){return t?(t=ms,t):ms}function P_(t,e,i,r,l,c){l=O_(l),r.context===null?r.context=l:r.pendingContext=l,r=Za(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Ka(t,r,e),i!==null&&(oi(i,t,e),Bo(i,t,e))}function z_(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function rh(t,e){z_(t,e),(t=t.alternate)&&z_(t,e)}function I_(t){if(t.tag===13||t.tag===31){var e=Cr(t,67108864);e!==null&&oi(e,t,67108864),rh(t,67108864)}}function B_(t){if(t.tag===13||t.tag===31){var e=mi();e=rt(e);var i=Cr(t,e);i!==null&&oi(i,t,e),rh(t,e)}}var ks=!0;function rM(t,e,i,r){var l=yt.T;yt.T=null;var c=qt.p;try{qt.p=2,sh(t,e,i,r)}finally{qt.p=c,yt.T=l}}function sM(t,e,i,r){var l=yt.T;yt.T=null;var c=qt.p;try{qt.p=8,sh(t,e,i,r)}finally{qt.p=c,yt.T=l}}function sh(t,e,i,r){if(ks){var l=oh(r);if(l===null)Vd(t,e,r,tc,i),H_(t,r);else if(lM(l,t,e,i,r))r.stopPropagation();else if(H_(t,r),e&4&&-1<oM.indexOf(t)){for(;l!==null;){var c=ve(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Wn(c.pendingLanes);if(g!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var N=1<<31-yn(g);E.entanglements[1]|=N,g&=~N}oa(c),(qe&6)===0&&(Fu=G()+500,tl(0))}}break;case 31:case 13:E=Cr(c,2),E!==null&&oi(E,c,2),Gu(),rh(c,2)}if(c=oh(r),c===null&&Vd(t,e,r,tc,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Vd(t,e,r,null,i)}}function oh(t){return t=qc(t),lh(t)}var tc=null;function lh(t){if(tc=null,t=Ie(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=d(e),t!==null)return t;t=null}else if(i===31){if(t=h(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return tc=t,null}function F_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wt()){case Ct:return 2;case Gt:return 8;case bt:case ft:return 32;case Xt:return 268435456;default:return 32}default:return 32}}var uh=!1,lr=null,ur=null,cr=null,ll=new Map,ul=new Map,fr=[],oM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function H_(t,e){switch(t){case"focusin":case"focusout":lr=null;break;case"dragenter":case"dragleave":ur=null;break;case"mouseover":case"mouseout":cr=null;break;case"pointerover":case"pointerout":ll.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ul.delete(e.pointerId)}}function cl(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=ve(e),e!==null&&I_(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function lM(t,e,i,r,l){switch(e){case"focusin":return lr=cl(lr,t,e,i,r,l),!0;case"dragenter":return ur=cl(ur,t,e,i,r,l),!0;case"mouseover":return cr=cl(cr,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return ll.set(c,cl(ll.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,ul.set(c,cl(ul.get(c)||null,t,e,i,r,l)),!0}return!1}function V_(t){var e=Ie(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=d(i),e!==null){t.blockedOn=e,zt(t.priority,function(){B_(i)});return}}else if(e===31){if(e=h(i),e!==null){t.blockedOn=e,zt(t.priority,function(){B_(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ec(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=oh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);kc=r,i.target.dispatchEvent(r),kc=null}else return e=ve(i),e!==null&&I_(e),t.blockedOn=i,!1;e.shift()}return!0}function G_(t,e,i){ec(t)&&i.delete(e)}function uM(){uh=!1,lr!==null&&ec(lr)&&(lr=null),ur!==null&&ec(ur)&&(ur=null),cr!==null&&ec(cr)&&(cr=null),ll.forEach(G_),ul.forEach(G_)}function nc(t,e){t.blockedOn===e&&(t.blockedOn=null,uh||(uh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,uM)))}var ic=null;function X_(t){ic!==t&&(ic=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ic===t&&(ic=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(lh(r||i)===null)continue;break}var c=ve(i);c!==null&&(t.splice(e,3),e-=3,kf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function qs(t){function e(N){return nc(N,t)}lr!==null&&nc(lr,t),ur!==null&&nc(ur,t),cr!==null&&nc(cr,t),ll.forEach(e),ul.forEach(e);for(var i=0;i<fr.length;i++){var r=fr[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<fr.length&&(i=fr[0],i.blockedOn===null);)V_(i),i.blockedOn===null&&fr.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],g=l[Wt]||null;if(typeof c=="function")g||X_(i);else if(g){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[Wt]||null)E=g.formAction;else if(lh(l)!==null)continue}else E=g.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),X_(i)}}}function k_(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function ch(t){this._internalRoot=t}ac.prototype.render=ch.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=mi();P_(i,r,t,e,null,null)},ac.prototype.unmount=ch.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;P_(t.current,2,null,t,null,null),Gu(),e[ne]=null}};function ac(t){this._internalRoot=t}ac.prototype.unstable_scheduleHydration=function(t){if(t){var e=Rt();t={blockedOn:null,target:t,priority:e};for(var i=0;i<fr.length&&e!==0&&e<fr[i].priority;i++);fr.splice(i,0,t),i===0&&V_(t)}};var q_=n.version;if(q_!=="19.3.1")throw Error(s(527,q_,"19.3.1"));qt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(e),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var cM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:yt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var rc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rc.isDisabled&&rc.supportsFiber)try{ye=rc.inject(cM),Pe=rc}catch{}}return dl.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Og,c=Pg,g=zg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(g=e.onRecoverableError)),e=L_(t,1,!1,null,null,i,r,null,l,c,g,k_),t[ne]=e.current,Hd(t),new ch(e)},dl.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Og,g=Pg,E=zg,N=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(g=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(N=i.formState)),e=L_(t,1,!0,e,i??null,r,l,N,c,g,E,k_),e.context=O_(null),i=e.current,r=mi(),r=rt(r),l=Za(r),l.callback=null,Ka(i,l,r),i=r,e.current.lanes=i,Re(e,i),oa(e),t[ne]=e.current,Hd(t),new ac(e)},dl.version="19.3.1",dl}var e0;function SM(){if(e0)return hh.exports;e0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),hh.exports=xM(),hh.exports}var yM=SM();const MM={turns:.5,speed:1,fade:1.4};function EM({turns:o,speed:n,fade:a}){return o?3.3/n:a}const n0={light:19,blur:50,opacity:50,size:100};function ix(o){const n=Math.min(o.naturalWidth,1024),a=Math.min(o.naturalHeight,1400),s=document.createElement("canvas");s.width=n,s.height=a;const u=s.getContext("2d",{willReadFrequently:!0});u.drawImage(o,0,0,n,a);const f=u.getImageData(0,0,n,a).data,d=(x,y)=>f[(y*n+x)*4+3]>=215;function h(x,y){for(let b=0;b<x*.18;b++){let R=0;for(let M=1;M<10;M++)y(b,M/10)&&R++;if(R>=7)return b}return-1}const v=h(n,(x,y)=>d(x,Math.floor(y*a))),m=h(n,(x,y)=>d(n-1-x,Math.floor(y*a))),_=h(a,(x,y)=>d(Math.floor(y*n),x)),p=h(a,(x,y)=>d(Math.floor(y*n),a-1-x));return Math.min(v,m,_,p)<0?[0,0,1,1]:[v/n,p/a,1-(v+m)/n,1-(_+p)/a]}function TM(o){const n=o.currentTarget,[a,s,u,f]=ix(n),d=[1-s-f,1-a-u,s,a].map(h=>Math.max(0,100*h)+"%").join(" ");n.style.clipPath="inset("+d+" round "+6.5*u+"% / "+6.5*u*n.naturalWidth/n.naturalHeight+"%)"}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ip="180",bM=0,i0=1,AM=2,ax=1,RM=2,Ua=3,yr=0,ui=1,ua=2,Sr=0,uo=1,a0=2,r0=3,s0=4,CM=5,ts=100,wM=101,DM=102,UM=103,NM=104,LM=200,OM=201,PM=202,zM=203,Wh=204,jh=205,IM=206,BM=207,FM=208,HM=209,VM=210,GM=211,XM=212,kM=213,qM=214,Zh=0,Kh=1,Qh=2,fo=3,Jh=4,$h=5,tp=6,ep=7,rx=0,YM=1,WM=2,Pa=0,jM=1,ZM=2,KM=3,QM=4,JM=5,$M=6,tE=7,sx=300,ho=301,po=302,np=303,ip=304,Bc=306,ap=1e3,ns=1001,rp=1002,Si=1003,eE=1004,sc=1005,xi=1006,vh=1007,xr=1008,Ia=1009,ox=1010,lx=1011,Tl=1012,Bp=1013,as=1014,Oa=1015,Dl=1016,Fp=1017,Hp=1018,bl=1020,ux=35902,cx=35899,fx=1021,dx=1022,Zi=1023,Al=1026,Rl=1027,hx=1028,Vp=1029,px=1030,Gp=1031,Xp=1033,wc=33776,Dc=33777,Uc=33778,Nc=33779,sp=35840,op=35841,lp=35842,up=35843,cp=36196,fp=37492,dp=37496,hp=37808,pp=37809,mp=37810,gp=37811,vp=37812,_p=37813,xp=37814,Sp=37815,yp=37816,Mp=37817,Ep=37818,Tp=37819,bp=37820,Ap=37821,Rp=36492,Cp=36494,wp=36495,Dp=36283,Up=36284,Np=36285,Lp=36286,nE=3200,iE=3201,aE=0,rE=1,La="",Oi="srgb",mo="srgb-linear",Pc="linear",nn="srgb",Ys=7680,o0=519,sE=512,oE=513,lE=514,mx=515,uE=516,cE=517,fE=518,dE=519,l0=35044,u0="300 es",ca=2e3,zc=2001;class vo{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,n);n.target=null}}}const qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let c0=1234567;const yl=Math.PI/180,Cl=180/Math.PI;function _o(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(qn[o&255]+qn[o>>8&255]+qn[o>>16&255]+qn[o>>24&255]+"-"+qn[n&255]+qn[n>>8&255]+"-"+qn[n>>16&15|64]+qn[n>>24&255]+"-"+qn[a&63|128]+qn[a>>8&255]+"-"+qn[a>>16&255]+qn[a>>24&255]+qn[s&255]+qn[s>>8&255]+qn[s>>16&255]+qn[s>>24&255]).toLowerCase()}function Oe(o,n,a){return Math.max(n,Math.min(a,o))}function kp(o,n){return(o%n+n)%n}function hE(o,n,a,s,u){return s+(o-n)*(u-s)/(a-n)}function pE(o,n,a){return o!==n?(a-o)/(n-o):0}function Ml(o,n,a){return(1-a)*o+a*n}function mE(o,n,a,s){return Ml(o,n,1-Math.exp(-a*s))}function gE(o,n=1){return n-Math.abs(kp(o,n*2)-n)}function vE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*(3-2*o))}function _E(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*o*(o*(o*6-15)+10))}function xE(o,n){return o+Math.floor(Math.random()*(n-o+1))}function SE(o,n){return o+Math.random()*(n-o)}function yE(o){return o*(.5-Math.random())}function ME(o){o!==void 0&&(c0=o);let n=c0+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function EE(o){return o*yl}function TE(o){return o*Cl}function bE(o){return(o&o-1)===0&&o!==0}function AE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function RE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function CE(o,n,a,s,u){const f=Math.cos,d=Math.sin,h=f(a/2),v=d(a/2),m=f((n+s)/2),_=d((n+s)/2),p=f((n-s)/2),x=d((n-s)/2),y=f((s-n)/2),b=d((s-n)/2);switch(u){case"XYX":o.set(h*_,v*p,v*x,h*m);break;case"YZY":o.set(v*x,h*_,v*p,h*m);break;case"ZXZ":o.set(v*p,v*x,h*_,h*m);break;case"XZX":o.set(h*_,v*b,v*y,h*m);break;case"YXY":o.set(v*y,h*_,v*b,h*m);break;case"ZYZ":o.set(v*b,v*y,h*_,h*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function oo(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ti(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const li={DEG2RAD:yl,RAD2DEG:Cl,generateUUID:_o,clamp:Oe,euclideanModulo:kp,mapLinear:hE,inverseLerp:pE,lerp:Ml,damp:mE,pingpong:gE,smoothstep:vE,smootherstep:_E,randInt:xE,randFloat:SE,randFloatSpread:yE,seededRandom:ME,degToRad:EE,radToDeg:TE,isPowerOfTwo:bE,ceilPowerOfTwo:AE,floorPowerOfTwo:RE,setQuaternionFromProperEuler:CE,normalize:ti,denormalize:oo};class Ye{constructor(n=0,a=0){Ye.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Oe(this.x,n.x,a.x),this.y=Oe(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Oe(this.x,n,a),this.y=Oe(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Oe(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Oe(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,d=this.y-n.y;return this.x=f*s-d*u+n.x,this.y=f*u+d*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ul{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,d,h){let v=s[u+0],m=s[u+1],_=s[u+2],p=s[u+3];const x=f[d+0],y=f[d+1],b=f[d+2],R=f[d+3];if(h===0){n[a+0]=v,n[a+1]=m,n[a+2]=_,n[a+3]=p;return}if(h===1){n[a+0]=x,n[a+1]=y,n[a+2]=b,n[a+3]=R;return}if(p!==R||v!==x||m!==y||_!==b){let M=1-h;const S=v*x+m*y+_*b+p*R,O=S>=0?1:-1,L=1-S*S;if(L>Number.EPSILON){const V=Math.sqrt(L),B=Math.atan2(V,S*O);M=Math.sin(M*B)/V,h=Math.sin(h*B)/V}const D=h*O;if(v=v*M+x*D,m=m*M+y*D,_=_*M+b*D,p=p*M+R*D,M===1-h){const V=1/Math.sqrt(v*v+m*m+_*_+p*p);v*=V,m*=V,_*=V,p*=V}}n[a]=v,n[a+1]=m,n[a+2]=_,n[a+3]=p}static multiplyQuaternionsFlat(n,a,s,u,f,d){const h=s[u],v=s[u+1],m=s[u+2],_=s[u+3],p=f[d],x=f[d+1],y=f[d+2],b=f[d+3];return n[a]=h*b+_*p+v*y-m*x,n[a+1]=v*b+_*x+m*p-h*y,n[a+2]=m*b+_*y+h*x-v*p,n[a+3]=_*b-h*p-v*x-m*y,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,d=n._order,h=Math.cos,v=Math.sin,m=h(s/2),_=h(u/2),p=h(f/2),x=v(s/2),y=v(u/2),b=v(f/2);switch(d){case"XYZ":this._x=x*_*p+m*y*b,this._y=m*y*p-x*_*b,this._z=m*_*b+x*y*p,this._w=m*_*p-x*y*b;break;case"YXZ":this._x=x*_*p+m*y*b,this._y=m*y*p-x*_*b,this._z=m*_*b-x*y*p,this._w=m*_*p+x*y*b;break;case"ZXY":this._x=x*_*p-m*y*b,this._y=m*y*p+x*_*b,this._z=m*_*b+x*y*p,this._w=m*_*p-x*y*b;break;case"ZYX":this._x=x*_*p-m*y*b,this._y=m*y*p+x*_*b,this._z=m*_*b-x*y*p,this._w=m*_*p+x*y*b;break;case"YZX":this._x=x*_*p+m*y*b,this._y=m*y*p+x*_*b,this._z=m*_*b-x*y*p,this._w=m*_*p-x*y*b;break;case"XZY":this._x=x*_*p-m*y*b,this._y=m*y*p-x*_*b,this._z=m*_*b+x*y*p,this._w=m*_*p+x*y*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],d=a[1],h=a[5],v=a[9],m=a[2],_=a[6],p=a[10],x=s+h+p;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(_-v)*y,this._y=(f-m)*y,this._z=(d-u)*y}else if(s>h&&s>p){const y=2*Math.sqrt(1+s-h-p);this._w=(_-v)/y,this._x=.25*y,this._y=(u+d)/y,this._z=(f+m)/y}else if(h>p){const y=2*Math.sqrt(1+h-s-p);this._w=(f-m)/y,this._x=(u+d)/y,this._y=.25*y,this._z=(v+_)/y}else{const y=2*Math.sqrt(1+p-s-h);this._w=(d-u)/y,this._x=(f+m)/y,this._y=(v+_)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Oe(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,d=n._w,h=a._x,v=a._y,m=a._z,_=a._w;return this._x=s*_+d*h+u*m-f*v,this._y=u*_+d*v+f*h-s*m,this._z=f*_+d*m+s*v-u*h,this._w=d*_-s*h-u*v-f*m,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,d=this._w;let h=d*n._w+s*n._x+u*n._y+f*n._z;if(h<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,h=-h):this.copy(n),h>=1)return this._w=d,this._x=s,this._y=u,this._z=f,this;const v=1-h*h;if(v<=Number.EPSILON){const y=1-a;return this._w=y*d+a*this._w,this._x=y*s+a*this._x,this._y=y*u+a*this._y,this._z=y*f+a*this._z,this.normalize(),this}const m=Math.sqrt(v),_=Math.atan2(m,h),p=Math.sin((1-a)*_)/m,x=Math.sin(a*_)/m;return this._w=d*p+this._w*x,this._x=s*p+this._x*x,this._y=u*p+this._y*x,this._z=f*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ct{constructor(n=0,a=0,s=0){ct.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(f0.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(f0.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,d=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,d=n.y,h=n.z,v=n.w,m=2*(d*u-h*s),_=2*(h*a-f*u),p=2*(f*s-d*a);return this.x=a+v*m+d*p-h*_,this.y=s+v*_+h*m-f*p,this.z=u+v*p+f*_-d*m,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Oe(this.x,n.x,a.x),this.y=Oe(this.y,n.y,a.y),this.z=Oe(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Oe(this.x,n,a),this.y=Oe(this.y,n,a),this.z=Oe(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Oe(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,d=a.x,h=a.y,v=a.z;return this.x=u*v-f*h,this.y=f*d-s*v,this.z=s*h-u*d,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return _h.copy(this).projectOnVector(n),this.sub(_h)}reflect(n){return this.sub(_h.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Oe(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _h=new ct,f0=new Ul;class Se{constructor(n,a,s,u,f,d,h,v,m){Se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,v,m)}set(n,a,s,u,f,d,h,v,m){const _=this.elements;return _[0]=n,_[1]=u,_[2]=h,_[3]=a,_[4]=f,_[5]=v,_[6]=s,_[7]=d,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[3],v=s[6],m=s[1],_=s[4],p=s[7],x=s[2],y=s[5],b=s[8],R=u[0],M=u[3],S=u[6],O=u[1],L=u[4],D=u[7],V=u[2],B=u[5],P=u[8];return f[0]=d*R+h*O+v*V,f[3]=d*M+h*L+v*B,f[6]=d*S+h*D+v*P,f[1]=m*R+_*O+p*V,f[4]=m*M+_*L+p*B,f[7]=m*S+_*D+p*P,f[2]=x*R+y*O+b*V,f[5]=x*M+y*L+b*B,f[8]=x*S+y*D+b*P,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],v=n[6],m=n[7],_=n[8];return a*d*_-a*h*m-s*f*_+s*h*v+u*f*m-u*d*v}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],v=n[6],m=n[7],_=n[8],p=_*d-h*m,x=h*v-_*f,y=m*f-d*v,b=a*p+s*x+u*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return n[0]=p*R,n[1]=(u*m-_*s)*R,n[2]=(h*s-u*d)*R,n[3]=x*R,n[4]=(_*a-u*v)*R,n[5]=(u*f-h*a)*R,n[6]=y*R,n[7]=(s*v-m*a)*R,n[8]=(d*a-s*f)*R,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,d,h){const v=Math.cos(f),m=Math.sin(f);return this.set(s*v,s*m,-s*(v*d+m*h)+d+n,-u*m,u*v,-u*(-m*d+v*h)+h+a,0,0,1),this}scale(n,a){return this.premultiply(xh.makeScale(n,a)),this}rotate(n){return this.premultiply(xh.makeRotation(-n)),this}translate(n,a){return this.premultiply(xh.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const xh=new Se;function gx(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function Ic(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function wE(){const o=Ic("canvas");return o.style.display="block",o}const d0={};function wl(o){o in d0||(d0[o]=!0,console.warn(o))}function DE(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const h0=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),p0=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function UE(){const o={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===nn&&(u.r=za(u.r),u.g=za(u.g),u.b=za(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===nn&&(u.r=co(u.r),u.g=co(u.g),u.b=co(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===La?Pc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return wl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return wl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[mo]:{primaries:n,whitePoint:s,transfer:Pc,toXYZ:h0,fromXYZ:p0,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Oi},outputColorSpaceConfig:{drawingBufferColorSpace:Oi}},[Oi]:{primaries:n,whitePoint:s,transfer:nn,toXYZ:h0,fromXYZ:p0,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Oi}}}),o}const Xe=UE();function za(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function co(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ws;class NE{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Ws===void 0&&(Ws=Ic("canvas")),Ws.width=n.width,Ws.height=n.height;const u=Ws.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Ws}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=Ic("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=za(f[d]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(za(a[s]/255)*255):a[s]=za(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let LE=0;class qp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:LE++}),this.uuid=_o(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(Sh(u[d].image)):f.push(Sh(u[d]))}else f=Sh(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function Sh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?NE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let OE=0;const yh=new ct;class In extends vo{constructor(n=In.DEFAULT_IMAGE,a=In.DEFAULT_MAPPING,s=ns,u=ns,f=xi,d=xr,h=Zi,v=Ia,m=In.DEFAULT_ANISOTROPY,_=La){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=_o(),this.name="",this.source=new qp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=v,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==sx)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case ap:n.x=n.x-Math.floor(n.x);break;case ns:n.x=n.x<0?0:1;break;case rp:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case ap:n.y=n.y-Math.floor(n.y);break;case ns:n.y=n.y<0?0:1;break;case rp:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=sx;In.DEFAULT_ANISOTROPY=1;class fn{constructor(n=0,a=0,s=0,u=1){fn.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,d=n.elements;return this.x=d[0]*a+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*u+d[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const v=n.elements,m=v[0],_=v[4],p=v[8],x=v[1],y=v[5],b=v[9],R=v[2],M=v[6],S=v[10];if(Math.abs(_-x)<.01&&Math.abs(p-R)<.01&&Math.abs(b-M)<.01){if(Math.abs(_+x)<.1&&Math.abs(p+R)<.1&&Math.abs(b+M)<.1&&Math.abs(m+y+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const L=(m+1)/2,D=(y+1)/2,V=(S+1)/2,B=(_+x)/4,P=(p+R)/4,q=(b+M)/4;return L>D&&L>V?L<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(L),u=B/s,f=P/s):D>V?D<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),s=B/u,f=q/u):V<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(V),s=P/f,u=q/f),this.set(s,u,f,a),this}let O=Math.sqrt((M-b)*(M-b)+(p-R)*(p-R)+(x-_)*(x-_));return Math.abs(O)<.001&&(O=1),this.x=(M-b)/O,this.y=(p-R)/O,this.z=(x-_)/O,this.w=Math.acos((m+y+S-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Oe(this.x,n.x,a.x),this.y=Oe(this.y,n.y,a.y),this.z=Oe(this.z,n.z,a.z),this.w=Oe(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Oe(this.x,n,a),this.y=Oe(this.y,n,a),this.z=Oe(this.z,n,a),this.w=Oe(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Oe(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class PE extends vo{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new fn(0,0,n,a),this.scissorTest=!1,this.viewport=new fn(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new In(u);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new qp(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mr extends PE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class vx extends In{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Si,this.minFilter=Si,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class zE extends In{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Si,this.minFilter=Si,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nl{constructor(n=new ct(1/0,1/0,1/0),a=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(qi.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(qi.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=qi.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)n.isMesh===!0?n.getVertexPosition(d,qi):qi.fromBufferAttribute(f,d),qi.applyMatrix4(n.matrixWorld),this.expandByPoint(qi);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),oc.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),oc.copy(s.boundingBox)),oc.applyMatrix4(n.matrixWorld),this.union(oc)}const u=n.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,qi),qi.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(hl),lc.subVectors(this.max,hl),js.subVectors(n.a,hl),Zs.subVectors(n.b,hl),Ks.subVectors(n.c,hl),hr.subVectors(Zs,js),pr.subVectors(Ks,Zs),Yr.subVectors(js,Ks);let a=[0,-hr.z,hr.y,0,-pr.z,pr.y,0,-Yr.z,Yr.y,hr.z,0,-hr.x,pr.z,0,-pr.x,Yr.z,0,-Yr.x,-hr.y,hr.x,0,-pr.y,pr.x,0,-Yr.y,Yr.x,0];return!Mh(a,js,Zs,Ks,lc)||(a=[1,0,0,0,1,0,0,0,1],!Mh(a,js,Zs,Ks,lc))?!1:(uc.crossVectors(hr,pr),a=[uc.x,uc.y,uc.z],Mh(a,js,Zs,Ks,lc))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,qi).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(qi).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(Aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),Aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),Aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),Aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),Aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),Aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),Aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),Aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(Aa),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const Aa=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],qi=new ct,oc=new Nl,js=new ct,Zs=new ct,Ks=new ct,hr=new ct,pr=new ct,Yr=new ct,hl=new ct,lc=new ct,uc=new ct,Wr=new ct;function Mh(o,n,a,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Wr.fromArray(o,f);const h=u.x*Math.abs(Wr.x)+u.y*Math.abs(Wr.y)+u.z*Math.abs(Wr.z),v=n.dot(Wr),m=a.dot(Wr),_=s.dot(Wr);if(Math.max(-Math.max(v,m,_),Math.min(v,m,_))>h)return!1}return!0}const IE=new Nl,pl=new ct,Eh=new ct;class Yp{constructor(n=new ct,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):IE.setFromPoints(n).getCenter(s);let u=0;for(let f=0,d=n.length;f<d;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;pl.subVectors(n,this.center);const a=pl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(pl,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(Eh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(pl.copy(n.center).add(Eh)),this.expandByPoint(pl.copy(n.center).sub(Eh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const Ra=new ct,Th=new ct,cc=new ct,mr=new ct,bh=new ct,fc=new ct,Ah=new ct;class _x{constructor(n=new ct,a=new ct(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,Ra)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=Ra.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(Ra.copy(this.origin).addScaledVector(this.direction,a),Ra.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){Th.copy(n).add(a).multiplyScalar(.5),cc.copy(a).sub(n).normalize(),mr.copy(this.origin).sub(Th);const f=n.distanceTo(a)*.5,d=-this.direction.dot(cc),h=mr.dot(this.direction),v=-mr.dot(cc),m=mr.lengthSq(),_=Math.abs(1-d*d);let p,x,y,b;if(_>0)if(p=d*v-h,x=d*h-v,b=f*_,p>=0)if(x>=-b)if(x<=b){const R=1/_;p*=R,x*=R,y=p*(p+d*x+2*h)+x*(d*p+x+2*v)+m}else x=f,p=Math.max(0,-(d*x+h)),y=-p*p+x*(x+2*v)+m;else x=-f,p=Math.max(0,-(d*x+h)),y=-p*p+x*(x+2*v)+m;else x<=-b?(p=Math.max(0,-(-d*f+h)),x=p>0?-f:Math.min(Math.max(-f,-v),f),y=-p*p+x*(x+2*v)+m):x<=b?(p=0,x=Math.min(Math.max(-f,-v),f),y=x*(x+2*v)+m):(p=Math.max(0,-(d*f+h)),x=p>0?f:Math.min(Math.max(-f,-v),f),y=-p*p+x*(x+2*v)+m);else x=d>0?-f:f,p=Math.max(0,-(d*x+h)),y=-p*p+x*(x+2*v)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(Th).addScaledVector(cc,x),y}intersectSphere(n,a){Ra.subVectors(n.center,this.origin);const s=Ra.dot(this.direction),u=Ra.dot(Ra)-s*s,f=n.radius*n.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,v=s+d;return v<0?null:h<0?this.at(v,a):this.at(h,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,d,h,v;const m=1/this.direction.x,_=1/this.direction.y,p=1/this.direction.z,x=this.origin;return m>=0?(s=(n.min.x-x.x)*m,u=(n.max.x-x.x)*m):(s=(n.max.x-x.x)*m,u=(n.min.x-x.x)*m),_>=0?(f=(n.min.y-x.y)*_,d=(n.max.y-x.y)*_):(f=(n.max.y-x.y)*_,d=(n.min.y-x.y)*_),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),p>=0?(h=(n.min.z-x.z)*p,v=(n.max.z-x.z)*p):(h=(n.max.z-x.z)*p,v=(n.min.z-x.z)*p),s>v||h>u)||((h>s||s!==s)&&(s=h),(v<u||u!==u)&&(u=v),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,Ra)!==null}intersectTriangle(n,a,s,u,f){bh.subVectors(a,n),fc.subVectors(s,n),Ah.crossVectors(bh,fc);let d=this.direction.dot(Ah),h;if(d>0){if(u)return null;h=1}else if(d<0)h=-1,d=-d;else return null;mr.subVectors(this.origin,n);const v=h*this.direction.dot(fc.crossVectors(mr,fc));if(v<0)return null;const m=h*this.direction.dot(bh.cross(mr));if(m<0||v+m>d)return null;const _=-h*mr.dot(Ah);return _<0?null:this.at(_/d,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rn{constructor(n,a,s,u,f,d,h,v,m,_,p,x,y,b,R,M){Rn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,v,m,_,p,x,y,b,R,M)}set(n,a,s,u,f,d,h,v,m,_,p,x,y,b,R,M){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=d,S[9]=h,S[13]=v,S[2]=m,S[6]=_,S[10]=p,S[14]=x,S[3]=y,S[7]=b,S[11]=R,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/Qs.setFromMatrixColumn(n,0).length(),f=1/Qs.setFromMatrixColumn(n,1).length(),d=1/Qs.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,d=Math.cos(s),h=Math.sin(s),v=Math.cos(u),m=Math.sin(u),_=Math.cos(f),p=Math.sin(f);if(n.order==="XYZ"){const x=d*_,y=d*p,b=h*_,R=h*p;a[0]=v*_,a[4]=-v*p,a[8]=m,a[1]=y+b*m,a[5]=x-R*m,a[9]=-h*v,a[2]=R-x*m,a[6]=b+y*m,a[10]=d*v}else if(n.order==="YXZ"){const x=v*_,y=v*p,b=m*_,R=m*p;a[0]=x+R*h,a[4]=b*h-y,a[8]=d*m,a[1]=d*p,a[5]=d*_,a[9]=-h,a[2]=y*h-b,a[6]=R+x*h,a[10]=d*v}else if(n.order==="ZXY"){const x=v*_,y=v*p,b=m*_,R=m*p;a[0]=x-R*h,a[4]=-d*p,a[8]=b+y*h,a[1]=y+b*h,a[5]=d*_,a[9]=R-x*h,a[2]=-d*m,a[6]=h,a[10]=d*v}else if(n.order==="ZYX"){const x=d*_,y=d*p,b=h*_,R=h*p;a[0]=v*_,a[4]=b*m-y,a[8]=x*m+R,a[1]=v*p,a[5]=R*m+x,a[9]=y*m-b,a[2]=-m,a[6]=h*v,a[10]=d*v}else if(n.order==="YZX"){const x=d*v,y=d*m,b=h*v,R=h*m;a[0]=v*_,a[4]=R-x*p,a[8]=b*p+y,a[1]=p,a[5]=d*_,a[9]=-h*_,a[2]=-m*_,a[6]=y*p+b,a[10]=x-R*p}else if(n.order==="XZY"){const x=d*v,y=d*m,b=h*v,R=h*m;a[0]=v*_,a[4]=-p,a[8]=m*_,a[1]=x*p+R,a[5]=d*_,a[9]=y*p-b,a[2]=b*p-y,a[6]=h*_,a[10]=R*p+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(BE,n,FE)}lookAt(n,a,s){const u=this.elements;return vi.subVectors(n,a),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),gr.crossVectors(s,vi),gr.lengthSq()===0&&(Math.abs(s.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),gr.crossVectors(s,vi)),gr.normalize(),dc.crossVectors(vi,gr),u[0]=gr.x,u[4]=dc.x,u[8]=vi.x,u[1]=gr.y,u[5]=dc.y,u[9]=vi.y,u[2]=gr.z,u[6]=dc.z,u[10]=vi.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[4],v=s[8],m=s[12],_=s[1],p=s[5],x=s[9],y=s[13],b=s[2],R=s[6],M=s[10],S=s[14],O=s[3],L=s[7],D=s[11],V=s[15],B=u[0],P=u[4],q=u[8],w=u[12],C=u[1],X=u[5],lt=u[9],tt=u[13],_t=u[2],ut=u[6],j=u[10],at=u[14],Q=u[3],St=u[7],Et=u[11],Vt=u[15];return f[0]=d*B+h*C+v*_t+m*Q,f[4]=d*P+h*X+v*ut+m*St,f[8]=d*q+h*lt+v*j+m*Et,f[12]=d*w+h*tt+v*at+m*Vt,f[1]=_*B+p*C+x*_t+y*Q,f[5]=_*P+p*X+x*ut+y*St,f[9]=_*q+p*lt+x*j+y*Et,f[13]=_*w+p*tt+x*at+y*Vt,f[2]=b*B+R*C+M*_t+S*Q,f[6]=b*P+R*X+M*ut+S*St,f[10]=b*q+R*lt+M*j+S*Et,f[14]=b*w+R*tt+M*at+S*Vt,f[3]=O*B+L*C+D*_t+V*Q,f[7]=O*P+L*X+D*ut+V*St,f[11]=O*q+L*lt+D*j+V*Et,f[15]=O*w+L*tt+D*at+V*Vt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],d=n[1],h=n[5],v=n[9],m=n[13],_=n[2],p=n[6],x=n[10],y=n[14],b=n[3],R=n[7],M=n[11],S=n[15];return b*(+f*v*p-u*m*p-f*h*x+s*m*x+u*h*y-s*v*y)+R*(+a*v*y-a*m*x+f*d*x-u*d*y+u*m*_-f*v*_)+M*(+a*m*p-a*h*y-f*d*p+s*d*y+f*h*_-s*m*_)+S*(-u*h*_-a*v*p+a*h*x+u*d*p-s*d*x+s*v*_)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],v=n[6],m=n[7],_=n[8],p=n[9],x=n[10],y=n[11],b=n[12],R=n[13],M=n[14],S=n[15],O=p*M*m-R*x*m+R*v*y-h*M*y-p*v*S+h*x*S,L=b*x*m-_*M*m-b*v*y+d*M*y+_*v*S-d*x*S,D=_*R*m-b*p*m+b*h*y-d*R*y-_*h*S+d*p*S,V=b*p*v-_*R*v-b*h*x+d*R*x+_*h*M-d*p*M,B=a*O+s*L+u*D+f*V;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/B;return n[0]=O*P,n[1]=(R*x*f-p*M*f-R*u*y+s*M*y+p*u*S-s*x*S)*P,n[2]=(h*M*f-R*v*f+R*u*m-s*M*m-h*u*S+s*v*S)*P,n[3]=(p*v*f-h*x*f-p*u*m+s*x*m+h*u*y-s*v*y)*P,n[4]=L*P,n[5]=(_*M*f-b*x*f+b*u*y-a*M*y-_*u*S+a*x*S)*P,n[6]=(b*v*f-d*M*f-b*u*m+a*M*m+d*u*S-a*v*S)*P,n[7]=(d*x*f-_*v*f+_*u*m-a*x*m-d*u*y+a*v*y)*P,n[8]=D*P,n[9]=(b*p*f-_*R*f-b*s*y+a*R*y+_*s*S-a*p*S)*P,n[10]=(d*R*f-b*h*f+b*s*m-a*R*m-d*s*S+a*h*S)*P,n[11]=(_*h*f-d*p*f-_*s*m+a*p*m+d*s*y-a*h*y)*P,n[12]=V*P,n[13]=(_*R*u-b*p*u+b*s*x-a*R*x-_*s*M+a*p*M)*P,n[14]=(b*h*u-d*R*u-b*s*v+a*R*v+d*s*M-a*h*M)*P,n[15]=(d*p*u-_*h*u+_*s*v-a*p*v-d*s*x+a*h*x)*P,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,d=n.x,h=n.y,v=n.z,m=f*d,_=f*h;return this.set(m*d+s,m*h-u*v,m*v+u*h,0,m*h+u*v,_*h+s,_*v-u*d,0,m*v-u*h,_*v+u*d,f*v*v+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,d){return this.set(1,s,f,0,n,1,d,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,d=a._y,h=a._z,v=a._w,m=f+f,_=d+d,p=h+h,x=f*m,y=f*_,b=f*p,R=d*_,M=d*p,S=h*p,O=v*m,L=v*_,D=v*p,V=s.x,B=s.y,P=s.z;return u[0]=(1-(R+S))*V,u[1]=(y+D)*V,u[2]=(b-L)*V,u[3]=0,u[4]=(y-D)*B,u[5]=(1-(x+S))*B,u[6]=(M+O)*B,u[7]=0,u[8]=(b+L)*P,u[9]=(M-O)*P,u[10]=(1-(x+R))*P,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=Qs.set(u[0],u[1],u[2]).length();const d=Qs.set(u[4],u[5],u[6]).length(),h=Qs.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Yi.copy(this);const m=1/f,_=1/d,p=1/h;return Yi.elements[0]*=m,Yi.elements[1]*=m,Yi.elements[2]*=m,Yi.elements[4]*=_,Yi.elements[5]*=_,Yi.elements[6]*=_,Yi.elements[8]*=p,Yi.elements[9]*=p,Yi.elements[10]*=p,a.setFromRotationMatrix(Yi),s.x=f,s.y=d,s.z=h,this}makePerspective(n,a,s,u,f,d,h=ca,v=!1){const m=this.elements,_=2*f/(a-n),p=2*f/(s-u),x=(a+n)/(a-n),y=(s+u)/(s-u);let b,R;if(v)b=f/(d-f),R=d*f/(d-f);else if(h===ca)b=-(d+f)/(d-f),R=-2*d*f/(d-f);else if(h===zc)b=-d/(d-f),R=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=p,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(n,a,s,u,f,d,h=ca,v=!1){const m=this.elements,_=2/(a-n),p=2/(s-u),x=-(a+n)/(a-n),y=-(s+u)/(s-u);let b,R;if(v)b=1/(d-f),R=d/(d-f);else if(h===ca)b=-2/(d-f),R=-(d+f)/(d-f);else if(h===zc)b=-1/(d-f),R=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=p,m[9]=0,m[13]=y,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Qs=new ct,Yi=new Rn,BE=new ct(0,0,0),FE=new ct(1,1,1),gr=new ct,dc=new ct,vi=new ct,m0=new Rn,g0=new Ul;class Ba{constructor(n=0,a=0,s=0,u=Ba.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],d=u[4],h=u[8],v=u[1],m=u[5],_=u[9],p=u[2],x=u[6],y=u[10];switch(a){case"XYZ":this._y=Math.asin(Oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,y),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(v,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,y),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(v,f));break;case"ZYX":this._y=Math.asin(-Oe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(v,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Oe(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-Oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-_,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return m0.makeRotationFromQuaternion(n),this.setFromRotationMatrix(m0,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return g0.setFromEuler(this),this.setFromQuaternion(g0,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ba.DEFAULT_ORDER="XYZ";class Wp{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let HE=0;const v0=new ct,Js=new Ul,Ca=new Rn,hc=new ct,ml=new ct,VE=new ct,GE=new Ul,_0=new ct(1,0,0),x0=new ct(0,1,0),S0=new ct(0,0,1),y0={type:"added"},XE={type:"removed"},$s={type:"childadded",child:null},Rh={type:"childremoved",child:null};class yi extends vo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:HE++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yi.DEFAULT_UP.clone();const n=new ct,a=new Ba,s=new Ul,u=new ct(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new Rn},normalMatrix:{value:new Se}}),this.matrix=new Rn,this.matrixWorld=new Rn,this.matrixAutoUpdate=yi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Js.setFromAxisAngle(n,a),this.quaternion.multiply(Js),this}rotateOnWorldAxis(n,a){return Js.setFromAxisAngle(n,a),this.quaternion.premultiply(Js),this}rotateX(n){return this.rotateOnAxis(_0,n)}rotateY(n){return this.rotateOnAxis(x0,n)}rotateZ(n){return this.rotateOnAxis(S0,n)}translateOnAxis(n,a){return v0.copy(n).applyQuaternion(this.quaternion),this.position.add(v0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(_0,n)}translateY(n){return this.translateOnAxis(x0,n)}translateZ(n){return this.translateOnAxis(S0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?hc.copy(n):hc.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(ml,hc,this.up):Ca.lookAt(hc,ml,this.up),this.quaternion.setFromRotationMatrix(Ca),u&&(Ca.extractRotation(u.matrixWorld),Js.setFromRotationMatrix(Ca),this.quaternion.premultiply(Js.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(y0),$s.child=n,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(XE),Rh.child=n,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),Ca.multiply(n.parent.matrixWorld)),n.applyMatrix4(Ca),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(y0),$s.child=n,this.dispatchEvent($s),$s.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(n,a);if(d!==void 0)return d}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,n,VE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,GE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,v){return h[v.uuid]===void 0&&(h[v.uuid]=v.toJSON(n)),v.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const v=h.shapes;if(Array.isArray(v))for(let m=0,_=v.length;m<_;m++){const p=v[m];f(n.shapes,p)}else f(n.shapes,v)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let v=0,m=this.material.length;v<m;v++)h.push(f(n.materials,this.material[v]));u.material=h}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const v=this.animations[h];u.animations.push(f(n.animations,v))}}if(a){const h=d(n.geometries),v=d(n.materials),m=d(n.textures),_=d(n.images),p=d(n.shapes),x=d(n.skeletons),y=d(n.animations),b=d(n.nodes);h.length>0&&(s.geometries=h),v.length>0&&(s.materials=v),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),p.length>0&&(s.shapes=p),x.length>0&&(s.skeletons=x),y.length>0&&(s.animations=y),b.length>0&&(s.nodes=b)}return s.object=u,s;function d(h){const v=[];for(const m in h){const _=h[m];delete _.metadata,v.push(_)}return v}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}yi.DEFAULT_UP=new ct(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wi=new ct,wa=new ct,Ch=new ct,Da=new ct,to=new ct,eo=new ct,M0=new ct,wh=new ct,Dh=new ct,Uh=new ct,Nh=new fn,Lh=new fn,Oh=new fn;class ji{constructor(n=new ct,a=new ct,s=new ct){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),Wi.subVectors(n,a),u.cross(Wi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){Wi.subVectors(u,a),wa.subVectors(s,a),Ch.subVectors(n,a);const d=Wi.dot(Wi),h=Wi.dot(wa),v=Wi.dot(Ch),m=wa.dot(wa),_=wa.dot(Ch),p=d*m-h*h;if(p===0)return f.set(0,0,0),null;const x=1/p,y=(m*v-h*_)*x,b=(d*_-h*v)*x;return f.set(1-y-b,b,y)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,Da)===null?!1:Da.x>=0&&Da.y>=0&&Da.x+Da.y<=1}static getInterpolation(n,a,s,u,f,d,h,v){return this.getBarycoord(n,a,s,u,Da)===null?(v.x=0,v.y=0,"z"in v&&(v.z=0),"w"in v&&(v.w=0),null):(v.setScalar(0),v.addScaledVector(f,Da.x),v.addScaledVector(d,Da.y),v.addScaledVector(h,Da.z),v)}static getInterpolatedAttribute(n,a,s,u,f,d){return Nh.setScalar(0),Lh.setScalar(0),Oh.setScalar(0),Nh.fromBufferAttribute(n,a),Lh.fromBufferAttribute(n,s),Oh.fromBufferAttribute(n,u),d.setScalar(0),d.addScaledVector(Nh,f.x),d.addScaledVector(Lh,f.y),d.addScaledVector(Oh,f.z),d}static isFrontFacing(n,a,s,u){return Wi.subVectors(s,a),wa.subVectors(n,a),Wi.cross(wa).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Wi.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),Wi.cross(wa).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return ji.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return ji.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return ji.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return ji.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return ji.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let d,h;to.subVectors(u,s),eo.subVectors(f,s),wh.subVectors(n,s);const v=to.dot(wh),m=eo.dot(wh);if(v<=0&&m<=0)return a.copy(s);Dh.subVectors(n,u);const _=to.dot(Dh),p=eo.dot(Dh);if(_>=0&&p<=_)return a.copy(u);const x=v*p-_*m;if(x<=0&&v>=0&&_<=0)return d=v/(v-_),a.copy(s).addScaledVector(to,d);Uh.subVectors(n,f);const y=to.dot(Uh),b=eo.dot(Uh);if(b>=0&&y<=b)return a.copy(f);const R=y*m-v*b;if(R<=0&&m>=0&&b<=0)return h=m/(m-b),a.copy(s).addScaledVector(eo,h);const M=_*b-y*p;if(M<=0&&p-_>=0&&y-b>=0)return M0.subVectors(f,u),h=(p-_)/(p-_+(y-b)),a.copy(u).addScaledVector(M0,h);const S=1/(M+R+x);return d=R*S,h=x*S,a.copy(s).addScaledVector(to,d).addScaledVector(eo,h)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const xx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},pc={h:0,s:0,l:0};function Ph(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class an{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=Oi){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Xe.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=Xe.workingColorSpace){return this.r=n,this.g=a,this.b=s,Xe.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=Xe.workingColorSpace){if(n=kp(n,1),a=Oe(a,0,1),s=Oe(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=Ph(d,f,n+1/3),this.g=Ph(d,f,n),this.b=Ph(d,f,n-1/3)}return Xe.colorSpaceToWorking(this,u),this}setStyle(n,a=Oi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=Oi){const s=xx[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=za(n.r),this.g=za(n.g),this.b=za(n.b),this}copyLinearToSRGB(n){return this.r=co(n.r),this.g=co(n.g),this.b=co(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=Oi){return Xe.workingToColorSpace(Yn.copy(this),n),Math.round(Oe(Yn.r*255,0,255))*65536+Math.round(Oe(Yn.g*255,0,255))*256+Math.round(Oe(Yn.b*255,0,255))}getHexString(n=Oi){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Xe.workingColorSpace){Xe.workingToColorSpace(Yn.copy(this),a);const s=Yn.r,u=Yn.g,f=Yn.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let v,m;const _=(h+d)/2;if(h===d)v=0,m=0;else{const p=d-h;switch(m=_<=.5?p/(d+h):p/(2-d-h),d){case s:v=(u-f)/p+(u<f?6:0);break;case u:v=(f-s)/p+2;break;case f:v=(s-u)/p+4;break}v/=6}return n.h=v,n.s=m,n.l=_,n}getRGB(n,a=Xe.workingColorSpace){return Xe.workingToColorSpace(Yn.copy(this),a),n.r=Yn.r,n.g=Yn.g,n.b=Yn.b,n}getStyle(n=Oi){Xe.workingToColorSpace(Yn.copy(this),n);const a=Yn.r,s=Yn.g,u=Yn.b;return n!==Oi?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(vr),this.setHSL(vr.h+n,vr.s+a,vr.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(vr),n.getHSL(pc);const s=Ml(vr.h,pc.h,a),u=Ml(vr.s,pc.s,a),f=Ml(vr.l,pc.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yn=new an;an.NAMES=xx;let kE=0;class Fc extends vo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kE++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=uo,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=jh,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new an(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=o0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==uo&&(s.blending=this.blending),this.side!==yr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Wh&&(s.blendSrc=this.blendSrc),this.blendDst!==jh&&(s.blendDst=this.blendDst),this.blendEquation!==ts&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==o0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const v=f[h];delete v.metadata,d.push(v)}return d}if(a){const f=u(n.textures),d=u(n.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class Sx extends Fc{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new an(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ba,this.combine=rx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const An=new ct,mc=new Ye;let qE=0;class fa{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qE++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=l0,this.updateRanges=[],this.gpuType=Oa,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)mc.fromBufferAttribute(this,a),mc.applyMatrix3(n),this.setXY(a,mc.x,mc.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)An.fromBufferAttribute(this,a),An.applyMatrix3(n),this.setXYZ(a,An.x,An.y,An.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)An.fromBufferAttribute(this,a),An.applyMatrix4(n),this.setXYZ(a,An.x,An.y,An.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)An.fromBufferAttribute(this,a),An.applyNormalMatrix(n),this.setXYZ(a,An.x,An.y,An.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)An.fromBufferAttribute(this,a),An.transformDirection(n),this.setXYZ(a,An.x,An.y,An.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=oo(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=ti(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=oo(a,this.array)),a}setX(n,a){return this.normalized&&(a=ti(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=oo(a,this.array)),a}setY(n,a){return this.normalized&&(a=ti(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=oo(a,this.array)),a}setZ(n,a){return this.normalized&&(a=ti(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=oo(a,this.array)),a}setW(n,a){return this.normalized&&(a=ti(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=ti(a,this.array),s=ti(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=ti(a,this.array),s=ti(s,this.array),u=ti(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=ti(a,this.array),s=ti(s,this.array),u=ti(u,this.array),f=ti(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==l0&&(n.usage=this.usage),n}}class yx extends fa{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class Mx extends fa{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class is extends fa{constructor(n,a,s){super(new Float32Array(n),a,s)}}let YE=0;const Li=new Rn,zh=new yi,no=new ct,_i=new Nl,gl=new Nl,zn=new ct;class rs extends vo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(gx(n)?Mx:yx)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new Se().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return Li.makeRotationFromQuaternion(n),this.applyMatrix4(Li),this}rotateX(n){return Li.makeRotationX(n),this.applyMatrix4(Li),this}rotateY(n){return Li.makeRotationY(n),this.applyMatrix4(Li),this}rotateZ(n){return Li.makeRotationZ(n),this.applyMatrix4(Li),this}translate(n,a,s){return Li.makeTranslation(n,a,s),this.applyMatrix4(Li),this}scale(n,a,s){return Li.makeScale(n,a,s),this.applyMatrix4(Li),this}lookAt(n){return zh.lookAt(n),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const d=n[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new is(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];_i.setFromBufferAttribute(f),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yp);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(n){const s=this.boundingSphere.center;if(_i.setFromBufferAttribute(n),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];gl.setFromBufferAttribute(h),this.morphTargetsRelative?(zn.addVectors(_i.min,gl.min),_i.expandByPoint(zn),zn.addVectors(_i.max,gl.max),_i.expandByPoint(zn)):(_i.expandByPoint(gl.min),_i.expandByPoint(gl.max))}_i.getCenter(s);let u=0;for(let f=0,d=n.count;f<d;f++)zn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(zn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],v=this.morphTargetsRelative;for(let m=0,_=h.count;m<_;m++)zn.fromBufferAttribute(h,m),v&&(no.fromBufferAttribute(n,m),zn.add(no)),u=Math.max(u,s.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fa(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],v=[];for(let q=0;q<s.count;q++)h[q]=new ct,v[q]=new ct;const m=new ct,_=new ct,p=new ct,x=new Ye,y=new Ye,b=new Ye,R=new ct,M=new ct;function S(q,w,C){m.fromBufferAttribute(s,q),_.fromBufferAttribute(s,w),p.fromBufferAttribute(s,C),x.fromBufferAttribute(f,q),y.fromBufferAttribute(f,w),b.fromBufferAttribute(f,C),_.sub(m),p.sub(m),y.sub(x),b.sub(x);const X=1/(y.x*b.y-b.x*y.y);isFinite(X)&&(R.copy(_).multiplyScalar(b.y).addScaledVector(p,-y.y).multiplyScalar(X),M.copy(p).multiplyScalar(y.x).addScaledVector(_,-b.x).multiplyScalar(X),h[q].add(R),h[w].add(R),h[C].add(R),v[q].add(M),v[w].add(M),v[C].add(M))}let O=this.groups;O.length===0&&(O=[{start:0,count:n.count}]);for(let q=0,w=O.length;q<w;++q){const C=O[q],X=C.start,lt=C.count;for(let tt=X,_t=X+lt;tt<_t;tt+=3)S(n.getX(tt+0),n.getX(tt+1),n.getX(tt+2))}const L=new ct,D=new ct,V=new ct,B=new ct;function P(q){V.fromBufferAttribute(u,q),B.copy(V);const w=h[q];L.copy(w),L.sub(V.multiplyScalar(V.dot(w))).normalize(),D.crossVectors(B,w);const X=D.dot(v[q])<0?-1:1;d.setXYZW(q,L.x,L.y,L.z,X)}for(let q=0,w=O.length;q<w;++q){const C=O[q],X=C.start,lt=C.count;for(let tt=X,_t=X+lt;tt<_t;tt+=3)P(n.getX(tt+0)),P(n.getX(tt+1)),P(n.getX(tt+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new fa(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,y=s.count;x<y;x++)s.setXYZ(x,0,0,0);const u=new ct,f=new ct,d=new ct,h=new ct,v=new ct,m=new ct,_=new ct,p=new ct;if(n)for(let x=0,y=n.count;x<y;x+=3){const b=n.getX(x+0),R=n.getX(x+1),M=n.getX(x+2);u.fromBufferAttribute(a,b),f.fromBufferAttribute(a,R),d.fromBufferAttribute(a,M),_.subVectors(d,f),p.subVectors(u,f),_.cross(p),h.fromBufferAttribute(s,b),v.fromBufferAttribute(s,R),m.fromBufferAttribute(s,M),h.add(_),v.add(_),m.add(_),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(R,v.x,v.y,v.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let x=0,y=a.count;x<y;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),d.fromBufferAttribute(a,x+2),_.subVectors(d,f),p.subVectors(u,f),_.cross(p),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)zn.fromBufferAttribute(n,a),zn.normalize(),n.setXYZ(a,zn.x,zn.y,zn.z)}toNonIndexed(){function n(h,v){const m=h.array,_=h.itemSize,p=h.normalized,x=new m.constructor(v.length*_);let y=0,b=0;for(let R=0,M=v.length;R<M;R++){h.isInterleavedBufferAttribute?y=v[R]*h.data.stride+h.offset:y=v[R]*_;for(let S=0;S<_;S++)x[b++]=m[y++]}return new fa(x,_,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new rs,s=this.index.array,u=this.attributes;for(const h in u){const v=u[h],m=n(v,s);a.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const v=[],m=f[h];for(let _=0,p=m.length;_<p;_++){const x=m[_],y=n(x,s);v.push(y)}a.morphAttributes[h]=v}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,v=d.length;h<v;h++){const m=d[h];a.addGroup(m.start,m.count,m.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const v=this.parameters;for(const m in v)v[m]!==void 0&&(n[m]=v[m]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const v in s){const m=s[v];n.data.attributes[v]=m.toJSON(n.data)}const u={};let f=!1;for(const v in this.morphAttributes){const m=this.morphAttributes[v],_=[];for(let p=0,x=m.length;p<x;p++){const y=m[p];_.push(y.toJSON(n.data))}_.length>0&&(u[v]=_,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(n.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(n.data.boundingSphere=h.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const m in u){const _=u[m];this.setAttribute(m,_.clone(a))}const f=n.morphAttributes;for(const m in f){const _=[],p=f[m];for(let x=0,y=p.length;x<y;x++)_.push(p[x].clone(a));this.morphAttributes[m]=_}this.morphTargetsRelative=n.morphTargetsRelative;const d=n.groups;for(let m=0,_=d.length;m<_;m++){const p=d[m];this.addGroup(p.start,p.count,p.materialIndex)}const h=n.boundingBox;h!==null&&(this.boundingBox=h.clone());const v=n.boundingSphere;return v!==null&&(this.boundingSphere=v.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const E0=new Rn,jr=new _x,gc=new Yp,T0=new ct,vc=new ct,_c=new ct,xc=new ct,Ih=new ct,Sc=new ct,b0=new ct,yc=new ct;class Ki extends yi{constructor(n=new rs,a=new Sx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const h=this.morphTargetInfluences;if(f&&h){Sc.set(0,0,0);for(let v=0,m=f.length;v<m;v++){const _=h[v],p=f[v];_!==0&&(Ih.fromBufferAttribute(p,n),d?Sc.addScaledVector(Ih,_):Sc.addScaledVector(Ih.sub(a),_))}a.add(Sc)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),gc.copy(s.boundingSphere),gc.applyMatrix4(f),jr.copy(n.ray).recast(n.near),!(gc.containsPoint(jr.origin)===!1&&(jr.intersectSphere(gc,T0)===null||jr.origin.distanceToSquared(T0)>(n.far-n.near)**2))&&(E0.copy(f).invert(),jr.copy(n.ray).applyMatrix4(E0),!(s.boundingBox!==null&&jr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,jr)))}_computeIntersections(n,a,s){let u;const f=this.geometry,d=this.material,h=f.index,v=f.attributes.position,m=f.attributes.uv,_=f.attributes.uv1,p=f.attributes.normal,x=f.groups,y=f.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,R=x.length;b<R;b++){const M=x[b],S=d[M.materialIndex],O=Math.max(M.start,y.start),L=Math.min(h.count,Math.min(M.start+M.count,y.start+y.count));for(let D=O,V=L;D<V;D+=3){const B=h.getX(D),P=h.getX(D+1),q=h.getX(D+2);u=Mc(this,S,n,s,m,_,p,B,P,q),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=M.materialIndex,a.push(u))}}else{const b=Math.max(0,y.start),R=Math.min(h.count,y.start+y.count);for(let M=b,S=R;M<S;M+=3){const O=h.getX(M),L=h.getX(M+1),D=h.getX(M+2);u=Mc(this,d,n,s,m,_,p,O,L,D),u&&(u.faceIndex=Math.floor(M/3),a.push(u))}}else if(v!==void 0)if(Array.isArray(d))for(let b=0,R=x.length;b<R;b++){const M=x[b],S=d[M.materialIndex],O=Math.max(M.start,y.start),L=Math.min(v.count,Math.min(M.start+M.count,y.start+y.count));for(let D=O,V=L;D<V;D+=3){const B=D,P=D+1,q=D+2;u=Mc(this,S,n,s,m,_,p,B,P,q),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=M.materialIndex,a.push(u))}}else{const b=Math.max(0,y.start),R=Math.min(v.count,y.start+y.count);for(let M=b,S=R;M<S;M+=3){const O=M,L=M+1,D=M+2;u=Mc(this,d,n,s,m,_,p,O,L,D),u&&(u.faceIndex=Math.floor(M/3),a.push(u))}}}}function WE(o,n,a,s,u,f,d,h){let v;if(n.side===ui?v=s.intersectTriangle(d,f,u,!0,h):v=s.intersectTriangle(u,f,d,n.side===yr,h),v===null)return null;yc.copy(h),yc.applyMatrix4(o.matrixWorld);const m=a.ray.origin.distanceTo(yc);return m<a.near||m>a.far?null:{distance:m,point:yc.clone(),object:o}}function Mc(o,n,a,s,u,f,d,h,v,m){o.getVertexPosition(h,vc),o.getVertexPosition(v,_c),o.getVertexPosition(m,xc);const _=WE(o,n,a,s,vc,_c,xc,b0);if(_){const p=new ct;ji.getBarycoord(b0,vc,_c,xc,p),u&&(_.uv=ji.getInterpolatedAttribute(u,h,v,m,p,new Ye)),f&&(_.uv1=ji.getInterpolatedAttribute(f,h,v,m,p,new Ye)),d&&(_.normal=ji.getInterpolatedAttribute(d,h,v,m,p,new ct),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:h,b:v,c:m,normal:new ct,materialIndex:0};ji.getNormal(vc,_c,xc,x.normal),_.face=x,_.barycoord=p}return _}class Ll extends rs{constructor(n=1,a=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const v=[],m=[],_=[],p=[];let x=0,y=0;b("z","y","x",-1,-1,s,a,n,d,f,0),b("z","y","x",1,-1,s,a,-n,d,f,1),b("x","z","y",1,1,n,s,a,u,d,2),b("x","z","y",1,-1,n,s,-a,u,d,3),b("x","y","z",1,-1,n,a,s,u,f,4),b("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(v),this.setAttribute("position",new is(m,3)),this.setAttribute("normal",new is(_,3)),this.setAttribute("uv",new is(p,2));function b(R,M,S,O,L,D,V,B,P,q,w){const C=D/P,X=V/q,lt=D/2,tt=V/2,_t=B/2,ut=P+1,j=q+1;let at=0,Q=0;const St=new ct;for(let Et=0;Et<j;Et++){const Vt=Et*X-tt;for(let fe=0;fe<ut;fe++){const Te=fe*C-lt;St[R]=Te*O,St[M]=Vt*L,St[S]=_t,m.push(St.x,St.y,St.z),St[R]=0,St[M]=0,St[S]=B>0?1:-1,_.push(St.x,St.y,St.z),p.push(fe/P),p.push(1-Et/q),at+=1}}for(let Et=0;Et<q;Et++)for(let Vt=0;Vt<P;Vt++){const fe=x+Vt+ut*Et,Te=x+Vt+ut*(Et+1),I=x+(Vt+1)+ut*(Et+1),dt=x+(Vt+1)+ut*Et;v.push(fe,Te,dt),v.push(Te,I,dt),Q+=6}h.addGroup(y,Q,w),y+=Q,x+=at}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Ll(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function go(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function ei(o){const n={};for(let a=0;a<o.length;a++){const s=go(o[a]);for(const u in s)n[u]=s[u]}return n}function jE(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function Ex(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Xe.workingColorSpace}const ZE={clone:go,merge:ei};var KE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,QE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class da extends Fc{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=KE,this.fragmentShader=QE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=go(n.uniforms),this.uniformsGroups=jE(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?a.uniforms[u]={type:"t",value:d.toJSON(n).uuid}:d&&d.isColor?a.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[u]={type:"m4",value:d.toArray()}:a.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class Tx extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rn,this.projectionMatrix=new Rn,this.projectionMatrixInverse=new Rn,this.coordinateSystem=ca,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _r=new ct,A0=new Ye,R0=new Ye;class Pi extends Tx{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=Cl*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(yl*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(_r.x,_r.y).multiplyScalar(-n/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(_r.x,_r.y).multiplyScalar(-n/_r.z)}getViewSize(n,a){return this.getViewBounds(n,A0,R0),a.subVectors(R0,A0)}setViewOffset(n,a,s,u,f,d){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(yl*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const v=d.fullWidth,m=d.fullHeight;f+=d.offsetX*u/v,a-=d.offsetY*s/m,u*=d.width/v,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=n*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const io=-90,ao=1;class JE extends yi{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Pi(io,ao,n,a);u.layers=this.layers,this.add(u);const f=new Pi(io,ao,n,a);f.layers=this.layers,this.add(f);const d=new Pi(io,ao,n,a);d.layers=this.layers,this.add(d);const h=new Pi(io,ao,n,a);h.layers=this.layers,this.add(h);const v=new Pi(io,ao,n,a);v.layers=this.layers,this.add(v);const m=new Pi(io,ao,n,a);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,d,h,v]=a;for(const m of a)this.remove(m);if(n===ca)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),v.up.set(0,1,0),v.lookAt(0,0,-1);else if(n===zc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),v.up.set(0,-1,0),v.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const m of a)this.add(m),m.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,v,m,_]=this.children,p=n.getRenderTarget(),x=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),b=n.xr.enabled;n.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,d),n.setRenderTarget(s,2,u),n.render(a,h),n.setRenderTarget(s,3,u),n.render(a,v),n.setRenderTarget(s,4,u),n.render(a,m),s.texture.generateMipmaps=R,n.setRenderTarget(s,5,u),n.render(a,_),n.setRenderTarget(p,x,y),n.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class bx extends In{constructor(n=[],a=ho,s,u,f,d,h,v,m,_){super(n,a,s,u,f,d,h,v,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class $E extends Mr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new bx(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Ll(5,5,5),f=new da({name:"CubemapFromEquirect",uniforms:go(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ui,blending:Sr});f.uniforms.tEquirect.value=a;const d=new Ki(u,f),h=a.minFilter;return a.minFilter===xr&&(a.minFilter=xi),new JE(1,10,this).update(n,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(a,s,u);n.setRenderTarget(f)}}class _l extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tT={type:"move"};class Bh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _l,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _l,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _l,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,d=null;const h=this._targetRay,v=this._grip,m=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(m&&n.hand){d=!0;for(const R of n.hand.values()){const M=a.getJointPose(R,s),S=this._getHandJoint(m,R);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const _=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],x=_.position.distanceTo(p.position),y=.02,b=.005;m.inputState.pinching&&x>y+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!m.inputState.pinching&&x<=y-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else v!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,f.linearVelocity?(v.hasLinearVelocity=!0,v.linearVelocity.copy(f.linearVelocity)):v.hasLinearVelocity=!1,f.angularVelocity?(v.hasAngularVelocity=!0,v.angularVelocity.copy(f.angularVelocity)):v.hasAngularVelocity=!1));h!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(tT)))}return h!==null&&(h.visible=u!==null),v!==null&&(v.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new _l;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class eT extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ba,this.environmentIntensity=1,this.environmentRotation=new Ba,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class nT extends In{constructor(n=null,a=1,s=1,u,f,d,h,v,m=Si,_=Si,p,x){super(null,d,h,v,m,_,u,f,p,x),this.isDataTexture=!0,this.image={data:n,width:a,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Fh=new ct,iT=new ct,aT=new Se;class Jr{constructor(n=new ct(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Fh.subVectors(s,a).cross(iT.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Fh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||aT.getNormalMatrix(n),u=this.coplanarPoint(Fh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zr=new Yp,rT=new Ye(.5,.5),Ec=new ct;class Ax{constructor(n=new Jr,a=new Jr,s=new Jr,u=new Jr,f=new Jr,d=new Jr){this.planes=[n,a,s,u,f,d]}set(n,a,s,u,f,d){const h=this.planes;return h[0].copy(n),h[1].copy(a),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=ca,s=!1){const u=this.planes,f=n.elements,d=f[0],h=f[1],v=f[2],m=f[3],_=f[4],p=f[5],x=f[6],y=f[7],b=f[8],R=f[9],M=f[10],S=f[11],O=f[12],L=f[13],D=f[14],V=f[15];if(u[0].setComponents(m-d,y-_,S-b,V-O).normalize(),u[1].setComponents(m+d,y+_,S+b,V+O).normalize(),u[2].setComponents(m+h,y+p,S+R,V+L).normalize(),u[3].setComponents(m-h,y-p,S-R,V-L).normalize(),s)u[4].setComponents(v,x,M,D).normalize(),u[5].setComponents(m-v,y-x,S-M,V-D).normalize();else if(u[4].setComponents(m-v,y-x,S-M,V-D).normalize(),a===ca)u[5].setComponents(m+v,y+x,S+M,V+D).normalize();else if(a===zc)u[5].setComponents(v,x,M,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Zr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(n){Zr.center.set(0,0,0);const a=rT.distanceTo(n.center);return Zr.radius=.7071067811865476+a,Zr.applyMatrix4(n.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(Ec.x=u.normal.x>0?n.max.x:n.min.x,Ec.y=u.normal.y>0?n.max.y:n.min.y,Ec.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sT extends In{constructor(n,a,s,u,f=xi,d=xi,h,v,m){super(n,a,s,u,f,d,h,v,m),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const _=this;function p(){_.needsUpdate=!0,_._requestVideoFrameCallbackId=n.requestVideoFrameCallback(p)}"requestVideoFrameCallback"in n&&(this._requestVideoFrameCallbackId=n.requestVideoFrameCallback(p))}clone(){return new this.constructor(this.image).copy(this)}update(){const n=this.image;"requestVideoFrameCallback"in n===!1&&n.readyState>=n.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}}class Rx extends In{constructor(n,a,s=as,u,f,d,h=Si,v=Si,m,_=Al,p=1){if(_!==Al&&_!==Rl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:n,height:a,depth:p};super(x,u,f,d,h,v,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new qp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Cx extends In{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class xo extends rs{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,d=a/2,h=Math.floor(s),v=Math.floor(u),m=h+1,_=v+1,p=n/h,x=a/v,y=[],b=[],R=[],M=[];for(let S=0;S<_;S++){const O=S*x-d;for(let L=0;L<m;L++){const D=L*p-f;b.push(D,-O,0),R.push(0,0,1),M.push(L/h),M.push(1-S/v)}}for(let S=0;S<v;S++)for(let O=0;O<h;O++){const L=O+m*S,D=O+m*(S+1),V=O+1+m*(S+1),B=O+1+m*S;y.push(L,D,B),y.push(D,V,B)}this.setIndex(y),this.setAttribute("position",new is(b,3)),this.setAttribute("normal",new is(R,3)),this.setAttribute("uv",new is(M,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new xo(n.width,n.height,n.widthSegments,n.heightSegments)}}class oT extends Fc{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class lT extends Fc{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class uT extends Tx{constructor(n=-1,a=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,d=s+n,h=u+a,v=u-a;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=_*this.view.offsetY,v=h-_*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,v,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class cT extends Pi{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}const C0=new Rn;class fT{constructor(n,a,s=0,u=1/0){this.ray=new _x(n,a),this.near=s,this.far=u,this.camera=null,this.layers=new Wp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(n,a){this.ray.set(n,a)}setFromCamera(n,a){a.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(a.matrixWorld),this.ray.direction.set(n.x,n.y,.5).unproject(a).sub(this.ray.origin).normalize(),this.camera=a):a.isOrthographicCamera?(this.ray.origin.set(n.x,n.y,(a.near+a.far)/(a.near-a.far)).unproject(a),this.ray.direction.set(0,0,-1).transformDirection(a.matrixWorld),this.camera=a):console.error("THREE.Raycaster: Unsupported camera type: "+a.type)}setFromXRController(n){return C0.identity().extractRotation(n.matrixWorld),this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(C0),this}intersectObject(n,a=!0,s=[]){return Op(n,this,s,a),s.sort(w0),s}intersectObjects(n,a=!0,s=[]){for(let u=0,f=n.length;u<f;u++)Op(n[u],this,s,a);return s.sort(w0),s}}function w0(o,n){return o.distance-n.distance}function Op(o,n,a,s){let u=!0;if(o.layers.test(n.layers)&&o.raycast(n,a)===!1&&(u=!1),u===!0&&s===!0){const f=o.children;for(let d=0,h=f.length;d<h;d++)Op(f[d],n,a,!0)}}function D0(o,n,a,s){const u=dT(s);switch(a){case fx:return o*n;case hx:return o*n/u.components*u.byteLength;case Vp:return o*n/u.components*u.byteLength;case px:return o*n*2/u.components*u.byteLength;case Gp:return o*n*2/u.components*u.byteLength;case dx:return o*n*3/u.components*u.byteLength;case Zi:return o*n*4/u.components*u.byteLength;case Xp:return o*n*4/u.components*u.byteLength;case wc:case Dc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Uc:case Nc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case op:case up:return Math.max(o,16)*Math.max(n,8)/4;case sp:case lp:return Math.max(o,8)*Math.max(n,8)/2;case cp:case fp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case dp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case hp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case pp:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case mp:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case gp:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case vp:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case _p:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case xp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case yp:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case Mp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case bp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case Ap:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case Rp:case Cp:case wp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case Dp:case Up:return Math.ceil(o/4)*Math.ceil(n/4)*8;case Np:case Lp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function dT(o){switch(o){case Ia:case ox:return{byteLength:1,components:1};case Tl:case lx:case Dl:return{byteLength:2,components:1};case Fp:case Hp:return{byteLength:2,components:4};case as:case Bp:case Oa:return{byteLength:4,components:1};case ux:case cx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ip}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ip);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wx(){let o=null,n=!1,a=null,s=null;function u(f,d){a(f,d),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function hT(o){const n=new WeakMap;function a(h,v){const m=h.array,_=h.usage,p=m.byteLength,x=o.createBuffer();o.bindBuffer(v,x),o.bufferData(v,m,_),h.onUploadCallback();let y;if(m instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=o.SHORT;else if(m instanceof Uint32Array)y=o.UNSIGNED_INT;else if(m instanceof Int32Array)y=o.INT;else if(m instanceof Int8Array)y=o.BYTE;else if(m instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,v,m){const _=v.array,p=v.updateRanges;if(o.bindBuffer(m,h),p.length===0)o.bufferSubData(m,0,_);else{p.sort((y,b)=>y.start-b.start);let x=0;for(let y=1;y<p.length;y++){const b=p[x],R=p[y];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++x,p[x]=R)}p.length=x+1;for(let y=0,b=p.length;y<b;y++){const R=p[y];o.bufferSubData(m,R.start*_.BYTES_PER_ELEMENT,_,R.start,R.count)}v.clearUpdateRanges()}v.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const v=n.get(h);v&&(o.deleteBuffer(v.buffer),n.delete(h))}function d(h,v){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=n.get(h);(!_||_.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=n.get(h);if(m===void 0)n.set(h,a(h,v));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,v),m.version=h.version}}return{get:u,remove:f,update:d}}var pT=`#ifdef USE_ALPHAHASH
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
}`,Ee={alphahash_fragment:pT,alphahash_pars_fragment:mT,alphamap_fragment:gT,alphamap_pars_fragment:vT,alphatest_fragment:_T,alphatest_pars_fragment:xT,aomap_fragment:ST,aomap_pars_fragment:yT,batching_pars_vertex:MT,batching_vertex:ET,begin_vertex:TT,beginnormal_vertex:bT,bsdfs:AT,iridescence_fragment:RT,bumpmap_pars_fragment:CT,clipping_planes_fragment:wT,clipping_planes_pars_fragment:DT,clipping_planes_pars_vertex:UT,clipping_planes_vertex:NT,color_fragment:LT,color_pars_fragment:OT,color_pars_vertex:PT,color_vertex:zT,common:IT,cube_uv_reflection_fragment:BT,defaultnormal_vertex:FT,displacementmap_pars_vertex:HT,displacementmap_vertex:VT,emissivemap_fragment:GT,emissivemap_pars_fragment:XT,colorspace_fragment:kT,colorspace_pars_fragment:qT,envmap_fragment:YT,envmap_common_pars_fragment:WT,envmap_pars_fragment:jT,envmap_pars_vertex:ZT,envmap_physical_pars_fragment:s1,envmap_vertex:KT,fog_vertex:QT,fog_pars_vertex:JT,fog_fragment:$T,fog_pars_fragment:t1,gradientmap_pars_fragment:e1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:a1,lights_pars_begin:r1,lights_toon_fragment:o1,lights_toon_pars_fragment:l1,lights_phong_fragment:u1,lights_phong_pars_fragment:c1,lights_physical_fragment:f1,lights_physical_pars_fragment:d1,lights_fragment_begin:h1,lights_fragment_maps:p1,lights_fragment_end:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:v1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:x1,map_fragment:S1,map_pars_fragment:y1,map_particle_fragment:M1,map_particle_pars_fragment:E1,metalnessmap_fragment:T1,metalnessmap_pars_fragment:b1,morphinstance_vertex:A1,morphcolor_vertex:R1,morphnormal_vertex:C1,morphtarget_pars_vertex:w1,morphtarget_vertex:D1,normal_fragment_begin:U1,normal_fragment_maps:N1,normal_pars_fragment:L1,normal_pars_vertex:O1,normal_vertex:P1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:B1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:H1,opaque_fragment:V1,packing:G1,premultiplied_alpha_fragment:X1,project_vertex:k1,dithering_fragment:q1,dithering_pars_fragment:Y1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:K1,shadowmap_vertex:Q1,shadowmask_pars_fragment:J1,skinbase_vertex:$1,skinning_pars_vertex:tb,skinning_vertex:eb,skinnormal_vertex:nb,specularmap_fragment:ib,specularmap_pars_fragment:ab,tonemapping_fragment:rb,tonemapping_pars_fragment:sb,transmission_fragment:ob,transmission_pars_fragment:lb,uv_pars_fragment:ub,uv_pars_vertex:cb,uv_vertex:fb,worldpos_vertex:db,background_vert:hb,background_frag:pb,backgroundCube_vert:mb,backgroundCube_frag:gb,cube_vert:vb,cube_frag:_b,depth_vert:xb,depth_frag:Sb,distanceRGBA_vert:yb,distanceRGBA_frag:Mb,equirect_vert:Eb,equirect_frag:Tb,linedashed_vert:bb,linedashed_frag:Ab,meshbasic_vert:Rb,meshbasic_frag:Cb,meshlambert_vert:wb,meshlambert_frag:Db,meshmatcap_vert:Ub,meshmatcap_frag:Nb,meshnormal_vert:Lb,meshnormal_frag:Ob,meshphong_vert:Pb,meshphong_frag:zb,meshphysical_vert:Ib,meshphysical_frag:Bb,meshtoon_vert:Fb,meshtoon_frag:Hb,points_vert:Vb,points_frag:Gb,shadow_vert:Xb,shadow_frag:kb,sprite_vert:qb,sprite_frag:Yb},Ft={common:{diffuse:{value:new an(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new an(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new an(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new an(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},la={basic:{uniforms:ei([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:ei([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new an(0)}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:ei([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new an(0)},specular:{value:new an(1118481)},shininess:{value:30}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:ei([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new an(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:ei([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new an(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:ei([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:ei([Ft.points,Ft.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:ei([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:ei([Ft.common,Ft.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:ei([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:ei([Ft.sprite,Ft.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distanceRGBA:{uniforms:ei([Ft.common,Ft.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distanceRGBA_vert,fragmentShader:Ee.distanceRGBA_frag},shadow:{uniforms:ei([Ft.lights,Ft.fog,{color:{value:new an(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};la.physical={uniforms:ei([la.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new an(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new an(0)},specularColor:{value:new an(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};const Tc={r:0,b:0,g:0},Kr=new Ba,Wb=new Rn;function jb(o,n,a,s,u,f,d){const h=new an(0);let v=f===!0?0:1,m,_,p=null,x=0,y=null;function b(L){let D=L.isScene===!0?L.background:null;return D&&D.isTexture&&(D=(L.backgroundBlurriness>0?a:n).get(D)),D}function R(L){let D=!1;const V=b(L);V===null?S(h,v):V&&V.isColor&&(S(V,1),D=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,d):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(L,D){const V=b(D);V&&(V.isCubeTexture||V.mapping===Bc)?(_===void 0&&(_=new Ki(new Ll(1,1,1),new da({name:"BackgroundCubeMaterial",uniforms:go(la.backgroundCube.uniforms),vertexShader:la.backgroundCube.vertexShader,fragmentShader:la.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(B,P,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(_)),Kr.copy(D.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),_.material.uniforms.envMap.value=V,_.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Wb.makeRotationFromEuler(Kr)),_.material.toneMapped=Xe.getTransfer(V.colorSpace)!==nn,(p!==V||x!==V.version||y!==o.toneMapping)&&(_.material.needsUpdate=!0,p=V,x=V.version,y=o.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null)):V&&V.isTexture&&(m===void 0&&(m=new Ki(new xo(2,2),new da({name:"BackgroundMaterial",uniforms:go(la.background.uniforms),vertexShader:la.background.vertexShader,fragmentShader:la.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(m)),m.material.uniforms.t2D.value=V,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Xe.getTransfer(V.colorSpace)!==nn,V.matrixAutoUpdate===!0&&V.updateMatrix(),m.material.uniforms.uvTransform.value.copy(V.matrix),(p!==V||x!==V.version||y!==o.toneMapping)&&(m.material.needsUpdate=!0,p=V,x=V.version,y=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function S(L,D){L.getRGB(Tc,Ex(o)),s.buffers.color.setClear(Tc.r,Tc.g,Tc.b,D,d)}function O(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(L,D=1){h.set(L),v=D,S(h,v)},getClearAlpha:function(){return v},setClearAlpha:function(L){v=L,S(h,v)},render:R,addToRenderList:M,dispose:O}}function Zb(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,d=!1;function h(C,X,lt,tt,_t){let ut=!1;const j=p(tt,lt,X);f!==j&&(f=j,m(f.object)),ut=y(C,tt,lt,_t),ut&&b(C,tt,lt,_t),_t!==null&&n.update(_t,o.ELEMENT_ARRAY_BUFFER),(ut||d)&&(d=!1,D(C,X,lt,tt),_t!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(_t).buffer))}function v(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function _(C){return o.deleteVertexArray(C)}function p(C,X,lt){const tt=lt.wireframe===!0;let _t=s[C.id];_t===void 0&&(_t={},s[C.id]=_t);let ut=_t[X.id];ut===void 0&&(ut={},_t[X.id]=ut);let j=ut[tt];return j===void 0&&(j=x(v()),ut[tt]=j),j}function x(C){const X=[],lt=[],tt=[];for(let _t=0;_t<a;_t++)X[_t]=0,lt[_t]=0,tt[_t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:lt,attributeDivisors:tt,object:C,attributes:{},index:null}}function y(C,X,lt,tt){const _t=f.attributes,ut=X.attributes;let j=0;const at=lt.getAttributes();for(const Q in at)if(at[Q].location>=0){const Et=_t[Q];let Vt=ut[Q];if(Vt===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(Vt=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(Vt=C.instanceColor)),Et===void 0||Et.attribute!==Vt||Vt&&Et.data!==Vt.data)return!0;j++}return f.attributesNum!==j||f.index!==tt}function b(C,X,lt,tt){const _t={},ut=X.attributes;let j=0;const at=lt.getAttributes();for(const Q in at)if(at[Q].location>=0){let Et=ut[Q];Et===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(Et=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(Et=C.instanceColor));const Vt={};Vt.attribute=Et,Et&&Et.data&&(Vt.data=Et.data),_t[Q]=Vt,j++}f.attributes=_t,f.attributesNum=j,f.index=tt}function R(){const C=f.newAttributes;for(let X=0,lt=C.length;X<lt;X++)C[X]=0}function M(C){S(C,0)}function S(C,X){const lt=f.newAttributes,tt=f.enabledAttributes,_t=f.attributeDivisors;lt[C]=1,tt[C]===0&&(o.enableVertexAttribArray(C),tt[C]=1),_t[C]!==X&&(o.vertexAttribDivisor(C,X),_t[C]=X)}function O(){const C=f.newAttributes,X=f.enabledAttributes;for(let lt=0,tt=X.length;lt<tt;lt++)X[lt]!==C[lt]&&(o.disableVertexAttribArray(lt),X[lt]=0)}function L(C,X,lt,tt,_t,ut,j){j===!0?o.vertexAttribIPointer(C,X,lt,_t,ut):o.vertexAttribPointer(C,X,lt,tt,_t,ut)}function D(C,X,lt,tt){R();const _t=tt.attributes,ut=lt.getAttributes(),j=X.defaultAttributeValues;for(const at in ut){const Q=ut[at];if(Q.location>=0){let St=_t[at];if(St===void 0&&(at==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),at==="instanceColor"&&C.instanceColor&&(St=C.instanceColor)),St!==void 0){const Et=St.normalized,Vt=St.itemSize,fe=n.get(St);if(fe===void 0)continue;const Te=fe.buffer,I=fe.type,dt=fe.bytesPerElement,$=I===o.INT||I===o.UNSIGNED_INT||St.gpuType===Bp;if(St.isInterleavedBufferAttribute){const st=St.data,At=st.stride,Ut=St.offset;if(st.isInstancedInterleavedBuffer){for(let Mt=0;Mt<Q.locationSize;Mt++)S(Q.location+Mt,st.meshPerAttribute);C.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Mt=0;Mt<Q.locationSize;Mt++)M(Q.location+Mt);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let Mt=0;Mt<Q.locationSize;Mt++)L(Q.location+Mt,Vt/Q.locationSize,I,Et,At*dt,(Ut+Vt/Q.locationSize*Mt)*dt,$)}else{if(St.isInstancedBufferAttribute){for(let st=0;st<Q.locationSize;st++)S(Q.location+st,St.meshPerAttribute);C.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let st=0;st<Q.locationSize;st++)M(Q.location+st);o.bindBuffer(o.ARRAY_BUFFER,Te);for(let st=0;st<Q.locationSize;st++)L(Q.location+st,Vt/Q.locationSize,I,Et,Vt*dt,Vt/Q.locationSize*st*dt,$)}}else if(j!==void 0){const Et=j[at];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(Q.location,Et);break;case 3:o.vertexAttrib3fv(Q.location,Et);break;case 4:o.vertexAttrib4fv(Q.location,Et);break;default:o.vertexAttrib1fv(Q.location,Et)}}}}O()}function V(){q();for(const C in s){const X=s[C];for(const lt in X){const tt=X[lt];for(const _t in tt)_(tt[_t].object),delete tt[_t];delete X[lt]}delete s[C]}}function B(C){if(s[C.id]===void 0)return;const X=s[C.id];for(const lt in X){const tt=X[lt];for(const _t in tt)_(tt[_t].object),delete tt[_t];delete X[lt]}delete s[C.id]}function P(C){for(const X in s){const lt=s[X];if(lt[C.id]===void 0)continue;const tt=lt[C.id];for(const _t in tt)_(tt[_t].object),delete tt[_t];delete lt[C.id]}}function q(){w(),d=!0,f!==u&&(f=u,m(f.object))}function w(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:q,resetDefaultState:w,dispose:V,releaseStatesOfGeometry:B,releaseStatesOfProgram:P,initAttributes:R,enableAttribute:M,disableUnusedAttributes:O}}function Kb(o,n,a){let s;function u(m){s=m}function f(m,_){o.drawArrays(s,m,_),a.update(_,s,1)}function d(m,_,p){p!==0&&(o.drawArraysInstanced(s,m,_,p),a.update(_,s,p))}function h(m,_,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,p);let y=0;for(let b=0;b<p;b++)y+=_[b];a.update(y,s,1)}function v(m,_,p,x){if(p===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let b=0;b<m.length;b++)d(m[b],_[b],x[b]);else{y.multiDrawArraysInstancedWEBGL(s,m,0,_,0,x,0,p);let b=0;for(let R=0;R<p;R++)b+=_[R]*x[R];a.update(b,s,1)}}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=v}function Qb(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const P=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(P){return!(P!==Zi&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(P){const q=P===Dl&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(P!==Ia&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Oa&&!q)}function v(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=a.precision!==void 0?a.precision:"highp";const _=v(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const p=a.logarithmicDepthBuffer===!0,x=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=b>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:v,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:O,maxVaryings:L,maxFragmentUniforms:D,vertexTextures:V,maxSamples:B}}function Jb(o){const n=this;let a=null,s=0,u=!1,f=!1;const d=new Jr,h=new Se,v={value:null,needsUpdate:!1};this.uniform=v,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const y=p.length!==0||x||s!==0||u;return u=x,s=p.length,y},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,x){a=_(p,x,0)},this.setState=function(p,x,y){const b=p.clippingPlanes,R=p.clipIntersection,M=p.clipShadows,S=o.get(p);if(!u||b===null||b.length===0||f&&!M)f?_(null):m();else{const O=f?0:s,L=O*4;let D=S.clippingState||null;v.value=D,D=_(b,x,L,y);for(let V=0;V!==L;++V)D[V]=a[V];S.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=O}};function m(){v.value!==a&&(v.value=a,v.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function _(p,x,y,b){const R=p!==null?p.length:0;let M=null;if(R!==0){if(M=v.value,b!==!0||M===null){const S=y+R*4,O=x.matrixWorldInverse;h.getNormalMatrix(O),(M===null||M.length<S)&&(M=new Float32Array(S));for(let L=0,D=y;L!==R;++L,D+=4)d.copy(p[L]).applyMatrix4(O,h),d.normal.toArray(M,D),M[D+3]=d.constant}v.value=M,v.needsUpdate=!0}return n.numPlanes=R,n.numIntersection=0,M}}function $b(o){let n=new WeakMap;function a(d,h){return h===np?d.mapping=ho:h===ip&&(d.mapping=po),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===np||h===ip)if(n.has(d)){const v=n.get(d).texture;return a(v,d.mapping)}else{const v=d.image;if(v&&v.height>0){const m=new $E(v.height);return m.fromEquirectangularTexture(o,d),n.set(d,m),d.addEventListener("dispose",u),a(m.texture,d.mapping)}else return null}}return d}function u(d){const h=d.target;h.removeEventListener("dispose",u);const v=n.get(h);v!==void 0&&(n.delete(h),v.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const lo=4,U0=[.125,.215,.35,.446,.526,.582],es=20,Hh=new uT,N0=new an;let Vh=null,Gh=0,Xh=0,kh=!1;const $r=(1+Math.sqrt(5))/2,ro=1/$r,L0=[new ct(-$r,ro,0),new ct($r,ro,0),new ct(-ro,0,$r),new ct(ro,0,$r),new ct(0,$r,-ro),new ct(0,$r,ro),new ct(-1,1,-1),new ct(1,1,-1),new ct(-1,1,1),new ct(1,1,1)],tA=new ct;class O0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100,f={}){const{size:d=256,position:h=tA}=f;Vh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const v=this._allocateTargets();return v.depthBuffer=!0,this._sceneToCubeUV(n,s,u,v,h),a>0&&this._blur(v,0,0,a),this._applyPMREM(v),this._cleanup(v),v}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Vh,Gh,Xh),this._renderer.xr.enabled=kh,n.scissorTest=!1,bc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===ho||n.mapping===po?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Vh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Xh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Dl,format:Zi,colorSpace:mo,depthBuffer:!1},u=P0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=P0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eA(f)),this._blurMaterial=nA(f,n,a)}return u}_compileMaterial(n){const a=new Ki(this._lodPlanes[0],n);this._renderer.compile(a,Hh)}_sceneToCubeUV(n,a,s,u,f){const v=new Pi(90,1,a,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],p=this._renderer,x=p.autoClear,y=p.toneMapping;p.getClearColor(N0),p.toneMapping=Pa,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null));const R=new Sx({name:"PMREM.Background",side:ui,depthWrite:!1,depthTest:!1}),M=new Ki(new Ll,R);let S=!1;const O=n.background;O?O.isColor&&(R.color.copy(O),n.background=null,S=!0):(R.color.copy(N0),S=!0);for(let L=0;L<6;L++){const D=L%3;D===0?(v.up.set(0,m[L],0),v.position.set(f.x,f.y,f.z),v.lookAt(f.x+_[L],f.y,f.z)):D===1?(v.up.set(0,0,m[L]),v.position.set(f.x,f.y,f.z),v.lookAt(f.x,f.y+_[L],f.z)):(v.up.set(0,m[L],0),v.position.set(f.x,f.y,f.z),v.lookAt(f.x,f.y,f.z+_[L]));const V=this._cubeSize;bc(u,D*V,L>2?V:0,V,V),p.setRenderTarget(u),S&&p.render(M,v),p.render(n,v)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=y,p.autoClear=x,n.background=O}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===ho||n.mapping===po;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=I0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=z0());const f=u?this._cubemapMaterial:this._equirectMaterial,d=new Ki(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=n;const v=this._cubeSize;bc(a,0,0,3*v,2*v),s.setRenderTarget(a),s.render(d,Hh)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=L0[(u-f-1)%L0.length];this._blur(n,f-1,f,d,h)}a.autoClear=s}_blur(n,a,s,u,f){const d=this._pingPongRenderTarget;this._halfBlur(n,d,a,s,u,"latitudinal",f),this._halfBlur(d,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,d,h){const v=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,p=new Ki(this._lodPlanes[u],m),x=m.uniforms,y=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*y):2*Math.PI/(2*es-1),R=f/b,M=isFinite(f)?1+Math.floor(_*R):es;M>es&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${es}`);const S=[];let O=0;for(let P=0;P<es;++P){const q=P/R,w=Math.exp(-q*q/2);S.push(w),P===0?O+=w:P<M&&(O+=2*w)}for(let P=0;P<S.length;P++)S[P]=S[P]/O;x.envMap.value=n.texture,x.samples.value=M,x.weights.value=S,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:L}=this;x.dTheta.value=b,x.mipInt.value=L-s;const D=this._sizeLods[u],V=3*D*(u>L-lo?u-L+lo:0),B=4*(this._cubeSize-D);bc(a,V,B,3*D,2*D),v.setRenderTarget(a),v.render(p,Hh)}}function eA(o){const n=[],a=[],s=[];let u=o;const f=o-lo+1+U0.length;for(let d=0;d<f;d++){const h=Math.pow(2,u);a.push(h);let v=1/h;d>o-lo?v=U0[d-o+lo-1]:d===0&&(v=0),s.push(v);const m=1/(h-2),_=-m,p=1+m,x=[_,_,p,_,p,p,_,_,p,p,_,p],y=6,b=6,R=3,M=2,S=1,O=new Float32Array(R*b*y),L=new Float32Array(M*b*y),D=new Float32Array(S*b*y);for(let B=0;B<y;B++){const P=B%3*2/3-1,q=B>2?0:-1,w=[P,q,0,P+2/3,q,0,P+2/3,q+1,0,P,q,0,P+2/3,q+1,0,P,q+1,0];O.set(w,R*b*B),L.set(x,M*b*B);const C=[B,B,B,B,B,B];D.set(C,S*b*B)}const V=new rs;V.setAttribute("position",new fa(O,R)),V.setAttribute("uv",new fa(L,M)),V.setAttribute("faceIndex",new fa(D,S)),n.push(V),u>lo&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function P0(o,n,a){const s=new Mr(o,n,a);return s.texture.mapping=Bc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function bc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function nA(o,n,a){const s=new Float32Array(es),u=new ct(0,1,0);return new da({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:jp(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function z0(){return new da({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jp(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function I0(){return new da({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function jp(){return`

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
	`}function iA(o){let n=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const v=h.mapping,m=v===np||v===ip,_=v===ho||v===po;if(m||_){let p=n.get(h);const x=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return a===null&&(a=new O0(o)),p=m?a.fromEquirectangular(h,p):a.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture;if(p!==void 0)return p.texture;{const y=h.image;return m&&y&&y.height>0||_&&y&&u(y)?(a===null&&(a=new O0(o)),p=m?a.fromEquirectangular(h):a.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function u(h){let v=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&v++;return v===m}function f(h){const v=h.target;v.removeEventListener("dispose",f);const m=n.get(v);m!==void 0&&(n.delete(v),m.dispose())}function d(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function aA(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&wl("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function rA(o,n,a,s){const u={},f=new WeakMap;function d(p){const x=p.target;x.index!==null&&n.remove(x.index);for(const b in x.attributes)n.remove(x.attributes[b]);x.removeEventListener("dispose",d),delete u[x.id];const y=f.get(x);y&&(n.remove(y),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function h(p,x){return u[x.id]===!0||(x.addEventListener("dispose",d),u[x.id]=!0,a.memory.geometries++),x}function v(p){const x=p.attributes;for(const y in x)n.update(x[y],o.ARRAY_BUFFER)}function m(p){const x=[],y=p.index,b=p.attributes.position;let R=0;if(y!==null){const O=y.array;R=y.version;for(let L=0,D=O.length;L<D;L+=3){const V=O[L+0],B=O[L+1],P=O[L+2];x.push(V,B,B,P,P,V)}}else if(b!==void 0){const O=b.array;R=b.version;for(let L=0,D=O.length/3-1;L<D;L+=3){const V=L+0,B=L+1,P=L+2;x.push(V,B,B,P,P,V)}}else return;const M=new(gx(x)?Mx:yx)(x,1);M.version=R;const S=f.get(p);S&&n.remove(S),f.set(p,M)}function _(p){const x=f.get(p);if(x){const y=p.index;y!==null&&x.version<y.version&&m(p)}else m(p);return f.get(p)}return{get:h,update:v,getWireframeAttribute:_}}function sA(o,n,a){let s;function u(x){s=x}let f,d;function h(x){f=x.type,d=x.bytesPerElement}function v(x,y){o.drawElements(s,y,f,x*d),a.update(y,s,1)}function m(x,y,b){b!==0&&(o.drawElementsInstanced(s,y,f,x*d,b),a.update(y,s,b))}function _(x,y,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,y,0,f,x,0,b);let M=0;for(let S=0;S<b;S++)M+=y[S];a.update(M,s,1)}function p(x,y,b,R){if(b===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<x.length;S++)m(x[S]/d,y[S],R[S]);else{M.multiDrawElementsInstancedWEBGL(s,y,0,f,x,0,R,0,b);let S=0;for(let O=0;O<b;O++)S+=y[O]*R[O];a.update(S,s,1)}}this.setMode=u,this.setIndex=h,this.render=v,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=p}function oA(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function lA(o,n,a){const s=new WeakMap,u=new fn;function f(d,h,v){const m=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=_!==void 0?_.length:0;let x=s.get(h);if(x===void 0||x.count!==p){let C=function(){q.dispose(),s.delete(h),h.removeEventListener("dispose",C)};var y=C;x!==void 0&&x.texture.dispose();const b=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],O=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let D=0;b===!0&&(D=1),R===!0&&(D=2),M===!0&&(D=3);let V=h.attributes.position.count*D,B=1;V>n.maxTextureSize&&(B=Math.ceil(V/n.maxTextureSize),V=n.maxTextureSize);const P=new Float32Array(V*B*4*p),q=new vx(P,V,B,p);q.type=Oa,q.needsUpdate=!0;const w=D*4;for(let X=0;X<p;X++){const lt=S[X],tt=O[X],_t=L[X],ut=V*B*4*X;for(let j=0;j<lt.count;j++){const at=j*w;b===!0&&(u.fromBufferAttribute(lt,j),P[ut+at+0]=u.x,P[ut+at+1]=u.y,P[ut+at+2]=u.z,P[ut+at+3]=0),R===!0&&(u.fromBufferAttribute(tt,j),P[ut+at+4]=u.x,P[ut+at+5]=u.y,P[ut+at+6]=u.z,P[ut+at+7]=0),M===!0&&(u.fromBufferAttribute(_t,j),P[ut+at+8]=u.x,P[ut+at+9]=u.y,P[ut+at+10]=u.z,P[ut+at+11]=_t.itemSize===4?u.w:1)}}x={count:p,texture:q,size:new Ye(V,B)},s.set(h,x),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)v.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let b=0;for(let M=0;M<m.length;M++)b+=m[M];const R=h.morphTargetsRelative?1:1-b;v.getUniforms().setValue(o,"morphTargetBaseInfluence",R),v.getUniforms().setValue(o,"morphTargetInfluences",m)}v.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),v.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function uA(o,n,a,s){let u=new WeakMap;function f(v){const m=s.render.frame,_=v.geometry,p=n.get(v,_);if(u.get(p)!==m&&(n.update(p),u.set(p,m)),v.isInstancedMesh&&(v.hasEventListener("dispose",h)===!1&&v.addEventListener("dispose",h),u.get(v)!==m&&(a.update(v.instanceMatrix,o.ARRAY_BUFFER),v.instanceColor!==null&&a.update(v.instanceColor,o.ARRAY_BUFFER),u.set(v,m))),v.isSkinnedMesh){const x=v.skeleton;u.get(x)!==m&&(x.update(),u.set(x,m))}return p}function d(){u=new WeakMap}function h(v){const m=v.target;m.removeEventListener("dispose",h),a.remove(m.instanceMatrix),m.instanceColor!==null&&a.remove(m.instanceColor)}return{update:f,dispose:d}}const Dx=new In,B0=new Rx(1,1),Ux=new vx,Nx=new zE,Lx=new bx,F0=[],H0=[],V0=new Float32Array(16),G0=new Float32Array(9),X0=new Float32Array(4);function So(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=F0[u];if(f===void 0&&(f=new Float32Array(u),F0[u]=f),n!==0){s.toArray(f,0);for(let d=1,h=0;d!==n;++d)h+=a,o[d].toArray(f,h)}return f}function Un(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function Nn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Hc(o,n){let a=H0[n];a===void 0&&(a=new Int32Array(n),H0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function cA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function fA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Un(a,n))return;o.uniform2fv(this.addr,n),Nn(a,n)}}function dA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(Un(a,n))return;o.uniform3fv(this.addr,n),Nn(a,n)}}function hA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Un(a,n))return;o.uniform4fv(this.addr,n),Nn(a,n)}}function pA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Un(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),Nn(a,n)}else{if(Un(a,s))return;X0.set(s),o.uniformMatrix2fv(this.addr,!1,X0),Nn(a,s)}}function mA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Un(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),Nn(a,n)}else{if(Un(a,s))return;G0.set(s),o.uniformMatrix3fv(this.addr,!1,G0),Nn(a,s)}}function gA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Un(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),Nn(a,n)}else{if(Un(a,s))return;V0.set(s),o.uniformMatrix4fv(this.addr,!1,V0),Nn(a,s)}}function vA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function _A(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Un(a,n))return;o.uniform2iv(this.addr,n),Nn(a,n)}}function xA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(Un(a,n))return;o.uniform3iv(this.addr,n),Nn(a,n)}}function SA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Un(a,n))return;o.uniform4iv(this.addr,n),Nn(a,n)}}function yA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function MA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Un(a,n))return;o.uniform2uiv(this.addr,n),Nn(a,n)}}function EA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(Un(a,n))return;o.uniform3uiv(this.addr,n),Nn(a,n)}}function TA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Un(a,n))return;o.uniform4uiv(this.addr,n),Nn(a,n)}}function bA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(B0.compareFunction=mx,f=B0):f=Dx,a.setTexture2D(n||f,u)}function AA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||Nx,u)}function RA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||Lx,u)}function CA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||Ux,u)}function wA(o){switch(o){case 5126:return cA;case 35664:return fA;case 35665:return dA;case 35666:return hA;case 35674:return pA;case 35675:return mA;case 35676:return gA;case 5124:case 35670:return vA;case 35667:case 35671:return _A;case 35668:case 35672:return xA;case 35669:case 35673:return SA;case 5125:return yA;case 36294:return MA;case 36295:return EA;case 36296:return TA;case 35678:case 36198:case 36298:case 36306:case 35682:return bA;case 35679:case 36299:case 36307:return AA;case 35680:case 36300:case 36308:case 36293:return RA;case 36289:case 36303:case 36311:case 36292:return CA}}function DA(o,n){o.uniform1fv(this.addr,n)}function UA(o,n){const a=So(n,this.size,2);o.uniform2fv(this.addr,a)}function NA(o,n){const a=So(n,this.size,3);o.uniform3fv(this.addr,a)}function LA(o,n){const a=So(n,this.size,4);o.uniform4fv(this.addr,a)}function OA(o,n){const a=So(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function PA(o,n){const a=So(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function zA(o,n){const a=So(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function IA(o,n){o.uniform1iv(this.addr,n)}function BA(o,n){o.uniform2iv(this.addr,n)}function FA(o,n){o.uniform3iv(this.addr,n)}function HA(o,n){o.uniform4iv(this.addr,n)}function VA(o,n){o.uniform1uiv(this.addr,n)}function GA(o,n){o.uniform2uiv(this.addr,n)}function XA(o,n){o.uniform3uiv(this.addr,n)}function kA(o,n){o.uniform4uiv(this.addr,n)}function qA(o,n,a){const s=this.cache,u=n.length,f=Hc(a,u);Un(s,f)||(o.uniform1iv(this.addr,f),Nn(s,f));for(let d=0;d!==u;++d)a.setTexture2D(n[d]||Dx,f[d])}function YA(o,n,a){const s=this.cache,u=n.length,f=Hc(a,u);Un(s,f)||(o.uniform1iv(this.addr,f),Nn(s,f));for(let d=0;d!==u;++d)a.setTexture3D(n[d]||Nx,f[d])}function WA(o,n,a){const s=this.cache,u=n.length,f=Hc(a,u);Un(s,f)||(o.uniform1iv(this.addr,f),Nn(s,f));for(let d=0;d!==u;++d)a.setTextureCube(n[d]||Lx,f[d])}function jA(o,n,a){const s=this.cache,u=n.length,f=Hc(a,u);Un(s,f)||(o.uniform1iv(this.addr,f),Nn(s,f));for(let d=0;d!==u;++d)a.setTexture2DArray(n[d]||Ux,f[d])}function ZA(o){switch(o){case 5126:return DA;case 35664:return UA;case 35665:return NA;case 35666:return LA;case 35674:return OA;case 35675:return PA;case 35676:return zA;case 5124:case 35670:return IA;case 35667:case 35671:return BA;case 35668:case 35672:return FA;case 35669:case 35673:return HA;case 5125:return VA;case 36294:return GA;case 36295:return XA;case 36296:return kA;case 35678:case 36198:case 36298:case 36306:case 35682:return qA;case 35679:case 36299:case 36307:return YA;case 35680:case 36300:case 36308:case 36293:return WA;case 36289:case 36303:case 36311:case 36292:return jA}}class KA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=wA(a.type)}}class QA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=ZA(a.type)}}class JA{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(n,a[h.id],s)}}}const qh=/(\w+)(\])?(\[|\.)?/g;function k0(o,n){o.seq.push(n),o.map[n.id]=n}function $A(o,n,a){const s=o.name,u=s.length;for(qh.lastIndex=0;;){const f=qh.exec(s),d=qh.lastIndex;let h=f[1];const v=f[2]==="]",m=f[3];if(v&&(h=h|0),m===void 0||m==="["&&d+2===u){k0(a,m===void 0?new KA(h,o,n):new QA(h,o,n));break}else{let p=a.map[h];p===void 0&&(p=new JA(h),k0(a,p)),a=p}}}class Lc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),d=n.getUniformLocation(a,f.name);$A(f,d,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,d=a.length;f!==d;++f){const h=a[f],v=s[h.id];v.needsUpdate!==!1&&h.setValue(n,v.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const d=n[u];d.id in a&&s.push(d)}return s}}function q0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const tR=37297;let eR=0;function nR(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===n?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const Y0=new Se;function iR(o){Xe._getMatrix(Y0,Xe.workingColorSpace,o);const n=`mat3( ${Y0.elements.map(a=>a.toFixed(4))} )`;switch(Xe.getTransfer(o)){case Pc:return[n,"LinearTransferOETF"];case nn:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function W0(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+nR(o.getShaderSource(n),h)}else return f}function aR(o,n){const a=iR(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function rR(o,n){let a;switch(n){case jM:a="Linear";break;case ZM:a="Reinhard";break;case KM:a="Cineon";break;case QM:a="ACESFilmic";break;case $M:a="AgX";break;case tE:a="Neutral";break;case JM:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const Ac=new ct;function sR(){Xe.getLuminanceCoefficients(Ac);const o=Ac.x.toFixed(4),n=Ac.y.toFixed(4),a=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function lR(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function uR(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(n,d),locationSize:h}}return a}function xl(o){return o!==""}function j0(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Z0(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const cR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pp(o){return o.replace(cR,dR)}const fR=new Map;function dR(o,n){let a=Ee[n];if(a===void 0){const s=fR.get(n);if(s!==void 0)a=Ee[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Pp(a)}const hR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K0(o){return o.replace(hR,pR)}function pR(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function Q0(o){let n=`precision ${o.precision} float;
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
#define LOW_PRECISION`),n}function mR(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ax?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===RM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ua&&(n="SHADOWMAP_TYPE_VSM"),n}function gR(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ho:case po:n="ENVMAP_TYPE_CUBE";break;case Bc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function vR(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case po:n="ENVMAP_MODE_REFRACTION";break}return n}function _R(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case rx:n="ENVMAP_BLENDING_MULTIPLY";break;case YM:n="ENVMAP_BLENDING_MIX";break;case WM:n="ENVMAP_BLENDING_ADD";break}return n}function xR(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function SR(o,n,a,s){const u=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const v=mR(a),m=gR(a),_=vR(a),p=_R(a),x=xR(a),y=oR(a),b=lR(f),R=u.createProgram();let M,S,O=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(M=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(xl).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(xl).join(`
`),S.length>0&&(S+=`
`)):(M=[Q0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+v:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),S=[Q0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+m:"",a.envMap?"#define "+_:"",a.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+v:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Pa?"#define TONE_MAPPING":"",a.toneMapping!==Pa?Ee.tonemapping_pars_fragment:"",a.toneMapping!==Pa?rR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,aR("linearToOutputTexel",a.outputColorSpace),sR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(xl).join(`
`)),d=Pp(d),d=j0(d,a),d=Z0(d,a),h=Pp(h),h=j0(h,a),h=Z0(h,a),d=K0(d),h=K0(h),a.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",a.glslVersion===u0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===u0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const L=O+M+d,D=O+S+h,V=q0(u,u.VERTEX_SHADER,L),B=q0(u,u.FRAGMENT_SHADER,D);u.attachShader(R,V),u.attachShader(R,B),a.index0AttributeName!==void 0?u.bindAttribLocation(R,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function P(X){if(o.debug.checkShaderErrors){const lt=u.getProgramInfoLog(R)||"",tt=u.getShaderInfoLog(V)||"",_t=u.getShaderInfoLog(B)||"",ut=lt.trim(),j=tt.trim(),at=_t.trim();let Q=!0,St=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(Q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,V,B);else{const Et=W0(u,V,"vertex"),Vt=W0(u,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+ut+`
`+Et+`
`+Vt)}else ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ut):(j===""||at==="")&&(St=!1);St&&(X.diagnostics={runnable:Q,programLog:ut,vertexShader:{log:j,prefix:M},fragmentShader:{log:at,prefix:S}})}u.deleteShader(V),u.deleteShader(B),q=new Lc(u,R),w=uR(u,R)}let q;this.getUniforms=function(){return q===void 0&&P(this),q};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=u.getProgramParameter(R,tR)),C},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=eR++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=V,this.fragmentShader=B,this}let yR=0;class MR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(n);return d.has(u)===!1&&(d.add(u),u.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new ER(n),a.set(n,s)),s}}class ER{constructor(n){this.id=yR++,this.code=n,this.usedTimes=0}}function TR(o,n,a,s,u,f,d){const h=new Wp,v=new MR,m=new Set,_=[],p=u.logarithmicDepthBuffer,x=u.vertexTextures;let y=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(w){return m.add(w),w===0?"uv":`uv${w}`}function M(w,C,X,lt,tt){const _t=lt.fog,ut=tt.geometry,j=w.isMeshStandardMaterial?lt.environment:null,at=(w.isMeshStandardMaterial?a:n).get(w.envMap||j),Q=at&&at.mapping===Bc?at.image.height:null,St=b[w.type];w.precision!==null&&(y=u.getMaxPrecision(w.precision),y!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",y,"instead."));const Et=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Vt=Et!==void 0?Et.length:0;let fe=0;ut.morphAttributes.position!==void 0&&(fe=1),ut.morphAttributes.normal!==void 0&&(fe=2),ut.morphAttributes.color!==void 0&&(fe=3);let Te,I,dt,$;if(St){const ye=la[St];Te=ye.vertexShader,I=ye.fragmentShader}else Te=w.vertexShader,I=w.fragmentShader,v.update(w),dt=v.getVertexShaderID(w),$=v.getFragmentShaderID(w);const st=o.getRenderTarget(),At=o.state.buffers.depth.getReversed(),Ut=tt.isInstancedMesh===!0,Mt=tt.isBatchedMesh===!0,yt=!!w.map,qt=!!w.matcap,z=!!at,Ge=!!w.aoMap,se=!!w.lightMap,$t=!!w.bumpMap,W=!!w.normalMap,oe=!!w.displacementMap,Ht=!!w.emissiveMap,de=!!w.metalnessMap,Be=!!w.roughnessMap,We=w.anisotropy>0,U=w.clearcoat>0,T=w.dispersion>0,nt=w.iridescence>0,mt=w.sheen>0,xt=w.transmission>0,pt=We&&!!w.anisotropyMap,Yt=U&&!!w.clearcoatMap,Dt=U&&!!w.clearcoatNormalMap,Zt=U&&!!w.clearcoatRoughnessMap,te=nt&&!!w.iridescenceMap,Tt=nt&&!!w.iridescenceThicknessMap,Ot=mt&&!!w.sheenColorMap,ae=mt&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,Pt=!!w.specularColorMap,pe=!!w.specularIntensityMap,G=xt&&!!w.transmissionMap,wt=xt&&!!w.thicknessMap,Ct=!!w.gradientMap,Gt=!!w.alphaMap,bt=w.alphaTest>0,ft=!!w.alphaHash,Xt=!!w.extensions;let he=Pa;w.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(he=o.toneMapping);const kt={shaderID:St,shaderType:w.type,shaderName:w.name,vertexShader:Te,fragmentShader:I,defines:w.defines,customVertexShaderID:dt,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:y,batching:Mt,batchingColor:Mt&&tt._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&tt.instanceColor!==null,instancingMorph:Ut&&tt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:st===null?o.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:mo,alphaToCoverage:!!w.alphaToCoverage,map:yt,matcap:qt,envMap:z,envMapMode:z&&at.mapping,envMapCubeUVHeight:Q,aoMap:Ge,lightMap:se,bumpMap:$t,normalMap:W,displacementMap:x&&oe,emissiveMap:Ht,normalMapObjectSpace:W&&w.normalMapType===rE,normalMapTangentSpace:W&&w.normalMapType===aE,metalnessMap:de,roughnessMap:Be,anisotropy:We,anisotropyMap:pt,clearcoat:U,clearcoatMap:Yt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Zt,dispersion:T,iridescence:nt,iridescenceMap:te,iridescenceThicknessMap:Tt,sheen:mt,sheenColorMap:Ot,sheenRoughnessMap:ae,specularMap:Kt,specularColorMap:Pt,specularIntensityMap:pe,transmission:xt,transmissionMap:G,thicknessMap:wt,gradientMap:Ct,opaque:w.transparent===!1&&w.blending===uo&&w.alphaToCoverage===!1,alphaMap:Gt,alphaTest:bt,alphaHash:ft,combine:w.combine,mapUv:yt&&R(w.map.channel),aoMapUv:Ge&&R(w.aoMap.channel),lightMapUv:se&&R(w.lightMap.channel),bumpMapUv:$t&&R(w.bumpMap.channel),normalMapUv:W&&R(w.normalMap.channel),displacementMapUv:oe&&R(w.displacementMap.channel),emissiveMapUv:Ht&&R(w.emissiveMap.channel),metalnessMapUv:de&&R(w.metalnessMap.channel),roughnessMapUv:Be&&R(w.roughnessMap.channel),anisotropyMapUv:pt&&R(w.anisotropyMap.channel),clearcoatMapUv:Yt&&R(w.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&R(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&R(w.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&R(w.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&R(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&R(w.sheenColorMap.channel),sheenRoughnessMapUv:ae&&R(w.sheenRoughnessMap.channel),specularMapUv:Kt&&R(w.specularMap.channel),specularColorMapUv:Pt&&R(w.specularColorMap.channel),specularIntensityMapUv:pe&&R(w.specularIntensityMap.channel),transmissionMapUv:G&&R(w.transmissionMap.channel),thicknessMapUv:wt&&R(w.thicknessMap.channel),alphaMapUv:Gt&&R(w.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(W||We),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!ut.attributes.uv&&(yt||Gt),fog:!!_t,useFog:w.fog===!0,fogExp2:!!_t&&_t.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:At,skinning:tt.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:fe,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&X.length>0,shadowMapType:o.shadowMap.type,toneMapping:he,decodeVideoTexture:yt&&w.map.isVideoTexture===!0&&Xe.getTransfer(w.map.colorSpace)===nn,decodeVideoTextureEmissive:Ht&&w.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(w.emissiveMap.colorSpace)===nn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ua,flipSided:w.side===ui,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&w.extensions.multiDraw===!0||Mt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return kt.vertexUv1s=m.has(1),kt.vertexUv2s=m.has(2),kt.vertexUv3s=m.has(3),m.clear(),kt}function S(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const X in w.defines)C.push(X),C.push(w.defines[X]);return w.isRawShaderMaterial===!1&&(O(C,w),L(C,w),C.push(o.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function O(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function L(w,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),w.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),w.push(h.mask)}function D(w){const C=b[w.type];let X;if(C){const lt=la[C];X=ZE.clone(lt.uniforms)}else X=w.uniforms;return X}function V(w,C){let X;for(let lt=0,tt=_.length;lt<tt;lt++){const _t=_[lt];if(_t.cacheKey===C){X=_t,++X.usedTimes;break}}return X===void 0&&(X=new SR(o,C,w,f),_.push(X)),X}function B(w){if(--w.usedTimes===0){const C=_.indexOf(w);_[C]=_[_.length-1],_.pop(),w.destroy()}}function P(w){v.remove(w)}function q(){v.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:D,acquireProgram:V,releaseProgram:B,releaseShaderCache:P,programs:_,dispose:q}}function bR(){let o=new WeakMap;function n(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,v){o.get(d)[h]=v}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function AR(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function J0(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function $0(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function d(p,x,y,b,R,M){let S=o[n];return S===void 0?(S={id:p.id,object:p,geometry:x,material:y,groupOrder:b,renderOrder:p.renderOrder,z:R,group:M},o[n]=S):(S.id=p.id,S.object=p,S.geometry=x,S.material=y,S.groupOrder=b,S.renderOrder=p.renderOrder,S.z=R,S.group=M),n++,S}function h(p,x,y,b,R,M){const S=d(p,x,y,b,R,M);y.transmission>0?s.push(S):y.transparent===!0?u.push(S):a.push(S)}function v(p,x,y,b,R,M){const S=d(p,x,y,b,R,M);y.transmission>0?s.unshift(S):y.transparent===!0?u.unshift(S):a.unshift(S)}function m(p,x){a.length>1&&a.sort(p||AR),s.length>1&&s.sort(x||J0),u.length>1&&u.sort(x||J0)}function _(){for(let p=n,x=o.length;p<x;p++){const y=o[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:h,unshift:v,finish:_,sort:m}}function RR(){let o=new WeakMap;function n(s,u){const f=o.get(s);let d;return f===void 0?(d=new $0,o.set(s,[d])):u>=f.length?(d=new $0,f.push(d)):d=f[u],d}function a(){o=new WeakMap}return{get:n,dispose:a}}function CR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ct,color:new an};break;case"SpotLight":a={position:new ct,direction:new ct,color:new an,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ct,color:new an,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ct,skyColor:new an,groundColor:new an};break;case"RectAreaLight":a={color:new an,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return o[n.id]=a,a}}}function wR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let DR=0;function UR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function NR(o){const n=new CR,a=wR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ct);const u=new ct,f=new Rn,d=new Rn;function h(m){let _=0,p=0,x=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let y=0,b=0,R=0,M=0,S=0,O=0,L=0,D=0,V=0,B=0,P=0;m.sort(UR);for(let w=0,C=m.length;w<C;w++){const X=m[w],lt=X.color,tt=X.intensity,_t=X.distance,ut=X.shadow&&X.shadow.map?X.shadow.map.texture:null;if(X.isAmbientLight)_+=lt.r*tt,p+=lt.g*tt,x+=lt.b*tt;else if(X.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(X.sh.coefficients[j],tt);P++}else if(X.isDirectionalLight){const j=n.get(X);if(j.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const at=X.shadow,Q=a.get(X);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,s.directionalShadow[y]=Q,s.directionalShadowMap[y]=ut,s.directionalShadowMatrix[y]=X.shadow.matrix,O++}s.directional[y]=j,y++}else if(X.isSpotLight){const j=n.get(X);j.position.setFromMatrixPosition(X.matrixWorld),j.color.copy(lt).multiplyScalar(tt),j.distance=_t,j.coneCos=Math.cos(X.angle),j.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),j.decay=X.decay,s.spot[R]=j;const at=X.shadow;if(X.map&&(s.spotLightMap[V]=X.map,V++,at.updateMatrices(X),X.castShadow&&B++),s.spotLightMatrix[R]=at.matrix,X.castShadow){const Q=a.get(X);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,s.spotShadow[R]=Q,s.spotShadowMap[R]=ut,D++}R++}else if(X.isRectAreaLight){const j=n.get(X);j.color.copy(lt).multiplyScalar(tt),j.halfWidth.set(X.width*.5,0,0),j.halfHeight.set(0,X.height*.5,0),s.rectArea[M]=j,M++}else if(X.isPointLight){const j=n.get(X);if(j.color.copy(X.color).multiplyScalar(X.intensity),j.distance=X.distance,j.decay=X.decay,X.castShadow){const at=X.shadow,Q=a.get(X);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,Q.shadowCameraNear=at.camera.near,Q.shadowCameraFar=at.camera.far,s.pointShadow[b]=Q,s.pointShadowMap[b]=ut,s.pointShadowMatrix[b]=X.shadow.matrix,L++}s.point[b]=j,b++}else if(X.isHemisphereLight){const j=n.get(X);j.skyColor.copy(X.color).multiplyScalar(tt),j.groundColor.copy(X.groundColor).multiplyScalar(tt),s.hemi[S]=j,S++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_FLOAT_1,s.rectAreaLTC2=Ft.LTC_FLOAT_2):(s.rectAreaLTC1=Ft.LTC_HALF_1,s.rectAreaLTC2=Ft.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=p,s.ambient[2]=x;const q=s.hash;(q.directionalLength!==y||q.pointLength!==b||q.spotLength!==R||q.rectAreaLength!==M||q.hemiLength!==S||q.numDirectionalShadows!==O||q.numPointShadows!==L||q.numSpotShadows!==D||q.numSpotMaps!==V||q.numLightProbes!==P)&&(s.directional.length=y,s.spot.length=R,s.rectArea.length=M,s.point.length=b,s.hemi.length=S,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=D+V-B,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=P,q.directionalLength=y,q.pointLength=b,q.spotLength=R,q.rectAreaLength=M,q.hemiLength=S,q.numDirectionalShadows=O,q.numPointShadows=L,q.numSpotShadows=D,q.numSpotMaps=V,q.numLightProbes=P,s.version=DR++)}function v(m,_){let p=0,x=0,y=0,b=0,R=0;const M=_.matrixWorldInverse;for(let S=0,O=m.length;S<O;S++){const L=m[S];if(L.isDirectionalLight){const D=s.directional[p];D.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(M),p++}else if(L.isSpotLight){const D=s.spot[y];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(M),y++}else if(L.isRectAreaLight){const D=s.rectArea[b];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),d.identity(),f.copy(L.matrixWorld),f.premultiply(M),d.extractRotation(f),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),b++}else if(L.isPointLight){const D=s.point[x];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),x++}else if(L.isHemisphereLight){const D=s.hemi[R];D.direction.setFromMatrixPosition(L.matrixWorld),D.direction.transformDirection(M),R++}}}return{setup:h,setupView:v,state:s}}function tx(o){const n=new NR(o),a=[],s=[];function u(_){m.camera=_,a.length=0,s.length=0}function f(_){a.push(_)}function d(_){s.push(_)}function h(){n.setup(a)}function v(_){n.setupView(a,_)}const m={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:m,setupLights:h,setupLightsView:v,pushLight:f,pushShadow:d}}function LR(o){let n=new WeakMap;function a(u,f=0){const d=n.get(u);let h;return d===void 0?(h=new tx(o),n.set(u,[h])):f>=d.length?(h=new tx(o),d.push(h)):h=d[f],h}function s(){n=new WeakMap}return{get:a,dispose:s}}const OR=`void main() {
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
}`;function zR(o,n,a){let s=new Ax;const u=new Ye,f=new Ye,d=new fn,h=new oT({depthPacking:iE}),v=new lT,m={},_=a.maxTextureSize,p={[yr]:ui,[ui]:yr,[ua]:ua},x=new da({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:OR,fragmentShader:PR}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const b=new rs;b.setAttribute("position",new fa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Ki(b,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ax;let S=this.type;this.render=function(B,P,q){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||B.length===0)return;const w=o.getRenderTarget(),C=o.getActiveCubeFace(),X=o.getActiveMipmapLevel(),lt=o.state;lt.setBlending(Sr),lt.buffers.depth.getReversed()===!0?lt.buffers.color.setClear(0,0,0,0):lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);const tt=S!==Ua&&this.type===Ua,_t=S===Ua&&this.type!==Ua;for(let ut=0,j=B.length;ut<j;ut++){const at=B[ut],Q=at.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;u.copy(Q.mapSize);const St=Q.getFrameExtents();if(u.multiply(St),f.copy(Q.mapSize),(u.x>_||u.y>_)&&(u.x>_&&(f.x=Math.floor(_/St.x),u.x=f.x*St.x,Q.mapSize.x=f.x),u.y>_&&(f.y=Math.floor(_/St.y),u.y=f.y*St.y,Q.mapSize.y=f.y)),Q.map===null||tt===!0||_t===!0){const Vt=this.type!==Ua?{minFilter:Si,magFilter:Si}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Mr(u.x,u.y,Vt),Q.map.texture.name=at.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const Et=Q.getViewportCount();for(let Vt=0;Vt<Et;Vt++){const fe=Q.getViewport(Vt);d.set(f.x*fe.x,f.y*fe.y,f.x*fe.z,f.y*fe.w),lt.viewport(d),Q.updateMatrices(at,Vt),s=Q.getFrustum(),D(P,q,Q.camera,at,this.type)}Q.isPointLightShadow!==!0&&this.type===Ua&&O(Q,q),Q.needsUpdate=!1}S=this.type,M.needsUpdate=!1,o.setRenderTarget(w,C,X)};function O(B,P){const q=n.update(R);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,y.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Mr(u.x,u.y)),x.uniforms.shadow_pass.value=B.map.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(P,null,q,x,R,null),y.uniforms.shadow_pass.value=B.mapPass.texture,y.uniforms.resolution.value=B.mapSize,y.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(P,null,q,y,R,null)}function L(B,P,q,w){let C=null;const X=q.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(X!==void 0)C=X;else if(C=q.isPointLight===!0?v:h,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const lt=C.uuid,tt=P.uuid;let _t=m[lt];_t===void 0&&(_t={},m[lt]=_t);let ut=_t[tt];ut===void 0&&(ut=C.clone(),_t[tt]=ut,P.addEventListener("dispose",V)),C=ut}if(C.visible=P.visible,C.wireframe=P.wireframe,w===Ua?C.side=P.shadowSide!==null?P.shadowSide:P.side:C.side=P.shadowSide!==null?P.shadowSide:p[P.side],C.alphaMap=P.alphaMap,C.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,q.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const lt=o.properties.get(C);lt.light=q}return C}function D(B,P,q,w,C){if(B.visible===!1)return;if(B.layers.test(P.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&C===Ua)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,B.matrixWorld);const tt=n.update(B),_t=B.material;if(Array.isArray(_t)){const ut=tt.groups;for(let j=0,at=ut.length;j<at;j++){const Q=ut[j],St=_t[Q.materialIndex];if(St&&St.visible){const Et=L(B,St,w,C);B.onBeforeShadow(o,B,P,q,tt,Et,Q),o.renderBufferDirect(q,null,tt,Et,B,Q),B.onAfterShadow(o,B,P,q,tt,Et,Q)}}}else if(_t.visible){const ut=L(B,_t,w,C);B.onBeforeShadow(o,B,P,q,tt,ut,null),o.renderBufferDirect(q,null,tt,ut,B,null),B.onAfterShadow(o,B,P,q,tt,ut,null)}}const lt=B.children;for(let tt=0,_t=lt.length;tt<_t;tt++)D(lt[tt],P,q,w,C)}function V(B){B.target.removeEventListener("dispose",V);for(const q in m){const w=m[q],C=B.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}const IR={[Zh]:Kh,[Qh]:tp,[Jh]:ep,[fo]:$h,[Kh]:Zh,[tp]:Qh,[ep]:Jh,[$h]:fo};function BR(o,n){function a(){let G=!1;const wt=new fn;let Ct=null;const Gt=new fn(0,0,0,0);return{setMask:function(bt){Ct!==bt&&!G&&(o.colorMask(bt,bt,bt,bt),Ct=bt)},setLocked:function(bt){G=bt},setClear:function(bt,ft,Xt,he,kt){kt===!0&&(bt*=he,ft*=he,Xt*=he),wt.set(bt,ft,Xt,he),Gt.equals(wt)===!1&&(o.clearColor(bt,ft,Xt,he),Gt.copy(wt))},reset:function(){G=!1,Ct=null,Gt.set(-1,0,0,0)}}}function s(){let G=!1,wt=!1,Ct=null,Gt=null,bt=null;return{setReversed:function(ft){if(wt!==ft){const Xt=n.get("EXT_clip_control");ft?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),wt=ft;const he=bt;bt=null,this.setClear(he)}},getReversed:function(){return wt},setTest:function(ft){ft?st(o.DEPTH_TEST):At(o.DEPTH_TEST)},setMask:function(ft){Ct!==ft&&!G&&(o.depthMask(ft),Ct=ft)},setFunc:function(ft){if(wt&&(ft=IR[ft]),Gt!==ft){switch(ft){case Zh:o.depthFunc(o.NEVER);break;case Kh:o.depthFunc(o.ALWAYS);break;case Qh:o.depthFunc(o.LESS);break;case fo:o.depthFunc(o.LEQUAL);break;case Jh:o.depthFunc(o.EQUAL);break;case $h:o.depthFunc(o.GEQUAL);break;case tp:o.depthFunc(o.GREATER);break;case ep:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Gt=ft}},setLocked:function(ft){G=ft},setClear:function(ft){bt!==ft&&(wt&&(ft=1-ft),o.clearDepth(ft),bt=ft)},reset:function(){G=!1,Ct=null,Gt=null,bt=null,wt=!1}}}function u(){let G=!1,wt=null,Ct=null,Gt=null,bt=null,ft=null,Xt=null,he=null,kt=null;return{setTest:function(ye){G||(ye?st(o.STENCIL_TEST):At(o.STENCIL_TEST))},setMask:function(ye){wt!==ye&&!G&&(o.stencilMask(ye),wt=ye)},setFunc:function(ye,Pe,dn){(Ct!==ye||Gt!==Pe||bt!==dn)&&(o.stencilFunc(ye,Pe,dn),Ct=ye,Gt=Pe,bt=dn)},setOp:function(ye,Pe,dn){(ft!==ye||Xt!==Pe||he!==dn)&&(o.stencilOp(ye,Pe,dn),ft=ye,Xt=Pe,he=dn)},setLocked:function(ye){G=ye},setClear:function(ye){kt!==ye&&(o.clearStencil(ye),kt=ye)},reset:function(){G=!1,wt=null,Ct=null,Gt=null,bt=null,ft=null,Xt=null,he=null,kt=null}}}const f=new a,d=new s,h=new u,v=new WeakMap,m=new WeakMap;let _={},p={},x=new WeakMap,y=[],b=null,R=!1,M=null,S=null,O=null,L=null,D=null,V=null,B=null,P=new an(0,0,0),q=0,w=!1,C=null,X=null,lt=null,tt=null,_t=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,at=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Q)[1]),j=at>=1):Q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),j=at>=2);let St=null,Et={};const Vt=o.getParameter(o.SCISSOR_BOX),fe=o.getParameter(o.VIEWPORT),Te=new fn().fromArray(Vt),I=new fn().fromArray(fe);function dt(G,wt,Ct,Gt){const bt=new Uint8Array(4),ft=o.createTexture();o.bindTexture(G,ft),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Xt=0;Xt<Ct;Xt++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(wt,0,o.RGBA,1,1,Gt,0,o.RGBA,o.UNSIGNED_BYTE,bt):o.texImage2D(wt+Xt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,bt);return ft}const $={};$[o.TEXTURE_2D]=dt(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=dt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=dt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=dt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),st(o.DEPTH_TEST),d.setFunc(fo),$t(!1),W(i0),st(o.CULL_FACE),Ge(Sr);function st(G){_[G]!==!0&&(o.enable(G),_[G]=!0)}function At(G){_[G]!==!1&&(o.disable(G),_[G]=!1)}function Ut(G,wt){return p[G]!==wt?(o.bindFramebuffer(G,wt),p[G]=wt,G===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=wt),G===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=wt),!0):!1}function Mt(G,wt){let Ct=y,Gt=!1;if(G){Ct=x.get(wt),Ct===void 0&&(Ct=[],x.set(wt,Ct));const bt=G.textures;if(Ct.length!==bt.length||Ct[0]!==o.COLOR_ATTACHMENT0){for(let ft=0,Xt=bt.length;ft<Xt;ft++)Ct[ft]=o.COLOR_ATTACHMENT0+ft;Ct.length=bt.length,Gt=!0}}else Ct[0]!==o.BACK&&(Ct[0]=o.BACK,Gt=!0);Gt&&o.drawBuffers(Ct)}function yt(G){return b!==G?(o.useProgram(G),b=G,!0):!1}const qt={[ts]:o.FUNC_ADD,[wM]:o.FUNC_SUBTRACT,[DM]:o.FUNC_REVERSE_SUBTRACT};qt[UM]=o.MIN,qt[NM]=o.MAX;const z={[LM]:o.ZERO,[OM]:o.ONE,[PM]:o.SRC_COLOR,[Wh]:o.SRC_ALPHA,[VM]:o.SRC_ALPHA_SATURATE,[FM]:o.DST_COLOR,[IM]:o.DST_ALPHA,[zM]:o.ONE_MINUS_SRC_COLOR,[jh]:o.ONE_MINUS_SRC_ALPHA,[HM]:o.ONE_MINUS_DST_COLOR,[BM]:o.ONE_MINUS_DST_ALPHA,[GM]:o.CONSTANT_COLOR,[XM]:o.ONE_MINUS_CONSTANT_COLOR,[kM]:o.CONSTANT_ALPHA,[qM]:o.ONE_MINUS_CONSTANT_ALPHA};function Ge(G,wt,Ct,Gt,bt,ft,Xt,he,kt,ye){if(G===Sr){R===!0&&(At(o.BLEND),R=!1);return}if(R===!1&&(st(o.BLEND),R=!0),G!==CM){if(G!==M||ye!==w){if((S!==ts||D!==ts)&&(o.blendEquation(o.FUNC_ADD),S=ts,D=ts),ye)switch(G){case uo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case a0:o.blendFunc(o.ONE,o.ONE);break;case r0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case s0:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case uo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case a0:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case r0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case s0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}O=null,L=null,V=null,B=null,P.set(0,0,0),q=0,M=G,w=ye}return}bt=bt||wt,ft=ft||Ct,Xt=Xt||Gt,(wt!==S||bt!==D)&&(o.blendEquationSeparate(qt[wt],qt[bt]),S=wt,D=bt),(Ct!==O||Gt!==L||ft!==V||Xt!==B)&&(o.blendFuncSeparate(z[Ct],z[Gt],z[ft],z[Xt]),O=Ct,L=Gt,V=ft,B=Xt),(he.equals(P)===!1||kt!==q)&&(o.blendColor(he.r,he.g,he.b,kt),P.copy(he),q=kt),M=G,w=!1}function se(G,wt){G.side===ua?At(o.CULL_FACE):st(o.CULL_FACE);let Ct=G.side===ui;wt&&(Ct=!Ct),$t(Ct),G.blending===uo&&G.transparent===!1?Ge(Sr):Ge(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),d.setFunc(G.depthFunc),d.setTest(G.depthTest),d.setMask(G.depthWrite),f.setMask(G.colorWrite);const Gt=G.stencilWrite;h.setTest(Gt),Gt&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ht(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?st(o.SAMPLE_ALPHA_TO_COVERAGE):At(o.SAMPLE_ALPHA_TO_COVERAGE)}function $t(G){C!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),C=G)}function W(G){G!==bM?(st(o.CULL_FACE),G!==X&&(G===i0?o.cullFace(o.BACK):G===AM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):At(o.CULL_FACE),X=G}function oe(G){G!==lt&&(j&&o.lineWidth(G),lt=G)}function Ht(G,wt,Ct){G?(st(o.POLYGON_OFFSET_FILL),(tt!==wt||_t!==Ct)&&(o.polygonOffset(wt,Ct),tt=wt,_t=Ct)):At(o.POLYGON_OFFSET_FILL)}function de(G){G?st(o.SCISSOR_TEST):At(o.SCISSOR_TEST)}function Be(G){G===void 0&&(G=o.TEXTURE0+ut-1),St!==G&&(o.activeTexture(G),St=G)}function We(G,wt,Ct){Ct===void 0&&(St===null?Ct=o.TEXTURE0+ut-1:Ct=St);let Gt=Et[Ct];Gt===void 0&&(Gt={type:void 0,texture:void 0},Et[Ct]=Gt),(Gt.type!==G||Gt.texture!==wt)&&(St!==Ct&&(o.activeTexture(Ct),St=Ct),o.bindTexture(G,wt||$[G]),Gt.type=G,Gt.texture=wt)}function U(){const G=Et[St];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{o.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{o.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xt(){try{o.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{o.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(){try{o.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{o.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Zt(){try{o.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{o.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{o.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(G){Te.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),Te.copy(G))}function ae(G){I.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),I.copy(G))}function Kt(G,wt){let Ct=m.get(wt);Ct===void 0&&(Ct=new WeakMap,m.set(wt,Ct));let Gt=Ct.get(G);Gt===void 0&&(Gt=o.getUniformBlockIndex(wt,G.name),Ct.set(G,Gt))}function Pt(G,wt){const Gt=m.get(wt).get(G);v.get(wt)!==Gt&&(o.uniformBlockBinding(wt,Gt,G.__bindingPointIndex),v.set(wt,Gt))}function pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},St=null,Et={},p={},x=new WeakMap,y=[],b=null,R=!1,M=null,S=null,O=null,L=null,D=null,V=null,B=null,P=new an(0,0,0),q=0,w=!1,C=null,X=null,lt=null,tt=null,_t=null,Te.set(0,0,o.canvas.width,o.canvas.height),I.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:st,disable:At,bindFramebuffer:Ut,drawBuffers:Mt,useProgram:yt,setBlending:Ge,setMaterial:se,setFlipSided:$t,setCullFace:W,setLineWidth:oe,setPolygonOffset:Ht,setScissorTest:de,activeTexture:Be,bindTexture:We,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:nt,texImage2D:te,texImage3D:Tt,updateUBOMapping:Kt,uniformBlockBinding:Pt,texStorage2D:Dt,texStorage3D:Zt,texSubImage2D:mt,texSubImage3D:xt,compressedTexSubImage2D:pt,compressedTexSubImage3D:Yt,scissor:Ot,viewport:ae,reset:pe}}function FR(o,n,a,s,u,f,d){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,v=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ye,_=new WeakMap;let p;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(U,T){return y?new OffscreenCanvas(U,T):Ic("canvas")}function R(U,T,nt){let mt=1;const xt=We(U);if((xt.width>nt||xt.height>nt)&&(mt=nt/Math.max(xt.width,xt.height)),mt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const pt=Math.floor(mt*xt.width),Yt=Math.floor(mt*xt.height);p===void 0&&(p=b(pt,Yt));const Dt=T?b(pt,Yt):p;return Dt.width=pt,Dt.height=Yt,Dt.getContext("2d").drawImage(U,0,0,pt,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+pt+"x"+Yt+")."),Dt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),U;return U}function M(U){return U.generateMipmaps}function S(U){o.generateMipmap(U)}function O(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(U,T,nt,mt,xt=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let pt=T;if(T===o.RED&&(nt===o.FLOAT&&(pt=o.R32F),nt===o.HALF_FLOAT&&(pt=o.R16F),nt===o.UNSIGNED_BYTE&&(pt=o.R8)),T===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(pt=o.R8UI),nt===o.UNSIGNED_SHORT&&(pt=o.R16UI),nt===o.UNSIGNED_INT&&(pt=o.R32UI),nt===o.BYTE&&(pt=o.R8I),nt===o.SHORT&&(pt=o.R16I),nt===o.INT&&(pt=o.R32I)),T===o.RG&&(nt===o.FLOAT&&(pt=o.RG32F),nt===o.HALF_FLOAT&&(pt=o.RG16F),nt===o.UNSIGNED_BYTE&&(pt=o.RG8)),T===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(pt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(pt=o.RG16UI),nt===o.UNSIGNED_INT&&(pt=o.RG32UI),nt===o.BYTE&&(pt=o.RG8I),nt===o.SHORT&&(pt=o.RG16I),nt===o.INT&&(pt=o.RG32I)),T===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),nt===o.UNSIGNED_INT&&(pt=o.RGB32UI),nt===o.BYTE&&(pt=o.RGB8I),nt===o.SHORT&&(pt=o.RGB16I),nt===o.INT&&(pt=o.RGB32I)),T===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(pt=o.RGBA32UI),nt===o.BYTE&&(pt=o.RGBA8I),nt===o.SHORT&&(pt=o.RGBA16I),nt===o.INT&&(pt=o.RGBA32I)),T===o.RGB&&(nt===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),nt===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),T===o.RGBA){const Yt=xt?Pc:Xe.getTransfer(mt);nt===o.FLOAT&&(pt=o.RGBA32F),nt===o.HALF_FLOAT&&(pt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(pt=Yt===nn?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&n.get("EXT_color_buffer_float"),pt}function D(U,T){let nt;return U?T===null||T===as||T===bl?nt=o.DEPTH24_STENCIL8:T===Oa?nt=o.DEPTH32F_STENCIL8:T===Tl&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===as||T===bl?nt=o.DEPTH_COMPONENT24:T===Oa?nt=o.DEPTH_COMPONENT32F:T===Tl&&(nt=o.DEPTH_COMPONENT16),nt}function V(U,T){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==Si&&U.minFilter!==xi?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function B(U){const T=U.target;T.removeEventListener("dispose",B),q(T),T.isVideoTexture&&_.delete(T)}function P(U){const T=U.target;T.removeEventListener("dispose",P),C(T)}function q(U){const T=s.get(U);if(T.__webglInit===void 0)return;const nt=U.source,mt=x.get(nt);if(mt){const xt=mt[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&w(U),Object.keys(mt).length===0&&x.delete(nt)}s.remove(U)}function w(U){const T=s.get(U);o.deleteTexture(T.__webglTexture);const nt=U.source,mt=x.get(nt);delete mt[T.__cacheKey],d.memory.textures--}function C(U){const T=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let xt=0;xt<T.__webglFramebuffer[mt].length;xt++)o.deleteFramebuffer(T.__webglFramebuffer[mt][xt]);else o.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)o.deleteFramebuffer(T.__webglFramebuffer[mt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const nt=U.textures;for(let mt=0,xt=nt.length;mt<xt;mt++){const pt=s.get(nt[mt]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),d.memory.textures--),s.remove(nt[mt])}s.remove(U)}let X=0;function lt(){X=0}function tt(){const U=X;return U>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+u.maxTextures),X+=1,U}function _t(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function ut(U,T){const nt=s.get(U);if(U.isVideoTexture&&de(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&nt.__version!==U.version){const mt=U.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(nt,U,T);return}}else U.isExternalTexture&&(nt.__webglTexture=U.sourceTexture?U.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+T)}function j(U,T){const nt=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){$(nt,U,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+T)}function at(U,T){const nt=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){$(nt,U,T);return}a.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+T)}function Q(U,T){const nt=s.get(U);if(U.version>0&&nt.__version!==U.version){st(nt,U,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+T)}const St={[ap]:o.REPEAT,[ns]:o.CLAMP_TO_EDGE,[rp]:o.MIRRORED_REPEAT},Et={[Si]:o.NEAREST,[eE]:o.NEAREST_MIPMAP_NEAREST,[sc]:o.NEAREST_MIPMAP_LINEAR,[xi]:o.LINEAR,[vh]:o.LINEAR_MIPMAP_NEAREST,[xr]:o.LINEAR_MIPMAP_LINEAR},Vt={[sE]:o.NEVER,[dE]:o.ALWAYS,[oE]:o.LESS,[mx]:o.LEQUAL,[lE]:o.EQUAL,[fE]:o.GEQUAL,[uE]:o.GREATER,[cE]:o.NOTEQUAL};function fe(U,T){if(T.type===Oa&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===xi||T.magFilter===vh||T.magFilter===sc||T.magFilter===xr||T.minFilter===xi||T.minFilter===vh||T.minFilter===sc||T.minFilter===xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,St[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,St[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,St[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,Et[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,Et[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Vt[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Si||T.minFilter!==sc&&T.minFilter!==xr||T.type===Oa&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const nt=n.get("EXT_texture_filter_anisotropic");o.texParameterf(U,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Te(U,T){let nt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",B));const mt=T.source;let xt=x.get(mt);xt===void 0&&(xt={},x.set(mt,xt));const pt=_t(T);if(pt!==U.__cacheKey){xt[pt]===void 0&&(xt[pt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,nt=!0),xt[pt].usedTimes++;const Yt=xt[U.__cacheKey];Yt!==void 0&&(xt[U.__cacheKey].usedTimes--,Yt.usedTimes===0&&w(T)),U.__cacheKey=pt,U.__webglTexture=xt[pt].texture}return nt}function I(U,T,nt){return Math.floor(Math.floor(U/nt)/T)}function dt(U,T,nt,mt){const pt=U.updateRanges;if(pt.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,nt,mt,T.data);else{pt.sort((Tt,Ot)=>Tt.start-Ot.start);let Yt=0;for(let Tt=1;Tt<pt.length;Tt++){const Ot=pt[Yt],ae=pt[Tt],Kt=Ot.start+Ot.count,Pt=I(ae.start,T.width,4),pe=I(Ot.start,T.width,4);ae.start<=Kt+1&&Pt===pe&&I(ae.start+ae.count-1,T.width,4)===Pt?Ot.count=Math.max(Ot.count,ae.start+ae.count-Ot.start):(++Yt,pt[Yt]=ae)}pt.length=Yt+1;const Dt=o.getParameter(o.UNPACK_ROW_LENGTH),Zt=o.getParameter(o.UNPACK_SKIP_PIXELS),te=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,Ot=pt.length;Tt<Ot;Tt++){const ae=pt[Tt],Kt=Math.floor(ae.start/4),Pt=Math.ceil(ae.count/4),pe=Kt%T.width,G=Math.floor(Kt/T.width),wt=Pt,Ct=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,pe),o.pixelStorei(o.UNPACK_SKIP_ROWS,G),a.texSubImage2D(o.TEXTURE_2D,0,pe,G,wt,Ct,nt,mt,T.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Dt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Zt),o.pixelStorei(o.UNPACK_SKIP_ROWS,te)}}function $(U,T,nt){let mt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=o.TEXTURE_3D);const xt=Te(U,T),pt=T.source;a.bindTexture(mt,U.__webglTexture,o.TEXTURE0+nt);const Yt=s.get(pt);if(pt.version!==Yt.__version||xt===!0){a.activeTexture(o.TEXTURE0+nt);const Dt=Xe.getPrimaries(Xe.workingColorSpace),Zt=T.colorSpace===La?null:Xe.getPrimaries(T.colorSpace),te=T.colorSpace===La||Dt===Zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Tt=R(T.image,!1,u.maxTextureSize);Tt=Be(T,Tt);const Ot=f.convert(T.format,T.colorSpace),ae=f.convert(T.type);let Kt=L(T.internalFormat,Ot,ae,T.colorSpace,T.isVideoTexture);fe(mt,T);let Pt;const pe=T.mipmaps,G=T.isVideoTexture!==!0,wt=Yt.__version===void 0||xt===!0,Ct=pt.dataReady,Gt=V(T,Tt);if(T.isDepthTexture)Kt=D(T.format===Rl,T.type),wt&&(G?a.texStorage2D(o.TEXTURE_2D,1,Kt,Tt.width,Tt.height):a.texImage2D(o.TEXTURE_2D,0,Kt,Tt.width,Tt.height,0,Ot,ae,null));else if(T.isDataTexture)if(pe.length>0){G&&wt&&a.texStorage2D(o.TEXTURE_2D,Gt,Kt,pe[0].width,pe[0].height);for(let bt=0,ft=pe.length;bt<ft;bt++)Pt=pe[bt],G?Ct&&a.texSubImage2D(o.TEXTURE_2D,bt,0,0,Pt.width,Pt.height,Ot,ae,Pt.data):a.texImage2D(o.TEXTURE_2D,bt,Kt,Pt.width,Pt.height,0,Ot,ae,Pt.data);T.generateMipmaps=!1}else G?(wt&&a.texStorage2D(o.TEXTURE_2D,Gt,Kt,Tt.width,Tt.height),Ct&&dt(T,Tt,Ot,ae)):a.texImage2D(o.TEXTURE_2D,0,Kt,Tt.width,Tt.height,0,Ot,ae,Tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){G&&wt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,Kt,pe[0].width,pe[0].height,Tt.depth);for(let bt=0,ft=pe.length;bt<ft;bt++)if(Pt=pe[bt],T.format!==Zi)if(Ot!==null)if(G){if(Ct)if(T.layerUpdates.size>0){const Xt=D0(Pt.width,Pt.height,T.format,T.type);for(const he of T.layerUpdates){const kt=Pt.data.subarray(he*Xt/Pt.data.BYTES_PER_ELEMENT,(he+1)*Xt/Pt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,he,Pt.width,Pt.height,1,Ot,kt)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Pt.width,Pt.height,Tt.depth,Ot,Pt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,bt,Kt,Pt.width,Pt.height,Tt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Ct&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Pt.width,Pt.height,Tt.depth,Ot,ae,Pt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,bt,Kt,Pt.width,Pt.height,Tt.depth,0,Ot,ae,Pt.data)}else{G&&wt&&a.texStorage2D(o.TEXTURE_2D,Gt,Kt,pe[0].width,pe[0].height);for(let bt=0,ft=pe.length;bt<ft;bt++)Pt=pe[bt],T.format!==Zi?Ot!==null?G?Ct&&a.compressedTexSubImage2D(o.TEXTURE_2D,bt,0,0,Pt.width,Pt.height,Ot,Pt.data):a.compressedTexImage2D(o.TEXTURE_2D,bt,Kt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Ct&&a.texSubImage2D(o.TEXTURE_2D,bt,0,0,Pt.width,Pt.height,Ot,ae,Pt.data):a.texImage2D(o.TEXTURE_2D,bt,Kt,Pt.width,Pt.height,0,Ot,ae,Pt.data)}else if(T.isDataArrayTexture)if(G){if(wt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,Kt,Tt.width,Tt.height,Tt.depth),Ct)if(T.layerUpdates.size>0){const bt=D0(Tt.width,Tt.height,T.format,T.type);for(const ft of T.layerUpdates){const Xt=Tt.data.subarray(ft*bt/Tt.data.BYTES_PER_ELEMENT,(ft+1)*bt/Tt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ft,Tt.width,Tt.height,1,Ot,ae,Xt)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ot,ae,Tt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Kt,Tt.width,Tt.height,Tt.depth,0,Ot,ae,Tt.data);else if(T.isData3DTexture)G?(wt&&a.texStorage3D(o.TEXTURE_3D,Gt,Kt,Tt.width,Tt.height,Tt.depth),Ct&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ot,ae,Tt.data)):a.texImage3D(o.TEXTURE_3D,0,Kt,Tt.width,Tt.height,Tt.depth,0,Ot,ae,Tt.data);else if(T.isFramebufferTexture){if(wt)if(G)a.texStorage2D(o.TEXTURE_2D,Gt,Kt,Tt.width,Tt.height);else{let bt=Tt.width,ft=Tt.height;for(let Xt=0;Xt<Gt;Xt++)a.texImage2D(o.TEXTURE_2D,Xt,Kt,bt,ft,0,Ot,ae,null),bt>>=1,ft>>=1}}else if(pe.length>0){if(G&&wt){const bt=We(pe[0]);a.texStorage2D(o.TEXTURE_2D,Gt,Kt,bt.width,bt.height)}for(let bt=0,ft=pe.length;bt<ft;bt++)Pt=pe[bt],G?Ct&&a.texSubImage2D(o.TEXTURE_2D,bt,0,0,Ot,ae,Pt):a.texImage2D(o.TEXTURE_2D,bt,Kt,Ot,ae,Pt);T.generateMipmaps=!1}else if(G){if(wt){const bt=We(Tt);a.texStorage2D(o.TEXTURE_2D,Gt,Kt,bt.width,bt.height)}Ct&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Ot,ae,Tt)}else a.texImage2D(o.TEXTURE_2D,0,Kt,Ot,ae,Tt);M(T)&&S(mt),Yt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function st(U,T,nt){if(T.image.length!==6)return;const mt=Te(U,T),xt=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+nt);const pt=s.get(xt);if(xt.version!==pt.__version||mt===!0){a.activeTexture(o.TEXTURE0+nt);const Yt=Xe.getPrimaries(Xe.workingColorSpace),Dt=T.colorSpace===La?null:Xe.getPrimaries(T.colorSpace),Zt=T.colorSpace===La||Yt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);const te=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,Ot=[];for(let ft=0;ft<6;ft++)!te&&!Tt?Ot[ft]=R(T.image[ft],!0,u.maxCubemapSize):Ot[ft]=Tt?T.image[ft].image:T.image[ft],Ot[ft]=Be(T,Ot[ft]);const ae=Ot[0],Kt=f.convert(T.format,T.colorSpace),Pt=f.convert(T.type),pe=L(T.internalFormat,Kt,Pt,T.colorSpace),G=T.isVideoTexture!==!0,wt=pt.__version===void 0||mt===!0,Ct=xt.dataReady;let Gt=V(T,ae);fe(o.TEXTURE_CUBE_MAP,T);let bt;if(te){G&&wt&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,pe,ae.width,ae.height);for(let ft=0;ft<6;ft++){bt=Ot[ft].mipmaps;for(let Xt=0;Xt<bt.length;Xt++){const he=bt[Xt];T.format!==Zi?Kt!==null?G?Ct&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt,0,0,he.width,he.height,Kt,he.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt,pe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt,0,0,he.width,he.height,Kt,Pt,he.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt,pe,he.width,he.height,0,Kt,Pt,he.data)}}}else{if(bt=T.mipmaps,G&&wt){bt.length>0&&Gt++;const ft=We(Ot[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,pe,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(Tt){G?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Ot[ft].width,Ot[ft].height,Kt,Pt,Ot[ft].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,pe,Ot[ft].width,Ot[ft].height,0,Kt,Pt,Ot[ft].data);for(let Xt=0;Xt<bt.length;Xt++){const kt=bt[Xt].image[ft].image;G?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt+1,0,0,kt.width,kt.height,Kt,Pt,kt.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt+1,pe,kt.width,kt.height,0,Kt,Pt,kt.data)}}else{G?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Kt,Pt,Ot[ft]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,pe,Kt,Pt,Ot[ft]);for(let Xt=0;Xt<bt.length;Xt++){const he=bt[Xt];G?Ct&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt+1,0,0,Kt,Pt,he.image[ft]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt+1,pe,Kt,Pt,he.image[ft])}}}M(T)&&S(o.TEXTURE_CUBE_MAP),pt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function At(U,T,nt,mt,xt,pt){const Yt=f.convert(nt.format,nt.colorSpace),Dt=f.convert(nt.type),Zt=L(nt.internalFormat,Yt,Dt,nt.colorSpace),te=s.get(T),Tt=s.get(nt);if(Tt.__renderTarget=T,!te.__hasExternalTextures){const Ot=Math.max(1,T.width>>pt),ae=Math.max(1,T.height>>pt);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?a.texImage3D(xt,pt,Zt,Ot,ae,T.depth,0,Yt,Dt,null):a.texImage2D(xt,pt,Zt,Ot,ae,0,Yt,Dt,null)}a.bindFramebuffer(o.FRAMEBUFFER,U),Ht(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,xt,Tt.__webglTexture,0,oe(T)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,xt,Tt.__webglTexture,pt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ut(U,T,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const mt=T.depthTexture,xt=mt&&mt.isDepthTexture?mt.type:null,pt=D(T.stencilBuffer,xt),Yt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=oe(T);Ht(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,pt,T.width,T.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,pt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,pt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Yt,o.RENDERBUFFER,U)}else{const mt=T.textures;for(let xt=0;xt<mt.length;xt++){const pt=mt[xt],Yt=f.convert(pt.format,pt.colorSpace),Dt=f.convert(pt.type),Zt=L(pt.internalFormat,Yt,Dt,pt.colorSpace),te=oe(T);nt&&Ht(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Zt,T.width,T.height):Ht(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,te,Zt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Zt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Mt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(T.depthTexture);mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ut(T.depthTexture,0);const xt=mt.__webglTexture,pt=oe(T);if(T.depthTexture.format===Al)Ht(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0);else if(T.depthTexture.format===Rl)Ht(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function yt(U){const T=s.get(U),nt=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const mt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){const xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",xt)};mt.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=mt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");const mt=U.texture.mipmaps;mt&&mt.length>0?Mt(T.__webglFramebuffer[0],U):Mt(T.__webglFramebuffer,U)}else if(nt){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=o.createRenderbuffer(),Ut(T.__webglDepthbuffer[mt],U,!1);else{const xt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,pt)}}else{const mt=U.texture.mipmaps;if(mt&&mt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Ut(T.__webglDepthbuffer,U,!1);else{const xt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,pt)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function qt(U,T,nt){const mt=s.get(U);T!==void 0&&At(mt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&yt(U)}function z(U){const T=U.texture,nt=s.get(U),mt=s.get(T);U.addEventListener("dispose",P);const xt=U.textures,pt=U.isWebGLCubeRenderTarget===!0,Yt=xt.length>1;if(Yt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=T.version,d.memory.textures++),pt){nt.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer[Dt]=[];for(let Zt=0;Zt<T.mipmaps.length;Zt++)nt.__webglFramebuffer[Dt][Zt]=o.createFramebuffer()}else nt.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Dt=0;Dt<T.mipmaps.length;Dt++)nt.__webglFramebuffer[Dt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(Yt)for(let Dt=0,Zt=xt.length;Dt<Zt;Dt++){const te=s.get(xt[Dt]);te.__webglTexture===void 0&&(te.__webglTexture=o.createTexture(),d.memory.textures++)}if(U.samples>0&&Ht(U)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Dt=0;Dt<xt.length;Dt++){const Zt=xt[Dt];nt.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt]);const te=f.convert(Zt.format,Zt.colorSpace),Tt=f.convert(Zt.type),Ot=L(Zt.internalFormat,te,Tt,Zt.colorSpace,U.isXRRenderTarget===!0),ae=oe(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ae,Ot,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),Ut(nt.__webglDepthRenderbuffer,U,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){a.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),fe(o.TEXTURE_CUBE_MAP,T);for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Zt=0;Zt<T.mipmaps.length;Zt++)At(nt.__webglFramebuffer[Dt][Zt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Zt);else At(nt.__webglFramebuffer[Dt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(T)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Yt){for(let Dt=0,Zt=xt.length;Dt<Zt;Dt++){const te=xt[Dt],Tt=s.get(te);let Ot=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ot=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ot,Tt.__webglTexture),fe(Ot,te),At(nt.__webglFramebuffer,U,te,o.COLOR_ATTACHMENT0+Dt,Ot,0),M(te)&&S(Ot)}a.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Dt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Dt,mt.__webglTexture),fe(Dt,T),T.mipmaps&&T.mipmaps.length>0)for(let Zt=0;Zt<T.mipmaps.length;Zt++)At(nt.__webglFramebuffer[Zt],U,T,o.COLOR_ATTACHMENT0,Dt,Zt);else At(nt.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,Dt,0);M(T)&&S(Dt),a.unbindTexture()}U.depthBuffer&&yt(U)}function Ge(U){const T=U.textures;for(let nt=0,mt=T.length;nt<mt;nt++){const xt=T[nt];if(M(xt)){const pt=O(U),Yt=s.get(xt).__webglTexture;a.bindTexture(pt,Yt),S(pt),a.unbindTexture()}}}const se=[],$t=[];function W(U){if(U.samples>0){if(Ht(U)===!1){const T=U.textures,nt=U.width,mt=U.height;let xt=o.COLOR_BUFFER_BIT;const pt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Yt=s.get(U),Dt=T.length>1;if(Dt)for(let te=0;te<T.length;te++)a.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);const Zt=U.texture.mipmaps;Zt&&Zt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let te=0;te<T.length;te++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[te]);const Tt=s.get(T[te]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Tt,0)}o.blitFramebuffer(0,0,nt,mt,0,0,nt,mt,xt,o.NEAREST),v===!0&&(se.length=0,$t.length=0,se.push(o.COLOR_ATTACHMENT0+te),U.depthBuffer&&U.resolveDepthBuffer===!1&&(se.push(pt),$t.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,$t)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,se))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let te=0;te<T.length;te++){a.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[te]);const Tt=s.get(T[te]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.TEXTURE_2D,Tt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&v){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function oe(U){return Math.min(u.maxSamples,U.samples)}function Ht(U){const T=s.get(U);return U.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function de(U){const T=d.render.frame;_.get(U)!==T&&(_.set(U,T),U.update())}function Be(U,T){const nt=U.colorSpace,mt=U.format,xt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||nt!==mo&&nt!==La&&(Xe.getTransfer(nt)===nn?(mt!==Zi||xt!==Ia)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),T}function We(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(m.width=U.naturalWidth||U.width,m.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(m.width=U.displayWidth,m.height=U.displayHeight):(m.width=U.width,m.height=U.height),m}this.allocateTextureUnit=tt,this.resetTextureUnits=lt,this.setTexture2D=ut,this.setTexture2DArray=j,this.setTexture3D=at,this.setTextureCube=Q,this.rebindTextures=qt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Ht}function HR(o,n){function a(s,u=La){let f;const d=Xe.getTransfer(u);if(s===Ia)return o.UNSIGNED_BYTE;if(s===Fp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Hp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===ux)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===cx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===ox)return o.BYTE;if(s===lx)return o.SHORT;if(s===Tl)return o.UNSIGNED_SHORT;if(s===Bp)return o.INT;if(s===as)return o.UNSIGNED_INT;if(s===Oa)return o.FLOAT;if(s===Dl)return o.HALF_FLOAT;if(s===fx)return o.ALPHA;if(s===dx)return o.RGB;if(s===Zi)return o.RGBA;if(s===Al)return o.DEPTH_COMPONENT;if(s===Rl)return o.DEPTH_STENCIL;if(s===hx)return o.RED;if(s===Vp)return o.RED_INTEGER;if(s===px)return o.RG;if(s===Gp)return o.RG_INTEGER;if(s===Xp)return o.RGBA_INTEGER;if(s===wc||s===Dc||s===Uc||s===Nc)if(d===nn)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===wc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Dc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Uc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===wc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Dc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Uc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Nc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===sp||s===op||s===lp||s===up)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===sp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===op)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===lp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===up)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===cp||s===fp||s===dp)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===cp||s===fp)return d===nn?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===dp)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===hp||s===pp||s===mp||s===gp||s===vp||s===_p||s===xp||s===Sp||s===yp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===hp)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===pp)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===mp)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===gp)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===vp)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===_p)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===xp)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Sp)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===yp)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Mp)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Ep)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Tp)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===bp)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ap)return d===nn?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Rp||s===Cp||s===wp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===Rp)return d===nn?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Cp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===wp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Dp||s===Up||s===Np||s===Lp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===Dp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Up)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Np)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Lp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===bl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const VR=`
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

}`;class XR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new Cx(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new da({vertexShader:VR,fragmentShader:GR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Ki(new xo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kR extends vo{constructor(n,a){super();const s=this;let u=null,f=1,d=null,h="local-floor",v=1,m=null,_=null,p=null,x=null,y=null,b=null;const R=typeof XRWebGLBinding<"u",M=new XR,S={},O=a.getContextAttributes();let L=null,D=null;const V=[],B=[],P=new Ye;let q=null;const w=new Pi;w.viewport=new fn;const C=new Pi;C.viewport=new fn;const X=[w,C],lt=new cT;let tt=null,_t=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=V[$];return st===void 0&&(st=new Bh,V[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=V[$];return st===void 0&&(st=new Bh,V[$]=st),st.getGripSpace()},this.getHand=function($){let st=V[$];return st===void 0&&(st=new Bh,V[$]=st),st.getHandSpace()};function ut($){const st=B.indexOf($.inputSource);if(st===-1)return;const At=V[st];At!==void 0&&(At.update($.inputSource,$.frame,m||d),At.dispatchEvent({type:$.type,data:$.inputSource}))}function j(){u.removeEventListener("select",ut),u.removeEventListener("selectstart",ut),u.removeEventListener("selectend",ut),u.removeEventListener("squeeze",ut),u.removeEventListener("squeezestart",ut),u.removeEventListener("squeezeend",ut),u.removeEventListener("end",j),u.removeEventListener("inputsourceschange",at);for(let $=0;$<V.length;$++){const st=B[$];st!==null&&(B[$]=null,V[$].disconnect(st))}tt=null,_t=null,M.reset();for(const $ in S)delete S[$];n.setRenderTarget(L),y=null,x=null,p=null,u=null,D=null,dt.stop(),s.isPresenting=!1,n.setPixelRatio(q),n.setSize(P.width,P.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){h=$,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function($){m=$},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(u,a)),p},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function($){if(u=$,u!==null){if(L=n.getRenderTarget(),u.addEventListener("select",ut),u.addEventListener("selectstart",ut),u.addEventListener("selectend",ut),u.addEventListener("squeeze",ut),u.addEventListener("squeezestart",ut),u.addEventListener("squeezeend",ut),u.addEventListener("end",j),u.addEventListener("inputsourceschange",at),O.xrCompatible!==!0&&await a.makeXRCompatible(),q=n.getPixelRatio(),n.getSize(P),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ut=null,Mt=null;O.depth&&(Mt=O.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,At=O.stencil?Rl:Al,Ut=O.stencil?bl:as);const yt={colorFormat:a.RGBA8,depthFormat:Mt,scaleFactor:f};p=this.getBinding(),x=p.createProjectionLayer(yt),u.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),D=new Mr(x.textureWidth,x.textureHeight,{format:Zi,type:Ia,depthTexture:new Rx(x.textureWidth,x.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:O.stencil,colorSpace:n.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const At={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:f};y=new XRWebGLLayer(u,a,At),u.updateRenderState({baseLayer:y}),n.setPixelRatio(1),n.setSize(y.framebufferWidth,y.framebufferHeight,!1),D=new Mr(y.framebufferWidth,y.framebufferHeight,{format:Zi,type:Ia,colorSpace:n.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(v),m=null,d=await u.requestReferenceSpace(h),dt.setContext(u),dt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function at($){for(let st=0;st<$.removed.length;st++){const At=$.removed[st],Ut=B.indexOf(At);Ut>=0&&(B[Ut]=null,V[Ut].disconnect(At))}for(let st=0;st<$.added.length;st++){const At=$.added[st];let Ut=B.indexOf(At);if(Ut===-1){for(let yt=0;yt<V.length;yt++)if(yt>=B.length){B.push(At),Ut=yt;break}else if(B[yt]===null){B[yt]=At,Ut=yt;break}if(Ut===-1)break}const Mt=V[Ut];Mt&&Mt.connect(At)}}const Q=new ct,St=new ct;function Et($,st,At){Q.setFromMatrixPosition(st.matrixWorld),St.setFromMatrixPosition(At.matrixWorld);const Ut=Q.distanceTo(St),Mt=st.projectionMatrix.elements,yt=At.projectionMatrix.elements,qt=Mt[14]/(Mt[10]-1),z=Mt[14]/(Mt[10]+1),Ge=(Mt[9]+1)/Mt[5],se=(Mt[9]-1)/Mt[5],$t=(Mt[8]-1)/Mt[0],W=(yt[8]+1)/yt[0],oe=qt*$t,Ht=qt*W,de=Ut/(-$t+W),Be=de*-$t;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Be),$.translateZ(de),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Mt[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const We=qt+de,U=z+de,T=oe-Be,nt=Ht+(Ut-Be),mt=Ge*z/U*We,xt=se*z/U*We;$.projectionMatrix.makePerspective(T,nt,mt,xt,We,U),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Vt($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(u===null)return;let st=$.near,At=$.far;M.texture!==null&&(M.depthNear>0&&(st=M.depthNear),M.depthFar>0&&(At=M.depthFar)),lt.near=C.near=w.near=st,lt.far=C.far=w.far=At,(tt!==lt.near||_t!==lt.far)&&(u.updateRenderState({depthNear:lt.near,depthFar:lt.far}),tt=lt.near,_t=lt.far),lt.layers.mask=$.layers.mask|6,w.layers.mask=lt.layers.mask&3,C.layers.mask=lt.layers.mask&5;const Ut=$.parent,Mt=lt.cameras;Vt(lt,Ut);for(let yt=0;yt<Mt.length;yt++)Vt(Mt[yt],Ut);Mt.length===2?Et(lt,w,C):lt.projectionMatrix.copy(w.projectionMatrix),fe($,lt,Ut)};function fe($,st,At){At===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(At.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Cl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return lt},this.getFoveation=function(){if(!(x===null&&y===null))return v},this.setFoveation=function($){v=$,x!==null&&(x.fixedFoveation=$),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=$)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(lt)},this.getCameraTexture=function($){return S[$]};let Te=null;function I($,st){if(_=st.getViewerPose(m||d),b=st,_!==null){const At=_.views;y!==null&&(n.setRenderTargetFramebuffer(D,y.framebuffer),n.setRenderTarget(D));let Ut=!1;At.length!==lt.cameras.length&&(lt.cameras.length=0,Ut=!0);for(let z=0;z<At.length;z++){const Ge=At[z];let se=null;if(y!==null)se=y.getViewport(Ge);else{const W=p.getViewSubImage(x,Ge);se=W.viewport,z===0&&(n.setRenderTargetTextures(D,W.colorTexture,W.depthStencilTexture),n.setRenderTarget(D))}let $t=X[z];$t===void 0&&($t=new Pi,$t.layers.enable(z),$t.viewport=new fn,X[z]=$t),$t.matrix.fromArray(Ge.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Ge.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(se.x,se.y,se.width,se.height),z===0&&(lt.matrix.copy($t.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale)),Ut===!0&&lt.cameras.push($t)}const Mt=u.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&R){p=s.getBinding();const z=p.getDepthInformation(At[0]);z&&z.isValid&&z.texture&&M.init(z,u.renderState)}if(Mt&&Mt.includes("camera-access")&&R){n.state.unbindTexture(),p=s.getBinding();for(let z=0;z<At.length;z++){const Ge=At[z].camera;if(Ge){let se=S[Ge];se||(se=new Cx,S[Ge]=se);const $t=p.getCameraImage(Ge);se.sourceTexture=$t}}}}for(let At=0;At<V.length;At++){const Ut=B[At],Mt=V[At];Ut!==null&&Mt!==void 0&&Mt.update(Ut,st,m||d)}Te&&Te($,st),st.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:st}),b=null}const dt=new wx;dt.setAnimationLoop(I),this.setAnimationLoop=function($){Te=$},this.dispose=function(){}}}const Qr=new Ba,qR=new Rn;function YR(o,n){function a(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function s(M,S){S.color.getRGB(M.fogColor.value,Ex(o)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function u(M,S,O,L,D){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(M,S):S.isMeshToonMaterial?(f(M,S),p(M,S)):S.isMeshPhongMaterial?(f(M,S),_(M,S)):S.isMeshStandardMaterial?(f(M,S),x(M,S),S.isMeshPhysicalMaterial&&y(M,S,D)):S.isMeshMatcapMaterial?(f(M,S),b(M,S)):S.isMeshDepthMaterial?f(M,S):S.isMeshDistanceMaterial?(f(M,S),R(M,S)):S.isMeshNormalMaterial?f(M,S):S.isLineBasicMaterial?(d(M,S),S.isLineDashedMaterial&&h(M,S)):S.isPointsMaterial?v(M,S,O,L):S.isSpriteMaterial?m(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,a(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,a(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,a(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===ui&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,a(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===ui&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,a(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,a(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const O=n.get(S),L=O.envMap,D=O.envMapRotation;L&&(M.envMap.value=L,Qr.copy(D),Qr.x*=-1,Qr.y*=-1,Qr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Qr.y*=-1,Qr.z*=-1),M.envMapRotation.value.setFromMatrix4(qR.makeRotationFromEuler(Qr)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,M.aoMapTransform))}function d(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,a(S.map,M.mapTransform))}function h(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function v(M,S,O,L){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*O,M.scale.value=L*.5,S.map&&(M.map.value=S.map,a(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,a(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function m(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,a(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,a(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function _(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function p(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function x(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,O){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ui&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=O.texture,M.transmissionSamplerSize.value.set(O.width,O.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,S){S.matcap&&(M.matcap.value=S.matcap)}function R(M,S){const O=n.get(S).light;M.referencePosition.value.setFromMatrixPosition(O.matrixWorld),M.nearDistance.value=O.shadow.camera.near,M.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function WR(o,n,a,s){let u={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function v(O,L){const D=L.program;s.uniformBlockBinding(O,D)}function m(O,L){let D=u[O.id];D===void 0&&(b(O),D=_(O),u[O.id]=D,O.addEventListener("dispose",M));const V=L.program;s.updateUBOMapping(O,V);const B=n.render.frame;f[O.id]!==B&&(x(O),f[O.id]=B)}function _(O){const L=p();O.__bindingPointIndex=L;const D=o.createBuffer(),V=O.__size,B=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,V,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,D),D}function p(){for(let O=0;O<h;O++)if(d.indexOf(O)===-1)return d.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(O){const L=u[O.id],D=O.uniforms,V=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let B=0,P=D.length;B<P;B++){const q=Array.isArray(D[B])?D[B]:[D[B]];for(let w=0,C=q.length;w<C;w++){const X=q[w];if(y(X,B,w,V)===!0){const lt=X.__offset,tt=Array.isArray(X.value)?X.value:[X.value];let _t=0;for(let ut=0;ut<tt.length;ut++){const j=tt[ut],at=R(j);typeof j=="number"||typeof j=="boolean"?(X.__data[0]=j,o.bufferSubData(o.UNIFORM_BUFFER,lt+_t,X.__data)):j.isMatrix3?(X.__data[0]=j.elements[0],X.__data[1]=j.elements[1],X.__data[2]=j.elements[2],X.__data[3]=0,X.__data[4]=j.elements[3],X.__data[5]=j.elements[4],X.__data[6]=j.elements[5],X.__data[7]=0,X.__data[8]=j.elements[6],X.__data[9]=j.elements[7],X.__data[10]=j.elements[8],X.__data[11]=0):(j.toArray(X.__data,_t),_t+=at.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,lt,X.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(O,L,D,V){const B=O.value,P=L+"_"+D;if(V[P]===void 0)return typeof B=="number"||typeof B=="boolean"?V[P]=B:V[P]=B.clone(),!0;{const q=V[P];if(typeof B=="number"||typeof B=="boolean"){if(q!==B)return V[P]=B,!0}else if(q.equals(B)===!1)return q.copy(B),!0}return!1}function b(O){const L=O.uniforms;let D=0;const V=16;for(let P=0,q=L.length;P<q;P++){const w=Array.isArray(L[P])?L[P]:[L[P]];for(let C=0,X=w.length;C<X;C++){const lt=w[C],tt=Array.isArray(lt.value)?lt.value:[lt.value];for(let _t=0,ut=tt.length;_t<ut;_t++){const j=tt[_t],at=R(j),Q=D%V,St=Q%at.boundary,Et=Q+St;D+=St,Et!==0&&V-Et<at.storage&&(D+=V-Et),lt.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=D,D+=at.storage}}}const B=D%V;return B>0&&(D+=V-B),O.__size=D,O.__cache={},this}function R(O){const L={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(L.boundary=4,L.storage=4):O.isVector2?(L.boundary=8,L.storage=8):O.isVector3||O.isColor?(L.boundary=16,L.storage=12):O.isVector4?(L.boundary=16,L.storage=16):O.isMatrix3?(L.boundary=48,L.storage=48):O.isMatrix4?(L.boundary=64,L.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),L}function M(O){const L=O.target;L.removeEventListener("dispose",M);const D=d.indexOf(L.__bindingPointIndex);d.splice(D,1),o.deleteBuffer(u[L.id]),delete u[L.id],delete f[L.id]}function S(){for(const O in u)o.deleteBuffer(u[O]);d=[],u={},f={}}return{bind:v,update:m,dispose:S}}class jR{constructor(n={}){const{canvas:a=wE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:v=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:x=!1}=n;this.isWebGLRenderer=!0;let y;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=s.getContextAttributes().alpha}else y=d;const b=new Uint32Array(4),R=new Int32Array(4);let M=null,S=null;const O=[],L=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let V=!1;this._outputColorSpace=Oi;let B=0,P=0,q=null,w=-1,C=null;const X=new fn,lt=new fn;let tt=null;const _t=new an(0);let ut=0,j=a.width,at=a.height,Q=1,St=null,Et=null;const Vt=new fn(0,0,j,at),fe=new fn(0,0,j,at);let Te=!1;const I=new Ax;let dt=!1,$=!1;const st=new Rn,At=new ct,Ut=new fn,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yt=!1;function qt(){return q===null?Q:1}let z=s;function Ge(A,F){return a.getContext(A,F)}try{const A={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:v,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Ip}`),a.addEventListener("webglcontextlost",Ct,!1),a.addEventListener("webglcontextrestored",Gt,!1),a.addEventListener("webglcontextcreationerror",bt,!1),z===null){const F="webgl2";if(z=Ge(F,A),z===null)throw Ge(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let se,$t,W,oe,Ht,de,Be,We,U,T,nt,mt,xt,pt,Yt,Dt,Zt,te,Tt,Ot,ae,Kt,Pt,pe;function G(){se=new aA(z),se.init(),Kt=new HR(z,se),$t=new Qb(z,se,n,Kt),W=new BR(z,se),$t.reversedDepthBuffer&&x&&W.buffers.depth.setReversed(!0),oe=new oA(z),Ht=new bR,de=new FR(z,se,W,Ht,$t,Kt,oe),Be=new $b(D),We=new iA(D),U=new hT(z),Pt=new Zb(z,U),T=new rA(z,U,oe,Pt),nt=new uA(z,T,U,oe),Tt=new lA(z,$t,de),Dt=new Jb(Ht),mt=new TR(D,Be,We,se,$t,Pt,Dt),xt=new YR(D,Ht),pt=new RR,Yt=new LR(se),te=new jb(D,Be,We,W,nt,y,v),Zt=new zR(D,nt,$t),pe=new WR(z,oe,$t,W),Ot=new Kb(z,se,oe),ae=new sA(z,se,oe),oe.programs=mt.programs,D.capabilities=$t,D.extensions=se,D.properties=Ht,D.renderLists=pt,D.shadowMap=Zt,D.state=W,D.info=oe}G();const wt=new kR(D,z);this.xr=wt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A!==void 0&&(Q=A,this.setSize(j,at,!1))},this.getSize=function(A){return A.set(j,at)},this.setSize=function(A,F,J=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=A,at=F,a.width=Math.floor(A*Q),a.height=Math.floor(F*Q),J===!0&&(a.style.width=A+"px",a.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(j*Q,at*Q).floor()},this.setDrawingBufferSize=function(A,F,J){j=A,at=F,Q=J,a.width=Math.floor(A*J),a.height=Math.floor(F*J),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(X)},this.getViewport=function(A){return A.copy(Vt)},this.setViewport=function(A,F,J,rt){A.isVector4?Vt.set(A.x,A.y,A.z,A.w):Vt.set(A,F,J,rt),W.viewport(X.copy(Vt).multiplyScalar(Q).round())},this.getScissor=function(A){return A.copy(fe)},this.setScissor=function(A,F,J,rt){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,F,J,rt),W.scissor(lt.copy(fe).multiplyScalar(Q).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(A){W.setScissorTest(Te=A)},this.setOpaqueSort=function(A){St=A},this.setTransparentSort=function(A){Et=A},this.getClearColor=function(A){return A.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,J=!0){let rt=0;if(A){let Y=!1;if(q!==null){const Rt=q.texture.format;Y=Rt===Xp||Rt===Gp||Rt===Vp}if(Y){const Rt=q.texture.type,zt=Rt===Ia||Rt===as||Rt===Tl||Rt===bl||Rt===Fp||Rt===Hp,Lt=te.getClearColor(),Nt=te.getClearAlpha(),Wt=Lt.r,ne=Lt.g,ie=Lt.b;zt?(b[0]=Wt,b[1]=ne,b[2]=ie,b[3]=Nt,z.clearBufferuiv(z.COLOR,0,b)):(R[0]=Wt,R[1]=ne,R[2]=ie,R[3]=Nt,z.clearBufferiv(z.COLOR,0,R))}else rt|=z.COLOR_BUFFER_BIT}F&&(rt|=z.DEPTH_BUFFER_BIT),J&&(rt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Ct,!1),a.removeEventListener("webglcontextrestored",Gt,!1),a.removeEventListener("webglcontextcreationerror",bt,!1),te.dispose(),pt.dispose(),Yt.dispose(),Ht.dispose(),Be.dispose(),We.dispose(),nt.dispose(),Pt.dispose(),pe.dispose(),mt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",dn),wt.removeEventListener("sessionend",yn),Mi.stop()};function Ct(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const A=oe.autoReset,F=Zt.enabled,J=Zt.autoUpdate,rt=Zt.needsUpdate,Y=Zt.type;G(),oe.autoReset=A,Zt.enabled=F,Zt.autoUpdate=J,Zt.needsUpdate=rt,Zt.type=Y}function bt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ft(A){const F=A.target;F.removeEventListener("dispose",ft),Xt(F)}function Xt(A){he(A),Ht.remove(A)}function he(A){const F=Ht.get(A).programs;F!==void 0&&(F.forEach(function(J){mt.releaseProgram(J)}),A.isShaderMaterial&&mt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,J,rt,Y,Rt){F===null&&(F=Mt);const zt=Y.isMesh&&Y.matrixWorld.determinant()<0,Lt=Qt(A,F,J,rt,Y);W.setMaterial(rt,zt);let Nt=J.index,Wt=1;if(rt.wireframe===!0){if(Nt=T.getWireframeAttribute(J),Nt===void 0)return;Wt=2}const ne=J.drawRange,ie=J.attributes.position;let Me=ne.start*Wt,Ve=(ne.start+ne.count)*Wt;Rt!==null&&(Me=Math.max(Me,Rt.start*Wt),Ve=Math.min(Ve,(Rt.start+Rt.count)*Wt)),Nt!==null?(Me=Math.max(Me,0),Ve=Math.min(Ve,Nt.count)):ie!=null&&(Me=Math.max(Me,0),Ve=Math.min(Ve,ie.count));const Ze=Ve-Me;if(Ze<0||Ze===1/0)return;Pt.setup(Y,rt,Lt,J,Nt);let Fe,ze=Ot;if(Nt!==null&&(Fe=U.get(Nt),ze=ae,ze.setIndex(Fe)),Y.isMesh)rt.wireframe===!0?(W.setLineWidth(rt.wireframeLinewidth*qt()),ze.setMode(z.LINES)):ze.setMode(z.TRIANGLES);else if(Y.isLine){let ee=rt.linewidth;ee===void 0&&(ee=1),W.setLineWidth(ee*qt()),Y.isLineSegments?ze.setMode(z.LINES):Y.isLineLoop?ze.setMode(z.LINE_LOOP):ze.setMode(z.LINE_STRIP)}else Y.isPoints?ze.setMode(z.POINTS):Y.isSprite&&ze.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)wl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ze.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))ze.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const ee=Y._multiDrawStarts,Ie=Y._multiDrawCounts,ve=Y._multiDrawCount,pn=Nt?U.get(Nt).bytesPerElement:1,ke=Ht.get(rt).currentProgram.getUniforms();for(let le=0;le<ve;le++)ke.setValue(z,"_gl_DrawID",le),ze.render(ee[le]/pn,Ie[le])}else if(Y.isInstancedMesh)ze.renderInstances(Me,Ze,Y.count);else if(J.isInstancedBufferGeometry){const ee=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ie=Math.min(J.instanceCount,ee);ze.renderInstances(Me,Ze,Ie)}else ze.render(Me,Ze)};function kt(A,F,J){A.transparent===!0&&A.side===ua&&A.forceSinglePass===!1?(A.side=ui,A.needsUpdate=!0,Wn(A,F,J),A.side=yr,A.needsUpdate=!0,Wn(A,F,J),A.side=ua):Wn(A,F,J)}this.compile=function(A,F,J=null){J===null&&(J=A),S=Yt.get(J),S.init(F),L.push(S),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),A!==J&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights();const rt=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Rt=Y.material;if(Rt)if(Array.isArray(Rt))for(let zt=0;zt<Rt.length;zt++){const Lt=Rt[zt];kt(Lt,J,Y),rt.add(Lt)}else kt(Rt,J,Y),rt.add(Rt)}),S=L.pop(),rt},this.compileAsync=function(A,F,J=null){const rt=this.compile(A,F,J);return new Promise(Y=>{function Rt(){if(rt.forEach(function(zt){Ht.get(zt).currentProgram.isReady()&&rt.delete(zt)}),rt.size===0){Y(A);return}setTimeout(Rt,10)}se.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let ye=null;function Pe(A){ye&&ye(A)}function dn(){Mi.stop()}function yn(){Mi.start()}const Mi=new wx;Mi.setAnimationLoop(Pe),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(A){ye=A,wt.setAnimationLoop(A),A===null?Mi.stop():Mi.start()},wt.addEventListener("sessionstart",dn),wt.addEventListener("sessionend",yn),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(F),F=wt.getCamera()),A.isScene===!0&&A.onBeforeRender(D,A,F,q),S=Yt.get(A,L.length),S.init(F),L.push(S),st.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),I.setFromProjectionMatrix(st,ca,F.reversedDepth),$=this.localClippingEnabled,dt=Dt.init(this.clippingPlanes,$),M=pt.get(A,O.length),M.init(),O.push(M),wt.enabled===!0&&wt.isPresenting===!0){const Rt=D.xr.getDepthSensingMesh();Rt!==null&&Er(Rt,F,-1/0,D.sortObjects)}Er(A,F,0,D.sortObjects),M.finish(),D.sortObjects===!0&&M.sort(St,Et),yt=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,yt&&te.addToRenderList(M,A),this.info.render.frame++,dt===!0&&Dt.beginShadows();const J=S.state.shadowsArray;Zt.render(J,A,F),dt===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=M.opaque,Y=M.transmissive;if(S.setupLights(),F.isArrayCamera){const Rt=F.cameras;if(Y.length>0)for(let zt=0,Lt=Rt.length;zt<Lt;zt++){const Nt=Rt[zt];Ii(rt,Y,A,Nt)}yt&&te.render(A);for(let zt=0,Lt=Rt.length;zt<Lt;zt++){const Nt=Rt[zt];zi(M,A,Nt,Nt.viewport)}}else Y.length>0&&Ii(rt,Y,A,F),yt&&te.render(A),zi(M,A,F);q!==null&&P===0&&(de.updateMultisampleRenderTarget(q),de.updateRenderTargetMipmap(q)),A.isScene===!0&&A.onAfterRender(D,A,F),Pt.resetDefaultState(),w=-1,C=null,L.pop(),L.length>0?(S=L[L.length-1],dt===!0&&Dt.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,O.pop(),O.length>0?M=O[O.length-1]:M=null};function Er(A,F,J,rt){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||I.intersectsSprite(A)){rt&&Ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(st);const zt=nt.update(A),Lt=A.material;Lt.visible&&M.push(A,zt,Lt,J,Ut.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||I.intersectsObject(A))){const zt=nt.update(A),Lt=A.material;if(rt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ut.copy(A.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Ut.copy(zt.boundingSphere.center)),Ut.applyMatrix4(A.matrixWorld).applyMatrix4(st)),Array.isArray(Lt)){const Nt=zt.groups;for(let Wt=0,ne=Nt.length;Wt<ne;Wt++){const ie=Nt[Wt],Me=Lt[ie.materialIndex];Me&&Me.visible&&M.push(A,zt,Me,J,Ut.z,ie)}}else Lt.visible&&M.push(A,zt,Lt,J,Ut.z,null)}}const Rt=A.children;for(let zt=0,Lt=Rt.length;zt<Lt;zt++)Er(Rt[zt],F,J,rt)}function zi(A,F,J,rt){const Y=A.opaque,Rt=A.transmissive,zt=A.transparent;S.setupLightsView(J),dt===!0&&Dt.setGlobalState(D.clippingPlanes,J),rt&&W.viewport(X.copy(rt)),Y.length>0&&ni(Y,F,J),Rt.length>0&&ni(Rt,F,J),zt.length>0&&ni(zt,F,J),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Ii(A,F,J,rt){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[rt.id]===void 0&&(S.state.transmissionRenderTarget[rt.id]=new Mr(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Dl:Ia,minFilter:xr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));const Rt=S.state.transmissionRenderTarget[rt.id],zt=rt.viewport||X;Rt.setSize(zt.z*D.transmissionResolutionScale,zt.w*D.transmissionResolutionScale);const Lt=D.getRenderTarget(),Nt=D.getActiveCubeFace(),Wt=D.getActiveMipmapLevel();D.setRenderTarget(Rt),D.getClearColor(_t),ut=D.getClearAlpha(),ut<1&&D.setClearColor(16777215,.5),D.clear(),yt&&te.render(J);const ne=D.toneMapping;D.toneMapping=Pa;const ie=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),S.setupLightsView(rt),dt===!0&&Dt.setGlobalState(D.clippingPlanes,rt),ni(A,J,rt),de.updateMultisampleRenderTarget(Rt),de.updateRenderTargetMipmap(Rt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Ve=0,Ze=F.length;Ve<Ze;Ve++){const Fe=F[Ve],ze=Fe.object,ee=Fe.geometry,Ie=Fe.material,ve=Fe.group;if(Ie.side===ua&&ze.layers.test(rt.layers)){const pn=Ie.side;Ie.side=ui,Ie.needsUpdate=!0,Bi(ze,J,rt,ee,Ie,ve),Ie.side=pn,Ie.needsUpdate=!0,Me=!0}}Me===!0&&(de.updateMultisampleRenderTarget(Rt),de.updateRenderTargetMipmap(Rt))}D.setRenderTarget(Lt,Nt,Wt),D.setClearColor(_t,ut),ie!==void 0&&(rt.viewport=ie),D.toneMapping=ne}function ni(A,F,J){const rt=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,Rt=A.length;Y<Rt;Y++){const zt=A[Y],Lt=zt.object,Nt=zt.geometry,Wt=zt.group;let ne=zt.material;ne.allowOverride===!0&&rt!==null&&(ne=rt),Lt.layers.test(J.layers)&&Bi(Lt,F,J,Nt,ne,Wt)}}function Bi(A,F,J,rt,Y,Rt){A.onBeforeRender(D,F,J,rt,Y,Rt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(D,F,J,rt,A,Rt),Y.transparent===!0&&Y.side===ua&&Y.forceSinglePass===!1?(Y.side=ui,Y.needsUpdate=!0,D.renderBufferDirect(J,F,rt,Y,A,Rt),Y.side=yr,Y.needsUpdate=!0,D.renderBufferDirect(J,F,rt,Y,A,Rt),Y.side=ua):D.renderBufferDirect(J,F,rt,Y,A,Rt),A.onAfterRender(D,F,J,rt,Y,Rt)}function Wn(A,F,J){F.isScene!==!0&&(F=Mt);const rt=Ht.get(A),Y=S.state.lights,Rt=S.state.shadowsArray,zt=Y.state.version,Lt=mt.getParameters(A,Y.state,Rt,F,J),Nt=mt.getProgramCacheKey(Lt);let Wt=rt.programs;rt.environment=A.isMeshStandardMaterial?F.environment:null,rt.fog=F.fog,rt.envMap=(A.isMeshStandardMaterial?We:Be).get(A.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",ft),Wt=new Map,rt.programs=Wt);let ne=Wt.get(Nt);if(ne!==void 0){if(rt.currentProgram===ne&&rt.lightsStateVersion===zt)return Bt(A,Lt),ne}else Lt.uniforms=mt.getUniforms(A),A.onBeforeCompile(Lt,D),ne=mt.acquireProgram(Lt,Nt),Wt.set(Nt,ne),rt.uniforms=Lt.uniforms;const ie=rt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ie.clippingPlanes=Dt.uniform),Bt(A,Lt),rt.needsLights=on(A),rt.lightsStateVersion=zt,rt.needsLights&&(ie.ambientLightColor.value=Y.state.ambient,ie.lightProbe.value=Y.state.probe,ie.directionalLights.value=Y.state.directional,ie.directionalLightShadows.value=Y.state.directionalShadow,ie.spotLights.value=Y.state.spot,ie.spotLightShadows.value=Y.state.spotShadow,ie.rectAreaLights.value=Y.state.rectArea,ie.ltc_1.value=Y.state.rectAreaLTC1,ie.ltc_2.value=Y.state.rectAreaLTC2,ie.pointLights.value=Y.state.point,ie.pointLightShadows.value=Y.state.pointShadow,ie.hemisphereLights.value=Y.state.hemi,ie.directionalShadowMap.value=Y.state.directionalShadowMap,ie.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ie.spotShadowMap.value=Y.state.spotShadowMap,ie.spotLightMatrix.value=Y.state.spotLightMatrix,ie.spotLightMap.value=Y.state.spotLightMap,ie.pointShadowMap.value=Y.state.pointShadowMap,ie.pointShadowMatrix.value=Y.state.pointShadowMatrix),rt.currentProgram=ne,rt.uniformsList=null,ne}function ht(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Lc.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Bt(A,F){const J=Ht.get(A);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function Qt(A,F,J,rt,Y){F.isScene!==!0&&(F=Mt),de.resetTextureUnits();const Rt=F.fog,zt=rt.isMeshStandardMaterial?F.environment:null,Lt=q===null?D.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:mo,Nt=(rt.isMeshStandardMaterial?We:Be).get(rt.envMap||zt),Wt=rt.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ne=!!J.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),ie=!!J.morphAttributes.position,Me=!!J.morphAttributes.normal,Ve=!!J.morphAttributes.color;let Ze=Pa;rt.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ze=D.toneMapping);const Fe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ze=Fe!==void 0?Fe.length:0,ee=Ht.get(rt),Ie=S.state.lights;if(dt===!0&&($===!0||A!==C)){const tn=A===C&&rt.id===w;Dt.setState(rt,A,tn)}let ve=!1;rt.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Ie.state.version||ee.outputColorSpace!==Lt||Y.isBatchedMesh&&ee.batching===!1||!Y.isBatchedMesh&&ee.batching===!0||Y.isBatchedMesh&&ee.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ee.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ee.instancing===!1||!Y.isInstancedMesh&&ee.instancing===!0||Y.isSkinnedMesh&&ee.skinning===!1||!Y.isSkinnedMesh&&ee.skinning===!0||Y.isInstancedMesh&&ee.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ee.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ee.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ee.instancingMorph===!1&&Y.morphTexture!==null||ee.envMap!==Nt||rt.fog===!0&&ee.fog!==Rt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Dt.numPlanes||ee.numIntersection!==Dt.numIntersection)||ee.vertexAlphas!==Wt||ee.vertexTangents!==ne||ee.morphTargets!==ie||ee.morphNormals!==Me||ee.morphColors!==Ve||ee.toneMapping!==Ze||ee.morphTargetsCount!==ze)&&(ve=!0):(ve=!0,ee.__version=rt.version);let pn=ee.currentProgram;ve===!0&&(pn=Wn(rt,F,Y));let ke=!1,le=!1,rn=!1;const Ke=pn.getUniforms(),mn=ee.uniforms;if(W.useProgram(pn.program)&&(ke=!0,le=!0,rn=!0),rt.id!==w&&(w=rt.id,le=!0),ke||C!==A){W.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ke.setValue(z,"projectionMatrix",A.projectionMatrix),Ke.setValue(z,"viewMatrix",A.matrixWorldInverse);const Cn=Ke.map.cameraPosition;Cn!==void 0&&Cn.setValue(z,At.setFromMatrixPosition(A.matrixWorld)),$t.logarithmicDepthBuffer&&Ke.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ke.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,le=!0,rn=!0)}if(Y.isSkinnedMesh){Ke.setOptional(z,Y,"bindMatrix"),Ke.setOptional(z,Y,"bindMatrixInverse");const tn=Y.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ke.setValue(z,"boneTexture",tn.boneTexture,de))}Y.isBatchedMesh&&(Ke.setOptional(z,Y,"batchingTexture"),Ke.setValue(z,"batchingTexture",Y._matricesTexture,de),Ke.setOptional(z,Y,"batchingIdTexture"),Ke.setValue(z,"batchingIdTexture",Y._indirectTexture,de),Ke.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ke.setValue(z,"batchingColorTexture",Y._colorsTexture,de));const vn=J.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&Tt.update(Y,J,pn),(le||ee.receiveShadow!==Y.receiveShadow)&&(ee.receiveShadow=Y.receiveShadow,Ke.setValue(z,"receiveShadow",Y.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(mn.envMap.value=Nt,mn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&F.environment!==null&&(mn.envMapIntensity.value=F.environmentIntensity),le&&(Ke.setValue(z,"toneMappingExposure",D.toneMappingExposure),ee.needsLights&&ue(mn,rn),Rt&&rt.fog===!0&&xt.refreshFogUniforms(mn,Rt),xt.refreshMaterialUniforms(mn,rt,Q,at,S.state.transmissionRenderTarget[A.id]),Lc.upload(z,ht(ee),mn,de)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Lc.upload(z,ht(ee),mn,de),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ke.setValue(z,"center",Y.center),Ke.setValue(z,"modelViewMatrix",Y.modelViewMatrix),Ke.setValue(z,"normalMatrix",Y.normalMatrix),Ke.setValue(z,"modelMatrix",Y.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const tn=rt.uniformsGroups;for(let Cn=0,Ei=tn.length;Cn<Ei;Cn++){const wn=tn[Cn];pe.update(wn,pn),pe.bind(wn,pn)}}return pn}function ue(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function on(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,F,J){const rt=Ht.get(A);rt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),Ht.get(A.texture).__webglTexture=F,Ht.get(A.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:J,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const J=Ht.get(A);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0};const De=z.createFramebuffer();this.setRenderTarget=function(A,F=0,J=0){q=A,B=F,P=J;let rt=!0,Y=null,Rt=!1,zt=!1;if(A){const Nt=Ht.get(A);if(Nt.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(z.FRAMEBUFFER,null),rt=!1;else if(Nt.__webglFramebuffer===void 0)de.setupRenderTarget(A);else if(Nt.__hasExternalTextures)de.rebindTextures(A,Ht.get(A.texture).__webglTexture,Ht.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ie=A.depthTexture;if(Nt.__boundDepthTexture!==ie){if(ie!==null&&Ht.has(ie)&&(A.width!==ie.image.width||A.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(A)}}const Wt=A.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(zt=!0);const ne=Ht.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ne[F])?Y=ne[F][J]:Y=ne[F],Rt=!0):A.samples>0&&de.useMultisampledRTT(A)===!1?Y=Ht.get(A).__webglMultisampledFramebuffer:Array.isArray(ne)?Y=ne[J]:Y=ne,X.copy(A.viewport),lt.copy(A.scissor),tt=A.scissorTest}else X.copy(Vt).multiplyScalar(Q).floor(),lt.copy(fe).multiplyScalar(Q).floor(),tt=Te;if(J!==0&&(Y=De),W.bindFramebuffer(z.FRAMEBUFFER,Y)&&rt&&W.drawBuffers(A,Y),W.viewport(X),W.scissor(lt),W.setScissorTest(tt),Rt){const Nt=Ht.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Nt.__webglTexture,J)}else if(zt){const Nt=F;for(let Wt=0;Wt<A.textures.length;Wt++){const ne=Ht.get(A.textures[Wt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Wt,ne.__webglTexture,J,Nt)}}else if(A!==null&&J!==0){const Nt=Ht.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Nt.__webglTexture,J)}w=-1},this.readRenderTargetPixels=function(A,F,J,rt,Y,Rt,zt,Lt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt]),Nt){W.bindFramebuffer(z.FRAMEBUFFER,Nt);try{const Wt=A.textures[Lt],ne=Wt.format,ie=Wt.type;if(!$t.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-rt&&J>=0&&J<=A.height-Y&&(A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Lt),z.readPixels(F,J,rt,Y,Kt.convert(ne),Kt.convert(ie),Rt))}finally{const Wt=q!==null?Ht.get(q).__webglFramebuffer:null;W.bindFramebuffer(z.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,F,J,rt,Y,Rt,zt,Lt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt]),Nt)if(F>=0&&F<=A.width-rt&&J>=0&&J<=A.height-Y){W.bindFramebuffer(z.FRAMEBUFFER,Nt);const Wt=A.textures[Lt],ne=Wt.format,ie=Wt.type;if(!$t.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Me),z.bufferData(z.PIXEL_PACK_BUFFER,Rt.byteLength,z.STREAM_READ),A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Lt),z.readPixels(F,J,rt,Y,Kt.convert(ne),Kt.convert(ie),0);const Ve=q!==null?Ht.get(q).__webglFramebuffer:null;W.bindFramebuffer(z.FRAMEBUFFER,Ve);const Ze=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await DE(z,Ze,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Me),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Rt),z.deleteBuffer(Me),z.deleteSync(Ze),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,J=0){const rt=Math.pow(2,-J),Y=Math.floor(A.image.width*rt),Rt=Math.floor(A.image.height*rt),zt=F!==null?F.x:0,Lt=F!==null?F.y:0;de.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,zt,Lt,Y,Rt),W.unbindTexture()};const Re=z.createFramebuffer(),be=z.createFramebuffer();this.copyTextureToTexture=function(A,F,J=null,rt=null,Y=0,Rt=null){Rt===null&&(Y!==0?(wl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=Y,Y=0):Rt=0);let zt,Lt,Nt,Wt,ne,ie,Me,Ve,Ze;const Fe=A.isCompressedTexture?A.mipmaps[Rt]:A.image;if(J!==null)zt=J.max.x-J.min.x,Lt=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,Wt=J.min.x,ne=J.min.y,ie=J.isBox3?J.min.z:0;else{const vn=Math.pow(2,-Y);zt=Math.floor(Fe.width*vn),Lt=Math.floor(Fe.height*vn),A.isDataArrayTexture?Nt=Fe.depth:A.isData3DTexture?Nt=Math.floor(Fe.depth*vn):Nt=1,Wt=0,ne=0,ie=0}rt!==null?(Me=rt.x,Ve=rt.y,Ze=rt.z):(Me=0,Ve=0,Ze=0);const ze=Kt.convert(F.format),ee=Kt.convert(F.type);let Ie;F.isData3DTexture?(de.setTexture3D(F,0),Ie=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(de.setTexture2DArray(F,0),Ie=z.TEXTURE_2D_ARRAY):(de.setTexture2D(F,0),Ie=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);const ve=z.getParameter(z.UNPACK_ROW_LENGTH),pn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ke=z.getParameter(z.UNPACK_SKIP_PIXELS),le=z.getParameter(z.UNPACK_SKIP_ROWS),rn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Fe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Fe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Wt),z.pixelStorei(z.UNPACK_SKIP_ROWS,ne),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ie);const Ke=A.isDataArrayTexture||A.isData3DTexture,mn=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const vn=Ht.get(A),tn=Ht.get(F),Cn=Ht.get(vn.__renderTarget),Ei=Ht.get(tn.__renderTarget);W.bindFramebuffer(z.READ_FRAMEBUFFER,Cn.__webglFramebuffer),W.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let wn=0;wn<Nt;wn++)Ke&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(A).__webglTexture,Y,ie+wn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(F).__webglTexture,Rt,Ze+wn)),z.blitFramebuffer(Wt,ne,zt,Lt,Me,Ve,zt,Lt,z.DEPTH_BUFFER_BIT,z.NEAREST);W.bindFramebuffer(z.READ_FRAMEBUFFER,null),W.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Ht.has(A)){const vn=Ht.get(A),tn=Ht.get(F);W.bindFramebuffer(z.READ_FRAMEBUFFER,Re),W.bindFramebuffer(z.DRAW_FRAMEBUFFER,be);for(let Cn=0;Cn<Nt;Cn++)Ke?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vn.__webglTexture,Y,ie+Cn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vn.__webglTexture,Y),mn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,tn.__webglTexture,Rt,Ze+Cn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tn.__webglTexture,Rt),Y!==0?z.blitFramebuffer(Wt,ne,zt,Lt,Me,Ve,zt,Lt,z.COLOR_BUFFER_BIT,z.NEAREST):mn?z.copyTexSubImage3D(Ie,Rt,Me,Ve,Ze+Cn,Wt,ne,zt,Lt):z.copyTexSubImage2D(Ie,Rt,Me,Ve,Wt,ne,zt,Lt);W.bindFramebuffer(z.READ_FRAMEBUFFER,null),W.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else mn?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Ie,Rt,Me,Ve,Ze,zt,Lt,Nt,ze,ee,Fe.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Ie,Rt,Me,Ve,Ze,zt,Lt,Nt,ze,Fe.data):z.texSubImage3D(Ie,Rt,Me,Ve,Ze,zt,Lt,Nt,ze,ee,Fe):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Rt,Me,Ve,zt,Lt,ze,ee,Fe.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Rt,Me,Ve,Fe.width,Fe.height,ze,Fe.data):z.texSubImage2D(z.TEXTURE_2D,Rt,Me,Ve,zt,Lt,ze,ee,Fe);z.pixelStorei(z.UNPACK_ROW_LENGTH,ve),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ke),z.pixelStorei(z.UNPACK_SKIP_ROWS,le),z.pixelStorei(z.UNPACK_SKIP_IMAGES,rn),Rt===0&&F.generateMipmaps&&z.generateMipmap(Ie),W.unbindTexture()},this.initRenderTarget=function(A){Ht.get(A).__webglFramebuffer===void 0&&de.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?de.setTextureCube(A,0):A.isData3DTexture?de.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?de.setTexture2DArray(A,0):de.setTexture2D(A,0),W.unbindTexture()},this.resetState=function(){B=0,P=0,q=null,W.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ca}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(n),a.unpackColorSpace=Xe._getUnpackColorSpace()}}const ZR=`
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
`;function QR(o,n,a){const u=()=>new Mr(256,256,{depthBuffer:!1}),f=u(),d=u(),h=n.clone(),v=new ct,m=new Ye,_=new xo(2,2);function p(M,S){const O=new da({vertexShader:ZR,fragmentShader:KR,depthWrite:!1,depthTest:!1,transparent:S,premultipliedAlpha:!0,uniforms:{source:{value:M.texture},stepUV:{value:new Ye},region:{value:new fn(0,0,1,1)}}}),L=new Ki(_,O);return L.frustumCulled=!1,L}const x=p(f,!1),y=p(d,!0),b=[];function R(M,S){if(S<.045){o.render(M,n);return}const{x:O,y:L}=m;v.setFromMatrixPosition(M.matrixWorld).applyMatrix4(n.matrixWorldInverse);const V=.5*L*n.projectionMatrix.elements[5]/-v.z*Math.max(M.scale.x,M.scale.y*.64)*4.25;v.applyMatrix4(n.projectionMatrix);const B=(v.x+1)*O/2-V/2,P=(1-v.y)*L/2-V/2;if(B>=O||P>=L||B+V<0||P+V<0)return;h.setViewOffset(O,L,B,P,V,V),o.setRenderTarget(f),o.clear(),o.render(M,h);const q=S/256;x.material.uniforms.stepUV.value.set(q,0),o.setRenderTarget(d),o.render(x,n),y.material.uniforms.stepUV.value.set(0,q),y.material.uniforms.region.value.set(v.x,v.y,V/O,V/L),o.setRenderTarget(null),o.render(y,n)}return{render(M){o.getSize(m),n.updateMatrixWorld(),h.position.copy(n.position),h.quaternion.copy(n.quaternion),a.updateMatrixWorld(!0),b.length=0;for(const O of M)O.material.uniforms.uOpacity.value>.001&&b.push(O);b.sort((O,L)=>O.renderOrder-L.renderOrder);const S=o.autoClear;o.autoClear=!1;try{o.clear();for(const O of b)R(O,O.userData.defocus)}finally{o.setRenderTarget(null),o.autoClear=S}},dispose(){f.dispose(),d.dispose(),_.dispose(),x.material.dispose(),y.material.dispose()}}}function JR(o,n=!1){const a=cn.useRef(null),s=cn.useRef(null),u=cn.useRef(void 0),f=cn.useRef(!1),[d,h]=cn.useState(!1);function v(){var y;(y=s.current)!=null&&y.matches(":popover-open")&&s.current.hidePopover()}function m(){window.clearTimeout(u.current),v(),h(f.current)}cn.useEffect(()=>{let y=window.scrollY;f.current=y>24,m();function b(){y!==window.scrollY&&(y=window.scrollY,f.current=y>24,m())}function R(L){var D;(D=a.current)!=null&&D.contains(L.target)||(f.current=!0,m())}function M(L){var D;(D=a.current)!=null&&D.contains(L.target)||m()}function S(L){var D,V,B,P;L.key!=="Escape"||L.defaultPrevented||document.querySelector("dialog[open]")||((D=s.current)!=null&&D.matches(":popover-open")||(V=a.current)!=null&&V.contains(document.activeElement)?(L.preventDefault(),m(),(P=(B=a.current)==null?void 0:B.querySelector("button"))==null||P.focus({preventScroll:!0})):m())}const O=new ResizeObserver(()=>{var L;(L=s.current)!=null&&L.matches(":popover-open")&&x(s.current)});return a.current&&O.observe(a.current),window.addEventListener("resize",m),window.addEventListener("scroll",b,{passive:!0}),n&&(window.addEventListener("wheel",R,{passive:!0,capture:!0}),window.addEventListener("touchmove",R,{passive:!0,capture:!0})),document.addEventListener("pointerdown",M),document.addEventListener("keydown",S),()=>{window.clearTimeout(u.current),O.disconnect(),window.removeEventListener("resize",m),window.removeEventListener("scroll",b),window.removeEventListener("wheel",R,!0),window.removeEventListener("touchmove",R,!0),document.removeEventListener("pointerdown",M),document.removeEventListener("keydown",S)}},[o,n]);const _={ref:a,"data-compact":d,onPointerEnter:()=>window.clearTimeout(u.current),onPointerMove(y){y.pointerType==="mouse"&&(d&&h(!1),y.target.closest(".project-links > a, .project-links > button")&&v())},onPointerLeave(y){y.pointerType==="mouse"&&(u.current=window.setTimeout(()=>{var b;(b=a.current)!=null&&b.querySelector("#chapter-menu :focus-visible, .project-links :focus-visible")||m()},200))},onBlur(y){y.relatedTarget&&!y.currentTarget.contains(y.relatedTarget)&&m()}};function p(y){return{type:"button",disabled:!y&&!f.current&&!d,popoverTarget:y&&!d?"chapter-menu":void 0,"aria-controls":y&&!d?"chapter-menu":"project-actions","aria-expanded":y&&!d?void 0:!d,onPointerEnter(b){var R,M;!d&&b.pointerType==="mouse"&&!((R=s.current)!=null&&R.matches(":popover-open"))&&((M=s.current)==null||M.showPopover())},onClick(b){var R;d?(b.preventDefault(),h(!1)):y?b.nativeEvent.pointerType==="mouse"&&((R=s.current)!=null&&R.matches(":popover-open"))&&b.preventDefault():m()}}}function x(y){if(!a.current)return;const{left:b,width:R}=a.current.getBoundingClientRect();y.style.left=b+"px",y.style.maxWidth=R+"px"}return{navProps:_,brandProps:p,menu:s,compact:d,collapse:m,alignMenu:x}}function $R(o){if(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)return;const n=document.referrer&&new URL(document.referrer);history.length>1&&n&&n.origin===location.origin&&n.pathname===new URL("../",location.href).pathname&&(o.preventDefault(),history.back())}function tC({works:o,current:n,select:a}){const{navProps:s,brandProps:u,menu:f,compact:d,collapse:h,alignMenu:v}=JR("gallery",!0),m=cn.useRef(null);return ge.jsxs("nav",{...s,className:"project-nav",lang:"en","aria-label":"XING PLUS navigation",children:[ge.jsxs("button",{ref:m,className:"project-name",...u(!0),children:["XING PLUS",ge.jsx("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:ge.jsx("path",{d:"m4.5 7.5 5.5 5.4 5.5-5.4"})})]}),ge.jsx("div",{id:"chapter-menu",ref:f,popover:"auto",onBeforeToggle:_=>{_.newState==="open"&&v(_.currentTarget)},children:o.map((_,p)=>ge.jsxs("button",{type:"button","aria-current":n===p||void 0,onClick:()=>{a(p),h(),m.current.focus({preventScroll:!0})},children:[ge.jsx("span",{children:String(p+1).padStart(2,"0")}),_.menuTitle??_.title]},_.id))}),ge.jsx("div",{className:"project-actions",id:"project-actions",inert:d,children:ge.jsxs("div",{className:"project-links",children:[ge.jsx("a",{href:"../#/index",children:"Index"}),ge.jsx("a",{href:"../#/",children:"Court"}),ge.jsx("a",{href:"../#/about#lets-talk",children:"Let’s Talk"}),ge.jsxs("a",{className:"project-back",href:"../#/",onClick:$R,children:[ge.jsx("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:ge.jsx("path",{d:"m12.5 4-6 6 6 6"})}),"Back"]})]})})]})}const eC="_stage_9jsx8_1",nC="_canvasHost_9jsx8_12",iC="_bottomFade_9jsx8_30",aC="_fallbackStrip_9jsx8_45",rC="_fallbackCard_9jsx8_56",sC="_badge_9jsx8_73",oC="_light_9jsx8_109",lC="_counter_9jsx8_119",uC="_rail_9jsx8_119",Na={stage:eC,canvasHost:nC,bottomFade:iC,fallbackStrip:aC,fallbackCard:rC,badge:sC,light:oC,counter:lC,rail:uC},Yh=o=>String(o).padStart(2,"0");function cC({works:o,current:n,select:a}){return ge.jsxs(ge.Fragment,{children:[!1,ge.jsxs("div",{className:Na.counter,"aria-label":`第 ${n+1} 件，共 ${o.length} 件作品`,children:[ge.jsx("span",{children:Yh(n+1)},n),ge.jsx("i",{"aria-hidden":"true",children:"/"}),Yh(o.length)]}),o.length>1&&ge.jsx("nav",{"aria-label":"切换作品",className:Na.rail,children:o.map((s,u)=>ge.jsx("button",{"aria-current":u===n?"true":void 0,title:s.title,"aria-label":Yh(u+1)+" "+s.title,onClick:()=>a(u)},s.id))})]})}function ex(o){const n=document.createElement("canvas");n.width=32,n.height=18;const a=n.getContext("2d");a.drawImage(o,0,0,32,18);const s=a.getImageData(0,0,32,18).data,u=Array.from({length:12},()=>[0,0,0,0]);for(let _=0;_<s.length;_+=4){const p=s[_],x=s[_+1],y=s[_+2],b=Math.max(p,x,y),R=b-Math.min(p,x,y);if(R<12||b<34||s[_+3]<140)continue;const M=b===p?(x-y)/R:b===x?2+(y-p)/R:4+(p-x)/R,S=u[(Math.round(M*2)+12)%12],O=R*(R/b);S[0]+=O*p,S[1]+=O*x,S[2]+=O*y,S[3]+=O}const[f,d,h,v]=u.sort((_,p)=>p[3]-_[3])[0];if(!v)return"rgb(142 151 165)";const m=Math.max(f,d,h);return"rgb("+[f,d,h].map(_=>Math.round(255*_/m)).join(" ")+")"}const Ox=[{id:"work-01",title:"作品 01",imageUrl:"/images/work-01.webp"},{id:"work-02",title:"作品 02",imageUrl:"/images/work-02.webp"},{id:"work-03",title:"作品 03",imageUrl:"/images/work-03.webp"},{id:"work-04",title:"作品 04",imageUrl:"/images/work-04.webp"},{id:"work-05",title:"作品 05",imageUrl:"/images/work-05.webp"},{id:"work-06",title:"作品 06",imageUrl:"/images/work-06.webp"},{id:"work-07",title:"作品 07",imageUrl:"/images/work-07.webp"},{id:"work-08",title:"作品 08",imageUrl:"/images/work-08.webp"},{id:"work-09",title:"作品 09",imageUrl:"/images/work-09.webp"},{id:"work-10",title:"作品 10",imageUrl:"/images/work-10.webp"},{id:"work-11",title:"作品 11",imageUrl:"/images/work-11.webp"},{id:"work-12",title:"作品 12",imageUrl:"/images/work-12.webp"}],El=2.64,Sl=El*694/1180,Rc=El/Sl,fC=`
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
`,Oc=new Map,vl=new Map;let so=0;function hC(o){if(Oc.has(o))return Promise.resolve(Oc.get(o));if(vl.has(o))return vl.get(o);const n=new Promise(a=>{const s=new Image;s.crossOrigin="anonymous",s.decoding="async";const u=()=>{o.startsWith("blob:")||Oc.set(o,s),vl.delete(o),a(s)};s.onload=()=>{typeof s.decode=="function"?s.decode().then(u,u):u()},s.onerror=()=>{vl.delete(o),a(null)},s.src=o});return vl.set(o,n),n}function nx(o){const n=(o||[]).filter(s=>s==null?void 0:s.imageUrl);if(n.length===0)return[];if(n.length>=10)return n;const a=[];for(let s=0;s<Math.ceil(12/n.length)*n.length;s+=1){const u=n[s%n.length];a.push({...u,id:`${u.id||s}-${s}`})}return a}function pC(o){const n=o.findIndex(s=>s.portrait);if(n<=0){const s=nx(o);return{items:s,count:s.length,split:-1}}const a=o.slice();for(const[s,u]of[[0,n],[n,o.length]]){const f=nx(o.slice(s,u));f.forEach((d,h)=>{const v={...d,workIndex:s+h%(u-s),offset:h,cycle:f.length};h<u-s?a[s+h]=v:a.push(v)})}return{items:a,count:o.length,split:n}}function mC(o,n,a,s){if(!o||!n||!a)return 0;const u=Math.min(.26,.25*n/Math.max(1,o)),f=Math.min(s,o/n),d=(o-f*u/2)/(n-u/2),h=Math.min(1,a/u),v=u*(h-h**3+.5*h**4);return d*a-(d-f)*v}function Cc(o,n){let a=(o%n+n)%n;return a>n/2&&(a-=n),a}function gC(o){var a;const n=(a=window.matchMedia)==null?void 0:a.call(window,"(prefers-reduced-motion: reduce)");return n?(n.addEventListener("change",o),()=>n.removeEventListener("change",o)):()=>{}}function vC(){var o,n;return!!((n=(o=window.matchMedia)==null?void 0:o.call(window,"(prefers-reduced-motion: reduce)"))!=null&&n.matches)}function _C({items:o=Ox,entrance:n,appearance:a,autoRotateSpeed:s=.22,radiusX:u=3.25,radiusZ:f=2.4,verticalStep:d=.74,angleStep:h=1.06,cornerRadius:v=.065,showBottomFade:m=!0,backgroundOnly:_=!1,onCardClick:p}){const{items:x,count:y,split:b}=cn.useMemo(()=>pC(o),[o]),R=cn.useSyncExternalStore(gC,vC,()=>!1),[M,S]=cn.useState(!1),[O,L]=cn.useState(!1),D=!R&&!O,V=cn.useRef(null),B=cn.useRef(null),[P,q]=cn.useState(0),w=cn.useRef(!1),C=cn.useRef(null),X=cn.useRef(null),lt=cn.useRef(p);return cn.useEffect(()=>{lt.current=p},[p]),cn.useEffect(()=>{if(!D)return;const tt=X.current,_t=V.current;if(!tt||!_t||x.length===0)return;let ut;try{ut=new jR({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{queueMicrotask(()=>L(!0));return}ut.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),ut.setClearColor(0,0),ut.toneMapping=Pa,tt.appendChild(ut.domElement);const j=new eT,at=new Pi(42,1,.1,100);at.position.set(0,0,8.2);const Q=new _l;j.add(Q);const St=QR(ut,at,Q),Et=new xo(El,Sl,32,20),Vt=new nT(new Uint8Array([0,0,0,0]),1,1);Vt.needsUpdate=!0;const fe=Math.min(4,ut.capabilities.getMaxAnisotropy()),Te=[Vt];let I=!1;const dt=new Map,$=new Map,st=(ht,Bt,Qt)=>{if($.has(Qt)){ht.uniforms.uTexture.value=$.get(Qt),ht.uniforms.uHasTexture.value=1;const Re=ht.uniforms.uTexture.value.userData.bounds;ht.uniforms.uBounds.value=Re,ht.uniforms.uTexAspect.value=Bt.naturalWidth*Re.z/(Bt.naturalHeight*Re.w);return}dt.has(Qt)||dt.set(Qt,ex(Bt));const ue=new In(Bt);ue.colorSpace=La,ue.premultiplyAlpha=!0,ue.minFilter=xr,ue.magFilter=xi,ue.anisotropy=fe,ue.needsUpdate=!0,ue.userData.bounds=ht.uniforms.uPlaneAspect.value<1?new fn(...ix(Bt)):new fn(0,0,1,1),ht.uniforms.uBounds.value=ue.userData.bounds,$.set(Qt,ue),Te.push(ue);const on=Bt.naturalWidth||Bt.width,De=Bt.naturalHeight||Bt.height;on&&De&&(ht.uniforms.uTexAspect.value=on*ue.userData.bounds.z/(De*ue.userData.bounds.w)),ht.uniforms.uTexture.value=ue,ht.uniforms.uHasTexture.value=1},At=new Map,Ut=x.some(ht=>ht.video||ht.portrait);Ut&&(so=0);const Mt=x.map((ht,Bt)=>{const Qt=new da({vertexShader:fC,fragmentShader:dC,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:ua,uniforms:{uTexture:{value:Vt},uHasTexture:{value:0},uBounds:{value:new fn(0,0,1,1)},uNextBounds:{value:new fn(0,0,1,1)},uNext:{value:Vt},uNextAspect:{value:Rc},uMix:{value:0},uTexAspect:{value:Rc},uPlaneAspect:{value:ht.portrait?ht.aspect:Rc},uCurve:{value:.24},uAxis:{value:0},uVelocity:{value:0},uBendDir:{value:1},uOpacity:{value:0},uBrightness:{value:1},uBlur:{value:0},uCornerRadius:{value:ht.portrait?v*ht.aspect:v}}}),ue=new Ki(Et,Qt),on=Oc.get(ht.imageUrl);if(ht.video){let De=At.get(ht.imageUrl);if(!De){const Re=document.createElement("video");Re.muted=Re.playsInline=!0,Re.loop=!1,Re.preload=Bt>0&&ht.cover?"none":"auto";const be=new sT(Re);Te.push(be),De={v:Re,texture:be,cards:[]},At.set(ht.imageUrl,De);const A=J=>{if(!(I||De.cover)){dt.set(ht.imageUrl,ex(J)),De.cover=new In(J),De.cover.premultiplyAlpha=!0,De.cover.needsUpdate=!0,Te.push(De.cover),De.aspect=J.width/J.height;for(const rt of De.cards)rt.userData.ready=!0,rt!==ft&&dn(rt)}},F=()=>{if(I||De.cover||!Re.videoWidth)return;const J=document.createElement("canvas");J.width=Re.videoWidth,J.height=Re.videoHeight,J.getContext("2d").drawImage(Re,0,0),A(J)};if(ht.cover){const J=new Image;J.onload=()=>A(J),J.onerror=()=>Re.readyState>=2?F():Re.addEventListener("loadeddata",F,{once:!0}),J.src=ht.cover}else Re.addEventListener("loadeddata",F,{once:!0});Re.src=ht.imageUrl}De.cards.push(ue),ue.userData={index:Bt,reveal:0,ready:!1,entry:De}}else on?(st(Qt,on,ht.imageUrl),ue.userData={index:Bt,reveal:1,ready:!0}):(ue.userData={index:Bt,reveal:0,ready:!1},hC(ht.imageUrl).then(De=>{I||!De||(st(Qt,De,ht.imageUrl),ue.userData.ready=!0)}));return Q.add(ue),ue}),yt=y,qt=new fT,z=C.current,Ge=new ct,se=new Ye(99,99);let $t=!1;Ut&&(n==null?void 0:n.current.startIndex)!=null&&(so=n.current.startIndex,delete n.current.startIndex,$t=so>0,w.current=$t);const W={progress:_?0:so-($t?.885:0),target:_?0:so,velocity:0,autoResumeAt:0,dragging:!1,dragMoved:!1,pointerId:null,lastX:0,lastY:0,mouseX:0,mouseY:0,camX:0,camY:0,hoveredIndex:-1,inView:!0,disposed:!1,lastScrollY:window.scrollY},oe=()=>{const ht=Math.max(1,tt.clientWidth),Bt=Math.max(1,tt.clientHeight);ut.setSize(ht,Bt,!1),at.aspect=ht/Bt,at.position.z=Math.max(8.2,6.22/at.aspect),at.updateProjectionMatrix()};oe();const Ht=new ResizeObserver(oe);Ht.observe(tt);const de=new IntersectionObserver(ht=>{W.inView=ht.some(Bt=>Bt.isIntersecting)},{threshold:.02});de.observe(_t);const Be=(ht=2400)=>{W.autoResumeAt=performance.now()+ht},We=ht=>{kt!=null&&kt.swap||(W.target=Math.round(W.target)+ht,Be(2600))},U=(ht,Bt)=>{const Qt=tt.getBoundingClientRect();if(Qt.width<=0||Qt.height<=0)return-1;se.x=(ht-Qt.left)/Qt.width*2-1,se.y=-((Bt-Qt.top)/Qt.height)*2+1,qt.setFromCamera(se,at);const on=qt.intersectObjects(Mt,!1).find(De=>De.object.material.uniforms.uOpacity.value>.035);return on?on.object.userData.index:-1},T=ht=>{if(!(kt!=null&&kt.swap)&&!(ht.button!==0&&ht.pointerType==="mouse")){W.dragging=!0,W.dragMoved=!1,W.pointerId=ht.pointerId,W.lastX=ht.clientX,W.lastY=ht.clientY,S(!0),Be(3600);try{tt.setPointerCapture(ht.pointerId)}catch{}}},nt=ht=>{const Bt=tt.getBoundingClientRect();if(Bt.width>0&&Bt.height>0&&(W.mouseX=((ht.clientX-Bt.left)/Bt.width-.5)*2,W.mouseY=((ht.clientY-Bt.top)/Bt.height-.5)*2),W.dragging&&W.pointerId===ht.pointerId){const Qt=ht.clientX-W.lastX,ue=ht.clientY-W.lastY;W.lastX=ht.clientX,W.lastY=ht.clientY,Math.abs(Qt)+Math.abs(ue)>3&&(W.dragMoved=!0);const De=x[Ct(Math.round(W.progress))].portrait?-ue*.0055+Qt*.002:-Qt*.0052+ue*.0024;W.target+=De,Be(3200);return}ht.pointerType==="mouse"&&(W.hoveredIndex=U(ht.clientX,ht.clientY))},mt=ht=>{var Qt;if(!W.dragging||W.pointerId!==ht.pointerId)return;const Bt=W.dragMoved;W.dragging=!1,W.pointerId=null,S(!1);try{tt.releasePointerCapture(ht.pointerId)}catch{}if(!Bt){const ue=U(ht.clientX,ht.clientY);if(ue>=0){const on=Cc((x[ue].workIndex??ue)-W.progress,yt);Math.abs(on)>.28?(b>=0?(Qt=B.current)==null||Qt.call(B,x[ue].workIndex):W.target=W.progress+on,Be(2600)):typeof lt.current=="function"&&lt.current(x[ue],ue)}}},xt=()=>{se.set(99,99),W.mouseX=0,W.mouseY=0,W.hoveredIndex=-1},pt=ht=>{if(Ut){const Bt=Math.abs(ht.deltaY)>Math.abs(ht.deltaX)?ht.deltaY:ht.deltaX;performance.now()>=Ii&&Math.abs(Bt)>2&&We(Math.sign(Bt)),Ii=performance.now()+180;return}Math.abs(ht.deltaX)>Math.abs(ht.deltaY)&&Math.abs(ht.deltaX)>3&&(ht.preventDefault(),W.target+=ht.deltaX*.0038,Be(2200))},Yt=()=>{const ht=window.scrollY,Bt=ht-W.lastScrollY;W.lastScrollY=ht,W.inView&&!W.dragging&&Math.abs(Bt)<220&&(W.target+=Bt*.0022)},Dt=ht=>{var Bt,Qt;!W.inView||document.querySelector("dialog[open]")||(Qt=(Bt=ht.target)==null?void 0:Bt.closest)!=null&&Qt.call(Bt,"input, textarea, select, [contenteditable]")||(ht.key==="ArrowRight"||ht.key==="ArrowDown"?We(1):(ht.key==="ArrowLeft"||ht.key==="ArrowUp")&&We(-1))};_||(tt.addEventListener("pointerdown",T),tt.addEventListener("pointermove",nt),tt.addEventListener("pointerup",mt),tt.addEventListener("pointercancel",mt),tt.addEventListener("pointerleave",xt),tt.addEventListener("wheel",pt,{passive:!1}),window.addEventListener("scroll",Yt,{passive:!0}),window.addEventListener("keydown",Dt));let Zt=0,te=performance.now();const Tt=n==null?void 0:n.current;let Ot=(Tt==null?void 0:Tt.settings)||MM,ae=0,Kt=w.current?1:0,Pt=null,pe=-1,G=null,wt=null;const Ct=ht=>(ht%yt+yt)%yt,Gt=new ct,bt=ht=>{at.position.x=W.camX,at.position.y=W.camY,at.lookAt(0,0,-.45);const{light:Bt,blur:Qt,size:ue,opacity:on=n0.opacity}=(a==null?void 0:a.current)||n0;Bt!==wt&&(_t.style.setProperty("--light-strength",Bt/100),wt=Bt);const De=ue/100,Re=1-li.smoothstep(at.aspect,.78,1.05),be=Math.round(W.progress),A=Ct(be),F=kt!=null&&kt.swap?kt:null,J=F?F.from:W.progress,rt=Ct(Math.round(J)),Y=!!x[rt].portrait,Rt=Y?-1:1,zt=(F==null?void 0:F.mix)??0,Lt=Y?1-zt:zt,Nt=Lt*Math.PI/2,Wt=Math.cos(Nt),ne=Math.sin(Nt);Gt.set(-ne,Wt,0);const ie=Math.min(1.6,Math.abs(W.velocity)),Me=rt-(Y?b:0),Ve=Y?0:b,Ze=Y?b:yt-b,Fe=Rt*(Math.round(J)-J);let ze=Fe;if(F){const ke=F.elapsed/F.duration,le=s*F.duration*ke*(1-ke)*(Y?1-ke:-ke);ze=li.lerp(Fe,-Rt*Pe,zt)*(1-.78*Math.sin(Math.PI*zt))+le}for(let ke=0;ke<Mt.length;ke+=1){const le=Mt[ke],rn=le.material.uniforms;if(le.userData.ready&&le.userData.reveal<1&&(le.userData.reveal=ht>0?Math.min(1,le.userData.reveal+ht*5.2):1),!!x[ke].portrait!==Y){rn.uOpacity.value=0;continue}const Ke=b<0?Cc(ke-rt,yt):Cc(x[ke].offset-Me,x[ke].cycle),mn=Rt*Ke+ze+Rt*ae,vn=F?Ve+((Ct(F.slot)-Ve-Ke)%Ze+Ze)%Ze:ke,tn=Mt[vn].material.uniforms;rn.uMix.value=F&&tn.uHasTexture.value?li.smoothstep(zt,.1,.9):0,rn.uNext.value=tn.uTexture.value,rn.uNextAspect.value=tn.uTexAspect.value,rn.uNextBounds.value=tn.uBounds.value;const Cn=Math.abs(mn),Ei=mn*h,wn=Math.exp(-(mn*mn)*.9),Vc=mn*d+Math.sign(mn)*(1-wn)*.24,Ue=li.smoothstep(Cn,.22,3.05),Ol=Re*Math.max(0,De-1)*3.4*wn**6,ss=li.lerp(u,3.38+Re*.69,Lt),Tr=Math.sin(Ei)*ss*(1-Ol),Ti=Vc*(1+Lt*(.48-Re*.54)),jn=Wt*Tr+ne*Ti-W.camX*.13*wn,Pl=ne*Tr-Wt*Ti-W.camY*.13*wn,zl=Math.cos(Ei)*f-f;le.position.set(jn,Pl,zl),le.quaternion.setFromAxisAngle(Gt,Ei*.96),le.rotateX(mn*.04*(1-Lt)),le.rotateZ(-Math.sin(Ei)*.09-W.velocity*.025);const yo=W.hoveredIndex===ke?.04:0,Mo=.71+.6*wn**1.5+1.31*(De-1)*wn**4+yo*.5,Il=Y?rn:tn,Zn=Il.uHasTexture.value?Il.uTexAspect.value:.75,os=Math.min(2.27+Re*.92,(2.36-Re*.12)/Zn),ls=li.lerp(El,os*Zn,Lt),br=li.lerp(Sl,os,Lt);le.scale.set(Mo*ls/El,Mo*br/Sl,1),rn.uPlaneAspect.value=ls/br,rn.uCornerRadius.value=v*Math.min(1,ls/br);const Fa=le.userData.ready?le.userData.reveal:0,Bl=1-li.smoothstep(Cn,4.1,5.5),Fl=li.lerp(1,on/100,Ue),Ha=Bl*Fa*Kt*Fl,Gc=.89+.11*wn-.16*Ue,Hl=.14+(1-wn)*.34,Vl=Math.max(0,ie-.35)*.008;le.userData.defocus=Qt/100*Ue,rn.uAxis.value=Lt,rn.uCurve.value=Hl,rn.uVelocity.value=W.velocity,rn.uBendDir.value=Math.sign(Math.sin(Ei)||1),rn.uOpacity.value=Ha,rn.uBrightness.value=Gc,rn.uBlur.value=Math.min(.018,Vl),le.renderOrder=Math.round((zl+10)*100)}Qt>0?St.render(Mt):ut.render(j,at);const ee=Mt[A],Ie=A%o.length;Ie!==pe&&(pe=Ie,q(Ie));const ve=dt.get(x[A].imageUrl);ve&&ve!==G&&(_t.style.setProperty("--cover-light",ve),G=ve);let pn=!1;if(w.current&&!W.dragging&&Math.abs(se.x)<=1&&(Ut?ft===ee:Math.abs(be-W.progress)<.32)&&(qt.setFromCamera(se,at),pn=qt.intersectObject(ee,!1).length>0),pn){const ke=li.clamp(W.velocity,-1.6,1.6);Ge.set(-ke*.04,-Sl/2+ke*.12*(1-Lt),-ee.material.uniforms.uCurve.value*Lt*Lt).applyMatrix4(ee.matrixWorld).project(at);const le=z.lastElementChild;le.textContent!==x[A].title&&(le.textContent=x[A].title);const rn=z.offsetWidth/2+8;z.style.left=li.clamp((1+Ge.x)*tt.clientWidth/2,rn,tt.clientWidth-rn)+"px",z.style.top=(1-Ge.y)*tt.clientHeight/2+"px"}z.dataset.visible=String(pn)};let ft=null,Xt=null,he=!1,kt=null,ye=0;const Pe=.115;function dn(ht){const{entry:Bt}=ht.userData,Qt=ht.material.uniforms;Qt.uTexture.value=Bt.cover||Vt,Qt.uTexAspect.value=Bt.aspect||Rc,Qt.uHasTexture.value=Bt.cover?1:0}const yn=document.createElement("canvas");yn.width=yn.height=12;const Mi=yn.getContext("2d",{willReadFrequently:!0});function Er(ht){const{v:Bt,texture:Qt,cover:ue}=ht.userData.entry,on=ht.material.uniforms;!ht.userData.videoReady||on.uTexture.value===Qt||Bt.readyState<2||ue&&Bt.currentTime<Math.min(.6,Bt.duration/2)&&(Mi.drawImage(Bt,0,0,12,12),!Mi.getImageData(0,0,12,12).data.some((Re,be)=>be%4!==3&&Re>12))||(on.uTexture.value=Qt,on.uHasTexture.value=1,on.uTexAspect.value=Bt.videoWidth/Bt.videoHeight,ht.userData.ready=!0)}function zi(ht){if(ft===ht)return;if(ft!=null&&ft.userData.entry){const{v:Qt}=ft.userData.entry;Qt.pause(),ft.userData.videoReady=!1,Qt.ended?Xt=ft:(Qt.currentTime=0,dn(ft))}if(Xt&&ht&&(dn(Xt),Xt.userData.entry.v.currentTime=0,Xt=null),ft=ht,he=!1,!(ht!=null&&ht.userData.entry))return;const{v:Bt}=ht.userData.entry;Bt.play().then(()=>{var Qt;if(!(I||ft!==ht)){{const ue=(Qt=Mt[(ht.userData.index+1)%yt].userData.entry)==null?void 0:Qt.v;(ue==null?void 0:ue.preload)==="none"&&(ue.preload="auto")}ht.userData.videoReady=!0}}).catch(()=>{ft===ht&&(he=!0,dn(ht))})}let Ii=0,ni=0,Bi=0;Tt&&(Tt.replay=()=>{Ot=Tt.settings,zi(null),kt=null,w.current=!1,Pt=null,ni=Bi=Ii=0,W.progress=W.target=W.velocity=W.autoResumeAt=0,W.camX=W.camY=0,xt()}),B.current=ht=>{const Bt=Math.round(W.progress),Qt=Ct(Bt),ue=b>=0&&!!x[ht].portrait==!!x[Qt].portrait?ht-Qt:Cc(ht-Bt,o.length);!ue&&w.current&&Math.round(W.target)===Bt||(w.current=!0,ae=0,Kt=1,kt=null,W.target=Bt+ue,Be())};const Wn=ht=>{var Re;if(W.disposed)return;Zt=requestAnimationFrame(Wn);const Bt=Math.max(0,(ht-te)/1e3),Qt=Math.min(.05,Math.max(.001,Bt));if(te=ht,!W.inView||document.hidden){ft!=null&&ft.userData.entry&&zi(null);return}if(!w.current){if(Bi+=Qt,!Mt[0].userData.ready&&Bi<1.5)return;ni+=Qt;const be=EM(Ot),A=Math.max(0,be-ni);w.current=A<=Qt/2;const F=Ut?Pe:0;if(Pt===null){const rt=(Re=Mt[0].userData.entry)==null?void 0:Re.v.duration;Pt=x[0].video?2*Pe*1.45/Math.max(.5,rt||4):s}const J=Ot.turns*2*Math.PI/h;if(ae=F+mC(J,be,A,Pt),Kt=Ot.fade?li.smoothstep(ni,0,Ot.fade):1,w.current&&(Kt=1),!w.current){bt(Qt);return}W.progress-=F,ae=0,Ut||(W.target=W.progress+Pt/5.33)}const ue=W.progress;if(Ut)if(W.dragging){if(kt=null,W.dragMoved){zi(null);const be=Math.round(W.progress),A=be+Math.sign(W.target-be),F=!!x[Ct(be)].portrait!=!!x[Ct(A)].portrait,J=be+Math.sign(A-be)*Pe,rt=F&&Math.abs(W.target-be)>Pe?J:W.target;W.progress+=(rt-W.progress)*(1-Math.pow(.78,Qt*60))}}else{const be=Math.round(W.target);W.target=be;const A=Mt[(be%yt+yt)%yt];if(ft!==A){if(zi(null),(kt==null?void 0:kt.slot)===be||Math.abs(be-W.progress)>Pe+.001){if((kt==null?void 0:kt.slot)!==be){const J=W.progress,rt=!!x[Ct(be)].portrait,Y=!!x[Ct(Math.round(J))].portrait!==rt;kt={slot:be,from:J,elapsed:0,mix:0,swap:Y,wait:0,duration:Y?1.86:rt?1.12:.85}}kt.swap&&(!A.userData.ready||!Mt[Ct(Math.round(kt.from))].userData.ready)&&kt.wait<1.5?kt.wait+=Qt:kt.elapsed+=Qt;const F=Math.min(1,kt.elapsed/kt.duration);if(kt.mix=F*F*(3-2*F),kt.swap)W.progress=kt.mix<.5?kt.from:be-Pe;else{const J=A.userData.entry?0:s*kt.duration;W.progress=li.lerp(kt.from,be-Pe,kt.mix)-J*F*F*(1-F)}F===1&&(kt=null)}else kt=null;kt||(ye=W.progress,zi(A))}if(ft&&!ft.userData.entry){const F=Ct(be+1);W.progress+=s*Math.min(Bt,.12);const J=!!x[F].portrait!=!!x[Ct(be)].portrait,rt=Mt[F].userData.entry,Y=J?Pe:rt?1-Pe:.5;W.progress>=be+Y&&(W.target=be+1,J||(ye=W.progress,zi(Mt[F])))}else if(ft){Er(ft);const{v:F}=ft.userData.entry,J=F.duration>0?Math.min(1,F.currentTime/F.duration):0,rt=J+.45*Math.sin(2*Math.PI*J)/(2*Math.PI);W.progress=li.lerp(ye,be+Pe,rt),(F.ended||F.error||he)&&(W.target=be+1)}}else{if(!W.dragging&&ht>=W.autoResumeAt&&s>0){const A=W.hoveredIndex>=0?s*.36:s;W.target+=Qt*A}const be=W.dragging?.22:.085;W.progress+=(W.target-W.progress)*(1-Math.pow(1-be,Qt*60))}const on=kt!=null&&kt.swap?0:(W.progress-ue)/Qt;W.velocity+=(on-W.velocity)*.16;const De=1-Math.exp(-4.2*Qt);W.camX+=(W.mouseX*.65-W.camX)*De,W.camY+=(-W.mouseY*.39-W.camY)*De,bt(Qt)};return bt(0),Zt=requestAnimationFrame(Wn),()=>{B.current=null,Tt&&(Tt.replay=null),I=!0,ft=null,At.forEach(({v:ht})=>{ht.pause(),ht.removeAttribute("src"),ht.load()}),W.disposed=!0,_||(so=W.progress),cancelAnimationFrame(Zt),Ht.disconnect(),de.disconnect(),_||(tt.removeEventListener("pointerdown",T),tt.removeEventListener("pointermove",nt),tt.removeEventListener("pointerup",mt),tt.removeEventListener("pointercancel",mt),tt.removeEventListener("pointerleave",xt),tt.removeEventListener("wheel",pt),window.removeEventListener("scroll",Yt),window.removeEventListener("keydown",Dt)),St.dispose(),Et.dispose(),Mt.forEach(ht=>ht.material.dispose()),Te.forEach(ht=>ht.dispose()),ut.dispose(),ut.domElement.remove()}},[a,n,x,y,b,D,s,u,f,d,h,v,_]),ge.jsxs("div",{ref:V,className:Na.stage,"aria-label":"3D 螺旋作品展示",children:[ge.jsx(tC,{works:o,current:D?P%o.length:null,select:tt=>{var _t,ut;D?(_t=B.current)==null||_t.call(B,tt):(ut=V.current.querySelectorAll("[data-work]")[tt])==null||ut.scrollIntoView({block:"nearest",inline:"center"})}}),D?ge.jsxs(ge.Fragment,{children:[ge.jsx("div",{className:Na.light,"aria-hidden":"true"}),ge.jsx(cC,{works:o,current:P%o.length,select:tt=>{var _t;return(_t=B.current)==null?void 0:_t.call(B,tt)}}),ge.jsx("div",{ref:X,className:Na.canvasHost,"data-dragging":M}),ge.jsxs("div",{ref:C,className:Na.badge,children:[ge.jsx("span",{children:ge.jsx("img",{src:"./banner-arrow.svg",alt:""})}),ge.jsx("strong",{})]}),m?ge.jsx("div",{className:Na.bottomFade,"aria-hidden":"true"}):null]}):ge.jsx("div",{className:Na.fallbackStrip,children:o.map(tt=>ge.jsx("div",{"data-work":"",className:Na.fallbackCard,style:tt.portrait?{background:"transparent",border:"none",aspectRatio:tt.aspect,flexBasis:"min(68vw,"+tt.aspect*62+"svh)"}:void 0,children:tt.video?ge.jsx("video",{src:tt.imageUrl,poster:tt.cover,preload:"none",controls:!0,muted:!0,playsInline:!0,style:{width:"100%"}}):ge.jsx("img",{onLoad:tt.portrait?TM:void 0,src:tt.imageUrl,alt:tt.title||"",loading:"lazy",decoding:"async"})},tt.id))})]})}const xC=[{id:"work-0",title:"嫁金钗 联名Banner",menuTitle:"Jia Jin Chai Collab Banner",imageUrl:"./media/jiajinchai.mp4",video:!0,cover:"./media/jiajinchai.jpg"},{id:"work-1",title:"NCT WISH 联名Banner",menuTitle:"NCT WISH Collab Banner",imageUrl:"./media/nct.mp4",video:!0,cover:"./media/nct.png"},{id:"work-2",title:"AND2BLE 联名Banner",menuTitle:"AND2BLE Collab Banner",imageUrl:"./media/and2ble.mp4",video:!0,cover:"./media/and2ble.png"},{id:"work-3",title:"H2H 联名Banner",menuTitle:"H2H Collab Banner",imageUrl:"./media/h2h.mp4",video:!0,cover:"./media/h2h.png"},{id:"work-4",title:"泡泡玛特 联名Banner",menuTitle:"POP MART Collab Banner",imageUrl:"./media/popmart.mp4",video:!0,cover:"./media/d0af68e16c32e8c085a35b0527fef78d3546aefc.png"},{id:"work-5",title:"多邻国 · 活动海报",menuTitle:"多邻国 · 活动海报",imageUrl:"./media/25ea09ded43f2162755782bf4c4e23475de4df88.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-6",title:"剪映 · 活动海报",menuTitle:"剪映 · 活动海报",imageUrl:"./media/ea4407e662da0f772aa2734f7b91e4c53be4703e.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-7",title:"瑞幸咖啡 · 活动海报",menuTitle:"瑞幸咖啡 · 活动海报",imageUrl:"./media/eac3648e7f09d62be4053ffa15701c3ab6ccb478.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-8",title:"淘宝 · 活动海报",menuTitle:"淘宝 · 活动海报",imageUrl:"./media/8bce99ad64f6161d072af93141d6623e1751db9c.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-9",title:"卫龙 · 活动海报",menuTitle:"卫龙 · 活动海报",imageUrl:"./media/52faa81db316cd6a737624f1c00d8becae243ba7.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-10",title:"闲鱼 · 活动海报",menuTitle:"闲鱼 · 活动海报",imageUrl:"./media/3cb2ce6772e7861e6da731bcbb5fe4ec40c141e1.png",video:!1,portrait:!0,aspect:.7692307692307693},{id:"work-11",title:"Keep · 活动海报",menuTitle:"Keep · 活动海报",imageUrl:"./media/9e9e251a725f7b05288d4ad121c1bbb4c11b883d.png",video:!1,portrait:!0,aspect:.7692307692307693}],SC={light:5,blur:0,opacity:80,size:100},yC={turns:.2,speed:.95,fade:2.2};function MC(){const o=cn.useRef(null);o.current||(o.current=SC);const n=cn.useRef(null);n.current||(n.current={settings:yC});const[a,s]=cn.useState(xC),[u,f]=cn.useState(()=>"dark");return cn.useEffect(()=>{document.documentElement.dataset.theme=u},[u]),ge.jsxs("main",{className:"hero-shell",children:[!1,a&&ge.jsx(_C,{appearance:o,entrance:n,items:a.length?a:Ox}),ge.jsx("button",{type:"button",className:"theme-toggle","aria-label":u==="dark"?"切换纯白底":"切换纯黑底",title:u==="dark"?"切换纯白底":"切换纯黑底",onClick:()=>f(d=>d==="dark"?"light":"dark"),children:ge.jsxs("svg",{width:"19",height:"19",viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",children:[ge.jsx("circle",{cx:"10",cy:"10",r:"8",stroke:"currentColor",strokeWidth:"1.4"}),ge.jsx("path",{d:"M10 2a8 8 0 1 0 0 16Z",fill:"currentColor"})]})})]})}yM.createRoot(document.getElementById("root")).render(ge.jsx(cn.StrictMode,{children:ge.jsx(MC,{})}));
