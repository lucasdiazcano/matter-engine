(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var sh={exports:{}},ul={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q_;function Ty(){if(q_)return ul;q_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:r,key:d,ref:u!==void 0?u:null,props:f}}return ul.Fragment=e,ul.jsx=i,ul.jsxs=i,ul}var W_;function by(){return W_||(W_=1,sh.exports=Ty()),sh.exports}var Qe=by(),oh={exports:{}},oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y_;function Ay(){if(Y_)return oe;Y_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),E=Symbol.iterator;function T(C){return C===null||typeof C!="object"?null:(C=E&&C[E]||C["@@iterator"],typeof C=="function"?C:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function N(C,J,mt){this.props=C,this.context=J,this.refs=y,this.updater=mt||D}N.prototype.isReactComponent={},N.prototype.setState=function(C,J){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,J,"setState")},N.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function F(){}F.prototype=N.prototype;function O(C,J,mt){this.props=C,this.context=J,this.refs=y,this.updater=mt||D}var P=O.prototype=new F;P.constructor=O,M(P,N.prototype),P.isPureReactComponent=!0;var U=Array.isArray;function x(){}var w={H:null,A:null,T:null,S:null},Y=Object.prototype.hasOwnProperty;function B(C,J,mt){var yt=mt.ref;return{$$typeof:o,type:C,key:J,ref:yt!==void 0?yt:null,props:mt}}function Z(C,J){return B(C.type,J,C.props)}function st(C){return typeof C=="object"&&C!==null&&C.$$typeof===o}function k(C){var J={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(mt){return J[mt]})}var lt=/\/+/g;function $(C,J){return typeof C=="object"&&C!==null&&C.key!=null?k(""+C.key):J.toString(36)}function W(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(x,x):(C.status="pending",C.then(function(J){C.status==="pending"&&(C.status="fulfilled",C.value=J)},function(J){C.status==="pending"&&(C.status="rejected",C.reason=J)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function G(C,J,mt,yt,Mt){var Ht=typeof C;(Ht==="undefined"||Ht==="boolean")&&(C=null);var ee=!1;if(C===null)ee=!0;else switch(Ht){case"bigint":case"string":case"number":ee=!0;break;case"object":switch(C.$$typeof){case o:case e:ee=!0;break;case S:return ee=C._init,G(ee(C._payload),J,mt,yt,Mt)}}if(ee)return Mt=Mt(C),ee=yt===""?"."+$(C,0):yt,U(Mt)?(mt="",ee!=null&&(mt=ee.replace(lt,"$&/")+"/"),G(Mt,J,mt,"",function(Ae){return Ae})):Mt!=null&&(st(Mt)&&(Mt=Z(Mt,mt+(Mt.key==null||C&&C.key===Mt.key?"":(""+Mt.key).replace(lt,"$&/")+"/")+ee)),J.push(Mt)),1;ee=0;var xt=yt===""?".":yt+":";if(U(C))for(var Gt=0;Gt<C.length;Gt++)yt=C[Gt],Ht=xt+$(yt,Gt),ee+=G(yt,J,mt,Ht,Mt);else if(Gt=T(C),typeof Gt=="function")for(C=Gt.call(C),Gt=0;!(yt=C.next()).done;)yt=yt.value,Ht=xt+$(yt,Gt++),ee+=G(yt,J,mt,Ht,Mt);else if(Ht==="object"){if(typeof C.then=="function")return G(W(C),J,mt,yt,Mt);throw J=String(C),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return ee}function nt(C,J,mt){if(C==null)return C;var yt=[],Mt=0;return G(C,yt,"","",function(Ht){return J.call(mt,Ht,Mt++)}),yt}function it(C){if(C._status===-1){var J=C._result,mt=J();mt.then(function(yt){(C._status===0||C._status===-1)&&(C._status=1,C._result=yt,mt.status===void 0&&(mt.status="fulfilled",mt.value=yt))},function(yt){(C._status===0||C._status===-1)&&(C._status=2,C._result=yt,mt.status===void 0&&(mt.status="rejected",mt.reason=yt))}),C._status===-1&&(C._status=0,C._result=mt)}if(C._status===1)return C._result.default;throw C._result}var ct=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)};function At(C){var J=w.T,mt={};mt.types=J!==null?J.types:null,w.T=mt;try{var yt=C(),Mt=w.S;Mt!==null&&Mt(mt,yt),typeof yt=="object"&&yt!==null&&typeof yt.then=="function"&&yt.then(x,ct)}catch(Ht){ct(Ht)}finally{J!==null&&mt.types!==null&&(J.types=mt.types),w.T=J}}function Ut(C){var J=w.T;if(J!==null){var mt=J.types;mt===null?J.types=[C]:mt.indexOf(C)===-1&&mt.push(C)}else At(Ut.bind(null,C))}var ie={map:nt,forEach:function(C,J,mt){nt(C,function(){J.apply(this,arguments)},mt)},count:function(C){var J=0;return nt(C,function(){J++}),J},toArray:function(C){return nt(C,function(J){return J})||[]},only:function(C){if(!st(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return oe.Activity=_,oe.Children=ie,oe.Component=N,oe.Fragment=i,oe.Profiler=u,oe.PureComponent=O,oe.StrictMode=r,oe.Suspense=p,oe.ViewTransition=v,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,oe.__COMPILER_RUNTIME={__proto__:null,c:function(C){return w.H.useMemoCache(C)}},oe.addTransitionType=Ut,oe.cache=function(C){return function(){return C.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(C,J,mt){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var yt=M({},C.props),Mt=C.key;if(J!=null)for(Ht in J.key!==void 0&&(Mt=""+J.key),J)!Y.call(J,Ht)||Ht==="key"||Ht==="__self"||Ht==="__source"||Ht==="ref"&&J.ref===void 0||(yt[Ht]=J[Ht]);var Ht=arguments.length-2;if(Ht===1)yt.children=mt;else if(1<Ht){for(var ee=Array(Ht),xt=0;xt<Ht;xt++)ee[xt]=arguments[xt+2];yt.children=ee}return B(C.type,Mt,yt)},oe.createContext=function(C){return C={$$typeof:d,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:f,_context:C},C},oe.createElement=function(C,J,mt){var yt,Mt={},Ht=null;if(J!=null)for(yt in J.key!==void 0&&(Ht=""+J.key),J)Y.call(J,yt)&&yt!=="key"&&yt!=="__self"&&yt!=="__source"&&(Mt[yt]=J[yt]);var ee=arguments.length-2;if(ee===1)Mt.children=mt;else if(1<ee){for(var xt=Array(ee),Gt=0;Gt<ee;Gt++)xt[Gt]=arguments[Gt+2];Mt.children=xt}if(C&&C.defaultProps)for(yt in ee=C.defaultProps,ee)Mt[yt]===void 0&&(Mt[yt]=ee[yt]);return B(C,Ht,Mt)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(C){return{$$typeof:h,render:C}},oe.isValidElement=st,oe.lazy=function(C){return{$$typeof:S,_payload:{_status:-1,_result:C},_init:it}},oe.memo=function(C,J){return{$$typeof:m,type:C,compare:J===void 0?null:J}},oe.startTransition=At,oe.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},oe.use=function(C){return w.H.use(C)},oe.useActionState=function(C,J,mt){return w.H.useActionState(C,J,mt)},oe.useCallback=function(C,J){return w.H.useCallback(C,J)},oe.useContext=function(C){return w.H.useContext(C)},oe.useDebugValue=function(){},oe.useDeferredValue=function(C,J){return w.H.useDeferredValue(C,J)},oe.useEffect=function(C,J){return w.H.useEffect(C,J)},oe.useEffectEvent=function(C){return w.H.useEffectEvent(C)},oe.useId=function(){return w.H.useId()},oe.useImperativeHandle=function(C,J,mt){return w.H.useImperativeHandle(C,J,mt)},oe.useInsertionEffect=function(C,J){return w.H.useInsertionEffect(C,J)},oe.useLayoutEffect=function(C,J){return w.H.useLayoutEffect(C,J)},oe.useMemo=function(C,J){return w.H.useMemo(C,J)},oe.useOptimistic=function(C,J){return w.H.useOptimistic(C,J)},oe.useReducer=function(C,J,mt){return w.H.useReducer(C,J,mt)},oe.useRef=function(C){return w.H.useRef(C)},oe.useState=function(C){return w.H.useState(C)},oe.useSyncExternalStore=function(C,J,mt){return w.H.useSyncExternalStore(C,J,mt)},oe.useTransition=function(){return w.H.useTransition()},oe.version="19.3.1",oe}var Z_;function Cp(){return Z_||(Z_=1,oh.exports=Ay()),oh.exports}var ci=Cp(),lh={exports:{}},cl={},uh={exports:{}},ch={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K_;function Ry(){return K_||(K_=1,(function(o){function e(W,G){var nt=W.length;W.push(G);t:for(;0<nt;){var it=nt-1>>>1,ct=W[it];if(0<u(ct,G))W[it]=G,W[nt]=ct,nt=it;else break t}}function i(W){return W.length===0?null:W[0]}function r(W){if(W.length===0)return null;var G=W[0],nt=W.pop();if(nt!==G){W[0]=nt;t:for(var it=0,ct=W.length,At=ct>>>1;it<At;){var Ut=2*(it+1)-1,ie=W[Ut],C=Ut+1,J=W[C];if(0>u(ie,nt))C<ct&&0>u(J,ie)?(W[it]=J,W[C]=nt,it=C):(W[it]=ie,W[Ut]=nt,it=Ut);else if(C<ct&&0>u(J,nt))W[it]=J,W[C]=nt,it=C;else break t}}return G}function u(W,G){var nt=W.sortIndex-G.sortIndex;return nt!==0?nt:W.id-G.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],m=[],S=1,_=null,v=3,E=!1,T=!1,D=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,F=typeof setImmediate<"u"?setImmediate:null;function O(W){for(var G=i(m);G!==null;){if(G.callback===null)r(m);else if(G.startTime<=W)r(m),G.sortIndex=G.expirationTime,e(p,G);else break;G=i(m)}}function P(W){if(D=!1,O(W),!T)if(i(p)!==null)T=!0,U||(U=!0,st());else{var G=i(m);G!==null&&$(P,G.startTime-W)}}var U=!1,x=-1,w=5,Y=-1;function B(){return M?!0:!(o.unstable_now()-Y<w)}function Z(){if(M=!1,U){var W=o.unstable_now();Y=W;var G=!0;try{t:{T=!1,D&&(D=!1,N(x),x=-1),E=!0;var nt=v;try{e:{for(O(W),_=i(p);_!==null&&!(_.expirationTime>W&&B());){var it=_.callback;if(typeof it=="function"){_.callback=null,v=_.priorityLevel;var ct=it(_.expirationTime<=W);if(W=o.unstable_now(),typeof ct=="function"){_.callback=ct,O(W),G=!0;break e}_===i(p)&&r(p),O(W)}else r(p);_=i(p)}if(_!==null)G=!0;else{var At=i(m);At!==null&&$(P,At.startTime-W),G=!1}}break t}finally{_=null,v=nt,E=!1}G=void 0}}finally{G?st():U=!1}}}var st;if(typeof F=="function")st=function(){F(Z)};else if(typeof MessageChannel<"u"){var k=new MessageChannel,lt=k.port2;k.port1.onmessage=Z,st=function(){lt.postMessage(null)}}else st=function(){y(Z,0)};function $(W,G){x=y(function(){W(o.unstable_now())},G)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(W){switch(v){case 1:case 2:case 3:var G=3;break;default:G=v}var nt=v;v=G;try{return W()}finally{v=nt}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(W,G){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var nt=v;v=W;try{return G()}finally{v=nt}},o.unstable_scheduleCallback=function(W,G,nt){var it=o.unstable_now();switch(typeof nt=="object"&&nt!==null?(nt=nt.delay,nt=typeof nt=="number"&&0<nt?it+nt:it):nt=it,W){case 1:var ct=-1;break;case 2:ct=250;break;case 5:ct=1073741823;break;case 4:ct=1e4;break;default:ct=5e3}return ct=nt+ct,W={id:S++,callback:G,priorityLevel:W,startTime:nt,expirationTime:ct,sortIndex:-1},nt>it?(W.sortIndex=nt,e(m,W),i(p)===null&&W===i(m)&&(D?(N(x),x=-1):D=!0,$(P,nt-it))):(W.sortIndex=ct,e(p,W),T||E||(T=!0,U||(U=!0,st()))),W},o.unstable_shouldYield=B,o.unstable_wrapCallback=function(W){var G=v;return function(){var nt=v;v=G;try{return W.apply(this,arguments)}finally{v=nt}}}})(ch)),ch}var Q_;function Cy(){return Q_||(Q_=1,uh.exports=Ry()),uh.exports}var fh={exports:{}},Pn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var J_;function wy(){if(J_)return Pn;J_=1;var o=Cp();function e(S){var _="https://react.dev/errors/"+S;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+S+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(S,_,v){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:E==null?null:E===d?d:""+E,children:S,containerInfo:_,implementation:v}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(S,_){if(S==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Pn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Pn.browser=function(S){return{$$typeof:f,_reason:S}},Pn.createPortal=function(S,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return h(S,_,null,v)},Pn.flushSync=function(S){var _=p.T,v=r.p;try{if(p.T=null,r.p=2,S)return S()}finally{p.T=_,r.p=v,r.d.f()}},Pn.preconnect=function(S,_){typeof S=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,r.d.C(S,_))},Pn.prefetchDNS=function(S){typeof S=="string"&&r.d.D(S)},Pn.preinit=function(S,_){if(typeof S=="string"&&_&&typeof _.as=="string"){var v=_.as,E=m(v,_.crossOrigin),T=typeof _.integrity=="string"?_.integrity:void 0,D=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?r.d.S(S,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:E,integrity:T,fetchPriority:D}):v==="script"&&r.d.X(S,{crossOrigin:E,integrity:T,fetchPriority:D,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Pn.preinitModule=function(S,_){if(typeof S=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=m(_.as,_.crossOrigin);r.d.M(S,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&r.d.M(S)},Pn.preload=function(S,_){if(typeof S=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,E=m(v,_.crossOrigin);r.d.L(S,v,{crossOrigin:E,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Pn.preloadModule=function(S,_){if(typeof S=="string")if(_){var v=m(_.as,_.crossOrigin);r.d.m(S,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else r.d.m(S)},Pn.requestFormReset=function(S){r.d.r(S)},Pn.unstable_batchedUpdates=function(S,_){return S(_)},Pn.useFormState=function(S,_,v){return p.H.useFormState(S,_,v)},Pn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Pn.version="19.3.1",Pn}var j_;function Dy(){if(j_)return fh.exports;j_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),fh.exports=wy(),fh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $_;function Ny(){if($_)return cl;$_=1;var o=Cy(),e=Cp(),i=Dy();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return p(l),t;if(c===s)return p(l),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=c;else{for(var g=!1,b=l.child;b;){if(b===a){g=!0,a=l,s=c;break}if(b===s){g=!0,s=l,a=c;break}b=b.sibling}if(!g){for(b=c.child;b;){if(b===a){g=!0,a=c,s=l;break}if(b===s){g=!0,s=c,a=l;break}b=b.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function S(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=S(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,s,l,c))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=v(t);return a===null||D(n,t,a.child,{foundSelf:!1}),n}function D(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&D(t,n,a.child,s))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var y=null,N=null;function F(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function O(t,n,a){return t===a?(N=t,!1):t===n?(N!==null&&(y=t),!0):!1}function P(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function U(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var c=n;c;c=a(c))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var x=Object.assign,w=Symbol.for("react.element"),Y=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),Z=Symbol.for("react.fragment"),st=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),lt=Symbol.for("react.consumer"),$=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),nt=Symbol.for("react.suspense_list"),it=Symbol.for("react.memo"),ct=Symbol.for("react.lazy"),At=Symbol.for("react.activity"),Ut=Symbol.for("react.legacy_hidden"),ie=Symbol.for("react.memo_cache_sentinel"),C=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),mt=Symbol.iterator;function yt(t){return t===null||typeof t!="object"?null:(t=mt&&t[mt]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Symbol.for("react.client.reference");function Ht(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Z:return"Fragment";case k:return"Profiler";case st:return"StrictMode";case G:return"Suspense";case nt:return"SuspenseList";case At:return"Activity";case C:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case B:return"Portal";case $:return t.displayName||"Context";case lt:return(t._context.displayName||"Context")+".Consumer";case W:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case it:return n=t.displayName||null,n!==null?n:Ht(t.type)||"Memo";case ct:n=t._payload,t=t._init;try{return Ht(t(n))}catch{}}return null}var ee=Array.isArray,xt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ae={pending:!1,data:null,method:null,action:null},ge=[],$e=-1;function we(t){return{current:t}}function Oe(t){0>$e||(t.current=ge[$e],ge[$e]=null,$e--)}function ne(t,n){$e++,ge[$e]=t.current,t.current=n}var on=we(null),en=we(null),ln=we(null),Rn=we(null);function Cn(t,n){switch(ne(ln,n),ne(en,t),ne(on,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?t_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=t_(n),t=e_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Oe(on),ne(on,t)}function X(){Oe(on),Oe(en),Oe(ln)}function In(t){var n=t.memoizedState;n!==null&&(Xs._currentValue=n.memoizedState,ne(Rn,t)),n=on.current;var a=e_(n,t.type);n!==a&&(ne(en,t),ne(on,a))}function ze(t){en.current===t&&(Oe(on),Oe(en)),Rn.current===t&&(Oe(Rn),Xs._currentValue=Ae)}var Xe,Nt;function ke(t){if(Xe===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Xe=n&&n[1]||"",Nt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Xe+t+Nt}var te=!1;function re(t,n){if(!t||te)return"";te=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(zt){var q=zt}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(zt){q=zt}vt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(zt){q=zt}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(zt){if(zt&&q&&typeof zt.stack=="string")return[zt.stack,q.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),g=c[0],b=c[1];if(g&&b){var I=g.split(`
`),Q=b.split(`
`);for(l=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;l<Q.length&&!Q[l].includes("DetermineComponentFrameRoot");)l++;if(s===I.length||l===Q.length)for(s=I.length-1,l=Q.length-1;1<=s&&0<=l&&I[s]!==Q[l];)l--;for(;1<=s&&0<=l;s--,l--)if(I[s]!==Q[l]){if(s!==1||l!==1)do if(s--,l--,0>l||I[s]!==Q[l]){var ot=`
`+I[s].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=s&&0<=l);break}}}finally{te=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?ke(a):""}function L(t,n){switch(t.tag){case 26:case 27:case 5:return ke(t.type);case 16:return ke("Lazy");case 13:return t.child!==n&&n!==null?ke("Suspense Fallback"):ke("Suspense");case 19:return ke("SuspenseList");case 0:case 15:return re(t.type,!1);case 11:return re(t.type.render,!1);case 1:return re(t.type,!0);case 31:return ke("Activity");case 30:return ke("ViewTransition");default:return""}}function A(t){try{var n="",a=null;do n+=L(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var tt=Object.prototype.hasOwnProperty,Et=o.unstable_scheduleCallback,_t=o.unstable_cancelCallback,Ct=o.unstable_shouldYield,Lt=o.unstable_requestPaint,ft=o.unstable_now,pt=o.unstable_getCurrentPriorityLevel,wt=o.unstable_ImmediatePriority,qt=o.unstable_UserBlockingPriority,z=o.unstable_NormalPriority,ht=o.unstable_LowPriority,Tt=o.unstable_IdlePriority,bt=o.log,Pt=o.unstable_setDisableYieldValue,Ot=null,Zt=null;function St(t){if(typeof bt=="function"&&Pt(t),Zt&&typeof Zt.setStrictMode=="function")try{Zt.setStrictMode(Ot,t)}catch{}}var jt=Math.clz32?Math.clz32:de,Kt=Math.log,Bt=Math.LN2;function de(t){return t>>>=0,t===0?32:31-(Kt(t)/Bt|0)|0}var Je=256,zn=262144,xr=4194304;function Ri(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ns(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var b=s&134217727;return b!==0?(s=b&~c,s!==0?l=Ri(s):(g&=b,g!==0?l=Ri(g):a||(a=b&~t,a!==0&&(l=Ri(a))))):(b=s&~c,b!==0?l=Ri(b):g!==0?l=Ri(g):a||(a=s&~t,a!==0&&(l=Ri(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Pa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function go(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-jt(a),l=1<<s;n|=t[s],a&=~l}return n}function sa(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function is(){var t=xr;return xr<<=1,(xr&62914560)===0&&(xr=4194304),t}function as(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ia(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function rs(t,n,a,s,l,c){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,I=t.expirationTimes,Q=t.hiddenUpdates;for(a=g&~a;0<a;){var ot=31-jt(a),vt=1<<ot;b[ot]=0,I[ot]=-1;var q=Q[ot];if(q!==null)for(Q[ot]=null,ot=0;ot<q.length;ot++){var at=q[ot];at!==null&&(at.lane&=-536870913)}a&=~vt}s!==0&&_o(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~n))}function _o(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-jt(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function vo(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-jt(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function za(t,n){var a=n&-n;return a=(a&42)!==0?1:So(a),(a&(t.suspendedLanes|n))!==0?0:a}function So(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ss(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function xo(){var t=Gt.p;return t!==0?t:(t=window.event,t===void 0?32:F_(t.type))}function El(t,n){var a=Gt.p;try{return Gt.p=t,n()}finally{Gt.p=a}}var Ci=Math.random().toString(36).slice(2),Sn="__reactFiber$"+Ci,wn="__reactProps$"+Ci,R="__reactContainer$"+Ci,V="__reactEvents$"+Ci,ut="__reactListeners$"+Ci,et="__reactHandles$"+Ci,rt="__reactResources$"+Ci,Rt="__reactMarker$"+Ci,Xt="__reactLoad$"+Ci;function Dt(t){delete t[Sn],delete t[wn],delete t[ut],delete t[et]}function It(t){var n;if(n=t[Sn])return n;for(var a=t.parentNode;a;){if(n=a[R]||a[Sn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=v_(t);t!==null;){if(a=t[Sn])return a;t=v_(t)}return n}t=a,a=t.parentNode}return null}function Qt(t){if(t=t[Sn]||t[R]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function $t(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ue(t){var n=t[rt];return n||(n=t[rt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ft(t){t[Rt]=!0}function me(t){t[Xt]=void 0}var je=new Set,Fe={};function Te(t,n){nn(t,n),nn(t+"Capture",n)}function nn(t,n){for(Fe[t]=n,t=0;t<n.length;t++)je.add(n[t])}var Wt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),En={},Re={};function oa(t){return tt.call(Re,t)?!0:tt.call(En,t)?!1:Wt.test(t)?Re[t]=!0:(En[t]=!0,!1)}var se=!1;function Mr(){var t=se;return se=!1,t}function ei(t,n,a){if(oa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function hi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ce(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function De(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Kn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function We(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){a=""+g,c.call(this,g)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function an(t){if(!t._valueTracker){var n=Kn(t)?"checked":"value";t._valueTracker=We(t,n,""+t[n])}}function ni(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Kn(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var Tl=/[\n"\\]/g;function pi(t){return t.replace(Tl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ic(t,n,a,s,l,c,g,b){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+De(n)):t.value!==""+De(n)&&(t.value=""+De(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?zc(t,De(t.value)):zc(t,De(n)):a!=null?zc(t,De(a)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+De(b):t.removeAttribute("name")}function Xp(t,n,a,s,l,c,g,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){an(t);return}a=a!=null?""+De(a):"",n=n!=null?""+De(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=b?t.checked:!!s,t.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),an(t)}function zc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function os(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+De(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function kp(t,n,a){if(n!=null&&(n=""+De(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+De(a):""}function qp(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(ee(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=De(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),an(t)}function ls(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var WS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Wp(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||WS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Yp(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",se=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(Wp(t,l,s),se=!0)}else for(var c in n)n.hasOwnProperty(c)&&Wp(t,c,n[c])}function Fc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var YS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ZS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function bl(t){return ZS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Vi(){}var Bc=null;function Hc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var us=null,cs=null;function Zp(t){var n=Qt(t);if(n&&(t=n.stateNode)){var a=t[wn]||null;t:switch(t=n.stateNode,n.type){case"input":if(Ic(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[wn]||null;if(!l)throw Error(r(90));Ic(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&ni(s)}break t;case"textarea":kp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&os(t,!!a.multiple,n,!1)}}}var Gc=!1;function Kp(t,n,a){if(Gc)return t(n,a);Gc=!0;try{var s=t(n);return s}finally{if(Gc=!1,(us!==null||cs!==null)&&(bu(),us&&(n=us,t=cs,cs=us=null,Zp(n),t)))for(n=0;n<t.length;n++)Zp(t[n])}}function Mo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[wn]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var la=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Vc=!1;if(la)try{var yo={};Object.defineProperty(yo,"passive",{get:function(){Vc=!0}}),window.addEventListener("test",yo,yo),window.removeEventListener("test",yo,yo)}catch{Vc=!1}var Fa=null,Xc=null,Al=null;function Qp(){if(Al)return Al;var t,n=Xc,a=n.length,s,l="value"in Fa?Fa.value:Fa.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var g=a-t;for(s=1;s<=g&&n[a-s]===l[c-s];s++);return Al=l.slice(t,1<s?1-s:void 0)}function Rl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Cl(){return!0}function Jp(){return!1}function Gn(t){function n(a,s,l,c,g){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Cl:Jp,this.isPropagationStopped=Jp,this}return x(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Cl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Cl)},persist:function(){},isPersistent:Cl}),n}var Ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wl=Gn(Ba),Eo=x({},Ba,{view:0,detail:0}),KS=Gn(Eo),kc,qc,To,Dl=x({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==To&&(To&&t.type==="mousemove"?(kc=t.screenX-To.screenX,qc=t.screenY-To.screenY):qc=kc=0,To=t),kc)},movementY:function(t){return"movementY"in t?t.movementY:qc}}),jp=Gn(Dl),QS=x({},Dl,{dataTransfer:0}),JS=Gn(QS),jS=x({},Eo,{relatedTarget:0}),Wc=Gn(jS),$S=x({},Ba,{animationName:0,elapsedTime:0,pseudoElement:0}),tx=Gn($S),ex=x({},Ba,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),nx=Gn(ex),ix=x({},Ba,{data:0}),$p=Gn(ix),ax={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},rx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},sx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ox(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=sx[t])?!!n[t]:!1}function Yc(){return ox}var lx=x({},Eo,{key:function(t){if(t.key){var n=ax[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Rl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?rx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yc,charCode:function(t){return t.type==="keypress"?Rl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Rl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ux=Gn(lx),cx=x({},Dl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),tm=Gn(cx),fx=x({},Ba,{submitter:0}),dx=Gn(fx),hx=x({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yc}),px=Gn(hx),mx=x({},Ba,{propertyName:0,elapsedTime:0,pseudoElement:0}),gx=Gn(mx),_x=x({},Dl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),vx=Gn(_x),Sx=x({},Ba,{newState:0,oldState:0,source:0}),xx=Gn(Sx),Mx=[9,13,27,32],Zc=la&&"CompositionEvent"in window,bo=null;la&&"documentMode"in document&&(bo=document.documentMode);var yx=la&&"TextEvent"in window&&!bo,em=la&&(!Zc||bo&&8<bo&&11>=bo),nm=" ",im=!1;function am(t,n){switch(t){case"keyup":return Mx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var fs=!1;function Ex(t,n){switch(t){case"compositionend":return rm(n);case"keypress":return n.which!==32?null:(im=!0,nm);case"textInput":return t=n.data,t===nm&&im?null:t;default:return null}}function Tx(t,n){if(fs)return t==="compositionend"||!Zc&&am(t,n)?(t=Qp(),Al=Xc=Fa=null,fs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return em&&n.locale!=="ko"?null:n.data;default:return null}}var bx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!bx[t.type]:n==="textarea"}function om(t,n,a,s){us?cs?cs.push(s):cs=[s]:us=s,n=Nu(n,"onChange"),0<n.length&&(a=new wl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Ao=null,Ro=null;function Ax(t){Z0(t,0)}function Nl(t){var n=$t(t);if(ni(n))return t}function lm(t,n){if(t==="change")return n}var um=!1;if(la){var Kc;if(la){var Qc="oninput"in document;if(!Qc){var cm=document.createElement("div");cm.setAttribute("oninput","return;"),Qc=typeof cm.oninput=="function"}Kc=Qc}else Kc=!1;um=Kc&&(!document.documentMode||9<document.documentMode)}function fm(){Ao&&(Ao.detachEvent("onpropertychange",dm),Ro=Ao=null)}function dm(t){if(t.propertyName==="value"&&Nl(Ro)){var n=[];om(n,Ro,t,Hc(t)),Kp(Ax,n)}}function Rx(t,n,a){t==="focusin"?(fm(),Ao=n,Ro=a,Ao.attachEvent("onpropertychange",dm)):t==="focusout"&&fm()}function Cx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Nl(Ro)}function wx(t,n){if(t==="click")return Nl(n)}function Dx(t,n){if(t==="input"||t==="change")return Nl(n)}function Nx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:Nx;function Co(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!tt.call(n,l)||!ii(t[l],n[l]))return!1}return!0}function Jc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function hm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function pm(t,n){var a=hm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=hm(a)}}function mm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?mm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function gm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Jc(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Jc(t.document)}return n}function jc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Ux=la&&"documentMode"in document&&11>=document.documentMode,ds=null,$c=null,wo=null,tf=!1;function _m(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;tf||ds==null||ds!==Jc(s)||(s=ds,"selectionStart"in s&&jc(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),wo&&Co(wo,s)||(wo=s,s=Nu($c,"onSelect"),0<s.length&&(n=new wl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=ds)))}function yr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var hs={animationend:yr("Animation","AnimationEnd"),animationiteration:yr("Animation","AnimationIteration"),animationstart:yr("Animation","AnimationStart"),transitionrun:yr("Transition","TransitionRun"),transitionstart:yr("Transition","TransitionStart"),transitioncancel:yr("Transition","TransitionCancel"),transitionend:yr("Transition","TransitionEnd")},ef={},vm={};la&&(vm=document.createElement("div").style,"AnimationEvent"in window||(delete hs.animationend.animation,delete hs.animationiteration.animation,delete hs.animationstart.animation),"TransitionEvent"in window||delete hs.transitionend.transition);function Er(t){if(ef[t])return ef[t];if(!hs[t])return t;var n=hs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in vm)return ef[t]=n[a];return t}var Sm=Er("animationend"),xm=Er("animationiteration"),Mm=Er("animationstart"),Lx=Er("transitionrun"),Ox=Er("transitionstart"),Px=Er("transitioncancel"),ym=Er("transitionend"),Em=new Map,nf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nf.push("scrollEnd");function wi(t,n){Em.set(t,n),Te(n,[t])}var Ix=0;function ua(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Li.identifierPrefix;var a=Ix++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Tm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ls;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function ca(t,n){return t=Tm(t),n=Tm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Ul=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],ps=0,af=0;function Ll(){for(var t=ps,n=af=ps=0;n<t;){var a=mi[n];mi[n++]=null;var s=mi[n];mi[n++]=null;var l=mi[n];mi[n++]=null;var c=mi[n];if(mi[n++]=null,s!==null&&l!==null){var g=s.pending;g===null?l.next=l:(l.next=g.next,g.next=l),s.pending=l}c!==0&&bm(a,l,c)}}function Ol(t,n,a,s){mi[ps++]=t,mi[ps++]=n,mi[ps++]=a,mi[ps++]=s,af|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function rf(t,n,a,s){return Ol(t,n,a,s),Pl(t)}function Tr(t,n){return Ol(t,null,null,n),Pl(t)}function bm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-jt(a),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),c):null}function Pl(t){if(50<Jo)throw Jo=0,Tu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ms={};function zx(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(t,n,a,s){return new zx(t,n,a,s)}function sf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function fa(t,n){var a=t.alternate;return a===null?(a=Qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Am(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Il(t,n,a,s,l,c){var g=0;if(s=t,typeof s=="function")sf(s)&&(g=1);else if(typeof s=="string")g=fy(t,a,on.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case At:return t=Qn(31,a,n,l),t.elementType=At,t.lanes=c,t;case Z:return br(a.children,l,c,n);case st:g=8,l|=24;break;case k:return t=Qn(12,a,n,l|2),t.elementType=k,t.lanes=c,t;case G:return t=Qn(13,a,n,l),t.elementType=G,t.lanes=c,t;case nt:return t=Qn(19,a,n,l),t.elementType=nt,t.lanes=c,t;case Ut:case C:return t=l|32,t=Qn(30,a,n,t),t.elementType=C,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case $:g=10;break t;case lt:g=9;break t;case W:g=11;break t;case it:g=14;break t;case ct:g=16,s=null;break t}g=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Qn(g,a,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function br(t,n,a,s){return t=Qn(7,t,s,n),t.lanes=a,t}function of(t,n,a){return t=Qn(6,t,null,n),t.lanes=a,t}function Rm(t){var n=Qn(18,null,null,0);return n.stateNode=t,n}function lf(t,n,a){return n=Qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Cm=new WeakMap;function gi(t,n){if(typeof t=="object"&&t!==null){var a=Cm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:A(n)},Cm.set(t,n),n)}return{value:t,source:n,stack:A(n)}}var gs=[],_s=0,zl=null,Do=0,_i=[],vi=0,Ha=null,Xi=1,ki="";function da(t,n){gs[_s++]=Do,gs[_s++]=zl,zl=t,Do=n}function wm(t,n,a){_i[vi++]=Xi,_i[vi++]=ki,_i[vi++]=Ha,Ha=t;var s=Xi;t=ki;var l=32-jt(s)-1;s&=~(1<<l),a+=1;var c=32-jt(n)+l;if(30<c){var g=l-l%5;c=(s&(1<<g)-1).toString(32),s>>=g,l-=g,Xi=1<<32-jt(n)+l|a<<l|s,ki=c+t}else Xi=1<<c|a<<l|s,ki=t}function Fl(t){t.return!==null&&(da(t,1),wm(t,1,0))}function uf(t){for(;t===zl;)zl=gs[--_s],gs[_s]=null,Do=gs[--_s],gs[_s]=null;for(;t===Ha;)Ha=_i[--vi],_i[vi]=null,ki=_i[--vi],_i[vi]=null,Xi=_i[--vi],_i[vi]=null}function Dm(t,n){_i[vi++]=Xi,_i[vi++]=ki,_i[vi++]=Ha,Xi=n.id,ki=n.overflow,Ha=t}var Tn=null,Ze=null,ve=!1,Ga=null,Si=!1,cf=Error(r(519));function Va(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw No(gi(n,t)),cf}function Nm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Sn]=t,n[wn]=s,a){case"dialog":xe("cancel",n),xe("close",n);break;case"iframe":case"object":case"embed":xe("load",n);break;case"video":case"audio":for(a=0;a<$o.length;a++)xe($o[a],n);break;case"source":xe("error",n);break;case"img":case"image":case"link":xe("error",n),xe("load",n);break;case"details":xe("toggle",n);break;case"input":xe("invalid",n),Xp(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":xe("invalid",n);break;case"textarea":xe("invalid",n),qp(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||j0(n.textContent,a)?(s.popover!=null&&(xe("beforetoggle",n),xe("toggle",n)),s.onScroll!=null&&xe("scroll",n),s.onScrollEnd!=null&&xe("scrollend",n),s.onClick!=null&&(n.onclick=Vi),n=!0):n=!1,n||Va(t,!0)}function Bl(t){for(Tn=t.return;Tn;)switch(Tn.tag){case 5:case 31:case 13:Si=!1;return;case 27:case 3:Si=!0;return;default:Tn=Tn.return}}function vs(t){if(t!==Tn)return!1;if(!ve)return Bl(t),ve=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Hd(t.type,t.memoizedProps)),a=!a),a&&Ze&&Va(t),Bl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ze=__(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ze=__(t)}else n===27?(n=Ze,ar(t.type)?(t=Kd,Kd=null,Ze=t):Ze=n):Ze=Tn?Mi(t.stateNode.nextSibling):null;return!0}function Ar(){Ze=Tn=null,ve=!1}function ff(){var t=Ga;return t!==null&&($n===null?$n=t:$n.push.apply($n,t),Ga=null),t}function No(t){Ga===null?Ga=[t]:Ga.push(t)}var df=we(null),Rr=null,ha=null;function Xa(t,n,a){ne(df,n._currentValue),n._currentValue=a}function pa(t){t._currentValue=df.current,Oe(df)}function Hl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function hf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=l;for(var I=0;I<n.length;I++)if(b.context===n[I]){c.lanes|=a,b=c.alternate,b!==null&&(b.lanes|=a),Hl(c.return,a,t),s||(g=null);break t}c=b.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(r(341));g.lanes|=a,c=g.alternate,c!==null&&(c.lanes|=a),Hl(g,a,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,g=l.alternate,g!==null&&(g.lanes|=a),Hl(l.return,a,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Cr(t,n,a,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var b=l.type;ii(l.pendingProps.value,g.value)||(t!==null?t.push(b):t=[b])}}else if(l===Rn.current){if(g=l.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Xs):t=[Xs])}l=l.return}return t!==null&&hf(n,t,a,s),n.flags|=262144,t!==null}function Gl(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function wr(t){Rr=t,ha=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Dn(t){return Um(Rr,t)}function Vl(t,n){return Rr===null&&wr(t),Um(t,n)}function Um(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ha===null){if(t===null)throw Error(r(308));ha=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ha=ha.next=n;return a}var Fx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Bx=o.unstable_scheduleCallback,Hx=o.unstable_NormalPriority,pn={$$typeof:$,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pf(){return{controller:new Fx,data:new Map,refCount:0}}function Uo(t){t.refCount--,t.refCount===0&&Bx(Hx,function(){t.controller.abort()})}function Lm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Lo=null;function Gx(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Oo=null,mf=0,Dr=0,Ss=null;function Vx(t,n){if(Oo===null){var a=Oo=[];mf=0,Dr=Nd(),Ss={status:"pending",value:void 0,then:function(s){a.push(s)}}}return mf++,n.then(Om,Om),n}function Om(){if(--mf===0&&(Lo=null,Oo!==null)){Ss!==null&&(Ss.status="fulfilled");var t=Oo;Oo=null,Dr=0,Ss=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Xx(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var Pm=xt.S;xt.S=function(t,n){if(R0=ft(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Vx(t,n),Lo!==null)for(var a=zs;a!==null;)Lm(a,Lo),a=a.next;if(a=t.types,a!==null){for(var s=zs;s!==null;)Lm(s,a),s=s.next;if(Dr!==0){s=Lo,s===null&&(s=Lo=[]);for(var l=0;l<a.length;l++){var c=a[l];s.indexOf(c)===-1&&s.push(c)}}}Pm!==null&&Pm(t,n)};var Nr=we(null);function gf(){var t=Nr.current;return t!==null?t:Ye.pooledCache}function Xl(t,n){n===null?ne(Nr,Nr.current):ne(Nr,n.pool)}function Im(){var t=gf();return t===null?null:{parent:pn._currentValue,pool:t}}var xs=Error(r(460)),_f=Error(r(474)),kl=Error(r(542)),ql={then:function(){}};function zm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Fm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Vi,Vi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Hm(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Vi,Vi);else{if(t=Ye,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Hm(t),t}throw Lr=n,xs}}function Ur(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Lr=a,xs):a}}var Lr=null;function Bm(){if(Lr===null)throw Error(r(459));var t=Lr;return Lr=null,t}function Hm(t){if(t===xs||t===kl)throw Error(r(483))}var Ms=null,Po=0;function Wl(t){var n=Po;return Po+=1,Ms===null&&(Ms=[]),Fm(Ms,t,n)}function ka(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Yl(t,n){throw n.$$typeof===w?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Gm(t){function n(K,H){if(t){var j=K.deletions;j===null?(K.deletions=[H],K.flags|=16):j.push(H)}}function a(K,H){if(!t)return null;for(;H!==null;)n(K,H),H=H.sibling;return null}function s(K){for(var H=new Map;K!==null;)K.key===null?H.set(K.index,K):H.set(K.key,K),K=K.sibling;return H}function l(K,H){return K=fa(K,H),K.index=0,K.sibling=null,K}function c(K,H,j){return K.index=j,t?(j=K.alternate,j!==null?(j=j.index,j<H?(K.flags|=2,H):j):(K.flags|=134217730,H)):(K.flags|=1048576,H)}function g(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function b(K,H,j,gt){return H===null||H.tag!==6?(H=of(j,K.mode,gt),H.return=K,H):(H=l(H,j),H.return=K,H)}function I(K,H,j,gt){var kt=j.type;return kt===Z?(K=ot(K,H,j.props.children,gt,j.key),ka(K,j),K):H!==null&&(H.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===ct&&Ur(kt)===H.type)?(H=l(H,j.props),ka(H,j),H.return=K,H):(H=Il(j.type,j.key,j.props,null,K.mode,gt),ka(H,j),H.return=K,H)}function Q(K,H,j,gt){return H===null||H.tag!==4||H.stateNode.containerInfo!==j.containerInfo||H.stateNode.implementation!==j.implementation?(H=lf(j,K.mode,gt),H.return=K,H):(H=l(H,j.children||[]),H.return=K,H)}function ot(K,H,j,gt,kt){return H===null||H.tag!==7?(H=br(j,K.mode,gt,kt),H.return=K,H):(H=l(H,j),H.return=K,H)}function vt(K,H,j){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=of(""+H,K.mode,j),H.return=K,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case Y:return j=Il(H.type,H.key,H.props,null,K.mode,j),ka(j,H),j.return=K,j;case B:return H=lf(H,K.mode,j),H.return=K,H;case ct:return H=Ur(H),vt(K,H,j)}if(ee(H)||yt(H))return H=br(H,K.mode,j,null),H.return=K,H;if(typeof H.then=="function")return vt(K,Wl(H),j);if(H.$$typeof===$)return vt(K,Vl(K,H),j);Yl(K,H)}return null}function q(K,H,j,gt){var kt=H!==null?H.key:null;if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return kt!==null?null:b(K,H,""+j,gt);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case Y:return j.key===kt?I(K,H,j,gt):null;case B:return j.key===kt?Q(K,H,j,gt):null;case ct:return j=Ur(j),q(K,H,j,gt)}if(ee(j)||yt(j))return kt!==null?null:ot(K,H,j,gt,null);if(typeof j.then=="function")return q(K,H,Wl(j),gt);if(j.$$typeof===$)return q(K,H,Vl(K,j),gt);Yl(K,j)}return null}function at(K,H,j,gt,kt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return K=K.get(j)||null,b(H,K,""+gt,kt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case Y:return K=K.get(gt.key===null?j:gt.key)||null,I(H,K,gt,kt);case B:return K=K.get(gt.key===null?j:gt.key)||null,Q(H,K,gt,kt);case ct:return gt=Ur(gt),at(K,H,j,gt,kt)}if(ee(gt)||yt(gt))return K=K.get(j)||null,ot(H,K,gt,kt,null);if(typeof gt.then=="function")return at(K,H,j,Wl(gt),kt);if(gt.$$typeof===$)return at(K,H,j,Vl(H,gt),kt);Yl(H,gt)}return null}function zt(K,H,j,gt){for(var kt=null,ye=null,Jt=H,ae=H=0,_n=null;Jt!==null&&ae<j.length;ae++){Jt.index>ae?(_n=Jt,Jt=null):_n=Jt.sibling;var Ce=q(K,Jt,j[ae],gt);if(Ce===null){Jt===null&&(Jt=_n);break}t&&Jt&&Ce.alternate===null&&n(K,Jt),H=c(Ce,H,ae),ye===null?kt=Ce:ye.sibling=Ce,ye=Ce,Jt=_n}if(ae===j.length)return a(K,Jt),ve&&da(K,ae),kt;if(Jt===null){for(;ae<j.length;ae++)Jt=vt(K,j[ae],gt),Jt!==null&&(H=c(Jt,H,ae),ye===null?kt=Jt:ye.sibling=Jt,ye=Jt);return ve&&da(K,ae),kt}for(Jt=s(Jt);ae<j.length;ae++)_n=at(Jt,K,ae,j[ae],gt),_n!==null&&(t&&(Ce=_n.alternate,Ce!==null&&Jt.delete(Ce.key===null?ae:Ce.key)),H=c(_n,H,ae),ye===null?kt=_n:ye.sibling=_n,ye=_n);return t&&Jt.forEach(function(ur){return n(K,ur)}),ve&&da(K,ae),kt}function Yt(K,H,j,gt){if(j==null)throw Error(r(151));for(var kt=null,ye=null,Jt=H,ae=H=0,_n=null,Ce=j.next();Jt!==null&&!Ce.done;ae++,Ce=j.next()){Jt.index>ae?(_n=Jt,Jt=null):_n=Jt.sibling;var ur=q(K,Jt,Ce.value,gt);if(ur===null){Jt===null&&(Jt=_n);break}t&&Jt&&ur.alternate===null&&n(K,Jt),H=c(ur,H,ae),ye===null?kt=ur:ye.sibling=ur,ye=ur,Jt=_n}if(Ce.done)return a(K,Jt),ve&&da(K,ae),kt;if(Jt===null){for(;!Ce.done;ae++,Ce=j.next())Ce=vt(K,Ce.value,gt),Ce!==null&&(H=c(Ce,H,ae),ye===null?kt=Ce:ye.sibling=Ce,ye=Ce);return ve&&da(K,ae),kt}for(Jt=s(Jt);!Ce.done;ae++,Ce=j.next())Ce=at(Jt,K,ae,Ce.value,gt),Ce!==null&&(t&&(_n=Ce.alternate,_n!==null&&Jt.delete(_n.key===null?ae:_n.key)),H=c(Ce,H,ae),ye===null?kt=Ce:ye.sibling=Ce,ye=Ce);return t&&Jt.forEach(function(Ey){return n(K,Ey)}),ve&&da(K,ae),kt}function pe(K,H,j,gt){if(typeof j=="object"&&j!==null&&j.type===Z&&j.key===null&&j.props.ref===void 0&&(j=j.props.children),typeof j=="object"&&j!==null){switch(j.$$typeof){case Y:t:{for(var kt=j.key;H!==null;){if(H.key===kt){if(kt=j.type,kt===Z){if(H.tag===7){a(K,H.sibling),gt=l(H,j.props.children),ka(gt,j),gt.return=K,K=gt;break t}}else if(H.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===ct&&Ur(kt)===H.type){a(K,H.sibling),gt=l(H,j.props),ka(gt,j),gt.return=K,K=gt;break t}a(K,H);break}else n(K,H);H=H.sibling}j.type===Z?(gt=br(j.props.children,K.mode,gt,j.key),ka(gt,j),gt.return=K,K=gt):(gt=Il(j.type,j.key,j.props,null,K.mode,gt),ka(gt,j),gt.return=K,K=gt)}return g(K);case B:t:{for(kt=j.key;H!==null;){if(H.key===kt)if(H.tag===4&&H.stateNode.containerInfo===j.containerInfo&&H.stateNode.implementation===j.implementation){a(K,H.sibling),gt=l(H,j.children||[]),gt.return=K,K=gt;break t}else{a(K,H);break}else n(K,H);H=H.sibling}gt=lf(j,K.mode,gt),gt.return=K,K=gt}return g(K);case ct:return j=Ur(j),pe(K,H,j,gt)}if(ee(j))return zt(K,H,j,gt);if(yt(j)){if(kt=yt(j),typeof kt!="function")throw Error(r(150));return j=kt.call(j),Yt(K,H,j,gt)}if(typeof j.then=="function")return pe(K,H,Wl(j),gt);if(j.$$typeof===$)return pe(K,H,Vl(K,j),gt);Yl(K,j)}return typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint"?(j=""+j,H!==null&&H.tag===6?(a(K,H.sibling),gt=l(H,j),gt.return=K,K=gt):(a(K,H),gt=of(j,K.mode,gt),gt.return=K,K=gt),g(K)):a(K,H)}return function(K,H,j,gt){try{Po=0;var kt=pe(K,H,j,gt);return Ms=null,kt}catch(Jt){if(Jt===xs||Jt===kl)throw Jt;var ye=Qn(29,Jt,null,K.mode);return ye.lanes=gt,ye.return=K,ye}finally{}}}var Or=Gm(!0),Vm=Gm(!1),qa=!1;function vf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Sf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Wa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ya(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Ue&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Pl(t),bm(t,null,a),n}return Ol(t,s,n,a),Pl(t)}function Io(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,vo(t,a)}}function xf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Mf=!1;function zo(){if(Mf){var t=Ss;if(t!==null)throw t}}function Fo(t,n,a,s){Mf=!1;var l=t.updateQueue;qa=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var I=b,Q=I.next;I.next=null,g===null?c=Q:g.next=Q,g=I;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,b=ot.lastBaseUpdate,b!==g&&(b===null?ot.firstBaseUpdate=Q:b.next=Q,ot.lastBaseUpdate=I))}if(c!==null){var vt=l.baseState;g=0,ot=Q=I=null,b=c;do{var q=b.lane&-536870913,at=q!==b.lane;if(at?(Me&q)===q:(s&q)===q){q!==0&&q===Dr&&(Mf=!0),ot!==null&&(ot=ot.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var zt=t,Yt=b;q=n;var pe=a;switch(Yt.tag){case 1:if(zt=Yt.payload,typeof zt=="function"){vt=zt.call(pe,vt,q);break t}vt=zt;break t;case 3:zt.flags=zt.flags&-65537|128;case 0:if(zt=Yt.payload,q=typeof zt=="function"?zt.call(pe,vt,q):zt,q==null)break t;vt=x({},vt,q);break t;case 2:qa=!0}}q=b.callback,q!==null&&(t.flags|=64,at&&(t.flags|=8192),at=l.callbacks,at===null?l.callbacks=[q]:at.push(q))}else at={lane:q,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ot===null?(Q=ot=at,I=vt):ot=ot.next=at,g|=q;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;at=b,b=at.next,at.next=null,l.lastBaseUpdate=at,l.shared.pending=null}}while(!0);ot===null&&(I=vt),l.baseState=I,l.firstBaseUpdate=Q,l.lastBaseUpdate=ot,c===null&&(l.shared.lanes=0),tr|=g,t.lanes=g,t.memoizedState=vt}}function Xm(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function km(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Xm(a[t],n)}var Za=we(null),Zl=we(0);function qm(t,n){t=Sa,ne(Zl,t),ne(Za,n),Sa=t|n.baseLanes}function yf(){ne(Zl,Sa),ne(Za,Za.current)}function Ef(){Sa=Zl.current,Oe(Za),Oe(Zl)}var Nn=we(null),Fn=null;function Ka(t){var n=t.alternate;ne(Un,Un.current&1),ne(Nn,t),Fn===null&&(n===null||Za.current!==null||n.memoizedState!==null)&&(Fn=t)}function Tf(t){ne(Un,Un.current),ne(Nn,t),Fn===null&&(Fn=t)}function Wm(t){t.tag===22?(ne(Un,Un.current),ne(Nn,t),Fn===null&&(Fn=t)):Qa()}function Qa(){ne(Un,Un.current),ne(Nn,Nn.current)}function ai(t){Oe(Nn),Fn===t&&(Fn=null),Oe(Un)}var Un=we(0);function Bo(t,n){ne(Nn,Nn.current),ne(Un,n)}function bf(t){Oe(Un),Oe(Nn),Fn===t&&(Fn=null)}function Kl(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Yd(a)||Zd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ma=0,he=null,qe=null,mn=null,Ql=!1,ys=!1,Pr=!1,Jl=0,Ho=0,Es=null,kx=0;function un(){throw Error(r(321))}function Af(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Rf(t,n,a,s,l,c){return ma=c,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,xt.H=t===null||t.memoizedState===null?wg:Dg,Pr=!1,c=a(s,l),Pr=!1,ys&&(c=Zm(n,a,s,l)),Ym(t),c}function Ym(t){xt.H=au;var n=qe!==null&&qe.next!==null;if(ma=0,mn=qe=he=null,Ql=!1,Ho=0,Es=null,n)throw Error(r(300));t===null||gn||(t=t.dependencies,t!==null&&Gl(t)&&(gn=!0))}function Zm(t,n,a,s){he=t;var l=0;do{if(ys&&(Es=null),Ho=0,ys=!1,25<=l)throw Error(r(301));if(l+=1,mn=qe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}xt.H=jx,c=n(a,s)}while(ys);return c}function qx(){var t=xt.H,n=t.useState()[0];return n=typeof n.then=="function"?Go(n):n,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(he.flags|=1024),n}function Cf(){var t=Jl!==0;return Jl=0,t}function wf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Df(t){if(Ql){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ql=!1}ma=0,mn=qe=he=null,ys=!1,Ho=Jl=0,Es=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?he.memoizedState=mn=t:mn=mn.next=t,mn}function dn(){if(qe===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var n=mn===null?he.memoizedState:mn.next;if(n!==null)mn=n,qe=t;else{if(t===null)throw he.alternate===null?Error(r(467)):Error(r(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},mn===null?he.memoizedState=mn=t:mn=mn.next=t}return mn}function jl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Go(t){var n=Ho;return Ho+=1,Es===null&&(Es=[]),t=Fm(Es,t,n),n=he,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,xt.H=n===null||n.memoizedState===null?wg:Dg),t}function $l(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Go(t);if(t.$$typeof===J)return;if(t.$$typeof===$)return Dn(t)}throw Error(r(438,String(t)))}function Nf(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=he.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=jl(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=ie;return n.index++,a}function ga(t,n){return typeof n=="function"?n(t):n}function tu(t){var n=dn();return Uf(n,qe,t)}function Uf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var b=g=null,I=null,Q=n,ot=!1;do{var vt=Q.lane&-536870913;if(vt!==Q.lane?(Me&vt)===vt:(ma&vt)===vt){var q=Q.revertLane;if(q===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),vt===Dr&&(ot=!0);else if((ma&q)===q){Q=Q.next,q===Dr&&(ot=!0);continue}else vt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(b=I=vt,g=c):I=I.next=vt,he.lanes|=q,tr|=q;vt=Q.action,Pr&&a(c,vt),c=Q.hasEagerState?Q.eagerState:a(c,vt)}else q={lane:vt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(b=I=q,g=c):I=I.next=q,he.lanes|=vt,tr|=vt;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?g=c:I.next=b,!ii(c,t.memoizedState)&&(gn=!0,ot&&(a=Ss,a!==null)))throw a;t.memoizedState=c,t.baseState=g,t.baseQueue=I,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Lf(t){var n=dn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);ii(c,n.memoizedState)||(gn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function Km(t,n,a){var s=he,l=dn(),c=ve;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!ii((qe||l).memoizedState,a);if(g&&(l.memoizedState=a,gn=!0),l=l.queue,If(jm.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||g||mn!==null&&(mn.memoizedState.tag&1)!==0,Ts(t?9:8,{destroy:void 0},Jm.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Ye===null)throw Error(r(349));c||(ma&127)!==0||Qm(s,n,a)}return a}function Qm(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=jl(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Jm(t,n,a,s){n.value=a,n.getSnapshot=s,$m(n)&&tg(t)}function jm(t,n,a){return a(function(){$m(n)&&tg(t)})}function $m(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function tg(t){var n=Tr(t,2);n!==null&&ti(n,t,2)}function Of(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),Pr){St(!0);try{a()}finally{St(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:t},n}function eg(t,n,a,s){return t.baseState=a,Uf(t,qe,typeof s=="function"?s:ga)}function Wx(t,n,a,s,l){if(iu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};xt.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,ng(n,c)):(c.next=a.next,n.pending=a.next=c)}}function ng(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=xt.T,g={};g.types=c!==null?c.types:null,xt.T=g;try{var b=a(l,s),I=xt.S;I!==null&&I(g,b),ig(t,n,b)}catch(Q){Pf(t,n,Q)}finally{c!==null&&g.types!==null&&(c.types=g.types),xt.T=c}}else try{c=a(l,s),ig(t,n,c)}catch(Q){Pf(t,n,Q)}}function ig(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){ag(t,n,s)},function(s){return Pf(t,n,s)}):ag(t,n,a)}function ag(t,n,a){n.status="fulfilled",n.value=a,rg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,ng(t,a)))}function Pf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,rg(n),n=n.next;while(n!==s)}t.action=null}function rg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function sg(t,n){return n}function og(t,n){if(ve){var a=Ye.formState;if(a!==null){t:{var s=he;if(ve){if(Ze){e:{for(var l=Ze,c=Si;l.nodeType!==8;){if(!c){l=null;break e}if(l=Mi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ze=Mi(l.nextSibling),s=l.data==="F!";break t}}Va(s)}s=!1}s&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sg,lastRenderedState:n},a.queue=s,a=Ag.bind(null,he,s),s.dispatch=a,s=Of(!1),c=Gf.bind(null,he,!1,s.queue),s=Vn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=Wx.bind(null,he,l,c,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function lg(t){var n=dn();return ug(n,qe,t)}function ug(t,n,a){if(n=Uf(t,n,sg)[0],t=tu(ga)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Go(n)}catch(g){throw g===xs?kl:g}else s=n;n=dn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(he.flags|=2048,Ts(9,{destroy:void 0},Yx.bind(null,l,a),null)),[s,c,t]}function Yx(t,n){t.action=n}function cg(t){var n=dn(),a=qe;if(a!==null)return ug(n,a,t);dn(),n=n.memoizedState,a=dn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Ts(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=he.updateQueue,n===null&&(n=jl(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function fg(){return dn().memoizedState}function eu(t,n,a,s){var l=Vn();he.flags|=t,l.memoizedState=Ts(1|n,{destroy:void 0},a,s===void 0?null:s)}function nu(t,n,a,s){var l=dn();s=s===void 0?null:s;var c=l.memoizedState.inst;qe!==null&&s!==null&&Af(s,qe.memoizedState.deps)?l.memoizedState=Ts(n,c,a,s):(he.flags|=t,l.memoizedState=Ts(1|n,c,a,s))}function dg(t,n){eu(8390656,8,t,n)}function If(t,n){nu(2048,8,t,n)}function Zx(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=jl(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function hg(t){var n=dn().memoizedState;return Zx({ref:n,nextImpl:t}),function(){if((Ue&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function pg(t,n){return nu(4,2,t,n)}function mg(t,n){return nu(4,4,t,n)}function gg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function _g(t,n,a){a=a!=null?a.concat([t]):null,nu(4,4,gg.bind(null,n,t),a)}function zf(){}function vg(t,n){var a=dn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Af(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Sg(t,n){var a=dn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Af(n,s[1]))return s[0];if(s=t(),Pr){St(!0);try{t()}finally{St(!1)}}return a.memoizedState=[s,n],s}function Ff(t,n,a){return a===void 0||(ma&1073741824)!==0&&(Me&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=w0(),he.lanes|=t,tr|=t,a)}function xg(t,n,a,s){return ii(a,n)?a:Za.current!==null?(t=Ff(t,a,s),ii(t,n)||(gn=!0),t):(ma&106)===0||(ma&1073741824)!==0&&(Me&261930)===0?(gn=!0,t.memoizedState=a):(t=w0(),he.lanes|=t,tr|=t,n)}function Mg(t,n,a,s,l){var c=Gt.p;Gt.p=c!==0&&8>c?c:8;var g=xt.T,b={};b.types=g!==null?g.types:null,xt.T=b,Gf(t,!1,n,a);try{var I=l(),Q=xt.S;if(Q!==null&&Q(b,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ot=Xx(I,s);Vo(t,n,ot,li(t))}else Vo(t,n,s,li(t))}catch(vt){Vo(t,n,{then:function(){},status:"rejected",reason:vt},li())}finally{Gt.p=c,g!==null&&b.types!==null&&(g.types=b.types),xt.T=g}}function Kx(){}function Bf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=yg(t).queue;Mg(t,l,n,Ae,a===null?Kx:function(){return Eg(t),a(s)})}function yg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Ae,baseState:Ae,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:Ae},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Eg(t){var n=yg(t);n.next===null&&(n=t.alternate.memoizedState),Vo(t,n.next.queue,{},li())}function Hf(){return Dn(Xs)}function Tg(){return dn().memoizedState}function bg(){return dn().memoizedState}function Qx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Wa(a);var s=Ya(n,t,a);s!==null&&(ti(s,n,a),Io(s,n,a)),n={cache:pf()},t.payload=n;return}n=n.return}}function Jx(t,n,a){var s=li();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},iu(t)?Rg(n,a):(a=rf(t,n,a,s),a!==null&&(ti(a,t,s),Cg(a,n,s)))}function Ag(t,n,a){var s=li();Vo(t,n,a,s)}function Vo(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(iu(t))Rg(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,b=c(g,a);if(l.hasEagerState=!0,l.eagerState=b,ii(b,g))return Ol(t,n,l,0),Ye===null&&Ll(),!1}catch{}finally{}if(a=rf(t,n,l,s),a!==null)return ti(a,t,s),Cg(a,n,s),!0}return!1}function Gf(t,n,a,s){if(s={lane:2,revertLane:Nd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},iu(t)){if(n)throw Error(r(479))}else n=rf(t,a,s,2),n!==null&&ti(n,t,2)}function iu(t){var n=t.alternate;return t===he||n!==null&&n===he}function Rg(t,n){ys=Ql=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Cg(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,vo(t,a)}}var au={readContext:Dn,use:$l,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un,useEffectEvent:un},wg={readContext:Dn,use:$l,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:Dn,useEffect:dg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,eu(4194308,4,gg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return eu(4194308,4,t,n)},useInsertionEffect:function(t,n){eu(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var s=t();if(Pr){St(!0);try{t()}finally{St(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Vn();if(a!==void 0){var l=a(n);if(Pr){St(!0);try{a(n)}finally{St(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=Jx.bind(null,he,t),[s.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=Of(t);var n=t.queue,a=Ag.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:zf,useDeferredValue:function(t,n){var a=Vn();return Ff(a,t,n)},useTransition:function(){var t=Of(!1);return t=Mg.bind(null,he,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=he,l=Vn();if(ve){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Ye===null)throw Error(r(349));(Me&127)!==0||Qm(s,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,dg(jm.bind(null,s,c,t),[t]),s.flags|=2048,Ts(9,{destroy:void 0},Jm.bind(null,s,c,a,n),null),a},useId:function(){var t=Vn(),n=Ye.identifierPrefix;if(ve){var a=ki,s=Xi;a=(s&~(1<<32-jt(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Jl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=kx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Hf,useFormState:og,useActionState:og,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Gf.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:Nf,useCacheRefresh:function(){return Vn().memoizedState=Qx.bind(null,he)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Ue&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Dg={readContext:Dn,use:$l,useCallback:vg,useContext:Dn,useEffect:If,useImperativeHandle:_g,useInsertionEffect:pg,useLayoutEffect:mg,useMemo:Sg,useReducer:tu,useRef:fg,useState:function(){return tu(ga)},useDebugValue:zf,useDeferredValue:function(t,n){var a=dn();return xg(a,qe.memoizedState,t,n)},useTransition:function(){var t=tu(ga)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:Km,useId:Tg,useHostTransitionStatus:Hf,useFormState:lg,useActionState:lg,useOptimistic:function(t,n){var a=dn();return eg(a,qe,t,n)},useMemoCache:Nf,useCacheRefresh:bg,useEffectEvent:hg},jx={readContext:Dn,use:$l,useCallback:vg,useContext:Dn,useEffect:If,useImperativeHandle:_g,useInsertionEffect:pg,useLayoutEffect:mg,useMemo:Sg,useReducer:Lf,useRef:fg,useState:function(){return Lf(ga)},useDebugValue:zf,useDeferredValue:function(t,n){var a=dn();return qe===null?Ff(a,t,n):xg(a,qe.memoizedState,t,n)},useTransition:function(){var t=Lf(ga)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:Km,useId:Tg,useHostTransitionStatus:Hf,useFormState:cg,useActionState:cg,useOptimistic:function(t,n){var a=dn();return qe!==null?eg(a,qe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Nf,useCacheRefresh:bg,useEffectEvent:hg};function Vf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:x({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Xf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=li(),l=Wa(s);l.payload=n,a!=null&&(l.callback=a),n=Ya(t,l,s),n!==null&&(ti(n,t,s),Io(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=li(),l=Wa(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Ya(t,l,s),n!==null&&(ti(n,t,s),Io(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),s=Wa(a);s.tag=2,n!=null&&(s.callback=n),n=Ya(t,s,a),n!==null&&(ti(n,t,a),Io(n,t,a))}};function Ng(t,n,a,s,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,g):n.prototype&&n.prototype.isPureReactComponent?!Co(a,s)||!Co(l,c):!0}function Ug(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Xf.enqueueReplaceState(n,n.state,null)}function Ir(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=x({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Lg(t){Ul(t)}function Og(t){console.error(t)}function Pg(t){Ul(t)}function ru(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Ig(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function kf(t,n,a){return a=Wa(a),a.tag=3,a.payload={element:null},a.callback=function(){ru(t,n)},a}function zg(t){return t=Wa(t),t.tag=3,t}function Fg(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){Ig(n,a,s)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Ig(n,a,s),typeof l!="function"&&(er===null?er=new Set([this]):er.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function $x(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Cr(n,a,l,!0),a=Nn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Fn===null?Au():a.alternate===null&&cn===0&&(cn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===ql?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Cd(t,s,l)),!1;case 22:return a.flags|=65536,s===ql?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Cd(t,s,l)),!1}throw Error(r(435,a.tag))}return Cd(t,s,l),Au(),!1}if(ve)return n=Nn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==cf&&(t=Error(r(422),{cause:s}),No(gi(t,a)))):(s!==cf&&(n=Error(r(423),{cause:s}),No(gi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=gi(s,a),l=kf(t.stateNode,s,l),xf(t,l),cn!==4&&(cn=2)),!1;var c=Error(r(520),{cause:s});if(c=gi(c,a),Qo===null?Qo=[c]:Qo.push(c),cn!==4&&(cn=2),n===null)return!0;s=gi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=kf(a.stateNode,s,t),xf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(er===null||!er.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=zg(l),Fg(l,t,a,s),xf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var qf=Error(r(461)),gn=!1;function xn(t,n,a,s){n.child=t===null?Vm(n,null,a,s):Or(n,t.child,a,s)}function Bg(t,n,a,s,l){a=a.render;var c=n.ref;if("ref"in s){var g={};for(var b in s)b!=="ref"&&(g[b]=s[b])}else g=s;return wr(n),s=Rf(t,n,a,g,c,l),b=Cf(),t!==null&&!gn?(wf(t,n,l),_a(t,n,l)):(ve&&b&&Fl(n),n.flags|=1,xn(t,n,s,l),n.child)}function Hg(t,n,a,s,l){if(t===null){var c=a.type;return typeof c=="function"&&!sf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,Gg(t,n,c,s,l)):(t=Il(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!$f(t,l)){var g=c.memoizedProps;if(a=a.compare,a=a!==null?a:Co,a(g,s)&&t.ref===n.ref)return _a(t,n,l)}return n.flags|=1,t=fa(c,s),t.ref=n.ref,t.return=n,n.child=t}function Gg(t,n,a,s,l){if(t!==null){var c=t.memoizedProps;if(Co(c,s)&&t.ref===n.ref)if(gn=!1,n.pendingProps=s=c,$f(t,l))(t.flags&131072)!==0&&(gn=!0);else return n.lanes=t.lanes,_a(t,n,l)}return Wf(t,n,a,s,l)}function Vg(t,n,a,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return Xg(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Xl(n,c!==null?c.cachePool:null),c!==null?qm(n,c):yf(),Wm(n);else return s=n.lanes=536870912,Xg(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(Xl(n,c.cachePool),qm(n,c),Qa(),n.memoizedState=null):(t!==null&&Xl(n,null),yf(),Qa());return xn(t,n,l,a),n.child}function Xo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Xg(t,n,a,s,l){var c=gf();return c=c===null?null:{parent:pn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&Xl(n,null),yf(),Wm(n),t!==null&&Cr(t,n,s,!0),n.childLanes=l,null}function su(t,n){return n=ou({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function kg(t,n,a){return Or(n,t.child,null,a),t=su(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function tM(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(s.mode==="hidden")return t=su(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Xo(null,t);if(Tf(n),(t=Ze)?(t=g_(t,Si),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=Rm(t),a.return=n,n.child=a,Tn=n,Ze=null)):t=null,t===null)throw Va(n);return n.lanes=536870912,null}return su(n,s)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(Tf(n),l)if(n.flags&256)n.flags&=-257,n=kg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(gn||Cr(t,n,a,!1),l=(a&t.childLanes)!==0,gn||l){if(Za.current===null){if(s=Ye,s!==null&&(g=za(s,a),g!==0&&g!==c.retryLane))throw c.retryLane=g,Tr(t,g),ti(s,t,g),qf;Au()}n=kg(t,n,a)}else t=c.treeContext,Ze=Mi(g.nextSibling),Tn=n,ve=!0,Ga=null,Si=!1,t!==null&&Dm(n,t),n=su(n,s),n.flags|=134221824;return n}return t=fa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function bs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Wf(t,n,a,s,l){return wr(n),a=Rf(t,n,a,s,void 0,l),s=Cf(),t!==null&&!gn?(wf(t,n,l),_a(t,n,l)):(ve&&s&&Fl(n),n.flags|=1,xn(t,n,a,l),n.child)}function qg(t,n,a,s,l,c){return wr(n),n.updateQueue=null,a=Zm(n,s,a,l),Ym(t),s=Cf(),t!==null&&!gn?(wf(t,n,c),_a(t,n,c)):(ve&&s&&Fl(n),n.flags|=1,xn(t,n,a,c),n.child)}function Wg(t,n,a,s,l){if(wr(n),n.stateNode===null){var c=ms,g=a.contextType;typeof g=="object"&&g!==null&&(c=Dn(g)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Xf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},vf(n),g=a.contextType,c.context=typeof g=="object"&&g!==null?Dn(g):ms,c.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Vf(n,a,g,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&Xf.enqueueReplaceState(c,c.state,null),Fo(n,s,c,l),zo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var b=n.memoizedProps,I=Ir(a,b);c.props=I;var Q=c.context,ot=a.contextType;g=ms,typeof ot=="object"&&ot!==null&&(g=Dn(ot));var vt=a.getDerivedStateFromProps;ot=typeof vt=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,ot||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||Q!==g)&&Ug(n,c,s,g),qa=!1;var q=n.memoizedState;c.state=q,Fo(n,s,c,l),zo(),Q=n.memoizedState,b||q!==Q||qa?(typeof vt=="function"&&(Vf(n,a,vt,s),Q=n.memoizedState),(I=qa||Ng(n,a,I,s,q,Q,g))?(ot||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Q),c.props=s,c.state=Q,c.context=g,s=I):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Sf(t,n),g=n.memoizedProps,ot=Ir(a,g),c.props=ot,vt=n.pendingProps,q=c.context,Q=a.contextType,I=ms,typeof Q=="object"&&Q!==null&&(I=Dn(Q)),b=a.getDerivedStateFromProps,(Q=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==vt||q!==I)&&Ug(n,c,s,I),qa=!1,q=n.memoizedState,c.state=q,Fo(n,s,c,l),zo();var at=n.memoizedState;g!==vt||q!==at||qa||t!==null&&t.dependencies!==null&&Gl(t.dependencies)?(typeof b=="function"&&(Vf(n,a,b,s),at=n.memoizedState),(ot=qa||Ng(n,a,ot,s,q,at,I)||t!==null&&t.dependencies!==null&&Gl(t.dependencies))?(Q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,at,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,at,I)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=at),c.props=s,c.state=at,c.context=I,s=ot):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,bs(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Or(n,t.child,null,l),n.child=Or(n,null,a,l)):xn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=_a(t,n,l),t}function Yg(t,n,a,s){return Ar(),n.flags|=256,xn(t,n,a,s),n.child}var Yf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zf(t){return{baseLanes:t,cachePool:Im()}}function Kf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function Zg(t,n,a){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(l?Ka(n):Qa(),(t=Ze)?(t=g_(t,Si),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=Rm(t),a.return=n,n.child=a,Tn=n,Ze=null)):t=null,t===null)throw Va(n);return Zd(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(Qa(),l=n.mode,c=ou({mode:"hidden",children:c},l),s=br(s,l,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=Zf(a),s.childLanes=Kf(t,g,a),n.memoizedState=Yf,Xo(null,s)):(Ka(n),Qf(n,c))}var b=t.memoizedState;if(b!==null){var I=b.dehydrated;if(I!==null)return eM(t,n,c,g,s,I,b,a)}return l?(Qa(),l=s.fallback,c=n.mode,b=t.child,I=b.sibling,s=fa(b,{mode:"hidden",children:s.children}),s.subtreeFlags=b.subtreeFlags&1206910976,I!==null?l=fa(I,l):(l=br(l,c,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Xo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=Zf(a):(c=l.cachePool,c!==null?(b=pn._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=Im(),l={baseLanes:l.baseLanes|a,cachePool:c}),s.memoizedState=l,s.childLanes=Kf(t,g,a),n.memoizedState=Yf,Xo(t.child,s)):(Ka(n),a=t.child,t=a.sibling,a=fa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function Qf(t,n){return n=ou({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function ou(t,n){return t=Qn(22,t,null,n),t.lanes=0,t}function lu(t,n,a){return Or(n,t.child,null,a),t=Qf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function eM(t,n,a,s,l,c,g,b){if(a)return n.flags&256?(Ka(n),n.flags&=-257,lu(t,n,b)):n.memoizedState!==null?(Qa(),n.child=t.child,n.flags|=128,null):(Qa(),c=l.fallback,g=n.mode,l=ou({mode:"visible",children:l.children},g),c=br(c,g,b,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Or(n,t.child,null,b),l=n.child,l.memoizedState=Zf(b),l.childLanes=Kf(t,s,b),n.memoizedState=Yf,Xo(null,l));if(Ka(n),Zd(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,No({value:l,source:null,stack:null})),lu(t,n,b)}if(gn||Cr(t,n,b,!1),s=(b&t.childLanes)!==0,gn||s){if(Za.current!==null)return lu(t,n,b);if(s=Ye,s!==null&&(l=za(s,b),l!==0&&l!==g.retryLane))throw g.retryLane=l,Tr(t,l),ti(s,t,l),qf;return Yd(c)||Au(),lu(t,n,b)}return Yd(c)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Ze=Mi(c.nextSibling),Tn=n,ve=!0,Ga=null,Si=!1,t!==null&&Dm(n,t),n=Qf(n,l.children),n.flags|=134221824,n)}function Kg(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Hl(t.return,n,a)}function Qg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Kl(a)===null&&(n=t),t=t.sibling}return n}function uu(t,n,a,s,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=a,g.tailMode=l,g.treeForkCount=c)}function Jf(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function jf(t,n,a){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var g=Un.current;if(n.flags&128)return Bo(n,g),null;var b=(g&2)!==0;if(b?(g=g&1|2,n.flags|=128):g&=1,Bo(n,g),l==="backwards"&&t!==null?(Jf(t),xn(t,n,s,a),Jf(t)):xn(t,n,s,a),s=ve?Do:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Kg(t,a,n);else if(t.tag===19)Kg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=Qg(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,Jf(n)),uu(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Kl(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}uu(n,!0,a,null,c,s);break;case"together":uu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=Qg(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),uu(n,!1,l,a,c,s)}return n.child}function Jg(t,n,a){var s=n.pendingProps;return Xa(n,n.type,s.value),xn(t,n,s.children,a),n.child}function _a(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),tr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Cr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=fa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=fa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function $f(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Gl(t)))}function nM(t,n,a){switch(n.tag){case 3:Cn(n,n.stateNode.containerInfo),Xa(n,pn,t.memoizedState.cache),Ar();break;case 27:case 5:In(n);break;case 4:Cn(n,n.stateNode.containerInfo);break;case 10:Xa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Tf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ka(n),n.flags|=128,null;s=Cr(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?Zg(t,n,a):(Ka(n),t=_a(t,n,a),t!==null?t.sibling:null)}Ka(n);break;case 19:if(n.flags&128)return jf(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Cr(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return jf(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Bo(n,Un.current),s)break;return null;case 22:return n.lanes=0,Vg(t,n,a,n.pendingProps);case 24:Xa(n,pn,t.memoizedState.cache)}return _a(t,n,a)}function jg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)gn=!0;else{if(!$f(t,a)&&(n.flags&128)===0)return gn=!1,nM(t,n,a);gn=(t.flags&131072)!==0}else gn=!1,ve&&(n.flags&1048576)!==0&&wm(n,Do,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Ur(n.elementType),n.type=t,typeof t=="function")sf(t)?(s=Ir(t,s),n.tag=1,n=Wg(null,n,t,s,a)):(n.tag=0,n=Wf(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===W){n.tag=11,n=Bg(null,n,t,s,a);break t}else if(l===it){n.tag=14,n=Hg(null,n,t,s,a);break t}else if(l===$){n.tag=10,n.type=t,n=Jg(null,n,a);break t}}throw n=Ht(t)||t,Error(r(306,n,""))}}return n;case 0:return Wf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Ir(s,n.pendingProps),Wg(t,n,s,l,a);case 3:t:{if(Cn(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,Sf(t,n),Fo(n,s,null,a);var g=n.memoizedState;if(s=g.cache,Xa(n,pn,s),s!==c.cache&&hf(n,[pn],a,!0),zo(),s=g.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=Yg(t,n,s,a);break t}else if(s!==l){l=gi(Error(r(424)),n),No(l),n=Yg(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ze=Mi(t.firstChild),Tn=n,ve=!0,Ga=null,Si=!0,a=Vm(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ar(),s===l){n=_a(t,n,a);break t}xn(t,n,s,a)}n=n.child}return n;case 26:return bs(t,n),t===null?(a=E_(n.type,null,n.pendingProps,null))?n.memoizedState=a:ve||(n.stateNode=n_(n.type,n.pendingProps,ln.current,n)):n.memoizedState=E_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return In(n),t===null&&ve&&(s=n.stateNode=S_(n.type,n.pendingProps,ln.current),Tn=n,Si=!0,l=Ze,ar(n.type)?(Kd=l,Ze=Mi(s.firstChild)):Ze=l),xn(t,n,n.pendingProps.children,a),bs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((l=s=Ze)&&(s=QM(s,n.type,n.pendingProps,Si),s!==null?(n.stateNode=s,Tn=n,Ze=Mi(s.firstChild),Si=!1,l=!0):l=!1),l||Va(n)),In(n),l=n.type,c=n.pendingProps,g=t!==null?t.memoizedProps:null,s=c.children,Hd(l,c)?s=null:g!==null&&Hd(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Rf(t,n,qx,null,null,a),Xs._currentValue=l),bs(t,n),xn(t,n,s,a),n.child;case 6:return t===null&&ve&&((t=a=Ze)&&(a=JM(a,n.pendingProps,Si),a!==null?(n.stateNode=a,Tn=n,Ze=null,t=!0):t=!1),t||Va(n)),null;case 13:return Zg(t,n,a);case 4:return Cn(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Or(n,null,s,a):xn(t,n,s,a),n.child;case 11:return Bg(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,bs(t,n),xn(t,n,s,a),n.child;case 8:return xn(t,n,n.pendingProps.children,a),n.child;case 12:return xn(t,n,n.pendingProps.children,a),n.child;case 10:return Jg(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,wr(n),l=Dn(l),s=s(l),n.flags|=1,xn(t,n,s,a),n.child;case 14:return Hg(t,n,n.type,n.pendingProps,a);case 15:return Gg(t,n,n.type,n.pendingProps,a);case 19:return jf(t,n,a);case 31:return tM(t,n,a);case 22:return Vg(t,n,a,n.pendingProps);case 24:return wr(n),s=Dn(pn),t===null?(l=gf(),l===null&&(l=Ye,c=pf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:s,cache:l},vf(n),Xa(n,pn,l)):((t.lanes&a)!==0&&(Sf(t,n),Fo(n,null,null,a),zo()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Xa(n,pn,s)):(s=c.cache,Xa(n,pn,s),s!==l.cache&&hf(n,[pn],a,!0))),xn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:ve&&Fl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:bs(t,n),xn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function va(t){t.flags|=4}function td(t,n,a,s,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?R_(n,s):R_(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(L0())t.flags|=8192;else throw Lr=ql,_f}else t.flags&=-16777217}function $g(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!C_(n))if(L0())t.flags|=8192;else throw Lr=ql,_f}function cu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?is():536870912,t.lanes|=n,Ds|=n)}function ko(t,n){if(!ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ke(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function iM(t,n,a){var s=n.pendingProps;switch(uf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(n),null;case 1:return Ke(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),pa(pn),X(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(vs(n)?va(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ff())),Ke(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(va(n),c!==null?(Ke(n),$g(n,c)):(Ke(n),td(n,l,null,s,a))):c?c!==t.memoizedState?(va(n),Ke(n),$g(n,c)):(Ke(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&va(n),Ke(n),td(n,l,t,s,a)),null;case 27:if(ze(n),a=ln.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&va(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ke(n),n.subtreeFlags&=-33554433,null}t=on.current,vs(n)?Nm(n):(t=S_(l,s,a),n.stateNode=t,va(n))}return Ke(n),n.subtreeFlags&=-33554433,null;case 5:if(ze(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&va(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ke(n),n.subtreeFlags&=-33554433,null}if(c=on.current,vs(n))Nm(n);else{var g=el(ln.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}c[Sn]=n,c[wn]=s;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;t:switch(On(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&va(n)}}return Ke(n),n.subtreeFlags&=-33554433,td(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&va(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=ln.current,vs(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Tn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Sn]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||j0(t.nodeValue,a)),t||Va(n,!0)}else t=el(t).createTextNode(s),t[Sn]=n,n.stateNode=t}return Ke(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=vs(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Sn]=n}else Ar(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),t=!1}else a=ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Ke(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=vs(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Sn]=n}else Ar(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),l=!1}else l=ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),cu(n,n.updateQueue),Ke(n),null);case 4:return X(),t===null&&Pd(n.stateNode.containerInfo),n.flags|=67108864,Ke(n),null;case 10:return pa(n.type),Ke(n),null;case 19:if(bf(n),s=n.memoizedState,s===null)return Ke(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)ko(s,!1);else{if(cn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=Kl(t),c!==null){for(n.flags|=128,ko(s,!1),t=c.updateQueue,n.updateQueue=t,cu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Am(a,t),a=a.sibling;return Bo(n,Un.current&1|2),ve&&da(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&ft()>yu&&(n.flags|=128,l=!0,ko(s,!1),n.lanes=4194304)}else{if(!l)if(t=Kl(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,cu(n,t),ko(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!ve)return Ke(n),null}else 2*ft()-s.renderingStartTime>yu&&a!==536870912&&(n.flags|=128,l=!0,ko(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=ft(),t.sibling=null,c=Un.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||ve?Bo(n,c):(a=c,ne(Nn,n),ne(Un,a),Fn===null&&(Fn=n)),ve&&da(n,s.treeForkCount),t}return Ke(n),null;case 22:case 23:return ai(n),Ef(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Ke(n),n.subtreeFlags&6&&(n.flags|=8192)):Ke(n),a=n.updateQueue,a!==null&&cu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Oe(Nr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),pa(pn),Ke(n),null;case 25:return null;case 30:return n.flags|=33554432,Ke(n),null}throw Error(r(156,n.tag))}function aM(t,n){switch(uf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return pa(pn),X(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ze(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(r(340));Ar()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ar()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return bf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return X(),null;case 10:return pa(n.type),null;case 22:case 23:return ai(n),Ef(),t!==null&&Oe(Nr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return pa(pn),null;case 25:return null;default:return null}}function t0(t,n){switch(uf(n),n.tag){case 3:pa(pn),X();break;case 26:case 27:case 5:ze(n);break;case 4:X();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:bf(n);break;case 10:pa(n.type);break;case 22:case 23:ai(n),Ef(),t!==null&&Oe(Nr);break;case 24:pa(pn)}}function qo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var c=a.create,g=a.inst;s=c(),g.destroy=s}a=a.next}while(a!==l)}}catch(b){He(n,n.return,b)}}function Ja(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var g=s.inst,b=g.destroy;if(b!==void 0){g.destroy=void 0,l=n;var I=a,Q=b;try{Q()}catch(ot){He(l,I,ot)}}}s=s.next}while(s!==c)}}catch(ot){He(n,n.return,ot)}}function e0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{km(n,a)}catch(s){He(t,t.return,s)}}}function n0(t,n,a){a.props=Ir(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){He(t,n,s)}}function qi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=ua(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=u_(c)),s=l.ref;break;case 7:if(t.stateNode===null){var g=new ui(t);_(t.child,!1,ZM,g,void 0,void 0),t.stateNode=g}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(b){He(t,n,b)}}function Ln(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){He(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){He(t,n,l)}else a.current=null}function fu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)m_(t.stateNode,n[a])}function i0(t){for(var n=t.return;n!==null&&(nd(n)&&m_(t.stateNode,n.stateNode),!ed(n));)n=n.return}function Wo(t){for(var n=t.return;n!==null&&(nd(n)&&KM(t.stateNode,n.stateNode),!ed(n));)n=n.return}function ed(t){return t.tag===5||t.tag===3||t.tag===27}function nd(t){return t&&t.tag===7&&t.stateNode!==null}function id(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){He(t,t.return,l)}}function ad(t,n,a){try{var s=t.stateNode;DM(s,t.type,a,n),s[wn]=n}catch(l){He(t,t.return,l)}}function a0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ar(t.type)||t.tag===4}function rd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||a0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ar(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function sd(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Vi)),fu(t,s),se=!0;else if(l!==4&&(l===27&&(fu(t,s),s=null,ar(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(sd(t,n,a,s),t=t.sibling;t!==null;)sd(t,n,a,s),t=t.sibling}function du(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),fu(t,s),se=!0;else if(l!==4&&(l===27&&(fu(t,s),s=null,ar(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(du(t,n,a,s),t=t.sibling;t!==null;)du(t,n,a,s),t=t.sibling}function r0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);On(n,s,a),n[Sn]=t,n[wn]=a}catch(c){He(t,t.return,c)}}var hu=!1,ri=null;function s0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(hu=!0)}var Wi=null;function o0(){var t=Wi;return Wi=null,t}var Jn=0;function As(t,n,a,s,l){return Jn=0,l0(t.child,n,a,s,l)}function l0(t,n,a,s,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(s!==null){var b=Xd(g);s.push(b),b.view&&(c=!0)}else c||Xd(g).view&&(c=!0);hu=!0,o_(g,Jn===0?n:n+"_"+Jn,a),Jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||l0(t.child,n,a,s,l)&&(c=!0));t=t.sibling}return c}function Yi(t,n){for(;t!==null;)t.tag===5?l_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Yi(t.child,n)),t=t.sibling}function pu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(pu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ca(n.default,n.share),n!=="none"&&(As(t,a,n,null,!1)||Yi(t.child,!1))}t=t.sibling}}function od(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=ua(s,a),c=ca(s.default,a.paired?s.share:s.enter);c!=="none"?As(t,l,c,null,!1)?(pu(t),a.paired||n||Os(t,s.onEnter)):Yi(t.child,!1):pu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)od(t,n),t=t.sibling;else pu(t)}function ld(t){if(ri!==null&&ri.size!==0){var n=ri;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=ca(a.default,a.share);if(c!=="none"&&(As(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Os(t,a.onShare)):Yi(t.child,!1)),n.delete(s),n.size===0)break}}}ld(t)}t=t.sibling}}}function ud(t){if(t.tag===30){var n=t.memoizedProps,a=ua(n,t.stateNode),s=ri!==null?ri.get(a):void 0,l=ca(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(As(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ri.delete(a),Os(t,n.onShare)):Os(t,n.onExit):Yi(t.child,!1)),ri!==null&&ld(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ud(t),t=t.sibling;else ri!==null&&ld(t)}function u0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ua(n,t.stateNode);n=ca(n.default,n.update),t.flags&=-5,n!=="none"&&As(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&u0(t);t=t.sibling}}function cd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Yi(t.child,!1))}cd(t)}t=t.sibling}}function mu(t){if(t.tag===30)t.stateNode.paired=null,Yi(t.child,!1),cd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)mu(t),t=t.sibling;else cd(t)}function c0(t){for(t=t.child;t!==null;)t.tag===30?Yi(t.child,!1):(t.subtreeFlags&33554432)!==0&&c0(t),t=t.sibling}function fd(t,n,a,s,l,c,g){for(var b=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(c!==null&&Jn<c.length){var Q=c[Jn],ot=Xd(I);(Q.view||ot.view)&&(b=!0);var vt;if(vt=(t.flags&4)===0)if(ot.clip)vt=!0;else{vt=Q.rect;var q=ot.rect;vt=vt.y!==q.y||vt.x!==q.x||vt.height!==q.height||vt.width!==q.width}vt&&(t.flags|=4),ot.abs?ot=!Q.abs:(Q=Q.rect,ot=ot.rect,ot=Q.height!==ot.height||Q.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&o_(I,Jn===0?a:a+"_"+Jn,l),b&&(t.flags&4)!==0||(Wi===null&&(Wi=[]),Wi.push(I,Jn===0?s:s+"_"+Jn,n.memoizedProps)),Jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:fd(t,n.child,a,s,l,c,g)&&(b=!0));n=n.sibling}return b}function f0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=ua(a,s),c=ca(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,s=t;var b=t.child;Jn=0,l=fd(s,b,l,l,c,g,!1),(t.flags&4)!==0&&l&&Os(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&f0(t);t=t.sibling}}var bn=!1,Pe=!1,Zi=!1,dd=!1,d0=typeof WeakSet=="function"?WeakSet:Set,An=null,Ki=!1,Yo=!1,gu=!1,hd=!1;function rM(t,n,a){if(t=t.containerInfo,Fd=ks,t=gm(t),jc(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break t}var b=0,I=-1,Q=-1,ot=0,vt=0,q=t,at=null;e:for(;;){for(var zt;q!==s||c!==0&&q.nodeType!==3||(I=b+c),q!==g||l!==0&&q.nodeType!==3||(Q=b+l),q.nodeType===3&&(b+=q.nodeValue.length),(zt=q.firstChild)!==null;)at=q,q=zt;for(;;){if(q===t)break e;if(at===s&&++ot===c&&(I=b),at===g&&++vt===l&&(Q=b),(zt=q.nextSibling)!==null)break;q=at,at=q.parentNode}q=zt}s=I===-1||Q===-1?null:{start:I,end:Q}}else s=null}s=s||{start:0,end:0}}else s=null;for(Bd={focusedElem:t,selectionRange:s},ks=!1,a=(a&335544064)===a,An=n,n=a?9270:1024;An!==null;){if(t=An,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&ud(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&s0(t),_u(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&ud(s),_u(a);continue}else if(s!==null&&s.memoizedState!==null){a&&s0(t),_u(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,An=s):(a&&u0(t),_u(a))}}ri=null}function _u(t){for(;An!==null;){var n=An,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var g=Ir(n.type,l);a=c.getSnapshotBeforeUpdate(g,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(b){He(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Wd(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Wd(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ua(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=ca(l.default,l.update),l!=="none"&&As(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,An=s;break}An=n.return}}function h0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Qi(t,a),s&4&&qo(5,a);break;case 1:if(Qi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){He(a,a.return,g)}else{var l=Ir(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){He(a,a.return,g)}}s&64&&e0(a),s&512&&qi(a,a.return);break;case 3:if(Qi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{km(t,n)}catch(g){He(a,a.return,g)}}break;case 27:n===null&&s&4&&r0(a);case 26:case 5:Qi(t,a),n===null&&s&4&&id(a),s&512&&qi(a,a.return);break;case 12:Qi(t,a);break;case 31:Qi(t,a),s&4&&_0(t,a);break;case 13:Qi(t,a),s&4&&v0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=_M.bind(null,a),jM(t,a))));break;case 22:if(s=a.memoizedState!==null||bn,!s){var c=n!==null&&n.memoizedState!==null||Pe;n=bn,l=Pe,bn=s,(Pe=c)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ui(t,a,s)):Qi(t,a),bn=n,Pe=l}break;case 30:Qi(t,a),s&512&&qi(a,a.return);break;case 7:s&512&&qi(a,a.return);default:Qi(t,a)}}function pd(t,n){for(t=t.child;t!==null;)p0(t,n),t=t.sibling}function p0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){He(t,t.return,I)}md(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,se=!0}catch(I){He(t,t.return,I)}break;case 18:try{var b=t.stateNode;n?s_(b,!0):s_(t.stateNode,!1)}catch(I){He(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&pd(t,n);break;default:pd(t,n)}}function md(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:p0(a,s);break t;case 22:a.memoizedState===null&&md(a,s);break t;default:md(a,s)}}t=t.sibling}}function m0(t){var n=t.alternate;n!==null&&(t.alternate=null,m0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Dt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,jn=!1;function Di(t,n,a){for(a=a.child;a!==null;)g0(t,n,a),a=a.sibling}function g0(t,n,a){if(Zt&&typeof Zt.onCommitFiberUnmount=="function")try{Zt.onCommitFiberUnmount(Ot,a)}catch{}switch(a.tag){case 26:Pe||Ln(a,n),Di(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Pe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Pe||Ln(a,n),Wo(a);var s=tn,l=jn;ar(a.type)&&(tn=a.stateNode,jn=!1),Di(t,n,a),x_(a.stateNode,a.type,a.memoizedProps),tn=s,jn=l;break;case 5:Pe||Ln(a,n),Wo(a);case 6:if(a.tag===6&&Wo(a),s=tn,l=jn,tn=null,Di(t,n,a),tn=s,jn=l,tn!==null)if(jn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),se=!0}catch(c){He(a,n,c)}else try{tn.removeChild(a.stateNode),se=!0}catch(c){He(a,n,c)}break;case 18:tn!==null&&(jn?(t=tn,r_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),qs(t)):r_(tn,a.stateNode));break;case 4:s=tn,l=jn,tn=a.stateNode.containerInfo,jn=!0,Di(t,n,a),tn=s,jn=l;break;case 0:case 11:case 14:case 15:Ja(2,a,n),Pe||Ja(4,a,n),Di(t,n,a);break;case 1:Pe||(Ln(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&n0(a,n,s)),Di(t,n,a);break;case 21:Di(t,n,a);break;case 22:Pe=(s=Pe)||a.memoizedState!==null,Di(t,n,a),Pe=s;break;case 30:Ln(a,n),Di(t,n,a);break;case 7:Pe||Ln(a,n),Di(t,n,a);break;default:Di(t,n,a)}}function _0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{qs(t)}catch(a){He(n,n.return,a)}}}function v0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{qs(t)}catch(a){He(n,n.return,a)}}function sM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new d0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new d0),n;default:throw Error(r(435,t.tag))}}function vu(t,n){var a=sM(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=vM.bind(null,t,s);s.then(l,l)}})}function Xn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],g=t,b=n,I=b;t:for(;I!==null;){switch(I.tag){case 27:if(ar(I.type)){tn=I.stateNode,jn=!1;break t}break;case 5:tn=I.stateNode,jn=!1;break t;case 3:case 4:tn=I.stateNode.containerInfo,jn=!0;break t}I=I.return}if(tn===null)throw Error(r(160));g0(g,b,c),tn=null,jn=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)S0(n,t,a),n=n.sibling}var Ni=null;function S0(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var g=s[c];g.ref.impl=g.nextImpl}Xn(n,t,a),kn(t),l&4&&(Ja(3,t,t.return),qo(3,t),Ja(5,t,t.return));break;case 1:Xn(n,t,a),kn(t),l&512&&(Pe||s===null||Ln(s,s.return)),l&64&&bn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ni,Xn(n,t,a),kn(t),l&512&&(Pe||s===null||Ln(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(bn)t.stateNode=n_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Rt]||s[Sn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),On(s,n,a),s[Sn]=t,Ft(s),n=s;break t;case"link":if(c=A_("link","href",l).get(n+(a.href||""))){for(g=0;g<c.length;g++)if(s=c[g],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(g,1);break e}}s=l.createElement(n),On(s,n,a),l.head.appendChild(s);break;case"meta":if(c=A_("meta","content",l).get(n+(a.content||""))){for(g=0;g<c.length;g++)if(s=c[g],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(g,1);break e}}s=l.createElement(n),On(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Sn]=t,Ft(s),n=s}t.stateNode=n}else bn||$d(c,t.type,t.stateNode);else t.stateNode=b_(c,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||Pe||n.parentNode.removeChild(n)):l.count--,a===null?bn||$d(c,t.type,t.stateNode):b_(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&ad(t,t.memoizedProps,s.memoizedProps);break;case 27:Xn(n,t,a),kn(t),l&512&&(Pe||s===null||Ln(s,s.return)),s!==null&&l&4&&ad(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=Zi,Zi=!1,Xn(n,t,a),Zi=c,kn(t),l&512&&(Pe||s===null||Ln(s,s.return)),t.flags&32){n=t.stateNode;try{ls(n,""),se=!0}catch(ot){He(t,t.return,ot)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,ad(t,n,s!==null?s.memoizedProps:n)),l&1024&&(dd=!0);break;case 6:if(Xn(n,t,a),kn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,se=!0}catch(ot){He(t,t.return,ot)}}break;case 3:if(se=!1,Lu=null,c=Ni,Ni=nl(n.containerInfo),Xn(n,t,a),Ni=c,kn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{qs(n.containerInfo)}catch(ot){He(t,t.return,ot)}dd&&(dd=!1,x0(t)),se=!1;break;case 4:l=Zi,Zi=bn,s=Mr(),c=Ni,Ni=nl(t.stateNode.containerInfo),Xn(n,t,a),kn(t),Ni=c,se&&Yo&&(gu=!0),se=s,Zi=l;break;case 12:Xn(n,t,a),kn(t);break;case 31:Xn(n,t,a),kn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,vu(t,n)));break;case 13:Xn(n,t,a),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Mu=ft()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,vu(t,n)));break;case 22:c=t.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var b=bn,I=Pe,Q=Zi;bn=b||c,Zi=Q||c,Pe=I||g,Xn(n,t,a),Pe=I,Zi=Q,bn=b,kn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||g||bn||Pe||(n=g||Pe,a=bn,s=Pe,bn=c||bn,Pe=n,ja(t,2),bn=a,Pe=s),!c&&Zi||pd(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,vu(t,a))));break;case 19:Xn(n,t,a),kn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,vu(t,n)));break;case 30:l&512&&(Pe||s===null||Ln(s,s.return)),l=Mr(),c=Yo,g=(a&335544064)===a,b=t.memoizedProps,Yo=g&&ca(b.default,b.update)!=="none",Xn(n,t,a),kn(t),g&&s!==null&&se&&(t.flags|=4),Yo=c,se=l;break;case 21:break;case 7:l&512&&(Pe||s===null||Ln(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Xn(n,t,a),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(a0(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(nd(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(ed(l))break;l=l.return}var g=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,I=rd(t);du(t,I,b,g);break;case 5:var Q=a.stateNode;a.flags&32&&(ls(Q,""),a.flags&=-33);var ot=rd(t);du(t,ot,Q,g);break;case 3:case 4:var vt=a.stateNode.containerInfo,q=rd(t);sd(t,q,vt,g);break;default:throw Error(r(161))}}catch(at){He(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function x0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;x0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,ks=!0,n.reset(),ks=!1),t=t.sibling}}function Rs(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)M0(n,t),n=n.sibling;else f0(n)}function M0(t,n){var a=t.alternate;if(a===null)od(t,!1);else switch(t.tag){case 3:if(hd=Ki=!1,o0(),Rs(n,t),!Ki&&!gu){if(t=Wi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];l_(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),hd=!0}Wi=null;break;case 5:Rs(n,t);break;case 4:s=Ki,Ki=!1,Rs(n,t),Ki&&(gu=!0),Ki=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?od(t,!1):Rs(n,t));break;case 30:s=Ki,l=o0(),Ki=!1,Rs(n,t),Ki&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;n=ua(c,g),g=ua(a.memoizedProps,g);var b=ca(c.default,c.update);b==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Jn=0,n=fd(t,a,n,g,b,c,!0),Jn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Os(t,t.memoizedProps.onUpdate),Wi=l):l!==null&&(l.push.apply(l,Wi),Wi=l),Ki=(t.flags&32)!==0?!0:s;break;default:Rs(n,t)}}function Qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)h0(t,n.alternate,n),n=n.sibling}function ja(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Ja(4,a,a.return),ja(a,s);break;case 1:Ln(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&n0(a,a.return,l),ja(a,s);break;case 27:(s&2)!==0&&x_(a.stateNode,a.type,a.memoizedProps);case 5:Ln(a,a.return),a.tag!==5&&a.tag!==27||Wo(a),ja(a,s);break;case 6:Wo(a);break;case 26:Ln(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Pe||l.parentNode.removeChild(l),ja(a,s);break;case 22:a.memoizedState===null&&ja(a,s);break;case 30:Ln(a,a.return),ja(a,s);break;case 7:Ln(a,a.return);default:ja(a,s)}t=t.sibling}}function Ui(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,g=c.flags,b=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ui(l,c,a),qo(4,c);break;case 1:if(Ui(l,c,a),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ot){He(s,s.return,ot)}if(s=c,l=s.updateQueue,l!==null){var I=s.stateNode;try{var Q=l.shared.hiddenCallbacks;if(Q!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Q.length;l++)Xm(Q[l],I)}catch(ot){He(s,s.return,ot)}}b&&g&64&&e0(c),qi(c,c.return);break;case 27:(a&2)!==0&&r0(c);case 5:c.tag!==5&&c.tag!==27||i0(c),Ui(l,c,a),b&&s===null&&g&4&&id(c),qi(c,c.return);break;case 6:i0(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||bn||$d(nl(I.ownerDocument),c.type,I),Ui(l,c,a),b&&s===null&&g&4&&id(c),qi(c,c.return);break;case 12:Ui(l,c,a);break;case 31:Ui(l,c,a),b&&g&4&&_0(l,c);break;case 13:Ui(l,c,a),b&&g&4&&v0(l,c);break;case 22:c.memoizedState===null&&Ui(l,c,a),qi(c,c.return);break;case 30:Ui(l,c,a),qi(c,c.return);break;case 7:qi(c,c.return);default:Ui(l,c,a)}n=n.sibling}}function gd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Uo(a))}function _d(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Uo(t))}function xi(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)y0(t,n,a,s),n=n.sibling;else l&&c0(n)}function y0(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&mu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:xi(t,n,a,s),c&2048&&qo(9,n);break;case 1:xi(t,n,a,s);break;case 3:xi(t,n,a,s),l&&hd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Uo(c)));break;case 12:if(c&2048){xi(t,n,a,s),c=n.stateNode;try{var g=n.memoizedProps,b=g.id,I=g.onPostCommit;typeof I=="function"&&I(b,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Q){He(n,n.return,Q)}}else xi(t,n,a,s);break;case 31:xi(t,n,a,s);break;case 13:xi(t,n,a,s);break;case 23:break;case 22:g=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&mu(b),g._visibility&2?xi(t,n,a,s):Zo(t,n)):(l&&b!==null&&b.memoizedState!==null&&mu(n),g._visibility&2?xi(t,n,a,s):(g._visibility|=2,Cs(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&gd(b,n);break;case 24:xi(t,n,a,s),c&2048&&_d(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Yi(c.child,!0),Yi(n.child,!0))),xi(t,n,a,s);break;default:xi(t,n,a,s)}}function Cs(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,g=n,b=a,I=s,Q=g.flags;switch(g.tag){case 0:case 11:case 15:Cs(c,g,b,I,l),qo(8,g);break;case 23:break;case 22:var ot=g.stateNode;g.memoizedState!==null?ot._visibility&2?Cs(c,g,b,I,l):Zo(c,g):(ot._visibility|=2,Cs(c,g,b,I,l)),l&&Q&2048&&gd(g.alternate,g);break;case 24:Cs(c,g,b,I,l),l&&Q&2048&&_d(g.alternate,g);break;default:Cs(c,g,b,I,l)}n=n.sibling}}function Zo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:Zo(a,s),l&2048&&gd(s.alternate,s);break;case 24:Zo(a,s),l&2048&&_d(s.alternate,s);break;default:Zo(a,s)}n=n.sibling}}var zr=8192;function Fr(t,n,a){if(t.subtreeFlags&zr)for(t=t.child;t!==null;)E0(t,n,a),t=t.sibling}function E0(t,n,a){switch(t.tag){case 26:Fr(t,n,a),t.flags&zr&&(t.memoizedState!==null?dy(a,Ni,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&D_(a,t)));break;case 5:Fr(t,n,a),t.flags&zr&&(t=t.stateNode,(n&335544128)===n&&D_(a,t));break;case 3:case 4:var s=Ni;Ni=nl(t.stateNode.containerInfo),Fr(t,n,a),Ni=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=zr,zr=16777216,Fr(t,n,a),zr=s):Fr(t,n,a));break;case 30:if((t.flags&zr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ri===null&&(ri=new Map),ri.set(s,l)}Fr(t,n,a);break;default:Fr(t,n,a)}}function T0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ko(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];An=s,A0(s,t)}T0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)b0(t),t=t.sibling}function b0(t){switch(t.tag){case 0:case 11:case 15:Ko(t),t.flags&2048&&Ja(9,t,t.return);break;case 3:Ko(t);break;case 12:Ko(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Su(t)):Ko(t);break;default:Ko(t)}}function Su(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];An=s,A0(s,t)}T0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ja(8,n,n.return),Su(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Su(n));break;default:Su(n)}t=t.sibling}}function A0(t,n){for(;An!==null;){var a=An;switch(a.tag){case 0:case 11:case 15:Ja(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Uo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,An=s;else t:for(a=t;An!==null;){s=An;var l=s.sibling,c=s.return;if(m0(s),s===a){An=null;break t}if(l!==null){l.return=c,An=l;break t}An=c}}}var oM={getCacheForType:function(t){var n=Dn(pn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Dn(pn).controller.signal}},lM=typeof WeakMap=="function"?WeakMap:Map,Ue=0,Ye=null,Se=null,Me=0,Be=0,si=null,$a=!1,ws=!1,vd=!1,Sa=0,cn=0,tr=0,Br=0,xu=0,oi=0,Ds=0,Qo=null,$n=null,Sd=!1,Mu=0,R0=0,yu=1/0,Eu=null,er=null,rn=0,Li=null,Hr=null,Ji=0,xd=0,Md=null,C0=null,Ns=null,Us=null,Ls=null,Jo=0,Tu=null;function li(){return(Ue&2)!==0&&Me!==0?Me&-Me:xt.T!==null?Nd():xo()}function w0(){if(oi===0)if((Me&536870912)===0||ve){var t=zn;zn<<=1,(zn&3932160)===0&&(zn=262144),oi=t}else oi=536870912;return t=Nn.current,t!==null&&(t.flags|=32),oi}function Os(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=u_(ua(t.memoizedProps,a))),Us===null&&(Us=[]),Us.push(n.bind(null,s))}}function ti(t,n,a){(t===Ye&&(Be===2||Be===9)||t.cancelPendingCommit!==null)&&(Ps(t,0),nr(t,Me,oi,!1)),Ia(t,a),((Ue&2)===0||t!==Ye)&&(t===Ye&&((Ue&2)===0&&(Br|=a),cn===4&&nr(t,Me,oi,!1)),ji(t))}function D0(t,n,a){if((Ue&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Pa(t,n),l=s?fM(t,n):Ed(t,n,!0),c=s;do{if(l===0){ws&&!s&&nr(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!uM(a)){l=Ed(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var b=t;l=Qo;var I=b.current.memoizedState.isDehydrated;if(I&&(Ps(b,g).flags|=256),g=Ed(b,g,!1),g!==2&&g!==6){if(vd&&!I){b.errorRecoveryDisabledLanes|=c,Br|=c,l=4;break t}c=$n,$n=l,c!==null&&($n===null?$n=c:$n.push.apply($n,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){Ps(t,0),nr(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:nr(s,n,oi,!$a);break t;case 2:$n=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Mu+300-ft(),10<l)){if(nr(s,n,oi,!$a),ns(s,0,!0)!==0)break t;Ji=n,s.timeoutHandle=Vd(N0.bind(null,s,a,$n,Eu,Sd,n,oi,Br,Ds,$a,c,"Throttled",-0,0),l);break t}N0(s,a,$n,Eu,Sd,n,oi,Br,Ds,$a,c,null,-0,0)}}break}while(!0);ji(t)}function N0(t,n,a,s,l,c,g,b,I,Q,ot,vt,q,at){t.timeoutHandle=-1;var zt=n.subtreeFlags,Yt=(c&335544064)===c;if(vt=null,(Yt||zt&8192||(zt&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vi},ri=null,E0(n,c,vt),Yt&&(zt=vt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(zt.count++,zt.waitingForViewTransition=!0,zt=rl.bind(zt),Yt.finished.then(zt,zt))),zt=(c&62914560)===c?Mu-ft():(c&4194048)===c?R0-ft():0,zt=hy(vt,zt),zt!==null)){Ji=c,t.cancelPendingCommit=zt(B0.bind(null,t,n,c,a,s,l,g,b,I,Q,ot,vt,null,q,at)),nr(t,c,g,!Q);return}B0(t,n,c,a,s,l,g,b,I,Q,ot,vt)}function uM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],c=l.getSnapshot;l=l.value;try{if(!ii(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function nr(t,n,a,s){n=go(t,n),n&=~xu,n&=~Br,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-jt(l),g=1<<c;s[c]=-1,l&=~g}a!==0&&_o(t,a,n)}function bu(){return(Ue&6)===0?(jo(0),!1):!0}function yd(){if(Se!==null){if(Be===0)var t=Se.return;else t=Se,ha=Rr=null,Df(t),Ms=null,Po=0,t=Se;for(;t!==null;)t0(t.alternate,t),t=t.return;Se=null}}function Ps(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,LM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ji=0,yd(),Ye=t,Se=a=fa(t.current,null),Me=n,Be=0,si=null,$a=!1,ws=Pa(t,n),vd=!1,Ds=oi=xu=Br=tr=cn=0,$n=Qo=null,Sd=!1,Sa=go(t,n),Ll(),a}function U0(t,n){he=null,xt.H=au,n===xs||n===kl?(n=Bm(),Be=3):n===_f?(n=Bm(),Be=4):Be=n===qf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,si=n,Se===null&&(cn=1,ru(t,gi(n,t.current)))}function L0(){var t=Nn.current;return t===null?!0:(Me&4194048)===Me?Fn===null:(Me&62914560)===Me||(Me&536870912)!==0?t===Fn:!1}function O0(){var t=xt.H;return xt.H=au,t===null?au:t}function P0(){var t=xt.A;return xt.A=oM,t}function Au(){cn=4,$a||(Me&4194048)!==Me&&Nn.current!==null||(ws=!0),(tr&134217727)===0&&(Br&134217727)===0||Ye===null||nr(Ye,Me,oi,!1)}function Ed(t,n,a){var s=Ue;Ue|=2;var l=O0(),c=P0();(Ye!==t||Me!==n)&&(Eu=null,Ps(t,n)),n=!1;var g=cn;t:do try{if(Be!==0&&Se!==null){var b=Se,I=si;switch(Be){case 8:yd(),g=6;break t;case 3:case 2:case 9:case 6:Nn.current===null&&(n=!0);var Q=Be;if(Be=0,si=null,Is(t,b,I,Q),a&&ws){g=0;break t}break;default:Q=Be,Be=0,si=null,Is(t,b,I,Q)}}cM(),g=cn;break}catch(ot){U0(t,ot)}while(!0);return n&&t.shellSuspendCounter++,ha=Rr=null,Ue=s,xt.H=l,xt.A=c,Se===null&&(Ye=null,Me=0,Ll()),g}function cM(){for(;Se!==null;)I0(Se)}function fM(t,n){var a=Ue;Ue|=2;var s=O0(),l=P0();Ye!==t||Me!==n?(Eu=null,yu=ft()+500,Ps(t,n)):ws=Pa(t,n);t:do try{if(Be!==0&&Se!==null){n=Se;var c=si;e:switch(Be){case 1:Be=0,si=null,Is(t,n,c,1);break;case 2:case 9:if(zm(c)){Be=0,si=null,z0(n);break}n=function(){Be!==2&&Be!==9||Ye!==t||(Be=7),ji(t)},c.then(n,n);break t;case 3:Be=7;break t;case 4:Be=5;break t;case 7:zm(c)?(Be=0,si=null,z0(n)):(Be=0,si=null,Is(t,n,c,7));break;case 5:var g=null;switch(Se.tag){case 26:g=Se.memoizedState;case 5:case 27:var b=Se;if(g?C_(g):b.stateNode.complete){Be=0,si=null;var I=b.sibling;if(I!==null)Se=I;else{var Q=b.return;Q!==null?(Se=Q,Ru(Q)):Se=null}break e}}Be=0,si=null,Is(t,n,c,5);break;case 6:Be=0,si=null,Is(t,n,c,6);break;case 8:yd(),cn=6;break t;default:throw Error(r(462))}}dM();break}catch(ot){U0(t,ot)}while(!0);return ha=Rr=null,xt.H=s,xt.A=l,Ue=a,Se!==null?0:(Ye=null,Me=0,Ll(),cn)}function dM(){for(;Se!==null&&!Ct();)I0(Se)}function I0(t){var n=jg(t.alternate,t,Sa);t.memoizedProps=t.pendingProps,n===null?Ru(t):Se=n}function z0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=qg(a,n,n.pendingProps,n.type,void 0,Me);break;case 11:n=qg(a,n,n.pendingProps,n.type.render,n.ref,Me);break;case 5:Df(n);var s=n;s===Tn&&(ve?(Bl(s),s.tag===5&&s.stateNode!=null&&(Ze=s.stateNode)):(Bl(s),ve=!0));default:t0(a,n),n=Se=Am(n,Sa),n=jg(a,n,Sa)}t.memoizedProps=t.pendingProps,n===null?Ru(t):Se=n}function Is(t,n,a,s){ha=Rr=null,Df(n),Ms=null,Po=0;var l=n.return;try{if($x(t,l,n,a,Me)){cn=1,ru(t,gi(a,t.current)),Se=null;return}}catch(c){if(l!==null)throw Se=l,c;cn=1,ru(t,gi(a,t.current)),Se=null;return}n.flags&32768?(ve||s===1?t=!0:ws||(Me&536870912)!==0?t=!1:($a=t=!0,(s===2||s===9||s===3||s===6)&&(s=Nn.current,s!==null&&s.tag===13&&(s.flags|=16384))),F0(n,t)):Ru(n)}function Ru(t){var n=t;do{if((n.flags&32768)!==0){F0(n,$a);return}t=n.return;var a=iM(n.alternate,n,Sa);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);cn===0&&(cn=5)}function F0(t,n){do{var a=aM(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);cn=6,Se=null}function B0(t,n,a,s,l,c,g,b,I,Q,ot,vt){t.cancelPendingCommit=null;do Cu();while(rn!==0);if((Ue&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Ye&&(Se=Ye=null,Me=0),Hr=n,Li=t,Ji=a,Md=l,C0=s,hM(t,n,a,g,b,I,vt)}}function hM(t,n,a,s,l,c,g){var b=n.lanes|n.childLanes;if(xd=b,b|=af,rs(t,a,b,s,l,c),Us=null,(a&335544064)===a?(Ls=Gx(t),s=10262):(Ls=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,SM(z,function(){return Rd(),null})):(t.callbackNode=null,t.callbackPriority=0),hu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=xt.T,xt.T=null,l=Gt.p,Gt.p=2,c=Ue,Ue|=4;try{rM(t,n,a)}finally{Ue=c,Gt.p=l,xt.T=s}}rn=1,hu?Ns=BM(g,t.containerInfo,Ls,Td,bd,mM,Ad,Rd,pM):(Td(),bd(),Ad())}function pM(t){if(rn!==0){var n=Li.onRecoverableError;n(t,{componentStack:null})}}function mM(){rn===3&&(rn=0,M0(Hr,Li),rn=4)}function Td(){if(rn===1){rn=0;var t=Li,n=Hr,a=Ji,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=xt.T,xt.T=null;var l=Gt.p;Gt.p=2;var c=Ue;Ue|=4;try{Yo=gu=!1,S0(n,t,a),a=Bd;var g=gm(t.containerInfo),b=a.focusedElem,I=a.selectionRange;if(g!==b&&b&&b.ownerDocument&&mm(b.ownerDocument.documentElement,b)){if(I!==null&&jc(b)){var Q=I.start,ot=I.end;if(ot===void 0&&(ot=Q),"selectionStart"in b)b.selectionStart=Q,b.selectionEnd=Math.min(ot,b.value.length);else{var vt=b.ownerDocument||document,q=vt&&vt.defaultView||window;if(q.getSelection){var at=q.getSelection(),zt=b.textContent.length,Yt=Math.min(I.start,zt),pe=I.end===void 0?Yt:Math.min(I.end,zt);!at.extend&&Yt>pe&&(g=pe,pe=Yt,Yt=g);var K=pm(b,Yt),H=pm(b,pe);if(K&&H&&(at.rangeCount!==1||at.anchorNode!==K.node||at.anchorOffset!==K.offset||at.focusNode!==H.node||at.focusOffset!==H.offset)){var j=vt.createRange();j.setStart(K.node,K.offset),at.removeAllRanges(),Yt>pe?(at.addRange(j),at.extend(H.node,H.offset)):(j.setEnd(H.node,H.offset),at.addRange(j))}}}}for(vt=[],at=b;at=at.parentNode;)at.nodeType===1&&vt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<vt.length;b++){var gt=vt[b];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}ks=!!Fd,Bd=Fd=null}finally{Ue=c,Gt.p=l,xt.T=s}}t.current=n,rn=2}}function bd(){if(rn===2){rn=0;var t=Li,n=Hr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=xt.T,xt.T=null;var s=Gt.p;Gt.p=2;var l=Ue;Ue|=4;try{h0(t,n.alternate,n)}finally{Ue=l,Gt.p=s,xt.T=a}}rn=3}}function Ad(){if(rn===4||rn===3){rn=0;var t=Ns;Ns=null,Lt();var n=Li,a=Hr,s=Ji,l=C0,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?rn=5:(rn=0,Hr=Li=null,H0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(er=null),ss(s),a=a.stateNode,Zt&&typeof Zt.onCommitFiberRoot=="function")try{Zt.onCommitFiberRoot(Ot,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=xt.T,c=Gt.p,Gt.p=2,xt.T=null;try{for(var g=n.onRecoverableError,b=0;b<l.length;b++){var I=l[b];g(I.value,{componentStack:I.stack})}}finally{xt.T=a,Gt.p=c}}if(l=Us,g=Ls,Ls=null,l!==null&&(Us=null,g===null&&(g=[]),t!==null))for(I=0;I<l.length;I++)a=(0,l[I])(g),a!==void 0&&t.finished.finally(a);(Ji&3)!==0&&Cu(),ji(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===Tu?Jo++:(Jo=0,Tu=n):(Jo=0,Tu=null),jo(0)}}function H0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Uo(n)))}function Cu(){return Ns!==null&&(Ns.skipTransition(),Ns=null),Td(),bd(),Ad(),Rd()}function Rd(){if(rn!==5)return!1;var t=Li,n=xd;xd=0;var a=ss(Ji),s=xt.T,l=Gt.p;try{Gt.p=32>a?32:a,xt.T=null,a=Md,Md=null;var c=Li,g=Ji;if(rn=0,Hr=Li=null,Ji=0,(Ue&6)!==0)throw Error(r(331));var b=Ue;if(Ue|=4,b0(c.current),y0(c,c.current,g,a),Ue=b,jo(0,!1),Zt&&typeof Zt.onPostCommitFiberRoot=="function")try{Zt.onPostCommitFiberRoot(Ot,c)}catch{}return!0}finally{Gt.p=l,xt.T=s,H0(t,n)}}function G0(t,n,a){n=gi(a,n),n=kf(t.stateNode,n,2),t=Ya(t,n,2),t!==null&&(Ia(t,2),ji(t))}function He(t,n,a){if(t.tag===3)G0(t,t,a);else for(;n!==null;){if(n.tag===3){G0(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(er===null||!er.has(s))){t=gi(a,t),a=zg(2),s=Ya(n,a,2),s!==null&&(Fg(a,s,n,t),Ia(s,2),ji(s));break}}n=n.return}}function Cd(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new lM;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(vd=!0,l.add(a),t=gM.bind(null,t,n,a),n.then(t,t))}function gM(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ye===t&&(Me&a)===a&&((cn===4||cn===3&&(Me&62914560)===Me&&300>ft()-Mu)&&(Ue&2)===0?Ps(t,0):xu|=a,Ds===Me&&(Ds=0)),ji(t)}function V0(t,n){n===0&&(n=is()),t=Tr(t,n),t!==null&&(Ia(t,n),ji(t))}function _M(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),V0(t,a)}function vM(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),V0(t,a)}function SM(t,n){return Et(t,n)}var zs=null,Fs=null,wd=!1,wu=!1,Dd=!1,ir=0;function ji(t){t!==Fs&&t.next===null&&(Fs===null?zs=Fs=t:Fs=Fs.next=t),wu=!0,wd||(wd=!0,MM())}function jo(t,n){if(!Dd&&wu){Dd=!0;do for(var a=!1,s=zs;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var g=s.suspendedLanes,b=s.pingedLanes;c=(1<<31-jt(42|t)+1)-1,c&=l&~(g&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,W0(s,c))}else c=Me,c=ns(s,s===Ye?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||Pa(s,c)||(a=!0,W0(s,c));s=s.next}while(a);Dd=!1}}function xM(){X0()}function X0(){wu=wd=!1;var t=0;ir!==0&&UM()&&(t=ir);for(var n=ft(),a=null,s=zs;s!==null;){var l=s.next,c=k0(s,n);c===0?(s.next=null,a===null?zs=l:a.next=l,l===null&&(Fs=a)):(a=s,(t!==0||(c&3)!==0)&&(wu=!0)),s=l}rn!==0&&rn!==5||jo(t),ir!==0&&(ir=0)}function k0(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-jt(c),b=1<<g,I=l[g];I===-1?((b&a)===0||(b&s)!==0)&&(l[g]=sa(b,n)):I<=n&&(t.expiredLanes|=b),c&=~b}if(n=Ye,a=Me,a=ns(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Be===2||Be===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&_t(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Pa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&_t(s),ss(a)){case 2:case 8:a=qt;break;case 32:a=z;break;case 268435456:a=Tt;break;default:a=z}return s=q0.bind(null,t),a=Et(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&_t(s),t.callbackPriority=2,t.callbackNode=null,2}function q0(t,n){if(rn!==0&&rn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Cu()&&t.callbackNode!==a)return null;var s=Me;return s=ns(t,t===Ye?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(D0(t,s,n),k0(t,ft()),t.callbackNode!=null&&t.callbackNode===a?q0.bind(null,t):null)}function W0(t,n){if(Cu())return null;D0(t,n,!0)}function MM(){OM(function(){(Ue&6)!==0?Et(wt,xM):X0()})}function Nd(){if(ir===0){var t=Dr;t===0&&(t=Je,Je<<=1,(Je&261888)===0&&(Je=256)),ir=t}return ir}function Y0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:bl(t)}function yM(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var c=Y0((l[wn]||null).action),g=s.submitter;g&&(n=(n=g[wn]||null)?Y0(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var b=new wl("action","action",null,s,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ir!==0){var I=new FormData(l,g);Bf(a,{pending:!0,data:I,method:l.method,action:c},null,I)}}else typeof c=="function"&&(b.preventDefault(),I=new FormData(l,g),Bf(a,{pending:!0,data:I,method:l.method,action:c},c,I))},currentTarget:l}]})}}for(var Ud=0;Ud<nf.length;Ud++){var Ld=nf[Ud],EM=Ld.toLowerCase(),TM=Ld[0].toUpperCase()+Ld.slice(1);wi(EM,"on"+TM)}wi(Sm,"onAnimationEnd"),wi(xm,"onAnimationIteration"),wi(Mm,"onAnimationStart"),wi("dblclick","onDoubleClick"),wi("focusin","onFocus"),wi("focusout","onBlur"),wi(Lx,"onTransitionRun"),wi(Ox,"onTransitionStart"),wi(Px,"onTransitionCancel"),wi(ym,"onTransitionEnd"),nn("onMouseEnter",["mouseout","mouseover"]),nn("onMouseLeave",["mouseout","mouseover"]),nn("onPointerEnter",["pointerout","pointerover"]),nn("onPointerLeave",["pointerout","pointerover"]),Te("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Te("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Te("onBeforeInput",["compositionend","keypress","textInput","paste"]),Te("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Te("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Te("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),bM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($o));function Z0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var g=s.length-1;0<=g;g--){var b=s[g],I=b.instance,Q=b.currentTarget;if(b=b.listener,I!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=Q;try{c(l)}catch(ot){Ul(ot)}l.currentTarget=null,c=I}else for(g=0;g<s.length;g++){if(b=s[g],I=b.instance,Q=b.currentTarget,b=b.listener,I!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=Q;try{c(l)}catch(ot){Ul(ot)}l.currentTarget=null,c=I}}}}function xe(t,n){var a=n[V];a===void 0&&(a=n[V]=new Set);var s=t+"__bubble";a.has(s)||(K0(n,t,2,!1),a.add(s))}function Od(t,n,a){var s=0;n&&(s|=4),K0(a,t,s,n)}var Du="_reactListening"+Math.random().toString(36).slice(2);function Pd(t){if(!t[Du]){t[Du]=!0,je.forEach(function(a){a!=="selectionchange"&&(bM.has(a)||Od(a,!1,t),Od(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Du]||(n[Du]=!0,Od("selectionchange",!1,n))}}function K0(t,n,a,s){switch(F_(n)){case 2:var l=_y;break;case 8:l=vy;break;default:l=eh}a=l.bind(null,n,a,t),l=void 0,!Vc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Id(t,n,a,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var b=s.stateNode.containerInfo;if(b===l)break;if(g===4)for(g=s.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;b!==null;){if(g=It(b),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){s=c=g;continue t}b=b.parentNode}}s=s.return}Kp(function(){var Q=c,ot=Hc(a),vt=[];t:{var q=Em.get(t);if(q!==void 0){var at=wl,zt=t;switch(t){case"keypress":if(Rl(a)===0)break t;case"keydown":case"keyup":at=ux;break;case"focusin":zt="focus",at=Wc;break;case"focusout":zt="blur",at=Wc;break;case"beforeblur":case"afterblur":at=Wc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=jp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=JS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=px;break;case Sm:case xm:case Mm:at=tx;break;case ym:at=gx;break;case"scroll":case"scrollend":at=KS;break;case"wheel":at=vx;break;case"copy":case"cut":case"paste":at=nx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=tm;break;case"submit":at=dx;break;case"toggle":case"beforetoggle":at=xx}var Yt=(n&4)!==0,pe=!Yt&&(t==="scroll"||t==="scrollend"),K=Yt?q!==null?q+"Capture":null:q;Yt=[];for(var H=Q,j;H!==null;){var gt=H;if(j=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||j===null||K===null||(gt=Mo(H,K),gt!=null&&Yt.push(tl(H,gt,j))),pe)break;H=H.return}0<Yt.length&&(q=new at(q,zt,null,a,ot),vt.push({event:q,listeners:Yt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",at&&a!==Bc&&(zt=a.relatedTarget||a.fromElement)&&(It(zt)||zt[R]))break t;(q||at)&&(zt=ot.window===ot?ot:(at=ot.ownerDocument)?at.defaultView||at.parentWindow:window,q?(at=a.relatedTarget||a.toElement,q=Q,at=at?It(at):null,at!==null&&(pe=f(at),Yt=at.tag,at!==pe||Yt!==5&&Yt!==27&&Yt!==6)&&(at=null)):(q=null,at=Q),q!==at&&(Yt=jp,gt="onMouseLeave",K="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=tm,gt="onPointerLeave",K="onPointerEnter",H="pointer"),pe=q==null?zt:$t(q),j=at==null?zt:$t(at),zt=new Yt(gt,H+"leave",q,a,ot),zt.target=pe,zt.relatedTarget=j,gt=null,It(ot)===Q&&(Yt=new Yt(K,H+"enter",at,a,ot),Yt.target=j,Yt.relatedTarget=pe,gt=Yt),pe=gt,Yt=q&&at?U(q,at,AM):null,q!==null&&Q0(vt,zt,q,Yt,!1),at!==null&&pe!==null&&Q0(vt,pe,at,Yt,!0)))}t:{if(q=Q?$t(Q):window,at=q.nodeName&&q.nodeName.toLowerCase(),at==="select"||at==="input"&&q.type==="file")var kt=lm;else if(sm(q))if(um)kt=Dx;else{kt=Cx;var ye=Rx}else at=q.nodeName,!at||at.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?Q&&Fc(Q.elementType)&&(kt=lm):kt=wx;if(kt&&(kt=kt(t,Q))){om(vt,kt,a,ot);break t}ye&&ye(t,q,Q)}switch(ye=Q?$t(Q):window,t){case"focusin":(sm(ye)||ye.contentEditable==="true")&&(ds=ye,$c=Q,wo=null);break;case"focusout":wo=$c=ds=null;break;case"mousedown":tf=!0;break;case"contextmenu":case"mouseup":case"dragend":tf=!1,_m(vt,a,ot);break;case"selectionchange":if(Ux)break;case"keydown":case"keyup":_m(vt,a,ot)}var Jt;if(Zc)t:{switch(t){case"compositionstart":var ae="onCompositionStart";break t;case"compositionend":ae="onCompositionEnd";break t;case"compositionupdate":ae="onCompositionUpdate";break t}ae=void 0}else fs?am(t,a)&&(ae="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ae="onCompositionStart");ae&&(em&&a.locale!=="ko"&&(fs||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&fs&&(Jt=Qp()):(Fa=ot,Xc="value"in Fa?Fa.value:Fa.textContent,fs=!0)),ye=Nu(Q,ae),0<ye.length&&(ae=new $p(ae,t,null,a,ot),vt.push({event:ae,listeners:ye}),Jt?ae.data=Jt:(Jt=rm(a),Jt!==null&&(ae.data=Jt)))),(Jt=yx?Ex(t,a):Tx(t,a))&&(ae=Nu(Q,"onBeforeInput"),0<ae.length&&(ye=new $p("onBeforeInput","beforeinput",null,a,ot),vt.push({event:ye,listeners:ae}),ye.data=Jt)),yM(vt,t,Q,a,ot)}Z0(vt,n)})}function tl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Nu(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Mo(t,a),l!=null&&s.unshift(tl(t,l,c)),l=Mo(t,n),l!=null&&s.push(tl(t,l,c))),t.tag===3)return s;t=t.return}return[]}function AM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Q0(t,n,a,s,l){for(var c=n._reactName,g=[];a!==null&&a!==s;){var b=a,I=b.alternate,Q=b.stateNode;if(b=b.tag,I!==null&&I===s)break;b!==5&&b!==26&&b!==27||Q===null||(I=Q,l?(Q=Mo(a,c),Q!=null&&g.unshift(tl(a,Q,I))):l||(Q=Mo(a,c),Q!=null&&g.push(tl(a,Q,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var RM=/\r\n?/g,CM=/\u0000|\uFFFD/g;function J0(t){return(typeof t=="string"?t:""+t).replace(RM,`
`).replace(CM,"")}function j0(t,n){return n=J0(n),J0(t)===n}function Ge(t,n,a,s,l,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||ls(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&ls(t,""+s);else return;break;case"className":hi(t,"class",s);break;case"tabIndex":hi(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":hi(t,a,s);break;case"style":Yp(t,s,c);return;case"data":if(n!=="object"){hi(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=bl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ge(t,n,"name",l.name,l,null),Ge(t,n,"formEncType",l.formEncType,l,null),Ge(t,n,"formMethod",l.formMethod,l,null),Ge(t,n,"formTarget",l.formTarget,l,null)):(Ge(t,n,"encType",l.encType,l,null),Ge(t,n,"method",l.method,l,null),Ge(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=bl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Vi);return;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=bl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":xe("beforetoggle",t),xe("toggle",t),ei(t,"popover",s);break;case"xlinkActuate":ce(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ce(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ce(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ce(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ce(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ce(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ce(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ce(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ce(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":ei(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=YS.get(a)||a,ei(t,a,s);else return}se=!0}function zd(t,n,a,s,l,c){switch(a){case"style":Yp(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")ls(t,s);else if(typeof s=="number"||typeof s=="bigint")ls(t,""+s);else return;break;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Vi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Fe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[wn]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,l);break t}se=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):ei(t,a,s)}return}se=!0}function On(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",t),xe("load",t);var s=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var g=a[c];if(g!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ge(t,n,c,g,a,null)}}l&&Ge(t,n,"srcSet",a.srcSet,a,null),s&&Ge(t,n,"src",a.src,a,null);return;case"input":xe("invalid",t);var b=c=g=l=null,I=null,Q=null;for(s in a)if(a.hasOwnProperty(s)){var ot=a[s];if(ot!=null)switch(s){case"name":l=ot;break;case"type":g=ot;break;case"checked":I=ot;break;case"defaultChecked":Q=ot;break;case"value":c=ot;break;case"defaultValue":b=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(r(137,n));break;default:Ge(t,n,s,ot,a,null)}}Xp(t,c,b,I,Q,g,l,!1);return;case"select":xe("invalid",t),s=g=c=null;for(l in a)if(a.hasOwnProperty(l)&&(b=a[l],b!=null))switch(l){case"value":c=b;break;case"defaultValue":g=b;break;case"multiple":s=b;default:Ge(t,n,l,b,a,null)}n=c,a=g,t.multiple=!!s,n!=null?os(t,!!s,n,!1):a!=null&&os(t,!!s,a,!0);return;case"textarea":xe("invalid",t),c=l=s=null;for(g in a)if(a.hasOwnProperty(g)&&(b=a[g],b!=null))switch(g){case"value":s=b;break;case"defaultValue":l=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:Ge(t,n,g,b,a,null)}qp(t,s,l,c);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(s=a[I],s!=null))switch(I){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ge(t,n,I,s,a,null)}return;case"dialog":xe("beforetoggle",t),xe("toggle",t),xe("cancel",t),xe("close",t);break;case"iframe":case"object":xe("load",t);break;case"video":case"audio":for(s=0;s<$o.length;s++)xe($o[s],t);break;case"image":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"embed":case"source":case"link":xe("error",t),xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(s=a[Q],s!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ge(t,n,Q,s,a,null)}return;default:if(Fc(n)){for(ot in a)a.hasOwnProperty(ot)&&(s=a[ot],s!==void 0&&zd(t,n,ot,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&Ge(t,n,b,s,a,null))}var wM={};function DM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,b=null,I=null,Q=null,ot=null;for(at in a){var vt=a[at];if(a.hasOwnProperty(at)&&vt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":I=vt;default:s.hasOwnProperty(at)||Ge(t,n,at,null,s,vt)}}for(var q in s){var at=s[q];if(vt=a[q],s.hasOwnProperty(q)&&(at!=null||vt!=null))switch(q){case"type":at!==vt&&(se=!0),c=at;break;case"name":at!==vt&&(se=!0),l=at;break;case"checked":at!==vt&&(se=!0),Q=at;break;case"defaultChecked":at!==vt&&(se=!0),ot=at;break;case"value":at!==vt&&(se=!0),g=at;break;case"defaultValue":at!==vt&&(se=!0),b=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(r(137,n));break;default:at!==vt&&Ge(t,n,q,at,s,vt)}}Ic(t,g,b,I,Q,ot,c,l);return;case"select":at=g=b=q=null;for(c in a)if(I=a[c],a.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":at=I;default:s.hasOwnProperty(c)||Ge(t,n,c,null,s,I)}for(l in s)if(c=s[l],I=a[l],s.hasOwnProperty(l)&&(c!=null||I!=null))switch(l){case"value":c!==I&&(se=!0),q=c;break;case"defaultValue":c!==I&&(se=!0),b=c;break;case"multiple":c!==I&&(se=!0),g=c;default:c!==I&&Ge(t,n,l,c,s,I)}n=b,a=g,s=at,q!=null?os(t,!!a,q,!1):!!s!=!!a&&(n!=null?os(t,!!a,n,!0):os(t,!!a,a?[]:"",!1));return;case"textarea":at=q=null;for(b in a)if(l=a[b],a.hasOwnProperty(b)&&l!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ge(t,n,b,null,s,l)}for(g in s)if(l=s[g],c=a[g],s.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(se=!0),q=l;break;case"defaultValue":l!==c&&(se=!0),at=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&Ge(t,n,g,l,s,c)}kp(t,q,at);return;case"option":for(var zt in a)if(q=a[zt],a.hasOwnProperty(zt)&&q!=null&&!s.hasOwnProperty(zt))switch(zt){case"selected":t.selected=!1;break;default:Ge(t,n,zt,null,s,q)}for(I in s)if(q=s[I],at=a[I],s.hasOwnProperty(I)&&q!==at&&(q!=null||at!=null))switch(I){case"selected":q!==at&&(se=!0),t.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:Ge(t,n,I,q,s,at)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)q=a[Yt],a.hasOwnProperty(Yt)&&q!=null&&!s.hasOwnProperty(Yt)&&Ge(t,n,Yt,null,s,q);for(Q in s)if(q=s[Q],at=a[Q],s.hasOwnProperty(Q)&&q!==at&&(q!=null||at!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(r(137,n));break;default:Ge(t,n,Q,q,s,at)}return;default:if(Fc(n)){for(var pe in a)q=a[pe],a.hasOwnProperty(pe)&&q!==void 0&&!s.hasOwnProperty(pe)&&zd(t,n,pe,void 0,s,q);for(ot in s)q=s[ot],at=a[ot],!s.hasOwnProperty(ot)||q===at||q===void 0&&at===void 0||zd(t,n,ot,q,s,at);return}}for(var K in a)q=a[K],a.hasOwnProperty(K)&&q!=null&&!s.hasOwnProperty(K)&&Ge(t,n,K,null,s,q);for(vt in s)q=s[vt],at=a[vt],!s.hasOwnProperty(vt)||q===at||q==null&&at==null||Ge(t,n,vt,q,s,at)}function $0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function NM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],c=l.transferSize,g=l.initiatorType,b=l.duration;if(c&&b&&$0(g)){for(g=0,b=l.responseEnd,s+=1;s<a.length;s++){var I=a[s],Q=I.startTime;if(Q>b)break;var ot=I.transferSize,vt=I.initiatorType;ot&&$0(vt)&&(I=I.responseEnd,g+=ot*(I<b?1:(b-Q)/(I-Q)))}if(--s,n+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Fd=null,Bd=null;function el(t){return t.nodeType===9?t:t.ownerDocument}function t_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function e_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function n_(t,n,a,s){return a=el(a).createElement(t),a[Sn]=s,a[wn]=n,On(a,t,n),Ft(a),a}function Hd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Gd=null;function UM(){var t=window.event;return t&&t.type==="popstate"?t===Gd?!1:(Gd=t,!0):(Gd=null,!1)}var Vd=typeof setTimeout=="function"?setTimeout:void 0,LM=typeof clearTimeout=="function"?clearTimeout:void 0,i_=typeof Promise=="function"?Promise:void 0,a_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Vd,OM=typeof queueMicrotask=="function"?queueMicrotask:typeof i_<"u"?function(t){return i_.resolve(null).then(t).catch(PM)}:Vd;function PM(t){setTimeout(function(){throw t})}function ar(t){return t==="head"}function r_(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),qs(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Qd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Qd(a);for(var c=a.firstChild;c;){var g=c.nextSibling,b=c.nodeName;c[Rt]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=g}}else a==="body"&&Qd(t.ownerDocument.body);a=l}while(a);qs(n)}function s_(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function o_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function l_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function IM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Xd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return IM(n,a,t)}function zM(t){return t.documentElement.clientHeight}function FM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function BM(t,n,a,s,l,c,g,b,I){var Q=n.nodeType===9?n:n.ownerDocument;try{var ot=Q.startViewTransition({update:function(){var q=Q.defaultView,at=q.navigation&&q.navigation.transition,zt=Q.fonts.status;s();var Yt=[];if(zt==="loaded"&&(zM(Q),Q.fonts.status==="loading"&&Yt.push(Q.fonts.ready)),zt=Yt.length,t!==null)for(var pe=t.suspenseyImages,K=0,H=0;H<pe.length;H++){var j=pe[H];if(!j.complete){var gt=j.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<q.innerHeight&&gt.left<q.innerWidth){if(K+=w_(j),K>Ou){Yt.length=zt;break}j=new Promise(FM.bind(j)),Yt.push(j)}}}if(0<Yt.length)return q=Promise.race([Promise.all(Yt),new Promise(function(kt){return setTimeout(kt,500)})]).then(l,l),(at?Promise.allSettled([at.finished,q]):q).then(c,c);if(l(),at)return at.finished.then(c,c);c()},types:a});Q.__reactViewTransition=ot;var vt=[];return ot.ready.then(function(){for(var q=Q.documentElement.getAnimations({subtree:!0}),at=0;at<q.length;at++){var zt=q[at],Yt=zt.effect,pe=Yt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){vt.push(zt),zt=Yt.getKeyframes();for(var K=pe=void 0,H=!0,j=0;j<zt.length;j++){var gt=zt[j],kt=gt.width;if(pe===void 0)pe=kt;else if(pe!==kt){H=!1;break}if(kt=gt.height,K===void 0)K=kt;else if(K!==kt){H=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}H&&pe!==void 0&&K!==void 0&&(Yt.setKeyframes(zt),H=getComputedStyle(Yt.target,Yt.pseudoElement),H.width!==pe||H.height!==K)&&(H=zt[0],H.width=pe,H.height=K,H=zt[zt.length-1],H.width=pe,H.height=K,Yt.setKeyframes(zt))}}g()},function(q){Q.__reactViewTransition===ot&&(Q.__reactViewTransition=null);try{if(typeof q=="object"&&q!==null)switch(q.name){case"InvalidStateError":(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null)}q!==null&&I(q)}finally{s(),l(),g()}}),ot.finished.finally(function(){for(var q=0;q<vt.length;q++)vt[q].cancel();Q.__reactViewTransition===ot&&(Q.__reactViewTransition=null),b()}),ot}catch{return s(),l(),g(),null}}function Gr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Gr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:x({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Gr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[l])}return s},Gr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function u_(t){return{name:t,group:new Gr("group",t),imagePair:new Gr("image-pair",t),old:new Gr("old",t),new:new Gr("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(f_(c,t,n,a)===-1){var g=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(l=g.removeEventListener.bind(g,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=Bs(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:l}),_(this._fragmentFiber.child,!1,HM,t,b,s)}this._eventListeners=c}};function HM(t,n,a,s){return M(t).addEventListener(n,a,s),!1}ui.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=f_(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var c=l.cleanup;l=Bs(l.optionsOrUseCapture),_(this._fragmentFiber.child,!1,GM,t,a,l),s.splice(n,1),c!==null&&c()}};function GM(t,n,a,s){return M(t).removeEventListener(n,a,s),!1}function Bs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function c_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function f_(t,n,a,s){if(t.length===0)return-1;s=c_(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&c_(c.optionsOrUseCapture)===s)return l}return-1}ui.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];s.addEventListener(c.type,c.attachedListener,Bs(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],s.removeEventListener(c.type,c.attachedListener,Bs(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){_(this._fragmentFiber.child,!0,d_,t,void 0,void 0)};function d_(t,n){return t.tag===6?!1:(t=M(t),$M(t,n))}ui.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,kd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!d_(n[a],t);a--);};function kd(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=M(t),t=el(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,VM,t,void 0,void 0))};function VM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,XM,t,void 0,void 0)};function XM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,kM,t,void 0,void 0);for(var a=n=0;a<Oi.length;a++){var s=Oi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Oi[n++]=s}Oi.length=n}};function kM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Oi=[],qd=!1;function qM(t,n,a){Oi.push({fragmentInstance:t,observer:n,instance:a}),qd||(qd=!0,ty(function(){qd=!1;var s=Oi;Oi=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,WM,t,void 0,void 0),t};function WM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,kd,a,void 0,void 0);var s=M(n);if(a.length===0){if(a=s,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),l=M(a[a.length-1]);var c=E(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=s&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||I||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||YM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function YM(t,n,a,s,l){var c=It(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=v(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=U(a,c,P),n===null?n=!1:(_(n,!0,F,c,a),c=y,y=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=U(s,c,P),n===null?n=!1:(_(n,!0,O,c,s),c=y,N=y=null,n=c!==null)),n):!1}function h_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];_(this._fragmentFiber.child,!1,kd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||v(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=M(s),h_(t,a);return}if(s=M(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=M(l),h_(l,a)):M(l).scrollIntoView(t),s+=a?-1:1}};function ZM(t,n){return t=M(t),p_(t,n),!1}function p_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function m_(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,Bs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var g=0,b=0;b<Oi.length;b++){var I=Oi[b];(I.fragmentInstance!==n||I.observer!==c||I.instance!==t)&&(Oi[g++]=I)}Oi.length=g,c.observe(t)}),p_(t,n))}function KM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,Bs(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?qM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Wd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Wd(a),Dt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function QM(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Rt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Mi(t.nextSibling),t===null)break}return null}function JM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Mi(t.nextSibling),t===null))return null;return t}function g_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Mi(t.nextSibling),t===null))return null;return t}function Yd(t){return t.data==="$?"||t.data==="$~"}function Zd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function jM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Kd=null;function __(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Mi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function v_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function $M(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function ty(t){a_(function(){a_(function(n){return t(n)})})}function S_(t,n,a){switch(n=el(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function x_(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Ge(t,n,s,null,wM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Vi&&(t.onclick=null),Dt(t)}function Qd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Dt(t)}var yi=new Map,M_=new Set;function nl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var xa=Gt.d;Gt.d={f:ey,r:ny,D:iy,C:ay,L:ry,m:sy,X:ly,S:oy,M:uy};function ey(){var t=xa.f(),n=bu();return t||n}function ny(t){var n=Qt(t);n!==null&&n.tag===5&&n.type==="form"?Eg(n):xa.r(t)}var Hs=typeof document>"u"?null:document;function y_(t,n,a){var s=Hs;if(s&&typeof n=="string"&&n){var l=pi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),M_.has(l)||(M_.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),On(n,"link",t),Ft(n),s.head.appendChild(n)))}}function iy(t){xa.D(t),y_("dns-prefetch",t,null)}function ay(t,n){xa.C(t,n),y_("preconnect",t,n)}function ry(t,n,a){xa.L(t,n,a);var s=Hs;if(s&&t&&n){var l='link[rel="preload"][as="'+pi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+pi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+pi(a.imageSizes)+'"]')):l+='[href="'+pi(t)+'"]';var c=l;switch(n){case"style":c=Gs(t);break;case"script":c=Vs(t)}if(!(yi.has(c)||(t=x({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),yi.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(il(c))||n==="script"&&s.querySelector(al(c))))){var g=s.createElement("link");On(g,"link",t),n==="style"&&(g[Xt]=!0,g.onload=g.onerror=function(){me(g)}),Ft(g),s.head.appendChild(g)}}}function sy(t,n){xa.m(t,n);var a=Hs;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+pi(s)+'"][href="'+pi(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Vs(t)}if(!yi.has(c)&&(t=x({rel:"modulepreload",href:t},n),yi.set(c,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(al(c)))return}s=a.createElement("link"),On(s,"link",t),Ft(s),a.head.appendChild(s)}}}function oy(t,n,a){xa.S(t,n,a);var s=Hs;if(s&&t){var l=ue(s).hoistableStyles,c=Gs(t);n=n||"default";var g=l.get(c);if(!g){var b={loading:0,preload:null};if(g=s.querySelector(il(c)))b.loading=5;else{t=x({rel:"stylesheet",href:t,"data-precedence":n},a),(a=yi.get(c))&&Jd(t,a);var I=g=s.createElement("link");Ft(I),On(I,"link",t),I._p=new Promise(function(Q,ot){I.onload=Q,I.onerror=ot}),I.addEventListener("load",function(){b.loading|=1}),I.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Uu(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:b},l.set(c,g)}}}function ly(t,n){xa.X(t,n);var a=Hs;if(a&&t){var s=ue(a).hoistableScripts,l=Vs(t),c=s.get(l);c||(c=a.querySelector(al(l)),c||(t=x({src:t,async:!0},n),(n=yi.get(l))&&jd(t,n),c=a.createElement("script"),Ft(c),On(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function uy(t,n){xa.M(t,n);var a=Hs;if(a&&t){var s=ue(a).hoistableScripts,l=Vs(t),c=s.get(l);c||(c=a.querySelector(al(l)),c||(t=x({src:t,async:!0,type:"module"},n),(n=yi.get(l))&&jd(t,n),c=a.createElement("script"),Ft(c),On(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function E_(t,n,a,s){var l=(l=ln.current)?nl(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Gs(a.href),n=ue(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Gs(a.href);var c=ue(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector(il(t)))?c._p||(g.instance=c,g.state.loading=5):(c=yi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yi.set(t,c)),cy(l,t,c,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Vs(a),n=ue(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Gs(t){return'href="'+pi(t)+'"'}function il(t){return'link[rel="stylesheet"]['+t+"]"}function T_(t){return x({},t,{"data-precedence":t.precedence,precedence:null})}function cy(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xt]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Xt]=!0,n.onload=n.onerror=me.bind(null,n),On(n,"link",a),Ft(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Vs(t){return'[src="'+pi(t)+'"]'}function al(t){return"script[async]"+t}function b_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+pi(a.href)+'"]');if(s)return n.instance=s,Ft(s),s;var l=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Ft(s),On(s,"style",l),Uu(s,a.precedence,t),n.instance=s;case"stylesheet":l=Gs(a.href);var c=t.querySelector(il(l));if(c)return n.state.loading|=4,n.instance=c,Ft(c),c;s=T_(a),(l=yi.get(l))&&Jd(s,l),c=(t.ownerDocument||t).createElement("link"),Ft(c);var g=c;return g._p=new Promise(function(b,I){g.onload=b,g.onerror=I}),On(c,"link",s),n.state.loading|=4,Uu(c,a.precedence,t),n.instance=c;case"script":return c=Vs(a.src),(l=t.querySelector(al(c)))?(n.instance=l,Ft(l),l):(s=a,(l=yi.get(c))&&(s=x({},a),jd(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ft(l),On(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Uu(s,a.precedence,t));return n.instance}function Uu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,g=0;g<s.length;g++){var b=s[g];if(b.dataset.precedence===n)c=b;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Jd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function jd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Lu=null;function A_(t,n,a){if(Lu===null){var s=new Map,l=Lu=new Map;l.set(a,s)}else l=Lu,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Rt]||c[Sn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=t+g;var b=s.get(g);b?b.push(c):s.set(g,[c])}}return s}function $d(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function fy(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function R_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function C_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function w_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function D_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=w_(n),t.suspenseyImages.push(n)),t=py.bind(t),n.decode().then(t,t))}function dy(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Gs(s.href),c=n.querySelector(il(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=rl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Ft(c);return}c=n.ownerDocument||n,s=T_(s),(l=yi.get(l))&&Jd(s,l),c=c.createElement("link"),Ft(c);var g=c;g._p=new Promise(function(b,I){g.onload=b,g.onerror=I}),On(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=rl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Ou=0;function hy(t,n){return t.stylesheets&&t.count===0&&Iu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Iu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Ou===0&&(Ou=62500*NM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Iu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Ou?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function N_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Iu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function rl(){this.count--,N_(this)}function py(){this.imgCount--,N_(this)}var Pu=null;function Iu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Pu=new Map,n.forEach(my,t),Pu=null,rl.call(t))}function my(t,n){if(!(n.state.loading&4)){var a=Pu.get(t);if(a)var s=a.get(null);else{a=new Map,Pu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),s=g)}s&&a.set(null,s)}l=n.instance,g=l.getAttribute("data-precedence"),c=a.get(g)||s,c===s&&a.set(null,l),a.set(g,l),this.count++,s=rl.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Xs={$$typeof:$,Provider:null,Consumer:null,_currentValue:Ae,_currentValue2:Ae,_threadCount:0};function gy(t,n,a,s,l,c,g,b,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=as(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=as(0),this.hiddenUpdates=as(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function U_(t,n,a,s,l,c,g,b,I,Q,ot,vt){return t=new gy(t,n,a,g,I,Q,ot,vt,b),n=1,c===!0&&(n|=24),c=Qn(3,null,null,n),t.current=c,c.stateNode=t,n=pf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},vf(c),t}function L_(t){return t?(t=ms,t):ms}function O_(t,n,a,s,l,c){l=L_(l),s.context===null?s.context=l:s.pendingContext=l,s=Wa(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Ya(t,s,n),a!==null&&(ti(a,t,n),Io(a,t,n))}function P_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function th(t,n){P_(t,n),(t=t.alternate)&&P_(t,n)}function I_(t){if(t.tag===13||t.tag===31){var n=Tr(t,67108864);n!==null&&ti(n,t,67108864),th(t,67108864)}}function z_(t){if(t.tag===13||t.tag===31){var n=li();n=So(n);var a=Tr(t,n);a!==null&&ti(a,t,n),th(t,n)}}var ks=!0;function _y(t,n,a,s){var l=xt.T;xt.T=null;var c=Gt.p;try{Gt.p=2,eh(t,n,a,s)}finally{Gt.p=c,xt.T=l}}function vy(t,n,a,s){var l=xt.T;xt.T=null;var c=Gt.p;try{Gt.p=8,eh(t,n,a,s)}finally{Gt.p=c,xt.T=l}}function eh(t,n,a,s){if(ks){var l=nh(s);if(l===null)Id(t,n,s,zu,a),B_(t,s);else if(xy(l,t,n,a,s))s.stopPropagation();else if(B_(t,s),n&4&&-1<Sy.indexOf(t)){for(;l!==null;){var c=Qt(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Ri(c.pendingLanes);if(g!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;g;){var I=1<<31-jt(g);b.entanglements[1]|=I,g&=~I}ji(c),(Ue&6)===0&&(yu=ft()+500,jo(0))}}break;case 31:case 13:b=Tr(c,2),b!==null&&ti(b,c,2),bu(),th(c,2)}if(c=nh(s),c===null&&Id(t,n,s,zu,a),c===l)break;l=c}l!==null&&s.stopPropagation()}else Id(t,n,s,null,a)}}function nh(t){return t=Hc(t),ih(t)}var zu=null;function ih(t){if(zu=null,t=It(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return zu=t,null}function F_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(pt()){case wt:return 2;case qt:return 8;case z:case ht:return 32;case Tt:return 268435456;default:return 32}default:return 32}}var ah=!1,rr=null,sr=null,or=null,sl=new Map,ol=new Map,lr=[],Sy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function B_(t,n){switch(t){case"focusin":case"focusout":rr=null;break;case"dragenter":case"dragleave":sr=null;break;case"mouseover":case"mouseout":or=null;break;case"pointerover":case"pointerout":sl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ol.delete(n.pointerId)}}function ll(t,n,a,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=Qt(n),n!==null&&I_(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function xy(t,n,a,s,l){switch(n){case"focusin":return rr=ll(rr,t,n,a,s,l),!0;case"dragenter":return sr=ll(sr,t,n,a,s,l),!0;case"mouseover":return or=ll(or,t,n,a,s,l),!0;case"pointerover":var c=l.pointerId;return sl.set(c,ll(sl.get(c)||null,t,n,a,s,l)),!0;case"gotpointercapture":return c=l.pointerId,ol.set(c,ll(ol.get(c)||null,t,n,a,s,l)),!0}return!1}function H_(t){var n=It(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,El(t.priority,function(){z_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,El(t.priority,function(){z_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Fu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=nh(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Bc=s,a.target.dispatchEvent(s),Bc=null}else return n=Qt(a),n!==null&&I_(n),t.blockedOn=a,!1;n.shift()}return!0}function G_(t,n,a){Fu(t)&&a.delete(n)}function My(){ah=!1,rr!==null&&Fu(rr)&&(rr=null),sr!==null&&Fu(sr)&&(sr=null),or!==null&&Fu(or)&&(or=null),sl.forEach(G_),ol.forEach(G_)}function Bu(t,n){t.blockedOn===n&&(t.blockedOn=null,ah||(ah=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,My)))}var Hu=null;function V_(t){Hu!==t&&(Hu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Hu===t&&(Hu=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(ih(s||a)===null)continue;break}var c=Qt(a);c!==null&&(t.splice(n,3),n-=3,Bf(c,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function qs(t){function n(I){return Bu(I,t)}rr!==null&&Bu(rr,t),sr!==null&&Bu(sr,t),or!==null&&Bu(or,t),sl.forEach(n),ol.forEach(n);for(var a=0;a<lr.length;a++){var s=lr[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<lr.length&&(a=lr[0],a.blockedOn===null);)H_(a),a.blockedOn===null&&lr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],c=a[s+1],g=l[wn]||null;if(typeof c=="function")g||V_(a);else if(g){var b=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[wn]||null)b=g.formAction;else if(ih(l)!==null)continue}else b=g.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),V_(a)}}}function X_(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function rh(t){this._internalRoot=t}Gu.prototype.render=rh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=li();O_(a,s,t,n,null,null)},Gu.prototype.unmount=rh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;O_(t.current,2,null,t,null,null),bu(),n[R]=null}};function Gu(t){this._internalRoot=t}Gu.prototype.unstable_scheduleHydration=function(t){if(t){var n=xo();t={blockedOn:null,target:t,priority:n};for(var a=0;a<lr.length&&n!==0&&n<lr[a].priority;a++);lr.splice(a,0,t),a===0&&H_(t)}};var k_=e.version;if(k_!=="19.3.1")throw Error(r(527,k_,"19.3.1"));Gt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?S(t):null,t=t===null?null:t.stateNode,t};var yy={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:xt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vu.isDisabled&&Vu.supportsFiber)try{Ot=Vu.inject(yy),Zt=Vu}catch{}}return cl.createRoot=function(t,n){if(!u(t))throw Error(r(299));var a=!1,s="",l=Lg,c=Og,g=Pg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=U_(t,1,!1,null,null,a,s,null,l,c,g,X_),t[R]=n.current,Pd(t),new rh(n)},cl.hydrateRoot=function(t,n,a){if(!u(t))throw Error(r(299));var s=!1,l="",c=Lg,g=Og,b=Pg,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=U_(t,1,!0,n,a??null,s,l,I,c,g,b,X_),n.context=L_(null),a=n.current,s=li(),s=So(s),l=Wa(s),l.callback=null,Ya(a,l,s),a=s,n.current.lanes=a,Ia(n,a),ji(n),t[R]=n.current,Pd(t),new Gu(n)},cl.version="19.3.1",cl}var tv;function Uy(){if(tv)return lh.exports;tv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),lh.exports=Ny(),lh.exports}var Ly=Uy();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wp="188",Oy=0,ev=1,Py=2,mc=1,Iy=2,gl=3,Qr=0,Yn=1,Aa=2,ro=0,vl=1,nv=2,iv=3,av=4,zy=5,ao=100,Fy=101,By=102,Hy=103,Gy=104,Vy=200,Xy=201,ky=202,qy=203,nS=204,iS=205,Wy=206,Yy=207,Zy=208,Ky=209,Qy=210,Jy=211,jy=212,$y=213,tE=214,Hh=0,Gh=1,Vh=2,Sl=3,Xh=4,kh=5,qh=6,Wh=7,aS=0,eE=1,nE=2,Da=0,rS=1,sS=2,oS=3,Dp=4,lS=5,uS=6,cS=7,fS=300,_r=301,Jr=302,gc=303,_c=304,Yh=1e3,Ca=1001,Zh=1002,sn=1003,dh=1004,rv=1005,Wn=1006,iE=1007,oo=1008,bi=1009,dS=1010,hS=1011,xl=1012,Np=1013,aa=1014,Ai=1015,ra=1016,Up=1017,Lp=1018,lo=1020,pS=35902,mS=35899,gS=1021,_S=1022,Hi=1023,La=1026,Ra=1027,vS=1028,Op=1029,jr=1030,Pp=1031,Ip=1033,vc=33776,Sc=33777,xc=33778,Mc=33779,Kh=35840,Qh=35841,Jh=35842,jh=35843,$h=36196,tp=37492,ep=37496,np=37488,ip=37489,Ec=37490,ap=37491,rp=37808,sp=37809,op=37810,lp=37811,up=37812,cp=37813,fp=37814,dp=37815,hp=37816,pp=37817,mp=37818,gp=37819,_p=37820,vp=37821,Sp=36492,xp=36494,Mp=36495,yp=36283,Ep=36284,Tc=36285,Tp=36286,aE=3200,sv=0,rE=1,mr="",Ti="srgb",bc="srgb-linear",Ac="linear",Ve="srgb",hh=7680,sE=519,oE=512,lE=513,uE=514,SS=515,cE=516,fE=517,xS=518,MS=519,dE=35044,ov="300 es",Gi=2e3,Rc=2001;function hE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Cc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function pE(){const o=Cc("canvas");return o.style.display="block",o}const lv={};function uv(...o){const e="THREE."+o.shift();console.log(e,...o)}function yS(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function le(...o){o=yS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Le(...o){o=yS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function wa(...o){const e=o.join(" ");e in lv||(lv[e]=!0,le(...o))}function mE(o,e,i){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}const gE={[Hh]:Hh,[Vh]:qh,[Xh]:Xh,[Sl]:kh,[Gh]:Gh,[qh]:Vh,[Wh]:Wh,[kh]:Sl};class ts{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const u=r[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ph=Math.PI/180,bp=180/Math.PI;function Ml(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Bn[o&255]+Bn[o>>8&255]+Bn[o>>16&255]+Bn[o>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[i&63|128]+Bn[i>>8&255]+"-"+Bn[i>>16&255]+Bn[i>>24&255]+Bn[r&255]+Bn[r>>8&255]+Bn[r>>16&255]+Bn[r>>24&255]).toLowerCase()}function Ee(o,e,i){return Math.max(e,Math.min(i,o))}function _E(o,e){return(o%e+e)%e}function mh(o,e,i){return(1-i)*o+i*e}function Ap(o){return Math.pow(2,Math.floor(Math.log2(o)))}function zp(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vE(o,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return o;const i=zp(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function SE(o,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return o;const i=zp(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}class Ne{static{this.prototype.isVector2=!0}constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6],this.y=u[1]*i+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ee(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),u=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*r-d*u+e.x,this.y=f*u+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fo{constructor(e=0,i=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=u}static slerpFlat(e,i,r,u,f,d,h){let p=r[u+0],m=r[u+1],S=r[u+2],_=r[u+3],v=f[d+0],E=f[d+1],T=f[d+2],D=f[d+3];if(_!==D||p!==v||m!==E||S!==T){let M=p*v+m*E+S*T+_*D;M<0&&(v=-v,E=-E,T=-T,D=-D,M=-M);let y=1-h;if(M<.9995){const N=Math.acos(M),F=Math.sin(N);y=Math.sin(y*N)/F,h=Math.sin(h*N)/F,p=p*y+v*h,m=m*y+E*h,S=S*y+T*h,_=_*y+D*h}else{p=p*y+v*h,m=m*y+E*h,S=S*y+T*h,_=_*y+D*h;const N=1/Math.sqrt(p*p+m*m+S*S+_*_);p*=N,m*=N,S*=N,_*=N}}e[i]=p,e[i+1]=m,e[i+2]=S,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,u,f,d){const h=r[u],p=r[u+1],m=r[u+2],S=r[u+3],_=f[d],v=f[d+1],E=f[d+2],T=f[d+3];return e[i]=h*T+S*_+p*E-m*v,e[i+1]=p*T+S*v+m*_-h*E,e[i+2]=m*T+S*E+h*v-p*_,e[i+3]=S*T-h*_-p*v-m*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,u){return this._x=e,this._y=i,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,u=e._y,f=e._z,d=e._order,h=Math.cos,p=Math.sin,m=h(r/2),S=h(u/2),_=h(f/2),v=p(r/2),E=p(u/2),T=p(f/2);switch(d){case"XYZ":this._x=v*S*_+m*E*T,this._y=m*E*_-v*S*T,this._z=m*S*T+v*E*_,this._w=m*S*_-v*E*T;break;case"YXZ":this._x=v*S*_+m*E*T,this._y=m*E*_-v*S*T,this._z=m*S*T-v*E*_,this._w=m*S*_+v*E*T;break;case"ZXY":this._x=v*S*_-m*E*T,this._y=m*E*_+v*S*T,this._z=m*S*T+v*E*_,this._w=m*S*_-v*E*T;break;case"ZYX":this._x=v*S*_-m*E*T,this._y=m*E*_+v*S*T,this._z=m*S*T-v*E*_,this._w=m*S*_+v*E*T;break;case"YZX":this._x=v*S*_+m*E*T,this._y=m*E*_+v*S*T,this._z=m*S*T-v*E*_,this._w=m*S*_-v*E*T;break;case"XZY":this._x=v*S*_-m*E*T,this._y=m*E*_-v*S*T,this._z=m*S*T+v*E*_,this._w=m*S*_+v*E*T;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],u=i[4],f=i[8],d=i[1],h=i[5],p=i[9],m=i[2],S=i[6],_=i[10],v=r+h+_;if(v>0){const E=.5/Math.sqrt(v+1);this._w=.25/E,this._x=(S-p)*E,this._y=(f-m)*E,this._z=(d-u)*E}else if(r>h&&r>_){const E=2*Math.sqrt(1+r-h-_);this._w=(S-p)/E,this._x=.25*E,this._y=(u+d)/E,this._z=(f+m)/E}else if(h>_){const E=2*Math.sqrt(1+h-r-_);this._w=(f-m)/E,this._x=(u+d)/E,this._y=.25*E,this._z=(p+S)/E}else{const E=2*Math.sqrt(1+_-r-h);this._w=(d-u)/E,this._x=(f+m)/E,this._y=(p+S)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,i/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,u=e._y,f=e._z,d=e._w,h=i._x,p=i._y,m=i._z,S=i._w;return this._x=r*S+d*h+u*m-f*p,this._y=u*S+d*p+f*h-r*m,this._z=f*S+d*m+r*p-u*h,this._w=d*S-r*h-u*p-f*m,this._onChangeCallback(),this}slerp(e,i){let r=e._x,u=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(r=-r,u=-u,f=-f,d=-d,h=-h);let p=1-i;if(h<.9995){const m=Math.acos(h),S=Math.sin(m);p=Math.sin(p*m)/S,i=Math.sin(i*m)/S,this._x=this._x*p+r*i,this._y=this._y*p+u*i,this._z=this._z*p+f*i,this._w=this._w*p+d*i,this._onChangeCallback()}else this._x=this._x*p+r*i,this._y=this._y*p+u*i,this._z=this._z*p+f*i,this._w=this._w*p+d*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class dt{static{this.prototype.isVector3=!0}constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(cv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(cv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*u,this.y=f[1]*i+f[4]*r+f[7]*u,this.z=f[2]*i+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=e.elements,d=1/(f[3]*i+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*u+f[12])*d,this.y=(f[1]*i+f[5]*r+f[9]*u+f[13])*d,this.z=(f[2]*i+f[6]*r+f[10]*u+f[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,u=this.z,f=e.x,d=e.y,h=e.z,p=e.w,m=2*(d*u-h*r),S=2*(h*i-f*u),_=2*(f*r-d*i);return this.x=i+p*m+d*_-h*S,this.y=r+p*S+h*m-f*_,this.z=u+p*_+f*S-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*u,this.y=f[1]*i+f[5]*r+f[9]*u,this.z=f[2]*i+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,u=e.y,f=e.z,d=i.x,h=i.y,p=i.z;return this.x=u*p-f*h,this.y=f*d-r*p,this.z=r*h-u*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return gh.copy(this).projectOnVector(e),this.sub(gh)}reflect(e){return this.sub(gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ee(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return i*i+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const u=Math.sin(i)*e;return this.x=u*Math.sin(r),this.y=Math.cos(i)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gh=new dt,cv=new fo;class fe{static{this.prototype.isMatrix3=!0}constructor(e,i,r,u,f,d,h,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,d,h,p,m)}set(e,i,r,u,f,d,h,p,m){const S=this.elements;return S[0]=e,S[1]=u,S[2]=h,S[3]=i,S[4]=f,S[5]=p,S[6]=r,S[7]=d,S[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,d=r[0],h=r[3],p=r[6],m=r[1],S=r[4],_=r[7],v=r[2],E=r[5],T=r[8],D=u[0],M=u[3],y=u[6],N=u[1],F=u[4],O=u[7],P=u[2],U=u[5],x=u[8];return f[0]=d*D+h*N+p*P,f[3]=d*M+h*F+p*U,f[6]=d*y+h*O+p*x,f[1]=m*D+S*N+_*P,f[4]=m*M+S*F+_*U,f[7]=m*y+S*O+_*x,f[2]=v*D+E*N+T*P,f[5]=v*M+E*F+T*U,f[8]=v*y+E*O+T*x,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],p=e[6],m=e[7],S=e[8];return i*d*S-i*h*m-r*f*S+r*h*p+u*f*m-u*d*p}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],p=e[6],m=e[7],S=e[8],_=S*d-h*m,v=h*p-S*f,E=m*f-d*p,T=i*_+r*v+u*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const D=1/T;return e[0]=_*D,e[1]=(u*m-S*r)*D,e[2]=(h*r-u*d)*D,e[3]=v*D,e[4]=(S*i-u*p)*D,e[5]=(u*f-h*i)*D,e[6]=E*D,e[7]=(r*p-m*i)*D,e[8]=(d*i-r*f)*D,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,u,f,d,h){const p=Math.cos(f),m=Math.sin(f);return this.set(r*p,r*m,-r*(p*d+m*h)+d+e,-u*m,u*p,-u*(-m*d+p*h)+h+i,0,0,1),this}scale(e,i){return wa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(e,i)),this}rotate(e){return wa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-e)),this}translate(e,i){return wa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<9;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _h=new fe,fv=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dv=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xE(){const o={enabled:!0,workingColorSpace:bc,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Ve&&(u.r=Na(u.r),u.g=Na(u.g),u.b=Na(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Ve&&(u.r=so(u.r),u.g=so(u.g),u.b=so(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===mr?Ac:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[bc]:{primaries:e,whitePoint:r,transfer:Ac,toXYZ:fv,fromXYZ:dv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ti},outputColorSpaceConfig:{drawingBufferColorSpace:Ti}},[Ti]:{primaries:e,whitePoint:r,transfer:Ve,toXYZ:fv,fromXYZ:dv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ti}}}),o}const be=xE();function Na(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function so(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ws;class ME{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ws===void 0&&(Ws=Cc("canvas")),Ws.width=e.width,Ws.height=e.height;const u=Ws.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),r=Ws}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Cc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=Na(f[d]/255)*255;return r.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Na(i[r]/255)*255):i[r]=Na(i[r]);return{data:i,width:e.width,height:e.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yE=0;class Fp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yE++}),this.uuid=Ml(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(vh(u[d].image)):f.push(vh(u[d]))}else f=vh(u);r.url=f}return i||(e.images[this.uuid]=r),r}}function vh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?ME.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}let EE=0;const Sh=new dt;class Zn extends ts{constructor(e=Zn.DEFAULT_IMAGE,i=Zn.DEFAULT_MAPPING,r=Ca,u=Ca,f=Wn,d=oo,h=Hi,p=bi,m=Zn.DEFAULT_ANISOTROPY,S=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:EE++}),this.uuid=Ml(),this.name="",this.source=new Fp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){le(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){le(`Texture.setValues(): property '${i}' does not exist.`);continue}u&&r&&u.isVector2&&r.isVector2||u&&r&&u.isVector3&&r.isVector3||u&&r&&u.isMatrix3&&r.isMatrix3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yh:e.x=e.x-Math.floor(e.x);break;case Ca:e.x=e.x<0?0:1;break;case Zh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yh:e.y=e.y-Math.floor(e.y);break;case Ca:e.y=e.y<0?0:1;break;case Zh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=fS;Zn.DEFAULT_ANISOTROPY=1;class fn{static{this.prototype.isVector4=!0}constructor(e=0,i=0,r=0,u=1){this.x=e,this.y=i,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,u){return this.x=e,this.y=i,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*u+d[12]*f,this.y=d[1]*i+d[5]*r+d[9]*u+d[13]*f,this.z=d[2]*i+d[6]*r+d[10]*u+d[14]*f,this.w=d[3]*i+d[7]*r+d[11]*u+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const i=Ee(e.w,-1,1);this.w=2*Math.acos(i);const r=Math.sqrt(1-i*i);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let i,r,u,f;const p=e.elements,m=p[0],S=p[4],_=p[8],v=p[1],E=p[5],T=p[9],D=p[2],M=p[6],y=p[10];if(Math.abs(S-v)<.01&&Math.abs(_-D)<.01&&Math.abs(T-M)<.01){if(Math.abs(S+v)<.1&&Math.abs(_+D)<.1&&Math.abs(T+M)<.1&&Math.abs(m+E+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const F=(m+1)/2,O=(E+1)/2,P=(y+1)/2,U=(S+v)/4,x=(_+D)/4,w=(T+M)/4;return F>O&&F>P?F<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(F),u=U/r,f=x/r):O>P?O<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(O),r=U/u,f=w/u):P<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(P),r=x/f,u=w/f),this.set(r,u,f,i),this}let N=Math.sqrt((M-T)*(M-T)+(_-D)*(_-D)+(v-S)*(v-S));return Math.abs(N)<.001&&(N=1),this.x=(M-T)/N,this.y=(_-D)/N,this.z=(v-S)/N,this.w=Math.acos((m+E+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this.w=Ee(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this.w=Ee(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class TE extends ts{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new fn(0,0,e,i),this.scissorTest=!1,this.viewport=new fn(0,0,e,i),this.textures=[];const u=r.count;for(let f=0;f<u;f++)this.textures[f]=new Zn({width:e,height:i,depth:r.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let f=0,d=this.textures.length;f<d;f++){const h=this.textures[f],p=h.images?h.images[0]:h.image;p.width=e,p.height=i,p.depth=r,h.isData3DTexture!==!0&&(h.isArrayTexture=p.depth>1)}const u=this._depthTexture;this.textures.length===0&&u!==null&&u.renderTarget===this&&(u.image.width=e,u.image.height=i,u.image.depth=r),this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new Fp(u)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ia extends TE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class ES extends Zn{constructor(e=null,i=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ca,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class TS extends Zn{constructor(e=null,i=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ca,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class hn{static{this.prototype.isMatrix4=!0}constructor(e,i,r,u,f,d,h,p,m,S,_,v,E,T,D,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,d,h,p,m,S,_,v,E,T,D,M)}set(e,i,r,u,f,d,h,p,m,S,_,v,E,T,D,M){const y=this.elements;return y[0]=e,y[4]=i,y[8]=r,y[12]=u,y[1]=f,y[5]=d,y[9]=h,y[13]=p,y[2]=m,y[6]=S,y[10]=_,y[14]=v,y[3]=E,y[7]=T,y[11]=D,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,r=e.elements,u=1/Ys.setFromMatrixColumn(e,0).length(),f=1/Ys.setFromMatrixColumn(e,1).length(),d=1/Ys.setFromMatrixColumn(e,2).length();return i[0]=r[0]*u,i[1]=r[1]*u,i[2]=r[2]*u,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,u=e.y,f=e.z,d=Math.cos(r),h=Math.sin(r),p=Math.cos(u),m=Math.sin(u),S=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const v=d*S,E=d*_,T=h*S,D=h*_;i[0]=p*S,i[4]=-p*_,i[8]=m,i[1]=E+T*m,i[5]=v-D*m,i[9]=-h*p,i[2]=D-v*m,i[6]=T+E*m,i[10]=d*p}else if(e.order==="YXZ"){const v=p*S,E=p*_,T=m*S,D=m*_;i[0]=v+D*h,i[4]=T*h-E,i[8]=d*m,i[1]=d*_,i[5]=d*S,i[9]=-h,i[2]=E*h-T,i[6]=D+v*h,i[10]=d*p}else if(e.order==="ZXY"){const v=p*S,E=p*_,T=m*S,D=m*_;i[0]=v-D*h,i[4]=-d*_,i[8]=T+E*h,i[1]=E+T*h,i[5]=d*S,i[9]=D-v*h,i[2]=-d*m,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const v=d*S,E=d*_,T=h*S,D=h*_;i[0]=p*S,i[4]=T*m-E,i[8]=v*m+D,i[1]=p*_,i[5]=D*m+v,i[9]=E*m-T,i[2]=-m,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const v=d*p,E=d*m,T=h*p,D=h*m;i[0]=p*S,i[4]=D-v*_,i[8]=T*_+E,i[1]=_,i[5]=d*S,i[9]=-h*S,i[2]=-m*S,i[6]=E*_+T,i[10]=v-D*_}else if(e.order==="XZY"){const v=d*p,E=d*m,T=h*p,D=h*m;i[0]=p*S,i[4]=-_,i[8]=m*S,i[1]=v*_+D,i[5]=d*S,i[9]=E*_-T,i[2]=T*_-E,i[6]=h*S,i[10]=D*_+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bE,e,AE)}lookAt(e,i,r){const u=this.elements;return fi.subVectors(e,i),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),cr.crossVectors(r,fi),cr.lengthSq()===0&&(Math.abs(r.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),cr.crossVectors(r,fi)),cr.normalize(),Xu.crossVectors(fi,cr),u[0]=cr.x,u[4]=Xu.x,u[8]=fi.x,u[1]=cr.y,u[5]=Xu.y,u[9]=fi.y,u[2]=cr.z,u[6]=Xu.z,u[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,d=r[0],h=r[4],p=r[8],m=r[12],S=r[1],_=r[5],v=r[9],E=r[13],T=r[2],D=r[6],M=r[10],y=r[14],N=r[3],F=r[7],O=r[11],P=r[15],U=u[0],x=u[4],w=u[8],Y=u[12],B=u[1],Z=u[5],st=u[9],k=u[13],lt=u[2],$=u[6],W=u[10],G=u[14],nt=u[3],it=u[7],ct=u[11],At=u[15];return f[0]=d*U+h*B+p*lt+m*nt,f[4]=d*x+h*Z+p*$+m*it,f[8]=d*w+h*st+p*W+m*ct,f[12]=d*Y+h*k+p*G+m*At,f[1]=S*U+_*B+v*lt+E*nt,f[5]=S*x+_*Z+v*$+E*it,f[9]=S*w+_*st+v*W+E*ct,f[13]=S*Y+_*k+v*G+E*At,f[2]=T*U+D*B+M*lt+y*nt,f[6]=T*x+D*Z+M*$+y*it,f[10]=T*w+D*st+M*W+y*ct,f[14]=T*Y+D*k+M*G+y*At,f[3]=N*U+F*B+O*lt+P*nt,f[7]=N*x+F*Z+O*$+P*it,f[11]=N*w+F*st+O*W+P*ct,f[15]=N*Y+F*k+O*G+P*At,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[12],d=e[1],h=e[5],p=e[9],m=e[13],S=e[2],_=e[6],v=e[10],E=e[14],T=e[3],D=e[7],M=e[11],y=e[15],N=p*E-m*v,F=h*E-m*_,O=h*v-p*_,P=d*E-m*S,U=d*v-p*S,x=d*_-h*S;return i*(D*N-M*F+y*O)-r*(T*N-M*P+y*U)+u*(T*F-D*P+y*x)-f*(T*O-D*U+M*x)}determinantAffine(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[1],d=e[5],h=e[9],p=e[2],m=e[6],S=e[10];return i*(d*S-h*m)-r*(f*S-h*p)+u*(f*m-d*p)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],d=e[4],h=e[5],p=e[6],m=e[7],S=e[8],_=e[9],v=e[10],E=e[11],T=e[12],D=e[13],M=e[14],y=e[15],N=i*h-r*d,F=i*p-u*d,O=i*m-f*d,P=r*p-u*h,U=r*m-f*h,x=u*m-f*p,w=S*D-_*T,Y=S*M-v*T,B=S*y-E*T,Z=_*M-v*D,st=_*y-E*D,k=v*y-E*M,lt=N*k-F*st+O*Z+P*B-U*Y+x*w;if(lt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/lt;return e[0]=(h*k-p*st+m*Z)*$,e[1]=(u*st-r*k-f*Z)*$,e[2]=(D*x-M*U+y*P)*$,e[3]=(v*U-_*x-E*P)*$,e[4]=(p*B-d*k-m*Y)*$,e[5]=(i*k-u*B+f*Y)*$,e[6]=(M*O-T*x-y*F)*$,e[7]=(S*x-v*O+E*F)*$,e[8]=(d*st-h*B+m*w)*$,e[9]=(r*B-i*st-f*w)*$,e[10]=(T*U-D*O+y*N)*$,e[11]=(_*O-S*U-E*N)*$,e[12]=(h*Y-d*Z-p*w)*$,e[13]=(i*Z-r*Y+u*w)*$,e[14]=(D*F-T*P-M*N)*$,e[15]=(S*P-_*F+v*N)*$,this}scale(e){const i=this.elements,r=e.x,u=e.y,f=e.z;return i[0]*=r,i[4]*=u,i[8]*=f,i[1]*=r,i[5]*=u,i[9]*=f,i[2]*=r,i[6]*=u,i[10]*=f,i[3]*=r,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,u))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),u=Math.sin(i),f=1-r,d=e.x,h=e.y,p=e.z,m=f*d,S=f*h;return this.set(m*d+r,m*h-u*p,m*p+u*h,0,m*h+u*p,S*h+r,S*p-u*d,0,m*p-u*h,S*p+u*d,f*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,u,f,d){return this.set(1,r,f,0,e,1,d,0,i,u,1,0,0,0,0,1),this}compose(e,i,r){const u=this.elements,f=i._x,d=i._y,h=i._z,p=i._w,m=f+f,S=d+d,_=h+h,v=f*m,E=f*S,T=f*_,D=d*S,M=d*_,y=h*_,N=p*m,F=p*S,O=p*_,P=r.x,U=r.y,x=r.z;return u[0]=(1-(D+y))*P,u[1]=(E+O)*P,u[2]=(T-F)*P,u[3]=0,u[4]=(E-O)*U,u[5]=(1-(v+y))*U,u[6]=(M+N)*U,u[7]=0,u[8]=(T+F)*x,u[9]=(M-N)*x,u[10]=(1-(v+D))*x,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,r){const u=this.elements;e.x=u[12],e.y=u[13],e.z=u[14];const f=this.determinantAffine();if(f===0)return r.set(1,1,1),i.identity(),this;let d=Ys.set(u[0],u[1],u[2]).length();const h=Ys.set(u[4],u[5],u[6]).length(),p=Ys.set(u[8],u[9],u[10]).length();f<0&&(d=-d),Pi.copy(this);const m=1/d,S=1/h,_=1/p;return Pi.elements[0]*=m,Pi.elements[1]*=m,Pi.elements[2]*=m,Pi.elements[4]*=S,Pi.elements[5]*=S,Pi.elements[6]*=S,Pi.elements[8]*=_,Pi.elements[9]*=_,Pi.elements[10]*=_,i.setFromRotationMatrix(Pi),r.x=d,r.y=h,r.z=p,this}makePerspective(e,i,r,u,f,d,h=Gi,p=!1){const m=this.elements,S=2*f/(i-e),_=2*f/(r-u),v=(i+e)/(i-e),E=(r+u)/(r-u);let T,D;if(p)T=f/(d-f),D=d*f/(d-f);else if(h===Gi)T=-(d+f)/(d-f),D=-2*d*f/(d-f);else if(h===Rc)T=-d/(d-f),D=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=S,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=_,m[9]=E,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=D,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,u,f,d,h=Gi,p=!1){const m=this.elements,S=2/(i-e),_=2/(r-u),v=-(i+e)/(i-e),E=-(r+u)/(r-u);let T,D;if(p)T=1/(d-f),D=d/(d-f);else if(h===Gi)T=-2/(d-f),D=-(d+f)/(d-f);else if(h===Rc)T=-1/(d-f),D=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=S,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=_,m[9]=0,m[13]=E,m[2]=0,m[6]=0,m[10]=T,m[14]=D,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<16;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Ys=new dt,Pi=new hn,bE=new dt(0,0,0),AE=new dt(1,1,1),cr=new dt,Xu=new dt,fi=new dt,hv=new hn,pv=new fo;class $r{constructor(e=0,i=0,r=0,u=$r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,u=this._order){return this._x=e,this._y=i,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const u=e.elements,f=u[0],d=u[4],h=u[8],p=u[1],m=u[5],S=u[9],_=u[2],v=u[6],E=u[10];switch(i){case"XYZ":this._y=Math.asin(Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-S,E),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Ee(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,E),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-S,m),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-S,E),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return hv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return pv.setFromEuler(this),this.setFromQuaternion(pv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$r.DEFAULT_ORDER="XYZ";class bS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let RE=0;const mv=new dt,Zs=new fo,Ma=new hn,ku=new dt,fl=new dt,CE=new dt,wE=new fo,gv=new dt(1,0,0),_v=new dt(0,1,0),vv=new dt(0,0,1),Sv={type:"added"},DE={type:"removed"},Ks={type:"childadded",child:null},xh={type:"childremoved",child:null};let Mh=!0,yh=!0;class Oa extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:RE++}),this.uuid=Ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oa.DEFAULT_UP.clone();const e=new dt,i=new $r,r=new fo,u=new dt(1,1,1);function f(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new hn},normalMatrix:{value:new fe}}),this.matrix=new hn,this.matrixWorld=new hn,this.matrixAutoUpdate=Mh,this.matrixWorldAutoUpdate=yh,this.matrixWorldNeedsUpdate=!1,this.layers=new bS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Zs.setFromAxisAngle(e,i),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,i){return Zs.setFromAxisAngle(e,i),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(gv,e)}rotateY(e){return this.rotateOnAxis(_v,e)}rotateZ(e){return this.rotateOnAxis(vv,e)}translateOnAxis(e,i){return mv.copy(e).applyQuaternion(this.quaternion),this.position.add(mv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(gv,e)}translateY(e){return this.translateOnAxis(_v,e)}translateZ(e){return this.translateOnAxis(vv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ma.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ku.copy(e):ku.set(e,i,r);const u=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ma.lookAt(fl,ku,this.up):Ma.lookAt(ku,fl,this.up),this.quaternion.setFromRotationMatrix(Ma),u&&(Ma.extractRotation(u.matrixWorld),Zs.setFromRotationMatrix(Ma),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Le("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sv),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(DE),xh.child=e,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ma.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ma.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ma),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sv),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,u=this.children.length;r<u;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,e,CE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,wE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,u=e.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*r-f[8]*u,f[13]+=r-f[1]*i-f[5]*r-f[9]*u,f[14]+=u-f[2]*i-f[6]*r-f[10]*u}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){const u=this.parent;if(e===!0&&u!==null&&u.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,r)}return r}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,u.name=this.name,u.castShadow=this.castShadow,u.receiveShadow=this.receiveShadow,u.visible=this.visible,u.frustumCulled=this.frustumCulled,u.renderOrder=this.renderOrder,u.static=this.static,u.matrixAutoUpdate=this.matrixAutoUpdate,u.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.pivot!==null&&(u.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(u.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(u.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(u.count=this.count),this.isInstancedMesh&&(u.type="InstancedMesh",u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(u.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,S=p.length;m<S;m++){const _=p[m];f(e.shapes,_)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(f(e.materials,this.material[p]));u.material=h}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];u.animations.push(f(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),m=d(e.textures),S=d(e.images),_=d(e.shapes),v=d(e.skeletons),E=d(e.animations),T=d(e.nodes);h.length>0&&(r.geometries=h),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),S.length>0&&(r.images=S),_.length>0&&(r.shapes=_),v.length>0&&(r.skeletons=v),E.length>0&&(r.animations=E),T.length>0&&(r.nodes=T)}return r.object=u,r;function d(h){const p=[];for(const m in h){const S=h[m];delete S.metadata,p.push(S)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wa('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wa('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wa('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wa('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yh=e}}Oa.DEFAULT_UP=new dt(0,1,0);class qu extends Oa{constructor(){super(),this.isGroup=!0,this.type="Group"}}const NE={type:"move"};class Eh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new dt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new dt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new dt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new dt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let u=null,f=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const D of e.hand.values()){const M=i.getJointPose(D,r),y=this._getHandJoint(m,D);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const S=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],v=S.position.distanceTo(_.position),E=.02,T=.005;m.inputState.pinching&&v>E+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=E-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(u=i.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(NE)))}return h!==null&&(h.visible=u!==null),p!==null&&(p.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new qu;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const AS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Th(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ie{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,be.colorSpaceToWorking(this,i),this}setRGB(e,i,r,u=be.workingColorSpace){return this.r=e,this.g=i,this.b=r,be.colorSpaceToWorking(this,u),this}setHSL(e,i,r,u=be.workingColorSpace){if(e=_E(e,1),i=Ee(i,0,1),r=Ee(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,d=2*r-f;this.r=Th(d,f,e+1/3),this.g=Th(d,f,e),this.b=Th(d,f,e-1/3)}return be.colorSpaceToWorking(this,u),this}setStyle(e,i=Ti){function r(f){f!==void 0&&parseFloat(f)<1&&le("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:le("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ti){const r=AS[e.toLowerCase()];return r!==void 0?this.setHex(r,i):le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ti){return be.workingToColorSpace(Hn.copy(this),e),Math.round(Ee(Hn.r*255,0,255))*65536+Math.round(Ee(Hn.g*255,0,255))*256+Math.round(Ee(Hn.b*255,0,255))}getHexString(e=Ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=be.workingColorSpace){be.workingToColorSpace(Hn.copy(this),i);const r=Hn.r,u=Hn.g,f=Hn.b,d=Math.max(r,u,f),h=Math.min(r,u,f);let p,m;const S=(h+d)/2;if(h===d)p=0,m=0;else{const _=d-h;switch(m=S<=.5?_/(d+h):_/(2-d-h),d){case r:p=(u-f)/_+(u<f?6:0);break;case u:p=(f-r)/_+2;break;case f:p=(r-u)/_+4;break}p/=6}return e.h=p,e.s=m,e.l=S,e}getRGB(e,i=be.workingColorSpace){return be.workingToColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Ti){be.workingToColorSpace(Hn.copy(this),e);const i=Hn.r,r=Hn.g,u=Hn.b;return e!==Ti?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,i,r){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+i,Ii.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(Ii),e.getHSL(Vr),Ii.s===0&&(Ii.h=Vr.h),Vr.s===0&&(Vr.h=Ii.h);const r=mh(Ii.h,Vr.h,i),u=mh(Ii.s,Vr.s,i),f=mh(Ii.l,Vr.l,i);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*u,this.g=f[1]*i+f[4]*r+f[7]*u,this.b=f[2]*i+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Ie;Ie.NAMES=AS;class UE extends Oa{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $r,this.environmentIntensity=1,this.environmentRotation=new $r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const zi=new dt,ya=new dt,bh=new dt,Ea=new dt,Qs=new dt,Js=new dt,xv=new dt,Ah=new dt,Rh=new dt,Ch=new dt,wh=new fn,Dh=new fn,Nh=new fn;class gr{constructor(e=new dt,i=new dt,r=new dt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,u){u.subVectors(r,i),zi.subVectors(e,i),u.cross(zi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,r,u,f){zi.subVectors(u,i),ya.subVectors(r,i),bh.subVectors(e,i);const d=zi.dot(zi),h=zi.dot(ya),p=zi.dot(bh),m=ya.dot(ya),S=ya.dot(bh),_=d*m-h*h;if(_===0)return f.set(0,0,0),null;const v=1/_,E=(m*p-h*S)*v,T=(d*S-h*p)*v;return f.set(1-E-T,T,E)}static containsPoint(e,i,r,u){return this.getBarycoord(e,i,r,u,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(e,i,r,u,f,d,h,p){return this.getBarycoord(e,i,r,u,Ea)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ea.x),p.addScaledVector(d,Ea.y),p.addScaledVector(h,Ea.z),p)}static getInterpolatedAttribute(e,i,r,u,f,d){return wh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),wh.fromBufferAttribute(e,i),Dh.fromBufferAttribute(e,r),Nh.fromBufferAttribute(e,u),d.setScalar(0),d.addScaledVector(wh,f.x),d.addScaledVector(Dh,f.y),d.addScaledVector(Nh,f.z),d}static isFrontFacing(e,i,r,u){return zi.subVectors(r,i),ya.subVectors(e,i),zi.cross(ya).dot(u)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,u){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,r,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),ya.subVectors(this.a,this.b),zi.cross(ya).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return gr.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,u,f){return gr.getInterpolation(e,this.a,this.b,this.c,i,r,u,f)}containsPoint(e){return gr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,u=this.b,f=this.c;let d,h;Qs.subVectors(u,r),Js.subVectors(f,r),Ah.subVectors(e,r);const p=Qs.dot(Ah),m=Js.dot(Ah);if(p<=0&&m<=0)return i.copy(r);Rh.subVectors(e,u);const S=Qs.dot(Rh),_=Js.dot(Rh);if(S>=0&&_<=S)return i.copy(u);const v=p*_-S*m;if(v<=0&&p>=0&&S<=0&&p-S>0)return d=p/(p-S),i.copy(r).addScaledVector(Qs,d);Ch.subVectors(e,f);const E=Qs.dot(Ch),T=Js.dot(Ch);if(T>=0&&E<=T)return i.copy(f);const D=E*m-p*T;if(D<=0&&m>=0&&T<=0)return h=m/(m-T),i.copy(r).addScaledVector(Js,h);const M=S*T-E*_;if(M<=0&&_-S>=0&&E-T>=0)return xv.subVectors(f,u),h=(_-S)/(_-S+(E-T)),i.copy(u).addScaledVector(xv,h);const y=1/(M+D+v);return d=D*y,h=v*y,i.copy(r).addScaledVector(Qs,d).addScaledVector(Js,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class yl{constructor(e=new dt(1/0,1/0,1/0),i=new dt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Fi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Fi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Fi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Fi):Fi.fromBufferAttribute(f,d),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Wu.copy(r.boundingBox)),Wu.applyMatrix4(e.matrixWorld),this.union(Wu)}const u=e.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(dl),Yu.subVectors(this.max,dl),js.subVectors(e.a,dl),$s.subVectors(e.b,dl),to.subVectors(e.c,dl),!Uh(LE,js,$s,to,Yu)))return!1;fr.subVectors($s,js),dr.subVectors(to,$s),Xr.subVectors(js,to);let i=[0,-fr.z,fr.y,0,-dr.z,dr.y,0,-Xr.z,Xr.y,fr.z,0,-fr.x,dr.z,0,-dr.x,Xr.z,0,-Xr.x,-fr.y,fr.x,0,-dr.y,dr.x,0,-Xr.y,Xr.x,0];return Uh(i,js,$s,to,Yu)?(Zu.crossVectors(fr,dr),i=[Zu.x,Zu.y,Zu.z],Uh(i,js,$s,to,Yu)):!1}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ta),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ta=[new dt,new dt,new dt,new dt,new dt,new dt,new dt,new dt],Fi=new dt,Wu=new yl,js=new dt,$s=new dt,to=new dt,fr=new dt,dr=new dt,Xr=new dt,dl=new dt,Yu=new dt,Zu=new dt,kr=new dt,LE=[1,0,0,0,1,0,0,0,1];function Uh(o,e,i,r,u){for(let f=0,d=o.length-3;f<=d;f+=3){kr.fromArray(o,f);const h=u.x*Math.abs(kr.x)+u.y*Math.abs(kr.y)+u.z*Math.abs(kr.z),p=e.dot(kr),m=i.dot(kr),S=r.dot(kr);if(Math.max(-Math.max(p,m,S),Math.min(p,m,S))>h)return!1}return!0}const vn=new dt,Ku=new Ne;let OE=0;class Kr extends ts{constructor(e,i,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:OE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=dE,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=e!==void 0?zp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Ku.fromBufferAttribute(this,i),Ku.applyMatrix3(e),this.setXY(i,Ku.x,Ku.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix3(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix4(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)vn.fromBufferAttribute(this,i),vn.applyNormalMatrix(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)vn.fromBufferAttribute(this,i),vn.transformDirection(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,i,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,i,r,u,f){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),u=this._normalize(u),f=this._normalize(f)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):vE(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):SE(e,this.array)}}class RS extends Kr{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class CS extends Kr{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Ua extends Kr{constructor(e,i,r){super(new Float32Array(e),i,r)}}const PE=new yl,hl=new dt,Lh=new dt;class Bp{constructor(e=new dt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):PE.setFromPoints(e).getCenter(r);let u=0;for(let f=0,d=e.length;f<d;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);const i=hl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),u=(r-this.radius)*.5;this.center.addScaledVector(hl,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(Lh)),this.expandByPoint(hl.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let IE=0;const Ei=new hn,Oh=new Oa,eo=new dt,di=new yl,pl=new yl,$i=new dt,Qu=new dt,Ju=new dt;class es extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:IE++}),this.uuid=Ml(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hE(e)?CS:RS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new fe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,i,r){return Ei.makeTranslation(e,i,r),this.applyMatrix4(Ei),this}scale(e,i,r){return Ei.makeScale(e,i,r),this.applyMatrix4(Ei),this}lookAt(e){return Oh.lookAt(e),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const d=e[u];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Ua(r,3))}else{const r=Math.min(e.length,i.count);for(let u=0;u<r;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new dt(-1/0,-1/0,-1/0),new dt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,u=i.length;r<u;r++){const f=i[r];di.setFromBufferAttribute(f),this.morphTargetsRelative?(Qu.addVectors(this.boundingBox.min,di.min),Ju.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Qu),this.boundingBox.expandByPoint(Ju)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new dt,1/0);return}if(e){const r=this.boundingSphere.center;if(di.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];pl.setFromBufferAttribute(h),this.morphTargetsRelative?(Qu.addVectors(di.min,pl.min),Ju.addVectors(di.max,pl.max),di.expandByPoint(Qu),di.expandByPoint(Ju)):(di.expandByPoint(pl.min),di.expandByPoint(pl.max))}di.getCenter(r);let u=0;for(let f=0,d=e.count;f<d;f++)$i.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared($i));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],p=this.morphTargetsRelative;for(let m=0,S=h.count;m<S;m++)$i.fromBufferAttribute(h,m),p&&(eo.fromBufferAttribute(e,m),$i.add(eo)),u=Math.max(u,r.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,u=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==r.count)&&(d=new Kr(new Float32Array(4*r.count),4),this.setAttribute("tangent",d));const h=[],p=[],m=new Uint8Array(r.count);for(let Y=0;Y<r.count;Y++)h[Y]=new dt,p[Y]=new dt;const S=new dt,_=new dt,v=new dt,E=new Ne,T=new Ne,D=new Ne,M=new dt,y=new dt;function N(Y,B,Z){m[Y]=m[B]=m[Z]=1,S.fromBufferAttribute(r,Y),_.fromBufferAttribute(r,B),v.fromBufferAttribute(r,Z),E.fromBufferAttribute(f,Y),T.fromBufferAttribute(f,B),D.fromBufferAttribute(f,Z),_.sub(S),v.sub(S),T.sub(E),D.sub(E);const st=1/(T.x*D.y-D.x*T.y);isFinite(st)&&(M.copy(_).multiplyScalar(D.y).addScaledVector(v,-T.y).multiplyScalar(st),y.copy(v).multiplyScalar(T.x).addScaledVector(_,-D.x).multiplyScalar(st),h[Y].add(M),h[B].add(M),h[Z].add(M),p[Y].add(y),p[B].add(y),p[Z].add(y))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let Y=0,B=F.length;Y<B;++Y){const Z=F[Y],st=Z.start,k=Z.count;for(let lt=st,$=Math.min(e.count,st+k);lt<$;lt+=3)N(e.getX(lt+0),e.getX(lt+1),e.getX(lt+2))}const O=new dt,P=new dt,U=new dt,x=new dt;function w(Y){U.fromBufferAttribute(u,Y),x.copy(U);const B=h[Y];O.copy(B),O.sub(U.multiplyScalar(U.dot(B))).normalize(),O.lengthSq()===0&&(Math.abs(x.x)<.9?O.set(1,0,0):O.set(0,1,0),O.crossVectors(x,O).normalize()),P.crossVectors(x,B);const st=P.dot(p[Y])<0?-1:1;d.setXYZW(Y,O.x,O.y,O.z,st)}for(let Y=0,B=r.count;Y<B;++Y)m[Y]&&w(Y);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Kr(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let v=0,E=r.count;v<E;v++)r.setXYZ(v,0,0,0);const u=new dt,f=new dt,d=new dt,h=new dt,p=new dt,m=new dt,S=new dt,_=new dt;if(e)for(let v=0,E=e.count;v<E;v+=3){const T=e.getX(v+0),D=e.getX(v+1),M=e.getX(v+2);u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,D),d.fromBufferAttribute(i,M),S.subVectors(d,f),_.subVectors(u,f),S.cross(_),h.fromBufferAttribute(r,T),p.fromBufferAttribute(r,D),m.fromBufferAttribute(r,M),h.add(S),p.add(S),m.add(S),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(D,p.x,p.y,p.z),r.setXYZ(M,m.x,m.y,m.z)}else for(let v=0,E=i.count;v<E;v+=3)u.fromBufferAttribute(i,v+0),f.fromBufferAttribute(i,v+1),d.fromBufferAttribute(i,v+2),S.subVectors(d,f),_.subVectors(u,f),S.cross(_),r.setXYZ(v+0,S.x,S.y,S.z),r.setXYZ(v+1,S.x,S.y,S.z),r.setXYZ(v+2,S.x,S.y,S.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)$i.fromBufferAttribute(e,i),$i.normalize(),e.setXYZ(i,$i.x,$i.y,$i.z)}toNonIndexed(){function e(h,p){const m=h.array,S=h.itemSize,_=h.normalized,v=new m.constructor(p.length*S);let E=0,T=0;for(let D=0,M=p.length;D<M;D++){h.isInterleavedBufferAttribute?E=p[D]*h.data.stride+h.offset:E=p[D]*S;for(let y=0;y<S;y++)v[T++]=m[E++]}return new Kr(v,S,_)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new es,r=this.index.array,u=this.attributes;for(const h in u){const p=u[h],m=e(p,r);i.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const p=[],m=f[h];for(let S=0,_=m.length;S<_;S++){const v=m[S],E=e(v,r);p.push(E)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const m=r[p];e.data.attributes[p]=m.toJSON(e.data)}const u={};let f=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],S=[];for(let _=0,v=m.length;_<v;_++){const E=m[_];S.push(E.toJSON(e.data))}S.length>0&&(u[p]=S,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const u=e.attributes;for(const m in u){const S=u[m];this.setAttribute(m,S.clone(i))}const f=e.morphAttributes;for(const m in f){const S=[],_=f[m];for(let v=0,E=_.length;v<E;v++)S.push(_[v].clone(i));this.morphAttributes[m]=S}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,S=d.length;m<S;m++){const _=d[m];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ph=new dt,zE=new dt,FE=new fe;class pr{constructor(e=new dt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,u){return this.normal.set(e,i,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const u=Ph.subVectors(r,i).cross(zE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,r=!0){const u=e.delta(Ph),f=this.normal.dot(u);if(f===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/f;return r===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(u,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||FE.getNormalMatrix(e),u=this.coplanarPoint(Ph).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let BE=0;class Uc extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:BE++}),this.uuid=Ml(),this.name="",this.type="Material",this.blending=vl,this.side=Qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nS,this.blendDst=iS,this.blendEquation=ao,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Sl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hh,this.stencilZFail=hh,this.stencilZPass=hh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){le(`Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){le(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector2&&r&&r.isVector2||u&&u.isEuler&&r&&r.isEuler||u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const d=[];for(const h in f){const p=f[h];delete p.metadata,d.push(p)}return d}if(i){const f=u(e.textures),d=u(e.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new pr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ne().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const u=i.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ba=new dt,Ih=new dt,ju=new dt,$u=new dt;class HE{constructor(e=new dt,i=new dt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ba)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ba.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ba.copy(this.origin).addScaledVector(this.direction,i),ba.distanceToSquared(e))}distanceSqToSegment(e,i,r,u){Ih.copy(e).add(i).multiplyScalar(.5),ju.copy(i).sub(e).normalize(),$u.copy(this.origin).sub(Ih);const f=e.distanceTo(i)*.5,d=-this.direction.dot(ju),h=$u.dot(this.direction),p=-$u.dot(ju),m=$u.lengthSq(),S=Math.abs(1-d*d);let _,v,E,T;if(S>0)if(_=d*p-h,v=d*h-p,T=f*S,_>=0)if(v>=-T)if(v<=T){const D=1/S;_*=D,v*=D,E=_*(_+d*v+2*h)+v*(d*_+v+2*p)+m}else v=f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*p)+m;else v=-f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*p)+m;else v<=-T?(_=Math.max(0,-(-d*f+h)),v=_>0?-f:Math.min(Math.max(-f,-p),f),E=-_*_+v*(v+2*p)+m):v<=T?(_=0,v=Math.min(Math.max(-f,-p),f),E=v*(v+2*p)+m):(_=Math.max(0,-(d*f+h)),v=_>0?f:Math.min(Math.max(-f,-p),f),E=-_*_+v*(v+2*p)+m);else v=d>0?-f:f,_=Math.max(0,-(d*v+h)),E=-_*_+v*(v+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,_),u&&u.copy(Ih).addScaledVector(ju,v),E}intersectSphere(e,i){if(e.radius<0)return null;ba.subVectors(e.center,this.origin);const r=ba.dot(this.direction),u=ba.dot(ba)-r*r,f=e.radius*e.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=r-d,p=r+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,u,f,d,h,p;const m=1/this.direction.x,S=1/this.direction.y,_=1/this.direction.z,v=this.origin;return m>=0?(r=(e.min.x-v.x)*m,u=(e.max.x-v.x)*m):(r=(e.max.x-v.x)*m,u=(e.min.x-v.x)*m),S>=0?(f=(e.min.y-v.y)*S,d=(e.max.y-v.y)*S):(f=(e.max.y-v.y)*S,d=(e.min.y-v.y)*S),r>d||f>u||((f>r||isNaN(r))&&(r=f),(d<u||isNaN(u))&&(u=d),_>=0?(h=(e.min.z-v.z)*_,p=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,p=(e.min.z-v.z)*_),r>p||h>u)||((h>r||r!==r)&&(r=h),(p<u||u!==u)&&(u=p),u<0)?null:this.at(r>=0?r:u,i)}intersectsBox(e){return this.intersectBox(e,ba)!==null}intersectTriangle(e,i,r,u,f){const d=this.origin,h=this.direction,p=h.x,m=h.y,S=h.z,_=e.x-d.x,v=e.y-d.y,E=e.z-d.z,T=i.x-d.x,D=i.y-d.y,M=i.z-d.z,y=r.x-d.x,N=r.y-d.y,F=r.z-d.z,O=Math.abs(p),P=Math.abs(m),U=Math.abs(S);let x,w,Y,B,Z,st,k,lt,$,W,G,nt;if(O>=P&&O>=U?(Y=p,st=_,$=T,nt=y,p>=0?(x=m,w=S,B=v,Z=E,k=D,lt=M,W=N,G=F):(x=S,w=m,B=E,Z=v,k=M,lt=D,W=F,G=N)):P>=U?(Y=m,st=v,$=D,nt=N,m>=0?(x=S,w=p,B=E,Z=_,k=M,lt=T,W=F,G=y):(x=p,w=S,B=_,Z=E,k=T,lt=M,W=y,G=F)):(Y=S,st=E,$=M,nt=F,S>=0?(x=p,w=m,B=_,Z=v,k=T,lt=D,W=y,G=N):(x=m,w=p,B=v,Z=_,k=D,lt=T,W=N,G=y)),Y===0)return null;const it=x/Y,ct=w/Y,At=1/Y,Ut=B-it*st,ie=Z-ct*st,C=k-it*$,J=lt-ct*$,mt=W-it*nt,yt=G-ct*nt,Mt=mt*J-yt*C,Ht=Ut*yt-ie*mt,ee=C*ie-J*Ut;if(u){if(Mt<0||Ht<0||ee<0)return null}else if((Mt<0||Ht<0||ee<0)&&(Mt>0||Ht>0||ee>0))return null;const xt=Mt+Ht+ee;if(xt===0)return null;const Gt=At*(Mt*st+Ht*$+ee*nt);return(xt>0?Gt<0:Gt>0)?null:this.at(Gt/xt,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class GE extends Uc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $r,this.combine=aS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mv=new hn,qr=new HE,tc=new Bp,yv=new dt,ec=new dt,nc=new dt,ic=new dt,Ev=new dt,Tv=new dt,bv=new dt,ac=new Ne,rc=new Ne,sc=new Ne,zh=new fn,oc=new fn,Av=new dt,lc=new dt;class vr extends Oa{constructor(e=new es,i=new GE){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){return this.getVertexAttribute("position",e,i)}getVertexAttribute(e,i,r){const u=this.geometry,f=u.attributes[e],d=u.morphAttributes[e],h=u.morphTargetsRelative;r.fromBufferAttribute(f,i);const p=this.morphTargetInfluences;if(d&&p){oc.setScalar(0);for(let m=0,S=d.length;m<S;m++){const _=p[m];_!==0&&(zh.fromBufferAttribute(d[m],i),h?oc.addScaledVector(zh,_):oc.addScaledVector(zh.sub(r),_))}r.add(oc)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),tc.copy(r.boundingSphere),tc.applyMatrix4(f),qr.copy(e.ray).recast(e.near),!(tc.containsPoint(qr.origin)===!1&&(qr.intersectSphere(tc,yv)===null||qr.origin.distanceToSquared(yv)>(e.far-e.near)**2))&&(Mv.copy(f).invert(),qr.copy(e.ray).applyMatrix4(Mv),!(r.boundingBox!==null&&qr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,qr)))}_computeIntersections(e,i,r){let u;const f=this.geometry,d=this.material,h=f.index,p=f.attributes.position,m=f.attributes.uv,S=f.attributes.uv1,_=f.attributes.normal,v=f.groups,E=f.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,D=v.length;T<D;T++){const M=v[T],y=d[M.materialIndex],N=Math.max(M.start,E.start),F=Math.min(h.count,Math.min(M.start+M.count,E.start+E.count));for(let O=N,P=F;O<P;O+=3){const U=h.getX(O),x=h.getX(O+1),w=h.getX(O+2);u=uc(this,y,e,r,m,S,_,U,x,w),u&&(u.faceIndex=Math.floor(O/3),u.face.materialIndex=M.materialIndex,i.push(u))}}else{const T=Math.max(0,E.start),D=Math.min(h.count,E.start+E.count);for(let M=T,y=D;M<y;M+=3){const N=h.getX(M),F=h.getX(M+1),O=h.getX(M+2);u=uc(this,d,e,r,m,S,_,N,F,O),u&&(u.faceIndex=Math.floor(M/3),i.push(u))}}else if(p!==void 0)if(Array.isArray(d))for(let T=0,D=v.length;T<D;T++){const M=v[T],y=d[M.materialIndex],N=Math.max(M.start,E.start),F=Math.min(p.count,Math.min(M.start+M.count,E.start+E.count));for(let O=N,P=F;O<P;O+=3){const U=O,x=O+1,w=O+2;u=uc(this,y,e,r,m,S,_,U,x,w),u&&(u.faceIndex=Math.floor(O/3),u.face.materialIndex=M.materialIndex,i.push(u))}}else{const T=Math.max(0,E.start),D=Math.min(p.count,E.start+E.count);for(let M=T,y=D;M<y;M+=3){const N=M,F=M+1,O=M+2;u=uc(this,d,e,r,m,S,_,N,F,O),u&&(u.faceIndex=Math.floor(M/3),i.push(u))}}}}function VE(o,e,i,r,u,f,d,h){let p;if(e.side===Yn?p=r.intersectTriangle(d,f,u,!0,h):p=r.intersectTriangle(u,f,d,e.side===Qr,h),p===null)return null;lc.copy(h),lc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(lc);return m<i.near||m>i.far?null:{distance:m,point:lc.clone(),object:o}}function uc(o,e,i,r,u,f,d,h,p,m){o.getVertexAttribute("position",h,ec),o.getVertexAttribute("position",p,nc),o.getVertexAttribute("position",m,ic);const S=VE(o,e,i,r,ec,nc,ic,Av);if(S){const _=new dt;gr.getBarycoord(Av,ec,nc,ic,_),u&&(o.getVertexAttribute("uv",h,ac),o.getVertexAttribute("uv",p,rc),o.getVertexAttribute("uv",m,sc),S.uv=new Ne().addScaledVector(ac,_.x).addScaledVector(rc,_.y).addScaledVector(sc,_.z)),f&&(o.getVertexAttribute("uv1",h,ac),o.getVertexAttribute("uv1",p,rc),o.getVertexAttribute("uv1",m,sc),S.uv1=new Ne().addScaledVector(ac,_.x).addScaledVector(rc,_.y).addScaledVector(sc,_.z)),d&&(o.getVertexAttribute("normal",h,Ev),o.getVertexAttribute("normal",p,Tv),o.getVertexAttribute("normal",m,bv),S.normal=new dt().addScaledVector(Ev,_.x).addScaledVector(Tv,_.y).addScaledVector(bv,_.z),S.normal.dot(r.direction)>0&&S.normal.multiplyScalar(-1));const v={a:h,b:p,c:m,normal:new dt,materialIndex:0};gr.getNormal(ec,nc,ic,v.normal),S.face=v,S.barycoord=_}return S}class XE extends Zn{constructor(e=null,i=1,r=1,u,f,d,h,p,m=sn,S=sn,_,v){super(null,d,h,p,m,S,u,f,_,v),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wr=new Bp,kE=new Ne(.5,.5),cc=new dt;class wc{constructor(e=new pr,i=new pr,r=new pr,u=new pr,f=new pr,d=new pr){this.planes=[e,i,r,u,f,d]}set(e,i,r,u,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Gi,r=!1){const u=this.planes,f=e.elements,d=f[0],h=f[1],p=f[2],m=f[3],S=f[4],_=f[5],v=f[6],E=f[7],T=f[8],D=f[9],M=f[10],y=f[11],N=f[12],F=f[13],O=f[14],P=f[15];if(u[0].setComponents(m-d,E-S,y-T,P-N).normalize(),u[1].setComponents(m+d,E+S,y+T,P+N).normalize(),u[2].setComponents(m+h,E+_,y+D,P+F).normalize(),u[3].setComponents(m-h,E-_,y-D,P-F).normalize(),r)u[4].setComponents(p,v,M,O).normalize(),u[5].setComponents(m-p,E-v,y-M,P-O).normalize();else if(u[4].setComponents(m-p,E-v,y-M,P-O).normalize(),i===Gi)u[5].setComponents(m+p,E+v,y+M,P+O).normalize();else if(i===Rc)u[5].setComponents(p,v,M,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){Wr.center.set(0,0,0);const i=kE.distanceTo(e.center);return Wr.radius=.7071067811865476+i,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){const i=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const u=i[r];if(cc.x=u.normal.x>0?e.max.x:e.min.x,cc.y=u.normal.y>0?e.max.y:e.min.y,cc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Rv=new hn;class Hp{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,r=this._frustums;for(let u=0;u<i.length;u++){const f=i[u];Rv.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r[u]===void 0&&(r[u]=new wc),r[u].setFromProjectionMatrix(Rv,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,r=e._frustums;for(let u=0;u<e._count;u++)i[u]===void 0&&(i[u]=new wc),i[u].copy(r[u]);return this._count=e._count,this}clone(){return new Hp().copy(this)}}class wS extends Zn{constructor(e=[],i=_r,r,u,f,d,h,p,m,S){super(e,i,r,u,f,d,h,p,m,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uo extends Zn{constructor(e,i,r=aa,u,f,d,h=sn,p=sn,m,S=La,_=1){if(S!==La&&S!==Ra)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:i,depth:_};super(v,u,f,d,h,p,S,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class DS extends uo{constructor(e,i=aa,r=_r,u,f,d=sn,h=sn,p,m=La){const S={width:e,height:e,depth:1},_=[S,S,S,S,S,S];super(e,e,i,r,u,f,d,h,p,m),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class NS extends Zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ho extends es{constructor(e=1,i=1,r=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const p=[],m=[],S=[],_=[];let v=0,E=0;T("z","y","x",-1,-1,r,i,e,d,f,0),T("z","y","x",1,-1,r,i,-e,d,f,1),T("x","z","y",1,1,e,r,i,u,d,2),T("x","z","y",1,-1,e,r,-i,u,d,3),T("x","y","z",1,-1,e,i,r,u,f,4),T("x","y","z",-1,-1,e,i,-r,u,f,5),this.setIndex(p),this.setAttribute("position",new Ua(m,3)),this.setAttribute("normal",new Ua(S,3)),this.setAttribute("uv",new Ua(_,2));function T(D,M,y,N,F,O,P,U,x,w,Y){const B=O/x,Z=P/w,st=O/2,k=P/2,lt=U/2,$=x+1,W=w+1;let G=0,nt=0;const it=new dt;for(let ct=0;ct<W;ct++){const At=ct*Z-k;for(let Ut=0;Ut<$;Ut++){const ie=Ut*B-st;it[D]=ie*N,it[M]=At*F,it[y]=lt,m.push(it.x,it.y,it.z),it[D]=0,it[M]=0,it[y]=U>0?1:-1,S.push(it.x,it.y,it.z),_.push(Ut/x),_.push(1-ct/w),G+=1}}for(let ct=0;ct<w;ct++)for(let At=0;At<x;At++){const Ut=v+At+$*ct,ie=v+At+$*(ct+1),C=v+(At+1)+$*(ct+1),J=v+(At+1)+$*ct;p.push(Ut,ie,J),p.push(ie,C,J),nt+=6}h.addGroup(E,nt,Y),E+=nt,v+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ho(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Lc extends es{constructor(e=1,i=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:u};const f=e/2,d=i/2,h=Math.floor(r),p=Math.floor(u),m=h+1,S=p+1,_=e/h,v=i/p,E=[],T=[],D=[],M=[];for(let y=0;y<S;y++){const N=y*v-d;for(let F=0;F<m;F++){const O=F*_-f;T.push(O,-N,0),D.push(0,0,1),M.push(F/h),M.push(1-y/p)}}for(let y=0;y<p;y++)for(let N=0;N<h;N++){const F=N+m*y,O=N+m*(y+1),P=N+1+m*(y+1),U=N+1+m*y;E.push(F,O,U),E.push(O,P,U)}this.setIndex(E),this.setAttribute("position",new Ua(T,3)),this.setAttribute("normal",new Ua(D,3)),this.setAttribute("uv",new Ua(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lc(e.width,e.height,e.widthSegments,e.heightSegments)}}function co(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const u=o[i][r];if(Cv(u))u.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=u.clone();else if(Array.isArray(u))if(Cv(u[0])){const f=[];for(let d=0,h=u.length;d<h;d++)f[d]=u[d].clone();e[i][r]=f}else e[i][r]=u.slice();else e[i][r]=u}}return e}function qn(o){const e={};for(let i=0;i<o.length;i++){const r=co(o[i]);for(const u in r)e[u]=r[u]}return e}function Cv(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function qE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function US(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:be.workingColorSpace}const WE={clone:co,merge:qn};var YE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ZE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sr extends Uc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=YE,this.fragmentShader=ZE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=qE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?i.uniforms[u]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[u]={type:"m4",value:d.toArray()}:i.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const r in e.uniforms){const u=e.uniforms[r];switch(this.uniforms[r]={},u.type){case"t":this.uniforms[r].value=i[u.value]||null;break;case"c":this.uniforms[r].value=new Ie().setHex(u.value);break;case"v2":this.uniforms[r].value=new Ne().fromArray(u.value);break;case"v3":this.uniforms[r].value=new dt().fromArray(u.value);break;case"v4":this.uniforms[r].value=new fn().fromArray(u.value);break;case"m3":this.uniforms[r].value=new fe().fromArray(u.value);break;case"m4":this.uniforms[r].value=new hn().fromArray(u.value);break;default:this.uniforms[r].value=u.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class KE extends Sr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class QE extends Uc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=aE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class JE extends Uc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const fc=new dt,dc=new fo,ta=new dt;class LS extends Oa{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new hn,this.projectionMatrix=new hn,this.projectionMatrixInverse=new hn,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fc,dc,ta),ta.x===1&&ta.y===1&&ta.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,ta.set(1,1,1)).invert()}updateWorldMatrix(e,i,r=!1){const u=super.updateWorldMatrix(e,i,r);return this.matrixWorld.decompose(fc,dc,ta),ta.x===1&&ta.y===1&&ta.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,ta.set(1,1,1)).invert(),u}clone(){return new this.constructor().copy(this)}}const hr=new dt,wv=new Ne,Dv=new Ne;class Bi extends LS{constructor(e=50,i=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=bp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ph*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bp*2*Math.atan(Math.tan(ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,i){return this.getViewBounds(e,wv,Dv),i.subVectors(Dv,wv)}setViewOffset(e,i,r,u,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(ph*.5*this.fov)/this.zoom,r=2*i,u=this.aspect*r,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;f+=d.offsetX*u/p,i-=d.offsetY*r/m,u*=d.width/p,r*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class jE extends LS{constructor(e=-1,i=1,r=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,d=r+e,h=u+i,p=u-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=S*this.view.offsetY,p=h-S*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const no=-90,io=1;class Gp extends Oa{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Bi(no,io,e,i);u.layers=this.layers,this.add(u);const f=new Bi(no,io,e,i);f.layers=this.layers,this.add(f);const d=new Bi(no,io,e,i);d.layers=this.layers,this.add(d);const h=new Bi(no,io,e,i);h.layers=this.layers,this.add(h);const p=new Bi(no,io,e,i);p.layers=this.layers,this.add(p);const m=new Bi(no,io,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,u,f,d,h,p]=i;for(const m of i)this.remove(m);if(e===Gi)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Rc)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,p,m,S]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const D=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let M=!1;e.isWebGLRenderer===!0?M=e.state.buffers.depth.getReversed():M=e.reversedDepthBuffer,e.setRenderTarget(r,0,u),M&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(r,1,u),M&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(r,2,u),M&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(r,3,u),M&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(r,4,u),M&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),r.texture.mipmapsAutoUpdate=D,e.setRenderTarget(r,5,u),M&&e.autoClear===!1&&e.clearDepth(),e.render(i,S),e.setRenderTarget(_,v,E),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class $E extends Bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Nv(o,e,i,r){const u=tT(r);switch(i){case gS:return o*e;case vS:return o*e/u.components*u.byteLength;case Op:return o*e/u.components*u.byteLength;case jr:return o*e*2/u.components*u.byteLength;case Pp:return o*e*2/u.components*u.byteLength;case _S:return o*e*3/u.components*u.byteLength;case Hi:return o*e*4/u.components*u.byteLength;case Ip:return o*e*4/u.components*u.byteLength;case vc:case Sc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case xc:case Mc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Qh:case jh:return Math.max(o,16)*Math.max(e,8)/4;case Kh:case Jh:return Math.max(o,8)*Math.max(e,8)/2;case $h:case tp:case np:case ip:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ep:case Ec:case ap:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case rp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case sp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case op:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case lp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case up:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case cp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case fp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case dp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case hp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case pp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case mp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case gp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case _p:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case vp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Sp:case xp:case Mp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case yp:case Ep:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Tc:case Tp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function tT(o){switch(o){case bi:case dS:return{byteLength:1,components:1};case xl:case hS:case ra:return{byteLength:2,components:1};case Up:case Lp:return{byteLength:2,components:4};case aa:case Np:case Ai:return{byteLength:4,components:1};case pS:case mS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wp}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function OS(){let o=null,e=!1,i=null,r=null;function u(f,d){r=o.requestAnimationFrame(u),i(f,d)}return{start:function(){e!==!0&&i!==null&&o!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function eT(o){const e=new WeakMap;function i(p,m){const S=p.array,_=p.usage,v=S.byteLength,E=o.createBuffer();o.bindBuffer(m,E),o.bufferData(m,S,_),p.onUploadCallback();let T;if(S instanceof Float32Array)T=o.FLOAT;else if(typeof Float16Array<"u"&&S instanceof Float16Array)T=o.HALF_FLOAT;else if(S instanceof Uint16Array)T=o.UNSIGNED_SHORT;else if(S instanceof Int16Array)T=o.SHORT;else if(S instanceof Uint32Array)T=o.UNSIGNED_INT;else if(S instanceof Int32Array)T=o.INT;else if(S instanceof Int8Array)T=o.BYTE;else if(S instanceof Uint8Array)T=o.UNSIGNED_BYTE;else if(S instanceof Uint8ClampedArray)T=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+S);return{buffer:E,type:T,bytesPerElement:S.BYTES_PER_ELEMENT,version:p.version,size:v}}function r(p,m,S){const _=m.array,v=m.updateRanges;if(o.bindBuffer(S,p),v.length===0)o.bufferSubData(S,0,_);else{v.sort(u);let E=0;for(let T=1;T<v.length;T++){const D=v[E],M=v[T];M.start<=D.start+D.count+1?D.count=Math.max(D.count,M.start+M.count-D.start):(++E,v[E]=M)}v.length=E+1;for(let T=0,D=v.length;T<D;T++){const M=v[T];o.bufferSubData(S,M.start*_.BYTES_PER_ELEMENT,_,M.start,M.count)}m.clearUpdateRanges()}m.onUploadCallback()}function u(p,m){return p.start-m.start}function f(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function d(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(o.deleteBuffer(m.buffer),e.delete(p))}function h(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const _=e.get(p);(!_||_.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const S=e.get(p);if(S===void 0)e.set(p,i(p,m));else if(S.version<p.version){if(S.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(S.buffer,p,m),S.version=p.version}}return{get:f,remove:d,update:h}}var nT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iT=`#ifdef USE_ALPHAHASH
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
#endif`,aT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,uT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cT=`#ifdef USE_BATCHING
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
#endif`,fT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mT=`#ifdef USE_IRIDESCENCE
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
#endif`,gT=`#ifdef USE_BUMPMAP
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
#endif`,_T=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ST=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,MT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ET=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,TT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bT=`#define PI 3.141592653589793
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
} // validated`,AT=`vec3 transformedNormal = objectNormal;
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
#endif`,RT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,CT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,NT="gl_FragColor = linearToOutputTexel( gl_FragColor );",UT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,LT=`#ifdef USE_ENVMAP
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
#endif`,OT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,PT=`#ifdef USE_ENVMAP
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
#endif`,IT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zT=`#ifdef USE_ENVMAP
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
#endif`,FT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,BT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,HT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,GT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,VT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,XT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,WT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,YT=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ZT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,KT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,QT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,JT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jT=`PhysicalMaterial material;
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
#endif`,$T=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,tb=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,eb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,nb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ib=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ob=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ub=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fb=`#if defined( USE_POINTS_UV )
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
#endif`,db=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mb=`#if defined( USE_MORPHCOLORS )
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
#endif`,gb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_b=`#ifdef USE_MORPHTARGETS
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
#endif`,vb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tb=`#ifdef USE_NORMALMAP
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
#endif`,bb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ab=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ub=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ob=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ib=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Fb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hb=`float getShadowMask() {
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
}`,Gb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vb=`#ifdef USE_SKINNING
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
#endif`,Xb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kb=`#ifdef USE_SKINNING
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
#endif`,qb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kb=`#ifdef USE_TRANSMISSION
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
#endif`,Qb=`#ifdef USE_TRANSMISSION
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
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nA=`uniform sampler2D t2D;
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
}`,iA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oA=`#include <common>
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
}`,lA=`#if DEPTH_PACKING == 3200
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
}`,uA=`#define DISTANCE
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
}`,cA=`#define DISTANCE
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
}`,fA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hA=`uniform float scale;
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
}`,pA=`uniform vec3 diffuse;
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
}`,mA=`#include <common>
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
}`,gA=`uniform vec3 diffuse;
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
}`,_A=`#define LAMBERT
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
}`,vA=`#define LAMBERT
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
}`,SA=`#define MATCAP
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
}`,xA=`#define MATCAP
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
}`,MA=`#define NORMAL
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
}`,yA=`#define NORMAL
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
}`,EA=`#define PHONG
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
}`,TA=`#define PHONG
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
}`,bA=`#define STANDARD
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
}`,AA=`#define STANDARD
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
}`,RA=`#define TOON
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
}`,CA=`#define TOON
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
}`,wA=`uniform float size;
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
}`,DA=`uniform vec3 diffuse;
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
}`,NA=`#include <common>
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
}`,UA=`uniform vec3 color;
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
}`,LA=`uniform float rotation;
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
}`,OA=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:nT,alphahash_pars_fragment:iT,alphamap_fragment:aT,alphamap_pars_fragment:rT,alphatest_fragment:sT,alphatest_pars_fragment:oT,aomap_fragment:lT,aomap_pars_fragment:uT,batching_pars_vertex:cT,batching_vertex:fT,begin_vertex:dT,beginnormal_vertex:hT,bsdfs:pT,iridescence_fragment:mT,bumpmap_pars_fragment:gT,clipping_planes_fragment:_T,clipping_planes_pars_fragment:vT,clipping_planes_pars_vertex:ST,clipping_planes_vertex:xT,color_fragment:MT,color_pars_fragment:yT,color_pars_vertex:ET,color_vertex:TT,common:bT,defaultnormal_vertex:AT,displacementmap_pars_vertex:RT,displacementmap_vertex:CT,emissivemap_fragment:wT,emissivemap_pars_fragment:DT,colorspace_fragment:NT,colorspace_pars_fragment:UT,envmap_fragment:LT,envmap_common_pars_fragment:OT,envmap_pars_fragment:PT,envmap_pars_vertex:IT,envmap_physical_pars_fragment:YT,envmap_vertex:zT,fog_vertex:FT,fog_pars_vertex:BT,fog_fragment:HT,fog_pars_fragment:GT,gradientmap_pars_fragment:VT,lightmap_pars_fragment:XT,lights_lambert_fragment:kT,lights_lambert_pars_fragment:qT,lights_pars_begin:WT,lights_toon_fragment:ZT,lights_toon_pars_fragment:KT,lights_phong_fragment:QT,lights_phong_pars_fragment:JT,lights_physical_fragment:jT,lights_physical_pars_fragment:$T,lights_fragment_begin:tb,lights_fragment_maps:eb,lights_fragment_end:nb,lightprobes_pars_fragment:ib,logdepthbuf_fragment:ab,logdepthbuf_pars_fragment:rb,logdepthbuf_pars_vertex:sb,logdepthbuf_vertex:ob,map_fragment:lb,map_pars_fragment:ub,map_particle_fragment:cb,map_particle_pars_fragment:fb,metalnessmap_fragment:db,metalnessmap_pars_fragment:hb,morphinstance_vertex:pb,morphcolor_vertex:mb,morphnormal_vertex:gb,morphtarget_pars_vertex:_b,morphtarget_vertex:vb,normal_fragment_begin:Sb,normal_fragment_maps:xb,normal_pars_fragment:Mb,normal_pars_vertex:yb,normal_vertex:Eb,normalmap_pars_fragment:Tb,clearcoat_normal_fragment_begin:bb,clearcoat_normal_fragment_maps:Ab,clearcoat_pars_fragment:Rb,iridescence_pars_fragment:Cb,opaque_fragment:wb,packing:Db,premultiplied_alpha_fragment:Nb,project_vertex:Ub,dithering_fragment:Lb,dithering_pars_fragment:Ob,roughnessmap_fragment:Pb,roughnessmap_pars_fragment:Ib,shadowmap_pars_fragment:zb,shadowmap_pars_vertex:Fb,shadowmap_vertex:Bb,shadowmask_pars_fragment:Hb,skinbase_vertex:Gb,skinning_pars_vertex:Vb,skinning_vertex:Xb,skinnormal_vertex:kb,specularmap_fragment:qb,specularmap_pars_fragment:Wb,tonemapping_fragment:Yb,tonemapping_pars_fragment:Zb,transmission_fragment:Kb,transmission_pars_fragment:Qb,uv_pars_fragment:Jb,uv_pars_vertex:jb,uv_vertex:$b,worldpos_vertex:tA,background_vert:eA,background_frag:nA,backgroundCube_vert:iA,backgroundCube_frag:aA,cube_vert:rA,cube_frag:sA,depth_vert:oA,depth_frag:lA,distance_vert:uA,distance_frag:cA,equirect_vert:fA,equirect_frag:dA,linedashed_vert:hA,linedashed_frag:pA,meshbasic_vert:mA,meshbasic_frag:gA,meshlambert_vert:_A,meshlambert_frag:vA,meshmatcap_vert:SA,meshmatcap_frag:xA,meshnormal_vert:MA,meshnormal_frag:yA,meshphong_vert:EA,meshphong_frag:TA,meshphysical_vert:bA,meshphysical_frag:AA,meshtoon_vert:RA,meshtoon_frag:CA,points_vert:wA,points_frag:DA,shadow_vert:NA,shadow_frag:UA,sprite_vert:LA,sprite_frag:OA};class Vp extends ia{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new wS(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new ho(5,5,5),f=new Sr({name:"CubemapFromEquirect",uniforms:co(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Yn,blending:ro});f.uniforms.tEquirect.value=i;const d=new vr(u,f),h=i.minFilter;return i.minFilter===oo&&(i.minFilter=Wn),new Gp(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,r=!0,u=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,u);e.setRenderTarget(f)}}class PS{constructor(e,i){this._renderer=e,this._name=i,this._cubeCamera=new Gp(1,10,null),this._boxMesh=new vr(new ho(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,i){let r;return e.mapping===_r||e.mapping===Jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lv(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uv(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(i,0,r),i}render(e,i,r){const u=this._boxMesh,f=this._cubeCamera;u.material=r,f.renderTarget=e,f.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),f.update(this._renderer,u),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Dc(o,e,i){return new Vp(o,{minFilter:oo,generateMipmaps:e,type:ra,colorSpace:bc,depthBuffer:i})}function po(o,e,i){return new Sr({name:o,uniforms:e,vertexShader:_e.cube_vert,fragmentShader:i,side:Yn,blending:ro,depthTest:!1,depthWrite:!1})}function Uv(o){return po(o+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lv(o){return po(o+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const PA=256,Ov=256,IA=512;class zA{constructor(e){this._cubeMapGenerator=new PS(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,i,r=null){const u=i*9-1,f=(u<0?Math.max(u+1,0):Math.pow(2,u))/64,d=Math.min(Math.max(Ap(6/f),16),PA),h=Math.min(2*d,Ov),p=2/h,m=2/d,S=Math.max(Math.sqrt(Math.max(f*f-m*m/3-p*p/6,0)),.25*m);r!==null&&r.width!==d&&(r.dispose(),r=null),r===null&&(r=Dc(d,!1,!1),r.texture.minFilter=Wn);const _=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=FA());const v=this._blurMaterial.uniforms;return v.envMap.value=_.texture,v.falloff.value=-.5/(S*S),v.level.value=Math.log2(_.width/h),v.sourceSize.value=h,v.radius.value=d>16?Math.ceil(4*S/p):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const i=e.image,u=e.mapping===_r||e.mapping===Jr?i[0].width||i[0].image.width:i.width/8,f=Math.min(Math.max(Ap(u),Ov),IA);return this._sourceTarget!==null&&this._sourceTarget.width!==f&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dc(f,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function FA(){return po("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Vt={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},na={basic:{uniforms:qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:qn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:qn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Ie(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:qn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:qn([Vt.points,Vt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:qn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:qn([Vt.common,Vt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:qn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:qn([Vt.sprite,Vt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:qn([Vt.common,Vt.displacementmap,{referencePosition:{value:new dt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:qn([Vt.lights,Vt.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};na.physical={uniforms:qn([na.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const hc={r:0,b:0,g:0},BA=new hn,IS=new fe;IS.set(-1,0,0,0,1,0,0,0,1);function HA(o,e,i,r,u,f){const d=new Ie(0);let h=u===!0?0:1,p,m,S=null,_=0,v=null,E=new WeakMap,T=null;function D(P){let U=P.isScene===!0?P.background:null;if(U&&U.isTexture){const x=U.mapping;(x===_r||x===Jr||x===gc||x===_c)&&P.backgroundBlurriness>0&&U.isPMREMTexture===!1?U=M(P):U=e.get(U)}return U}function M(P){const U=P.background;let x=E.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},E.set(P,x));const w=P.backgroundBlurriness;if(x.texture!==U||x.version!==U.pmremVersion||x.blurriness!==w){const Y=U.image;if(!(Y&&(U.isCubeTexture===!0?Y.length===6&&Y.includes(void 0)===!1:Y.height>0)))return null;T===null&&(T=new zA(o)),x.renderTarget=T.fromTexture(U,w,x.renderTarget),x.texture!==U&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),U.addEventListener("dispose",x.onTextureDispose),x.texture=U),x.version=U.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function y(P){let U=!1;const x=D(P);x===null?F(d,h):x&&x.isColor&&(F(x,1),U=!0);const w=o.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,f):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||U)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function N(P,U){const x=D(U);x&&x.isCubeTexture?(m===void 0&&(m=new vr(new ho(1,1,1),new Sr({name:"BackgroundCubeMaterial",uniforms:co(na.backgroundCube.uniforms),vertexShader:na.backgroundCube.vertexShader,fragmentShader:na.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(w,Y,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),m.material.uniforms.envMap.value=x,m.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(BA.makeRotationFromEuler(U.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(IS),m.material.toneMapped=be.getTransfer(x.colorSpace)!==Ve,(S!==x||_!==x.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,S=x,_=x.version,v=o.toneMapping),m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null)):x&&x.isTexture&&(p===void 0&&(p=new vr(new Lc(2,2),new Sr({name:"BackgroundMaterial",uniforms:co(na.background.uniforms),vertexShader:na.background.vertexShader,fragmentShader:na.background.fragmentShader,side:Qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(p)),p.material.uniforms.t2D.value=x,p.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,p.material.toneMapped=be.getTransfer(x.colorSpace)!==Ve,x.matrixAutoUpdate===!0&&x.updateMatrix(),p.material.uniforms.uvTransform.value.copy(x.matrix),(S!==x||_!==x.version||v!==o.toneMapping)&&(p.material.needsUpdate=!0,S=x,_=x.version,v=o.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null))}function F(P,U){P.getRGB(hc,US(o)),i.buffers.color.setClear(hc.r,hc.g,hc.b,U,f)}function O(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),E=new WeakMap,T!==null&&(T.dispose(),T=null)}return{getClearColor:function(){return d},setClearColor:function(P,U=1){d.set(P),h=U,F(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(P){h=P,F(d,h)},render:y,addToRenderList:N,dispose:O}}function GA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=v(null);let f=u,d=!1;function h(Z,st,k,lt,$){let W=!1;const G=_(Z,lt,k,st);f!==G&&(f=G,m(f.object)),W=E(Z,lt,k,$),W&&T(Z,lt,k,$),$!==null&&e.update($,o.ELEMENT_ARRAY_BUFFER),(W||d)&&(d=!1,O(Z,st,k,lt),$!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function p(){return o.createVertexArray()}function m(Z){return o.bindVertexArray(Z)}function S(Z){return o.deleteVertexArray(Z)}function _(Z,st,k,lt){const $=lt.wireframe===!0;let W=r[st.id];W===void 0&&(W={},r[st.id]=W);const G=Z.isInstancedMesh===!0?Z.id:0;let nt=W[G];nt===void 0&&(nt={},W[G]=nt);let it=nt[k.id];it===void 0&&(it={},nt[k.id]=it);let ct=it[$];return ct===void 0&&(ct=v(p()),it[$]=ct),ct}function v(Z){const st=[],k=[],lt=[];for(let $=0;$<i;$++)st[$]=0,k[$]=0,lt[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:st,enabledAttributes:k,attributeDivisors:lt,object:Z,attributes:{},index:null}}function E(Z,st,k,lt){const $=f.attributes,W=st.attributes;let G=0;const nt=k.getAttributes();for(const it in nt)if(nt[it].location>=0){const At=$[it];let Ut=W[it];if(Ut===void 0&&(it==="instanceMatrix"&&Z.instanceMatrix&&(Ut=Z.instanceMatrix),it==="instanceColor"&&Z.instanceColor&&(Ut=Z.instanceColor)),At===void 0||At.attribute!==Ut||Ut&&At.data!==Ut.data)return!0;G++}return f.attributesNum!==G||f.index!==lt}function T(Z,st,k,lt){const $={},W=st.attributes;let G=0;const nt=k.getAttributes();for(const it in nt)if(nt[it].location>=0){let At=W[it];At===void 0&&(it==="instanceMatrix"&&Z.instanceMatrix&&(At=Z.instanceMatrix),it==="instanceColor"&&Z.instanceColor&&(At=Z.instanceColor));const Ut={};Ut.attribute=At,At&&At.data&&(Ut.data=At.data),$[it]=Ut,G++}f.attributes=$,f.attributesNum=G,f.index=lt}function D(){const Z=f.newAttributes;for(let st=0,k=Z.length;st<k;st++)Z[st]=0}function M(Z){y(Z,0)}function y(Z,st){const k=f.newAttributes,lt=f.enabledAttributes,$=f.attributeDivisors;k[Z]=1,lt[Z]===0&&(o.enableVertexAttribArray(Z),lt[Z]=1),$[Z]!==st&&(o.vertexAttribDivisor(Z,st),$[Z]=st)}function N(){const Z=f.newAttributes,st=f.enabledAttributes;for(let k=0,lt=st.length;k<lt;k++)st[k]!==Z[k]&&(o.disableVertexAttribArray(k),st[k]=0)}function F(Z,st,k,lt,$,W,G){G===!0?o.vertexAttribIPointer(Z,st,k,$,W):o.vertexAttribPointer(Z,st,k,lt,$,W)}function O(Z,st,k,lt){D();const $=lt.attributes,W=k.getAttributes(),G=st.defaultAttributeValues;for(const nt in W){const it=W[nt];if(it.location>=0){let ct=$[nt];if(ct===void 0&&(nt==="instanceMatrix"&&Z.instanceMatrix&&(ct=Z.instanceMatrix),nt==="instanceColor"&&Z.instanceColor&&(ct=Z.instanceColor)),ct!==void 0){const At=ct.normalized,Ut=ct.itemSize,ie=e.get(ct);if(ie===void 0)continue;const C=ie.buffer,J=ie.type,mt=ie.bytesPerElement,yt=J===o.INT||J===o.UNSIGNED_INT||ct.gpuType===Np;if(ct.isInterleavedBufferAttribute){const Mt=ct.data,Ht=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,ee=ct.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let xt=0;xt<it.locationSize;xt++)y(it.location+xt,Mt.meshPerAttribute);Z.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let xt=0;xt<it.locationSize;xt++)M(it.location+xt);o.bindBuffer(o.ARRAY_BUFFER,C);for(let xt=0;xt<it.locationSize;xt++)F(it.location+xt,Ut/it.locationSize,J,At,Ht*mt,(ee+Ut/it.locationSize*xt)*mt,yt)}else{if(ct.isInstancedBufferAttribute){for(let Mt=0;Mt<it.locationSize;Mt++)y(it.location+Mt,ct.meshPerAttribute);Z.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Mt=0;Mt<it.locationSize;Mt++)M(it.location+Mt);o.bindBuffer(o.ARRAY_BUFFER,C);for(let Mt=0;Mt<it.locationSize;Mt++)F(it.location+Mt,Ut/it.locationSize,J,At,Ut*mt,Ut/it.locationSize*Mt*mt,yt)}}else if(G!==void 0){const At=G[nt];if(At!==void 0)switch(At.length){case 2:o.vertexAttrib2fv(it.location,At);break;case 3:o.vertexAttrib3fv(it.location,At);break;case 4:o.vertexAttrib4fv(it.location,At);break;default:o.vertexAttrib1fv(it.location,At)}}}}N()}function P(){Y();for(const Z in r){const st=r[Z];for(const k in st){const lt=st[k];for(const $ in lt){const W=lt[$];for(const G in W)S(W[G].object),delete W[G];delete lt[$]}}delete r[Z]}}function U(Z){if(r[Z.id]===void 0)return;const st=r[Z.id];for(const k in st){const lt=st[k];for(const $ in lt){const W=lt[$];for(const G in W)S(W[G].object),delete W[G];delete lt[$]}}delete r[Z.id]}function x(Z){for(const st in r){const k=r[st];for(const lt in k){const $=k[lt];if($[Z.id]===void 0)continue;const W=$[Z.id];for(const G in W)S(W[G].object),delete W[G];delete $[Z.id]}}}function w(Z){for(const st in r){const k=r[st],lt=Z.isInstancedMesh===!0?Z.id:0,$=k[lt];if($!==void 0){for(const W in $){const G=$[W];for(const nt in G)S(G[nt].object),delete G[nt];delete $[W]}delete k[lt],Object.keys(k).length===0&&delete r[st]}}}function Y(){B(),d=!0,f!==u&&(f=u,m(f.object))}function B(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:Y,resetDefaultState:B,dispose:P,releaseStatesOfGeometry:U,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:D,enableAttribute:M,disableUnusedAttributes:N}}function VA(o,e,i){let r;function u(p){r=p}function f(p,m){o.drawArrays(r,p,m),i.update(m,r,1)}function d(p,m,S){S!==0&&(o.drawArraysInstanced(r,p,m,S),i.update(m,r,S))}function h(p,m,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,m,0,S);let v=0;for(let E=0;E<S;E++)v+=m[E];i.update(v,r,1)}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function XA(o,e,i,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(x){return!(x!==Hi&&r.convert(x)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(x){const w=x===ra&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==bi&&x!==Ai&&!w&&r.convert(x)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(x){if(x==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const S=p(m);S!==m&&(le("WebGLRenderer:",m,"not supported, using",S,"instead."),m=S);const _=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.logarithmicDepthBuffer===!0&&_===!1;i.reversedDepthBuffer===!0&&_===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&_===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),F=o.getParameter(o.MAX_VARYING_VECTORS),O=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=o.getParameter(o.MAX_SAMPLES),U=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:E,maxVertexTextures:T,maxTextureSize:D,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:N,maxVaryings:F,maxFragmentUniforms:O,maxSamples:P,samples:U}}function kA(o){const e=this;let i=null,r=0,u=!1,f=!1;const d=new pr,h=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const E=_.length!==0||v||r!==0||u;return u=v,r=_.length,E},this.beginShadows=function(){f=!0,S(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,v){i=S(_,v,0)},this.setState=function(_,v,E){const T=_.clippingPlanes,D=_.clipIntersection,M=_.clipShadows,y=o.get(_);if(!u||T===null||T.length===0||f&&!M)f?S(null):m();else{const N=f?0:r,F=N*4;let O=y.clippingState||null;p.value=O,O=S(T,v,F,E);for(let P=0;P!==F;++P)O[P]=i[P];y.clippingState=O,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=N}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function S(_,v,E,T){const D=_!==null?_.length:0;let M=null;if(D!==0){if(M=p.value,T!==!0||M===null){const y=E+D*4,N=v.matrixWorldInverse;h.getNormalMatrix(N),(M===null||M.length<y)&&(M=new Float32Array(y));for(let F=0,O=E;F!==D;++F,O+=4)d.copy(_[F]).applyMatrix4(N,h),d.normal.toArray(M,O),M[O+3]=d.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,M}}const Pv=256,qA=3,WA=20,zS=256,FS=16,YA=3,ZA=new dt,KA=new Ie;class Nc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new PS(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,r=.1,u=100,f={}){const{size:d=256,position:h=ZA}=f,p=this._renderer;this._setSize(d);const m=this._allocateTarget(),S=this._getSourceTarget(!0);i>0&&(S.texture.mipmapsAutoUpdate=!1);const _=p.autoClear,v=p.autoClearColor,E=p.autoClearDepth,T=p.autoClearStencil,D=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,D===null&&(e.background=p.getClearColor(KA));const M=new Gp(r,u,S);return M.position.copy(h),M.update(p,e),p.autoClear=_,p.autoClearColor=v,p.autoClearDepth=E,p.autoClearStencil=T,e.background=D,i>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(Pv,Ap(e))}_fromTexture(e,i){e.mapping===_r||e.mapping===Jr?this._setSize(e.image.length===0?Pv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,i=Dc(e,!1,!1),r=Math.log2(e)-qA;for(let u=0;u<=r;u++)i.texture.mipmaps.push({width:e>>u,height:e>>u});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Dc(i,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=QA(),this._integrationMaterial=JA());const i=this._cubeSize,r=e.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/FS);for(let d=0;d<=r;d++){const h=Nc.lodToRoughness(d,r);if(d>r-YA)f.roughness.value=h,this._cubeMapGenerator.render(e,d,this._integrationMaterial);else{const p=h>0?Math.log2(i)+.5*Math.log2(6/(zS*Math.pow(h,4)))+.5:0;u.roughness.value=h,u.lodBias.value=p,this._cubeMapGenerator.render(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=jA());const r=this._blurMaterial,u=r.uniforms,f=this._sourceTarget;u.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,u.envMap.value=f.texture,this._cubeMapGenerator.render(e,0,r),u.envMap.value=e.texture,this._cubeMapGenerator.render(f,0,r)}}function QA(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zS}u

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
	`)}function JA(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:FS}},`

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
	`)}function jA(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${WA}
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
	`)}function $A(o){let e=new WeakMap,i=new WeakMap,r=null;function u(v,E=!1){return v==null?null:E?d(v):f(v)}function f(v){if(v&&v.isTexture){const E=v.mapping;if(E===gc||E===_c)if(e.has(v)){const T=e.get(v).texture;return h(T,v.mapping)}else{const T=v.image;if(T&&T.height>0){const D=new Vp(T.height);return D.fromEquirectangularTexture(o,v),e.set(v,D),v.addEventListener("dispose",m),h(D.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const E=v.mapping,T=E===gc||E===_c,D=E===_r||E===Jr;if(T||D){let M=i.get(v);const y=M!==void 0?M.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==y)return r===null&&(r=new Nc(o)),M=T?r.fromEquirectangular(v,M):r.fromCubemap(v,M),M.texture.pmremVersion=v.pmremVersion,i.set(v,M),M.texture;if(M!==void 0)return M.texture;{const N=v.image;return T&&N&&N.height>0||D&&N&&p(N)?(r===null&&(r=new Nc(o)),M=T?r.fromEquirectangular(v):r.fromCubemap(v),M.texture.pmremVersion=v.pmremVersion,i.set(v,M),v.addEventListener("dispose",S),M.texture):null}}}return v}function h(v,E){return E===gc?v.mapping=_r:E===_c&&(v.mapping=Jr),v}function p(v){let E=0;const T=6;for(let D=0;D<T;D++)v[D]!==void 0&&E++;return E===T}function m(v){const E=v.target;E.removeEventListener("dispose",m);const T=e.get(E);T!==void 0&&(e.delete(E),T.dispose())}function S(v){const E=v.target;E.removeEventListener("dispose",S);const T=i.get(E);T!==void 0&&(i.delete(E),T.dispose())}function _(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:u,dispose:_}}function t1(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const u=o.getExtension(r);return e[r]=u,u}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const u=i(r);return u===null&&wa("WebGLRenderer: "+r+" extension not supported."),u}}}function e1(o,e,i,r){const u={},f=new WeakMap,d=new FinalizationRegistry(T=>delete u[T]);function h(T){p(T.target)}function p(T){T.index!==null&&e.remove(T.index);for(const M in T.attributes)e.remove(T.attributes[M]);T.removeEventListener("dispose",h),delete u[T.id],d.unregister(T);const D=f.get(T);D&&(e.remove(D),f.delete(T)),r.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function m(T,D){return u[D.id]!==void 0||(D.addEventListener("dispose",h),u[D.id]=new WeakRef(D),d.register(D,D.id,D),i.memory.geometries++),D}function S(T){const D=T.attributes;for(const M in D)e.update(D[M],o.ARRAY_BUFFER)}function _(T){const D=T.index,M=T.attributes.position;let y=0;if(M===void 0)return;const N=D!==null?D.count:M.count-1,F=M.count>=65535?CS:RS,O=new F(Math.ceil(N/3)*6,1),P=O.array;if(D!==null){const x=D.array;y=D.version;for(let w=0,Y=0;w<N;w+=3){const B=x[w+0],Z=x[w+1],st=x[w+2];P[Y++]=B,P[Y++]=Z,P[Y++]=Z,P[Y++]=st,P[Y++]=st,P[Y++]=B}}else{y=M.version;for(let x=0,w=0;x<N;x+=3){const Y=x+0,B=x+1,Z=x+2;P[w++]=Y,P[w++]=B,P[w++]=B,P[w++]=Z,P[w++]=Z,P[w++]=Y}}O.version=y;const U=f.get(T);U&&e.remove(U),f.set(T,O)}function v(T){const D=f.get(T);if(D){const M=T.index;M!==null&&D.version<M.version&&_(T)}else _(T);return f.get(T)}function E(){for(const T in u){const D=u[T].deref();D!==void 0&&p(D)}}return{get:m,update:S,getWireframeAttribute:v,dispose:E}}function n1(o,e,i){let r;function u(_){r=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function p(_,v){o.drawElements(r,v,f,_*d),i.update(v,r,1)}function m(_,v,E){E!==0&&(o.drawElementsInstanced(r,v,f,_*d,E),i.update(v,r,E))}function S(_,v,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,f,_,0,E);let D=0;for(let M=0;M<E;M++)D+=v[M];i.update(D,r,1)}this.setMode=u,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=S}function i1(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:Le("WebGLInfo: Unknown draw mode:",d);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:r}}function a1(o,e,i){const r=new WeakMap,u=new fn;function f(d,h,p){const m=d.morphTargetInfluences,S=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=S!==void 0?S.length:0;let v=r.get(h);if(v===void 0||v.count!==_){let B=function(){w.dispose(),r.delete(h),h.removeEventListener("dispose",B)};var E=B;v!==void 0&&v.texture.dispose();const T=h.morphAttributes.position!==void 0,D=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],N=h.morphAttributes.normal||[],F=h.morphAttributes.color||[];let O=0;T===!0&&(O=1),D===!0&&(O=2),M===!0&&(O=3);let P=h.attributes.position.count*O,U=1;P>e.maxTextureSize&&(U=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const x=new Float32Array(P*U*4*_),w=new ES(x,P,U,_);w.type=Ai,w.needsUpdate=!0;const Y=O*4;for(let Z=0;Z<_;Z++){const st=y[Z],k=N[Z],lt=F[Z],$=P*U*4*Z;for(let W=0;W<st.count;W++){const G=W*Y;T===!0&&(u.fromBufferAttribute(st,W),x[$+G+0]=u.x,x[$+G+1]=u.y,x[$+G+2]=u.z,x[$+G+3]=0),D===!0&&(u.fromBufferAttribute(k,W),x[$+G+4]=u.x,x[$+G+5]=u.y,x[$+G+6]=u.z,x[$+G+7]=0),M===!0&&(u.fromBufferAttribute(lt,W),x[$+G+8]=u.x,x[$+G+9]=u.y,x[$+G+10]=u.z,x[$+G+11]=lt.itemSize===4?u.w:1)}}v={count:_,texture:w,size:new Ne(P,U)},r.set(h,v),h.addEventListener("dispose",B)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let M=0;M<m.length;M++)T+=m[M];const D=h.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",D),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:f}}function r1(o,e,i,r,u){let f=new WeakMap;function d(m){const S=u.render.frame,_=m.geometry,v=e.get(m,_);if(f.get(v)!==S&&(e.update(v),f.set(v,S)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),f.get(m)!==S&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),f.set(m,S))),m.isSkinnedMesh){const E=m.skeleton;f.get(E)!==S&&(E.update(),f.set(E,S))}return v}function h(){f=new WeakMap}function p(m){const S=m.target;S.removeEventListener("dispose",p),r.releaseStatesOfObject(S),i.remove(S.instanceMatrix),S.instanceColor!==null&&i.remove(S.instanceColor)}return{update:d,dispose:h}}const s1={[rS]:"LINEAR_TONE_MAPPING",[sS]:"REINHARD_TONE_MAPPING",[oS]:"CINEON_TONE_MAPPING",[Dp]:"ACES_FILMIC_TONE_MAPPING",[uS]:"AGX_TONE_MAPPING",[cS]:"NEUTRAL_TONE_MAPPING",[lS]:"CUSTOM_TONE_MAPPING"};function o1(o,e,i,r,u,f){const d=new ia(e,i,{type:o,depthBuffer:u,stencilBuffer:f,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,p=null,m=null;const S=new es;S.setAttribute("position",new Ua([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new Ua([0,2,0,0,2,0],2));const _=new KE({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new vr(S,_),E=new jE(-1,1,1,-1,0,1);let T=null,D=null,M=!1,y,N=null,F=[],O=!1,P=performance.now();this.setSize=function(U,x){d.setSize(U,x),h!==null&&h.setSize(U,x),p!==null&&p.setSize(U,x);for(let w=0;w<F.length;w++){const Y=F[w];Y.setSize&&Y.setSize(U,x)}},this.setEffects=function(U){F=U,O=F.length>0&&F[0].isRenderPass===!0;const x=d.width,w=d.height;F.length>0&&h===null&&(h=new ia(x,w,{type:ra,depthBuffer:!1,stencilBuffer:!1}),p=new ia(x,w,{type:ra,depthBuffer:!1,stencilBuffer:!1}));const Y=u===!0&&F.some(B=>B.needsDepthTexture===!0);Y!==(d.depthTexture!==null)&&(Y===!0&&m===null&&(m=new uo(x,w),f===!0&&(m.format=Ra,m.type=lo)),d.dispose(),d.depthTexture=Y?m:null,d.resolveDepthBuffer=Y,d.storeMultisampledDepthBuffer=Y);for(let B=0;B<F.length;B++){const Z=F[B];Z.setSize&&Z.setSize(x,w),Y&&Z.needsDepthTexture===!0&&Z.setDepthTexture&&Z.setDepthTexture(m)}},this.begin=function(U,x){if(M||U.toneMapping===Da&&F.length===0)return!1;if(N=x,x!==null){const w=x.width,Y=x.height;(d.width!==w||d.height!==Y)&&this.setSize(w,Y)}return O===!1&&U.setRenderTarget(d),y=U.toneMapping,U.toneMapping=Da,!0},this.hasRenderPass=function(){return O},this.end=function(U){U.toneMapping=y,M=!0;const x=performance.now(),w=(x-P)/1e3;P=x;let Y=d,B=h;for(let Z=0;Z<F.length;Z++){const st=F[Z];st.enabled!==!1&&(st.render(U,B,Y,w),st.needsSwap!==!1&&(Y=B,B=B===h?p:h))}if(T!==U.outputColorSpace||D!==U.toneMapping){T=U.outputColorSpace,D=U.toneMapping,_.defines={},be.getTransfer(T)===Ve&&(_.defines.SRGB_TRANSFER="");const Z=s1[D];Z&&(_.defines[Z]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=Y.texture,U.setRenderTarget(N),U.render(v,E),N=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),m!==null&&m.dispose(),S.dispose(),_.dispose()}}const BS=new Zn,HS=new uo(1,1),GS=new DS(1),VS=new ES,XS=new TS,kS=new wS,Iv=[],zv=[],Fv=new Float32Array(16),Bv=new Float32Array(9),Hv=new Float32Array(4);function mo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const u=e*i;let f=Iv[u];if(f===void 0&&(f=new Float32Array(u),Iv[u]=f),e!==0){r.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function Mn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function yn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Oc(o,e){let i=zv[e];i===void 0&&(i=new Int32Array(e),zv[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function l1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function u1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2fv(this.addr,e),yn(i,e)}}function c1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Mn(i,e))return;o.uniform3fv(this.addr,e),yn(i,e)}}function f1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4fv(this.addr,e),yn(i,e)}}function d1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Mn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(Mn(i,r))return;Hv.set(r),o.uniformMatrix2fv(this.addr,!1,Hv),yn(i,r)}}function h1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Mn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(Mn(i,r))return;Bv.set(r),o.uniformMatrix3fv(this.addr,!1,Bv),yn(i,r)}}function p1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(Mn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(Mn(i,r))return;Fv.set(r),o.uniformMatrix4fv(this.addr,!1,Fv),yn(i,r)}}function m1(o,e){const i=this.cache;e=Number(e),i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function g1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2iv(this.addr,e),yn(i,e)}}function _1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3iv(this.addr,e),yn(i,e)}}function v1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4iv(this.addr,e),yn(i,e)}}function S1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function x1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2uiv(this.addr,e),yn(i,e)}}function M1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3uiv(this.addr,e),yn(i,e)}}function y1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4uiv(this.addr,e),yn(i,e)}}function Pc(o){return o.version===0&&(o.compareFunction=MS,o.needsUpdate=!0),o}function E1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?f=Pc(HS):f=BS,i.setTexture2D(e||f,u)}function T1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture3D(e||XS,u)}function b1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Pc(GS):f=kS,i.setTextureCube(e||f,u)}function A1(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture2DArray(e||VS,u)}function R1(o){switch(o){case 5126:return l1;case 35664:return u1;case 35665:return c1;case 35666:return f1;case 35674:return d1;case 35675:return h1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return _1;case 35669:case 35673:return v1;case 5125:return S1;case 36294:return x1;case 36295:return M1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return A1}}function C1(o,e){o.uniform1fv(this.addr,e)}function w1(o,e){const i=mo(e,this.size,2);o.uniform2fv(this.addr,i)}function D1(o,e){const i=mo(e,this.size,3);o.uniform3fv(this.addr,i)}function N1(o,e){const i=mo(e,this.size,4);o.uniform4fv(this.addr,i)}function U1(o,e){const i=mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function L1(o,e){const i=mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function O1(o,e){const i=mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function P1(o,e){o.uniform1iv(this.addr,e)}function I1(o,e){o.uniform2iv(this.addr,e)}function z1(o,e){o.uniform3iv(this.addr,e)}function F1(o,e){o.uniform4iv(this.addr,e)}function B1(o,e){o.uniform1uiv(this.addr,e)}function H1(o,e){o.uniform2uiv(this.addr,e)}function G1(o,e){o.uniform3uiv(this.addr,e)}function V1(o,e){o.uniform4uiv(this.addr,e)}function X1(o,e,i){const r=this.cache,u=e.length,f=Oc(i,u);Mn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=Pc(HS):d=BS;for(let h=0;h!==u;++h)i.setTexture2D(e[h]||d,f[h])}function k1(o,e,i){const r=this.cache,u=e.length,f=Oc(i,u);Mn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let d=0;d!==u;++d)i.setTexture3D(e[d]||XS,f[d])}function q1(o,e,i){const r=this.cache,u=e.length,f=Oc(i,u);Mn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Pc(GS):d=kS;for(let h=0;h!==u;++h)i.setTextureCube(e[h]||d,f[h])}function W1(o,e,i){const r=this.cache,u=e.length,f=Oc(i,u);Mn(r,f)||(o.uniform1iv(this.addr,f),yn(r,f));for(let d=0;d!==u;++d)i.setTexture2DArray(e[d]||VS,f[d])}function Y1(o){switch(o){case 5126:return C1;case 35664:return w1;case 35665:return D1;case 35666:return N1;case 35674:return U1;case 35675:return L1;case 35676:return O1;case 5124:case 35670:return P1;case 35667:case 35671:return I1;case 35668:case 35672:return z1;case 35669:case 35673:return F1;case 5125:return B1;case 36294:return H1;case 36295:return G1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return W1}}class Z1{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=R1(i.type)}}class K1{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Y1(i.type)}}class Q1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(e,i[h.id],r)}}}const Fh=/(\w+)(\])?(\[|\.)?/g;function Gv(o,e){o.seq.push(e),o.map[e.id]=e}function J1(o,e,i){const r=o.name,u=r.length;for(Fh.lastIndex=0;;){const f=Fh.exec(r),d=Fh.lastIndex;let h=f[1];const p=f[2]==="]",m=f[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===u){Gv(i,m===void 0?new Z1(h,o,e):new K1(h,o,e));break}else{let _=i.map[h];_===void 0&&(_=new Q1(h),Gv(i,_)),i=_}}}class yc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const h=e.getActiveUniform(i,d),p=e.getUniformLocation(i,h.name);J1(h,p,this)}const u=[],f=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?u.push(d):f.push(d);u.length>0&&(this.seq=u.concat(f))}setValue(e,i,r,u){const f=this.map[i];f!==void 0&&f.setValue(e,r,u)}setOptional(e,i,r){const u=i[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,i,r,u){for(let f=0,d=i.length;f!==d;++f){const h=i[f],p=r[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,u)}}static seqWithValue(e,i){const r=[];for(let u=0,f=e.length;u!==f;++u){const d=e[u];d.id in i&&r.push(d)}return r}}function Vv(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const j1=37297;let $1=0;function tR(o,e){const i=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=u;d<f;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const Xv=new fe;function eR(o){be._getMatrix(Xv,be.workingColorSpace,o);const e=`mat3( ${Xv.elements.map(i=>i.toFixed(4))} )`;switch(be.getTransfer(o)){case Ac:return[e,"LinearTransferOETF"];case Ve:return[e,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function kv(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+tR(o.getShaderSource(e),h)}else return f}function nR(o,e){const i=eR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const iR={[rS]:"Linear",[sS]:"Reinhard",[oS]:"Cineon",[Dp]:"ACESFilmic",[uS]:"AgX",[cS]:"Neutral",[lS]:"Custom"};function aR(o,e){const i=iR[e];return i===void 0?(le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const pc=new dt;function rR(){be.getLuminanceCoefficients(pc);const o=pc.x.toFixed(4),e=pc.y.toFixed(4),i=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function oR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function lR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function _l(o){return o!==""}function qv(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const uR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rp(o){return o.replace(uR,cR)}function cR(o,e){const i=_e[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rp(i)}const fR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yv(o){return o.replace(fR,dR)}function dR(o,e,i,r){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function Zv(o){let e=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const hR={[mc]:"SHADOWMAP_TYPE_PCF",[gl]:"SHADOWMAP_TYPE_VSM"};function pR(o){return hR[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mR={[Jr]:"ENVMAP_MODE_REFRACTION"};function gR(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":mR[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _R={[aS]:"ENVMAP_BLENDING_MULTIPLY",[eE]:"ENVMAP_BLENDING_MIX",[nE]:"ENVMAP_BLENDING_ADD"};function vR(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":_R[o.combine]||"ENVMAP_BLENDING_NONE"}function SR(o,e,i,r){const u=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=pR(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=gR(i),_=vR(i),v=sR(i),E=oR(f),T=u.createProgram();let D,M,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(D=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(_l).join(`
`),D.length>0&&(D+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(_l).join(`
`),M.length>0&&(M+=`
`)):(D=[Zv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+S:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),M=[Zv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+S:"",i.envMap?"#define "+_:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Da?"#define TONE_MAPPING":"",i.toneMapping!==Da?_e.tonemapping_pars_fragment:"",i.toneMapping!==Da?aR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,nR("linearToOutputTexel",i.outputColorSpace),rR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(_l).join(`
`)),d=Rp(d),d=qv(d,i),d=Wv(d,i),h=Rp(h),h=qv(h,i),h=Wv(h,i),d=Yv(d),h=Yv(h),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,D=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,M=["#define varying in",i.glslVersion===ov?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ov?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const N=y+D+d,F=y+M+h,O=Vv(u,u.VERTEX_SHADER,N),P=Vv(u,u.FRAGMENT_SHADER,F);u.attachShader(T,O),u.attachShader(T,P),i.index0AttributeName!==void 0?u.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&u.bindAttribLocation(T,0,"position"),u.linkProgram(T);function U(B){if(o.debug.checkShaderErrors){const Z=u.getProgramInfoLog(T)||"",st=u.getShaderInfoLog(O)||"",k=u.getShaderInfoLog(P)||"",lt=Z.trim(),$=st.trim(),W=k.trim();let G=!0,nt=!0;if(u.getProgramParameter(T,u.LINK_STATUS)===!1)if(G=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,T,O,P);else{const it=kv(u,O,"vertex"),ct=kv(u,P,"fragment");Le("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(T,u.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+lt+`
`+it+`
`+ct)}else lt!==""?le("WebGLProgram: Program Info Log:",lt):($===""||W==="")&&(nt=!1);nt&&(B.diagnostics={runnable:G,programLog:lt,vertexShader:{log:$,prefix:D},fragmentShader:{log:W,prefix:M}})}u.deleteShader(O),u.deleteShader(P),x=new yc(u,T),w=lR(u,T)}let x;this.getUniforms=function(){return x===void 0&&U(this),x};let w;this.getAttributes=function(){return w===void 0&&U(this),w};let Y=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=u.getProgramParameter(T,j1)),Y},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=$1++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=O,this.fragmentShader=P,this}let xR=0;class MR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,r){const u=this._getShaderCacheForMaterial(e);return u.has(i)===!1&&(u.add(i),i.usedTimes++),u.has(r)===!1&&(u.add(r),r.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new yR(e),i.set(e,r)),r}}class yR{constructor(e){this.id=xR++,this.code=e,this.usedTimes=0}}function ER(o){return o===jr||o===Ec||o===Tc}function TR(o,e,i,r,u,f){const d=new bS,h=new MR,p=new Set,m=[],S=new Map,_=r.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(x){return p.add(x),x===0?"uv":`uv${x}`}function T(x,w,Y,B,Z,st){const k=B.fog,lt=Z.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||$,W),nt=v[x.type];let it=r.precision;x.precision!==null&&(it=r.getMaxPrecision(x.precision),it!==x.precision&&le("WebGLProgram.getParameters:",x.precision,"not supported, using",it,"instead."));const ct=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,At=ct!==void 0?ct.length:0;let Ut=0;lt.morphAttributes.position!==void 0&&(Ut=1),lt.morphAttributes.normal!==void 0&&(Ut=2),lt.morphAttributes.color!==void 0&&(Ut=3);let ie,C,J,mt;if(nt){const Bt=na[nt];ie=Bt.vertexShader,C=Bt.fragmentShader}else{ie=x.vertexShader,C=x.fragmentShader;const Bt=h.getVertexShaderStage(x),de=h.getFragmentShaderStage(x);h.update(x,Bt,de),J=Bt.id,mt=de.id}const yt=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Ht=Z.isInstancedMesh===!0,ee=Z.isBatchedMesh===!0,xt=!!x.map,Gt=!!x.matcap,Ae=!!G,ge=Ae&&G.isPMREMTexture===!0,$e=!!x.aoMap,we=!!x.lightMap,Oe=!!x.bumpMap&&x.wireframe===!1,ne=!!x.normalMap,on=!!x.displacementMap,en=!!x.emissiveMap,ln=!!x.metalnessMap,Rn=!!x.roughnessMap,Cn=x.anisotropy>0,X=x.clearcoat>0,In=x.diffuseRoughness>0,ze=x.dispersion>0,Xe=x.retroreflectivity>0,Nt=x.iridescence>0,ke=x.sheen>0,te=x.transmission>0,re=Cn&&!!x.anisotropyMap,L=X&&!!x.clearcoatMap,A=X&&!!x.clearcoatNormalMap,tt=X&&!!x.clearcoatRoughnessMap,Et=In&&!!x.diffuseRoughnessMap,_t=Nt&&!!x.iridescenceMap,Ct=Nt&&!!x.iridescenceThicknessMap,Lt=ke&&!!x.sheenColorMap,ft=ke&&!!x.sheenRoughnessMap,pt=!!x.specularMap,wt=!!x.specularColorMap,qt=!!x.specularIntensityMap,z=te&&!!x.transmissionMap,ht=te&&!!x.thicknessMap,Tt=!!x.gradientMap,bt=!!x.alphaMap,Pt=x.alphaTest>0,Ot=!!x.alphaHash,Zt=!!x.extensions;let St=Da;x.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(St=o.toneMapping);const jt=ge?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Kt={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:ie,fragmentShader:C,defines:x.defines,customVertexShaderID:J,customFragmentShaderID:mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:it,batching:ee,batchingColor:ee&&Z._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&Z.instanceColor!==null,instancingMorph:Ht&&Z.morphTexture!==null,outputColorSpace:yt===null?o.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:xt,matcap:Gt,envMap:Ae,envMapMode:Ae&&G.mapping,envMapPMREM:ge,envMapMaxLod:ge?jt.length-1:null,envMapSize:ge?jt[0].width:null,aoMap:$e,lightMap:we,bumpMap:Oe,normalMap:ne,displacementMap:on,emissiveMap:en,normalMapObjectSpace:ne&&x.normalMapType===rE,normalMapTangentSpace:ne&&x.normalMapType===sv,packedNormalMap:ne&&x.normalMapType===sv&&ER(x.normalMap.format),metalnessMap:ln,roughnessMap:Rn,anisotropy:Cn,anisotropyMap:re,clearcoat:X,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:tt,diffuseRoughness:In,diffuseRoughnessMap:Et,dispersion:ze,retroreflection:Xe,iridescence:Nt,iridescenceMap:_t,iridescenceThicknessMap:Ct,sheen:ke,sheenColorMap:Lt,sheenRoughnessMap:ft,specularMap:pt,specularColorMap:wt,specularIntensityMap:qt,transmission:te,transmissionMap:z,thicknessMap:ht,gradientMap:Tt,opaque:x.transparent===!1&&x.blending===vl&&x.alphaToCoverage===!1,alphaMap:bt,alphaTest:Pt,alphaHash:Ot,combine:x.combine,mapUv:xt&&E(x.map.channel),aoMapUv:$e&&E(x.aoMap.channel),lightMapUv:we&&E(x.lightMap.channel),bumpMapUv:Oe&&E(x.bumpMap.channel),normalMapUv:ne&&E(x.normalMap.channel),displacementMapUv:on&&E(x.displacementMap.channel),emissiveMapUv:en&&E(x.emissiveMap.channel),metalnessMapUv:ln&&E(x.metalnessMap.channel),roughnessMapUv:Rn&&E(x.roughnessMap.channel),anisotropyMapUv:re&&E(x.anisotropyMap.channel),clearcoatMapUv:L&&E(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&E(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&E(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&E(x.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&E(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&E(x.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&E(x.sheenColorMap.channel),sheenRoughnessMapUv:ft&&E(x.sheenRoughnessMap.channel),specularMapUv:pt&&E(x.specularMap.channel),specularColorMapUv:wt&&E(x.specularColorMap.channel),specularIntensityMapUv:qt&&E(x.specularIntensityMap.channel),transmissionMapUv:z&&E(x.transmissionMap.channel),thicknessMapUv:ht&&E(x.thicknessMap.channel),alphaMapUv:bt&&E(x.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(ne||Cn),vertexNormals:!!lt.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!lt.attributes.uv&&(xt||bt),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||lt.attributes.normal===void 0&&ne===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Mt,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:lt.attributes.position!==void 0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ut,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:st.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:x.dithering,shadowMapEnabled:o.shadowMap.enabled&&Y.length>0,shadowMapType:o.shadowMap.type,toneMapping:St,decodeVideoTexture:xt&&x.map.isVideoTexture===!0&&be.getTransfer(x.map.colorSpace)===Ve,decodeVideoTextureEmissive:en&&x.emissiveMap.isVideoTexture===!0&&be.getTransfer(x.emissiveMap.colorSpace)===Ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Aa,flipSided:x.side===Yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Kt.vertexUv1s=p.has(1),Kt.vertexUv2s=p.has(2),Kt.vertexUv3s=p.has(3),p.clear(),Kt}function D(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const Y in x.defines)w.push(Y),w.push(x.defines[Y]);return x.isRawShaderMaterial===!1&&(M(w,x),y(w,x)),w.push(x.customProgramCacheKey),w.join()}function M(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function y(x,w){d.disableAll(),w.instancing&&d.enable(0),w.instancingColor&&d.enable(1),w.instancingMorph&&d.enable(2),w.matcap&&d.enable(3),w.envMap&&d.enable(4),w.normalMapObjectSpace&&d.enable(5),w.normalMapTangentSpace&&d.enable(6),w.clearcoat&&d.enable(7),w.iridescence&&d.enable(8),w.alphaTest&&d.enable(9),w.vertexColors&&d.enable(10),w.vertexAlphas&&d.enable(11),w.vertexUv1s&&d.enable(12),w.vertexUv2s&&d.enable(13),w.vertexUv3s&&d.enable(14),w.vertexTangents&&d.enable(15),w.anisotropy&&d.enable(16),w.alphaHash&&d.enable(17),w.batching&&d.enable(18),w.dispersion&&d.enable(19),w.retroreflection&&d.enable(24),w.diffuseRoughness&&d.enable(25),w.batchingColor&&d.enable(20),w.gradientMap&&d.enable(21),w.packedNormalMap&&d.enable(22),w.vertexNormals&&d.enable(23),x.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),w.numLightProbeGrids>0&&d.enable(22),w.hasPositionAttribute&&d.enable(23),x.push(d.mask)}function N(x){const w=v[x.type];let Y;if(w){const B=na[w];Y=WE.clone(B.uniforms)}else Y=x.uniforms;return Y}function F(x,w){let Y=S.get(w);return Y!==void 0?++Y.usedTimes:(Y=new SR(o,w,x,u),m.push(Y),S.set(w,Y)),Y}function O(x){if(--x.usedTimes===0){const w=m.indexOf(x);m[w]=m[m.length-1],m.pop(),S.delete(x.cacheKey),x.destroy()}}function P(x){h.remove(x)}function U(){h.dispose()}return{getParameters:T,getProgramCacheKey:D,getUniforms:N,acquireProgram:F,releaseProgram:O,releaseShaderCache:P,programs:m,dispose:U}}function bR(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function u(d,h,p){o.get(d)[h]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:u,dispose:f}}function AR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function Kv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Qv(){const o=[];let e=0;const i=[],r=[],u=[];function f(){e=0,i.length=0,r.length=0,u.length=0}function d(v){let E=0;return v.isInstancedMesh&&(E+=2),v.isSkinnedMesh&&(E+=1),E}function h(v,E,T,D,M,y){let N=o[e];return N===void 0?(N={id:v.id,object:v,geometry:E,material:T,materialVariant:d(v),groupOrder:D,renderOrder:v.renderOrder,z:M,group:y},o[e]=N):(N.id=v.id,N.object=v,N.geometry=E,N.material=T,N.materialVariant=d(v),N.groupOrder=D,N.renderOrder=v.renderOrder,N.z=M,N.group=y),e++,N}function p(v,E,T,D,M,y,N){N.reversedDepth===!0&&(M=-M);const F=h(v,E,T,D,M,y);T.transmission>0?r.push(F):T.transparent===!0?u.push(F):i.push(F)}function m(v,E,T,D,M,y){const N=h(v,E,T,D,M,y);T.transmission>0?r.unshift(N):T.transparent===!0?u.unshift(N):i.unshift(N)}function S(v,E){i.length>1&&i.sort(v||AR),r.length>1&&r.sort(E||Kv),u.length>1&&u.sort(E||Kv)}function _(){for(let v=e,E=o.length;v<E;v++){const T=o[v];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:r,transparent:u,init:f,push:p,unshift:m,finish:_,sort:S}}function RR(){let o=new WeakMap;function e(r,u){const f=o.get(r);let d;return f===void 0?(d=new Qv,o.set(r,[d])):u>=f.length?(d=new Qv,f.push(d)):d=f[u],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function CR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new dt,color:new Ie};break;case"SpotLight":i={position:new dt,direction:new dt,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new dt,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":i={direction:new dt,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":i={color:new Ie,position:new dt,halfWidth:new dt,halfHeight:new dt};break}return o[e.id]=i,i}}}function wR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let DR=0;function NR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function UR(o){const e=new CR,i=wR(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},u=new dt,f=new hn,d=new hn;function h(m){let S=0,_=0,v=0,E=0,T=0,D=0,M=0,y=0,N=0,F=0,O=0,P=0,U=0,x=0,w=0,Y=0;m.sort(NR);for(let Z=0,st=m.length;Z<st;Z++){const k=m[Z],lt=k.color,$=k.intensity,W=k.distance;let G=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===jr?G=k.shadow.map.texture:G=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)S+=lt.r*$,_+=lt.g*$,v+=lt.b*$;else if(k.isSunLight){const nt=e.get(k);if(nt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const it=k.shadow,ct=i.get(k);ct.shadowIntensity=it.intensity,ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),r.sunShadow[T]=ct,r.sunShadowMap[T]=G;const At=it.getViewportCount();for(let Ut=0;Ut<At;Ut++)r.sunShadowMatrix[D+Ut]=it.getMatrix(Ut),r.sunShadowCascade[D+Ut]=it._cascadeData[Ut];D+=At,T++}r.sun[E]=nt,E++}else if(k.isDirectionalLight){const nt=e.get(k);if(nt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const it=k.shadow,ct=i.get(k);ct.shadowIntensity=it.intensity,ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize=it.mapSize,r.directionalShadow[M]=ct,r.directionalShadowMap[M]=G,r.directionalShadowMatrix[M]=k.shadow.matrix,P++}r.directional[M]=nt,M++}else if(k.isSpotLight){const nt=e.get(k);nt.position.setFromMatrixPosition(k.matrixWorld),nt.color.copy(lt).multiplyScalar($),nt.distance=W,nt.coneCos=Math.cos(k.angle),nt.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),nt.decay=k.decay,r.spot[N]=nt;const it=k.shadow;if(k.map&&(r.spotLightMap[w]=k.map,w++,it.updateMatrices(k),k.castShadow&&Y++),r.spotLightMatrix[N]=it.matrix,k.castShadow){const ct=i.get(k);ct.shadowIntensity=it.intensity,ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize=it.mapSize,r.spotShadow[N]=ct,r.spotShadowMap[N]=G,x++}N++}else if(k.isRectAreaLight){const nt=e.get(k);nt.color.copy(lt).multiplyScalar($),nt.halfWidth.set(k.width*.5,0,0),nt.halfHeight.set(0,k.height*.5,0),r.rectArea[F]=nt,F++}else if(k.isPointLight){const nt=e.get(k);if(nt.color.copy(k.color).multiplyScalar(k.intensity),nt.distance=k.distance,nt.decay=k.decay,k.castShadow){const it=k.shadow,ct=i.get(k);ct.shadowIntensity=it.intensity,ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize=it.mapSize,ct.shadowCameraNear=it.camera.near,ct.shadowCameraFar=it.camera.far,r.pointShadow[y]=ct,r.pointShadowMap[y]=G,r.pointShadowMatrix[y]=k.shadow.matrix,U++}r.point[y]=nt,y++}else if(k.isHemisphereLight){const nt=e.get(k);nt.skyColor.copy(k.color).multiplyScalar($),nt.groundColor.copy(k.groundColor).multiplyScalar($),r.hemi[O]=nt,O++}}F>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Vt.LTC_FLOAT_1,r.rectAreaLTC2=Vt.LTC_FLOAT_2):(r.rectAreaLTC1=Vt.LTC_HALF_1,r.rectAreaLTC2=Vt.LTC_HALF_2)),r.ambient[0]=S,r.ambient[1]=_,r.ambient[2]=v;const B=r.hash;(B.sunLength!==E||B.directionalLength!==M||B.pointLength!==y||B.spotLength!==N||B.rectAreaLength!==F||B.hemiLength!==O||B.numSunShadows!==T||B.numDirectionalShadows!==P||B.numPointShadows!==U||B.numSpotShadows!==x||B.numSpotMaps!==w)&&(r.sun.length=E,r.directional.length=M,r.spot.length=N,r.rectArea.length=F,r.point.length=y,r.hemi.length=O,r.sunShadow.length=T,r.sunShadowMap.length=T,r.sunShadowMatrix.length=D,r.sunShadowCascade.length=D,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.directionalShadowMatrix.length=P,r.pointShadow.length=U,r.pointShadowMap.length=U,r.pointShadowMatrix.length=U,r.spotShadow.length=x,r.spotShadowMap.length=x,r.spotLightMatrix.length=x+w-Y,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=Y,B.sunLength=E,B.directionalLength=M,B.pointLength=y,B.spotLength=N,B.rectAreaLength=F,B.hemiLength=O,B.numSunShadows=T,B.numDirectionalShadows=P,B.numPointShadows=U,B.numSpotShadows=x,B.numSpotMaps=w,r.version=DR++)}function p(m,S){let _=0,v=0,E=0,T=0,D=0,M=0;const y=S.matrixWorldInverse;for(let N=0,F=m.length;N<F;N++){const O=m[N];if(O.isSunLight){const P=r.sun[_];P.direction.setFromMatrixPosition(O.matrixWorld),P.direction.transformDirection(y),_++}else if(O.isDirectionalLight){const P=r.directional[v];P.direction.setFromMatrixPosition(O.matrixWorld),u.setFromMatrixPosition(O.target.matrixWorld),P.direction.sub(u),P.direction.transformDirection(y),v++}else if(O.isSpotLight){const P=r.spot[T];P.position.setFromMatrixPosition(O.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(O.matrixWorld),u.setFromMatrixPosition(O.target.matrixWorld),P.direction.sub(u),P.direction.transformDirection(y),T++}else if(O.isRectAreaLight){const P=r.rectArea[D];P.position.setFromMatrixPosition(O.matrixWorld),P.position.applyMatrix4(y),d.identity(),f.copy(O.matrixWorld),f.premultiply(y),d.extractRotation(f),P.halfWidth.set(O.width*.5,0,0),P.halfHeight.set(0,O.height*.5,0),P.halfWidth.applyMatrix4(d),P.halfHeight.applyMatrix4(d),D++}else if(O.isPointLight){const P=r.point[E];P.position.setFromMatrixPosition(O.matrixWorld),P.position.applyMatrix4(y),E++}else if(O.isHemisphereLight){const P=r.hemi[M];P.direction.setFromMatrixPosition(O.matrixWorld),P.direction.transformDirection(y),M++}}}return{setup:h,setupView:p,state:r}}function Jv(o){const e=new UR(o),i=[],r=[],u=[];function f(_){S.camera=_,i.length=0,r.length=0,u.length=0}function d(_){_.isLightProbeGrid?u.push(_):i.push(_)}function h(_){r.push(_)}function p(){e.setup(i),u.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function m(_){e.setupView(i,_)}const S={lightsArray:i,shadowsArray:r,lightProbeGridArray:u,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:S,setupLights:p,setupLightsView:m,pushLight:d,pushShadow:h}}function LR(o){let e=new WeakMap;function i(u,f=0){const d=e.get(u);let h;return d===void 0?(h=new Jv(o),e.set(u,[h])):f>=d.length?(h=new Jv(o),d.push(h)):h=d[f],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const OR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PR=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,IR=[new dt(1,0,0),new dt(-1,0,0),new dt(0,1,0),new dt(0,-1,0),new dt(0,0,1),new dt(0,0,-1)],zR=[new dt(0,-1,0),new dt(0,-1,0),new dt(0,0,1),new dt(0,0,-1),new dt(0,-1,0),new dt(0,-1,0)],jv=new hn,ml=new dt,Bh=new dt;function FR(o,e,i){let r=new wc;const u=new Ne,f=new Ne,d=new fn,h=new QE,p=new JE,m={},S=i.maxTextureSize,_={[Qr]:Yn,[Yn]:Qr,[Aa]:Aa},v=new Sr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:OR,fragmentShader:PR}),E=v.clone();E.defines.HORIZONTAL_PASS=1;const T=new es;T.setAttribute("position",new Kr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new vr(T,v),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mc;let y=this.type;this.render=function(U,x,w){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||U.length===0)return;this.type===Iy&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mc);const Y=o.getRenderTarget(),B=o.getActiveCubeFace(),Z=o.getActiveMipmapLevel(),st=o.state;st.setBlending(ro),st.buffers.depth.getReversed()===!0?st.buffers.color.setClear(0,0,0,0):st.buffers.color.setClear(1,1,1,1),st.buffers.depth.setTest(!0),st.setScissorTest(!1);const k=y!==this.type;k&&x.traverse(function(lt){lt.material&&(Array.isArray(lt.material)?lt.material.forEach($=>$.needsUpdate=!0):lt.material.needsUpdate=!0)});for(let lt=0,$=U.length;lt<$;lt++){const W=U[lt],G=W.shadow;if(G===void 0){le("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;u.copy(G.mapSize);const nt=G.getFrameExtents();u.multiply(nt),f.copy(G.mapSize),(u.x>S||u.y>S)&&(u.x>S&&(f.x=Math.floor(S/nt.x),u.x=f.x*nt.x,G.mapSize.x=f.x),u.y>S&&(f.y=Math.floor(S/nt.y),u.y=f.y*nt.y,G.mapSize.y=f.y));const it=o.state.buffers.depth.getReversed();if(G.camera._reversedDepth=it,G.map===null||k===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===gl){if(W.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ia(u.x,u.y,{format:jr,type:ra,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new uo(u.x,u.y,Ai),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=La,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=sn,G.map.depthTexture.magFilter=sn}else W.isPointLight?(G.map=new Vp(u.x),G.map.depthTexture=new DS(u.x,aa)):(G.map=new ia(u.x,u.y),G.map.depthTexture=new uo(u.x,u.y,aa)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=La,this.type===mc?(G.map.depthTexture.compareFunction=it?xS:SS,G.map.depthTexture.minFilter=Wn,G.map.depthTexture.magFilter=Wn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=sn,G.map.depthTexture.magFilter=sn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==u.x||G.map.height!==u.y)&&G.map.setSize(u.x,u.y);const ct=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,w);const At=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let Ut=0;Ut<ct;Ut++){const ie=G.getCamera(Ut);if(W.isPointLight){const C=G.camera,J=G.matrix,mt=W.distance||C.far;mt!==C.far&&(C.far=mt,C.updateProjectionMatrix()),ml.setFromMatrixPosition(W.matrixWorld),C.position.copy(ml),Bh.copy(C.position),Bh.add(IR[Ut]),C.up.copy(zR[Ut]),C.lookAt(Bh),C.updateMatrixWorld(),J.makeTranslation(-ml.x,-ml.y,-ml.z),jv.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),G._frustum.setFromProjectionMatrix(jv,C.coordinateSystem,C.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)o.setRenderTarget(G.map,Ut),o.clear();else{Ut===0&&(o.setRenderTarget(G.map),o.clear());const C=G.getViewport(Ut);d.set(f.x*C.x,f.y*C.y,f.x*C.z,f.y*C.w),st.viewport(d)}r=G.getFrustum(Ut),O(x,w,ie,W,At,this.type)}G.isPointLightShadow!==!0&&this.type===gl&&N(G,w),G.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(Y,B,Z)};function N(U,x){const w=e.update(D);v.defines.VSM_SAMPLES!==U.blurSamples&&(v.defines.VSM_SAMPLES=U.blurSamples,E.defines.VSM_SAMPLES=U.blurSamples,v.needsUpdate=!0,E.needsUpdate=!0),U.mapPass===null?U.mapPass=new ia(u.x,u.y,{format:jr,type:ra}):(U.mapPass.width!==U.map.width||U.mapPass.height!==U.map.height)&&U.mapPass.setSize(U.map.width,U.map.height),v.uniforms.shadow_pass.value=U.map.depthTexture,v.uniforms.resolution.value.set(U.map.width,U.map.height),v.uniforms.radius.value=U.radius,o.setRenderTarget(U.mapPass),o.clear(),o.renderBufferDirect(x,null,w,v,D,null),E.uniforms.shadow_pass.value=U.mapPass.texture,E.uniforms.resolution.value.set(U.map.width,U.map.height),E.uniforms.radius.value=U.radius,o.setRenderTarget(U.map),o.clear(),o.renderBufferDirect(x,null,w,E,D,null)}function F(U,x,w,Y){let B=null;const Z=w.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(Z!==void 0)B=Z;else if(B=w.isPointLight===!0?p:h,o.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const st=B.uuid,k=x.uuid;let lt=m[st];lt===void 0&&(lt={},m[st]=lt);let $=lt[k];$===void 0&&($=B.clone(),lt[k]=$,x.addEventListener("dispose",P)),B=$}if(B.visible=x.visible,B.wireframe=x.wireframe,Y===gl?B.side=x.shadowSide!==null?x.shadowSide:x.side:B.side=x.shadowSide!==null?x.shadowSide:_[x.side],B.alphaMap=x.alphaMap,B.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,B.map=x.map,B.clipShadows=x.clipShadows,B.clippingPlanes=x.clippingPlanes,B.clipIntersection=x.clipIntersection,B.displacementMap=x.displacementMap,B.displacementScale=x.displacementScale,B.displacementBias=x.displacementBias,B.wireframeLinewidth=x.wireframeLinewidth,B.linewidth=x.linewidth,w.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const st=o.properties.get(B);st.light=w}return B}function O(U,x,w,Y,B,Z){if(U.visible===!1)return;if(U.layers.test(B)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&Z===gl)&&(!U.frustumCulled||U.intersectsFrustum(r))){U.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,U.matrixWorld);const lt=e.update(U),$=U.material;if(Array.isArray($)){const W=lt.groups;for(let G=0,nt=W.length;G<nt;G++){const it=W[G],ct=$[it.materialIndex];if(ct&&ct.visible){const At=F(U,ct,Y,Z);U.onBeforeShadow(o,U,x,w,lt,At,it),o.renderBufferDirect(w,null,lt,At,U,it),U.onAfterShadow(o,U,x,w,lt,At,it)}}}else if($.visible){const W=F(U,$,Y,Z);U.onBeforeShadow(o,U,x,w,lt,W,null),o.renderBufferDirect(w,null,lt,W,U,null),U.onAfterShadow(o,U,x,w,lt,W,null)}}const k=U.children;for(let lt=0,$=k.length;lt<$;lt++)O(k[lt],x,w,Y,B,Z)}function P(U){U.target.removeEventListener("dispose",P);for(const w in m){const Y=m[w],B=U.target.uuid;B in Y&&(Y[B].dispose(),delete Y[B])}}}function BR(o,e){function i(){let z=!1;const ht=new fn;let Tt=null;const bt=new fn(0,0,0,0);return{setMask:function(Pt){Tt!==Pt&&!z&&(o.colorMask(Pt,Pt,Pt,Pt),Tt=Pt)},setLocked:function(Pt){z=Pt},setClear:function(Pt,Ot,Zt,St,jt){jt===!0&&(Pt*=St,Ot*=St,Zt*=St),ht.set(Pt,Ot,Zt,St),bt.equals(ht)===!1&&(o.clearColor(Pt,Ot,Zt,St),bt.copy(ht))},reset:function(){z=!1,Tt=null,bt.set(-1,0,0,0)}}}function r(){let z=!1,ht=!1,Tt=null,bt=null,Pt=null;return{setReversed:function(Ot){if(ht!==Ot){const Zt=e.get("EXT_clip_control");Ot?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),ht=Ot;const St=Pt;Pt=null,this.setClear(St)}},getReversed:function(){return ht},setTest:function(Ot){Ot?Mt(o.DEPTH_TEST):Ht(o.DEPTH_TEST)},setMask:function(Ot){Tt!==Ot&&!z&&(o.depthMask(Ot),Tt=Ot)},setFunc:function(Ot){if(ht&&(Ot=gE[Ot]),bt!==Ot){switch(Ot){case Hh:o.depthFunc(o.NEVER);break;case Gh:o.depthFunc(o.ALWAYS);break;case Vh:o.depthFunc(o.LESS);break;case Sl:o.depthFunc(o.LEQUAL);break;case Xh:o.depthFunc(o.EQUAL);break;case kh:o.depthFunc(o.GEQUAL);break;case qh:o.depthFunc(o.GREATER);break;case Wh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}bt=Ot}},setLocked:function(Ot){z=Ot},setClear:function(Ot){Pt!==Ot&&(Pt=Ot,ht&&(Ot=1-Ot),o.clearDepth(Ot))},reset:function(){z=!1,Tt=null,bt=null,Pt=null,ht=!1}}}function u(){let z=!1,ht=null,Tt=null,bt=null,Pt=null,Ot=null,Zt=null,St=null,jt=null;return{setTest:function(Kt){z||(Kt?Mt(o.STENCIL_TEST):Ht(o.STENCIL_TEST))},setMask:function(Kt){ht!==Kt&&!z&&(o.stencilMask(Kt),ht=Kt)},setFunc:function(Kt,Bt,de){(Tt!==Kt||bt!==Bt||Pt!==de)&&(o.stencilFunc(Kt,Bt,de),Tt=Kt,bt=Bt,Pt=de)},setOp:function(Kt,Bt,de){(Ot!==Kt||Zt!==Bt||St!==de)&&(o.stencilOp(Kt,Bt,de),Ot=Kt,Zt=Bt,St=de)},setLocked:function(Kt){z=Kt},setClear:function(Kt){jt!==Kt&&(o.clearStencil(Kt),jt=Kt)},reset:function(){z=!1,ht=null,Tt=null,bt=null,Pt=null,Ot=null,Zt=null,St=null,jt=null}}}const f=new i,d=new r,h=new u;let p={};const m=new WeakMap;let S={},_={},v={},E=new WeakMap,T=[],D=null,M=!1,y=null,N=null,F=null,O=null,P=null,U=null,x=null,w=new Ie(0,0,0),Y=0,B=!1,Z=null,st=null,k=null,lt=null,$=null;const W=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,nt=0;const it=o.getParameter(o.VERSION);it.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(it)[1]),G=nt>=1):it.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),G=nt>=2);let ct=null,At={};const Ut=o.getParameter(o.SCISSOR_BOX),ie=o.getParameter(o.VIEWPORT),C=new fn().fromArray(Ut),J=new fn().fromArray(ie);function mt(z,ht,Tt,bt){const Pt=new Uint8Array(4),Ot=o.createTexture();o.bindTexture(z,Ot),o.texParameteri(z,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(z,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Zt=0;Zt<Tt;Zt++)z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY?o.texImage3D(ht,0,o.RGBA,1,1,bt,0,o.RGBA,o.UNSIGNED_BYTE,Pt):o.texImage2D(ht+Zt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Pt);return Ot}const yt={};yt[o.TEXTURE_2D]=mt(o.TEXTURE_2D,o.TEXTURE_2D,1),yt[o.TEXTURE_CUBE_MAP]=mt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[o.TEXTURE_2D_ARRAY]=mt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),yt[o.TEXTURE_3D]=mt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Mt(o.DEPTH_TEST),d.setFunc(Sl),ne(!1),on(ev),Mt(o.CULL_FACE),we(ro);function Mt(z){S[z]!==!0&&(o.enable(z),S[z]=!0)}function Ht(z){S[z]!==!1&&(o.disable(z),S[z]=!1)}function ee(z,ht){return z===o.FRAMEBUFFER?v[o.DRAW_FRAMEBUFFER]===ht&&v[o.READ_FRAMEBUFFER]===ht?!1:(o.bindFramebuffer(o.FRAMEBUFFER,ht),v[o.DRAW_FRAMEBUFFER]=ht,v[o.READ_FRAMEBUFFER]=ht,!0):v[z]===ht?!1:(o.bindFramebuffer(z,ht),v[z]=ht,!0)}function xt(z){return z===o.FRAMEBUFFER&&(z=o.DRAW_FRAMEBUFFER),v[z]||null}function Gt(z,ht){let Tt=T,bt=!1;if(z){Tt=E.get(ht),Tt===void 0&&(Tt=[],E.set(ht,Tt));const Pt=z.textures;if(Tt.length!==Pt.length||Tt[0]!==o.COLOR_ATTACHMENT0){for(let Ot=0,Zt=Pt.length;Ot<Zt;Ot++)Tt[Ot]=o.COLOR_ATTACHMENT0+Ot;Tt.length=Pt.length,bt=!0}}else Tt[0]!==o.BACK&&(Tt[0]=o.BACK,bt=!0);bt&&o.drawBuffers(Tt)}function Ae(z){return D!==z?(o.useProgram(z),D=z,!0):!1}const ge={[ao]:o.FUNC_ADD,[Fy]:o.FUNC_SUBTRACT,[By]:o.FUNC_REVERSE_SUBTRACT};ge[Hy]=o.MIN,ge[Gy]=o.MAX;const $e={[Vy]:o.ZERO,[Xy]:o.ONE,[ky]:o.SRC_COLOR,[nS]:o.SRC_ALPHA,[Qy]:o.SRC_ALPHA_SATURATE,[Zy]:o.DST_COLOR,[Wy]:o.DST_ALPHA,[qy]:o.ONE_MINUS_SRC_COLOR,[iS]:o.ONE_MINUS_SRC_ALPHA,[Ky]:o.ONE_MINUS_DST_COLOR,[Yy]:o.ONE_MINUS_DST_ALPHA,[Jy]:o.CONSTANT_COLOR,[jy]:o.ONE_MINUS_CONSTANT_COLOR,[$y]:o.CONSTANT_ALPHA,[tE]:o.ONE_MINUS_CONSTANT_ALPHA};function we(z,ht,Tt,bt,Pt,Ot,Zt,St,jt,Kt){if(z===ro){M===!0&&(Ht(o.BLEND),M=!1);return}if(M===!1&&(Mt(o.BLEND),M=!0),z!==zy){if(z!==y||Kt!==B){if((N!==ao||P!==ao)&&(o.blendEquation(o.FUNC_ADD),N=ao,P=ao),Kt)switch(z){case vl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case nv:o.blendFunc(o.ONE,o.ONE);break;case iv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case av:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Le("WebGLState: Invalid blending: ",z);break}else switch(z){case vl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case nv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case iv:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case av:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",z);break}F=null,O=null,U=null,x=null,w.set(0,0,0),Y=0,y=z,B=Kt}return}Pt=Pt||ht,Ot=Ot||Tt,Zt=Zt||bt,(ht!==N||Pt!==P)&&(o.blendEquationSeparate(ge[ht],ge[Pt]),N=ht,P=Pt),(Tt!==F||bt!==O||Ot!==U||Zt!==x)&&(o.blendFuncSeparate($e[Tt],$e[bt],$e[Ot],$e[Zt]),F=Tt,O=bt,U=Ot,x=Zt),(St.equals(w)===!1||jt!==Y)&&(o.blendColor(St.r,St.g,St.b,jt),w.copy(St),Y=jt),y=z,B=!1}function Oe(z,ht){z.side===Aa?Ht(o.CULL_FACE):Mt(o.CULL_FACE);let Tt=z.side===Yn;ht&&(Tt=!Tt),ne(Tt),z.blending===vl&&z.transparent===!1?we(ro):we(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),d.setFunc(z.depthFunc),d.setTest(z.depthTest),d.setMask(z.depthWrite),f.setMask(z.colorWrite);const bt=z.stencilWrite;h.setTest(bt),bt&&(h.setMask(z.stencilWriteMask),h.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),h.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ln(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Mt(o.SAMPLE_ALPHA_TO_COVERAGE):Ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function ne(z){Z!==z&&(z?o.frontFace(o.CW):o.frontFace(o.CCW),Z=z)}function on(z){z!==Oy?(Mt(o.CULL_FACE),z!==st&&(z===ev?o.cullFace(o.BACK):z===Py?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ht(o.CULL_FACE),st=z}function en(z){z!==k&&(G&&o.lineWidth(z),k=z)}function ln(z,ht,Tt){z?(Mt(o.POLYGON_OFFSET_FILL),(lt!==ht||$!==Tt)&&(lt=ht,$=Tt,d.getReversed()&&(ht=-ht,Tt=-Tt),o.polygonOffset(ht,Tt))):Ht(o.POLYGON_OFFSET_FILL)}function Rn(z){z?Mt(o.SCISSOR_TEST):Ht(o.SCISSOR_TEST)}function Cn(z){z===void 0&&(z=o.TEXTURE0+W-1),ct!==z&&(o.activeTexture(z),ct=z)}function X(z,ht,Tt){Tt===void 0&&(ct===null?Tt=o.TEXTURE0+W-1:Tt=ct);let bt=At[Tt];bt===void 0&&(bt={type:void 0,texture:void 0},At[Tt]=bt),(bt.type!==z||bt.texture!==ht)&&(ct!==Tt&&(o.activeTexture(Tt),ct=Tt),o.bindTexture(z,ht||yt[z]),bt.type=z,bt.texture=ht)}function In(){const z=At[ct];z!==void 0&&z.type!==void 0&&(o.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ze(){try{o.compressedTexImage2D(...arguments)}catch(z){Le("WebGLState:",z)}}function Xe(){try{o.compressedTexImage3D(...arguments)}catch(z){Le("WebGLState:",z)}}function Nt(){try{o.texSubImage2D(...arguments)}catch(z){Le("WebGLState:",z)}}function ke(){try{o.texSubImage3D(...arguments)}catch(z){Le("WebGLState:",z)}}function te(){try{o.compressedTexSubImage2D(...arguments)}catch(z){Le("WebGLState:",z)}}function re(){try{o.compressedTexSubImage3D(...arguments)}catch(z){Le("WebGLState:",z)}}function L(){try{o.texStorage2D(...arguments)}catch(z){Le("WebGLState:",z)}}function A(){try{o.texStorage3D(...arguments)}catch(z){Le("WebGLState:",z)}}function tt(){try{o.texImage2D(...arguments)}catch(z){Le("WebGLState:",z)}}function Et(){try{o.texImage3D(...arguments)}catch(z){Le("WebGLState:",z)}}function _t(z){return _[z]!==void 0?_[z]:o.getParameter(z)}function Ct(z,ht){_[z]!==ht&&(o.pixelStorei(z,ht),_[z]=ht)}function Lt(z){C.equals(z)===!1&&(o.scissor(z.x,z.y,z.z,z.w),C.copy(z))}function ft(z){J.equals(z)===!1&&(o.viewport(z.x,z.y,z.z,z.w),J.copy(z))}function pt(z,ht){let Tt=m.get(ht);Tt===void 0&&(Tt=new WeakMap,m.set(ht,Tt));let bt=Tt.get(z);bt===void 0&&(bt=o.getUniformBlockIndex(ht,z.name),o.uniformBlockBinding(ht,bt,bt),Tt.set(z,bt))}function wt(z,ht,Tt){const Pt=m.get(ht).get(z);p[Pt]!==Tt&&(o.bindBufferBase(o.UNIFORM_BUFFER,Pt,Tt),p[Pt]=Tt)}function qt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),S={},_={},ct=null,At={},v={},p={},E=new WeakMap,T=[],D=null,M=!1,y=null,N=null,F=null,O=null,P=null,U=null,x=null,w=new Ie(0,0,0),Y=0,B=!1,Z=null,st=null,k=null,lt=null,$=null,C.set(0,0,o.canvas.width,o.canvas.height),J.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:Mt,disable:Ht,bindFramebuffer:ee,getBoundFramebuffer:xt,drawBuffers:Gt,useProgram:Ae,setBlending:we,setMaterial:Oe,setFlipSided:ne,setCullFace:on,setLineWidth:en,setPolygonOffset:ln,setScissorTest:Rn,activeTexture:Cn,bindTexture:X,unbindTexture:In,compressedTexImage2D:ze,compressedTexImage3D:Xe,texImage2D:tt,texImage3D:Et,pixelStorei:Ct,getParameter:_t,updateUBOMapping:pt,uniformBlockBinding:wt,texStorage2D:L,texStorage3D:A,texSubImage2D:Nt,texSubImage3D:ke,compressedTexSubImage2D:te,compressedTexSubImage3D:re,scissor:Lt,viewport:ft,reset:qt}}function HR(o,e,i,r,u,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ne,S=new WeakMap,_=new Set;let v;const E=new WeakMap,T=new Set,D=new FinalizationRegistry(L=>T.delete(L));let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(L,A){return M?new OffscreenCanvas(L,A):Cc("canvas")}function N(L,A,tt){let Et=1;const _t=re(L);if((_t.width>tt||_t.height>tt)&&(Et=tt/Math.max(_t.width,_t.height)),Et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Ct=Math.floor(Et*_t.width),Lt=Math.floor(Et*_t.height);v===void 0&&(v=y(Ct,Lt));const ft=A?y(Ct,Lt):v;return ft.width=Ct,ft.height=Lt,ft.getContext("2d").drawImage(L,0,0,Ct,Lt),le("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+Ct+"x"+Lt+")."),ft}else return"data"in L&&le("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),L;return L}function F(L){return L.type===Ai&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function O(L){o.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(L,A,tt,Et,_t,Ct=!1){if(L!==null){if(o[L]!==void 0)return o[L];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Lt;Et&&(Lt=e.get("EXT_texture_norm16"),Lt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=A;if(A===o.RED&&(tt===o.FLOAT&&(ft=o.R32F),tt===o.HALF_FLOAT&&(ft=o.R16F),tt===o.UNSIGNED_BYTE&&(ft=o.R8),tt===o.UNSIGNED_SHORT&&Lt&&(ft=Lt.R16_EXT),tt===o.SHORT&&Lt&&(ft=Lt.R16_SNORM_EXT)),A===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.R8UI),tt===o.UNSIGNED_SHORT&&(ft=o.R16UI),tt===o.UNSIGNED_INT&&(ft=o.R32UI),tt===o.BYTE&&(ft=o.R8I),tt===o.SHORT&&(ft=o.R16I),tt===o.INT&&(ft=o.R32I)),A===o.RG&&(tt===o.FLOAT&&(ft=o.RG32F),tt===o.HALF_FLOAT&&(ft=o.RG16F),tt===o.UNSIGNED_BYTE&&(ft=o.RG8),tt===o.UNSIGNED_SHORT&&Lt&&(ft=Lt.RG16_EXT),tt===o.SHORT&&Lt&&(ft=Lt.RG16_SNORM_EXT)),A===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.RG8UI),tt===o.UNSIGNED_SHORT&&(ft=o.RG16UI),tt===o.UNSIGNED_INT&&(ft=o.RG32UI),tt===o.BYTE&&(ft=o.RG8I),tt===o.SHORT&&(ft=o.RG16I),tt===o.INT&&(ft=o.RG32I)),A===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(ft=o.RGB16UI),tt===o.UNSIGNED_INT&&(ft=o.RGB32UI),tt===o.BYTE&&(ft=o.RGB8I),tt===o.SHORT&&(ft=o.RGB16I),tt===o.INT&&(ft=o.RGB32I)),A===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ft=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(ft=o.RGBA16UI),tt===o.UNSIGNED_INT&&(ft=o.RGBA32UI),tt===o.BYTE&&(ft=o.RGBA8I),tt===o.SHORT&&(ft=o.RGBA16I),tt===o.INT&&(ft=o.RGBA32I)),A===o.RGB&&(tt===o.UNSIGNED_SHORT&&Lt&&(ft=Lt.RGB16_EXT),tt===o.SHORT&&Lt&&(ft=Lt.RGB16_SNORM_EXT),tt===o.UNSIGNED_INT_5_9_9_9_REV&&(ft=o.RGB9_E5),tt===o.UNSIGNED_INT_10F_11F_11F_REV&&(ft=o.R11F_G11F_B10F)),A===o.RGBA){const pt=Ct?Ac:be.getTransfer(_t);tt===o.FLOAT&&(ft=o.RGBA32F),tt===o.HALF_FLOAT&&(ft=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(ft=pt===Ve?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT&&Lt&&(ft=Lt.RGBA16_EXT),tt===o.SHORT&&Lt&&(ft=Lt.RGBA16_SNORM_EXT),tt===o.UNSIGNED_SHORT_4_4_4_4&&(ft=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(ft=o.RGB5_A1)}return(ft===o.R16F||ft===o.R32F||ft===o.RG16F||ft===o.RG32F||ft===o.RGBA16F||ft===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ft}function x(L,A){let tt;return L?A===null||A===aa||A===lo?tt=o.DEPTH24_STENCIL8:A===Ai?tt=o.DEPTH32F_STENCIL8:A===xl&&(tt=o.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===aa||A===lo?tt=o.DEPTH_COMPONENT24:A===Ai?tt=o.DEPTH_COMPONENT32F:A===xl&&(tt=o.DEPTH_COMPONENT16),tt}function w(L,A){return F(L)===!0||L.isFramebufferTexture&&L.minFilter!==sn&&L.minFilter!==Wn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function Y(L){const A=new WeakRef(L);r.get(L).__ref=A,T.add(A),D.register(L,A,A)}function B(L){const A=r.get(L).__ref;A!==void 0&&(T.delete(A),D.unregister(A))}function Z(L){k(L.target)}function st(L){lt(L.target)}function k(L){L.removeEventListener("dispose",Z),B(L),W(L),L.isVideoTexture&&S.delete(L),L.isHTMLTexture&&_.delete(L)}function lt(L){L.removeEventListener("dispose",st),B(L),nt(L)}function $(){for(const L of T){const A=L.deref();A!==void 0&&(A.isRenderTarget===!0?lt(A):k(A))}T.clear(),_.clear()}function W(L){const A=r.get(L);if(A.__webglInit===void 0)return;const tt=L.source,Et=E.get(tt);if(Et){const _t=Et[A.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&G(L),Object.keys(Et).length===0&&E.delete(tt)}r.remove(L)}function G(L){const A=r.get(L);o.deleteTexture(A.__webglTexture);const tt=L.source,Et=E.get(tt);delete Et[A.__cacheKey],d.memory.textures--}function nt(L){const A=r.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();const tt=L.depthTexture;if(tt&&tt.renderTarget===L&&k(tt),L.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(A.__webglFramebuffer[_t]))for(let Ct=0;Ct<A.__webglFramebuffer[_t].length;Ct++)o.deleteFramebuffer(A.__webglFramebuffer[_t][Ct]);else o.deleteFramebuffer(A.__webglFramebuffer[_t]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[_t])}else{if(Array.isArray(A.__webglFramebuffer))for(let _t=0;_t<A.__webglFramebuffer.length;_t++)o.deleteFramebuffer(A.__webglFramebuffer[_t]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let _t=0;_t<A.__webglColorRenderbuffer.length;_t++)A.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[_t]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Et=L.textures;for(let _t=0,Ct=Et.length;_t<Ct;_t++){const Lt=r.get(Et[_t]);Lt.__webglTexture&&(o.deleteTexture(Lt.__webglTexture),d.memory.textures--),r.remove(Et[_t])}r.remove(L)}let it=0;function ct(){it=0}function At(){return it}function Ut(L){it=L}function ie(){const L=it;return L>=u.maxTextures&&le("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+u.maxTextures),it+=1,L}function C(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function J(L,A){const tt=r.get(L);if(L.isVideoTexture&&ke(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&tt.__version!==L.version){const Et=L.image;if(Et===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{we(tt,L,A);return}}else L.isExternalTexture&&(tt.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+A)}function mt(L,A){const tt=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){we(tt,L,A);return}else L.isExternalTexture&&(tt.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+A)}function yt(L,A){const tt=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){we(tt,L,A);return}i.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+A)}function Mt(L,A){const tt=r.get(L);if(L.version>0&&tt.__version!==L.version){Oe(tt,L,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+A)}const Ht={[Yh]:o.REPEAT,[Ca]:o.CLAMP_TO_EDGE,[Zh]:o.MIRRORED_REPEAT},ee={[sn]:o.NEAREST,[dh]:o.NEAREST_MIPMAP_NEAREST,[rv]:o.NEAREST_MIPMAP_LINEAR,[Wn]:o.LINEAR,[iE]:o.LINEAR_MIPMAP_NEAREST,[oo]:o.LINEAR_MIPMAP_LINEAR},xt={[oE]:o.NEVER,[MS]:o.ALWAYS,[lE]:o.LESS,[SS]:o.LEQUAL,[uE]:o.EQUAL,[xS]:o.GEQUAL,[cE]:o.GREATER,[fE]:o.NOTEQUAL};function Gt(L,A){let tt=A.magFilter,Et=A.minFilter;if(A.type===Ai&&A.format!==La&&A.format!==Ra&&e.has("OES_texture_float_linear")===!1&&((tt!==sn||Et!==sn&&Et!==dh)&&wa("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=sn,Et=Et!==sn&&Et!==Wn&&A.mipmaps.length>0?dh:sn),o.texParameteri(L,o.TEXTURE_WRAP_S,Ht[A.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,Ht[A.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,Ht[A.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,ee[tt]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,ee[Et]),A.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,xt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===sn||A.minFilter!==rv&&A.minFilter!==oo||A.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const _t=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,_t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,u.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Ae(L,A){let tt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",Z),Y(A));const Et=A.source;let _t=E.get(Et);_t===void 0&&(_t={},E.set(Et,_t));const Ct=C(A);if(Ct!==L.__cacheKey){_t[Ct]===void 0&&(_t[Ct]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,tt=!0),_t[Ct].usedTimes++;const Lt=_t[L.__cacheKey];Lt!==void 0&&(_t[L.__cacheKey].usedTimes--,Lt.usedTimes===0&&G(A)),L.__cacheKey=Ct,L.__webglTexture=_t[Ct].texture}return tt}function ge(L,A,tt){return Math.floor(Math.floor(L/tt)/A)}function $e(L,A,tt,Et){const Ct=L.updateRanges;if(Ct.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,A.width,A.height,tt,Et,A.data);else{Ct.sort((qt,z)=>qt.start-z.start);let Lt=0;for(let qt=1;qt<Ct.length;qt++){const z=Ct[Lt],ht=Ct[qt],Tt=z.start+z.count,bt=ge(ht.start,A.width,4),Pt=ge(z.start,A.width,4);ht.start<=Tt+1&&bt===Pt&&ge(ht.start+ht.count-1,A.width,4)===bt?z.count=Math.max(z.count,ht.start+ht.count-z.start):(++Lt,Ct[Lt]=ht)}Ct.length=Lt+1;const ft=i.getParameter(o.UNPACK_ROW_LENGTH),pt=i.getParameter(o.UNPACK_SKIP_PIXELS),wt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,A.width);for(let qt=0,z=Ct.length;qt<z;qt++){const ht=Ct[qt],Tt=Math.floor(ht.start/4),bt=Math.ceil(ht.count/4),Pt=Tt%A.width,Ot=Math.floor(Tt/A.width),Zt=bt,St=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ot),i.texSubImage2D(o.TEXTURE_2D,0,Pt,Ot,Zt,St,tt,Et,A.data)}L.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ft),i.pixelStorei(o.UNPACK_SKIP_PIXELS,pt),i.pixelStorei(o.UNPACK_SKIP_ROWS,wt)}}function we(L,A,tt){let Et=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Et=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Et=o.TEXTURE_3D);const _t=Ae(L,A),Ct=A.source;i.bindTexture(Et,L.__webglTexture,o.TEXTURE0+tt);const Lt=r.get(Ct);if(Ct.version!==Lt.__version||_t===!0){if(i.activeTexture(o.TEXTURE0+tt),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const St=be.getPrimaries(be.workingColorSpace),jt=A.colorSpace===mr?null:be.getPrimaries(A.colorSpace),Kt=A.colorSpace===mr||St===jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment);let pt=N(A.image,!1,u.maxTextureSize);pt=te(A,pt);const wt=f.convert(A.format,A.colorSpace),qt=f.convert(A.type);let z=U(A.internalFormat,wt,qt,A.normalized,A.colorSpace,A.isVideoTexture);Gt(Et,A);let ht;const Tt=A.mipmaps,bt=A.isVideoTexture!==!0,Pt=Lt.__version===void 0||_t===!0,Ot=Ct.dataReady,Zt=w(A,pt);if(A.isDepthTexture)z=x(A.format===Ra,A.type),Pt&&(bt?i.texStorage2D(o.TEXTURE_2D,1,z,pt.width,pt.height):i.texImage2D(o.TEXTURE_2D,0,z,pt.width,pt.height,0,wt,qt,null));else if(A.isDataTexture)if(Tt.length>0){bt&&Pt&&i.texStorage2D(o.TEXTURE_2D,Zt,z,Tt[0].width,Tt[0].height);for(let St=0,jt=Tt.length;St<jt;St++)ht=Tt[St],bt?Ot&&i.texSubImage2D(o.TEXTURE_2D,St,0,0,ht.width,ht.height,wt,qt,ht.data):i.texImage2D(o.TEXTURE_2D,St,z,ht.width,ht.height,0,wt,qt,ht.data);A.generateMipmaps=!1}else bt?(Pt&&i.texStorage2D(o.TEXTURE_2D,Zt,z,pt.width,pt.height),Ot&&$e(A,pt,wt,qt)):i.texImage2D(o.TEXTURE_2D,0,z,pt.width,pt.height,0,wt,qt,pt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){bt&&Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Zt,z,Tt[0].width,Tt[0].height,pt.depth);for(let St=0,jt=Tt.length;St<jt;St++)if(ht=Tt[St],A.format!==Hi)if(wt!==null)if(bt){if(Ot)if(A.layerUpdates.size>0){const Kt=Nv(ht.width,ht.height,A.format,A.type);for(const Bt of A.layerUpdates){const de=ht.data.subarray(Bt*Kt/ht.data.BYTES_PER_ELEMENT,(Bt+1)*Kt/ht.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,St,0,0,Bt,ht.width,ht.height,1,wt,de)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,St,0,0,0,ht.width,ht.height,pt.depth,wt,ht.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,St,z,ht.width,ht.height,pt.depth,0,ht.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Ot&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,St,0,0,0,ht.width,ht.height,pt.depth,wt,qt,ht.data):i.texImage3D(o.TEXTURE_2D_ARRAY,St,z,ht.width,ht.height,pt.depth,0,wt,qt,ht.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{bt&&Pt&&i.texStorage2D(o.TEXTURE_2D,Zt,z,Tt[0].width,Tt[0].height);for(let St=0,jt=Tt.length;St<jt;St++)ht=Tt[St],A.format!==Hi?wt!==null?bt?Ot&&i.compressedTexSubImage2D(o.TEXTURE_2D,St,0,0,ht.width,ht.height,wt,ht.data):i.compressedTexImage2D(o.TEXTURE_2D,St,z,ht.width,ht.height,0,ht.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Ot&&i.texSubImage2D(o.TEXTURE_2D,St,0,0,ht.width,ht.height,wt,qt,ht.data):i.texImage2D(o.TEXTURE_2D,St,z,ht.width,ht.height,0,wt,qt,ht.data)}else if(A.isDataArrayTexture)if(bt){if(Pt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Zt,z,pt.width,pt.height,pt.depth),Ot)if(A.layerUpdates.size>0){const St=Nv(pt.width,pt.height,A.format,A.type);for(const jt of A.layerUpdates){const Kt=pt.data.subarray(jt*St/pt.data.BYTES_PER_ELEMENT,(jt+1)*St/pt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,jt,pt.width,pt.height,1,wt,qt,Kt)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,wt,qt,pt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,z,pt.width,pt.height,pt.depth,0,wt,qt,pt.data);else if(A.isData3DTexture)bt?(Pt&&i.texStorage3D(o.TEXTURE_3D,Zt,z,pt.width,pt.height,pt.depth),Ot&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,wt,qt,pt.data)):i.texImage3D(o.TEXTURE_3D,0,z,pt.width,pt.height,pt.depth,0,wt,qt,pt.data);else if(A.isFramebufferTexture){if(Pt)if(bt)i.texStorage2D(o.TEXTURE_2D,Zt,z,pt.width,pt.height);else{let St=pt.width,jt=pt.height;for(let Kt=0;Kt<Zt;Kt++)i.texImage2D(o.TEXTURE_2D,Kt,z,St,jt,0,wt,qt,null),St>>=1,jt>>=1}}else if(A.isHTMLTexture){if(typeof o.texElementSubImage2D=="function"){const St=o.canvas;if(St.getAttribute("content")!=="drawable"&&St.setAttribute("content","drawable"),pt.hasAttribute("drawable")||pt.setAttribute("drawable",""),pt.parentNode!==St){St.appendChild(pt),_.add(A),St.onpaint=de=>{const Je=de.changedElements;for(const zn of _)Je.includes(zn.image)&&(zn.needsUpdate=!0)},St.requestPaint();return}let jt;try{jt=St.getElementImageDefaultSize(pt)}catch(de){if(de.name!=="InvalidStateError")throw de;St.requestPaint();return}const Kt=Math.ceil(jt.width),Bt=Math.ceil(jt.height);if(Kt===0||Bt===0)return;(Pt||L.__width!==Kt||L.__height!==Bt)&&(i.texImage2D(o.TEXTURE_2D,0,o.RGBA8,Kt,Bt,0,o.RGBA,o.UNSIGNED_BYTE,null),L.__width=Kt,L.__height=Bt),o.texElementSubImage2D(o.TEXTURE_2D,0,0,0,pt,{width:Kt,height:Bt}),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(bt&&Pt){const St=re(Tt[0]);i.texStorage2D(o.TEXTURE_2D,Zt,z,St.width,St.height)}for(let St=0,jt=Tt.length;St<jt;St++)ht=Tt[St],bt?Ot&&i.texSubImage2D(o.TEXTURE_2D,St,0,0,wt,qt,ht):i.texImage2D(o.TEXTURE_2D,St,z,wt,qt,ht);A.generateMipmaps=!1}else if(bt){if(Pt){const St=re(pt);i.texStorage2D(o.TEXTURE_2D,Zt,z,St.width,St.height)}Ot&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,wt,qt,pt)}else i.texImage2D(o.TEXTURE_2D,0,z,wt,qt,pt);F(A)&&A.mipmapsAutoUpdate===!0&&O(Et),Lt.__version=Ct.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Oe(L,A,tt){if(A.image.length!==6)return;const Et=Ae(L,A),_t=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+tt);const Ct=r.get(_t);if(_t.version!==Ct.__version||Et===!0){i.activeTexture(o.TEXTURE0+tt);const Lt=be.getPrimaries(be.workingColorSpace),ft=A.colorSpace===mr?null:be.getPrimaries(A.colorSpace),pt=A.colorSpace===mr||Lt===ft?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const wt=A.isCompressedTexture||A.image[0].isCompressedTexture,qt=A.image[0]&&A.image[0].isDataTexture,z=[];for(let Bt=0;Bt<6;Bt++)!wt&&!qt?z[Bt]=N(A.image[Bt],!0,u.maxCubemapSize):z[Bt]=qt?A.image[Bt].image:A.image[Bt],z[Bt]=te(A,z[Bt]);const ht=z[0],Tt=f.convert(A.format,A.colorSpace),bt=f.convert(A.type);let Pt=U(A.internalFormat,Tt,bt,A.normalized,A.colorSpace);const Ot=A.isVideoTexture!==!0,Zt=Ct.__version===void 0||Et===!0,St=_t.dataReady;let jt=w(A,ht);Gt(o.TEXTURE_CUBE_MAP,A);let Kt;if(A.isDepthTexture){if(Pt=x(A.format===Ra,A.type),Zt)if(Ot)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Pt,ht.width,ht.height);else for(let Bt=0;Bt<6;Bt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Pt,ht.width,ht.height,0,Tt,bt,null)}else if(wt){Ot&&Zt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,jt,Pt,ht.width,ht.height);for(let Bt=0;Bt<6;Bt++){Kt=z[Bt].mipmaps;for(let de=0;de<Kt.length;de++){const Je=Kt[de];A.format!==Hi?Tt!==null?Ot?St&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de,0,0,Je.width,Je.height,Tt,Je.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de,Pt,Je.width,Je.height,0,Je.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?St&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de,0,0,Je.width,Je.height,Tt,bt,Je.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de,Pt,Je.width,Je.height,0,Tt,bt,Je.data)}}}else{if(Kt=A.mipmaps,Ot&&Zt){Kt.length>0&&jt++;const Bt=re(z[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,jt,Pt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(qt){Ot?St&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,z[Bt].width,z[Bt].height,Tt,bt,z[Bt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Pt,z[Bt].width,z[Bt].height,0,Tt,bt,z[Bt].data);for(let de=0;de<Kt.length;de++){const zn=Kt[de].image[Bt].image;Ot?St&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de+1,0,0,zn.width,zn.height,Tt,bt,zn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de+1,Pt,zn.width,zn.height,0,Tt,bt,zn.data)}}else{Ot?St&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,Tt,bt,z[Bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Pt,Tt,bt,z[Bt]);for(let de=0;de<Kt.length;de++){const Je=Kt[de];Ot?St&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de+1,0,0,Tt,bt,Je.image[Bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,de+1,Pt,Tt,bt,Je.image[Bt])}}}F(A)&&A.mipmapsAutoUpdate===!0&&O(o.TEXTURE_CUBE_MAP),Ct.__version=_t.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ne(L,A,tt,Et,_t,Ct){const Lt=f.convert(tt.format,tt.colorSpace),ft=f.convert(tt.type),pt=U(tt.internalFormat,Lt,ft,tt.normalized,tt.colorSpace),wt=r.get(A),qt=r.get(tt);if(qt.__renderTarget=A,!wt.__hasExternalTextures){const z=Math.max(1,A.width>>Ct),ht=Math.max(1,A.height>>Ct);_t===o.TEXTURE_3D||_t===o.TEXTURE_2D_ARRAY?i.texImage3D(_t,Ct,pt,z,ht,A.depth,0,Lt,ft,null):i.texImage2D(_t,Ct,pt,z,ht,0,Lt,ft,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),Nt(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Et,_t,qt.__webglTexture,0,Xe(A)):(_t===o.TEXTURE_2D||_t>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Et,_t,qt.__webglTexture,Ct),i.bindFramebuffer(o.FRAMEBUFFER,null)}function on(L,A,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,L),A.depthBuffer){const Et=A.depthTexture,_t=Et&&Et.isDepthTexture?Et.type:null,Ct=x(A.stencilBuffer,_t),Lt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Nt(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Xe(A),Ct,A.width,A.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Xe(A),Ct,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Ct,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Lt,o.RENDERBUFFER,L)}else{const Et=A.textures;for(let _t=0;_t<Et.length;_t++){const Ct=Et[_t],Lt=f.convert(Ct.format,Ct.colorSpace),ft=f.convert(Ct.type),pt=U(Ct.internalFormat,Lt,ft,Ct.normalized,Ct.colorSpace);Nt(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Xe(A),pt,A.width,A.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Xe(A),pt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,pt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function en(L,A,tt){const Et=A.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const _t=r.get(A.depthTexture);_t.__renderTarget=A;const Ct=Et?A.depthTexture.image[0]:A.depthTexture.image;(!_t.__webglTexture||Ct.width!==A.width||Ct.height!==A.height)&&(Ct.width=A.width,Ct.height=A.height,A.depthTexture.needsUpdate=!0),Et?Mt(A.depthTexture,0):J(A.depthTexture,0);const Lt=_t.__webglTexture,ft=Xe(A),pt=Et?o.TEXTURE_CUBE_MAP_POSITIVE_X+tt:o.TEXTURE_2D,wt=A.depthTexture.format===Ra?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(A.depthTexture.format===La)Nt(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,wt,pt,Lt,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,wt,pt,Lt,0);else if(A.depthTexture.format===Ra)Nt(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,wt,pt,Lt,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,wt,pt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(L){const A=r.get(L),tt=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const Et=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Et){const _t=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Et.removeEventListener("dispose",_t)};Et.addEventListener("dispose",_t),A.__depthDisposeCallback=_t}A.__boundDepthTexture=Et}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(tt)for(let Et=0;Et<6;Et++)en(A.__webglFramebuffer[Et],L,Et);else L.texture.mipmaps.length>0?en(A.__webglFramebuffer[0],L,0):en(A.__webglFramebuffer,L,0);else if(tt){A.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[Et]),A.__webglDepthbuffer[Et]===void 0)A.__webglDepthbuffer[Et]=o.createRenderbuffer(),on(A.__webglDepthbuffer[Et],L,!1);else{const _t=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=A.__webglDepthbuffer[Et];o.bindRenderbuffer(o.RENDERBUFFER,Ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,Ct)}}else if(L.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),on(A.__webglDepthbuffer,L,!1);else{const _t=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,Ct)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Rn(L,A,tt){const Et=r.get(L);A!==void 0&&ne(Et.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&ln(L)}function Cn(L){const A=L.texture,tt=r.get(L),Et=r.get(A);L.addEventListener("dispose",st),Y(L);const _t=L.textures,Ct=L.isWebGLCubeRenderTarget===!0,Lt=_t.length>1;if(Lt||(Et.__webglTexture===void 0&&(Et.__webglTexture=o.createTexture()),Et.__version=A.version,d.memory.textures++),Ct){tt.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(A.mipmaps.length>0){tt.__webglFramebuffer[ft]=[];for(let pt=0;pt<A.mipmaps.length;pt++)tt.__webglFramebuffer[ft][pt]=o.createFramebuffer()}else tt.__webglFramebuffer[ft]=o.createFramebuffer()}else{if(A.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ft=0;ft<A.mipmaps.length;ft++)tt.__webglFramebuffer[ft]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(Lt)for(let ft=0,pt=_t.length;ft<pt;ft++){const wt=r.get(_t[ft]);wt.__webglTexture===void 0&&(wt.__webglTexture=o.createTexture(),d.memory.textures++)}if(L.samples>0&&Nt(L)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ft=0;ft<_t.length;ft++){const pt=_t[ft];tt.__webglColorRenderbuffer[ft]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[ft]);const wt=f.convert(pt.format,pt.colorSpace),qt=f.convert(pt.type),z=U(pt.internalFormat,wt,qt,pt.normalized,pt.colorSpace,L.isXRRenderTarget===!0),ht=Xe(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,ht,z,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ft,o.RENDERBUFFER,tt.__webglColorRenderbuffer[ft])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),on(tt.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ct){i.bindTexture(o.TEXTURE_CUBE_MAP,Et.__webglTexture),Gt(o.TEXTURE_CUBE_MAP,A);for(let ft=0;ft<6;ft++)if(A.mipmaps.length>0)for(let pt=0;pt<A.mipmaps.length;pt++)ne(tt.__webglFramebuffer[ft][pt],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,pt);else ne(tt.__webglFramebuffer[ft],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);F(A)?O(o.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}else if(Lt){for(let ft=0,pt=_t.length;ft<pt;ft++){const wt=_t[ft],qt=r.get(wt);let z=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(z,qt.__webglTexture),Gt(z,wt),ne(tt.__webglFramebuffer,L,wt,o.COLOR_ATTACHMENT0+ft,z,0),F(wt)&&O(z)}i.unbindTexture()}else{let ft=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ft=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ft,Et.__webglTexture),Gt(ft,A),A.mipmaps.length>0)for(let pt=0;pt<A.mipmaps.length;pt++)ne(tt.__webglFramebuffer[pt],L,A,o.COLOR_ATTACHMENT0,ft,pt);else ne(tt.__webglFramebuffer,L,A,o.COLOR_ATTACHMENT0,ft,0);F(A)?O(ft):A.mipmaps.length>0&&o.texParameteri(ft,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}L.depthBuffer&&ln(L)}function X(L){const A=L.textures;for(let tt=0,Et=A.length;tt<Et;tt++){const _t=A[tt];if(F(_t)&&_t.mipmapsAutoUpdate===!0){const Ct=P(L),Lt=r.get(_t).__webglTexture;i.bindTexture(Ct,Lt),O(Ct),i.unbindTexture()}}}const In=[];function ze(L){if(L.samples>0){if(Nt(L)===!1){const A=L.textures,tt=L.width,Et=L.height;let _t=o.COLOR_BUFFER_BIT;const Ct=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=r.get(L),ft=A.length>1;if(ft)for(let wt=0;wt<A.length;wt++)i.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let wt=0;wt<A.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(_t|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(_t|=o.STENCIL_BUFFER_BIT)),ft){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Lt.__webglColorRenderbuffer[wt]);const qt=r.get(A[wt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,qt,0)}o.blitFramebuffer(0,0,tt,Et,0,0,tt,Et,_t,o.NEAREST),p===!0&&(In.length=0,In.push(o.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&In.push(Ct),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,In))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ft)for(let wt=0;wt<A.length;wt++){i.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,Lt.__webglColorRenderbuffer[wt]);const qt=r.get(A[wt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.TEXTURE_2D,qt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&p){const A=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function Xe(L){return Math.min(u.maxSamples,L.samples)}function Nt(L){const A=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ke(L){const A=d.render.frame;S.get(L)!==A&&(S.set(L,A),L.update())}function te(L,A){const tt=L.colorSpace,Et=L.format,_t=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||tt!==bc&&tt!==mr&&(be.getTransfer(tt)===Ve?(Et!==Hi||_t!==bi)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",tt)),A}function re(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=ie,this.resetTextureUnits=ct,this.getTextureUnits=At,this.setTextureUnits=Ut,this.setTexture2D=J,this.setTexture2DArray=mt,this.setTexture3D=yt,this.setTextureCube=Mt,this.rebindTextures=Rn,this.setupRenderTarget=Cn,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Nt,this.dispose=$}function GR(o,e){function i(r,u=mr){let f;const d=be.getTransfer(u);if(r===bi)return o.UNSIGNED_BYTE;if(r===Up)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Lp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===pS)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===mS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===dS)return o.BYTE;if(r===hS)return o.SHORT;if(r===xl)return o.UNSIGNED_SHORT;if(r===Np)return o.INT;if(r===aa)return o.UNSIGNED_INT;if(r===Ai)return o.FLOAT;if(r===ra)return o.HALF_FLOAT;if(r===gS)return o.ALPHA;if(r===_S)return o.RGB;if(r===Hi)return o.RGBA;if(r===La)return o.DEPTH_COMPONENT;if(r===Ra)return o.DEPTH_STENCIL;if(r===vS)return o.RED;if(r===Op)return o.RED_INTEGER;if(r===jr)return o.RG;if(r===Pp)return o.RG_INTEGER;if(r===Ip)return o.RGBA_INTEGER;if(r===vc||r===Sc||r===xc||r===Mc)if(d===Ve)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===vc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Sc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===xc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Mc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===vc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Sc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===xc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Mc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Kh||r===Qh||r===Jh||r===jh)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===Kh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Qh)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Jh)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===jh)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===$h||r===tp||r===ep||r===np||r===ip||r===Ec||r===ap)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===$h||r===tp)return d===Ve?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===ep)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(r===np)return f.COMPRESSED_R11_EAC;if(r===ip)return f.COMPRESSED_SIGNED_R11_EAC;if(r===Ec)return f.COMPRESSED_RG11_EAC;if(r===ap)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===rp||r===sp||r===op||r===lp||r===up||r===cp||r===fp||r===dp||r===hp||r===pp||r===mp||r===gp||r===_p||r===vp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===rp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===sp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===op)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===lp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===up)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===cp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===dp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===hp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===pp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===mp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===gp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===_p)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===vp)return d===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Sp||r===xp||r===Mp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Sp)return d===Ve?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===xp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Mp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===yp||r===Ep||r===Tc||r===Tp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===yp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Ep)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Tc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Tp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===lo?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const VR=`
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

}`;class kR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new NS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Sr({vertexShader:VR,fragmentShader:XR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new vr(new Lc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qR extends ts{constructor(e,i){super();const r=this;let u=null,f=1,d=null,h="local-floor",p=1,m=null,S=null,_=null,v=null,E=null,T=null;const D=typeof XRWebGLBinding<"u",M=new kR,y={},N=i.getContextAttributes();let F=null,O=null;const P=[],U=[],x=new Ne;let w=null,Y=null;const B=new Bi;B.viewport=new fn;const Z=new Bi;Z.viewport=new fn;const st=[B,Z],k=new $E;let lt=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let J=P[C];return J===void 0&&(J=new Eh,P[C]=J),J.getTargetRaySpace()},this.getControllerGrip=function(C){let J=P[C];return J===void 0&&(J=new Eh,P[C]=J),J.getGripSpace()},this.getHand=function(C){let J=P[C];return J===void 0&&(J=new Eh,P[C]=J),J.getHandSpace()};function W(C){const J=U.indexOf(C.inputSource);if(J===-1)return;const mt=P[J];mt!==void 0&&(mt.update(C.inputSource,C.frame,m||d),mt.dispatchEvent({type:C.type,data:C.inputSource}))}function G(){u.removeEventListener("select",W),u.removeEventListener("selectstart",W),u.removeEventListener("selectend",W),u.removeEventListener("squeeze",W),u.removeEventListener("squeezestart",W),u.removeEventListener("squeezeend",W),u.removeEventListener("end",G),u.removeEventListener("inputsourceschange",nt);for(let C=0;C<P.length;C++){const J=U[C];J!==null&&(U[C]=null,P[C].disconnect(J))}lt=null,$=null,M.reset();for(const C in y)delete y[C];if(e.setRenderTarget(F),E=null,v=null,_=null,u=null,O=null,ie.stop(),r.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),Y!==null){const C=Y.camera;C.fov=Y.fov,C.zoom=Y.zoom,C.updateProjectionMatrix(),Y=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){f=C,r.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){h=C,r.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(C){m=C},this.getBaseLayer=function(){return v!==null?v:E},this.getBinding=function(){return _===null&&D&&(_=new XRWebGLBinding(u,i)),_},this.getFrame=function(){return T},this.getSession=function(){return u},this.setSession=async function(C){if(u=C,u!==null){if(F=e.getRenderTarget(),u.addEventListener("select",W),u.addEventListener("selectstart",W),u.addEventListener("selectend",W),u.addEventListener("squeeze",W),u.addEventListener("squeezestart",W),u.addEventListener("squeezeend",W),u.addEventListener("end",G),u.addEventListener("inputsourceschange",nt),N.xrCompatible!==!0&&await i.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,yt=null,Mt=null;N.depth&&(Mt=N.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,mt=N.stencil?Ra:La,yt=N.stencil?lo:aa);const Ht={colorFormat:i.RGBA8,depthFormat:Mt,scaleFactor:f};_=this.getBinding(),v=_.createProjectionLayer(Ht),u.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),O=new ia(v.textureWidth,v.textureHeight,{format:Hi,type:bi,depthTexture:new uo(v.textureWidth,v.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const mt={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(u,i,mt),u.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),O=new ia(E.framebufferWidth,E.framebufferHeight,{format:Hi,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await u.requestReferenceSpace(h),ie.setContext(u),ie.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function nt(C){for(let J=0;J<C.removed.length;J++){const mt=C.removed[J],yt=U.indexOf(mt);yt>=0&&(U[yt]=null,P[yt].disconnect(mt))}for(let J=0;J<C.added.length;J++){const mt=C.added[J];let yt=U.indexOf(mt);if(yt===-1){for(let Ht=0;Ht<P.length;Ht++)if(Ht>=U.length){U.push(mt),yt=Ht;break}else if(U[Ht]===null){U[Ht]=mt,yt=Ht;break}if(yt===-1)break}const Mt=P[yt];Mt&&Mt.connect(mt)}}function it(C,J){J===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(J.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(u===null)return;let J=C.near,mt=C.far;M.texture!==null&&(M.depthNear>0&&(J=M.depthNear),M.depthFar>0&&(mt=M.depthFar)),k.near=Z.near=B.near=J,k.far=Z.far=B.far=mt,(lt!==k.near||$!==k.far)&&(u.updateRenderState({depthNear:k.near,depthFar:k.far}),lt=k.near,$=k.far),k.layers.mask=C.layers.mask|6,B.layers.mask=k.layers.mask&-5,Z.layers.mask=k.layers.mask&-3;const yt=C.parent,Mt=k.cameras;it(k,yt);for(let Ht=0;Ht<Mt.length;Ht++)it(Mt[Ht],yt);k.projectionMatrix.copy(B.projectionMatrix),k.projectionMatrixInverse.copy(B.projectionMatrixInverse),Y===null&&C.isPerspectiveCamera&&(Y={camera:C,fov:C.fov,zoom:C.zoom}),ct(C,k,yt)};function ct(C,J,mt){mt===null?C.matrix.copy(J.matrixWorld):(C.matrix.copy(mt.matrixWorld),C.matrix.invert(),C.matrix.multiply(J.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(J.projectionMatrix),C.projectionMatrixInverse.copy(J.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=bp*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(v===null&&E===null))return p},this.setFoveation=function(C){p=C,v!==null&&(v.fixedFoveation=C),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=C)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(k)},this.getCameraTexture=function(C){return y[C]};let At=null;function Ut(C,J){if(S=J.getViewerPose(m||d),T=J,S!==null){const mt=S.views;E!==null&&(e.setRenderTargetFramebuffer(O,E.framebuffer),e.setRenderTarget(O));let yt=!1;mt.length!==k.cameras.length&&(k.cameras.length=0,yt=!0);for(let xt=0;xt<mt.length;xt++){const Gt=mt[xt];let Ae=null;if(E!==null)Ae=E.getViewport(Gt);else{const $e=_.getViewSubImage(v,Gt);Ae=$e.viewport,xt===0&&(e.setRenderTargetTextures(O,$e.colorTexture,$e.depthStencilTexture),e.setRenderTarget(O))}let ge=st[xt];ge===void 0&&(ge=new Bi,ge.layers.enable(xt),ge.viewport=new fn,st[xt]=ge),ge.matrix.fromArray(Gt.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Gt.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),xt===0&&(k.matrix.copy(ge.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),yt===!0&&k.cameras.push(ge)}const Mt=u.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&D){_=r.getBinding();const xt=_.getDepthInformation(mt[0]);xt&&xt.isValid&&xt.texture&&M.init(xt,u.renderState)}if(Mt&&Mt.includes("camera-access")&&D){e.state.unbindTexture(),_=r.getBinding();for(let xt=0;xt<mt.length;xt++){const Gt=mt[xt].camera;if(Gt){let Ae=y[Gt];Ae||(Ae=new NS,y[Gt]=Ae);const ge=_.getCameraImage(Gt);Ae.sourceTexture=ge}}}}for(let mt=0;mt<P.length;mt++){const yt=U[mt],Mt=P[mt];yt!==null&&Mt!==void 0&&Mt.update(yt,J,m||d)}At&&At(C,J),J.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:J}),T=null}const ie=new OS;ie.setAnimationLoop(Ut),this.setAnimationLoop=function(C){At=C},this.dispose=function(){}}}const WR=new hn,qS=new fe;qS.set(-1,0,0,0,1,0,0,0,1);function YR(o,e){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function r(M,y){y.color.getRGB(M.fogColor.value,US(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function u(M,y,N,F,O){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?f(M,y):y.isMeshLambertMaterial?(f(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(f(M,y),_(M,y)):y.isMeshPhongMaterial?(f(M,y),S(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(f(M,y),v(M,y),y.isMeshPhysicalMaterial&&E(M,y,O)):y.isMeshMatcapMaterial?(f(M,y),T(M,y)):y.isMeshDepthMaterial?f(M,y):y.isMeshDistanceMaterial?(f(M,y),D(M,y)):y.isMeshNormalMaterial?f(M,y):y.isLineBasicMaterial?(d(M,y),y.isLineDashedMaterial&&h(M,y)):y.isPointsMaterial?p(M,y,N,F):y.isSpriteMaterial?m(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===Yn&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===Yn&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const N=e.get(y),F=N.envMap,O=N.envMapRotation;F&&(M.envMap.value=F,M.envMapRotation.value.setFromMatrix4(WR.makeRotationFromEuler(O)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(qS),M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function d(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function h(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function p(M,y,N,F){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*N,M.scale.value=F*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function m(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function S(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function _(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function v(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function E(M,y,N){M.ior.value=y.ior,y.diffuseRoughness>0&&(M.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=y.diffuseRoughnessMap,i(y.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Yn&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.retroreflectivity>0&&(M.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=N.texture,M.transmissionSamplerSize.value.set(N.width,N.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,y){y.matcap&&(M.matcap.value=y.matcap)}function D(M,y){const N=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(N.matrixWorld),M.nearDistance.value=N.shadow.camera.near,M.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function ZR(o,e,i,r){let u={},f={};function d(N,F){const O=F.program;r.uniformBlockBinding(N,O,u[N.id])}function h(N,F){let O=u[N.id];O===void 0&&(T(N),O=p(N),u[N.id]=O,N.addEventListener("dispose",M));const P=F.program;r.updateUBOMapping(N,P);const U=e.render.frame;f[N.id]!==U&&(m(N),f[N.id]=U)}function p(N){const F=o.createBuffer(),O=N.__size,P=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,F),o.bufferData(o.UNIFORM_BUFFER,O,P),o.bindBuffer(o.UNIFORM_BUFFER,null),F}function m(N){const F=u[N.id],O=N.uniforms,P=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,F);for(let U=0,x=O.length;U<x;U++){const w=O[U];if(Array.isArray(w))for(let Y=0,B=w.length;Y<B;Y++)S(w[Y],U,Y,P);else S(w,U,0,P)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(N,F,O,P){if(v(N,F,O,P)===!0){const U=N.__offset,x=N.value;if(Array.isArray(x)){let w=0;for(let Y=0;Y<x.length;Y++){const B=x[Y],Z=D(B,!0);_(B,N.__data,w),w+=Z.storage/Float32Array.BYTES_PER_ELEMENT}}else _(x,N.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,U,N.__data)}}function _(N,F,O){typeof N=="number"||typeof N=="boolean"?F[O]=N:N.isMatrix3?(F[O]=N.elements[0],F[O+1]=N.elements[1],F[O+2]=N.elements[2],F[O+3]=0,F[O+4]=N.elements[3],F[O+5]=N.elements[4],F[O+6]=N.elements[5],F[O+7]=0,F[O+8]=N.elements[6],F[O+9]=N.elements[7],F[O+10]=N.elements[8],F[O+11]=0):ArrayBuffer.isView(N)?F.set(N.subarray(0,F.length-O),O):N.toArray(F,O)}function v(N,F,O,P){const U=N.value,x=F+"_"+O;if(Array.isArray(U)){P[x]===void 0&&(P[x]=[]);const w=P[x];let Y=!1;for(let B=0;B<U.length;B++)E(U[B],w,B)===!0&&(Y=!0);return Y}return E(U,P,x)}function E(N,F,O){if(F[O]===void 0)return typeof N=="number"||typeof N=="boolean"?F[O]=N:ArrayBuffer.isView(N)?F[O]=N.slice():F[O]=N.clone(),!0;{const P=F[O];if(typeof N=="number"||typeof N=="boolean"){if(P!==N)return F[O]=N,!0}else{if(ArrayBuffer.isView(N))return!0;if(P.equals(N)===!1)return P.copy(N),!0}}return!1}function T(N){const F=N.uniforms;let O=0;const P=16;for(let x=0,w=F.length;x<w;x++){const Y=Array.isArray(F[x])?F[x]:[F[x]];for(let B=0,Z=Y.length;B<Z;B++){const st=Y[B],k=Array.isArray(st.value)?st.value:[st.value],lt=Array.isArray(F[x])||Array.isArray(st.value);let $=O;for(let G=0,nt=k.length;G<nt;G++){const it=k[G],ct=D(it,lt),At=O%P,Ut=At%ct.boundary,ie=At+Ut;O+=Ut,ie!==0&&P-ie<ct.storage&&(O+=P-ie),G===0&&($=O),O+=ct.storage}const W=st.type==="int"?Int32Array:st.type==="uint"?Uint32Array:Float32Array;st.__data=new W((O-$)/Float32Array.BYTES_PER_ELEMENT),st.__offset=$}}const U=O%P;return U>0&&(O+=P-U),N.__size=O,N.__cache={},this}function D(N,F){const O={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(O.boundary=4,O.storage=4):N.isVector2?(O.boundary=8,O.storage=8):N.isVector3||N.isColor?(O.boundary=16,O.storage=12):N.isVector4?(O.boundary=16,O.storage=16):N.isMatrix3?(O.boundary=16,O.storage=48):N.isMatrix4?(O.boundary=16,O.storage=64):N.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(N)?(O.boundary=16,O.storage=N.byteLength):le("WebGLRenderer: Unsupported uniform value type.",N),F===!0&&(O.boundary=16,O.storage=Math.ceil(O.storage/16)*16),O}function M(N){const F=N.target;F.removeEventListener("dispose",M),o.deleteBuffer(u[F.id]),delete u[F.id],delete f[F.id]}function y(){for(const N in u)o.deleteBuffer(u[N]);u={},f={}}return{bind:d,update:h,dispose:y}}const KR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ea=null;function QR(){return ea===null&&(ea=new XE(KR,16,16,jr,ra),ea.name="DFG_LUT",ea.minFilter=Wn,ea.magFilter=Wn,ea.wrapS=Ca,ea.wrapT=Ca,ea.generateMipmaps=!1,ea.needsUpdate=!0),ea}class JR{constructor(e={}){const{canvas:i=pE(),context:r=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:E=bi}=e;this.isWebGLRenderer=!0;let T;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=r.getContextAttributes().alpha}else T=d;const D=E,M=new Set([Ip,Pp,Op]),y=new Set([bi,aa,xl,lo,Up,Lp]),N=new Uint32Array(4),F=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]};let P=null,U=null;const x=[],w=[];let Y=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Da,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let Z=!1,st=null,k=null,lt=null,$=null;this._outputColorSpace=Ti;let W=0,G=0,nt=null,it=-1,ct=null;const At=new fn,Ut=new fn;let ie=null;const C=new Ie(0);let J=0,mt=i.width,yt=i.height,Mt=1,Ht=null,ee=null;const xt=new fn(0,0,mt,yt),Gt=new fn(0,0,mt,yt);let Ae=!1;const ge=new wc,$e=new Hp;let we=!1,Oe=!1;const ne=new hn,on=new dt,en=new fn,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rn=!1;function Cn(){return nt===null?Mt:1}let X=r;function In(R,V){return i.getContext(R,V)}let ze,Xe,Nt,ke,te,re,L,A,tt,Et,_t,Ct,Lt,ft,pt,wt,qt,z,ht,Tt,bt,Pt,Ot;try{const R={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:S,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${wp}`),i.addEventListener("webglcontextlost",jt,!1),i.addEventListener("webglcontextrestored",Kt,!1),i.addEventListener("webglcontextcreationerror",Bt,!1),X===null){const V="webgl2";if(X=In(V,R),X===null)throw In(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(R){throw i.removeEventListener("webglcontextlost",jt,!1),i.removeEventListener("webglcontextrestored",Kt,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),Le("WebGLRenderer: "+R.message),R}function Zt(){ze=new t1(X),ze.init(),bt=new GR(X,ze),Xe=new XA(X,ze,e,bt),Nt=new BR(X,ze),Xe.reversedDepthBuffer&&v&&Nt.buffers.depth.setReversed(!0),k=X.createFramebuffer(),lt=X.createFramebuffer(),$=X.createFramebuffer(),ke=new i1(X),te=new bR,re=new HR(X,ze,Nt,te,Xe,bt,ke),L=new $A(B),A=new eT(X),Pt=new GA(X,A),tt=new e1(X,A,ke,Pt),Et=new r1(X,tt,A,Pt,ke),z=new a1(X,Xe,re),pt=new kA(te),_t=new TR(B,L,ze,Xe,Pt,pt),Ct=new YR(B,te),Lt=new RR,ft=new LR(ze),qt=new HA(B,L,Nt,Et,T,p),wt=new FR(B,Et,Xe),Ot=new ZR(X,ke,Xe,Nt),ht=new VA(X,ze,ke),Tt=new n1(X,ze,ke),ke.programs=_t.programs,B.capabilities=Xe,B.extensions=ze,B.properties=te,B.renderLists=Lt,B.shadowMap=wt,B.state=Nt,B.info=ke}D!==bi&&(Y=new o1(D,i.width,i.height,h,u,f));const St=new qR(B,X);this.xr=St,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const R=ze.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ze.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(R){R===void 0||R===Mt||(Mt=R,this.setSize(mt,yt,!1))},this.getSize=function(R){return R.set(mt,yt)},this.setSize=function(R,V,ut=!0){if(St.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=R,yt=V,i.width=Math.floor(R*Mt),i.height=Math.floor(V*Mt),ut===!0&&(i.style.width=R+"px",i.style.height=V+"px"),Y!==null&&Y.setSize(i.width,i.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(mt*Mt,yt*Mt).floor()},this.setDrawingBufferSize=function(R,V,ut){mt=R,yt=V,Mt=ut,i.width=Math.floor(R*ut),i.height=Math.floor(V*ut),Y!==null&&Y.setSize(i.width,i.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(D===bi){Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(At)},this.getViewport=function(R){return R.copy(xt)},this.setViewport=function(R,V,ut,et){R.isVector4?xt.set(R.x,R.y,R.z,R.w):xt.set(R,V,ut,et),Nt.viewport(At.copy(xt).multiplyScalar(Cn()).round())},this.getScissor=function(R){return R.copy(Gt)},this.setScissor=function(R,V,ut,et){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,V,ut,et),Nt.scissor(Ut.copy(Gt).multiplyScalar(Cn()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(R){Nt.setScissorTest(Ae=R)},this.setOpaqueSort=function(R){Ht=R},this.setTransparentSort=function(R){ee=R},this.getClearColor=function(R){return R.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,ut=!0){let et=0;if(R){let rt=!1;if(nt!==null){const Rt=nt.texture.format;rt=M.has(Rt)}if(rt){const Rt=nt.texture.type,Xt=y.has(Rt),Dt=qt.getClearColor(),It=qt.getClearAlpha(),Qt=Dt.r,$t=Dt.g,ue=Dt.b;Xt?(N[0]=Qt,N[1]=$t,N[2]=ue,N[3]=It,X.clearBufferuiv(X.COLOR,0,N)):(F[0]=Qt,F[1]=$t,F[2]=ue,F[3]=It,X.clearBufferiv(X.COLOR,0,F))}else et|=X.COLOR_BUFFER_BIT}V&&(et|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(et|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&X.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),st=R},this.dispose=function(){i.removeEventListener("webglcontextlost",jt,!1),i.removeEventListener("webglcontextrestored",Kt,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),Y!==null&&Y.dispose(),qt.dispose(),Lt.dispose(),ft.dispose(),re.dispose(),te.dispose(),L.dispose(),Et.dispose(),tt.dispose(),Pt.dispose(),Ot.dispose(),_t.dispose(),St.dispose(),St.removeEventListener("sessionstart",Pa),St.removeEventListener("sessionend",go),sa.stop()};function jt(R){R.preventDefault(),uv("WebGLRenderer: Context Lost."),Z=!0}function Kt(){uv("WebGLRenderer: Context Restored."),Z=!1;const R=ke.autoReset,V=wt.enabled,ut=wt.autoUpdate,et=wt.needsUpdate,rt=wt.type;Zt(),ke.autoReset=R,wt.enabled=V,wt.autoUpdate=ut,wt.needsUpdate=et,wt.type=rt}function Bt(R){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function de(R){const V=R.target;V.removeEventListener("dispose",de),Je(V)}function Je(R){zn(R),te.remove(R)}function zn(R){const V=te.get(R).programs;V!==void 0&&(V.forEach(function(ut){_t.releaseProgram(ut)}),(R.isShaderMaterial||R.isNodeMaterial)&&_t.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,ut,et,rt,Rt){V===null&&(V=ln);const Xt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Dt=El(R,V,ut,et,rt);Nt.setMaterial(et,Xt);let It=ut.index,Qt=1;if(et.wireframe===!0){if(It=tt.getWireframeAttribute(ut),It===void 0)return;Qt=2}const $t=ut.drawRange,ue=ut.attributes.position;let Ft=$t.start*Qt,me=($t.start+$t.count)*Qt;Rt!==null&&(Ft=Math.max(Ft,Rt.start*Qt),me=Math.min(me,(Rt.start+Rt.count)*Qt)),It!==null?(Ft=Math.max(Ft,0),me=Math.min(me,It.count)):ue!=null&&(Ft=Math.max(Ft,0),me=Math.min(me,ue.count));const je=me-Ft;if(je<0||je===1/0)return;Pt.setup(rt,et,Dt,ut,It);let Fe,Te=ht;if(It!==null&&(Fe=A.get(It),Te=Tt,Te.setIndex(Fe)),rt.isMesh)et.wireframe===!0?(Nt.setLineWidth(et.wireframeLinewidth*Cn()),Te.setMode(X.LINES)):Te.setMode(X.TRIANGLES);else if(rt.isLine){let nn=et.linewidth;nn===void 0&&(nn=1),Nt.setLineWidth(nn*Cn()),rt.isLineSegments?Te.setMode(X.LINES):rt.isLineLoop?Te.setMode(X.LINE_LOOP):Te.setMode(X.LINE_STRIP)}else rt.isPoints?Te.setMode(X.POINTS):rt.isSprite&&Te.setMode(X.TRIANGLES);if(rt.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Te.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const nn=rt._multiDrawStarts,Wt=rt._multiDrawCounts,En=rt._multiDrawCount,Re=It?A.get(It).bytesPerElement:1,oa=te.get(et).currentProgram.getUniforms();for(let se=0;se<En;se++)oa.setValue(X,"_gl_DrawID",se),Te.render(nn[se]/Re,Wt[se])}else if(rt.isInstancedMesh)Te.renderInstances(Ft,je,rt.count);else if(ut.isInstancedBufferGeometry){const nn=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Wt=Math.min(ut.instanceCount,nn);Te.renderInstances(Ft,je,Wt)}else Te.render(Ft,je)};function xr(R,V,ut,et){st!==null&&R.isNodeMaterial&&st.setObject(et,R),we===!0&&pt.setState(R,ut,!1),R.transparent===!0&&R.side===Aa&&R.forceSinglePass===!1?(R.side=Yn,R.needsUpdate=!0,za(R,V,et),R.side=Qr,R.needsUpdate=!0,za(R,V,et),R.side=Aa):za(R,V,et)}this.compile=function(R,V,ut=null){ut===null&&(ut=R),st!==null&&st.renderStart(R,V,ut),U=ft.get(ut),U.init(V),w.push(U),ut.traverseVisible(function(rt){rt.isLight&&rt.layers.test(V.layers)&&(U.pushLight(rt),rt.castShadow&&U.pushShadow(rt))}),R!==ut&&R.traverseVisible(function(rt){rt.isLight&&rt.layers.test(V.layers)&&(U.pushLight(rt),rt.castShadow&&U.pushShadow(rt))}),U.setupLights(),st!==null&&st.updateLights(U.state.lightsArray),Oe=this.localClippingEnabled,we=pt.init(this.clippingPlanes,Oe),we===!0&&pt.setGlobalState(this.clippingPlanes,V),st!==null&&wt.render(U.state.shadowsArray,ut,V);const et=new Set;return R.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Rt=rt.material;if(Rt)if(Array.isArray(Rt))for(let Xt=0;Xt<Rt.length;Xt++){const Dt=Rt[Xt];xr(Dt,ut,V,rt),et.add(Dt)}else xr(Rt,ut,V,rt),et.add(Rt)}),U=w.pop(),st!==null&&st.renderEnd(),et},this.compileAsync=function(R,V,ut=null){const et=this.compile(R,V,ut);return new Promise(rt=>{function Rt(){if(et.forEach(function(Xt){const It=te.get(Xt).currentProgram;(It===void 0||It.isReady())&&et.delete(Xt)}),et.size===0){rt(R);return}setTimeout(Rt,10)}ze.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ri=null;function ns(R){Ri&&Ri(R)}function Pa(){sa.stop()}function go(){sa.start()}const sa=new OS;sa.setAnimationLoop(ns),typeof self<"u"&&sa.setContext(self),this.setAnimationLoop=function(R){Ri=R,St.setAnimationLoop(R),R===null?sa.stop():sa.start()},St.addEventListener("sessionstart",Pa),St.addEventListener("sessionend",go),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;st!==null&&st.renderStart(R,V);const ut=St.enabled===!0&&St.isPresenting===!0,et=Y!==null&&(nt===null||ut)&&Y.begin(B,nt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(V),V=St.getCamera()),R.isScene===!0&&R.onBeforeRender(B,R,V,nt),U=ft.get(R,w.length),U.init(V),U.state.textureUnits=re.getTextureUnits(),w.push(U),ne.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?$e.setFromArrayCamera(V):ge.setFromProjectionMatrix(ne,Gi,V.reversedDepth),Oe=this.localClippingEnabled,we=pt.init(this.clippingPlanes,Oe),P=Lt.get(R,x.length),P.init(),x.push(P),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){const Xt=B.xr.getDepthSensingMesh();Xt!==null&&is(Xt,V,-1/0,B.sortObjects)}is(R,V,0,B.sortObjects),P.finish(),st!==null&&st.updateLights(U.state.lightsArray),B.sortObjects===!0&&P.sort(Ht,ee),Rn=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Rn&&qt.addToRenderList(P,R),this.info.autoReset===!0&&this.info.reset(),we===!0&&pt.beginShadows();const rt=U.state.shadowsArray;if(wt.render(rt,R,V),we===!0&&pt.endShadows(),(et&&Y.hasRenderPass())===!1){const Xt=P.opaque,Dt=P.transmissive;if(U.setupLights(),V.isArrayCamera){const It=V.cameras;if(Dt.length>0)for(let Qt=0,$t=It.length;Qt<$t;Qt++){const ue=It[Qt];Ia(Xt,Dt,R,ue)}Rn&&qt.render(R);for(let Qt=0,$t=It.length;Qt<$t;Qt++){const ue=It[Qt];as(P,R,ue,ue.viewport)}}else Dt.length>0&&Ia(Xt,Dt,R,V),Rn&&qt.render(R),as(P,R,V)}nt!==null&&G===0&&(re.updateMultisampleRenderTarget(nt),re.updateRenderTargetMipmap(nt)),et&&Y.end(B),R.isScene===!0&&R.onAfterRender(B,R,V),Pt.resetDefaultState(),it=-1,ct=null,w.pop(),w.length>0?(U=w[w.length-1],re.setTextureUnits(U.state.textureUnits),we===!0&&pt.setGlobalState(B.clippingPlanes,U.state.camera)):U=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,st!==null&&st.renderEnd()};function is(R,V,ut,et){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)ut=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)U.pushLight(R),R.castShadow&&U.pushShadow(R);else if(R.isSprite){const Xt=V.isArrayCamera?$e:ge;if(!R.frustumCulled||R.intersectsFrustum(Xt)){et&&en.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);const Dt=Et.update(R),It=R.material;It.visible&&P.push(R,Dt,It,ut,en.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){const Xt=V.isArrayCamera?$e:ge;if(!R.frustumCulled||R.intersectsFrustum(Xt)){const Dt=Et.update(R),It=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),en.copy(R.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),en.copy(Dt.boundingSphere.center)),en.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(It)){const Qt=Dt.groups;for(let $t=0,ue=Qt.length;$t<ue;$t++){const Ft=Qt[$t],me=It[Ft.materialIndex];me&&me.visible&&P.push(R,Dt,me,ut,en.z,Ft,V)}}else It.visible&&P.push(R,Dt,It,ut,en.z,null,V)}}}const Rt=R.children;for(let Xt=0,Dt=Rt.length;Xt<Dt;Xt++)is(Rt[Xt],V,ut,et)}function as(R,V,ut,et){const{opaque:rt,transmissive:Rt,transparent:Xt}=R;U.setupLightsView(ut),we===!0&&pt.setGlobalState(B.clippingPlanes,ut),et&&Nt.viewport(At.copy(et)),rt.length>0&&rs(rt,V,ut),Rt.length>0&&rs(Rt,V,ut),Xt.length>0&&rs(Xt,V,ut),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Ia(R,V,ut,et){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[et.id]===void 0){const Ft=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[et.id]=new ia(1,1,{generateMipmaps:!0,type:Ft?ra:bi,minFilter:oo,samples:Math.max(4,Xe.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}const Rt=U.state.transmissionRenderTarget[et.id],Xt=et.viewport||At;Rt.setSize(Xt.z*B.transmissionResolutionScale,Xt.w*B.transmissionResolutionScale);const Dt=B.getRenderTarget(),It=B.getActiveCubeFace(),Qt=B.getActiveMipmapLevel();B.setRenderTarget(Rt),B.getClearColor(C),J=B.getClearAlpha(),J<1&&B.setClearColor(16777215,.5),B.clear(),Rn&&qt.render(ut);const $t=B.toneMapping;B.toneMapping=Da;const ue=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),U.setupLightsView(et),we===!0&&pt.setGlobalState(B.clippingPlanes,et),rs(R,ut,et),re.updateMultisampleRenderTarget(Rt),re.updateRenderTargetMipmap(Rt),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let me=0,je=V.length;me<je;me++){const Fe=V[me],{object:Te,geometry:nn,material:Wt,group:En}=Fe;if(Wt.side===Aa&&Te.layers.test(et.layers)){const Re=Wt.side;Wt.side=Yn,Wt.needsUpdate=!0,_o(Te,ut,et,nn,Wt,En),Wt.side=Re,Wt.needsUpdate=!0,Ft=!0}}Ft===!0&&(re.updateMultisampleRenderTarget(Rt),re.updateRenderTargetMipmap(Rt))}B.setRenderTarget(Dt,It,Qt),B.setClearColor(C,J),ue!==void 0&&(et.viewport=ue),B.toneMapping=$t}function rs(R,V,ut){const et=V.isScene===!0?V.overrideMaterial:null;for(let rt=0,Rt=R.length;rt<Rt;rt++){const Xt=R[rt],{object:Dt,geometry:It,group:Qt}=Xt;let $t=Xt.material;$t.allowOverride===!0&&et!==null&&($t=et),Dt.layers.test(ut.layers)&&_o(Dt,V,ut,It,$t,Qt)}}function _o(R,V,ut,et,rt,Rt){st!==null&&rt.isNodeMaterial&&st.setObject(R,rt),R.onBeforeRender(B,V,ut,et,rt,Rt),R.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),rt.onBeforeRender(B,V,ut,et,R,Rt),rt.transparent===!0&&rt.side===Aa&&rt.forceSinglePass===!1?(rt.side=Yn,rt.needsUpdate=!0,B.renderBufferDirect(ut,V,et,rt,R,Rt),rt.side=Qr,rt.needsUpdate=!0,B.renderBufferDirect(ut,V,et,rt,R,Rt),rt.side=Aa):B.renderBufferDirect(ut,V,et,rt,R,Rt),R.onAfterRender(B,V,ut,et,rt,Rt)}function vo(R){let V=0;for(const ut of R)ut.texture!==null&&V++;return V}function za(R,V,ut){V.isScene!==!0&&(V=ln);const et=te.get(R),rt=U.state.lights,Rt=U.state.shadowsArray,Xt=rt.state.version,Dt=_t.getParameters(R,rt.state,Rt,V,ut,U.state.lightProbeGridArray),It=_t.getProgramCacheKey(Dt);let Qt=et.programs;et.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,et.fog=V.fog;const $t=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;et.envMap=L.get(R.envMap||et.environment,$t),et.envMapRotation=et.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Qt===void 0&&(R.addEventListener("dispose",de),Qt=new Map,et.programs=Qt,et.programVariants=new Map);let ue=Qt.get(It);if(ue!==void 0){if(et.currentProgram===ue&&et.lightsStateVersion===Xt)return xo(R,Dt),ue}else Dt.uniforms=_t.getUniforms(R),st!==null&&R.isNodeMaterial&&st.build(R,ut,Dt),R.onBeforeCompile(Dt,B),ue=_t.acquireProgram(Dt,It),Qt.set(It,ue),et.uniforms=Dt.uniforms;const Ft=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ft.clippingPlanes=pt.uniform),xo(R,Dt),et.needsLights=Sn(R),et.lightsStateVersion=Xt,et.needsLights&&(Ft.ambientLightColor.value=rt.state.ambient,Ft.sunLights.value=rt.state.sun,Ft.sunLightShadows.value=rt.state.sunShadow,Ft.directionalLights.value=rt.state.directional,Ft.directionalLightShadows.value=rt.state.directionalShadow,Ft.spotLights.value=rt.state.spot,Ft.spotLightShadows.value=rt.state.spotShadow,Ft.rectAreaLights.value=rt.state.rectArea,Ft.ltc_1.value=rt.state.rectAreaLTC1,Ft.ltc_2.value=rt.state.rectAreaLTC2,Ft.pointLights.value=rt.state.point,Ft.pointLightShadows.value=rt.state.pointShadow,Ft.hemisphereLights.value=rt.state.hemi,Ft.sunShadowMatrix.value=rt.state.sunShadowMatrix,Ft.sunShadowCascade.value=rt.state.sunShadowCascade,Ft.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Ft.spotLightMatrix.value=rt.state.spotLightMatrix,Ft.spotLightMap.value=rt.state.spotLightMap,Ft.pointShadowMatrix.value=rt.state.pointShadowMatrix),et.numLightProbeGrids=vo(U.state.lightProbeGridArray),et.currentProgram=ue,et.uniformsList=null,ue}function So(R,V,ut,et,rt){const Rt=te.get(R),Xt=Rt.currentProgram.id+","+et+","+rt;let Dt=Rt.programVariants.get(Xt);return Dt===void 0?(Dt=za(R,V,ut),Rt.programVariants.set(Xt,Dt)):(Rt.currentProgram=Dt,Rt.uniformsList=null,Rt.outputColorSpace=et,Rt.toneMapping=rt),Dt}function ss(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=yc.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function xo(R,V){const ut=te.get(R);ut.outputColorSpace=V.outputColorSpace,ut.batching=V.batching,ut.batchingColor=V.batchingColor,ut.instancing=V.instancing,ut.instancingColor=V.instancingColor,ut.instancingMorph=V.instancingMorph,ut.skinning=V.skinning,ut.morphTargets=V.morphTargets,ut.morphNormals=V.morphNormals,ut.morphColors=V.morphColors,ut.morphTargetsCount=V.morphTargetsCount,ut.numClippingPlanes=V.numClippingPlanes,ut.numIntersection=V.numClipIntersection,ut.vertexAlphas=V.vertexAlphas,ut.vertexTangents=V.vertexTangents,ut.toneMapping=V.toneMapping}function El(R,V,ut,et,rt){V.isScene!==!0&&(V=ln),re.resetTextureUnits();const Rt=V.fog,Xt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?V.environment:null,Dt=nt===null?B.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:be.workingColorSpace,It=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Qt=L.get(et.envMap||Xt,It),$t=et.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,ue=!!ut.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ft=!!ut.morphAttributes.position,me=!!ut.morphAttributes.normal,je=!!ut.morphAttributes.color;let Fe=Da;et.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Fe=B.toneMapping);const Te=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,nn=Te!==void 0?Te.length:0,Wt=te.get(et),En=U.state.lights;if(we===!0&&(Oe===!0||R!==ct)){const We=R===ct&&et.id===it;pt.setState(et,R,We)}let Re=!1,oa=!1;et.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==En.state.version||rt.isBatchedMesh&&Wt.batching===!1||!rt.isBatchedMesh&&Wt.batching===!0||rt.isBatchedMesh&&Wt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Wt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Wt.instancing===!1||!rt.isInstancedMesh&&Wt.instancing===!0||rt.isSkinnedMesh&&Wt.skinning===!1||!rt.isSkinnedMesh&&Wt.skinning===!0||rt.isInstancedMesh&&Wt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Wt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Wt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Wt.instancingMorph===!1&&rt.morphTexture!==null||Wt.envMap!==Qt||et.fog===!0&&Wt.fog!==Rt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==pt.numPlanes||Wt.numIntersection!==pt.numIntersection)||Wt.vertexAlphas!==$t||Wt.vertexTangents!==ue||Wt.morphTargets!==Ft||Wt.morphNormals!==me||Wt.morphColors!==je||Wt.morphTargetsCount!==nn||Wt.numLightProbeGrids!==vo(U.state.lightProbeGridArray)?Re=!0:(Wt.outputColorSpace!==Dt||Wt.toneMapping!==Fe)&&(oa=!0):(Re=!0,Wt.__version=et.version);let se=Wt.currentProgram;(Re===!0||oa===!0)&&(se=oa===!0?So(et,V,rt,Dt,Fe):za(et,V,rt),st&&et.isNodeMaterial&&st.onUpdateProgram(et,se,Wt));let Mr=!1,ei=!1,hi=!1;const ce=se.getUniforms(),De=Wt.uniforms;if(Nt.useProgram(se.program)&&(Mr=!0,ei=!0,hi=!0),et.id!==it&&(it=et.id,ei=!0),Mr||ct!==R){Nt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ce.setValue(X,"projectionMatrix",R.projectionMatrix),ce.setValue(X,"viewMatrix",R.matrixWorldInverse);const an=ce.map.cameraPosition;an!==void 0&&an.setValue(X,on.setFromMatrixPosition(R.matrixWorld)),Xe.logarithmicDepthBuffer&&ce.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ce.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),ct!==R&&(ct=R,ei=!0,hi=!0)}if(Wt.needsLights&&(En.state.sunShadowMap.length>0&&ce.setValue(X,"sunShadowMap",En.state.sunShadowMap,re),En.state.directionalShadowMap.length>0&&ce.setValue(X,"directionalShadowMap",En.state.directionalShadowMap,re),En.state.spotShadowMap.length>0&&ce.setValue(X,"spotShadowMap",En.state.spotShadowMap,re),En.state.pointShadowMap.length>0&&ce.setValue(X,"pointShadowMap",En.state.pointShadowMap,re)),rt.isSkinnedMesh){ce.setOptional(X,rt,"bindMatrix"),ce.setOptional(X,rt,"bindMatrixInverse");const We=rt.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),ce.setValue(X,"boneTexture",We.boneTexture,re))}rt.isBatchedMesh&&(ce.setOptional(X,rt,"batchingTexture"),ce.setValue(X,"batchingTexture",rt._matricesTexture,re),ce.setOptional(X,rt,"batchingIdTexture"),ce.setValue(X,"batchingIdTexture",rt._indirectTexture,re),ce.setOptional(X,rt,"batchingColorTexture"),rt._colorsTexture!==null&&ce.setValue(X,"batchingColorTexture",rt._colorsTexture,re));const Kn=ut.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&z.update(rt,ut,se),(ei||Wt.receiveShadow!==rt.receiveShadow)&&(Wt.receiveShadow=rt.receiveShadow,ce.setValue(X,"receiveShadow",rt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&V.environment!==null&&(De.envMapIntensity.value=V.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=QR()),ei){if(ce.setValue(X,"toneMappingExposure",B.toneMappingExposure),Wt.needsLights&&Ci(De,hi),Rt&&et.fog===!0&&Ct.refreshFogUniforms(De,Rt),Ct.refreshMaterialUniforms(De,et,Mt,yt,U.state.transmissionRenderTarget[R.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){const We=O;let an=0;for(const ni of U.state.lightProbeGridArray)ni.texture!==null&&(We.textures[an]=ni.texture,We.min[an]=ni.boundingBox.min,We.max[an]=ni.boundingBox.max,We.resolution[an]=ni.resolution,We.intensity[an]=ni.intensity,an++);for(const ni in We)We[ni].length=an;De.probesSH.value=We.textures,De.probesMin.value=We.min,De.probesMax.value=We.max,De.probesResolution.value=We.resolution,De.probesIntensity.value=We.intensity}yc.upload(X,ss(Wt),De,re)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(yc.upload(X,ss(Wt),De,re),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ce.setValue(X,"center",rt.center),ce.setValue(X,"modelViewMatrix",rt.modelViewMatrix),ce.setValue(X,"normalMatrix",rt.normalMatrix),ce.setValue(X,"modelMatrix",rt.matrixWorld),et.uniformsGroups!==void 0){const We=et.uniformsGroups;for(let an=0,ni=We.length;an<ni;an++){const Tl=We[an];Ot.update(Tl,se),Ot.bind(Tl,se)}}return se}function Ci(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Sn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(R,V,ut){const et=te.get(R);et.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),te.get(R.texture).__webglTexture=V,te.get(R.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ut,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){const ut=te.get(R);ut.__webglFramebuffer=V,ut.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,ut=0){nt=R,W=V,G=ut;let et=null,rt=!1,Rt=!1;if(R){const Dt=te.get(R);if(Dt.__useDefaultFramebuffer!==void 0){Nt.bindFramebuffer(X.FRAMEBUFFER,Dt.__webglFramebuffer),At.copy(R.viewport),Ut.copy(R.scissor),ie=R.scissorTest,Nt.viewport(At),Nt.scissor(Ut),Nt.setScissorTest(ie),it=-1;return}else if(Dt.__webglFramebuffer===void 0)re.setupRenderTarget(R);else if(Dt.__hasExternalTextures)re.rebindTextures(R,te.get(R.texture).__webglTexture,te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const $t=R.depthTexture;if(Dt.__boundDepthTexture!==$t){if($t!==null&&te.has($t)&&(R.width!==$t.image.width||R.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(R)}}const It=R.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Rt=!0);const Qt=te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[V])?et=Qt[V][ut]:et=Qt[V],rt=!0):R.samples>0&&re.useMultisampledRTT(R)===!1?et=te.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?et=Qt[ut]:et=Qt,At.copy(R.viewport),Ut.copy(R.scissor),ie=R.scissorTest}else At.copy(xt).multiplyScalar(Mt).round(),Ut.copy(Gt).multiplyScalar(Mt).round(),ie=Ae;if(ut!==0&&(et=k),Nt.bindFramebuffer(X.FRAMEBUFFER,et)&&Nt.drawBuffers(R,et),Nt.viewport(At),Nt.scissor(Ut),Nt.setScissorTest(ie),rt){const Dt=te.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+V,Dt.__webglTexture,ut)}else if(Rt){const Dt=V;for(let It=0;It<R.textures.length;It++){const Qt=te.get(R.textures[It]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+It,Qt.__webglTexture,ut,Dt)}}else if(R!==null&&ut!==0){const Dt=te.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Dt.__webglTexture,ut)}it=-1};function wn(R){const V=te.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=Xe.textureFormatReadable(R.format),V.__typeReadable=Xe.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,ut,et,rt,Rt,Xt,Dt=0){if(!(R&&R.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(It=It[Xt]),Array.isArray(It)&&(It=It[0]),It){const Qt=Nt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Nt.bindFramebuffer(X.READ_FRAMEBUFFER,It);try{const $t=R.textures[Dt],ue=$t.format,Ft=$t.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Dt);const me=wn($t);if(me.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-et&&ut>=0&&ut<=R.height-rt&&X.readPixels(V,ut,et,rt,bt.convert(ue),bt.convert(Ft),Rt)}finally{Nt.bindFramebuffer(X.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(R,V,ut,et,rt,Rt,Xt,Dt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(It=It[Xt]),Array.isArray(It)&&(It=It[0]),It)if(V>=0&&V<=R.width-et&&ut>=0&&ut<=R.height-rt){const Qt=Nt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Nt.bindFramebuffer(X.READ_FRAMEBUFFER,It);const $t=R.textures[Dt],ue=$t.format,Ft=$t.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Dt);const me=wn($t);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const je=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,je),X.bufferData(X.PIXEL_PACK_BUFFER,Rt.byteLength,X.STREAM_READ),X.readPixels(V,ut,et,rt,bt.convert(ue),bt.convert(Ft),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Nt.bindFramebuffer(X.READ_FRAMEBUFFER,Qt);const Fe=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await mE(X,Fe,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,je),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Rt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(je),X.deleteSync(Fe),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,ut=0){const et=Math.pow(2,-ut),rt=Math.floor(R.image.width*et),Rt=Math.floor(R.image.height*et),Xt=V!==null?V.x:0,Dt=V!==null?V.y:0;re.setTexture2D(R,0),Nt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,ut,0,0,Xt,Dt,rt,Rt),Nt.unbindTexture()},this.copyTextureToTexture=function(R,V,ut=null,et=null,rt=0,Rt=0){let Xt,Dt,It,Qt,$t,ue,Ft,me,je;const Fe=R.isCompressedTexture?R.mipmaps[Rt]:R.image;if(ut!==null)Xt=ut.max.x-ut.min.x,Dt=ut.max.y-ut.min.y,It=ut.isBox3?ut.max.z-ut.min.z:1,Qt=ut.min.x,$t=ut.min.y,ue=ut.isBox3?ut.min.z:0;else{const ce=Math.pow(2,-rt);Xt=Math.floor(R.width*ce),Dt=Math.floor(R.height*ce),R.isDataArrayTexture?It=Fe.depth:R.isData3DTexture?It=Math.floor(Fe.depth*ce):It=1,Qt=0,$t=0,ue=0}et!==null?(Ft=et.x,me=et.y,je=et.z):(Ft=0,me=0,je=0);const Te=bt.convert(V.format),nn=bt.convert(V.type);let Wt;V.isData3DTexture?(re.setTexture3D(V,0),Wt=X.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(re.setTexture2DArray(V,0),Wt=X.TEXTURE_2D_ARRAY):(re.setTexture2D(V,0),Wt=X.TEXTURE_2D),Nt.activeTexture(X.TEXTURE0),Nt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,V.flipY),Nt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Nt.pixelStorei(X.UNPACK_ALIGNMENT,V.unpackAlignment);const En=Nt.getParameter(X.UNPACK_ROW_LENGTH),Re=Nt.getParameter(X.UNPACK_IMAGE_HEIGHT),oa=Nt.getParameter(X.UNPACK_SKIP_PIXELS),se=Nt.getParameter(X.UNPACK_SKIP_ROWS),Mr=Nt.getParameter(X.UNPACK_SKIP_IMAGES);Nt.pixelStorei(X.UNPACK_ROW_LENGTH,Fe.width),Nt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Fe.height),Nt.pixelStorei(X.UNPACK_SKIP_PIXELS,Qt),Nt.pixelStorei(X.UNPACK_SKIP_ROWS,$t),Nt.pixelStorei(X.UNPACK_SKIP_IMAGES,ue);const ei=R.isDataArrayTexture||R.isData3DTexture,hi=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){const ce=te.get(R),De=te.get(V),Kn=te.get(ce.__renderTarget),We=te.get(De.__renderTarget);Nt.bindFramebuffer(X.READ_FRAMEBUFFER,Kn.__webglFramebuffer),Nt.bindFramebuffer(X.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let an=0;an<It;an++)ei&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,te.get(R).__webglTexture,rt,ue+an),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,te.get(V).__webglTexture,Rt,je+an)),X.blitFramebuffer(Qt,$t,Qt+Xt,$t+Dt,Ft,me,Ft+Xt,me+Dt,X.DEPTH_BUFFER_BIT,X.NEAREST);Nt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(rt!==0||R.isRenderTargetTexture||te.has(R)){const ce=te.get(R),De=te.get(V);Nt.bindFramebuffer(X.READ_FRAMEBUFFER,lt),Nt.bindFramebuffer(X.DRAW_FRAMEBUFFER,$);for(let Kn=0;Kn<It;Kn++)ei?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ce.__webglTexture,rt,ue+Kn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ce.__webglTexture,rt),hi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,De.__webglTexture,Rt,je+Kn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,De.__webglTexture,Rt),rt!==0?X.blitFramebuffer(Qt,$t,Qt+Xt,$t+Dt,Ft,me,Ft+Xt,me+Dt,X.COLOR_BUFFER_BIT,X.NEAREST):hi?X.copyTexSubImage3D(Wt,Rt,Ft,me,je+Kn,Qt,$t,Xt,Dt):X.copyTexSubImage2D(Wt,Rt,Ft,me,Qt,$t,Xt,Dt);Nt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else hi?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Wt,Rt,Ft,me,je,Xt,Dt,It,Te,nn,Fe.data):V.isCompressedArrayTexture?X.compressedTexSubImage3D(Wt,Rt,Ft,me,je,Fe.width,Fe.height,It,Te,Fe.data):X.texSubImage3D(Wt,Rt,Ft,me,je,Xt,Dt,It,Te,nn,Fe):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Rt,Ft,me,Xt,Dt,Te,nn,Fe.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Rt,Ft,me,Fe.width,Fe.height,Te,Fe.data):X.texSubImage2D(X.TEXTURE_2D,Rt,Ft,me,Xt,Dt,Te,nn,Fe);Nt.pixelStorei(X.UNPACK_ROW_LENGTH,En),Nt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Re),Nt.pixelStorei(X.UNPACK_SKIP_PIXELS,oa),Nt.pixelStorei(X.UNPACK_SKIP_ROWS,se),Nt.pixelStorei(X.UNPACK_SKIP_IMAGES,Mr),Rt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&X.generateMipmap(Wt),Nt.unbindTexture()},this.initRenderTarget=function(R){te.get(R).__webglFramebuffer===void 0&&re.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?re.setTextureCube(R,0):R.isData3DTexture?re.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?re.setTexture2DArray(R,0):re.setTexture2D(R,0),Nt.unbindTexture()},this.resetState=function(){W=0,G=0,nt=null,Nt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=be._getDrawingBufferColorSpace(e),i.unpackColorSpace=be._getUnpackColorSpace()}}function jR(o){let e=o>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function Yr(o,e,i,r,u,f,d){const h=Math.floor(r),p=Math.floor(u),m=Math.floor(f),S=r-h,_=u-p,v=f-m;let E=0;for(let T=0;T<2;T++)for(let D=0;D<2;D++)for(let M=0;M<2;M++){const y=((h+M)%e+e)%e,N=((p+D)%e+e)%e,F=((m+T)%e+e)%e;E+=o[(y+e*(N+e*F))*i+d]*(M?S:1-S)*(D?_:1-_)*(T?v:1-v)}return E}class $R{constructor(e){this.n=e,this.r=new Float64Array(e**3),this.d=new Float64Array(e**3),this.q=new Float64Array(e**3),this.p=new Float64Array(e**3),this.plus=Int32Array.from({length:e},(i,r)=>(r+1)%e-r),this.minus=Int32Array.from({length:e},(i,r)=>(r+e-1)%e-r)}r;d;q;p;plus;minus;get memoryBytes(){return this.r.byteLength+this.d.byteLength+this.q.byteLength+this.p.byteLength+this.plus.byteLength+this.minus.byteLength}solve(e,i,r){const{n:u,r:f,d,q:h,p,plus:m,minus:S}=this,_=u*u,v=u**3;if(!Number.isInteger(r)||r<0||r>512)throw new RangeError("Pressure cap must be an integer in [0,512]");let E=0;for(let y=0;y<v;y++)E+=e[y];E/=v;let T=0;for(let y=0;y<v;y++)f[y]=d[y]=(E-e[y])/_,p[y]=0,T+=f[y]*f[y];const D=Math.max(T*1e-12,1e-34);let M=0;for(;M<r&&T>D;){let y=0;for(let P=0;P<u;P++)for(let U=0;U<u;U++)for(let x=0;x<u;x++){const w=x+u*U+_*P,Y=6*d[w]-d[w+S[x]]-d[w+m[x]]-d[w+u*S[U]]-d[w+u*m[U]]-d[w+_*S[P]]-d[w+_*m[P]];h[w]=Y,y+=d[w]*Y}if(!(y>0)||!Number.isFinite(y))break;const N=T/y;let F=0;for(let P=0;P<v;P++)p[P]+=N*d[P],f[P]-=N*h[P],F+=f[P]*f[P];if(M++,!(F>D))break;const O=F/T;for(let P=0;P<v;P++)d[P]=f[P]+O*d[P];T=F}return i.set(p),M}}function $v(o,e){return o*e<=0?0:Math.sign(o)*Math.min(2*Math.abs(o),2*Math.abs(e),.5*Math.abs(o+e))}class tS{constructor(e){if(this.n=e,!Number.isInteger(e)||e<8||e>48)throw new RangeError("Grid size must be 8–48");const i=this.cells=e**3;this.plus=new Int32Array(3*i),this.minus=new Int32Array(3*i),this.stage=new Float64Array(4*i),this.next=new Float64Array(4*i);for(let r=0;r<i;r++){const u=r%e,f=Math.floor(r/e)%e,d=Math.floor(r/(e*e));for(let h=0;h<3;h++){const p=[u,f,d][h],m=e**h;this.plus[3*r+h]=r+(p===e-1?1-e:1)*m,this.minus[3*r+h]=r+(p===0?e-1:-1)*m}}}plus;minus;stage;next;cells;get memoryBytes(){return this.plus.byteLength+this.minus.byteLength+this.stage.byteLength+this.next.byteLength}euler(e,i,r,u,f){i.set(e);const d=this.n,h=u*d,p=u*f*d*d;for(let m=0;m<this.cells;m++)for(let S=0;S<3;S++){const _=3*m+S,v=this.plus[_],E=r[_],T=this.minus[_],D=this.plus[3*v+S];for(let M=0;M<3;M++){const y=e[4*m+M],N=e[4*v+M],F=E>=0?y+.5*$v(y-e[4*T+M],N-y):N-.5*$v(N-y,e[4*D+M]-N),O=h*E*F+p*(y-N);i[4*m+M]-=O,i[4*v+M]+=O}}}advance(e,i,r,u){if(e.length!==4*this.cells||i.length!==3*this.cells||!Number.isFinite(r)||r<=0||!Number.isFinite(u)||u<0)throw new RangeError("Invalid scalar transport");if(!i.every(Number.isFinite))throw new RangeError("Nonfinite face velocity");let f=0;for(let p=0;p<this.cells;p++){let m=0;for(let S=0;S<3;S++)m+=Math.max(0,i[3*p+S])+Math.max(0,-i[3*this.minus[3*p+S]+S]);f=Math.max(f,m)}const d=Math.max(1,Math.ceil(r*(2*this.n*f+6*u*this.n*this.n)/.9));if(d>1024)throw new RangeError("Scalar CFL exceeds substep budget");const h=r/d;for(let p=0;p<d;p++){this.euler(e,this.stage,i,h,u),this.euler(this.stage,this.next,i,h,u);for(let m=0;m<this.cells;m++)for(let S=0;S<3;S++){const _=m*4+S;e[_]=.5*(e[_]+this.next[_])}}return d}}class t3{size;density;velocity;pressure;divergence;parameters={viscosity:1e-4,diffusion:2e-5,buoyancy:.12,vorticity:.15};scratch;pigmentTransport;pigmentMode;pressureSolver;sweeps=0;time=0;before=0;after=0;constructor({size:e=24,seed:i=9472,pigmentMode:r="legacy"}={}){if(!Number.isInteger(e)||e<8||e>48)throw new RangeError("Grid size must be 8–48");this.size=e,this.pigmentMode=r,r==="conservative"&&(this.pigmentTransport=new tS(e));const u=e**3;this.density=new Float32Array(u*4),this.velocity=new Float32Array(u*3),this.pressure=new Float32Array(u),this.divergence=new Float32Array(u),this.pressureSolver=new $R(e),this.scratch=new Float32Array(u*4),this.reset(i)}index(e,i,r){const u=this.size;return(e+u)%u+u*((i+u)%u+u*((r+u)%u))}reset(e=9472){if(!Number.isFinite(e))throw new RangeError("Finite seed required");this.time=this.before=this.after=this.sweeps=0,this.divergence.fill(0),this.density.fill(0),this.velocity.fill(0),this.pressure.fill(0);const i=jR(e),r=i()*Math.PI*2,u=this.size;for(let f=0;f<u;f++)for(let d=0;d<u;d++)for(let h=0;h<u;h++){const p=this.index(h,d,f)*3,m=2*Math.PI/u;this.velocity[p]=.065*Math.sin(d*m+r)*Math.cos(f*m),this.velocity[p+1]=.045*Math.sin(f*m+r)*Math.cos(h*m),this.velocity[p+2]=.065*Math.sin(h*m+r)*Math.cos(d*m)}for(let f=0;f<3;f++)for(let d=0;d<6;d++)this.inject(.3+f*.19+(i()-.5)*.1,.6+(i()-.5)*.18,.5+(i()-.5)*.18,f,.65)}setPigmentMode(e){this.pigmentMode=e,this.pigmentTransport=e==="conservative"?this.pigmentTransport??new tS(this.size):void 0}configure(e){for(const[i,r]of Object.entries(e))if(!(i in this.parameters)||!Number.isFinite(r)||r<0||r>2)throw new RangeError("Coefficients must lie in [0,2]");Object.assign(this.parameters,e)}inject(e,i,r,u,f,d=[0,-.025,0]){if(![e,i,r,f,...d].every(Number.isFinite)||![0,1,2].includes(u)||f<0||d.length!==3)throw new RangeError("Invalid injection");const h=this.size;for(let p=0;p<h;p++)for(let m=0;m<h;m++)for(let S=0;S<h;S++){const _=(S/h-e)**2+(m/h-i)**2+(p/h-r)**2,v=Math.exp(-_/.003);if(v<1e-4)continue;const E=this.index(S,m,p);this.density[E*4+u]+=v*f;for(let T=0;T<3;T++)this.velocity[E*3+T]+=v*d[T]}this.updateAlpha()}injectMass(e,i,r,u,f,d){if(![e,i,r,f,d].every(Number.isFinite)||f<0||d<1/this.size/2||d>.25||![0,1,2].includes(u))throw new RangeError("Invalid mass source");const h=this.size,p=_=>_-Math.round(_);let m=0;for(let _=0;_<h;_++)for(let v=0;v<h;v++)for(let E=0;E<h;E++){const T=(p(E/h-e)**2+p(v/h-i)**2+p(_/h-r)**2)/(2*d*d),D=T<12.5?Math.exp(-T):0;this.scratch[4*this.index(E,v,_)]=D,m+=D}const S=f*h**3/m;for(let _=0;_<h**3;_++)this.density[_*4+u]+=this.scratch[4*_]*S;this.updateAlpha()}updateAlpha(){for(let e=0;e<this.size**3;e++)this.density[e*4+3]=this.density[e*4]+this.density[e*4+1]+this.density[e*4+2]}divergenceRms(){let e=0;const i=this.size;for(let r=0;r<i;r++)for(let u=0;u<i;u++)for(let f=0;f<i;f++){const d=this.index(f,u,r),h=this.velocity,p=i*(h[d*3]-h[this.index(f-1,u,r)*3]+h[d*3+1]-h[this.index(f,u-1,r)*3+1]+h[d*3+2]-h[this.index(f,u,r-1)*3+2]);this.divergence[d]=p,e+=p*p}return Math.sqrt(e/i**3)}project(e=32){const i=this.size;this.before=this.divergenceRms(),this.sweeps=this.pressureSolver.solve(this.divergence,this.pressure,e);for(let r=0;r<i;r++)for(let u=0;u<i;u++)for(let f=0;f<i;f++){const d=this.index(f,u,r),h=this.pressure;this.velocity[d*3]-=i*(h[this.index(f+1,u,r)]-h[d]),this.velocity[d*3+1]-=i*(h[this.index(f,u+1,r)]-h[d]),this.velocity[d*3+2]-=i*(h[this.index(f,u,r+1)]-h[d])}this.after=this.divergenceRms()}transport(e,i,r,u){const f=this.size,d=Math.min(1/6,u*r*f*f);for(let h=0;h<f;h++)for(let p=0;p<f;p++)for(let m=0;m<f;m++){const S=this.index(m,p,h),_=this.velocity,v=m-r*f*_[S*3],E=p-r*f*_[S*3+1],T=h-r*f*_[S*3+2];for(let D=0;D<i;D++){const M=Yr(e,f,i,v,E,T,D),y=Yr(e,f,i,v+1,E,T,D)+Yr(e,f,i,v-1,E,T,D)+Yr(e,f,i,v,E+1,T,D)+Yr(e,f,i,v,E-1,T,D)+Yr(e,f,i,v,E,T+1,D)+Yr(e,f,i,v,E,T-1,D);this.scratch[S*i+D]=(1-6*d)*M+d*y}}e.set(this.scratch.subarray(0,e.length))}step(e){if(!Number.isFinite(e)||e<=0||e>1/15)throw new RangeError("dt must be in (0,1/15]");const i=this.size,r=this.parameters;this.time+=e,this.transport(this.velocity,3,e,r.viscosity);for(let u=0;u<i;u++)for(let f=0;f<i;f++)for(let d=0;d<i;d++){const h=this.index(d,f,u),p=2*Math.PI/i;this.velocity[h*3]+=e*r.vorticity*.08*Math.sin(f*p+this.time)*Math.cos(u*p),this.velocity[h*3+1]-=e*r.buoyancy*this.density[h*4+3]*.08,this.velocity[h*3+2]+=e*r.vorticity*.08*Math.cos(d*p-this.time)*Math.sin(f*p)}this.project(),this.pigmentTransport?this.pigmentTransport.advance(this.density,this.velocity,e,r.diffusion):this.transport(this.density,4,e,r.diffusion),this.updateAlpha()}inspect(){let e=0,i=0;for(let r=0;r<this.size**3;r++)e+=this.density[r*4+3],i=Math.max(i,Math.hypot(this.velocity[r*3],this.velocity[r*3+1],this.velocity[r*3+2]));return{time:this.time,densityMass:e/this.size**3,maxVelocity:i,divergenceBefore:this.before,divergenceAfter:this.after,pressureIterations:this.sweeps,pigmentMode:this.pigmentMode,memoryBytes:(this.pigmentTransport?.memoryBytes??0)+this.density.byteLength+this.velocity.byteLength+this.pressure.byteLength+this.divergence.byteLength+this.pressureSolver.memoryBytes+this.scratch.byteLength}}}const e3=`
varying vec3 vPosition;
varying vec3 vEye;
void main() {
  vPosition = position;
  vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,n3=`
precision highp sampler3D;
uniform sampler3D density;
uniform float extinction;
uniform float exposure;
uniform int steps;
uniform int debugMode;
varying vec3 vPosition;
varying vec3 vEye;
vec3 samplePigment(vec3 p) {
  if (any(lessThan(p, vec3(-0.5))) || any(greaterThan(p, vec3(0.5)))) return vec3(0.0);
  return max(texture(density, p + 0.5).rgb, vec3(0.0));
}
float shadow(vec3 p) {
  vec3 lightDir = normalize(vec3(-0.5, 0.85, 0.6));
  float tau = 0.0;
  for (int j = 0; j < 6; j++) {
    vec3 c = samplePigment(p + lightDir * (float(j) + 0.5) * 0.09);
    tau += dot(c, vec3(1.0)) * extinction * 0.09;
  }
  return exp(-tau);
}
void main() {
  vec3 ray = normalize(vPosition - vEye);
  vec3 safeRay = mix(vec3(-1.0), vec3(1.0), greaterThanEqual(ray, vec3(0.0))) * max(abs(ray), vec3(1e-7));
  vec3 a = (-0.5 - vEye) / safeRay;
  vec3 b = (0.5 - vEye) / safeRay;
  vec3 nearT = min(a, b), farT = max(a, b);
  float begin = max(0.0, max(nearT.x, max(nearT.y, nearT.z)));
  float end = min(farT.x, min(farT.y, farT.z));
  if (end <= begin) discard;
  float ds = (end - begin) / float(steps);
  float transmittance = 1.0;
  vec3 color = vec3(0.0);
  for (int i = 0; i < 128; i++) {
    if (i >= steps || transmittance < 0.005) break;
    vec3 p = vEye + ray * (begin + (float(i) + 0.5) * ds);
    vec3 pigment = samplePigment(p);
    float total = dot(pigment, vec3(1.0));
    if (total < 0.0001) continue;
    vec3 albedo = (pigment.r * vec3(0.85, 0.045, 0.23)
                + pigment.g * vec3(0.82, 0.91, 0.94)
                + pigment.b * vec3(0.025, 0.55, 0.72)) / total;
    if (debugMode == 1) albedo = vec3(0.8);
    float opacity = 1.0 - exp(-total * extinction * ds);
    color += transmittance * opacity * albedo * (0.18 + 1.15 * shadow(p));
    transmittance *= 1.0 - opacity;
  }
  float alpha = 1.0 - transmittance;
  if (alpha < 0.001) discard;
  if (debugMode == 2) { color = vec3(transmittance); alpha = 1.0; }
  // Straight alpha for Three's normal blending. Single output color conversion.
  gl_FragColor = vec4(color / max(alpha, 0.001) * exposure, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class i3{constructor(e,i,r={}){if(this.renderer=e,i.density.length!==i.size**3*4)throw new Error("Expected RGBA volume grid");this.texture=new TS(i.density,i.size,i.size,i.size),this.texture.format=Hi,this.texture.type=Ai;const u=e.extensions.has("OES_texture_float_linear")?Wn:sn;this.texture.minFilter=u,this.texture.magFilter=u,this.texture.unpackAlignment=1,this.texture.needsUpdate=!0,this.material=new Sr({vertexShader:e3,fragmentShader:n3,uniforms:{density:{value:this.texture},extinction:{value:9},exposure:{value:1.2},steps:{value:64},debugMode:{value:0}},side:Yn,transparent:!0,depthWrite:!1}),this.mesh=new vr(this.geometry,this.material),this.scene.add(this.mesh),this.camera.position.set(1.1,.45,1.8),this.camera.lookAt(0,0,0),this.configure(r)}scene=new UE;camera=new Bi(38,1,.01,100);texture;material;geometry=new ho(1,1,1);mesh;disposed=!1;get object(){return this.mesh}configure(e){for(const i of["exposure","extinction","steps"]){const r=e[i];if(r!==void 0){if(!Number.isFinite(r)||r<=0)throw new RangeError(`${i} must be positive and finite`);this.material.uniforms[i].value=i==="steps"?Math.min(128,Math.max(12,Math.round(r))):r}}e.debug!==void 0&&(this.material.uniforms.debugMode.value={pigment:0,density:1,transmittance:2}[e.debug])}upload(){this.texture.needsUpdate=!0}resize(e,i){e<=0||i<=0||(this.camera.aspect=e/i,this.camera.updateProjectionMatrix())}render(){if(this.disposed||this.mesh.parent!==this.scene)return;const e=this.renderer.autoClear;try{this.renderer.autoClear=!1,this.renderer.render(this.scene,this.camera)}finally{this.renderer.autoClear=e}}dispose(){this.disposed||(this.disposed=!0,this.mesh.removeFromParent(),this.geometry.dispose(),this.material.dispose(),this.texture.dispose())}}function eS(o,e){if(o.reset(),e==="baseline")return;o.density.fill(0),o.velocity.fill(0);const i=o.size;for(let r=0;r<i;r++)for(let u=0;u<i;u++)for(let f=0;f<i;f++){const d=3*(f+i*(u+i*r)),h=2*Math.PI/i;o.velocity[d]=.145*Math.sin(u*h)*Math.cos(r*h),o.velocity[d+1]=-.19*Math.sin(f*h)*Math.cos(r*h),o.velocity[d+2]=.115*Math.sin(f*h+u*h)}if(e!=="jets")for(let r=0;r<15;r++){const u=r/14,f=1.38*Math.PI*u,d=u*(1-u)*4;o.inject(.41+.16*Math.sin(f),.76-.49*u,.49+.12*Math.cos(f),0,.47+.25*d,[0,0,0]),o.inject(.53+.16*Math.sin(f-1.8),.76-.49*u,.52+.14*Math.cos(f-1.8),2,.43+.24*d,[0,0,0]),r>=4&&r<=9&&o.inject(.49+.08*Math.sin(f-.8),.76-.49*u,.43+.07*Math.cos(f),1,.13,[0,0,0])}}function a3(o,e,i){if(e>=2)return;const r=Math.min(i,2-e),u=Math.max(.044,.5/o.size);for(const f of[0,2]){const d=e*2.3+(f===0?0:Math.PI);o.injectMass(.5+.105*Math.cos(d),.76,.5+.105*Math.sin(d),f,.004*r,u)}}function r3(o,e,i){if(o.length!==4*e**3||i.length!==4*e*e)throw new RangeError("Invalid projection buffers");const r=d=>d<=.04045?d/12.92:((d+.055)/1.055)**2.4,u=1/e,f=[8,13,21].map(d=>r(d/255));for(let d=0;d<e;d++)for(let h=0;h<e;h++){let p=1,m=0,S=0,_=0;for(let T=e-1;T>=0;T--){const D=4*(h+e*(d+e*T)),M=Math.max(0,o[D]),y=Math.max(0,o[D+1]),N=Math.max(0,o[D+2]),F=M+y+N;if(F===0)continue;const O=-Math.expm1(-10*F*u),P=p*O/F;if(m+=P*(.85*M+.82*y+.025*N),S+=P*(.045*M+.91*y+.55*N),_+=P*(.23*M+.94*y+.72*N),p*=1-O,p<.005)break}const v=4*(h+e*(e-1-d)),E=T=>255*Math.min(1,Math.max(0,T<=.0031308?12.92*T:1.055*T**(1/2.4)-.055));i[v]=E(m+p*f[0]),i[v+1]=E(S+p*f[1]),i[v+2]=E(_+p*f[2]),i[v+3]=255}}const Zr=1/30;function s3(){const o=ci.useRef(null),e=ci.useRef(null),i=ci.useRef("streams"),r=ci.useRef("conservative"),u=ci.useRef(!1),f=ci.useRef(!1),d=ci.useRef(!1),h=ci.useRef(!1),[p,m]=ci.useState(!0),[S,_]=ci.useState("Preparing volume…"),[v,E]=ci.useState(!1),[T,D]=ci.useState({ticks:0,residual:0,mass:0});return ci.useEffect(()=>{const M=o.current,y=e.current,N=new t3({size:20,pigmentMode:r.current});eS(N,i.current);let F,O,P=!1;const U=y.getContext("2d"),x=document.createElement("canvas");x.width=x.height=N.size;const w=x.getContext("2d"),Y=w?.createImageData(N.size,N.size),B=()=>{P=!0,E(!0),$=!0,_(U&&Y?"Live · CPU orthographic projection (WebGL 2 unavailable)":"Canvas unavailable on this device.")};let Z=0,st=-1,k=0,lt=0,$=!0,W=!1;try{if(new URLSearchParams(location.search).get("view")==="cpu")throw new Error("CPU projection requested");F=new JR({canvas:M,alpha:!1,antialias:!1}),F.setClearColor(527637),F.toneMapping=Dp,O=new i3(F,N,{steps:48,extinction:10,exposure:1.16}),O.camera.position.set(.48,.17,1.48),O.camera.lookAt(0,0,0),_("Live · CPU grid / WebGL volume")}catch{O?.dispose(),F?.dispose(),O=void 0,F=void 0,B()}const G=()=>{if(!P&&F&&O)F.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),F.setSize(M.clientWidth,M.clientHeight,!1),O.resize(M.clientWidth,M.clientHeight);else{const Ut=Math.min(window.devicePixelRatio||1,1.5),ie=Math.round(y.clientWidth*Ut),C=Math.round(y.clientHeight*Ut);ie>0&&C>0&&(y.width=ie,y.height=C)}$=!0},nt=new ResizeObserver(G);nt.observe(M),nt.observe(y),G();const it=Ut=>{Ut.preventDefault(),W=!0,B()},ct=()=>{F&&O&&(W=!1,P=!1,E(!1),$=!0,O.upload(),_("Live · CPU grid / WebGL volume"))};M.addEventListener("webglcontextlost",it),M.addEventListener("webglcontextrestored",ct);const At=Ut=>{if(Z=requestAnimationFrame(At),W&&!P){st=Ut;return}f.current&&(N.setPigmentMode(r.current),eS(N,i.current),lt=0,k=0,f.current=!1,$=!0),d.current&&(N.inject(.62,.72,.48,2,1.65,[.02,-.12,.025]),d.current=!1,$=!0);const ie=st<0?0:Math.min(.067,(Ut-st)*.001);for(st=Ut,k=u.current?0:Math.min(2*Zr,k+ie),h.current&&(k=Zr,h.current=!1);k>=Zr;)i.current==="jets"&&a3(N,lt*Zr,Zr),N.step(Zr),lt++,k-=Zr,$=!0;if($){if(P&&U&&w&&Y){r3(N.density,N.size,Y.data),w.putImageData(Y,0,0);const C=y.width,J=y.height,mt=Math.min(C,J)*.86;U.fillStyle="#080d15",U.fillRect(0,0,C,J),U.imageSmoothingEnabled=!0,U.imageSmoothingQuality="high",U.drawImage(x,(C-mt)/2,(J-mt)/2,mt,mt)}else F&&O&&(O.upload(),F.clear(),O.render());if($=!1,M.dataset.ticks=y.dataset.ticks=String(lt),lt%6===0||u.current){const C=N.inspect();D({ticks:lt,residual:C.divergenceAfter,mass:C.densityMass})}}};return Z=requestAnimationFrame(At),()=>{cancelAnimationFrame(Z),nt.disconnect(),M.removeEventListener("webglcontextlost",it),M.removeEventListener("webglcontextrestored",ct),O?.dispose(),F?.dispose()}},[]),Qe.jsxs("main",{children:[Qe.jsxs("header",{children:[Qe.jsx("span",{children:"MATTER ENGINE / RESEARCH LAB"}),Qe.jsx("h1",{children:"Ink in motion"}),Qe.jsx("p",{children:"Three pigments flow through a small periodic volume. Watch the streams bend and mix."})]}),Qe.jsxs("section",{children:[Qe.jsx("canvas",{"aria-label":"Live three-dimensional ink volume",hidden:v,ref:o}),Qe.jsx("canvas",{"aria-label":"Live orthographic pigment projection",hidden:!v,ref:e})]}),Qe.jsxs("nav",{"aria-label":"Simulation controls",children:[Qe.jsx("button",{onClick:()=>{u.current=p,m(!p)},children:p?"Pause":"Play"}),Qe.jsx("button",{onClick:()=>{u.current=!0,m(!1),h.current=!0},children:"Step"}),Qe.jsx("button",{onClick:()=>d.current=!0,children:"Add cyan ink"}),Qe.jsx("button",{onClick:()=>f.current=!0,children:"Reset"}),Qe.jsxs("label",{children:["Study ",Qe.jsxs("select",{defaultValue:"streams",onChange:M=>{i.current=M.target.value==="baseline"?"baseline":M.target.value==="jets"?"jets":"streams",f.current=!0},children:[Qe.jsx("option",{value:"jets",children:"Continuous ink sources"}),Qe.jsx("option",{value:"streams",children:"Curled streams"}),Qe.jsx("option",{value:"baseline",children:"Original blobs"})]})]}),Qe.jsxs("label",{children:["Transport ",Qe.jsxs("select",{defaultValue:"conservative",onChange:M=>{r.current=M.target.value==="legacy"?"legacy":"conservative",f.current=!0},children:[Qe.jsx("option",{value:"conservative",children:"Conservative"}),Qe.jsx("option",{value:"legacy",children:"Legacy"})]})]})]}),Qe.jsxs("footer",{children:[Qe.jsx("span",{role:"status",children:S}),Qe.jsxs("span",{children:["Step ",T.ticks," · divergence ",T.residual.toExponential(2)," · pigment ",T.mass.toFixed(4)]})]})]})}Ly.createRoot(document.getElementById("root")).render(Qe.jsx(s3,{}));
