(function(){const f=document.createElement("link").relList;if(f&&f.supports&&f.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))c(d);new MutationObserver(d=>{for(const h of d)if(h.type==="childList")for(const v of h.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&c(v)}).observe(document,{childList:!0,subtree:!0});function m(d){const h={};return d.integrity&&(h.integrity=d.integrity),d.referrerPolicy&&(h.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?h.credentials="include":d.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function c(d){if(d.ep)return;d.ep=!0;const h=m(d);fetch(d.href,h)}})();function ng(u){return u&&u.__esModule&&Object.prototype.hasOwnProperty.call(u,"default")?u.default:u}var Ro={exports:{}},Hn={};var Pd;function ig(){if(Pd)return Hn;Pd=1;var u=Symbol.for("react.transitional.element"),f=Symbol.for("react.fragment");function m(c,d,h){var v=null;if(h!==void 0&&(v=""+h),d.key!==void 0&&(v=""+d.key),"key"in d){h={};for(var E in d)E!=="key"&&(h[E]=d[E])}else h=d;return d=h.ref,{$$typeof:u,type:c,key:v,ref:d!==void 0?d:null,props:h}}return Hn.Fragment=f,Hn.jsx=m,Hn.jsxs=m,Hn}var em;function ug(){return em||(em=1,Ro.exports=ig()),Ro.exports}var o=ug(),Mo={exports:{}},Ln={},Do={exports:{}},Co={};var tm;function rg(){return tm||(tm=1,(function(u){function f(_,B){var F=_.length;_.push(B);e:for(;0<F;){var me=F-1>>>1,je=_[me];if(0<d(je,B))_[me]=B,_[F]=je,F=me;else break e}}function m(_){return _.length===0?null:_[0]}function c(_){if(_.length===0)return null;var B=_[0],F=_.pop();if(F!==B){_[0]=F;e:for(var me=0,je=_.length,x=je>>>1;me<x;){var D=2*(me+1)-1,L=_[D],k=D+1,I=_[k];if(0>d(L,F))k<je&&0>d(I,L)?(_[me]=I,_[k]=F,me=k):(_[me]=L,_[D]=F,me=D);else if(k<je&&0>d(I,F))_[me]=I,_[k]=F,me=k;else break e}}return B}function d(_,B){var F=_.sortIndex-B.sortIndex;return F!==0?F:_.id-B.id}if(u.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;u.unstable_now=function(){return h.now()}}else{var v=Date,E=v.now();u.unstable_now=function(){return v.now()-E}}var S=[],p=[],N=1,y=null,U=3,H=!1,Y=!1,X=!1,q=!1,K=typeof setTimeout=="function"?setTimeout:null,te=typeof clearTimeout=="function"?clearTimeout:null,W=typeof setImmediate<"u"?setImmediate:null;function Se(_){for(var B=m(p);B!==null;){if(B.callback===null)c(p);else if(B.startTime<=_)c(p),B.sortIndex=B.expirationTime,f(S,B);else break;B=m(p)}}function xe(_){if(X=!1,Se(_),!Y)if(m(S)!==null)Y=!0,ce||(ce=!0,G());else{var B=m(p);B!==null&&se(xe,B.startTime-_)}}var ce=!1,P=-1,ne=5,Ne=-1;function Ke(){return q?!0:!(u.unstable_now()-Ne<ne)}function Z(){if(q=!1,ce){var _=u.unstable_now();Ne=_;var B=!0;try{e:{Y=!1,X&&(X=!1,te(P),P=-1),H=!0;var F=U;try{t:{for(Se(_),y=m(S);y!==null&&!(y.expirationTime>_&&Ke());){var me=y.callback;if(typeof me=="function"){y.callback=null,U=y.priorityLevel;var je=me(y.expirationTime<=_);if(_=u.unstable_now(),typeof je=="function"){y.callback=je,Se(_),B=!0;break t}y===m(S)&&c(S),Se(_)}else c(S);y=m(S)}if(y!==null)B=!0;else{var x=m(p);x!==null&&se(xe,x.startTime-_),B=!1}}break e}finally{y=null,U=F,H=!1}B=void 0}}finally{B?G():ce=!1}}}var G;if(typeof W=="function")G=function(){W(Z)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,J=re.port2;re.port1.onmessage=Z,G=function(){J.postMessage(null)}}else G=function(){K(Z,0)};function se(_,B){P=K(function(){_(u.unstable_now())},B)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(_){_.callback=null},u.unstable_forceFrameRate=function(_){0>_||125<_?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ne=0<_?Math.floor(1e3/_):5},u.unstable_getCurrentPriorityLevel=function(){return U},u.unstable_next=function(_){switch(U){case 1:case 2:case 3:var B=3;break;default:B=U}var F=U;U=B;try{return _()}finally{U=F}},u.unstable_requestPaint=function(){q=!0},u.unstable_runWithPriority=function(_,B){switch(_){case 1:case 2:case 3:case 4:case 5:break;default:_=3}var F=U;U=_;try{return B()}finally{U=F}},u.unstable_scheduleCallback=function(_,B,F){var me=u.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?me+F:me):F=me,_){case 1:var je=-1;break;case 2:je=250;break;case 5:je=1073741823;break;case 4:je=1e4;break;default:je=5e3}return je=F+je,_={id:N++,callback:B,priorityLevel:_,startTime:F,expirationTime:je,sortIndex:-1},F>me?(_.sortIndex=F,f(p,_),m(S)===null&&_===m(p)&&(X?(te(P),P=-1):X=!0,se(xe,F-me))):(_.sortIndex=je,f(S,_),Y||H||(Y=!0,ce||(ce=!0,G()))),_},u.unstable_shouldYield=Ke,u.unstable_wrapCallback=function(_){var B=U;return function(){var F=U;U=B;try{return _.apply(this,arguments)}finally{U=F}}}})(Co)),Co}var am;function og(){return am||(am=1,Do.exports=rg()),Do.exports}var Uo={exports:{}},ie={};var lm;function cg(){if(lm)return ie;lm=1;var u=Symbol.for("react.transitional.element"),f=Symbol.for("react.portal"),m=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),h=Symbol.for("react.consumer"),v=Symbol.for("react.context"),E=Symbol.for("react.forward_ref"),S=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),y=Symbol.for("react.activity"),U=Symbol.iterator;function H(x){return x===null||typeof x!="object"?null:(x=U&&x[U]||x["@@iterator"],typeof x=="function"?x:null)}var Y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},X=Object.assign,q={};function K(x,D,L){this.props=x,this.context=D,this.refs=q,this.updater=L||Y}K.prototype.isReactComponent={},K.prototype.setState=function(x,D){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,D,"setState")},K.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function te(){}te.prototype=K.prototype;function W(x,D,L){this.props=x,this.context=D,this.refs=q,this.updater=L||Y}var Se=W.prototype=new te;Se.constructor=W,X(Se,K.prototype),Se.isPureReactComponent=!0;var xe=Array.isArray;function ce(){}var P={H:null,A:null,T:null,S:null},ne=Object.prototype.hasOwnProperty;function Ne(x,D,L){var k=L.ref;return{$$typeof:u,type:x,key:D,ref:k!==void 0?k:null,props:L}}function Ke(x,D){return Ne(x.type,D,x.props)}function Z(x){return typeof x=="object"&&x!==null&&x.$$typeof===u}function G(x){var D={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(L){return D[L]})}var re=/\/+/g;function J(x,D){return typeof x=="object"&&x!==null&&x.key!=null?G(""+x.key):D.toString(36)}function se(x){switch(x.status){case"fulfilled":return x.value;case"rejected":throw x.reason;default:switch(typeof x.status=="string"?x.then(ce,ce):(x.status="pending",x.then(function(D){x.status==="pending"&&(x.status="fulfilled",x.value=D)},function(D){x.status==="pending"&&(x.status="rejected",x.reason=D)})),x.status){case"fulfilled":return x.value;case"rejected":throw x.reason}}throw x}function _(x,D,L,k,I){var ae=typeof x;(ae==="undefined"||ae==="boolean")&&(x=null);var le=!1;if(x===null)le=!0;else switch(ae){case"bigint":case"string":case"number":le=!0;break;case"object":switch(x.$$typeof){case u:case f:le=!0;break;case N:return le=x._init,_(le(x._payload),D,L,k,I)}}if(le)return I=I(x),le=k===""?"."+J(x,0):k,xe(I)?(L="",le!=null&&(L=le.replace(re,"$&/")+"/"),_(I,D,L,"",function(it){return it})):I!=null&&(Z(I)&&(I=Ke(I,L+(I.key==null||x&&x.key===I.key?"":(""+I.key).replace(re,"$&/")+"/")+le)),D.push(I)),1;le=0;var ve=k===""?".":k+":";if(xe(x))for(var ye=0;ye<x.length;ye++)k=x[ye],ae=ve+J(k,ye),le+=_(k,D,L,ae,I);else if(ye=H(x),typeof ye=="function")for(x=ye.call(x),ye=0;!(k=x.next()).done;)k=k.value,ae=ve+J(k,ye++),le+=_(k,D,L,ae,I);else if(ae==="object"){if(typeof x.then=="function")return _(se(x),D,L,k,I);throw D=String(x),Error("Objects are not valid as a React child (found: "+(D==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":D)+"). If you meant to render a collection of children, use an array instead.")}return le}function B(x,D,L){if(x==null)return x;var k=[],I=0;return _(x,k,"","",function(ae){return D.call(L,ae,I++)}),k}function F(x){if(x._status===-1){var D=x._result;D=D(),D.then(function(L){(x._status===0||x._status===-1)&&(x._status=1,x._result=L)},function(L){(x._status===0||x._status===-1)&&(x._status=2,x._result=L)}),x._status===-1&&(x._status=0,x._result=D)}if(x._status===1)return x._result.default;throw x._result}var me=typeof reportError=="function"?reportError:function(x){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var D=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof x=="object"&&x!==null&&typeof x.message=="string"?String(x.message):String(x),error:x});if(!window.dispatchEvent(D))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",x);return}console.error(x)},je={map:B,forEach:function(x,D,L){B(x,function(){D.apply(this,arguments)},L)},count:function(x){var D=0;return B(x,function(){D++}),D},toArray:function(x){return B(x,function(D){return D})||[]},only:function(x){if(!Z(x))throw Error("React.Children.only expected to receive a single React element child.");return x}};return ie.Activity=y,ie.Children=je,ie.Component=K,ie.Fragment=m,ie.Profiler=d,ie.PureComponent=W,ie.StrictMode=c,ie.Suspense=S,ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,ie.__COMPILER_RUNTIME={__proto__:null,c:function(x){return P.H.useMemoCache(x)}},ie.cache=function(x){return function(){return x.apply(null,arguments)}},ie.cacheSignal=function(){return null},ie.cloneElement=function(x,D,L){if(x==null)throw Error("The argument must be a React element, but you passed "+x+".");var k=X({},x.props),I=x.key;if(D!=null)for(ae in D.key!==void 0&&(I=""+D.key),D)!ne.call(D,ae)||ae==="key"||ae==="__self"||ae==="__source"||ae==="ref"&&D.ref===void 0||(k[ae]=D[ae]);var ae=arguments.length-2;if(ae===1)k.children=L;else if(1<ae){for(var le=Array(ae),ve=0;ve<ae;ve++)le[ve]=arguments[ve+2];k.children=le}return Ne(x.type,I,k)},ie.createContext=function(x){return x={$$typeof:v,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null},x.Provider=x,x.Consumer={$$typeof:h,_context:x},x},ie.createElement=function(x,D,L){var k,I={},ae=null;if(D!=null)for(k in D.key!==void 0&&(ae=""+D.key),D)ne.call(D,k)&&k!=="key"&&k!=="__self"&&k!=="__source"&&(I[k]=D[k]);var le=arguments.length-2;if(le===1)I.children=L;else if(1<le){for(var ve=Array(le),ye=0;ye<le;ye++)ve[ye]=arguments[ye+2];I.children=ve}if(x&&x.defaultProps)for(k in le=x.defaultProps,le)I[k]===void 0&&(I[k]=le[k]);return Ne(x,ae,I)},ie.createRef=function(){return{current:null}},ie.forwardRef=function(x){return{$$typeof:E,render:x}},ie.isValidElement=Z,ie.lazy=function(x){return{$$typeof:N,_payload:{_status:-1,_result:x},_init:F}},ie.memo=function(x,D){return{$$typeof:p,type:x,compare:D===void 0?null:D}},ie.startTransition=function(x){var D=P.T,L={};P.T=L;try{var k=x(),I=P.S;I!==null&&I(L,k),typeof k=="object"&&k!==null&&typeof k.then=="function"&&k.then(ce,me)}catch(ae){me(ae)}finally{D!==null&&L.types!==null&&(D.types=L.types),P.T=D}},ie.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},ie.use=function(x){return P.H.use(x)},ie.useActionState=function(x,D,L){return P.H.useActionState(x,D,L)},ie.useCallback=function(x,D){return P.H.useCallback(x,D)},ie.useContext=function(x){return P.H.useContext(x)},ie.useDebugValue=function(){},ie.useDeferredValue=function(x,D){return P.H.useDeferredValue(x,D)},ie.useEffect=function(x,D){return P.H.useEffect(x,D)},ie.useEffectEvent=function(x){return P.H.useEffectEvent(x)},ie.useId=function(){return P.H.useId()},ie.useImperativeHandle=function(x,D,L){return P.H.useImperativeHandle(x,D,L)},ie.useInsertionEffect=function(x,D){return P.H.useInsertionEffect(x,D)},ie.useLayoutEffect=function(x,D){return P.H.useLayoutEffect(x,D)},ie.useMemo=function(x,D){return P.H.useMemo(x,D)},ie.useOptimistic=function(x,D){return P.H.useOptimistic(x,D)},ie.useReducer=function(x,D,L){return P.H.useReducer(x,D,L)},ie.useRef=function(x){return P.H.useRef(x)},ie.useState=function(x){return P.H.useState(x)},ie.useSyncExternalStore=function(x,D,L){return P.H.useSyncExternalStore(x,D,L)},ie.useTransition=function(){return P.H.useTransition()},ie.version="19.2.5",ie}var nm;function ko(){return nm||(nm=1,Uo.exports=cg()),Uo.exports}var qo={exports:{}},lt={};var im;function sg(){if(im)return lt;im=1;var u=ko();function f(S){var p="https://react.dev/errors/"+S;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var N=2;N<arguments.length;N++)p+="&args[]="+encodeURIComponent(arguments[N])}return"Minified React error #"+S+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m(){}var c={d:{f:m,r:function(){throw Error(f(522))},D:m,C:m,L:m,m,X:m,S:m,M:m},p:0,findDOMNode:null},d=Symbol.for("react.portal");function h(S,p,N){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:d,key:y==null?null:""+y,children:S,containerInfo:p,implementation:N}}var v=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function E(S,p){if(S==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,lt.createPortal=function(S,p){var N=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(f(299));return h(S,p,null,N)},lt.flushSync=function(S){var p=v.T,N=c.p;try{if(v.T=null,c.p=2,S)return S()}finally{v.T=p,c.p=N,c.d.f()}},lt.preconnect=function(S,p){typeof S=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,c.d.C(S,p))},lt.prefetchDNS=function(S){typeof S=="string"&&c.d.D(S)},lt.preinit=function(S,p){if(typeof S=="string"&&p&&typeof p.as=="string"){var N=p.as,y=E(N,p.crossOrigin),U=typeof p.integrity=="string"?p.integrity:void 0,H=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;N==="style"?c.d.S(S,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:y,integrity:U,fetchPriority:H}):N==="script"&&c.d.X(S,{crossOrigin:y,integrity:U,fetchPriority:H,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},lt.preinitModule=function(S,p){if(typeof S=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var N=E(p.as,p.crossOrigin);c.d.M(S,{crossOrigin:N,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&c.d.M(S)},lt.preload=function(S,p){if(typeof S=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var N=p.as,y=E(N,p.crossOrigin);c.d.L(S,N,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},lt.preloadModule=function(S,p){if(typeof S=="string")if(p){var N=E(p.as,p.crossOrigin);c.d.m(S,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:N,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else c.d.m(S)},lt.requestFormReset=function(S){c.d.r(S)},lt.unstable_batchedUpdates=function(S,p){return S(p)},lt.useFormState=function(S,p,N){return v.H.useFormState(S,p,N)},lt.useFormStatus=function(){return v.H.useHostTransitionStatus()},lt.version="19.2.5",lt}var um;function fg(){if(um)return qo.exports;um=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(f){console.error(f)}}return u(),qo.exports=sg(),qo.exports}var rm;function dg(){if(rm)return Ln;rm=1;var u=og(),f=ko(),m=fg();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function h(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function v(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function E(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function S(e){if(h(e)!==e)throw Error(c(188))}function p(e){var t=e.alternate;if(!t){if(t=h(e),t===null)throw Error(c(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return S(n),e;if(i===l)return S(n),t;i=i.sibling}throw Error(c(188))}if(a.return!==l.return)a=n,l=i;else{for(var r=!1,s=n.child;s;){if(s===a){r=!0,a=n,l=i;break}if(s===l){r=!0,l=n,a=i;break}s=s.sibling}if(!r){for(s=i.child;s;){if(s===a){r=!0,a=i,l=n;break}if(s===l){r=!0,l=i,a=n;break}s=s.sibling}if(!r)throw Error(c(189))}}if(a.alternate!==l)throw Error(c(190))}if(a.tag!==3)throw Error(c(188));return a.stateNode.current===a?e:t}function N(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=N(e),t!==null)return t;e=e.sibling}return null}var y=Object.assign,U=Symbol.for("react.element"),H=Symbol.for("react.transitional.element"),Y=Symbol.for("react.portal"),X=Symbol.for("react.fragment"),q=Symbol.for("react.strict_mode"),K=Symbol.for("react.profiler"),te=Symbol.for("react.consumer"),W=Symbol.for("react.context"),Se=Symbol.for("react.forward_ref"),xe=Symbol.for("react.suspense"),ce=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),ne=Symbol.for("react.lazy"),Ne=Symbol.for("react.activity"),Ke=Symbol.for("react.memo_cache_sentinel"),Z=Symbol.iterator;function G(e){return e===null||typeof e!="object"?null:(e=Z&&e[Z]||e["@@iterator"],typeof e=="function"?e:null)}var re=Symbol.for("react.client.reference");function J(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===re?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case X:return"Fragment";case K:return"Profiler";case q:return"StrictMode";case xe:return"Suspense";case ce:return"SuspenseList";case Ne:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Y:return"Portal";case W:return e.displayName||"Context";case te:return(e._context.displayName||"Context")+".Consumer";case Se:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case P:return t=e.displayName||null,t!==null?t:J(e.type)||"Memo";case ne:t=e._payload,e=e._init;try{return J(e(t))}catch{}}return null}var se=Array.isArray,_=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B=m.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F={pending:!1,data:null,method:null,action:null},me=[],je=-1;function x(e){return{current:e}}function D(e){0>je||(e.current=me[je],me[je]=null,je--)}function L(e,t){je++,me[je]=e.current,e.current=t}var k=x(null),I=x(null),ae=x(null),le=x(null);function ve(e,t){switch(L(ae,t),L(I,e),L(k,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?jd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=jd(t),e=Ed(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}D(k),L(k,e)}function ye(){D(k),D(I),D(ae)}function it(e){e.memoizedState!==null&&L(le,e);var t=k.current,a=Ed(t,e.type);t!==a&&(L(I,e),L(k,a))}function mt(e){I.current===e&&(D(k),D(I)),le.current===e&&(D(le),Dn._currentValue=F)}var ht,Ce;function he(e){if(ht===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);ht=t&&t[1]||"",Ce=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ht+e+Ce}var Fe=!1;function At(e,t){if(!e||Fe)return"";Fe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var C=function(){throw Error()};if(Object.defineProperty(C.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(C,[])}catch(O){var T=O}Reflect.construct(e,[],C)}else{try{C.call()}catch(O){T=O}e.call(C.prototype)}}else{try{throw Error()}catch(O){T=O}(C=e())&&typeof C.catch=="function"&&C.catch(function(){})}}catch(O){if(O&&T&&typeof O.stack=="string")return[O.stack,T.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),r=i[0],s=i[1];if(r&&s){var g=r.split(`
`),w=s.split(`
`);for(n=l=0;l<g.length&&!g[l].includes("DetermineComponentFrameRoot");)l++;for(;n<w.length&&!w[n].includes("DetermineComponentFrameRoot");)n++;if(l===g.length||n===w.length)for(l=g.length-1,n=w.length-1;1<=l&&0<=n&&g[l]!==w[n];)n--;for(;1<=l&&0<=n;l--,n--)if(g[l]!==w[n]){if(l!==1||n!==1)do if(l--,n--,0>n||g[l]!==w[n]){var R=`
`+g[l].replace(" at new "," at ");return e.displayName&&R.includes("<anonymous>")&&(R=R.replace("<anonymous>",e.displayName)),R}while(1<=l&&0<=n);break}}}finally{Fe=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?he(a):""}function kn(e,t){switch(e.tag){case 26:case 27:case 5:return he(e.type);case 16:return he("Lazy");case 13:return e.child!==t&&t!==null?he("Suspense Fallback"):he("Suspense");case 19:return he("SuspenseList");case 0:case 15:return At(e.type,!1);case 11:return At(e.type.render,!1);case 1:return At(e.type,!0);case 31:return he("Activity");default:return""}}function Io(e){try{var t="",a=null;do t+=kn(e,a),a=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var pu=Object.prototype.hasOwnProperty,gu=u.unstable_scheduleCallback,vu=u.unstable_cancelCallback,qm=u.unstable_shouldYield,Hm=u.unstable_requestPaint,pt=u.unstable_now,Lm=u.unstable_getCurrentPriorityLevel,Po=u.unstable_ImmediatePriority,ec=u.unstable_UserBlockingPriority,Qn=u.unstable_NormalPriority,Bm=u.unstable_LowPriority,tc=u.unstable_IdlePriority,Ym=u.log,Gm=u.unstable_setDisableYieldValue,Ql=null,gt=null;function ha(e){if(typeof Ym=="function"&&Gm(e),gt&&typeof gt.setStrictMode=="function")try{gt.setStrictMode(Ql,e)}catch{}}var vt=Math.clz32?Math.clz32:Qm,Xm=Math.log,km=Math.LN2;function Qm(e){return e>>>=0,e===0?32:31-(Xm(e)/km|0)|0}var Zn=256,Vn=262144,Kn=4194304;function Ba(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Jn(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,i=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var s=l&134217727;return s!==0?(l=s&~i,l!==0?n=Ba(l):(r&=s,r!==0?n=Ba(r):a||(a=s&~e,a!==0&&(n=Ba(a))))):(s=l&~i,s!==0?n=Ba(s):r!==0?n=Ba(r):a||(a=l&~e,a!==0&&(n=Ba(a)))),n===0?0:t!==0&&t!==n&&(t&i)===0&&(i=n&-n,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:n}function Zl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Zm(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ac(){var e=Kn;return Kn<<=1,(Kn&62914560)===0&&(Kn=4194304),e}function yu(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Vl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Vm(e,t,a,l,n,i){var r=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var s=e.entanglements,g=e.expirationTimes,w=e.hiddenUpdates;for(a=r&~a;0<a;){var R=31-vt(a),C=1<<R;s[R]=0,g[R]=-1;var T=w[R];if(T!==null)for(w[R]=null,R=0;R<T.length;R++){var O=T[R];O!==null&&(O.lane&=-536870913)}a&=~C}l!==0&&lc(e,l,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(r&~t))}function lc(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-vt(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&261930}function nc(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-vt(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function ic(e,t){var a=t&-t;return a=(a&42)!==0?1:bu(a),(a&(e.suspendedLanes|t))!==0?0:a}function bu(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function xu(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function uc(){var e=B.p;return e!==0?e:(e=window.event,e===void 0?32:Vd(e.type))}function rc(e,t){var a=B.p;try{return B.p=e,t()}finally{B.p=a}}var pa=Math.random().toString(36).slice(2),Ie="__reactFiber$"+pa,ut="__reactProps$"+pa,nl="__reactContainer$"+pa,Su="__reactEvents$"+pa,Km="__reactListeners$"+pa,Jm="__reactHandles$"+pa,oc="__reactResources$"+pa,Kl="__reactMarker$"+pa;function ju(e){delete e[Ie],delete e[ut],delete e[Su],delete e[Km],delete e[Jm]}function il(e){var t=e[Ie];if(t)return t;for(var a=e.parentNode;a;){if(t=a[nl]||a[Ie]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=_d(e);e!==null;){if(a=e[Ie])return a;e=_d(e)}return t}e=a,a=e.parentNode}return null}function ul(e){if(e=e[Ie]||e[nl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Jl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function rl(e){var t=e[oc];return t||(t=e[oc]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function $e(e){e[Kl]=!0}var cc=new Set,sc={};function Ya(e,t){ol(e,t),ol(e+"Capture",t)}function ol(e,t){for(sc[e]=t,e=0;e<t.length;e++)cc.add(t[e])}var Fm=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),fc={},dc={};function $m(e){return pu.call(dc,e)?!0:pu.call(fc,e)?!1:Fm.test(e)?dc[e]=!0:(fc[e]=!0,!1)}function Fn(e,t,a){if($m(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function $n(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Ft(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+l)}}function Nt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function mc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Wm(e,t,a){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,i=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(r){a=""+r,i.call(this,r)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Eu(e){if(!e._valueTracker){var t=mc(e)?"checked":"value";e._valueTracker=Wm(e,t,""+e[t])}}function hc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=mc(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}function Wn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Im=/[\n"\\]/g;function Ot(e){return e.replace(Im,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function zu(e,t,a,l,n,i,r,s){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Nt(t)):e.value!==""+Nt(t)&&(e.value=""+Nt(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?wu(e,r,Nt(t)):a!=null?wu(e,r,Nt(a)):l!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+Nt(s):e.removeAttribute("name")}function pc(e,t,a,l,n,i,r,s){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Eu(e);return}a=a!=null?""+Nt(a):"",t=t!=null?""+Nt(t):a,s||t===e.value||(e.value=t),e.defaultValue=t}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=s?e.checked:!!l,e.defaultChecked=!!l,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Eu(e)}function wu(e,t,a){t==="number"&&Wn(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function cl(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+Nt(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function gc(e,t,a){if(t!=null&&(t=""+Nt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Nt(a):""}function vc(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(c(92));if(se(l)){if(1<l.length)throw Error(c(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=Nt(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l),Eu(e)}function sl(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Pm=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function yc(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||Pm.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function bc(e,t,a){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&yc(e,n,l)}else for(var i in t)t.hasOwnProperty(i)&&yc(e,i,t[i])}function Tu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var eh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),th=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function In(e){return th.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function $t(){}var Au=null;function Nu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fl=null,dl=null;function xc(e){var t=ul(e);if(t&&(e=t.stateNode)){var a=e[ut]||null;e:switch(e=t.stateNode,t.type){case"input":if(zu(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ot(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[ut]||null;if(!n)throw Error(c(90));zu(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&hc(l)}break e;case"textarea":gc(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&cl(e,!!a.multiple,t,!1)}}}var Ou=!1;function Sc(e,t,a){if(Ou)return e(t,a);Ou=!0;try{var l=e(t);return l}finally{if(Ou=!1,(fl!==null||dl!==null)&&(Bi(),fl&&(t=fl,e=dl,dl=fl=null,xc(t),e)))for(t=0;t<e.length;t++)xc(e[t])}}function Fl(e,t){var a=e.stateNode;if(a===null)return null;var l=a[ut]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(c(231,t,typeof a));return a}var Wt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_u=!1;if(Wt)try{var $l={};Object.defineProperty($l,"passive",{get:function(){_u=!0}}),window.addEventListener("test",$l,$l),window.removeEventListener("test",$l,$l)}catch{_u=!1}var ga=null,Ru=null,Pn=null;function jc(){if(Pn)return Pn;var e,t=Ru,a=t.length,l,n="value"in ga?ga.value:ga.textContent,i=n.length;for(e=0;e<a&&t[e]===n[e];e++);var r=a-e;for(l=1;l<=r&&t[a-l]===n[i-l];l++);return Pn=n.slice(e,1<l?1-l:void 0)}function ei(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ti(){return!0}function Ec(){return!1}function rt(e){function t(a,l,n,i,r){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=r,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(a=e[s],this[s]=a?a(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ti:Ec,this.isPropagationStopped=Ec,this}return y(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ti)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ti)},persist:function(){},isPersistent:ti}),t}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ai=rt(Ga),Wl=y({},Ga,{view:0,detail:0}),ah=rt(Wl),Mu,Du,Il,li=y({},Wl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Uu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Il&&(Il&&e.type==="mousemove"?(Mu=e.screenX-Il.screenX,Du=e.screenY-Il.screenY):Du=Mu=0,Il=e),Mu)},movementY:function(e){return"movementY"in e?e.movementY:Du}}),zc=rt(li),lh=y({},li,{dataTransfer:0}),nh=rt(lh),ih=y({},Wl,{relatedTarget:0}),Cu=rt(ih),uh=y({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),rh=rt(uh),oh=y({},Ga,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ch=rt(oh),sh=y({},Ga,{data:0}),wc=rt(sh),fh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=mh[e])?!!t[e]:!1}function Uu(){return hh}var ph=y({},Wl,{key:function(e){if(e.key){var t=fh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ei(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?dh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Uu,charCode:function(e){return e.type==="keypress"?ei(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ei(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),gh=rt(ph),vh=y({},li,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Tc=rt(vh),yh=y({},Wl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Uu}),bh=rt(yh),xh=y({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),Sh=rt(xh),jh=y({},li,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Eh=rt(jh),zh=y({},Ga,{newState:0,oldState:0}),wh=rt(zh),Th=[9,13,27,32],qu=Wt&&"CompositionEvent"in window,Pl=null;Wt&&"documentMode"in document&&(Pl=document.documentMode);var Ah=Wt&&"TextEvent"in window&&!Pl,Ac=Wt&&(!qu||Pl&&8<Pl&&11>=Pl),Nc=" ",Oc=!1;function _c(e,t){switch(e){case"keyup":return Th.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ml=!1;function Nh(e,t){switch(e){case"compositionend":return Rc(t);case"keypress":return t.which!==32?null:(Oc=!0,Nc);case"textInput":return e=t.data,e===Nc&&Oc?null:e;default:return null}}function Oh(e,t){if(ml)return e==="compositionend"||!qu&&_c(e,t)?(e=jc(),Pn=Ru=ga=null,ml=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ac&&t.locale!=="ko"?null:t.data;default:return null}}var _h={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!_h[e.type]:t==="textarea"}function Dc(e,t,a,l){fl?dl?dl.push(l):dl=[l]:fl=l,t=Vi(t,"onChange"),0<t.length&&(a=new ai("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var en=null,tn=null;function Rh(e){gd(e,0)}function ni(e){var t=Jl(e);if(hc(t))return e}function Cc(e,t){if(e==="change")return t}var Uc=!1;if(Wt){var Hu;if(Wt){var Lu="oninput"in document;if(!Lu){var qc=document.createElement("div");qc.setAttribute("oninput","return;"),Lu=typeof qc.oninput=="function"}Hu=Lu}else Hu=!1;Uc=Hu&&(!document.documentMode||9<document.documentMode)}function Hc(){en&&(en.detachEvent("onpropertychange",Lc),tn=en=null)}function Lc(e){if(e.propertyName==="value"&&ni(tn)){var t=[];Dc(t,tn,e,Nu(e)),Sc(Rh,t)}}function Mh(e,t,a){e==="focusin"?(Hc(),en=t,tn=a,en.attachEvent("onpropertychange",Lc)):e==="focusout"&&Hc()}function Dh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ni(tn)}function Ch(e,t){if(e==="click")return ni(t)}function Uh(e,t){if(e==="input"||e==="change")return ni(t)}function qh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var yt=typeof Object.is=="function"?Object.is:qh;function an(e,t){if(yt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!pu.call(t,n)||!yt(e[n],t[n]))return!1}return!0}function Bc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Yc(e,t){var a=Bc(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Bc(a)}}function Gc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Gc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Xc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Wn(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Wn(e.document)}return t}function Bu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Hh=Wt&&"documentMode"in document&&11>=document.documentMode,hl=null,Yu=null,ln=null,Gu=!1;function kc(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Gu||hl==null||hl!==Wn(l)||(l=hl,"selectionStart"in l&&Bu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),ln&&an(ln,l)||(ln=l,l=Vi(Yu,"onSelect"),0<l.length&&(t=new ai("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=hl)))}function Xa(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var pl={animationend:Xa("Animation","AnimationEnd"),animationiteration:Xa("Animation","AnimationIteration"),animationstart:Xa("Animation","AnimationStart"),transitionrun:Xa("Transition","TransitionRun"),transitionstart:Xa("Transition","TransitionStart"),transitioncancel:Xa("Transition","TransitionCancel"),transitionend:Xa("Transition","TransitionEnd")},Xu={},Qc={};Wt&&(Qc=document.createElement("div").style,"AnimationEvent"in window||(delete pl.animationend.animation,delete pl.animationiteration.animation,delete pl.animationstart.animation),"TransitionEvent"in window||delete pl.transitionend.transition);function ka(e){if(Xu[e])return Xu[e];if(!pl[e])return e;var t=pl[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Qc)return Xu[e]=t[a];return e}var Zc=ka("animationend"),Vc=ka("animationiteration"),Kc=ka("animationstart"),Lh=ka("transitionrun"),Bh=ka("transitionstart"),Yh=ka("transitioncancel"),Jc=ka("transitionend"),Fc=new Map,ku="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ku.push("scrollEnd");function Bt(e,t){Fc.set(e,t),Ya(t,[e])}var ii=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},_t=[],gl=0,Qu=0;function ui(){for(var e=gl,t=Qu=gl=0;t<e;){var a=_t[t];_t[t++]=null;var l=_t[t];_t[t++]=null;var n=_t[t];_t[t++]=null;var i=_t[t];if(_t[t++]=null,l!==null&&n!==null){var r=l.pending;r===null?n.next=n:(n.next=r.next,r.next=n),l.pending=n}i!==0&&$c(a,n,i)}}function ri(e,t,a,l){_t[gl++]=e,_t[gl++]=t,_t[gl++]=a,_t[gl++]=l,Qu|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Zu(e,t,a,l){return ri(e,t,a,l),oi(e)}function Qa(e,t){return ri(e,null,null,t),oi(e)}function $c(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,i=e.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&t!==null&&(n=31-vt(a),e=i.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),i):null}function oi(e){if(50<Tn)throw Tn=0,eo=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var vl={};function Gh(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function bt(e,t,a,l){return new Gh(e,t,a,l)}function Vu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function It(e,t){var a=e.alternate;return a===null?(a=bt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Wc(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ci(e,t,a,l,n,i){var r=0;if(l=e,typeof e=="function")Vu(e)&&(r=1);else if(typeof e=="string")r=Vp(e,a,k.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Ne:return e=bt(31,a,t,n),e.elementType=Ne,e.lanes=i,e;case X:return Za(a.children,n,i,t);case q:r=8,n|=24;break;case K:return e=bt(12,a,t,n|2),e.elementType=K,e.lanes=i,e;case xe:return e=bt(13,a,t,n),e.elementType=xe,e.lanes=i,e;case ce:return e=bt(19,a,t,n),e.elementType=ce,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case W:r=10;break e;case te:r=9;break e;case Se:r=11;break e;case P:r=14;break e;case ne:r=16,l=null;break e}r=29,a=Error(c(130,e===null?"null":typeof e,"")),l=null}return t=bt(r,a,t,n),t.elementType=e,t.type=l,t.lanes=i,t}function Za(e,t,a,l){return e=bt(7,e,l,t),e.lanes=a,e}function Ku(e,t,a){return e=bt(6,e,null,t),e.lanes=a,e}function Ic(e){var t=bt(18,null,null,0);return t.stateNode=e,t}function Ju(e,t,a){return t=bt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Pc=new WeakMap;function Rt(e,t){if(typeof e=="object"&&e!==null){var a=Pc.get(e);return a!==void 0?a:(t={value:e,source:t,stack:Io(t)},Pc.set(e,t),t)}return{value:e,source:t,stack:Io(t)}}var yl=[],bl=0,si=null,nn=0,Mt=[],Dt=0,va=null,kt=1,Qt="";function Pt(e,t){yl[bl++]=nn,yl[bl++]=si,si=e,nn=t}function es(e,t,a){Mt[Dt++]=kt,Mt[Dt++]=Qt,Mt[Dt++]=va,va=e;var l=kt;e=Qt;var n=32-vt(l)-1;l&=~(1<<n),a+=1;var i=32-vt(t)+n;if(30<i){var r=n-n%5;i=(l&(1<<r)-1).toString(32),l>>=r,n-=r,kt=1<<32-vt(t)+n|a<<n|l,Qt=i+e}else kt=1<<i|a<<n|l,Qt=e}function Fu(e){e.return!==null&&(Pt(e,1),es(e,1,0))}function $u(e){for(;e===si;)si=yl[--bl],yl[bl]=null,nn=yl[--bl],yl[bl]=null;for(;e===va;)va=Mt[--Dt],Mt[Dt]=null,Qt=Mt[--Dt],Mt[Dt]=null,kt=Mt[--Dt],Mt[Dt]=null}function ts(e,t){Mt[Dt++]=kt,Mt[Dt++]=Qt,Mt[Dt++]=va,kt=t.id,Qt=t.overflow,va=e}var Pe=null,Ue=null,be=!1,ya=null,Ct=!1,Wu=Error(c(519));function ba(e){var t=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw un(Rt(t,e)),Wu}function as(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[Ie]=e,t[ut]=l,a){case"dialog":de("cancel",t),de("close",t);break;case"iframe":case"object":case"embed":de("load",t);break;case"video":case"audio":for(a=0;a<Nn.length;a++)de(Nn[a],t);break;case"source":de("error",t);break;case"img":case"image":case"link":de("error",t),de("load",t);break;case"details":de("toggle",t);break;case"input":de("invalid",t),pc(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":de("invalid",t);break;case"textarea":de("invalid",t),vc(t,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||xd(t.textContent,a)?(l.popover!=null&&(de("beforetoggle",t),de("toggle",t)),l.onScroll!=null&&de("scroll",t),l.onScrollEnd!=null&&de("scrollend",t),l.onClick!=null&&(t.onclick=$t),t=!0):t=!1,t||ba(e,!0)}function ls(e){for(Pe=e.return;Pe;)switch(Pe.tag){case 5:case 31:case 13:Ct=!1;return;case 27:case 3:Ct=!0;return;default:Pe=Pe.return}}function xl(e){if(e!==Pe)return!1;if(!be)return ls(e),be=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||go(e.type,e.memoizedProps)),a=!a),a&&Ue&&ba(e),ls(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));Ue=Od(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));Ue=Od(e)}else t===27?(t=Ue,Da(e.type)?(e=So,So=null,Ue=e):Ue=t):Ue=Pe?qt(e.stateNode.nextSibling):null;return!0}function Va(){Ue=Pe=null,be=!1}function Iu(){var e=ya;return e!==null&&(ft===null?ft=e:ft.push.apply(ft,e),ya=null),e}function un(e){ya===null?ya=[e]:ya.push(e)}var Pu=x(null),Ka=null,ea=null;function xa(e,t,a){L(Pu,t._currentValue),t._currentValue=a}function ta(e){e._currentValue=Pu.current,D(Pu)}function er(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function tr(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var r=n.child;i=i.firstContext;e:for(;i!==null;){var s=i;i=n;for(var g=0;g<t.length;g++)if(s.context===t[g]){i.lanes|=a,s=i.alternate,s!==null&&(s.lanes|=a),er(i.return,a,e),l||(r=null);break e}i=s.next}}else if(n.tag===18){if(r=n.return,r===null)throw Error(c(341));r.lanes|=a,i=r.alternate,i!==null&&(i.lanes|=a),er(r,a,e),r=null}else r=n.child;if(r!==null)r.return=n;else for(r=n;r!==null;){if(r===e){r=null;break}if(n=r.sibling,n!==null){n.return=r.return,r=n;break}r=r.return}n=r}}function Sl(e,t,a,l){e=null;for(var n=t,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var r=n.alternate;if(r===null)throw Error(c(387));if(r=r.memoizedProps,r!==null){var s=n.type;yt(n.pendingProps.value,r.value)||(e!==null?e.push(s):e=[s])}}else if(n===le.current){if(r=n.alternate,r===null)throw Error(c(387));r.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(Dn):e=[Dn])}n=n.return}e!==null&&tr(t,e,a,l),t.flags|=262144}function fi(e){for(e=e.firstContext;e!==null;){if(!yt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ja(e){Ka=e,ea=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function et(e){return ns(Ka,e)}function di(e,t){return Ka===null&&Ja(e),ns(e,t)}function ns(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ea===null){if(e===null)throw Error(c(308));ea=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ea=ea.next=t;return a}var Xh=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},kh=u.unstable_scheduleCallback,Qh=u.unstable_NormalPriority,ke={$$typeof:W,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ar(){return{controller:new Xh,data:new Map,refCount:0}}function rn(e){e.refCount--,e.refCount===0&&kh(Qh,function(){e.controller.abort()})}var on=null,lr=0,jl=0,El=null;function Zh(e,t){if(on===null){var a=on=[];lr=0,jl=uo(),El={status:"pending",value:void 0,then:function(l){a.push(l)}}}return lr++,t.then(is,is),t}function is(){if(--lr===0&&on!==null){El!==null&&(El.status="fulfilled");var e=on;on=null,jl=0,El=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Vh(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var us=_.S;_.S=function(e,t){Qf=pt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Zh(e,t),us!==null&&us(e,t)};var Fa=x(null);function nr(){var e=Fa.current;return e!==null?e:Me.pooledCache}function mi(e,t){t===null?L(Fa,Fa.current):L(Fa,t.pool)}function rs(){var e=nr();return e===null?null:{parent:ke._currentValue,pool:e}}var zl=Error(c(460)),ir=Error(c(474)),hi=Error(c(542)),pi={then:function(){}};function os(e){return e=e.status,e==="fulfilled"||e==="rejected"}function cs(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then($t,$t),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,fs(e),e;default:if(typeof t.status=="string")t.then($t,$t);else{if(e=Me,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,fs(e),e}throw Wa=t,zl}}function $a(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Wa=a,zl):a}}var Wa=null;function ss(){if(Wa===null)throw Error(c(459));var e=Wa;return Wa=null,e}function fs(e){if(e===zl||e===hi)throw Error(c(483))}var wl=null,cn=0;function gi(e){var t=cn;return cn+=1,wl===null&&(wl=[]),cs(wl,e,t)}function sn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function vi(e,t){throw t.$$typeof===U?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function ds(e){function t(j,b){if(e){var z=j.deletions;z===null?(j.deletions=[b],j.flags|=16):z.push(b)}}function a(j,b){if(!e)return null;for(;b!==null;)t(j,b),b=b.sibling;return null}function l(j){for(var b=new Map;j!==null;)j.key!==null?b.set(j.key,j):b.set(j.index,j),j=j.sibling;return b}function n(j,b){return j=It(j,b),j.index=0,j.sibling=null,j}function i(j,b,z){return j.index=z,e?(z=j.alternate,z!==null?(z=z.index,z<b?(j.flags|=67108866,b):z):(j.flags|=67108866,b)):(j.flags|=1048576,b)}function r(j){return e&&j.alternate===null&&(j.flags|=67108866),j}function s(j,b,z,M){return b===null||b.tag!==6?(b=Ku(z,j.mode,M),b.return=j,b):(b=n(b,z),b.return=j,b)}function g(j,b,z,M){var $=z.type;return $===X?R(j,b,z.props.children,M,z.key):b!==null&&(b.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===ne&&$a($)===b.type)?(b=n(b,z.props),sn(b,z),b.return=j,b):(b=ci(z.type,z.key,z.props,null,j.mode,M),sn(b,z),b.return=j,b)}function w(j,b,z,M){return b===null||b.tag!==4||b.stateNode.containerInfo!==z.containerInfo||b.stateNode.implementation!==z.implementation?(b=Ju(z,j.mode,M),b.return=j,b):(b=n(b,z.children||[]),b.return=j,b)}function R(j,b,z,M,$){return b===null||b.tag!==7?(b=Za(z,j.mode,M,$),b.return=j,b):(b=n(b,z),b.return=j,b)}function C(j,b,z){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return b=Ku(""+b,j.mode,z),b.return=j,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case H:return z=ci(b.type,b.key,b.props,null,j.mode,z),sn(z,b),z.return=j,z;case Y:return b=Ju(b,j.mode,z),b.return=j,b;case ne:return b=$a(b),C(j,b,z)}if(se(b)||G(b))return b=Za(b,j.mode,z,null),b.return=j,b;if(typeof b.then=="function")return C(j,gi(b),z);if(b.$$typeof===W)return C(j,di(j,b),z);vi(j,b)}return null}function T(j,b,z,M){var $=b!==null?b.key:null;if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return $!==null?null:s(j,b,""+z,M);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case H:return z.key===$?g(j,b,z,M):null;case Y:return z.key===$?w(j,b,z,M):null;case ne:return z=$a(z),T(j,b,z,M)}if(se(z)||G(z))return $!==null?null:R(j,b,z,M,null);if(typeof z.then=="function")return T(j,b,gi(z),M);if(z.$$typeof===W)return T(j,b,di(j,z),M);vi(j,z)}return null}function O(j,b,z,M,$){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return j=j.get(z)||null,s(b,j,""+M,$);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case H:return j=j.get(M.key===null?z:M.key)||null,g(b,j,M,$);case Y:return j=j.get(M.key===null?z:M.key)||null,w(b,j,M,$);case ne:return M=$a(M),O(j,b,z,M,$)}if(se(M)||G(M))return j=j.get(z)||null,R(b,j,M,$,null);if(typeof M.then=="function")return O(j,b,z,gi(M),$);if(M.$$typeof===W)return O(j,b,z,di(b,M),$);vi(b,M)}return null}function Q(j,b,z,M){for(var $=null,Ee=null,V=b,oe=b=0,ge=null;V!==null&&oe<z.length;oe++){V.index>oe?(ge=V,V=null):ge=V.sibling;var ze=T(j,V,z[oe],M);if(ze===null){V===null&&(V=ge);break}e&&V&&ze.alternate===null&&t(j,V),b=i(ze,b,oe),Ee===null?$=ze:Ee.sibling=ze,Ee=ze,V=ge}if(oe===z.length)return a(j,V),be&&Pt(j,oe),$;if(V===null){for(;oe<z.length;oe++)V=C(j,z[oe],M),V!==null&&(b=i(V,b,oe),Ee===null?$=V:Ee.sibling=V,Ee=V);return be&&Pt(j,oe),$}for(V=l(V);oe<z.length;oe++)ge=O(V,j,oe,z[oe],M),ge!==null&&(e&&ge.alternate!==null&&V.delete(ge.key===null?oe:ge.key),b=i(ge,b,oe),Ee===null?$=ge:Ee.sibling=ge,Ee=ge);return e&&V.forEach(function(La){return t(j,La)}),be&&Pt(j,oe),$}function ee(j,b,z,M){if(z==null)throw Error(c(151));for(var $=null,Ee=null,V=b,oe=b=0,ge=null,ze=z.next();V!==null&&!ze.done;oe++,ze=z.next()){V.index>oe?(ge=V,V=null):ge=V.sibling;var La=T(j,V,ze.value,M);if(La===null){V===null&&(V=ge);break}e&&V&&La.alternate===null&&t(j,V),b=i(La,b,oe),Ee===null?$=La:Ee.sibling=La,Ee=La,V=ge}if(ze.done)return a(j,V),be&&Pt(j,oe),$;if(V===null){for(;!ze.done;oe++,ze=z.next())ze=C(j,ze.value,M),ze!==null&&(b=i(ze,b,oe),Ee===null?$=ze:Ee.sibling=ze,Ee=ze);return be&&Pt(j,oe),$}for(V=l(V);!ze.done;oe++,ze=z.next())ze=O(V,j,oe,ze.value,M),ze!==null&&(e&&ze.alternate!==null&&V.delete(ze.key===null?oe:ze.key),b=i(ze,b,oe),Ee===null?$=ze:Ee.sibling=ze,Ee=ze);return e&&V.forEach(function(lg){return t(j,lg)}),be&&Pt(j,oe),$}function Re(j,b,z,M){if(typeof z=="object"&&z!==null&&z.type===X&&z.key===null&&(z=z.props.children),typeof z=="object"&&z!==null){switch(z.$$typeof){case H:e:{for(var $=z.key;b!==null;){if(b.key===$){if($=z.type,$===X){if(b.tag===7){a(j,b.sibling),M=n(b,z.props.children),M.return=j,j=M;break e}}else if(b.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===ne&&$a($)===b.type){a(j,b.sibling),M=n(b,z.props),sn(M,z),M.return=j,j=M;break e}a(j,b);break}else t(j,b);b=b.sibling}z.type===X?(M=Za(z.props.children,j.mode,M,z.key),M.return=j,j=M):(M=ci(z.type,z.key,z.props,null,j.mode,M),sn(M,z),M.return=j,j=M)}return r(j);case Y:e:{for($=z.key;b!==null;){if(b.key===$)if(b.tag===4&&b.stateNode.containerInfo===z.containerInfo&&b.stateNode.implementation===z.implementation){a(j,b.sibling),M=n(b,z.children||[]),M.return=j,j=M;break e}else{a(j,b);break}else t(j,b);b=b.sibling}M=Ju(z,j.mode,M),M.return=j,j=M}return r(j);case ne:return z=$a(z),Re(j,b,z,M)}if(se(z))return Q(j,b,z,M);if(G(z)){if($=G(z),typeof $!="function")throw Error(c(150));return z=$.call(z),ee(j,b,z,M)}if(typeof z.then=="function")return Re(j,b,gi(z),M);if(z.$$typeof===W)return Re(j,b,di(j,z),M);vi(j,z)}return typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint"?(z=""+z,b!==null&&b.tag===6?(a(j,b.sibling),M=n(b,z),M.return=j,j=M):(a(j,b),M=Ku(z,j.mode,M),M.return=j,j=M),r(j)):a(j,b)}return function(j,b,z,M){try{cn=0;var $=Re(j,b,z,M);return wl=null,$}catch(V){if(V===zl||V===hi)throw V;var Ee=bt(29,V,null,j.mode);return Ee.lanes=M,Ee.return=j,Ee}}}var Ia=ds(!0),ms=ds(!1),Sa=!1;function ur(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function rr(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ja(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ea(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(we&2)!==0){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=oi(e),$c(e,null,a),t}return ri(e,l,t,a),oi(e)}function fn(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,nc(e,a)}}function or(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=r:i=i.next=r,a=a.next}while(a!==null);i===null?n=i=t:i=i.next=t}else n=i=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var cr=!1;function dn(){if(cr){var e=El;if(e!==null)throw e}}function mn(e,t,a,l){cr=!1;var n=e.updateQueue;Sa=!1;var i=n.firstBaseUpdate,r=n.lastBaseUpdate,s=n.shared.pending;if(s!==null){n.shared.pending=null;var g=s,w=g.next;g.next=null,r===null?i=w:r.next=w,r=g;var R=e.alternate;R!==null&&(R=R.updateQueue,s=R.lastBaseUpdate,s!==r&&(s===null?R.firstBaseUpdate=w:s.next=w,R.lastBaseUpdate=g))}if(i!==null){var C=n.baseState;r=0,R=w=g=null,s=i;do{var T=s.lane&-536870913,O=T!==s.lane;if(O?(pe&T)===T:(l&T)===T){T!==0&&T===jl&&(cr=!0),R!==null&&(R=R.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var Q=e,ee=s;T=t;var Re=a;switch(ee.tag){case 1:if(Q=ee.payload,typeof Q=="function"){C=Q.call(Re,C,T);break e}C=Q;break e;case 3:Q.flags=Q.flags&-65537|128;case 0:if(Q=ee.payload,T=typeof Q=="function"?Q.call(Re,C,T):Q,T==null)break e;C=y({},C,T);break e;case 2:Sa=!0}}T=s.callback,T!==null&&(e.flags|=64,O&&(e.flags|=8192),O=n.callbacks,O===null?n.callbacks=[T]:O.push(T))}else O={lane:T,tag:s.tag,payload:s.payload,callback:s.callback,next:null},R===null?(w=R=O,g=C):R=R.next=O,r|=T;if(s=s.next,s===null){if(s=n.shared.pending,s===null)break;O=s,s=O.next,O.next=null,n.lastBaseUpdate=O,n.shared.pending=null}}while(!0);R===null&&(g=C),n.baseState=g,n.firstBaseUpdate=w,n.lastBaseUpdate=R,i===null&&(n.shared.lanes=0),Na|=r,e.lanes=r,e.memoizedState=C}}function hs(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function ps(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)hs(a[e],t)}var Tl=x(null),yi=x(0);function gs(e,t){e=sa,L(yi,e),L(Tl,t),sa=e|t.baseLanes}function sr(){L(yi,sa),L(Tl,Tl.current)}function fr(){sa=yi.current,D(Tl),D(yi)}var xt=x(null),Ut=null;function za(e){var t=e.alternate;L(Ge,Ge.current&1),L(xt,e),Ut===null&&(t===null||Tl.current!==null||t.memoizedState!==null)&&(Ut=e)}function dr(e){L(Ge,Ge.current),L(xt,e),Ut===null&&(Ut=e)}function vs(e){e.tag===22?(L(Ge,Ge.current),L(xt,e),Ut===null&&(Ut=e)):wa()}function wa(){L(Ge,Ge.current),L(xt,xt.current)}function St(e){D(xt),Ut===e&&(Ut=null),D(Ge)}var Ge=x(0);function bi(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||bo(a)||xo(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var aa=0,ue=null,Oe=null,Qe=null,xi=!1,Al=!1,Pa=!1,Si=0,hn=0,Nl=null,Kh=0;function Be(){throw Error(c(321))}function mr(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!yt(e[a],t[a]))return!1;return!0}function hr(e,t,a,l,n,i){return aa=i,ue=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,_.H=e===null||e.memoizedState===null?ef:Or,Pa=!1,i=a(l,n),Pa=!1,Al&&(i=bs(t,a,l,n)),ys(e),i}function ys(e){_.H=vn;var t=Oe!==null&&Oe.next!==null;if(aa=0,Qe=Oe=ue=null,xi=!1,hn=0,Nl=null,t)throw Error(c(300));e===null||Ze||(e=e.dependencies,e!==null&&fi(e)&&(Ze=!0))}function bs(e,t,a,l){ue=e;var n=0;do{if(Al&&(Nl=null),hn=0,Al=!1,25<=n)throw Error(c(301));if(n+=1,Qe=Oe=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}_.H=tf,i=t(a,l)}while(Al);return i}function Jh(){var e=_.H,t=e.useState()[0];return t=typeof t.then=="function"?pn(t):t,e=e.useState()[0],(Oe!==null?Oe.memoizedState:null)!==e&&(ue.flags|=1024),t}function pr(){var e=Si!==0;return Si=0,e}function gr(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function vr(e){if(xi){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}xi=!1}aa=0,Qe=Oe=ue=null,Al=!1,hn=Si=0,Nl=null}function nt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qe===null?ue.memoizedState=Qe=e:Qe=Qe.next=e,Qe}function Xe(){if(Oe===null){var e=ue.alternate;e=e!==null?e.memoizedState:null}else e=Oe.next;var t=Qe===null?ue.memoizedState:Qe.next;if(t!==null)Qe=t,Oe=e;else{if(e===null)throw ue.alternate===null?Error(c(467)):Error(c(310));Oe=e,e={memoizedState:Oe.memoizedState,baseState:Oe.baseState,baseQueue:Oe.baseQueue,queue:Oe.queue,next:null},Qe===null?ue.memoizedState=Qe=e:Qe=Qe.next=e}return Qe}function ji(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function pn(e){var t=hn;return hn+=1,Nl===null&&(Nl=[]),e=cs(Nl,e,t),t=ue,(Qe===null?t.memoizedState:Qe.next)===null&&(t=t.alternate,_.H=t===null||t.memoizedState===null?ef:Or),e}function Ei(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return pn(e);if(e.$$typeof===W)return et(e)}throw Error(c(438,String(e)))}function yr(e){var t=null,a=ue.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=ue.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=ji(),ue.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=Ke;return t.index++,a}function la(e,t){return typeof t=="function"?t(e):t}function zi(e){var t=Xe();return br(t,Oe,e)}function br(e,t,a){var l=e.queue;if(l===null)throw Error(c(311));l.lastRenderedReducer=a;var n=e.baseQueue,i=l.pending;if(i!==null){if(n!==null){var r=n.next;n.next=i.next,i.next=r}t.baseQueue=n=i,l.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{t=n.next;var s=r=null,g=null,w=t,R=!1;do{var C=w.lane&-536870913;if(C!==w.lane?(pe&C)===C:(aa&C)===C){var T=w.revertLane;if(T===0)g!==null&&(g=g.next={lane:0,revertLane:0,gesture:null,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null}),C===jl&&(R=!0);else if((aa&T)===T){w=w.next,T===jl&&(R=!0);continue}else C={lane:0,revertLane:w.revertLane,gesture:null,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null},g===null?(s=g=C,r=i):g=g.next=C,ue.lanes|=T,Na|=T;C=w.action,Pa&&a(i,C),i=w.hasEagerState?w.eagerState:a(i,C)}else T={lane:C,revertLane:w.revertLane,gesture:w.gesture,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null},g===null?(s=g=T,r=i):g=g.next=T,ue.lanes|=C,Na|=C;w=w.next}while(w!==null&&w!==t);if(g===null?r=i:g.next=s,!yt(i,e.memoizedState)&&(Ze=!0,R&&(a=El,a!==null)))throw a;e.memoizedState=i,e.baseState=r,e.baseQueue=g,l.lastRenderedState=i}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function xr(e){var t=Xe(),a=t.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,i=t.memoizedState;if(n!==null){a.pending=null;var r=n=n.next;do i=e(i,r.action),r=r.next;while(r!==n);yt(i,t.memoizedState)||(Ze=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,l]}function xs(e,t,a){var l=ue,n=Xe(),i=be;if(i){if(a===void 0)throw Error(c(407));a=a()}else a=t();var r=!yt((Oe||n).memoizedState,a);if(r&&(n.memoizedState=a,Ze=!0),n=n.queue,Er(Es.bind(null,l,n,e),[e]),n.getSnapshot!==t||r||Qe!==null&&Qe.memoizedState.tag&1){if(l.flags|=2048,Ol(9,{destroy:void 0},js.bind(null,l,n,a,t),null),Me===null)throw Error(c(349));i||(aa&127)!==0||Ss(l,t,a)}return a}function Ss(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ue.updateQueue,t===null?(t=ji(),ue.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function js(e,t,a,l){t.value=a,t.getSnapshot=l,zs(t)&&ws(e)}function Es(e,t,a){return a(function(){zs(t)&&ws(e)})}function zs(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!yt(e,a)}catch{return!0}}function ws(e){var t=Qa(e,2);t!==null&&dt(t,e,2)}function Sr(e){var t=nt();if(typeof e=="function"){var a=e;if(e=a(),Pa){ha(!0);try{a()}finally{ha(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:e},t}function Ts(e,t,a,l){return e.baseState=a,br(e,Oe,typeof l=="function"?l:la)}function Fh(e,t,a,l,n){if(Ai(e))throw Error(c(485));if(e=t.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){i.listeners.push(r)}};_.T!==null?a(!0):i.isTransition=!1,l(i),a=t.pending,a===null?(i.next=t.pending=i,As(t,i)):(i.next=a.next,t.pending=a.next=i)}}function As(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var i=_.T,r={};_.T=r;try{var s=a(n,l),g=_.S;g!==null&&g(r,s),Ns(e,t,s)}catch(w){jr(e,t,w)}finally{i!==null&&r.types!==null&&(i.types=r.types),_.T=i}}else try{i=a(n,l),Ns(e,t,i)}catch(w){jr(e,t,w)}}function Ns(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){Os(e,t,l)},function(l){return jr(e,t,l)}):Os(e,t,a)}function Os(e,t,a){t.status="fulfilled",t.value=a,_s(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,As(e,a)))}function jr(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,_s(t),t=t.next;while(t!==l)}e.action=null}function _s(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Rs(e,t){return t}function Ms(e,t){if(be){var a=Me.formState;if(a!==null){e:{var l=ue;if(be){if(Ue){t:{for(var n=Ue,i=Ct;n.nodeType!==8;){if(!i){n=null;break t}if(n=qt(n.nextSibling),n===null){n=null;break t}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){Ue=qt(n.nextSibling),l=n.data==="F!";break e}}ba(l)}l=!1}l&&(t=a[0])}}return a=nt(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rs,lastRenderedState:t},a.queue=l,a=Ws.bind(null,ue,l),l.dispatch=a,l=Sr(!1),i=Nr.bind(null,ue,!1,l.queue),l=nt(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=Fh.bind(null,ue,n,i,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function Ds(e){var t=Xe();return Cs(t,Oe,e)}function Cs(e,t,a){if(t=br(e,t,Rs)[0],e=zi(la)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=pn(t)}catch(r){throw r===zl?hi:r}else l=t;t=Xe();var n=t.queue,i=n.dispatch;return a!==t.memoizedState&&(ue.flags|=2048,Ol(9,{destroy:void 0},$h.bind(null,n,a),null)),[l,i,e]}function $h(e,t){e.action=t}function Us(e){var t=Xe(),a=Oe;if(a!==null)return Cs(t,a,e);Xe(),t=t.memoizedState,a=Xe();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function Ol(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=ue.updateQueue,t===null&&(t=ji(),ue.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function qs(){return Xe().memoizedState}function wi(e,t,a,l){var n=nt();ue.flags|=e,n.memoizedState=Ol(1|t,{destroy:void 0},a,l===void 0?null:l)}function Ti(e,t,a,l){var n=Xe();l=l===void 0?null:l;var i=n.memoizedState.inst;Oe!==null&&l!==null&&mr(l,Oe.memoizedState.deps)?n.memoizedState=Ol(t,i,a,l):(ue.flags|=e,n.memoizedState=Ol(1|t,i,a,l))}function Hs(e,t){wi(8390656,8,e,t)}function Er(e,t){Ti(2048,8,e,t)}function Wh(e){ue.flags|=4;var t=ue.updateQueue;if(t===null)t=ji(),ue.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Ls(e){var t=Xe().memoizedState;return Wh({ref:t,nextImpl:e}),function(){if((we&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}function Bs(e,t){return Ti(4,2,e,t)}function Ys(e,t){return Ti(4,4,e,t)}function Gs(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Xs(e,t,a){a=a!=null?a.concat([e]):null,Ti(4,4,Gs.bind(null,t,e),a)}function zr(){}function ks(e,t){var a=Xe();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&mr(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function Qs(e,t){var a=Xe();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&mr(t,l[1]))return l[0];if(l=e(),Pa){ha(!0);try{e()}finally{ha(!1)}}return a.memoizedState=[l,t],l}function wr(e,t,a){return a===void 0||(aa&1073741824)!==0&&(pe&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Vf(),ue.lanes|=e,Na|=e,a)}function Zs(e,t,a,l){return yt(a,t)?a:Tl.current!==null?(e=wr(e,a,l),yt(e,t)||(Ze=!0),e):(aa&42)===0||(aa&1073741824)!==0&&(pe&261930)===0?(Ze=!0,e.memoizedState=a):(e=Vf(),ue.lanes|=e,Na|=e,t)}function Vs(e,t,a,l,n){var i=B.p;B.p=i!==0&&8>i?i:8;var r=_.T,s={};_.T=s,Nr(e,!1,t,a);try{var g=n(),w=_.S;if(w!==null&&w(s,g),g!==null&&typeof g=="object"&&typeof g.then=="function"){var R=Vh(g,l);gn(e,t,R,zt(e))}else gn(e,t,l,zt(e))}catch(C){gn(e,t,{then:function(){},status:"rejected",reason:C},zt())}finally{B.p=i,r!==null&&s.types!==null&&(r.types=s.types),_.T=r}}function Ih(){}function Tr(e,t,a,l){if(e.tag!==5)throw Error(c(476));var n=Ks(e).queue;Vs(e,n,t,F,a===null?Ih:function(){return Js(e),a(l)})}function Ks(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:F,baseState:F,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:F},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Js(e){var t=Ks(e);t.next===null&&(t=e.alternate.memoizedState),gn(e,t.next.queue,{},zt())}function Ar(){return et(Dn)}function Fs(){return Xe().memoizedState}function $s(){return Xe().memoizedState}function Ph(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=zt();e=ja(a);var l=Ea(t,e,a);l!==null&&(dt(l,t,a),fn(l,t,a)),t={cache:ar()},e.payload=t;return}t=t.return}}function ep(e,t,a){var l=zt();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ai(e)?Is(t,a):(a=Zu(e,t,a,l),a!==null&&(dt(a,e,l),Ps(a,t,l)))}function Ws(e,t,a){var l=zt();gn(e,t,a,l)}function gn(e,t,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ai(e))Is(t,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var r=t.lastRenderedState,s=i(r,a);if(n.hasEagerState=!0,n.eagerState=s,yt(s,r))return ri(e,t,n,0),Me===null&&ui(),!1}catch{}if(a=Zu(e,t,n,l),a!==null)return dt(a,e,l),Ps(a,t,l),!0}return!1}function Nr(e,t,a,l){if(l={lane:2,revertLane:uo(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Ai(e)){if(t)throw Error(c(479))}else t=Zu(e,a,l,2),t!==null&&dt(t,e,2)}function Ai(e){var t=e.alternate;return e===ue||t!==null&&t===ue}function Is(e,t){Al=xi=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Ps(e,t,a){if((a&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,nc(e,a)}}var vn={readContext:et,use:Ei,useCallback:Be,useContext:Be,useEffect:Be,useImperativeHandle:Be,useLayoutEffect:Be,useInsertionEffect:Be,useMemo:Be,useReducer:Be,useRef:Be,useState:Be,useDebugValue:Be,useDeferredValue:Be,useTransition:Be,useSyncExternalStore:Be,useId:Be,useHostTransitionStatus:Be,useFormState:Be,useActionState:Be,useOptimistic:Be,useMemoCache:Be,useCacheRefresh:Be};vn.useEffectEvent=Be;var ef={readContext:et,use:Ei,useCallback:function(e,t){return nt().memoizedState=[e,t===void 0?null:t],e},useContext:et,useEffect:Hs,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,wi(4194308,4,Gs.bind(null,t,e),a)},useLayoutEffect:function(e,t){return wi(4194308,4,e,t)},useInsertionEffect:function(e,t){wi(4,2,e,t)},useMemo:function(e,t){var a=nt();t=t===void 0?null:t;var l=e();if(Pa){ha(!0);try{e()}finally{ha(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=nt();if(a!==void 0){var n=a(t);if(Pa){ha(!0);try{a(t)}finally{ha(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=ep.bind(null,ue,e),[l.memoizedState,e]},useRef:function(e){var t=nt();return e={current:e},t.memoizedState=e},useState:function(e){e=Sr(e);var t=e.queue,a=Ws.bind(null,ue,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:zr,useDeferredValue:function(e,t){var a=nt();return wr(a,e,t)},useTransition:function(){var e=Sr(!1);return e=Vs.bind(null,ue,e.queue,!0,!1),nt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=ue,n=nt();if(be){if(a===void 0)throw Error(c(407));a=a()}else{if(a=t(),Me===null)throw Error(c(349));(pe&127)!==0||Ss(l,t,a)}n.memoizedState=a;var i={value:a,getSnapshot:t};return n.queue=i,Hs(Es.bind(null,l,i,e),[e]),l.flags|=2048,Ol(9,{destroy:void 0},js.bind(null,l,i,a,t),null),a},useId:function(){var e=nt(),t=Me.identifierPrefix;if(be){var a=Qt,l=kt;a=(l&~(1<<32-vt(l)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Si++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Kh++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Ar,useFormState:Ms,useActionState:Ms,useOptimistic:function(e){var t=nt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Nr.bind(null,ue,!0,a),a.dispatch=t,[e,t]},useMemoCache:yr,useCacheRefresh:function(){return nt().memoizedState=Ph.bind(null,ue)},useEffectEvent:function(e){var t=nt(),a={impl:e};return t.memoizedState=a,function(){if((we&2)!==0)throw Error(c(440));return a.impl.apply(void 0,arguments)}}},Or={readContext:et,use:Ei,useCallback:ks,useContext:et,useEffect:Er,useImperativeHandle:Xs,useInsertionEffect:Bs,useLayoutEffect:Ys,useMemo:Qs,useReducer:zi,useRef:qs,useState:function(){return zi(la)},useDebugValue:zr,useDeferredValue:function(e,t){var a=Xe();return Zs(a,Oe.memoizedState,e,t)},useTransition:function(){var e=zi(la)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:pn(e),t]},useSyncExternalStore:xs,useId:Fs,useHostTransitionStatus:Ar,useFormState:Ds,useActionState:Ds,useOptimistic:function(e,t){var a=Xe();return Ts(a,Oe,e,t)},useMemoCache:yr,useCacheRefresh:$s};Or.useEffectEvent=Ls;var tf={readContext:et,use:Ei,useCallback:ks,useContext:et,useEffect:Er,useImperativeHandle:Xs,useInsertionEffect:Bs,useLayoutEffect:Ys,useMemo:Qs,useReducer:xr,useRef:qs,useState:function(){return xr(la)},useDebugValue:zr,useDeferredValue:function(e,t){var a=Xe();return Oe===null?wr(a,e,t):Zs(a,Oe.memoizedState,e,t)},useTransition:function(){var e=xr(la)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:pn(e),t]},useSyncExternalStore:xs,useId:Fs,useHostTransitionStatus:Ar,useFormState:Us,useActionState:Us,useOptimistic:function(e,t){var a=Xe();return Oe!==null?Ts(a,Oe,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:yr,useCacheRefresh:$s};tf.useEffectEvent=Ls;function _r(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:y({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Rr={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=zt(),n=ja(l);n.payload=t,a!=null&&(n.callback=a),t=Ea(e,n,l),t!==null&&(dt(t,e,l),fn(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=zt(),n=ja(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=Ea(e,n,l),t!==null&&(dt(t,e,l),fn(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=zt(),l=ja(a);l.tag=2,t!=null&&(l.callback=t),t=Ea(e,l,a),t!==null&&(dt(t,e,a),fn(t,e,a))}};function af(e,t,a,l,n,i,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,r):t.prototype&&t.prototype.isPureReactComponent?!an(a,l)||!an(n,i):!0}function lf(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&Rr.enqueueReplaceState(t,t.state,null)}function el(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=y({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function nf(e){ii(e)}function uf(e){console.error(e)}function rf(e){ii(e)}function Ni(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function of(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function Mr(e,t,a){return a=ja(a),a.tag=3,a.payload={element:null},a.callback=function(){Ni(e,t)},a}function cf(e){return e=ja(e),e.tag=3,e}function sf(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;e.payload=function(){return n(i)},e.callback=function(){of(t,a,l)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){of(t,a,l),typeof n!="function"&&(Oa===null?Oa=new Set([this]):Oa.add(this));var s=l.stack;this.componentDidCatch(l.value,{componentStack:s!==null?s:""})})}function tp(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&Sl(t,a,n,!0),a=xt.current,a!==null){switch(a.tag){case 31:case 13:return Ut===null?Yi():a.alternate===null&&Ye===0&&(Ye=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===pi?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),lo(e,l,n)),!1;case 22:return a.flags|=65536,l===pi?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),lo(e,l,n)),!1}throw Error(c(435,a.tag))}return lo(e,l,n),Yi(),!1}if(be)return t=xt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==Wu&&(e=Error(c(422),{cause:l}),un(Rt(e,a)))):(l!==Wu&&(t=Error(c(423),{cause:l}),un(Rt(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=Rt(l,a),n=Mr(e.stateNode,l,n),or(e,n),Ye!==4&&(Ye=2)),!1;var i=Error(c(520),{cause:l});if(i=Rt(i,a),wn===null?wn=[i]:wn.push(i),Ye!==4&&(Ye=2),t===null)return!0;l=Rt(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=Mr(a.stateNode,l,e),or(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Oa===null||!Oa.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=cf(n),sf(n,e,a,l),or(a,n),!1}a=a.return}while(a!==null);return!1}var Dr=Error(c(461)),Ze=!1;function tt(e,t,a,l){t.child=e===null?ms(t,null,a,l):Ia(t,e.child,a,l)}function ff(e,t,a,l,n){a=a.render;var i=t.ref;if("ref"in l){var r={};for(var s in l)s!=="ref"&&(r[s]=l[s])}else r=l;return Ja(t),l=hr(e,t,a,r,i,n),s=pr(),e!==null&&!Ze?(gr(e,t,n),na(e,t,n)):(be&&s&&Fu(t),t.flags|=1,tt(e,t,l,n),t.child)}function df(e,t,a,l,n){if(e===null){var i=a.type;return typeof i=="function"&&!Vu(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,mf(e,t,i,l,n)):(e=ci(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Gr(e,n)){var r=i.memoizedProps;if(a=a.compare,a=a!==null?a:an,a(r,l)&&e.ref===t.ref)return na(e,t,n)}return t.flags|=1,e=It(i,l),e.ref=t.ref,e.return=t,t.child=e}function mf(e,t,a,l,n){if(e!==null){var i=e.memoizedProps;if(an(i,l)&&e.ref===t.ref)if(Ze=!1,t.pendingProps=l=i,Gr(e,n))(e.flags&131072)!==0&&(Ze=!0);else return t.lanes=e.lanes,na(e,t,n)}return Cr(e,t,a,l,n)}function hf(e,t,a,l){var n=l.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,e!==null){for(l=t.child=e.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~i}else l=0,t.child=null;return pf(e,t,i,a,l)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&mi(t,i!==null?i.cachePool:null),i!==null?gs(t,i):sr(),vs(t);else return l=t.lanes=536870912,pf(e,t,i!==null?i.baseLanes|a:a,a,l)}else i!==null?(mi(t,i.cachePool),gs(t,i),wa(),t.memoizedState=null):(e!==null&&mi(t,null),sr(),wa());return tt(e,t,n,a),t.child}function yn(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function pf(e,t,a,l,n){var i=nr();return i=i===null?null:{parent:ke._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&mi(t,null),sr(),vs(t),e!==null&&Sl(e,t,l,!0),t.childLanes=n,null}function Oi(e,t){return t=Ri({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function gf(e,t,a){return Ia(t,e.child,null,a),e=Oi(t,t.pendingProps),e.flags|=2,St(t),t.memoizedState=null,e}function ap(e,t,a){var l=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(be){if(l.mode==="hidden")return e=Oi(t,l),t.lanes=536870912,yn(null,e);if(dr(t),(e=Ue)?(e=Nd(e,Ct),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:va!==null?{id:kt,overflow:Qt}:null,retryLane:536870912,hydrationErrors:null},a=Ic(e),a.return=t,t.child=a,Pe=t,Ue=null)):e=null,e===null)throw ba(t);return t.lanes=536870912,null}return Oi(t,l)}var i=e.memoizedState;if(i!==null){var r=i.dehydrated;if(dr(t),n)if(t.flags&256)t.flags&=-257,t=gf(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(c(558));else if(Ze||Sl(e,t,a,!1),n=(a&e.childLanes)!==0,Ze||n){if(l=Me,l!==null&&(r=ic(l,a),r!==0&&r!==i.retryLane))throw i.retryLane=r,Qa(e,r),dt(l,e,r),Dr;Yi(),t=gf(e,t,a)}else e=i.treeContext,Ue=qt(r.nextSibling),Pe=t,be=!0,ya=null,Ct=!1,e!==null&&ts(t,e),t=Oi(t,l),t.flags|=4096;return t}return e=It(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function _i(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(c(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Cr(e,t,a,l,n){return Ja(t),a=hr(e,t,a,l,void 0,n),l=pr(),e!==null&&!Ze?(gr(e,t,n),na(e,t,n)):(be&&l&&Fu(t),t.flags|=1,tt(e,t,a,n),t.child)}function vf(e,t,a,l,n,i){return Ja(t),t.updateQueue=null,a=bs(t,l,a,n),ys(e),l=pr(),e!==null&&!Ze?(gr(e,t,i),na(e,t,i)):(be&&l&&Fu(t),t.flags|=1,tt(e,t,a,i),t.child)}function yf(e,t,a,l,n){if(Ja(t),t.stateNode===null){var i=vl,r=a.contextType;typeof r=="object"&&r!==null&&(i=et(r)),i=new a(l,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Rr,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=l,i.state=t.memoizedState,i.refs={},ur(t),r=a.contextType,i.context=typeof r=="object"&&r!==null?et(r):vl,i.state=t.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(_r(t,a,r,l),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(r=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),r!==i.state&&Rr.enqueueReplaceState(i,i.state,null),mn(t,l,i,n),dn(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){i=t.stateNode;var s=t.memoizedProps,g=el(a,s);i.props=g;var w=i.context,R=a.contextType;r=vl,typeof R=="object"&&R!==null&&(r=et(R));var C=a.getDerivedStateFromProps;R=typeof C=="function"||typeof i.getSnapshotBeforeUpdate=="function",s=t.pendingProps!==s,R||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s||w!==r)&&lf(t,i,l,r),Sa=!1;var T=t.memoizedState;i.state=T,mn(t,l,i,n),dn(),w=t.memoizedState,s||T!==w||Sa?(typeof C=="function"&&(_r(t,a,C,l),w=t.memoizedState),(g=Sa||af(t,a,g,l,T,w,r))?(R||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=w),i.props=l,i.state=w,i.context=r,l=g):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{i=t.stateNode,rr(e,t),r=t.memoizedProps,R=el(a,r),i.props=R,C=t.pendingProps,T=i.context,w=a.contextType,g=vl,typeof w=="object"&&w!==null&&(g=et(w)),s=a.getDerivedStateFromProps,(w=typeof s=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(r!==C||T!==g)&&lf(t,i,l,g),Sa=!1,T=t.memoizedState,i.state=T,mn(t,l,i,n),dn();var O=t.memoizedState;r!==C||T!==O||Sa||e!==null&&e.dependencies!==null&&fi(e.dependencies)?(typeof s=="function"&&(_r(t,a,s,l),O=t.memoizedState),(R=Sa||af(t,a,R,l,T,O,g)||e!==null&&e.dependencies!==null&&fi(e.dependencies))?(w||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,O,g),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,O,g)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=O),i.props=l,i.state=O,i.context=g,l=R):(typeof i.componentDidUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&T===e.memoizedState||(t.flags|=1024),l=!1)}return i=l,_i(e,t),l=(t.flags&128)!==0,i||l?(i=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&l?(t.child=Ia(t,e.child,null,n),t.child=Ia(t,null,a,n)):tt(e,t,a,n),t.memoizedState=i.state,e=t.child):e=na(e,t,n),e}function bf(e,t,a,l){return Va(),t.flags|=256,tt(e,t,a,l),t.child}var Ur={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qr(e){return{baseLanes:e,cachePool:rs()}}function Hr(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Et),e}function xf(e,t,a){var l=t.pendingProps,n=!1,i=(t.flags&128)!==0,r;if((r=i)||(r=e!==null&&e.memoizedState===null?!1:(Ge.current&2)!==0),r&&(n=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(be){if(n?za(t):wa(),(e=Ue)?(e=Nd(e,Ct),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:va!==null?{id:kt,overflow:Qt}:null,retryLane:536870912,hydrationErrors:null},a=Ic(e),a.return=t,t.child=a,Pe=t,Ue=null)):e=null,e===null)throw ba(t);return xo(e)?t.lanes=32:t.lanes=536870912,null}var s=l.children;return l=l.fallback,n?(wa(),n=t.mode,s=Ri({mode:"hidden",children:s},n),l=Za(l,n,a,null),s.return=t,l.return=t,s.sibling=l,t.child=s,l=t.child,l.memoizedState=qr(a),l.childLanes=Hr(e,r,a),t.memoizedState=Ur,yn(null,l)):(za(t),Lr(t,s))}var g=e.memoizedState;if(g!==null&&(s=g.dehydrated,s!==null)){if(i)t.flags&256?(za(t),t.flags&=-257,t=Br(e,t,a)):t.memoizedState!==null?(wa(),t.child=e.child,t.flags|=128,t=null):(wa(),s=l.fallback,n=t.mode,l=Ri({mode:"visible",children:l.children},n),s=Za(s,n,a,null),s.flags|=2,l.return=t,s.return=t,l.sibling=s,t.child=l,Ia(t,e.child,null,a),l=t.child,l.memoizedState=qr(a),l.childLanes=Hr(e,r,a),t.memoizedState=Ur,t=yn(null,l));else if(za(t),xo(s)){if(r=s.nextSibling&&s.nextSibling.dataset,r)var w=r.dgst;r=w,l=Error(c(419)),l.stack="",l.digest=r,un({value:l,source:null,stack:null}),t=Br(e,t,a)}else if(Ze||Sl(e,t,a,!1),r=(a&e.childLanes)!==0,Ze||r){if(r=Me,r!==null&&(l=ic(r,a),l!==0&&l!==g.retryLane))throw g.retryLane=l,Qa(e,l),dt(r,e,l),Dr;bo(s)||Yi(),t=Br(e,t,a)}else bo(s)?(t.flags|=192,t.child=e.child,t=null):(e=g.treeContext,Ue=qt(s.nextSibling),Pe=t,be=!0,ya=null,Ct=!1,e!==null&&ts(t,e),t=Lr(t,l.children),t.flags|=4096);return t}return n?(wa(),s=l.fallback,n=t.mode,g=e.child,w=g.sibling,l=It(g,{mode:"hidden",children:l.children}),l.subtreeFlags=g.subtreeFlags&65011712,w!==null?s=It(w,s):(s=Za(s,n,a,null),s.flags|=2),s.return=t,l.return=t,l.sibling=s,t.child=l,yn(null,l),l=t.child,s=e.child.memoizedState,s===null?s=qr(a):(n=s.cachePool,n!==null?(g=ke._currentValue,n=n.parent!==g?{parent:g,pool:g}:n):n=rs(),s={baseLanes:s.baseLanes|a,cachePool:n}),l.memoizedState=s,l.childLanes=Hr(e,r,a),t.memoizedState=Ur,yn(e.child,l)):(za(t),a=e.child,e=a.sibling,a=It(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=a,t.memoizedState=null,a)}function Lr(e,t){return t=Ri({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ri(e,t){return e=bt(22,e,null,t),e.lanes=0,e}function Br(e,t,a){return Ia(t,e.child,null,a),e=Lr(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Sf(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),er(e.return,t,a)}function Yr(e,t,a,l,n,i){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:i}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=l,r.tail=a,r.tailMode=n,r.treeForkCount=i)}function jf(e,t,a){var l=t.pendingProps,n=l.revealOrder,i=l.tail;l=l.children;var r=Ge.current,s=(r&2)!==0;if(s?(r=r&1|2,t.flags|=128):r&=1,L(Ge,r),tt(e,t,l,a),l=be?nn:0,!s&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Sf(e,a,t);else if(e.tag===19)Sf(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"forwards":for(a=t.child,n=null;a!==null;)e=a.alternate,e!==null&&bi(e)===null&&(n=a),a=a.sibling;a=n,a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),Yr(t,!1,n,a,i,l);break;case"backwards":case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&bi(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}Yr(t,!0,a,null,i,l);break;case"together":Yr(t,!1,null,null,void 0,l);break;default:t.memoizedState=null}return t.child}function na(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Na|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Sl(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,a=It(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=It(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Gr(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&fi(e)))}function lp(e,t,a){switch(t.tag){case 3:ve(t,t.stateNode.containerInfo),xa(t,ke,e.memoizedState.cache),Va();break;case 27:case 5:it(t);break;case 4:ve(t,t.stateNode.containerInfo);break;case 10:xa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,dr(t),null;break;case 13:var l=t.memoizedState;if(l!==null)return l.dehydrated!==null?(za(t),t.flags|=128,null):(a&t.child.childLanes)!==0?xf(e,t,a):(za(t),e=na(e,t,a),e!==null?e.sibling:null);za(t);break;case 19:var n=(e.flags&128)!==0;if(l=(a&t.childLanes)!==0,l||(Sl(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return jf(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),L(Ge,Ge.current),l)break;return null;case 22:return t.lanes=0,hf(e,t,a,t.pendingProps);case 24:xa(t,ke,e.memoizedState.cache)}return na(e,t,a)}function Ef(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ze=!0;else{if(!Gr(e,a)&&(t.flags&128)===0)return Ze=!1,lp(e,t,a);Ze=(e.flags&131072)!==0}else Ze=!1,be&&(t.flags&1048576)!==0&&es(t,nn,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=$a(t.elementType),t.type=e,typeof e=="function")Vu(e)?(l=el(e,l),t.tag=1,t=yf(null,t,e,l,a)):(t.tag=0,t=Cr(null,t,e,l,a));else{if(e!=null){var n=e.$$typeof;if(n===Se){t.tag=11,t=ff(null,t,e,l,a);break e}else if(n===P){t.tag=14,t=df(null,t,e,l,a);break e}}throw t=J(e)||e,Error(c(306,t,""))}}return t;case 0:return Cr(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=el(l,t.pendingProps),yf(e,t,l,n,a);case 3:e:{if(ve(t,t.stateNode.containerInfo),e===null)throw Error(c(387));l=t.pendingProps;var i=t.memoizedState;n=i.element,rr(e,t),mn(t,l,null,a);var r=t.memoizedState;if(l=r.cache,xa(t,ke,l),l!==i.cache&&tr(t,[ke],a,!0),dn(),l=r.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=bf(e,t,l,a);break e}else if(l!==n){n=Rt(Error(c(424)),t),un(n),t=bf(e,t,l,a);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ue=qt(e.firstChild),Pe=t,be=!0,ya=null,Ct=!0,a=ms(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Va(),l===n){t=na(e,t,a);break e}tt(e,t,l,a)}t=t.child}return t;case 26:return _i(e,t),e===null?(a=Cd(t.type,null,t.pendingProps,null))?t.memoizedState=a:be||(a=t.type,e=t.pendingProps,l=Ki(ae.current).createElement(a),l[Ie]=t,l[ut]=e,at(l,a,e),$e(l),t.stateNode=l):t.memoizedState=Cd(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return it(t),e===null&&be&&(l=t.stateNode=Rd(t.type,t.pendingProps,ae.current),Pe=t,Ct=!0,n=Ue,Da(t.type)?(So=n,Ue=qt(l.firstChild)):Ue=n),tt(e,t,t.pendingProps.children,a),_i(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&be&&((n=l=Ue)&&(l=Dp(l,t.type,t.pendingProps,Ct),l!==null?(t.stateNode=l,Pe=t,Ue=qt(l.firstChild),Ct=!1,n=!0):n=!1),n||ba(t)),it(t),n=t.type,i=t.pendingProps,r=e!==null?e.memoizedProps:null,l=i.children,go(n,i)?l=null:r!==null&&go(n,r)&&(t.flags|=32),t.memoizedState!==null&&(n=hr(e,t,Jh,null,null,a),Dn._currentValue=n),_i(e,t),tt(e,t,l,a),t.child;case 6:return e===null&&be&&((e=a=Ue)&&(a=Cp(a,t.pendingProps,Ct),a!==null?(t.stateNode=a,Pe=t,Ue=null,e=!0):e=!1),e||ba(t)),null;case 13:return xf(e,t,a);case 4:return ve(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=Ia(t,null,l,a):tt(e,t,l,a),t.child;case 11:return ff(e,t,t.type,t.pendingProps,a);case 7:return tt(e,t,t.pendingProps,a),t.child;case 8:return tt(e,t,t.pendingProps.children,a),t.child;case 12:return tt(e,t,t.pendingProps.children,a),t.child;case 10:return l=t.pendingProps,xa(t,t.type,l.value),tt(e,t,l.children,a),t.child;case 9:return n=t.type._context,l=t.pendingProps.children,Ja(t),n=et(n),l=l(n),t.flags|=1,tt(e,t,l,a),t.child;case 14:return df(e,t,t.type,t.pendingProps,a);case 15:return mf(e,t,t.type,t.pendingProps,a);case 19:return jf(e,t,a);case 31:return ap(e,t,a);case 22:return hf(e,t,a,t.pendingProps);case 24:return Ja(t),l=et(ke),e===null?(n=nr(),n===null&&(n=Me,i=ar(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),t.memoizedState={parent:l,cache:n},ur(t),xa(t,ke,n)):((e.lanes&a)!==0&&(rr(e,t),mn(t,null,null,a),dn()),n=e.memoizedState,i=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),xa(t,ke,l)):(l=i.cache,xa(t,ke,l),l!==n.cache&&tr(t,[ke],a,!0))),tt(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function ia(e){e.flags|=4}function Xr(e,t,a,l,n){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if($f())e.flags|=8192;else throw Wa=pi,ir}else e.flags&=-16777217}function zf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Bd(t))if($f())e.flags|=8192;else throw Wa=pi,ir}function Mi(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ac():536870912,e.lanes|=t,Dl|=t)}function bn(e,t){if(!be)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function qe(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&65011712,l|=n.flags&65011712,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function np(e,t,a){var l=t.pendingProps;switch($u(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(t),null;case 1:return qe(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),ta(ke),ye(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(xl(t)?ia(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Iu())),qe(t),null;case 26:var n=t.type,i=t.memoizedState;return e===null?(ia(t),i!==null?(qe(t),zf(t,i)):(qe(t),Xr(t,n,null,l,a))):i?i!==e.memoizedState?(ia(t),qe(t),zf(t,i)):(qe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&ia(t),qe(t),Xr(t,n,e,l,a)),null;case 27:if(mt(t),a=ae.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&ia(t);else{if(!l){if(t.stateNode===null)throw Error(c(166));return qe(t),null}e=k.current,xl(t)?as(t):(e=Rd(n,l,a),t.stateNode=e,ia(t))}return qe(t),null;case 5:if(mt(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&ia(t);else{if(!l){if(t.stateNode===null)throw Error(c(166));return qe(t),null}if(i=k.current,xl(t))as(t);else{var r=Ki(ae.current);switch(i){case 1:i=r.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=r.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=r.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=r.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=r.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?r.createElement("select",{is:l.is}):r.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?r.createElement(n,{is:l.is}):r.createElement(n)}}i[Ie]=t,i[ut]=l;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)i.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=i;e:switch(at(i,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&ia(t)}}return qe(t),Xr(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&ia(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(c(166));if(e=ae.current,xl(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=Pe,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[Ie]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||xd(e.nodeValue,a)),e||ba(t,!0)}else e=Ki(e).createTextNode(l),e[Ie]=t,t.stateNode=e}return qe(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(l=xl(t),a!==null){if(e===null){if(!l)throw Error(c(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[Ie]=t}else Va(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;qe(t),e=!1}else a=Iu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(St(t),t):(St(t),null);if((t.flags&128)!==0)throw Error(c(558))}return qe(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=xl(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(c(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(c(317));n[Ie]=t}else Va(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;qe(t),n=!1}else n=Iu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(St(t),t):(St(t),null)}return St(t),(t.flags&128)!==0?(t.lanes=a,t):(a=l!==null,e=e!==null&&e.memoizedState!==null,a&&(l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),Mi(t,t.updateQueue),qe(t),null);case 4:return ye(),e===null&&so(t.stateNode.containerInfo),qe(t),null;case 10:return ta(t.type),qe(t),null;case 19:if(D(Ge),l=t.memoizedState,l===null)return qe(t),null;if(n=(t.flags&128)!==0,i=l.rendering,i===null)if(n)bn(l,!1);else{if(Ye!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=bi(e),i!==null){for(t.flags|=128,bn(l,!1),e=i.updateQueue,t.updateQueue=e,Mi(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Wc(a,e),a=a.sibling;return L(Ge,Ge.current&1|2),be&&Pt(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&pt()>Hi&&(t.flags|=128,n=!0,bn(l,!1),t.lanes=4194304)}else{if(!n)if(e=bi(i),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,Mi(t,e),bn(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!be)return qe(t),null}else 2*pt()-l.renderingStartTime>Hi&&a!==536870912&&(t.flags|=128,n=!0,bn(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(e=l.tail,l.rendering=e,l.tail=e.sibling,l.renderingStartTime=pt(),e.sibling=null,a=Ge.current,L(Ge,n?a&1|2:a&1),be&&Pt(t,l.treeForkCount),e):(qe(t),null);case 22:case 23:return St(t),fr(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(a&536870912)!==0&&(t.flags&128)===0&&(qe(t),t.subtreeFlags&6&&(t.flags|=8192)):qe(t),a=t.updateQueue,a!==null&&Mi(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&D(Fa),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),ta(ke),qe(t),null;case 25:return null;case 30:return null}throw Error(c(156,t.tag))}function ip(e,t){switch($u(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ta(ke),ye(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return mt(t),null;case 31:if(t.memoizedState!==null){if(St(t),t.alternate===null)throw Error(c(340));Va()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(St(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));Va()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return D(Ge),null;case 4:return ye(),null;case 10:return ta(t.type),null;case 22:case 23:return St(t),fr(),e!==null&&D(Fa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ta(ke),null;case 25:return null;default:return null}}function wf(e,t){switch($u(t),t.tag){case 3:ta(ke),ye();break;case 26:case 27:case 5:mt(t);break;case 4:ye();break;case 31:t.memoizedState!==null&&St(t);break;case 13:St(t);break;case 19:D(Ge);break;case 10:ta(t.type);break;case 22:case 23:St(t),fr(),e!==null&&D(Fa);break;case 24:ta(ke)}}function xn(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var i=a.create,r=a.inst;l=i(),r.destroy=l}a=a.next}while(a!==n)}}catch(s){Ae(t,t.return,s)}}function Ta(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&e)===e){var r=l.inst,s=r.destroy;if(s!==void 0){r.destroy=void 0,n=t;var g=a,w=s;try{w()}catch(R){Ae(n,g,R)}}}l=l.next}while(l!==i)}}catch(R){Ae(t,t.return,R)}}function Tf(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{ps(t,a)}catch(l){Ae(e,e.return,l)}}}function Af(e,t,a){a.props=el(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){Ae(e,t,l)}}function Sn(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(n){Ae(e,t,n)}}function Zt(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){Ae(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){Ae(e,t,n)}else a.current=null}function Nf(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){Ae(e,e.return,n)}}function kr(e,t,a){try{var l=e.stateNode;Ap(l,e.type,a,t),l[ut]=t}catch(n){Ae(e,e.return,n)}}function Of(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Da(e.type)||e.tag===4}function Qr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Of(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Da(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zr(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=$t));else if(l!==4&&(l===27&&Da(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(Zr(e,t,a),e=e.sibling;e!==null;)Zr(e,t,a),e=e.sibling}function Di(e,t,a){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(l!==4&&(l===27&&Da(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Di(e,t,a),e=e.sibling;e!==null;)Di(e,t,a),e=e.sibling}function _f(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);at(t,l,a),t[Ie]=e,t[ut]=a}catch(i){Ae(e,e.return,i)}}var ua=!1,Ve=!1,Vr=!1,Rf=typeof WeakSet=="function"?WeakSet:Set,We=null;function up(e,t){if(e=e.containerInfo,ho=eu,e=Xc(e),Bu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var n=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var r=0,s=-1,g=-1,w=0,R=0,C=e,T=null;t:for(;;){for(var O;C!==a||n!==0&&C.nodeType!==3||(s=r+n),C!==i||l!==0&&C.nodeType!==3||(g=r+l),C.nodeType===3&&(r+=C.nodeValue.length),(O=C.firstChild)!==null;)T=C,C=O;for(;;){if(C===e)break t;if(T===a&&++w===n&&(s=r),T===i&&++R===l&&(g=r),(O=C.nextSibling)!==null)break;C=T,T=C.parentNode}C=O}a=s===-1||g===-1?null:{start:s,end:g}}else a=null}a=a||{start:0,end:0}}else a=null;for(po={focusedElem:e,selectionRange:a},eu=!1,We=t;We!==null;)if(t=We,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,We=e;else for(;We!==null;){switch(t=We,i=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)n=e[a],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,a=t,n=i.memoizedProps,i=i.memoizedState,l=a.stateNode;try{var Q=el(a.type,n);e=l.getSnapshotBeforeUpdate(Q,i),l.__reactInternalSnapshotBeforeUpdate=e}catch(ee){Ae(a,a.return,ee)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)yo(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":yo(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(c(163))}if(e=t.sibling,e!==null){e.return=t.return,We=e;break}We=t.return}}function Mf(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:oa(e,a),l&4&&xn(5,a);break;case 1:if(oa(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(r){Ae(a,a.return,r)}else{var n=el(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Ae(a,a.return,r)}}l&64&&Tf(a),l&512&&Sn(a,a.return);break;case 3:if(oa(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{ps(e,t)}catch(r){Ae(a,a.return,r)}}break;case 27:t===null&&l&4&&_f(a);case 26:case 5:oa(e,a),t===null&&l&4&&Nf(a),l&512&&Sn(a,a.return);break;case 12:oa(e,a);break;case 31:oa(e,a),l&4&&Uf(e,a);break;case 13:oa(e,a),l&4&&qf(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=pp.bind(null,a),Up(e,a))));break;case 22:if(l=a.memoizedState!==null||ua,!l){t=t!==null&&t.memoizedState!==null||Ve,n=ua;var i=Ve;ua=l,(Ve=t)&&!i?ca(e,a,(a.subtreeFlags&8772)!==0):oa(e,a),ua=n,Ve=i}break;case 30:break;default:oa(e,a)}}function Df(e){var t=e.alternate;t!==null&&(e.alternate=null,Df(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&ju(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var He=null,ot=!1;function ra(e,t,a){for(a=a.child;a!==null;)Cf(e,t,a),a=a.sibling}function Cf(e,t,a){if(gt&&typeof gt.onCommitFiberUnmount=="function")try{gt.onCommitFiberUnmount(Ql,a)}catch{}switch(a.tag){case 26:Ve||Zt(a,t),ra(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ve||Zt(a,t);var l=He,n=ot;Da(a.type)&&(He=a.stateNode,ot=!1),ra(e,t,a),_n(a.stateNode),He=l,ot=n;break;case 5:Ve||Zt(a,t);case 6:if(l=He,n=ot,He=null,ra(e,t,a),He=l,ot=n,He!==null)if(ot)try{(He.nodeType===9?He.body:He.nodeName==="HTML"?He.ownerDocument.body:He).removeChild(a.stateNode)}catch(i){Ae(a,t,i)}else try{He.removeChild(a.stateNode)}catch(i){Ae(a,t,i)}break;case 18:He!==null&&(ot?(e=He,Td(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Gl(e)):Td(He,a.stateNode));break;case 4:l=He,n=ot,He=a.stateNode.containerInfo,ot=!0,ra(e,t,a),He=l,ot=n;break;case 0:case 11:case 14:case 15:Ta(2,a,t),Ve||Ta(4,a,t),ra(e,t,a);break;case 1:Ve||(Zt(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&Af(a,t,l)),ra(e,t,a);break;case 21:ra(e,t,a);break;case 22:Ve=(l=Ve)||a.memoizedState!==null,ra(e,t,a),Ve=l;break;default:ra(e,t,a)}}function Uf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Gl(e)}catch(a){Ae(t,t.return,a)}}}function qf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Gl(e)}catch(a){Ae(t,t.return,a)}}function rp(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Rf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Rf),t;default:throw Error(c(435,e.tag))}}function Ci(e,t){var a=rp(e);t.forEach(function(l){if(!a.has(l)){a.add(l);var n=gp.bind(null,e,l);l.then(n,n)}})}function ct(e,t){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l],i=e,r=t,s=r;e:for(;s!==null;){switch(s.tag){case 27:if(Da(s.type)){He=s.stateNode,ot=!1;break e}break;case 5:He=s.stateNode,ot=!1;break e;case 3:case 4:He=s.stateNode.containerInfo,ot=!0;break e}s=s.return}if(He===null)throw Error(c(160));Cf(i,r,n),He=null,ot=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Hf(t,e),t=t.sibling}var Yt=null;function Hf(e,t){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ct(t,e),st(e),l&4&&(Ta(3,e,e.return),xn(3,e),Ta(5,e,e.return));break;case 1:ct(t,e),st(e),l&512&&(Ve||a===null||Zt(a,a.return)),l&64&&ua&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?l:a.concat(l))));break;case 26:var n=Yt;if(ct(t,e),st(e),l&512&&(Ve||a===null||Zt(a,a.return)),l&4){var i=a!==null?a.memoizedState:null;if(l=e.memoizedState,a===null)if(l===null)if(e.stateNode===null){e:{l=e.type,a=e.memoizedProps,n=n.ownerDocument||n;t:switch(l){case"title":i=n.getElementsByTagName("title")[0],(!i||i[Kl]||i[Ie]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=n.createElement(l),n.head.insertBefore(i,n.querySelector("head > title"))),at(i,l,a),i[Ie]=e,$e(i),l=i;break e;case"link":var r=Hd("link","href",n).get(l+(a.href||""));if(r){for(var s=0;s<r.length;s++)if(i=r[s],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(s,1);break t}}i=n.createElement(l),at(i,l,a),n.head.appendChild(i);break;case"meta":if(r=Hd("meta","content",n).get(l+(a.content||""))){for(s=0;s<r.length;s++)if(i=r[s],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(s,1);break t}}i=n.createElement(l),at(i,l,a),n.head.appendChild(i);break;default:throw Error(c(468,l))}i[Ie]=e,$e(i),l=i}e.stateNode=l}else Ld(n,e.type,e.stateNode);else e.stateNode=qd(n,l,e.memoizedProps);else i!==l?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,l===null?Ld(n,e.type,e.stateNode):qd(n,l,e.memoizedProps)):l===null&&e.stateNode!==null&&kr(e,e.memoizedProps,a.memoizedProps)}break;case 27:ct(t,e),st(e),l&512&&(Ve||a===null||Zt(a,a.return)),a!==null&&l&4&&kr(e,e.memoizedProps,a.memoizedProps);break;case 5:if(ct(t,e),st(e),l&512&&(Ve||a===null||Zt(a,a.return)),e.flags&32){n=e.stateNode;try{sl(n,"")}catch(Q){Ae(e,e.return,Q)}}l&4&&e.stateNode!=null&&(n=e.memoizedProps,kr(e,n,a!==null?a.memoizedProps:n)),l&1024&&(Vr=!0);break;case 6:if(ct(t,e),st(e),l&4){if(e.stateNode===null)throw Error(c(162));l=e.memoizedProps,a=e.stateNode;try{a.nodeValue=l}catch(Q){Ae(e,e.return,Q)}}break;case 3:if($i=null,n=Yt,Yt=Ji(t.containerInfo),ct(t,e),Yt=n,st(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Gl(t.containerInfo)}catch(Q){Ae(e,e.return,Q)}Vr&&(Vr=!1,Lf(e));break;case 4:l=Yt,Yt=Ji(e.stateNode.containerInfo),ct(t,e),st(e),Yt=l;break;case 12:ct(t,e),st(e);break;case 31:ct(t,e),st(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Ci(e,l)));break;case 13:ct(t,e),st(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(qi=pt()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Ci(e,l)));break;case 22:n=e.memoizedState!==null;var g=a!==null&&a.memoizedState!==null,w=ua,R=Ve;if(ua=w||n,Ve=R||g,ct(t,e),Ve=R,ua=w,st(e),l&8192)e:for(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(a===null||g||ua||Ve||tl(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){g=a=t;try{if(i=g.stateNode,n)r=i.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{s=g.stateNode;var C=g.memoizedProps.style,T=C!=null&&C.hasOwnProperty("display")?C.display:null;s.style.display=T==null||typeof T=="boolean"?"":(""+T).trim()}}catch(Q){Ae(g,g.return,Q)}}}else if(t.tag===6){if(a===null){g=t;try{g.stateNode.nodeValue=n?"":g.memoizedProps}catch(Q){Ae(g,g.return,Q)}}}else if(t.tag===18){if(a===null){g=t;try{var O=g.stateNode;n?Ad(O,!0):Ad(g.stateNode,!1)}catch(Q){Ae(g,g.return,Q)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}l&4&&(l=e.updateQueue,l!==null&&(a=l.retryQueue,a!==null&&(l.retryQueue=null,Ci(e,a))));break;case 19:ct(t,e),st(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,Ci(e,l)));break;case 30:break;case 21:break;default:ct(t,e),st(e)}}function st(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(Of(l)){a=l;break}l=l.return}if(a==null)throw Error(c(160));switch(a.tag){case 27:var n=a.stateNode,i=Qr(e);Di(e,i,n);break;case 5:var r=a.stateNode;a.flags&32&&(sl(r,""),a.flags&=-33);var s=Qr(e);Di(e,s,r);break;case 3:case 4:var g=a.stateNode.containerInfo,w=Qr(e);Zr(e,w,g);break;default:throw Error(c(161))}}catch(R){Ae(e,e.return,R)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Lf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Lf(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function oa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Mf(e,t.alternate,t),t=t.sibling}function tl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Ta(4,t,t.return),tl(t);break;case 1:Zt(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&Af(t,t.return,a),tl(t);break;case 27:_n(t.stateNode);case 26:case 5:Zt(t,t.return),tl(t);break;case 22:t.memoizedState===null&&tl(t);break;case 30:tl(t);break;default:tl(t)}e=e.sibling}}function ca(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var l=t.alternate,n=e,i=t,r=i.flags;switch(i.tag){case 0:case 11:case 15:ca(n,i,a),xn(4,i);break;case 1:if(ca(n,i,a),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(w){Ae(l,l.return,w)}if(l=i,n=l.updateQueue,n!==null){var s=l.stateNode;try{var g=n.shared.hiddenCallbacks;if(g!==null)for(n.shared.hiddenCallbacks=null,n=0;n<g.length;n++)hs(g[n],s)}catch(w){Ae(l,l.return,w)}}a&&r&64&&Tf(i),Sn(i,i.return);break;case 27:_f(i);case 26:case 5:ca(n,i,a),a&&l===null&&r&4&&Nf(i),Sn(i,i.return);break;case 12:ca(n,i,a);break;case 31:ca(n,i,a),a&&r&4&&Uf(n,i);break;case 13:ca(n,i,a),a&&r&4&&qf(n,i);break;case 22:i.memoizedState===null&&ca(n,i,a),Sn(i,i.return);break;case 30:break;default:ca(n,i,a)}t=t.sibling}}function Kr(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&rn(a))}function Jr(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&rn(e))}function Gt(e,t,a,l){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Bf(e,t,a,l),t=t.sibling}function Bf(e,t,a,l){var n=t.flags;switch(t.tag){case 0:case 11:case 15:Gt(e,t,a,l),n&2048&&xn(9,t);break;case 1:Gt(e,t,a,l);break;case 3:Gt(e,t,a,l),n&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&rn(e)));break;case 12:if(n&2048){Gt(e,t,a,l),e=t.stateNode;try{var i=t.memoizedProps,r=i.id,s=i.onPostCommit;typeof s=="function"&&s(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(g){Ae(t,t.return,g)}}else Gt(e,t,a,l);break;case 31:Gt(e,t,a,l);break;case 13:Gt(e,t,a,l);break;case 23:break;case 22:i=t.stateNode,r=t.alternate,t.memoizedState!==null?i._visibility&2?Gt(e,t,a,l):jn(e,t):i._visibility&2?Gt(e,t,a,l):(i._visibility|=2,_l(e,t,a,l,(t.subtreeFlags&10256)!==0||!1)),n&2048&&Kr(r,t);break;case 24:Gt(e,t,a,l),n&2048&&Jr(t.alternate,t);break;default:Gt(e,t,a,l)}}function _l(e,t,a,l,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,r=t,s=a,g=l,w=r.flags;switch(r.tag){case 0:case 11:case 15:_l(i,r,s,g,n),xn(8,r);break;case 23:break;case 22:var R=r.stateNode;r.memoizedState!==null?R._visibility&2?_l(i,r,s,g,n):jn(i,r):(R._visibility|=2,_l(i,r,s,g,n)),n&&w&2048&&Kr(r.alternate,r);break;case 24:_l(i,r,s,g,n),n&&w&2048&&Jr(r.alternate,r);break;default:_l(i,r,s,g,n)}t=t.sibling}}function jn(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:jn(a,l),n&2048&&Kr(l.alternate,l);break;case 24:jn(a,l),n&2048&&Jr(l.alternate,l);break;default:jn(a,l)}t=t.sibling}}var En=8192;function Rl(e,t,a){if(e.subtreeFlags&En)for(e=e.child;e!==null;)Yf(e,t,a),e=e.sibling}function Yf(e,t,a){switch(e.tag){case 26:Rl(e,t,a),e.flags&En&&e.memoizedState!==null&&Kp(a,Yt,e.memoizedState,e.memoizedProps);break;case 5:Rl(e,t,a);break;case 3:case 4:var l=Yt;Yt=Ji(e.stateNode.containerInfo),Rl(e,t,a),Yt=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=En,En=16777216,Rl(e,t,a),En=l):Rl(e,t,a));break;default:Rl(e,t,a)}}function Gf(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function zn(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];We=l,kf(l,e)}Gf(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xf(e),e=e.sibling}function Xf(e){switch(e.tag){case 0:case 11:case 15:zn(e),e.flags&2048&&Ta(9,e,e.return);break;case 3:zn(e);break;case 12:zn(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ui(e)):zn(e);break;default:zn(e)}}function Ui(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];We=l,kf(l,e)}Gf(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ta(8,t,t.return),Ui(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Ui(t));break;default:Ui(t)}e=e.sibling}}function kf(e,t){for(;We!==null;){var a=We;switch(a.tag){case 0:case 11:case 15:Ta(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:rn(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,We=l;else e:for(a=e;We!==null;){l=We;var n=l.sibling,i=l.return;if(Df(l),l===a){We=null;break e}if(n!==null){n.return=i,We=n;break e}We=i}}}var op={getCacheForType:function(e){var t=et(ke),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return et(ke).controller.signal}},cp=typeof WeakMap=="function"?WeakMap:Map,we=0,Me=null,fe=null,pe=0,Te=0,jt=null,Aa=!1,Ml=!1,Fr=!1,sa=0,Ye=0,Na=0,al=0,$r=0,Et=0,Dl=0,wn=null,ft=null,Wr=!1,qi=0,Qf=0,Hi=1/0,Li=null,Oa=null,Je=0,_a=null,Cl=null,fa=0,Ir=0,Pr=null,Zf=null,Tn=0,eo=null;function zt(){return(we&2)!==0&&pe!==0?pe&-pe:_.T!==null?uo():uc()}function Vf(){if(Et===0)if((pe&536870912)===0||be){var e=Vn;Vn<<=1,(Vn&3932160)===0&&(Vn=262144),Et=e}else Et=536870912;return e=xt.current,e!==null&&(e.flags|=32),Et}function dt(e,t,a){(e===Me&&(Te===2||Te===9)||e.cancelPendingCommit!==null)&&(Ul(e,0),Ra(e,pe,Et,!1)),Vl(e,a),((we&2)===0||e!==Me)&&(e===Me&&((we&2)===0&&(al|=a),Ye===4&&Ra(e,pe,Et,!1)),Vt(e))}function Kf(e,t,a){if((we&6)!==0)throw Error(c(327));var l=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Zl(e,t),n=l?dp(e,t):ao(e,t,!0),i=l;do{if(n===0){Ml&&!l&&Ra(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!sp(a)){n=ao(e,t,!1),i=!1;continue}if(n===2){if(i=t,e.errorRecoveryDisabledLanes&i)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var s=e;n=wn;var g=s.current.memoizedState.isDehydrated;if(g&&(Ul(s,r).flags|=256),r=ao(s,r,!1),r!==2){if(Fr&&!g){s.errorRecoveryDisabledLanes|=i,al|=i,n=4;break e}i=ft,ft=n,i!==null&&(ft===null?ft=i:ft.push.apply(ft,i))}n=r}if(i=!1,n!==2)continue}}if(n===1){Ul(e,0),Ra(e,t,0,!0);break}e:{switch(l=e,i=n,i){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t)break;case 6:Ra(l,t,Et,!Aa);break e;case 2:ft=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(n=qi+300-pt(),10<n)){if(Ra(l,t,Et,!Aa),Jn(l,0,!0)!==0)break e;fa=t,l.timeoutHandle=zd(Jf.bind(null,l,a,ft,Li,Wr,t,Et,al,Dl,Aa,i,"Throttled",-0,0),n);break e}Jf(l,a,ft,Li,Wr,t,Et,al,Dl,Aa,i,null,-0,0)}}break}while(!0);Vt(e)}function Jf(e,t,a,l,n,i,r,s,g,w,R,C,T,O){if(e.timeoutHandle=-1,C=t.subtreeFlags,C&8192||(C&16785408)===16785408){C={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:$t},Yf(t,i,C);var Q=(i&62914560)===i?qi-pt():(i&4194048)===i?Qf-pt():0;if(Q=Jp(C,Q),Q!==null){fa=i,e.cancelPendingCommit=Q(ad.bind(null,e,t,i,a,l,n,r,s,g,R,C,null,T,O)),Ra(e,i,r,!w);return}}ad(e,t,i,a,l,n,r,s,g)}function sp(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],i=n.getSnapshot;n=n.value;try{if(!yt(i(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ra(e,t,a,l){t&=~$r,t&=~al,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var i=31-vt(n),r=1<<i;l[i]=-1,n&=~r}a!==0&&lc(e,a,t)}function Bi(){return(we&6)===0?(An(0),!1):!0}function to(){if(fe!==null){if(Te===0)var e=fe.return;else e=fe,ea=Ka=null,vr(e),wl=null,cn=0,e=fe;for(;e!==null;)wf(e.alternate,e),e=e.return;fe=null}}function Ul(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,_p(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),fa=0,to(),Me=e,fe=a=It(e.current,null),pe=t,Te=0,jt=null,Aa=!1,Ml=Zl(e,t),Fr=!1,Dl=Et=$r=al=Na=Ye=0,ft=wn=null,Wr=!1,(t&8)!==0&&(t|=t&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=t;0<l;){var n=31-vt(l),i=1<<n;t|=e[n],l&=~i}return sa=t,ui(),a}function Ff(e,t){ue=null,_.H=vn,t===zl||t===hi?(t=ss(),Te=3):t===ir?(t=ss(),Te=4):Te=t===Dr?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,jt=t,fe===null&&(Ye=1,Ni(e,Rt(t,e.current)))}function $f(){var e=xt.current;return e===null?!0:(pe&4194048)===pe?Ut===null:(pe&62914560)===pe||(pe&536870912)!==0?e===Ut:!1}function Wf(){var e=_.H;return _.H=vn,e===null?vn:e}function If(){var e=_.A;return _.A=op,e}function Yi(){Ye=4,Aa||(pe&4194048)!==pe&&xt.current!==null||(Ml=!0),(Na&134217727)===0&&(al&134217727)===0||Me===null||Ra(Me,pe,Et,!1)}function ao(e,t,a){var l=we;we|=2;var n=Wf(),i=If();(Me!==e||pe!==t)&&(Li=null,Ul(e,t)),t=!1;var r=Ye;e:do try{if(Te!==0&&fe!==null){var s=fe,g=jt;switch(Te){case 8:to(),r=6;break e;case 3:case 2:case 9:case 6:xt.current===null&&(t=!0);var w=Te;if(Te=0,jt=null,ql(e,s,g,w),a&&Ml){r=0;break e}break;default:w=Te,Te=0,jt=null,ql(e,s,g,w)}}fp(),r=Ye;break}catch(R){Ff(e,R)}while(!0);return t&&e.shellSuspendCounter++,ea=Ka=null,we=l,_.H=n,_.A=i,fe===null&&(Me=null,pe=0,ui()),r}function fp(){for(;fe!==null;)Pf(fe)}function dp(e,t){var a=we;we|=2;var l=Wf(),n=If();Me!==e||pe!==t?(Li=null,Hi=pt()+500,Ul(e,t)):Ml=Zl(e,t);e:do try{if(Te!==0&&fe!==null){t=fe;var i=jt;t:switch(Te){case 1:Te=0,jt=null,ql(e,t,i,1);break;case 2:case 9:if(os(i)){Te=0,jt=null,ed(t);break}t=function(){Te!==2&&Te!==9||Me!==e||(Te=7),Vt(e)},i.then(t,t);break e;case 3:Te=7;break e;case 4:Te=5;break e;case 7:os(i)?(Te=0,jt=null,ed(t)):(Te=0,jt=null,ql(e,t,i,7));break;case 5:var r=null;switch(fe.tag){case 26:r=fe.memoizedState;case 5:case 27:var s=fe;if(r?Bd(r):s.stateNode.complete){Te=0,jt=null;var g=s.sibling;if(g!==null)fe=g;else{var w=s.return;w!==null?(fe=w,Gi(w)):fe=null}break t}}Te=0,jt=null,ql(e,t,i,5);break;case 6:Te=0,jt=null,ql(e,t,i,6);break;case 8:to(),Ye=6;break e;default:throw Error(c(462))}}mp();break}catch(R){Ff(e,R)}while(!0);return ea=Ka=null,_.H=l,_.A=n,we=a,fe!==null?0:(Me=null,pe=0,ui(),Ye)}function mp(){for(;fe!==null&&!qm();)Pf(fe)}function Pf(e){var t=Ef(e.alternate,e,sa);e.memoizedProps=e.pendingProps,t===null?Gi(e):fe=t}function ed(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=vf(a,t,t.pendingProps,t.type,void 0,pe);break;case 11:t=vf(a,t,t.pendingProps,t.type.render,t.ref,pe);break;case 5:vr(t);default:wf(a,t),t=fe=Wc(t,sa),t=Ef(a,t,sa)}e.memoizedProps=e.pendingProps,t===null?Gi(e):fe=t}function ql(e,t,a,l){ea=Ka=null,vr(t),wl=null,cn=0;var n=t.return;try{if(tp(e,n,t,a,pe)){Ye=1,Ni(e,Rt(a,e.current)),fe=null;return}}catch(i){if(n!==null)throw fe=n,i;Ye=1,Ni(e,Rt(a,e.current)),fe=null;return}t.flags&32768?(be||l===1?e=!0:Ml||(pe&536870912)!==0?e=!1:(Aa=e=!0,(l===2||l===9||l===3||l===6)&&(l=xt.current,l!==null&&l.tag===13&&(l.flags|=16384))),td(t,e)):Gi(t)}function Gi(e){var t=e;do{if((t.flags&32768)!==0){td(t,Aa);return}e=t.return;var a=np(t.alternate,t,sa);if(a!==null){fe=a;return}if(t=t.sibling,t!==null){fe=t;return}fe=t=e}while(t!==null);Ye===0&&(Ye=5)}function td(e,t){do{var a=ip(e.alternate,e);if(a!==null){a.flags&=32767,fe=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){fe=e;return}fe=e=a}while(e!==null);Ye=6,fe=null}function ad(e,t,a,l,n,i,r,s,g){e.cancelPendingCommit=null;do Xi();while(Je!==0);if((we&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));if(i=t.lanes|t.childLanes,i|=Qu,Vm(e,a,i,r,s,g),e===Me&&(fe=Me=null,pe=0),Cl=t,_a=e,fa=a,Ir=i,Pr=n,Zf=l,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,vp(Qn,function(){return rd(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=_.T,_.T=null,n=B.p,B.p=2,r=we,we|=4;try{up(e,t,a)}finally{we=r,B.p=n,_.T=l}}Je=1,ld(),nd(),id()}}function ld(){if(Je===1){Je=0;var e=_a,t=Cl,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=_.T,_.T=null;var l=B.p;B.p=2;var n=we;we|=4;try{Hf(t,e);var i=po,r=Xc(e.containerInfo),s=i.focusedElem,g=i.selectionRange;if(r!==s&&s&&s.ownerDocument&&Gc(s.ownerDocument.documentElement,s)){if(g!==null&&Bu(s)){var w=g.start,R=g.end;if(R===void 0&&(R=w),"selectionStart"in s)s.selectionStart=w,s.selectionEnd=Math.min(R,s.value.length);else{var C=s.ownerDocument||document,T=C&&C.defaultView||window;if(T.getSelection){var O=T.getSelection(),Q=s.textContent.length,ee=Math.min(g.start,Q),Re=g.end===void 0?ee:Math.min(g.end,Q);!O.extend&&ee>Re&&(r=Re,Re=ee,ee=r);var j=Yc(s,ee),b=Yc(s,Re);if(j&&b&&(O.rangeCount!==1||O.anchorNode!==j.node||O.anchorOffset!==j.offset||O.focusNode!==b.node||O.focusOffset!==b.offset)){var z=C.createRange();z.setStart(j.node,j.offset),O.removeAllRanges(),ee>Re?(O.addRange(z),O.extend(b.node,b.offset)):(z.setEnd(b.node,b.offset),O.addRange(z))}}}}for(C=[],O=s;O=O.parentNode;)O.nodeType===1&&C.push({element:O,left:O.scrollLeft,top:O.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<C.length;s++){var M=C[s];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}eu=!!ho,po=ho=null}finally{we=n,B.p=l,_.T=a}}e.current=t,Je=2}}function nd(){if(Je===2){Je=0;var e=_a,t=Cl,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=_.T,_.T=null;var l=B.p;B.p=2;var n=we;we|=4;try{Mf(e,t.alternate,t)}finally{we=n,B.p=l,_.T=a}}Je=3}}function id(){if(Je===4||Je===3){Je=0,Hm();var e=_a,t=Cl,a=fa,l=Zf;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Je=5:(Je=0,Cl=_a=null,ud(e,e.pendingLanes));var n=e.pendingLanes;if(n===0&&(Oa=null),xu(a),t=t.stateNode,gt&&typeof gt.onCommitFiberRoot=="function")try{gt.onCommitFiberRoot(Ql,t,void 0,(t.current.flags&128)===128)}catch{}if(l!==null){t=_.T,n=B.p,B.p=2,_.T=null;try{for(var i=e.onRecoverableError,r=0;r<l.length;r++){var s=l[r];i(s.value,{componentStack:s.stack})}}finally{_.T=t,B.p=n}}(fa&3)!==0&&Xi(),Vt(e),n=e.pendingLanes,(a&261930)!==0&&(n&42)!==0?e===eo?Tn++:(Tn=0,eo=e):Tn=0,An(0)}}function ud(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,rn(t)))}function Xi(){return ld(),nd(),id(),rd()}function rd(){if(Je!==5)return!1;var e=_a,t=Ir;Ir=0;var a=xu(fa),l=_.T,n=B.p;try{B.p=32>a?32:a,_.T=null,a=Pr,Pr=null;var i=_a,r=fa;if(Je=0,Cl=_a=null,fa=0,(we&6)!==0)throw Error(c(331));var s=we;if(we|=4,Xf(i.current),Bf(i,i.current,r,a),we=s,An(0,!1),gt&&typeof gt.onPostCommitFiberRoot=="function")try{gt.onPostCommitFiberRoot(Ql,i)}catch{}return!0}finally{B.p=n,_.T=l,ud(e,t)}}function od(e,t,a){t=Rt(a,t),t=Mr(e.stateNode,t,2),e=Ea(e,t,2),e!==null&&(Vl(e,2),Vt(e))}function Ae(e,t,a){if(e.tag===3)od(e,e,a);else for(;t!==null;){if(t.tag===3){od(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Oa===null||!Oa.has(l))){e=Rt(a,e),a=cf(2),l=Ea(t,a,2),l!==null&&(sf(a,l,t,e),Vl(l,2),Vt(l));break}}t=t.return}}function lo(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new cp;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||(Fr=!0,n.add(a),e=hp.bind(null,e,t,a),t.then(e,e))}function hp(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Me===e&&(pe&a)===a&&(Ye===4||Ye===3&&(pe&62914560)===pe&&300>pt()-qi?(we&2)===0&&Ul(e,0):$r|=a,Dl===pe&&(Dl=0)),Vt(e)}function cd(e,t){t===0&&(t=ac()),e=Qa(e,t),e!==null&&(Vl(e,t),Vt(e))}function pp(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),cd(e,a)}function gp(e,t){var a=0;switch(e.tag){case 31:case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(c(314))}l!==null&&l.delete(t),cd(e,a)}function vp(e,t){return gu(e,t)}var ki=null,Hl=null,no=!1,Qi=!1,io=!1,Ma=0;function Vt(e){e!==Hl&&e.next===null&&(Hl===null?ki=Hl=e:Hl=Hl.next=e),Qi=!0,no||(no=!0,bp())}function An(e,t){if(!io&&Qi){io=!0;do for(var a=!1,l=ki;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var r=l.suspendedLanes,s=l.pingedLanes;i=(1<<31-vt(42|e)+1)-1,i&=n&~(r&~s),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,md(l,i))}else i=pe,i=Jn(l,l===Me?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||Zl(l,i)||(a=!0,md(l,i));l=l.next}while(a);io=!1}}function yp(){sd()}function sd(){Qi=no=!1;var e=0;Ma!==0&&Op()&&(e=Ma);for(var t=pt(),a=null,l=ki;l!==null;){var n=l.next,i=fd(l,t);i===0?(l.next=null,a===null?ki=n:a.next=n,n===null&&(Hl=a)):(a=l,(e!==0||(i&3)!==0)&&(Qi=!0)),l=n}Je!==0&&Je!==5||An(e),Ma!==0&&(Ma=0)}function fd(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var r=31-vt(i),s=1<<r,g=n[r];g===-1?((s&a)===0||(s&l)!==0)&&(n[r]=Zm(s,t)):g<=t&&(e.expiredLanes|=s),i&=~s}if(t=Me,a=pe,a=Jn(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(Te===2||Te===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&vu(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Zl(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&vu(l),xu(a)){case 2:case 8:a=ec;break;case 32:a=Qn;break;case 268435456:a=tc;break;default:a=Qn}return l=dd.bind(null,e),a=gu(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&vu(l),e.callbackPriority=2,e.callbackNode=null,2}function dd(e,t){if(Je!==0&&Je!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Xi()&&e.callbackNode!==a)return null;var l=pe;return l=Jn(e,e===Me?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Kf(e,l,t),fd(e,pt()),e.callbackNode!=null&&e.callbackNode===a?dd.bind(null,e):null)}function md(e,t){if(Xi())return null;Kf(e,t,!0)}function bp(){Rp(function(){(we&6)!==0?gu(Po,yp):sd()})}function uo(){if(Ma===0){var e=jl;e===0&&(e=Zn,Zn<<=1,(Zn&261888)===0&&(Zn=256)),Ma=e}return Ma}function hd(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:In(""+e)}function pd(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function xp(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var i=hd((n[ut]||null).action),r=l.submitter;r&&(t=(t=r[ut]||null)?hd(t.formAction):r.getAttribute("formAction"),t!==null&&(i=t,r=null));var s=new ai("action","action",null,l,n);e.push({event:s,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Ma!==0){var g=r?pd(n,r):new FormData(n);Tr(a,{pending:!0,data:g,method:n.method,action:i},null,g)}}else typeof i=="function"&&(s.preventDefault(),g=r?pd(n,r):new FormData(n),Tr(a,{pending:!0,data:g,method:n.method,action:i},i,g))},currentTarget:n}]})}}for(var ro=0;ro<ku.length;ro++){var oo=ku[ro],Sp=oo.toLowerCase(),jp=oo[0].toUpperCase()+oo.slice(1);Bt(Sp,"on"+jp)}Bt(Zc,"onAnimationEnd"),Bt(Vc,"onAnimationIteration"),Bt(Kc,"onAnimationStart"),Bt("dblclick","onDoubleClick"),Bt("focusin","onFocus"),Bt("focusout","onBlur"),Bt(Lh,"onTransitionRun"),Bt(Bh,"onTransitionStart"),Bt(Yh,"onTransitionCancel"),Bt(Jc,"onTransitionEnd"),ol("onMouseEnter",["mouseout","mouseover"]),ol("onMouseLeave",["mouseout","mouseover"]),ol("onPointerEnter",["pointerout","pointerover"]),ol("onPointerLeave",["pointerout","pointerover"]),Ya("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ya("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ya("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ya("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ya("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ya("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Nn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ep=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Nn));function gd(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var i=void 0;if(t)for(var r=l.length-1;0<=r;r--){var s=l[r],g=s.instance,w=s.currentTarget;if(s=s.listener,g!==i&&n.isPropagationStopped())break e;i=s,n.currentTarget=w;try{i(n)}catch(R){ii(R)}n.currentTarget=null,i=g}else for(r=0;r<l.length;r++){if(s=l[r],g=s.instance,w=s.currentTarget,s=s.listener,g!==i&&n.isPropagationStopped())break e;i=s,n.currentTarget=w;try{i(n)}catch(R){ii(R)}n.currentTarget=null,i=g}}}}function de(e,t){var a=t[Su];a===void 0&&(a=t[Su]=new Set);var l=e+"__bubble";a.has(l)||(vd(t,e,2,!1),a.add(l))}function co(e,t,a){var l=0;t&&(l|=4),vd(a,e,l,t)}var Zi="_reactListening"+Math.random().toString(36).slice(2);function so(e){if(!e[Zi]){e[Zi]=!0,cc.forEach(function(a){a!=="selectionchange"&&(Ep.has(a)||co(a,!1,e),co(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Zi]||(t[Zi]=!0,co("selectionchange",!1,t))}}function vd(e,t,a,l){switch(Vd(t)){case 2:var n=Wp;break;case 8:n=Ip;break;default:n=To}a=n.bind(null,t,a,e),n=void 0,!_u||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function fo(e,t,a,l,n){var i=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var r=l.tag;if(r===3||r===4){var s=l.stateNode.containerInfo;if(s===n)break;if(r===4)for(r=l.return;r!==null;){var g=r.tag;if((g===3||g===4)&&r.stateNode.containerInfo===n)return;r=r.return}for(;s!==null;){if(r=il(s),r===null)return;if(g=r.tag,g===5||g===6||g===26||g===27){l=i=r;continue e}s=s.parentNode}}l=l.return}Sc(function(){var w=i,R=Nu(a),C=[];e:{var T=Fc.get(e);if(T!==void 0){var O=ai,Q=e;switch(e){case"keypress":if(ei(a)===0)break e;case"keydown":case"keyup":O=gh;break;case"focusin":Q="focus",O=Cu;break;case"focusout":Q="blur",O=Cu;break;case"beforeblur":case"afterblur":O=Cu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":O=zc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":O=nh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":O=bh;break;case Zc:case Vc:case Kc:O=rh;break;case Jc:O=Sh;break;case"scroll":case"scrollend":O=ah;break;case"wheel":O=Eh;break;case"copy":case"cut":case"paste":O=ch;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":O=Tc;break;case"toggle":case"beforetoggle":O=wh}var ee=(t&4)!==0,Re=!ee&&(e==="scroll"||e==="scrollend"),j=ee?T!==null?T+"Capture":null:T;ee=[];for(var b=w,z;b!==null;){var M=b;if(z=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||z===null||j===null||(M=Fl(b,j),M!=null&&ee.push(On(b,M,z))),Re)break;b=b.return}0<ee.length&&(T=new O(T,Q,null,a,R),C.push({event:T,listeners:ee}))}}if((t&7)===0){e:{if(T=e==="mouseover"||e==="pointerover",O=e==="mouseout"||e==="pointerout",T&&a!==Au&&(Q=a.relatedTarget||a.fromElement)&&(il(Q)||Q[nl]))break e;if((O||T)&&(T=R.window===R?R:(T=R.ownerDocument)?T.defaultView||T.parentWindow:window,O?(Q=a.relatedTarget||a.toElement,O=w,Q=Q?il(Q):null,Q!==null&&(Re=h(Q),ee=Q.tag,Q!==Re||ee!==5&&ee!==27&&ee!==6)&&(Q=null)):(O=null,Q=w),O!==Q)){if(ee=zc,M="onMouseLeave",j="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(ee=Tc,M="onPointerLeave",j="onPointerEnter",b="pointer"),Re=O==null?T:Jl(O),z=Q==null?T:Jl(Q),T=new ee(M,b+"leave",O,a,R),T.target=Re,T.relatedTarget=z,M=null,il(R)===w&&(ee=new ee(j,b+"enter",Q,a,R),ee.target=z,ee.relatedTarget=Re,M=ee),Re=M,O&&Q)t:{for(ee=zp,j=O,b=Q,z=0,M=j;M;M=ee(M))z++;M=0;for(var $=b;$;$=ee($))M++;for(;0<z-M;)j=ee(j),z--;for(;0<M-z;)b=ee(b),M--;for(;z--;){if(j===b||b!==null&&j===b.alternate){ee=j;break t}j=ee(j),b=ee(b)}ee=null}else ee=null;O!==null&&yd(C,T,O,ee,!1),Q!==null&&Re!==null&&yd(C,Re,Q,ee,!0)}}e:{if(T=w?Jl(w):window,O=T.nodeName&&T.nodeName.toLowerCase(),O==="select"||O==="input"&&T.type==="file")var Ee=Cc;else if(Mc(T))if(Uc)Ee=Uh;else{Ee=Dh;var V=Mh}else O=T.nodeName,!O||O.toLowerCase()!=="input"||T.type!=="checkbox"&&T.type!=="radio"?w&&Tu(w.elementType)&&(Ee=Cc):Ee=Ch;if(Ee&&(Ee=Ee(e,w))){Dc(C,Ee,a,R);break e}V&&V(e,T,w),e==="focusout"&&w&&T.type==="number"&&w.memoizedProps.value!=null&&wu(T,"number",T.value)}switch(V=w?Jl(w):window,e){case"focusin":(Mc(V)||V.contentEditable==="true")&&(hl=V,Yu=w,ln=null);break;case"focusout":ln=Yu=hl=null;break;case"mousedown":Gu=!0;break;case"contextmenu":case"mouseup":case"dragend":Gu=!1,kc(C,a,R);break;case"selectionchange":if(Hh)break;case"keydown":case"keyup":kc(C,a,R)}var oe;if(qu)e:{switch(e){case"compositionstart":var ge="onCompositionStart";break e;case"compositionend":ge="onCompositionEnd";break e;case"compositionupdate":ge="onCompositionUpdate";break e}ge=void 0}else ml?_c(e,a)&&(ge="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ge="onCompositionStart");ge&&(Ac&&a.locale!=="ko"&&(ml||ge!=="onCompositionStart"?ge==="onCompositionEnd"&&ml&&(oe=jc()):(ga=R,Ru="value"in ga?ga.value:ga.textContent,ml=!0)),V=Vi(w,ge),0<V.length&&(ge=new wc(ge,e,null,a,R),C.push({event:ge,listeners:V}),oe?ge.data=oe:(oe=Rc(a),oe!==null&&(ge.data=oe)))),(oe=Ah?Nh(e,a):Oh(e,a))&&(ge=Vi(w,"onBeforeInput"),0<ge.length&&(V=new wc("onBeforeInput","beforeinput",null,a,R),C.push({event:V,listeners:ge}),V.data=oe)),xp(C,e,w,a,R)}gd(C,t)})}function On(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Vi(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=Fl(e,a),n!=null&&l.unshift(On(e,n,i)),n=Fl(e,t),n!=null&&l.push(On(e,n,i))),e.tag===3)return l;e=e.return}return[]}function zp(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function yd(e,t,a,l,n){for(var i=t._reactName,r=[];a!==null&&a!==l;){var s=a,g=s.alternate,w=s.stateNode;if(s=s.tag,g!==null&&g===l)break;s!==5&&s!==26&&s!==27||w===null||(g=w,n?(w=Fl(a,i),w!=null&&r.unshift(On(a,w,g))):n||(w=Fl(a,i),w!=null&&r.push(On(a,w,g)))),a=a.return}r.length!==0&&e.push({event:t,listeners:r})}var wp=/\r\n?/g,Tp=/\u0000|\uFFFD/g;function bd(e){return(typeof e=="string"?e:""+e).replace(wp,`
`).replace(Tp,"")}function xd(e,t){return t=bd(t),bd(e)===t}function _e(e,t,a,l,n,i){switch(a){case"children":typeof l=="string"?t==="body"||t==="textarea"&&l===""||sl(e,l):(typeof l=="number"||typeof l=="bigint")&&t!=="body"&&sl(e,""+l);break;case"className":$n(e,"class",l);break;case"tabIndex":$n(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":$n(e,a,l);break;case"style":bc(e,l,i);break;case"data":if(t!=="object"){$n(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=In(""+l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&_e(e,t,"name",n.name,n,null),_e(e,t,"formEncType",n.formEncType,n,null),_e(e,t,"formMethod",n.formMethod,n,null),_e(e,t,"formTarget",n.formTarget,n,null)):(_e(e,t,"encType",n.encType,n,null),_e(e,t,"method",n.method,n,null),_e(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=In(""+l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=$t);break;case"onScroll":l!=null&&de("scroll",e);break;case"onScrollEnd":l!=null&&de("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=In(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""+l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":de("beforetoggle",e),de("toggle",e),Fn(e,"popover",l);break;case"xlinkActuate":Ft(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Ft(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Ft(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Ft(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Ft(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Ft(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Ft(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Ft(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Ft(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Fn(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=eh.get(a)||a,Fn(e,a,l))}}function mo(e,t,a,l,n,i){switch(a){case"style":bc(e,l,i);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"children":typeof l=="string"?sl(e,l):(typeof l=="number"||typeof l=="bigint")&&sl(e,""+l);break;case"onScroll":l!=null&&de("scroll",e);break;case"onScrollEnd":l!=null&&de("scrollend",e);break;case"onClick":l!=null&&(e.onclick=$t);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!sc.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),t=a.slice(2,n?a.length-7:void 0),i=e[ut]||null,i=i!=null?i[a]:null,typeof i=="function"&&e.removeEventListener(t,i,n),typeof l=="function")){typeof i!="function"&&i!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,l,n);break e}a in e?e[a]=l:l===!0?e.setAttribute(a,""):Fn(e,a,l)}}}function at(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",e),de("load",e);var l=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var r=a[i];if(r!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:_e(e,t,i,r,a,null)}}n&&_e(e,t,"srcSet",a.srcSet,a,null),l&&_e(e,t,"src",a.src,a,null);return;case"input":de("invalid",e);var s=i=r=n=null,g=null,w=null;for(l in a)if(a.hasOwnProperty(l)){var R=a[l];if(R!=null)switch(l){case"name":n=R;break;case"type":r=R;break;case"checked":g=R;break;case"defaultChecked":w=R;break;case"value":i=R;break;case"defaultValue":s=R;break;case"children":case"dangerouslySetInnerHTML":if(R!=null)throw Error(c(137,t));break;default:_e(e,t,l,R,a,null)}}pc(e,i,s,g,w,r,n,!1);return;case"select":de("invalid",e),l=r=i=null;for(n in a)if(a.hasOwnProperty(n)&&(s=a[n],s!=null))switch(n){case"value":i=s;break;case"defaultValue":r=s;break;case"multiple":l=s;default:_e(e,t,n,s,a,null)}t=i,a=r,e.multiple=!!l,t!=null?cl(e,!!l,t,!1):a!=null&&cl(e,!!l,a,!0);return;case"textarea":de("invalid",e),i=n=l=null;for(r in a)if(a.hasOwnProperty(r)&&(s=a[r],s!=null))switch(r){case"value":l=s;break;case"defaultValue":n=s;break;case"children":i=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(c(91));break;default:_e(e,t,r,s,a,null)}vc(e,l,n,i);return;case"option":for(g in a)a.hasOwnProperty(g)&&(l=a[g],l!=null)&&(g==="selected"?e.selected=l&&typeof l!="function"&&typeof l!="symbol":_e(e,t,g,l,a,null));return;case"dialog":de("beforetoggle",e),de("toggle",e),de("cancel",e),de("close",e);break;case"iframe":case"object":de("load",e);break;case"video":case"audio":for(l=0;l<Nn.length;l++)de(Nn[l],e);break;case"image":de("error",e),de("load",e);break;case"details":de("toggle",e);break;case"embed":case"source":case"link":de("error",e),de("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(w in a)if(a.hasOwnProperty(w)&&(l=a[w],l!=null))switch(w){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:_e(e,t,w,l,a,null)}return;default:if(Tu(t)){for(R in a)a.hasOwnProperty(R)&&(l=a[R],l!==void 0&&mo(e,t,R,l,a,void 0));return}}for(s in a)a.hasOwnProperty(s)&&(l=a[s],l!=null&&_e(e,t,s,l,a,null))}function Ap(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,r=null,s=null,g=null,w=null,R=null;for(O in a){var C=a[O];if(a.hasOwnProperty(O)&&C!=null)switch(O){case"checked":break;case"value":break;case"defaultValue":g=C;default:l.hasOwnProperty(O)||_e(e,t,O,null,l,C)}}for(var T in l){var O=l[T];if(C=a[T],l.hasOwnProperty(T)&&(O!=null||C!=null))switch(T){case"type":i=O;break;case"name":n=O;break;case"checked":w=O;break;case"defaultChecked":R=O;break;case"value":r=O;break;case"defaultValue":s=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(c(137,t));break;default:O!==C&&_e(e,t,T,O,l,C)}}zu(e,r,s,g,w,R,i,n);return;case"select":O=r=s=T=null;for(i in a)if(g=a[i],a.hasOwnProperty(i)&&g!=null)switch(i){case"value":break;case"multiple":O=g;default:l.hasOwnProperty(i)||_e(e,t,i,null,l,g)}for(n in l)if(i=l[n],g=a[n],l.hasOwnProperty(n)&&(i!=null||g!=null))switch(n){case"value":T=i;break;case"defaultValue":s=i;break;case"multiple":r=i;default:i!==g&&_e(e,t,n,i,l,g)}t=s,a=r,l=O,T!=null?cl(e,!!a,T,!1):!!l!=!!a&&(t!=null?cl(e,!!a,t,!0):cl(e,!!a,a?[]:"",!1));return;case"textarea":O=T=null;for(s in a)if(n=a[s],a.hasOwnProperty(s)&&n!=null&&!l.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:_e(e,t,s,null,l,n)}for(r in l)if(n=l[r],i=a[r],l.hasOwnProperty(r)&&(n!=null||i!=null))switch(r){case"value":T=n;break;case"defaultValue":O=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(c(91));break;default:n!==i&&_e(e,t,r,n,l,i)}gc(e,T,O);return;case"option":for(var Q in a)T=a[Q],a.hasOwnProperty(Q)&&T!=null&&!l.hasOwnProperty(Q)&&(Q==="selected"?e.selected=!1:_e(e,t,Q,null,l,T));for(g in l)T=l[g],O=a[g],l.hasOwnProperty(g)&&T!==O&&(T!=null||O!=null)&&(g==="selected"?e.selected=T&&typeof T!="function"&&typeof T!="symbol":_e(e,t,g,T,l,O));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ee in a)T=a[ee],a.hasOwnProperty(ee)&&T!=null&&!l.hasOwnProperty(ee)&&_e(e,t,ee,null,l,T);for(w in l)if(T=l[w],O=a[w],l.hasOwnProperty(w)&&T!==O&&(T!=null||O!=null))switch(w){case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(c(137,t));break;default:_e(e,t,w,T,l,O)}return;default:if(Tu(t)){for(var Re in a)T=a[Re],a.hasOwnProperty(Re)&&T!==void 0&&!l.hasOwnProperty(Re)&&mo(e,t,Re,void 0,l,T);for(R in l)T=l[R],O=a[R],!l.hasOwnProperty(R)||T===O||T===void 0&&O===void 0||mo(e,t,R,T,l,O);return}}for(var j in a)T=a[j],a.hasOwnProperty(j)&&T!=null&&!l.hasOwnProperty(j)&&_e(e,t,j,null,l,T);for(C in l)T=l[C],O=a[C],!l.hasOwnProperty(C)||T===O||T==null&&O==null||_e(e,t,C,T,l,O)}function Sd(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Np(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],i=n.transferSize,r=n.initiatorType,s=n.duration;if(i&&s&&Sd(r)){for(r=0,s=n.responseEnd,l+=1;l<a.length;l++){var g=a[l],w=g.startTime;if(w>s)break;var R=g.transferSize,C=g.initiatorType;R&&Sd(C)&&(g=g.responseEnd,r+=R*(g<s?1:(s-w)/(g-w)))}if(--l,t+=8*(i+r)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ho=null,po=null;function Ki(e){return e.nodeType===9?e:e.ownerDocument}function jd(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ed(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function go(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var vo=null;function Op(){var e=window.event;return e&&e.type==="popstate"?e===vo?!1:(vo=e,!0):(vo=null,!1)}var zd=typeof setTimeout=="function"?setTimeout:void 0,_p=typeof clearTimeout=="function"?clearTimeout:void 0,wd=typeof Promise=="function"?Promise:void 0,Rp=typeof queueMicrotask=="function"?queueMicrotask:typeof wd<"u"?function(e){return wd.resolve(null).then(e).catch(Mp)}:zd;function Mp(e){setTimeout(function(){throw e})}function Da(e){return e==="head"}function Td(e,t){var a=t,l=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){e.removeChild(n),Gl(t);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")_n(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,_n(a);for(var i=a.firstChild;i;){var r=i.nextSibling,s=i.nodeName;i[Kl]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=r}}else a==="body"&&_n(e.ownerDocument.body);a=n}while(a);Gl(t)}function Ad(e,t){var a=e;e=0;do{var l=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=l}while(a)}function yo(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":yo(a),ju(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Dp(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Kl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=qt(e.nextSibling),e===null)break}return null}function Cp(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=qt(e.nextSibling),e===null))return null;return e}function Nd(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=qt(e.nextSibling),e===null))return null;return e}function bo(e){return e.data==="$?"||e.data==="$~"}function xo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Up(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function qt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var So=null;function Od(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return qt(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function _d(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Rd(e,t,a){switch(t=Ki(a),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function _n(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ju(e)}var Ht=new Map,Md=new Set;function Ji(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var da=B.d;B.d={f:qp,r:Hp,D:Lp,C:Bp,L:Yp,m:Gp,X:kp,S:Xp,M:Qp};function qp(){var e=da.f(),t=Bi();return e||t}function Hp(e){var t=ul(e);t!==null&&t.tag===5&&t.type==="form"?Js(t):da.r(e)}var Ll=typeof document>"u"?null:document;function Dd(e,t,a){var l=Ll;if(l&&typeof t=="string"&&t){var n=Ot(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),Md.has(n)||(Md.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),at(t,"link",e),$e(t),l.head.appendChild(t)))}}function Lp(e){da.D(e),Dd("dns-prefetch",e,null)}function Bp(e,t){da.C(e,t),Dd("preconnect",e,t)}function Yp(e,t,a){da.L(e,t,a);var l=Ll;if(l&&e&&t){var n='link[rel="preload"][as="'+Ot(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+Ot(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+Ot(a.imageSizes)+'"]')):n+='[href="'+Ot(e)+'"]';var i=n;switch(t){case"style":i=Bl(e);break;case"script":i=Yl(e)}Ht.has(i)||(e=y({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Ht.set(i,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(Rn(i))||t==="script"&&l.querySelector(Mn(i))||(t=l.createElement("link"),at(t,"link",e),$e(t),l.head.appendChild(t)))}}function Gp(e,t){da.m(e,t);var a=Ll;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Ot(l)+'"][href="'+Ot(e)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Yl(e)}if(!Ht.has(i)&&(e=y({rel:"modulepreload",href:e},t),Ht.set(i,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Mn(i)))return}l=a.createElement("link"),at(l,"link",e),$e(l),a.head.appendChild(l)}}}function Xp(e,t,a){da.S(e,t,a);var l=Ll;if(l&&e){var n=rl(l).hoistableStyles,i=Bl(e);t=t||"default";var r=n.get(i);if(!r){var s={loading:0,preload:null};if(r=l.querySelector(Rn(i)))s.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Ht.get(i))&&jo(e,a);var g=r=l.createElement("link");$e(g),at(g,"link",e),g._p=new Promise(function(w,R){g.onload=w,g.onerror=R}),g.addEventListener("load",function(){s.loading|=1}),g.addEventListener("error",function(){s.loading|=2}),s.loading|=4,Fi(r,t,l)}r={type:"stylesheet",instance:r,count:1,state:s},n.set(i,r)}}}function kp(e,t){da.X(e,t);var a=Ll;if(a&&e){var l=rl(a).hoistableScripts,n=Yl(e),i=l.get(n);i||(i=a.querySelector(Mn(n)),i||(e=y({src:e,async:!0},t),(t=Ht.get(n))&&Eo(e,t),i=a.createElement("script"),$e(i),at(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function Qp(e,t){da.M(e,t);var a=Ll;if(a&&e){var l=rl(a).hoistableScripts,n=Yl(e),i=l.get(n);i||(i=a.querySelector(Mn(n)),i||(e=y({src:e,async:!0,type:"module"},t),(t=Ht.get(n))&&Eo(e,t),i=a.createElement("script"),$e(i),at(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function Cd(e,t,a,l){var n=(n=ae.current)?Ji(n):null;if(!n)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=Bl(a.href),a=rl(n).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Bl(a.href);var i=rl(n).hoistableStyles,r=i.get(e);if(r||(n=n.ownerDocument||n,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,r),(i=n.querySelector(Rn(e)))&&!i._p&&(r.instance=i,r.state.loading=5),Ht.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ht.set(e,a),i||Zp(n,e,a,r.state))),t&&l===null)throw Error(c(528,""));return r}if(t&&l!==null)throw Error(c(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Yl(a),a=rl(n).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function Bl(e){return'href="'+Ot(e)+'"'}function Rn(e){return'link[rel="stylesheet"]['+e+"]"}function Ud(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function Zp(e,t,a,l){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?l.loading=1:(t=e.createElement("link"),l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2}),at(t,"link",a),$e(t),e.head.appendChild(t))}function Yl(e){return'[src="'+Ot(e)+'"]'}function Mn(e){return"script[async]"+e}function qd(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Ot(a.href)+'"]');if(l)return t.instance=l,$e(l),l;var n=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),$e(l),at(l,"style",n),Fi(l,a.precedence,e),t.instance=l;case"stylesheet":n=Bl(a.href);var i=e.querySelector(Rn(n));if(i)return t.state.loading|=4,t.instance=i,$e(i),i;l=Ud(a),(n=Ht.get(n))&&jo(l,n),i=(e.ownerDocument||e).createElement("link"),$e(i);var r=i;return r._p=new Promise(function(s,g){r.onload=s,r.onerror=g}),at(i,"link",l),t.state.loading|=4,Fi(i,a.precedence,e),t.instance=i;case"script":return i=Yl(a.src),(n=e.querySelector(Mn(i)))?(t.instance=n,$e(n),n):(l=a,(n=Ht.get(i))&&(l=y({},a),Eo(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),$e(n),at(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,Fi(l,a.precedence,e));return t.instance}function Fi(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,r=0;r<l.length;r++){var s=l[r];if(s.dataset.precedence===t)i=s;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function jo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Eo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var $i=null;function Hd(e,t,a){if($i===null){var l=new Map,n=$i=new Map;n.set(a,l)}else n=$i,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var i=a[n];if(!(i[Kl]||i[Ie]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var r=i.getAttribute(t)||"";r=e+r;var s=l.get(r);s?s.push(i):l.set(r,[i])}}return l}function Ld(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Vp(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Bd(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Kp(e,t,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=Bl(l.href),i=t.querySelector(Rn(n));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Wi.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=i,$e(i);return}i=t.ownerDocument||t,l=Ud(l),(n=Ht.get(n))&&jo(l,n),i=i.createElement("link"),$e(i);var r=i;r._p=new Promise(function(s,g){r.onload=s,r.onerror=g}),at(i,"link",l),a.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Wi.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var zo=0;function Jp(e,t){return e.stylesheets&&e.count===0&&Pi(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var l=setTimeout(function(){if(e.stylesheets&&Pi(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&zo===0&&(zo=62500*Np());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Pi(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>zo?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function Wi(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Pi(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Ii=null;function Pi(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ii=new Map,t.forEach(Fp,e),Ii=null,Wi.call(e))}function Fp(e,t){if(!(t.state.loading&4)){var a=Ii.get(e);if(a)var l=a.get(null);else{a=new Map,Ii.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var r=n[i];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),l=r)}l&&a.set(null,l)}n=t.instance,r=n.getAttribute("data-precedence"),i=a.get(r)||l,i===l&&a.set(null,n),a.set(r,n),this.count++,l=Wi.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var Dn={$$typeof:W,Provider:null,Consumer:null,_currentValue:F,_currentValue2:F,_threadCount:0};function $p(e,t,a,l,n,i,r,s,g){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=yu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yu(0),this.hiddenUpdates=yu(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=g,this.incompleteTransitions=new Map}function Yd(e,t,a,l,n,i,r,s,g,w,R,C){return e=new $p(e,t,a,r,g,w,R,C,s),t=1,i===!0&&(t|=24),i=bt(3,null,null,t),e.current=i,i.stateNode=e,t=ar(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:t},ur(i),e}function Gd(e){return e?(e=vl,e):vl}function Xd(e,t,a,l,n,i){n=Gd(n),l.context===null?l.context=n:l.pendingContext=n,l=ja(t),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=Ea(e,l,t),a!==null&&(dt(a,e,t),fn(a,e,t))}function kd(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function wo(e,t){kd(e,t),(e=e.alternate)&&kd(e,t)}function Qd(e){if(e.tag===13||e.tag===31){var t=Qa(e,67108864);t!==null&&dt(t,e,67108864),wo(e,67108864)}}function Zd(e){if(e.tag===13||e.tag===31){var t=zt();t=bu(t);var a=Qa(e,t);a!==null&&dt(a,e,t),wo(e,t)}}var eu=!0;function Wp(e,t,a,l){var n=_.T;_.T=null;var i=B.p;try{B.p=2,To(e,t,a,l)}finally{B.p=i,_.T=n}}function Ip(e,t,a,l){var n=_.T;_.T=null;var i=B.p;try{B.p=8,To(e,t,a,l)}finally{B.p=i,_.T=n}}function To(e,t,a,l){if(eu){var n=Ao(l);if(n===null)fo(e,t,l,tu,a),Kd(e,l);else if(eg(n,e,t,a,l))l.stopPropagation();else if(Kd(e,l),t&4&&-1<Pp.indexOf(e)){for(;n!==null;){var i=ul(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var r=Ba(i.pendingLanes);if(r!==0){var s=i;for(s.pendingLanes|=2,s.entangledLanes|=2;r;){var g=1<<31-vt(r);s.entanglements[1]|=g,r&=~g}Vt(i),(we&6)===0&&(Hi=pt()+500,An(0))}}break;case 31:case 13:s=Qa(i,2),s!==null&&dt(s,i,2),Bi(),wo(i,2)}if(i=Ao(l),i===null&&fo(e,t,l,tu,a),i===n)break;n=i}n!==null&&l.stopPropagation()}else fo(e,t,l,null,a)}}function Ao(e){return e=Nu(e),No(e)}var tu=null;function No(e){if(tu=null,e=il(e),e!==null){var t=h(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=v(t),e!==null)return e;e=null}else if(a===31){if(e=E(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return tu=e,null}function Vd(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Lm()){case Po:return 2;case ec:return 8;case Qn:case Bm:return 32;case tc:return 268435456;default:return 32}default:return 32}}var Oo=!1,Ca=null,Ua=null,qa=null,Cn=new Map,Un=new Map,Ha=[],Pp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Kd(e,t){switch(e){case"focusin":case"focusout":Ca=null;break;case"dragenter":case"dragleave":Ua=null;break;case"mouseover":case"mouseout":qa=null;break;case"pointerover":case"pointerout":Cn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Un.delete(t.pointerId)}}function qn(e,t,a,l,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},t!==null&&(t=ul(t),t!==null&&Qd(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function eg(e,t,a,l,n){switch(t){case"focusin":return Ca=qn(Ca,e,t,a,l,n),!0;case"dragenter":return Ua=qn(Ua,e,t,a,l,n),!0;case"mouseover":return qa=qn(qa,e,t,a,l,n),!0;case"pointerover":var i=n.pointerId;return Cn.set(i,qn(Cn.get(i)||null,e,t,a,l,n)),!0;case"gotpointercapture":return i=n.pointerId,Un.set(i,qn(Un.get(i)||null,e,t,a,l,n)),!0}return!1}function Jd(e){var t=il(e.target);if(t!==null){var a=h(t);if(a!==null){if(t=a.tag,t===13){if(t=v(a),t!==null){e.blockedOn=t,rc(e.priority,function(){Zd(a)});return}}else if(t===31){if(t=E(a),t!==null){e.blockedOn=t,rc(e.priority,function(){Zd(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function au(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Ao(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);Au=l,a.target.dispatchEvent(l),Au=null}else return t=ul(a),t!==null&&Qd(t),e.blockedOn=a,!1;t.shift()}return!0}function Fd(e,t,a){au(e)&&a.delete(t)}function tg(){Oo=!1,Ca!==null&&au(Ca)&&(Ca=null),Ua!==null&&au(Ua)&&(Ua=null),qa!==null&&au(qa)&&(qa=null),Cn.forEach(Fd),Un.forEach(Fd)}function lu(e,t){e.blockedOn===t&&(e.blockedOn=null,Oo||(Oo=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,tg)))}var nu=null;function $d(e){nu!==e&&(nu=e,u.unstable_scheduleCallback(u.unstable_NormalPriority,function(){nu===e&&(nu=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(No(l||a)===null)continue;break}var i=ul(a);i!==null&&(e.splice(t,3),t-=3,Tr(i,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function Gl(e){function t(g){return lu(g,e)}Ca!==null&&lu(Ca,e),Ua!==null&&lu(Ua,e),qa!==null&&lu(qa,e),Cn.forEach(t),Un.forEach(t);for(var a=0;a<Ha.length;a++){var l=Ha[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Ha.length&&(a=Ha[0],a.blockedOn===null);)Jd(a),a.blockedOn===null&&Ha.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],i=a[l+1],r=n[ut]||null;if(typeof i=="function")r||$d(a);else if(r){var s=null;if(i&&i.hasAttribute("formAction")){if(n=i,r=i[ut]||null)s=r.formAction;else if(No(n)!==null)continue}else s=r.action;typeof s=="function"?a[l+1]=s:(a.splice(l,3),l-=3),$d(a)}}}function Wd(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(r){return n=r})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function _o(e){this._internalRoot=e}iu.prototype.render=_o.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var a=t.current,l=zt();Xd(a,l,e,t,null,null)},iu.prototype.unmount=_o.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Xd(e.current,2,null,e,null,null),Bi(),t[nl]=null}};function iu(e){this._internalRoot=e}iu.prototype.unstable_scheduleHydration=function(e){if(e){var t=uc();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ha.length&&t!==0&&t<Ha[a].priority;a++);Ha.splice(a,0,e),a===0&&Jd(e)}};var Id=f.version;if(Id!=="19.2.5")throw Error(c(527,Id,"19.2.5"));B.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=p(t),e=e!==null?N(e):null,e=e===null?null:e.stateNode,e};var ag={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:_,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uu.isDisabled&&uu.supportsFiber)try{Ql=uu.inject(ag),gt=uu}catch{}}return Ln.createRoot=function(e,t){if(!d(e))throw Error(c(299));var a=!1,l="",n=nf,i=uf,r=rf;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=Yd(e,1,!1,null,null,a,l,null,n,i,r,Wd),e[nl]=t.current,so(e),new _o(t)},Ln.hydrateRoot=function(e,t,a){if(!d(e))throw Error(c(299));var l=!1,n="",i=nf,r=uf,s=rf,g=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(s=a.onRecoverableError),a.formState!==void 0&&(g=a.formState)),t=Yd(e,1,!0,t,a??null,l,n,g,i,r,s,Wd),t.context=Gd(null),a=t.current,l=zt(),l=bu(l),n=ja(l),n.callback=null,Ea(a,n,l),a=l,t.current.lanes=a,Vl(t,a),Vt(t),e[nl]=t.current,so(e),new iu(t)},Ln.version="19.2.5",Ln}var om;function mg(){if(om)return Mo.exports;om=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(f){console.error(f)}}return u(),Mo.exports=dg(),Mo.exports}var hg=mg(),A=ko();var cm="popstate";function sm(u){return typeof u=="object"&&u!=null&&"pathname"in u&&"search"in u&&"hash"in u&&"state"in u&&"key"in u}function pg(u={}){function f(d,h){let{pathname:v="/",search:E="",hash:S=""}=ll(d.location.hash.substring(1));return!v.startsWith("/")&&!v.startsWith(".")&&(v="/"+v),Go("",{pathname:v,search:E,hash:S},h.state&&h.state.usr||null,h.state&&h.state.key||"default")}function m(d,h){let v=d.document.querySelector("base"),E="";if(v&&v.getAttribute("href")){let S=d.location.href,p=S.indexOf("#");E=p===-1?S:S.slice(0,p)}return E+"#"+(typeof h=="string"?h:Yn(h))}function c(d,h){Lt(d.pathname.charAt(0)==="/",`relative pathnames are not supported in hash history.push(${JSON.stringify(h)})`)}return vg(f,m,c,u)}function Le(u,f){if(u===!1||u===null||typeof u>"u")throw new Error(f)}function Lt(u,f){if(!u){typeof console<"u"&&console.warn(f);try{throw new Error(f)}catch{}}}function gg(){return Math.random().toString(36).substring(2,10)}function fm(u,f){return{usr:u.state,key:u.key,idx:f,masked:u.unstable_mask?{pathname:u.pathname,search:u.search,hash:u.hash}:void 0}}function Go(u,f,m=null,c,d){return{pathname:typeof u=="string"?u:u.pathname,search:"",hash:"",...typeof f=="string"?ll(f):f,state:m,key:f&&f.key||c||gg(),unstable_mask:d}}function Yn({pathname:u="/",search:f="",hash:m=""}){return f&&f!=="?"&&(u+=f.charAt(0)==="?"?f:"?"+f),m&&m!=="#"&&(u+=m.charAt(0)==="#"?m:"#"+m),u}function ll(u){let f={};if(u){let m=u.indexOf("#");m>=0&&(f.hash=u.substring(m),u=u.substring(0,m));let c=u.indexOf("?");c>=0&&(f.search=u.substring(c),u=u.substring(0,c)),u&&(f.pathname=u)}return f}function vg(u,f,m,c={}){let{window:d=document.defaultView,v5Compat:h=!1}=c,v=d.history,E="POP",S=null,p=N();p==null&&(p=0,v.replaceState({...v.state,idx:p},""));function N(){return(v.state||{idx:null}).idx}function y(){E="POP";let q=N(),K=q==null?null:q-p;p=q,S&&S({action:E,location:X.location,delta:K})}function U(q,K){E="PUSH";let te=sm(q)?q:Go(X.location,q,K);m&&m(te,q),p=N()+1;let W=fm(te,p),Se=X.createHref(te.unstable_mask||te);try{v.pushState(W,"",Se)}catch(xe){if(xe instanceof DOMException&&xe.name==="DataCloneError")throw xe;d.location.assign(Se)}h&&S&&S({action:E,location:X.location,delta:1})}function H(q,K){E="REPLACE";let te=sm(q)?q:Go(X.location,q,K);m&&m(te,q),p=N();let W=fm(te,p),Se=X.createHref(te.unstable_mask||te);v.replaceState(W,"",Se),h&&S&&S({action:E,location:X.location,delta:0})}function Y(q){return yg(q)}let X={get action(){return E},get location(){return u(d,v)},listen(q){if(S)throw new Error("A history only accepts one active listener");return d.addEventListener(cm,y),S=q,()=>{d.removeEventListener(cm,y),S=null}},createHref(q){return f(d,q)},createURL:Y,encodeLocation(q){let K=Y(q);return{pathname:K.pathname,search:K.search,hash:K.hash}},push:U,replace:H,go(q){return v.go(q)}};return X}function yg(u,f=!1){let m="http://localhost";typeof window<"u"&&(m=window.location.origin!=="null"?window.location.origin:window.location.href),Le(m,"No window.location.(origin|href) available to create URL");let c=typeof u=="string"?u:Yn(u);return c=c.replace(/ $/,"%20"),!f&&c.startsWith("//")&&(c=m+c),new URL(c,m)}function vm(u,f,m="/"){return bg(u,f,m,!1)}function bg(u,f,m,c){let d=typeof f=="string"?ll(f):f,h=ma(d.pathname||"/",m);if(h==null)return null;let v=ym(u);xg(v);let E=null;for(let S=0;E==null&&S<v.length;++S){let p=Rg(h);E=Og(v[S],p,c)}return E}function ym(u,f=[],m=[],c="",d=!1){let h=(v,E,S=d,p)=>{let N={relativePath:p===void 0?v.path||"":p,caseSensitive:v.caseSensitive===!0,childrenIndex:E,route:v};if(N.relativePath.startsWith("/")){if(!N.relativePath.startsWith(c)&&S)return;Le(N.relativePath.startsWith(c),`Absolute route path "${N.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),N.relativePath=N.relativePath.slice(c.length)}let y=Kt([c,N.relativePath]),U=m.concat(N);v.children&&v.children.length>0&&(Le(v.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${y}".`),ym(v.children,f,U,y,S)),!(v.path==null&&!v.index)&&f.push({path:y,score:Ag(y,v.index),routesMeta:U})};return u.forEach((v,E)=>{if(v.path===""||!v.path?.includes("?"))h(v,E);else for(let S of bm(v.path))h(v,E,!0,S)}),f}function bm(u){let f=u.split("/");if(f.length===0)return[];let[m,...c]=f,d=m.endsWith("?"),h=m.replace(/\?$/,"");if(c.length===0)return d?[h,""]:[h];let v=bm(c.join("/")),E=[];return E.push(...v.map(S=>S===""?h:[h,S].join("/"))),d&&E.push(...v),E.map(S=>u.startsWith("/")&&S===""?"/":S)}function xg(u){u.sort((f,m)=>f.score!==m.score?m.score-f.score:Ng(f.routesMeta.map(c=>c.childrenIndex),m.routesMeta.map(c=>c.childrenIndex)))}var Sg=/^:[\w-]+$/,jg=3,Eg=2,zg=1,wg=10,Tg=-2,dm=u=>u==="*";function Ag(u,f){let m=u.split("/"),c=m.length;return m.some(dm)&&(c+=Tg),f&&(c+=Eg),m.filter(d=>!dm(d)).reduce((d,h)=>d+(Sg.test(h)?jg:h===""?zg:wg),c)}function Ng(u,f){return u.length===f.length&&u.slice(0,-1).every((c,d)=>c===f[d])?u[u.length-1]-f[f.length-1]:0}function Og(u,f,m=!1){let{routesMeta:c}=u,d={},h="/",v=[];for(let E=0;E<c.length;++E){let S=c[E],p=E===c.length-1,N=h==="/"?f:f.slice(h.length)||"/",y=fu({path:S.relativePath,caseSensitive:S.caseSensitive,end:p},N),U=S.route;if(!y&&p&&m&&!c[c.length-1].route.index&&(y=fu({path:S.relativePath,caseSensitive:S.caseSensitive,end:!1},N)),!y)return null;Object.assign(d,y.params),v.push({params:d,pathname:Kt([h,y.pathname]),pathnameBase:Ug(Kt([h,y.pathnameBase])),route:U}),y.pathnameBase!=="/"&&(h=Kt([h,y.pathnameBase]))}return v}function fu(u,f){typeof u=="string"&&(u={path:u,caseSensitive:!1,end:!0});let[m,c]=_g(u.path,u.caseSensitive,u.end),d=f.match(m);if(!d)return null;let h=d[0],v=h.replace(/(.)\/+$/,"$1"),E=d.slice(1);return{params:c.reduce((p,{paramName:N,isOptional:y},U)=>{if(N==="*"){let Y=E[U]||"";v=h.slice(0,h.length-Y.length).replace(/(.)\/+$/,"$1")}const H=E[U];return y&&!H?p[N]=void 0:p[N]=(H||"").replace(/%2F/g,"/"),p},{}),pathname:h,pathnameBase:v,pattern:u}}function _g(u,f=!1,m=!0){Lt(u==="*"||!u.endsWith("*")||u.endsWith("/*"),`Route path "${u}" will be treated as if it were "${u.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${u.replace(/\*$/,"/*")}".`);let c=[],d="^"+u.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(v,E,S,p,N)=>{if(c.push({paramName:E,isOptional:S!=null}),S){let y=N.charAt(p+v.length);return y&&y!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return u.endsWith("*")?(c.push({paramName:"*"}),d+=u==="*"||u==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):m?d+="\\/*$":u!==""&&u!=="/"&&(d+="(?:(?=\\/|$))"),[new RegExp(d,f?void 0:"i"),c]}function Rg(u){try{return u.split("/").map(f=>decodeURIComponent(f).replace(/\//g,"%2F")).join("/")}catch(f){return Lt(!1,`The URL path "${u}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${f}).`),u}}function ma(u,f){if(f==="/")return u;if(!u.toLowerCase().startsWith(f.toLowerCase()))return null;let m=f.endsWith("/")?f.length-1:f.length,c=u.charAt(m);return c&&c!=="/"?null:u.slice(m)||"/"}var Mg=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function Dg(u,f="/"){let{pathname:m,search:c="",hash:d=""}=typeof u=="string"?ll(u):u,h;return m?(m=m.replace(/\/\/+/g,"/"),m.startsWith("/")?h=mm(m.substring(1),"/"):h=mm(m,f)):h=f,{pathname:h,search:qg(c),hash:Hg(d)}}function mm(u,f){let m=f.replace(/\/+$/,"").split("/");return u.split("/").forEach(d=>{d===".."?m.length>1&&m.pop():d!=="."&&m.push(d)}),m.length>1?m.join("/"):"/"}function Ho(u,f,m,c){return`Cannot include a '${u}' character in a manually specified \`to.${f}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${m}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Cg(u){return u.filter((f,m)=>m===0||f.route.path&&f.route.path.length>0)}function Qo(u){let f=Cg(u);return f.map((m,c)=>c===f.length-1?m.pathname:m.pathnameBase)}function du(u,f,m,c=!1){let d;typeof u=="string"?d=ll(u):(d={...u},Le(!d.pathname||!d.pathname.includes("?"),Ho("?","pathname","search",d)),Le(!d.pathname||!d.pathname.includes("#"),Ho("#","pathname","hash",d)),Le(!d.search||!d.search.includes("#"),Ho("#","search","hash",d)));let h=u===""||d.pathname==="",v=h?"/":d.pathname,E;if(v==null)E=m;else{let y=f.length-1;if(!c&&v.startsWith("..")){let U=v.split("/");for(;U[0]==="..";)U.shift(),y-=1;d.pathname=U.join("/")}E=y>=0?f[y]:"/"}let S=Dg(d,E),p=v&&v!=="/"&&v.endsWith("/"),N=(h||v===".")&&m.endsWith("/");return!S.pathname.endsWith("/")&&(p||N)&&(S.pathname+="/"),S}var Kt=u=>u.join("/").replace(/\/\/+/g,"/"),Ug=u=>u.replace(/\/+$/,"").replace(/^\/*/,"/"),qg=u=>!u||u==="?"?"":u.startsWith("?")?u:"?"+u,Hg=u=>!u||u==="#"?"":u.startsWith("#")?u:"#"+u,Lg=class{constructor(u,f,m,c=!1){this.status=u,this.statusText=f||"",this.internal=c,m instanceof Error?(this.data=m.toString(),this.error=m):this.data=m}};function Bg(u){return u!=null&&typeof u.status=="number"&&typeof u.statusText=="string"&&typeof u.internal=="boolean"&&"data"in u}function Yg(u){return u.map(f=>f.route.path).filter(Boolean).join("/").replace(/\/\/*/g,"/")||"/"}var xm=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Sm(u,f){let m=u;if(typeof m!="string"||!Mg.test(m))return{absoluteURL:void 0,isExternal:!1,to:m};let c=m,d=!1;if(xm)try{let h=new URL(window.location.href),v=m.startsWith("//")?new URL(h.protocol+m):new URL(m),E=ma(v.pathname,f);v.origin===h.origin&&E!=null?m=E+v.search+v.hash:d=!0}catch{Lt(!1,`<Link to="${m}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:c,isExternal:d,to:m}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var jm=["POST","PUT","PATCH","DELETE"];new Set(jm);var Gg=["GET",...jm];new Set(Gg);var Xl=A.createContext(null);Xl.displayName="DataRouter";var mu=A.createContext(null);mu.displayName="DataRouterState";var Em=A.createContext(!1);function Xg(){return A.useContext(Em)}var zm=A.createContext({isTransitioning:!1});zm.displayName="ViewTransition";var kg=A.createContext(new Map);kg.displayName="Fetchers";var Qg=A.createContext(null);Qg.displayName="Await";var Tt=A.createContext(null);Tt.displayName="Navigation";var Gn=A.createContext(null);Gn.displayName="Location";var Jt=A.createContext({outlet:null,matches:[],isDataRoute:!1});Jt.displayName="Route";var Zo=A.createContext(null);Zo.displayName="RouteError";var wm="REACT_ROUTER_ERROR",Zg="REDIRECT",Vg="ROUTE_ERROR_RESPONSE";function Kg(u){if(u.startsWith(`${wm}:${Zg}:{`))try{let f=JSON.parse(u.slice(28));if(typeof f=="object"&&f&&typeof f.status=="number"&&typeof f.statusText=="string"&&typeof f.location=="string"&&typeof f.reloadDocument=="boolean"&&typeof f.replace=="boolean")return f}catch{}}function Jg(u){if(u.startsWith(`${wm}:${Vg}:{`))try{let f=JSON.parse(u.slice(40));if(typeof f=="object"&&f&&typeof f.status=="number"&&typeof f.statusText=="string")return new Lg(f.status,f.statusText,f.data)}catch{}}function Fg(u,{relative:f}={}){Le(kl(),"useHref() may be used only in the context of a <Router> component.");let{basename:m,navigator:c}=A.useContext(Tt),{hash:d,pathname:h,search:v}=Xn(u,{relative:f}),E=h;return m!=="/"&&(E=h==="/"?m:Kt([m,h])),c.createHref({pathname:E,search:v,hash:d})}function kl(){return A.useContext(Gn)!=null}function Xt(){return Le(kl(),"useLocation() may be used only in the context of a <Router> component."),A.useContext(Gn).location}var Tm="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Am(u){A.useContext(Tt).static||A.useLayoutEffect(u)}function Nm(){let{isDataRoute:u}=A.useContext(Jt);return u?o0():$g()}function $g(){Le(kl(),"useNavigate() may be used only in the context of a <Router> component.");let u=A.useContext(Xl),{basename:f,navigator:m}=A.useContext(Tt),{matches:c}=A.useContext(Jt),{pathname:d}=Xt(),h=JSON.stringify(Qo(c)),v=A.useRef(!1);return Am(()=>{v.current=!0}),A.useCallback((S,p={})=>{if(Lt(v.current,Tm),!v.current)return;if(typeof S=="number"){m.go(S);return}let N=du(S,JSON.parse(h),d,p.relative==="path");u==null&&f!=="/"&&(N.pathname=N.pathname==="/"?f:Kt([f,N.pathname])),(p.replace?m.replace:m.push)(N,p.state,p)},[f,m,h,d,u])}A.createContext(null);function Xn(u,{relative:f}={}){let{matches:m}=A.useContext(Jt),{pathname:c}=Xt(),d=JSON.stringify(Qo(m));return A.useMemo(()=>du(u,JSON.parse(d),c,f==="path"),[u,d,c,f])}function Wg(u,f){return Om(u,f)}function Om(u,f,m){Le(kl(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:c}=A.useContext(Tt),{matches:d}=A.useContext(Jt),h=d[d.length-1],v=h?h.params:{},E=h?h.pathname:"/",S=h?h.pathnameBase:"/",p=h&&h.route;{let q=p&&p.path||"";Rm(E,!p||q.endsWith("*")||q.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${E}" (under <Route path="${q}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${q}"> to <Route path="${q==="/"?"*":`${q}/*`}">.`)}let N=Xt(),y;if(f){let q=typeof f=="string"?ll(f):f;Le(S==="/"||q.pathname?.startsWith(S),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${S}" but pathname "${q.pathname}" was given in the \`location\` prop.`),y=q}else y=N;let U=y.pathname||"/",H=U;if(S!=="/"){let q=S.replace(/^\//,"").split("/");H="/"+U.replace(/^\//,"").split("/").slice(q.length).join("/")}let Y=vm(u,{pathname:H});Lt(p||Y!=null,`No routes matched location "${y.pathname}${y.search}${y.hash}" `),Lt(Y==null||Y[Y.length-1].route.element!==void 0||Y[Y.length-1].route.Component!==void 0||Y[Y.length-1].route.lazy!==void 0,`Matched leaf route at location "${y.pathname}${y.search}${y.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let X=a0(Y&&Y.map(q=>Object.assign({},q,{params:Object.assign({},v,q.params),pathname:Kt([S,c.encodeLocation?c.encodeLocation(q.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:q.pathname]),pathnameBase:q.pathnameBase==="/"?S:Kt([S,c.encodeLocation?c.encodeLocation(q.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:q.pathnameBase])})),d,m);return f&&X?A.createElement(Gn.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",unstable_mask:void 0,...y},navigationType:"POP"}},X):X}function Ig(){let u=r0(),f=Bg(u)?`${u.status} ${u.statusText}`:u instanceof Error?u.message:JSON.stringify(u),m=u instanceof Error?u.stack:null,c="rgba(200,200,200, 0.5)",d={padding:"0.5rem",backgroundColor:c},h={padding:"2px 4px",backgroundColor:c},v=null;return console.error("Error handled by React Router default ErrorBoundary:",u),v=A.createElement(A.Fragment,null,A.createElement("p",null,"💿 Hey developer 👋"),A.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",A.createElement("code",{style:h},"ErrorBoundary")," or"," ",A.createElement("code",{style:h},"errorElement")," prop on your route.")),A.createElement(A.Fragment,null,A.createElement("h2",null,"Unexpected Application Error!"),A.createElement("h3",{style:{fontStyle:"italic"}},f),m?A.createElement("pre",{style:d},m):null,v)}var Pg=A.createElement(Ig,null),_m=class extends A.Component{constructor(u){super(u),this.state={location:u.location,revalidation:u.revalidation,error:u.error}}static getDerivedStateFromError(u){return{error:u}}static getDerivedStateFromProps(u,f){return f.location!==u.location||f.revalidation!=="idle"&&u.revalidation==="idle"?{error:u.error,location:u.location,revalidation:u.revalidation}:{error:u.error!==void 0?u.error:f.error,location:f.location,revalidation:u.revalidation||f.revalidation}}componentDidCatch(u,f){this.props.onError?this.props.onError(u,f):console.error("React Router caught the following error during render",u)}render(){let u=this.state.error;if(this.context&&typeof u=="object"&&u&&"digest"in u&&typeof u.digest=="string"){const m=Jg(u.digest);m&&(u=m)}let f=u!==void 0?A.createElement(Jt.Provider,{value:this.props.routeContext},A.createElement(Zo.Provider,{value:u,children:this.props.component})):this.props.children;return this.context?A.createElement(e0,{error:u},f):f}};_m.contextType=Em;var Lo=new WeakMap;function e0({children:u,error:f}){let{basename:m}=A.useContext(Tt);if(typeof f=="object"&&f&&"digest"in f&&typeof f.digest=="string"){let c=Kg(f.digest);if(c){let d=Lo.get(f);if(d)throw d;let h=Sm(c.location,m);if(xm&&!Lo.get(f))if(h.isExternal||c.reloadDocument)window.location.href=h.absoluteURL||h.to;else{const v=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(h.to,{replace:c.replace}));throw Lo.set(f,v),v}return A.createElement("meta",{httpEquiv:"refresh",content:`0;url=${h.absoluteURL||h.to}`})}}return u}function t0({routeContext:u,match:f,children:m}){let c=A.useContext(Xl);return c&&c.static&&c.staticContext&&(f.route.errorElement||f.route.ErrorBoundary)&&(c.staticContext._deepestRenderedBoundaryId=f.route.id),A.createElement(Jt.Provider,{value:u},m)}function a0(u,f=[],m){let c=m?.state;if(u==null){if(!c)return null;if(c.errors)u=c.matches;else if(f.length===0&&!c.initialized&&c.matches.length>0)u=c.matches;else return null}let d=u,h=c?.errors;if(h!=null){let N=d.findIndex(y=>y.route.id&&h?.[y.route.id]!==void 0);Le(N>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(h).join(",")}`),d=d.slice(0,Math.min(d.length,N+1))}let v=!1,E=-1;if(m&&c){v=c.renderFallback;for(let N=0;N<d.length;N++){let y=d[N];if((y.route.HydrateFallback||y.route.hydrateFallbackElement)&&(E=N),y.route.id){let{loaderData:U,errors:H}=c,Y=y.route.loader&&!U.hasOwnProperty(y.route.id)&&(!H||H[y.route.id]===void 0);if(y.route.lazy||Y){m.isStatic&&(v=!0),E>=0?d=d.slice(0,E+1):d=[d[0]];break}}}}let S=m?.onError,p=c&&S?(N,y)=>{S(N,{location:c.location,params:c.matches?.[0]?.params??{},unstable_pattern:Yg(c.matches),errorInfo:y})}:void 0;return d.reduceRight((N,y,U)=>{let H,Y=!1,X=null,q=null;c&&(H=h&&y.route.id?h[y.route.id]:void 0,X=y.route.errorElement||Pg,v&&(E<0&&U===0?(Rm("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),Y=!0,q=null):E===U&&(Y=!0,q=y.route.hydrateFallbackElement||null)));let K=f.concat(d.slice(0,U+1)),te=()=>{let W;return H?W=X:Y?W=q:y.route.Component?W=A.createElement(y.route.Component,null):y.route.element?W=y.route.element:W=N,A.createElement(t0,{match:y,routeContext:{outlet:N,matches:K,isDataRoute:c!=null},children:W})};return c&&(y.route.ErrorBoundary||y.route.errorElement||U===0)?A.createElement(_m,{location:c.location,revalidation:c.revalidation,component:X,error:H,children:te(),routeContext:{outlet:null,matches:K,isDataRoute:!0},onError:p}):te()},null)}function Vo(u){return`${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function l0(u){let f=A.useContext(Xl);return Le(f,Vo(u)),f}function n0(u){let f=A.useContext(mu);return Le(f,Vo(u)),f}function i0(u){let f=A.useContext(Jt);return Le(f,Vo(u)),f}function Ko(u){let f=i0(u),m=f.matches[f.matches.length-1];return Le(m.route.id,`${u} can only be used on routes that contain a unique "id"`),m.route.id}function u0(){return Ko("useRouteId")}function r0(){let u=A.useContext(Zo),f=n0("useRouteError"),m=Ko("useRouteError");return u!==void 0?u:f.errors?.[m]}function o0(){let{router:u}=l0("useNavigate"),f=Ko("useNavigate"),m=A.useRef(!1);return Am(()=>{m.current=!0}),A.useCallback(async(d,h={})=>{Lt(m.current,Tm),m.current&&(typeof d=="number"?await u.navigate(d):await u.navigate(d,{fromRouteId:f,...h}))},[u,f])}var hm={};function Rm(u,f,m){!f&&!hm[u]&&(hm[u]=!0,Lt(!1,m))}A.memo(c0);function c0({routes:u,future:f,state:m,isStatic:c,onError:d}){return Om(u,void 0,{state:m,isStatic:c,onError:d})}function Bo({to:u,replace:f,state:m,relative:c}){Le(kl(),"<Navigate> may be used only in the context of a <Router> component.");let{static:d}=A.useContext(Tt);Lt(!d,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:h}=A.useContext(Jt),{pathname:v}=Xt(),E=Nm(),S=du(u,Qo(h),v,c==="path"),p=JSON.stringify(S);return A.useEffect(()=>{E(JSON.parse(p),{replace:f,state:m,relative:c})},[E,p,c,f,m]),null}function wt(u){Le(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function s0({basename:u="/",children:f=null,location:m,navigationType:c="POP",navigator:d,static:h=!1,unstable_useTransitions:v}){Le(!kl(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let E=u.replace(/^\/*/,"/"),S=A.useMemo(()=>({basename:E,navigator:d,static:h,unstable_useTransitions:v,future:{}}),[E,d,h,v]);typeof m=="string"&&(m=ll(m));let{pathname:p="/",search:N="",hash:y="",state:U=null,key:H="default",unstable_mask:Y}=m,X=A.useMemo(()=>{let q=ma(p,E);return q==null?null:{location:{pathname:q,search:N,hash:y,state:U,key:H,unstable_mask:Y},navigationType:c}},[E,p,N,y,U,H,c,Y]);return Lt(X!=null,`<Router basename="${E}"> is not able to match the URL "${p}${N}${y}" because it does not start with the basename, so the <Router> won't render anything.`),X==null?null:A.createElement(Tt.Provider,{value:S},A.createElement(Gn.Provider,{children:f,value:X}))}function f0({children:u,location:f}){return Wg(Xo(u),f)}function Xo(u,f=[]){let m=[];return A.Children.forEach(u,(c,d)=>{if(!A.isValidElement(c))return;let h=[...f,d];if(c.type===A.Fragment){m.push.apply(m,Xo(c.props.children,h));return}Le(c.type===wt,`[${typeof c.type=="string"?c.type:c.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Le(!c.props.index||!c.props.children,"An index route cannot have child routes.");let v={id:c.props.id||h.join("-"),caseSensitive:c.props.caseSensitive,element:c.props.element,Component:c.props.Component,index:c.props.index,path:c.props.path,middleware:c.props.middleware,loader:c.props.loader,action:c.props.action,hydrateFallbackElement:c.props.hydrateFallbackElement,HydrateFallback:c.props.HydrateFallback,errorElement:c.props.errorElement,ErrorBoundary:c.props.ErrorBoundary,hasErrorBoundary:c.props.hasErrorBoundary===!0||c.props.ErrorBoundary!=null||c.props.errorElement!=null,shouldRevalidate:c.props.shouldRevalidate,handle:c.props.handle,lazy:c.props.lazy};c.props.children&&(v.children=Xo(c.props.children,h)),m.push(v)}),m}var ou="get",cu="application/x-www-form-urlencoded";function hu(u){return typeof HTMLElement<"u"&&u instanceof HTMLElement}function d0(u){return hu(u)&&u.tagName.toLowerCase()==="button"}function m0(u){return hu(u)&&u.tagName.toLowerCase()==="form"}function h0(u){return hu(u)&&u.tagName.toLowerCase()==="input"}function p0(u){return!!(u.metaKey||u.altKey||u.ctrlKey||u.shiftKey)}function g0(u,f){return u.button===0&&(!f||f==="_self")&&!p0(u)}var ru=null;function v0(){if(ru===null)try{new FormData(document.createElement("form"),0),ru=!1}catch{ru=!0}return ru}var y0=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Yo(u){return u!=null&&!y0.has(u)?(Lt(!1,`"${u}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${cu}"`),null):u}function b0(u,f){let m,c,d,h,v;if(m0(u)){let E=u.getAttribute("action");c=E?ma(E,f):null,m=u.getAttribute("method")||ou,d=Yo(u.getAttribute("enctype"))||cu,h=new FormData(u)}else if(d0(u)||h0(u)&&(u.type==="submit"||u.type==="image")){let E=u.form;if(E==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let S=u.getAttribute("formaction")||E.getAttribute("action");if(c=S?ma(S,f):null,m=u.getAttribute("formmethod")||E.getAttribute("method")||ou,d=Yo(u.getAttribute("formenctype"))||Yo(E.getAttribute("enctype"))||cu,h=new FormData(E,u),!v0()){let{name:p,type:N,value:y}=u;if(N==="image"){let U=p?`${p}.`:"";h.append(`${U}x`,"0"),h.append(`${U}y`,"0")}else p&&h.append(p,y)}}else{if(hu(u))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');m=ou,c=null,d=cu,v=u}return h&&d==="text/plain"&&(v=h,h=void 0),{action:c,method:m.toLowerCase(),encType:d,formData:h,body:v}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Jo(u,f){if(u===!1||u===null||typeof u>"u")throw new Error(f)}function Mm(u,f,m,c){let d=typeof u=="string"?new URL(u,typeof window>"u"?"server://singlefetch/":window.location.origin):u;return m?d.pathname.endsWith("/")?d.pathname=`${d.pathname}_.${c}`:d.pathname=`${d.pathname}.${c}`:d.pathname==="/"?d.pathname=`_root.${c}`:f&&ma(d.pathname,f)==="/"?d.pathname=`${f.replace(/\/$/,"")}/_root.${c}`:d.pathname=`${d.pathname.replace(/\/$/,"")}.${c}`,d}async function x0(u,f){if(u.id in f)return f[u.id];try{let m=await import(u.module);return f[u.id]=m,m}catch(m){return console.error(`Error loading route module \`${u.module}\`, reloading page...`),console.error(m),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function S0(u){return u==null?!1:u.href==null?u.rel==="preload"&&typeof u.imageSrcSet=="string"&&typeof u.imageSizes=="string":typeof u.rel=="string"&&typeof u.href=="string"}async function j0(u,f,m){let c=await Promise.all(u.map(async d=>{let h=f.routes[d.route.id];if(h){let v=await x0(h,m);return v.links?v.links():[]}return[]}));return T0(c.flat(1).filter(S0).filter(d=>d.rel==="stylesheet"||d.rel==="preload").map(d=>d.rel==="stylesheet"?{...d,rel:"prefetch",as:"style"}:{...d,rel:"prefetch"}))}function pm(u,f,m,c,d,h){let v=(S,p)=>m[p]?S.route.id!==m[p].route.id:!0,E=(S,p)=>m[p].pathname!==S.pathname||m[p].route.path?.endsWith("*")&&m[p].params["*"]!==S.params["*"];return h==="assets"?f.filter((S,p)=>v(S,p)||E(S,p)):h==="data"?f.filter((S,p)=>{let N=c.routes[S.route.id];if(!N||!N.hasLoader)return!1;if(v(S,p)||E(S,p))return!0;if(S.route.shouldRevalidate){let y=S.route.shouldRevalidate({currentUrl:new URL(d.pathname+d.search+d.hash,window.origin),currentParams:m[0]?.params||{},nextUrl:new URL(u,window.origin),nextParams:S.params,defaultShouldRevalidate:!0});if(typeof y=="boolean")return y}return!0}):[]}function E0(u,f,{includeHydrateFallback:m}={}){return z0(u.map(c=>{let d=f.routes[c.route.id];if(!d)return[];let h=[d.module];return d.clientActionModule&&(h=h.concat(d.clientActionModule)),d.clientLoaderModule&&(h=h.concat(d.clientLoaderModule)),m&&d.hydrateFallbackModule&&(h=h.concat(d.hydrateFallbackModule)),d.imports&&(h=h.concat(d.imports)),h}).flat(1))}function z0(u){return[...new Set(u)]}function w0(u){let f={},m=Object.keys(u).sort();for(let c of m)f[c]=u[c];return f}function T0(u,f){let m=new Set;return new Set(f),u.reduce((c,d)=>{let h=JSON.stringify(w0(d));return m.has(h)||(m.add(h),c.push({key:h,link:d})),c},[])}function Fo(){let u=A.useContext(Xl);return Jo(u,"You must render this element inside a <DataRouterContext.Provider> element"),u}function A0(){let u=A.useContext(mu);return Jo(u,"You must render this element inside a <DataRouterStateContext.Provider> element"),u}var $o=A.createContext(void 0);$o.displayName="FrameworkContext";function Wo(){let u=A.useContext($o);return Jo(u,"You must render this element inside a <HydratedRouter> element"),u}function N0(u,f){let m=A.useContext($o),[c,d]=A.useState(!1),[h,v]=A.useState(!1),{onFocus:E,onBlur:S,onMouseEnter:p,onMouseLeave:N,onTouchStart:y}=f,U=A.useRef(null);A.useEffect(()=>{if(u==="render"&&v(!0),u==="viewport"){let X=K=>{K.forEach(te=>{v(te.isIntersecting)})},q=new IntersectionObserver(X,{threshold:.5});return U.current&&q.observe(U.current),()=>{q.disconnect()}}},[u]),A.useEffect(()=>{if(c){let X=setTimeout(()=>{v(!0)},100);return()=>{clearTimeout(X)}}},[c]);let H=()=>{d(!0)},Y=()=>{d(!1),v(!1)};return m?u!=="intent"?[h,U,{}]:[h,U,{onFocus:Bn(E,H),onBlur:Bn(S,Y),onMouseEnter:Bn(p,H),onMouseLeave:Bn(N,Y),onTouchStart:Bn(y,H)}]:[!1,U,{}]}function Bn(u,f){return m=>{u&&u(m),m.defaultPrevented||f(m)}}function O0({page:u,...f}){let m=Xg(),{router:c}=Fo(),d=A.useMemo(()=>vm(c.routes,u,c.basename),[c.routes,u,c.basename]);return d?m?A.createElement(R0,{page:u,matches:d,...f}):A.createElement(M0,{page:u,matches:d,...f}):null}function _0(u){let{manifest:f,routeModules:m}=Wo(),[c,d]=A.useState([]);return A.useEffect(()=>{let h=!1;return j0(u,f,m).then(v=>{h||d(v)}),()=>{h=!0}},[u,f,m]),c}function R0({page:u,matches:f,...m}){let c=Xt(),{future:d}=Wo(),{basename:h}=Fo(),v=A.useMemo(()=>{if(u===c.pathname+c.search+c.hash)return[];let E=Mm(u,h,d.unstable_trailingSlashAwareDataRequests,"rsc"),S=!1,p=[];for(let N of f)typeof N.route.shouldRevalidate=="function"?S=!0:p.push(N.route.id);return S&&p.length>0&&E.searchParams.set("_routes",p.join(",")),[E.pathname+E.search]},[h,d.unstable_trailingSlashAwareDataRequests,u,c,f]);return A.createElement(A.Fragment,null,v.map(E=>A.createElement("link",{key:E,rel:"prefetch",as:"fetch",href:E,...m})))}function M0({page:u,matches:f,...m}){let c=Xt(),{future:d,manifest:h,routeModules:v}=Wo(),{basename:E}=Fo(),{loaderData:S,matches:p}=A0(),N=A.useMemo(()=>pm(u,f,p,h,c,"data"),[u,f,p,h,c]),y=A.useMemo(()=>pm(u,f,p,h,c,"assets"),[u,f,p,h,c]),U=A.useMemo(()=>{if(u===c.pathname+c.search+c.hash)return[];let X=new Set,q=!1;if(f.forEach(te=>{let W=h.routes[te.route.id];!W||!W.hasLoader||(!N.some(Se=>Se.route.id===te.route.id)&&te.route.id in S&&v[te.route.id]?.shouldRevalidate||W.hasClientLoader?q=!0:X.add(te.route.id))}),X.size===0)return[];let K=Mm(u,E,d.unstable_trailingSlashAwareDataRequests,"data");return q&&X.size>0&&K.searchParams.set("_routes",f.filter(te=>X.has(te.route.id)).map(te=>te.route.id).join(",")),[K.pathname+K.search]},[E,d.unstable_trailingSlashAwareDataRequests,S,c,h,N,f,u,v]),H=A.useMemo(()=>E0(y,h),[y,h]),Y=_0(y);return A.createElement(A.Fragment,null,U.map(X=>A.createElement("link",{key:X,rel:"prefetch",as:"fetch",href:X,...m})),H.map(X=>A.createElement("link",{key:X,rel:"modulepreload",href:X,...m})),Y.map(({key:X,link:q})=>A.createElement("link",{key:X,nonce:m.nonce,...q,crossOrigin:q.crossOrigin??m.crossOrigin})))}function D0(...u){return f=>{u.forEach(m=>{typeof m=="function"?m(f):m!=null&&(m.current=f)})}}var C0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{C0&&(window.__reactRouterVersion="7.14.0")}catch{}function U0({basename:u,children:f,unstable_useTransitions:m,window:c}){let d=A.useRef();d.current==null&&(d.current=pg({window:c,v5Compat:!0}));let h=d.current,[v,E]=A.useState({action:h.action,location:h.location}),S=A.useCallback(p=>{m===!1?E(p):A.startTransition(()=>E(p))},[m]);return A.useLayoutEffect(()=>h.listen(S),[h,S]),A.createElement(s0,{basename:u,children:f,location:v.location,navigationType:v.action,navigator:h,unstable_useTransitions:m})}var Dm=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,De=A.forwardRef(function({onClick:f,discover:m="render",prefetch:c="none",relative:d,reloadDocument:h,replace:v,unstable_mask:E,state:S,target:p,to:N,preventScrollReset:y,viewTransition:U,unstable_defaultShouldRevalidate:H,...Y},X){let{basename:q,navigator:K,unstable_useTransitions:te}=A.useContext(Tt),W=typeof N=="string"&&Dm.test(N),Se=Sm(N,q);N=Se.to;let xe=Fg(N,{relative:d}),ce=Xt(),P=null;if(E){let se=du(E,[],ce.unstable_mask?ce.unstable_mask.pathname:"/",!0);q!=="/"&&(se.pathname=se.pathname==="/"?q:Kt([q,se.pathname])),P=K.createHref(se)}let[ne,Ne,Ke]=N0(c,Y),Z=B0(N,{replace:v,unstable_mask:E,state:S,target:p,preventScrollReset:y,relative:d,viewTransition:U,unstable_defaultShouldRevalidate:H,unstable_useTransitions:te});function G(se){f&&f(se),se.defaultPrevented||Z(se)}let re=!(Se.isExternal||h),J=A.createElement("a",{...Y,...Ke,href:(re?P:void 0)||Se.absoluteURL||xe,onClick:re?G:f,ref:D0(X,Ne),target:p,"data-discover":!W&&m==="render"?"true":void 0});return ne&&!W?A.createElement(A.Fragment,null,J,A.createElement(O0,{page:xe})):J});De.displayName="Link";var q0=A.forwardRef(function({"aria-current":f="page",caseSensitive:m=!1,className:c="",end:d=!1,style:h,to:v,viewTransition:E,children:S,...p},N){let y=Xn(v,{relative:p.relative}),U=Xt(),H=A.useContext(mu),{navigator:Y,basename:X}=A.useContext(Tt),q=H!=null&&Q0(y)&&E===!0,K=Y.encodeLocation?Y.encodeLocation(y).pathname:y.pathname,te=U.pathname,W=H&&H.navigation&&H.navigation.location?H.navigation.location.pathname:null;m||(te=te.toLowerCase(),W=W?W.toLowerCase():null,K=K.toLowerCase()),W&&X&&(W=ma(W,X)||W);const Se=K!=="/"&&K.endsWith("/")?K.length-1:K.length;let xe=te===K||!d&&te.startsWith(K)&&te.charAt(Se)==="/",ce=W!=null&&(W===K||!d&&W.startsWith(K)&&W.charAt(K.length)==="/"),P={isActive:xe,isPending:ce,isTransitioning:q},ne=xe?f:void 0,Ne;typeof c=="function"?Ne=c(P):Ne=[c,xe?"active":null,ce?"pending":null,q?"transitioning":null].filter(Boolean).join(" ");let Ke=typeof h=="function"?h(P):h;return A.createElement(De,{...p,"aria-current":ne,className:Ne,ref:N,style:Ke,to:v,viewTransition:E},typeof S=="function"?S(P):S)});q0.displayName="NavLink";var H0=A.forwardRef(({discover:u="render",fetcherKey:f,navigate:m,reloadDocument:c,replace:d,state:h,method:v=ou,action:E,onSubmit:S,relative:p,preventScrollReset:N,viewTransition:y,unstable_defaultShouldRevalidate:U,...H},Y)=>{let{unstable_useTransitions:X}=A.useContext(Tt),q=X0(),K=k0(E,{relative:p}),te=v.toLowerCase()==="get"?"get":"post",W=typeof E=="string"&&Dm.test(E),Se=xe=>{if(S&&S(xe),xe.defaultPrevented)return;xe.preventDefault();let ce=xe.nativeEvent.submitter,P=ce?.getAttribute("formmethod")||v,ne=()=>q(ce||xe.currentTarget,{fetcherKey:f,method:P,navigate:m,replace:d,state:h,relative:p,preventScrollReset:N,viewTransition:y,unstable_defaultShouldRevalidate:U});X&&m!==!1?A.startTransition(()=>ne()):ne()};return A.createElement("form",{ref:Y,method:te,action:K,onSubmit:c?S:Se,...H,"data-discover":!W&&u==="render"?"true":void 0})});H0.displayName="Form";function L0(u){return`${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Cm(u){let f=A.useContext(Xl);return Le(f,L0(u)),f}function B0(u,{target:f,replace:m,unstable_mask:c,state:d,preventScrollReset:h,relative:v,viewTransition:E,unstable_defaultShouldRevalidate:S,unstable_useTransitions:p}={}){let N=Nm(),y=Xt(),U=Xn(u,{relative:v});return A.useCallback(H=>{if(g0(H,f)){H.preventDefault();let Y=m!==void 0?m:Yn(y)===Yn(U),X=()=>N(u,{replace:Y,unstable_mask:c,state:d,preventScrollReset:h,relative:v,viewTransition:E,unstable_defaultShouldRevalidate:S});p?A.startTransition(()=>X()):X()}},[y,N,U,m,c,d,f,u,h,v,E,S,p])}var Y0=0,G0=()=>`__${String(++Y0)}__`;function X0(){let{router:u}=Cm("useSubmit"),{basename:f}=A.useContext(Tt),m=u0(),c=u.fetch,d=u.navigate;return A.useCallback(async(h,v={})=>{let{action:E,method:S,encType:p,formData:N,body:y}=b0(h,f);if(v.navigate===!1){let U=v.fetcherKey||G0();await c(U,m,v.action||E,{unstable_defaultShouldRevalidate:v.unstable_defaultShouldRevalidate,preventScrollReset:v.preventScrollReset,formData:N,body:y,formMethod:v.method||S,formEncType:v.encType||p,flushSync:v.flushSync})}else await d(v.action||E,{unstable_defaultShouldRevalidate:v.unstable_defaultShouldRevalidate,preventScrollReset:v.preventScrollReset,formData:N,body:y,formMethod:v.method||S,formEncType:v.encType||p,replace:v.replace,state:v.state,fromRouteId:m,flushSync:v.flushSync,viewTransition:v.viewTransition})},[c,d,f,m])}function k0(u,{relative:f}={}){let{basename:m}=A.useContext(Tt),c=A.useContext(Jt);Le(c,"useFormAction must be used inside a RouteContext");let[d]=c.matches.slice(-1),h={...Xn(u||".",{relative:f})},v=Xt();if(u==null){h.search=v.search;let E=new URLSearchParams(h.search),S=E.getAll("index");if(S.some(N=>N==="")){E.delete("index"),S.filter(y=>y).forEach(y=>E.append("index",y));let N=E.toString();h.search=N?`?${N}`:""}}return(!u||u===".")&&d.route.index&&(h.search=h.search?h.search.replace(/^\?/,"?index&"):"?index"),m!=="/"&&(h.pathname=h.pathname==="/"?m:Kt([m,h.pathname])),Yn(h)}function Q0(u,{relative:f}={}){let m=A.useContext(zm);Le(m!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:c}=Cm("useViewTransitionState"),d=Xn(u,{relative:f});if(!m.isTransitioning)return!1;let h=ma(m.currentLocation.pathname,c)||m.currentLocation.pathname,v=ma(m.nextLocation.pathname,c)||m.nextLocation.pathname;return fu(d.pathname,v)!=null||fu(d.pathname,h)!=null}function Z0(){const[u,f]=A.useState(!0);return A.useEffect(()=>{const m=setTimeout(()=>{f(!1)},500);return()=>clearTimeout(m)},[]),o.jsxs("div",{id:"loader",style:{opacity:u?1:0,transition:"opacity 0.5s ease",pointerEvents:u?"auto":"none"},children:[o.jsx("div",{className:"spinner"}),o.jsx("p",{className:"loader-text",children:"Loading..."})]})}function Um(){const[u,f]=A.useState(null);A.useEffect(()=>{const d=localStorage.getItem("theme");if(d)f(d==="dark"),m(d);else{const h=window.matchMedia("(prefers-color-scheme: dark)").matches;f(h),m(h?"dark":"light")}},[]);const m=d=>{document.documentElement.classList.remove("light-theme","dark-theme"),d==="light"?document.documentElement.classList.add("light-theme"):document.documentElement.classList.add("dark-theme"),localStorage.setItem("theme",d)},c=()=>{const d=u?"light":"dark";f(!u),m(d)};return u===null?null:o.jsx("button",{onClick:c,title:u?"Switch to Light Mode":"Switch to Dark Mode",style:{background:"transparent",border:"none",color:"inherit",cursor:"pointer",fontSize:"1.2rem",padding:"8px",display:"flex",alignItems:"center",justifyContent:"center",width:"36px",height:"36px",transition:"all 0.2s ease"},onMouseEnter:d=>d.target.style.opacity="0.7",onMouseLeave:d=>d.target.style.opacity="1",children:u?o.jsx("i",{className:"fas fa-sun"}):o.jsx("i",{className:"fas fa-moon"})})}function V0({open:u,onClose:f}){return o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
            .overlay {
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,0.6);
                opacity: 0;
                pointer-events: none;
                transition: 0.2s;
                z-index: 10;
            }

            .overlay.show {
                opacity: 1;
                pointer-events: auto;
            }

            .menu {
                position: fixed;
                top: 0;
                right: 0;
                height: 100dvh;
                width: min(55vw, 320px);

                background: var(--bg-secondary);
                border-left: 1px solid var(--border-color);

                padding: 20px;
                padding-top: 120px;

                transform: translateX(100%);
                transition: 0.25s ease;
                z-index: 101;

                display: flex;
                flex-direction: column;
                gap: 15px;
                overflow-y: auto;
            }

            .menu.open {
                transform: translateX(0);
            }

            .section {
                display: flex;
                flex-direction: column;
                gap: 8px;
            }

            .title {
                font-size: 11px;
                color: var(--text-tertiary);
                letter-spacing: 1px;
                text-transform: uppercase;
            }

            .link {
                font-size: 15px;
                color: var(--text-secondary);
                text-decoration: none;
                padding: 4px 0;
                transition: all 0.2s ease;
            }

            .link:hover {
                color: var(--text-primary);
            }

            .divider {
                height: 1px;
                background: var(--border-color);
                margin: 5px 0;
            }

            .header-btn {
                background: var(--accent-primary);
                color: white;
                padding: 10px;
                text-align: center;
                border-radius: 8px;
                font-weight: 600;
                font-size: 13px;
                text-decoration: none;
                transition: all 0.2s ease;
            }

            .header-btn:hover {
                background: var(--accent-hover);
            }

            .theme-toggle-wrapper {
                position: fixed;
                top: 100px;
                right: 30px;
                z-index: 1002;
                display: none;
                opacity: 0;
                pointer-events: none;
                transition: all 0.25s ease;
                transform: translateX(100%);
            }

            .theme-toggle-wrapper.show {
                opacity: 1;
                pointer-events: auto;
                transform: translateX(0);
            }

            @media (max-width: 990px) {
                .theme-toggle-wrapper {
                    display: block;
                }
            }

        `}),o.jsx("div",{className:`overlay ${u?"show":""}`,onClick:f}),o.jsx("div",{className:`theme-toggle-wrapper ${u?"show":""}`,children:o.jsx(Um,{})}),o.jsxs("div",{className:`menu ${u?"open":""}`,children:[o.jsxs("div",{className:"section",children:[o.jsx("div",{className:"title",children:"Project"}),o.jsx(De,{className:"link",to:"/about",onClick:f,children:"About"}),o.jsx("a",{className:"link",href:"https://docs.freedomloader.acnolo.fr/",onClick:f,children:"Documentation"})]}),o.jsx("div",{className:"divider"}),o.jsxs("div",{className:"section",children:[o.jsx("div",{className:"title",children:"Explore"}),o.jsx(De,{className:"link",to:"/faq",onClick:f,children:"FAQ"}),o.jsx(De,{className:"link",to:"/contact",onClick:f,children:"Contact"})]}),o.jsx("div",{className:"divider"}),o.jsxs("div",{className:"section",children:[o.jsx("div",{className:"title",children:"Workshop"}),o.jsx("a",{className:"link",href:"https://masteracnolo.github.io/Freedom-Loader-Workshop/",target:"_blank",rel:"noopener noreferrer",children:"Browse Themes"}),o.jsx("a",{className:"link",href:"https://masteracnolo.github.io/Freedom-Loader-Workshop/create.html",target:"_blank",rel:"noopener noreferrer",children:"Create"})]}),o.jsx("div",{className:"divider"}),o.jsxs("div",{className:"section",children:[o.jsx("div",{className:"title",children:"Contribute"}),o.jsx("a",{className:"link",href:"https://github.com/MasterAcnolo/Freedom-Loader",children:"GitHub"}),o.jsx(De,{className:"link",to:"/contributing",onClick:f,children:"Guide"})]}),o.jsx(De,{to:"/download",className:"header-btn",onClick:f,children:"Download"})]})]})}function K0(){const[u,f]=A.useState(null),[m,c]=A.useState(!1);return o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
            .header {
                display: flex;
                align-items: center;
                padding: 12px 40px;
                background: var(--header-bg);
                border-bottom: 1px solid var(--header-border);
                transition: all 0.3s ease;
                position: sticky;
                top: 0;
                z-index: 200;
            }

            .logo img {
                height: 65px;
                transition: transform 0.3s ease, filter 0.3s ease;
                cursor: pointer;
                filter: invert(0);
            }

            :root.light-theme .logo img {
                filter: invert(1);
            }

            .logo img:hover {
                transform: scale(1.03);
                filter: brightness(0.8) invert(var(--logo-invert, 0));
            }

            .logo img.active {
                transform: scale(0.85);
                filter: brightness(1.2);
            }

            .nav {
                display: flex;
                align-items: center;
                gap: 40px;
                margin-left: auto;
            }

            .nav a, .trigger {
                text-decoration: none;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 6px;
                font-size: 18px;
                font-weight: 500;
            }

            .item {
                position: relative;
                padding: 10px 0;
            }

            .item::before {
                content: "";
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                height: 18px;
            }

            .arrow {
                font-size: 20px;
                transition: transform 0.2s;
            }

            .item.open .arrow {
                transform: rotate(180deg);
            }

            .dropdown {
                position: absolute;
                top: calc(100% + 12px);
                left: 0;

                background: var(--bg-secondary);
                border: 1px solid var(--border-color);
                border-radius: 10px;

                padding: 10px;
                display: flex;
                flex-direction: column;
                min-width: 220px;

                opacity: 0;
                transform: translateY(8px);
                pointer-events: none;
                transition: 0.2s ease;
                z-index: 200;

            }

            .item.open .dropdown {
                opacity: 1;
                transform: translateY(0);
                pointer-events: auto;
            }

            .dropdown a {
                padding: 9px 10px;
                border-radius: 6px;
                color: var(--text-secondary);
                font-size: 14px;
                z-index: 200;
                text-decoration: none;

            }

            .dropdown a:hover {
                background: var(--card-bg);
                color: var(--text-primary);
                z-index: 200;

            }

            .header-btn {
                background: white;
                color: black;
                padding: 10px 20px;
                border-radius: 6px;
                font-weight: 600;
                font-size: 14px;
                text-decoration: none;
                transition: all 0.2s ease;
            }

            .header-btn:hover {
                background: rgba(255, 255, 255, 0.9);
                transform: translateY(-1px);
            }

            .header-btn:active {
                transform: translateY(0);
            }

           .hamburger {
                display: none; 
                width: 30px;
                height: 22px;
                position: fixed;
                top: 36px;
                right: 40px;
                cursor: pointer;
                z-index: 1000;
                margin-left: auto;
            }

            .hamburger span {
                position: absolute;
                left: 0;
                width: 100%;
                height: 2px;
                background: var(--text-primary);
                border-radius: 2px;
                transition: 0.25s ease;
            }

            /* position initiale */
            .hamburger span:nth-child(1) {
                top: 0;
            }

            .hamburger span:nth-child(2) {
                top: 10px;
            }

            .hamburger span:nth-child(3) {
                top: 20px;
            }

            /* état OPEN → morph X */
            .hamburger.open span:nth-child(1) {
                top: 10px;
                transform: rotate(45deg);
            }

            .hamburger.open span:nth-child(2) {
                opacity: 0;
                transform: translateX(-10px);
            }

            .hamburger.open span:nth-child(3) {
                top: 10px;
                transform: rotate(-45deg);
            }

            @media (max-width: 990px) {
                .nav {
                    display: none;
                }

                .hamburger {
                    display: block;
                }
            }
        `}),o.jsxs("header",{className:"header",children:[o.jsx(De,{to:"/",className:"logo",children:o.jsx("img",{src:"./assets/icon/Freedom_Loader.png",alt:"logo"})}),o.jsxs("nav",{className:"nav",children:[o.jsxs("div",{className:`item ${u==="project"?"open":""}`,onMouseEnter:()=>f("project"),onMouseLeave:()=>f(null),children:[o.jsxs("div",{className:"trigger",children:["Project ",o.jsx("span",{className:"arrow",children:"▾"})]}),o.jsxs("div",{className:"dropdown",children:[o.jsx(De,{to:"/about",children:"About"}),o.jsx("a",{href:"https://docs.freedomloader.acnolo.fr/",children:"Documentation"})]})]}),o.jsxs("div",{className:`item ${u==="explore"?"open":""}`,onMouseEnter:()=>f("explore"),onMouseLeave:()=>f(null),children:[o.jsxs("div",{className:"trigger",children:["Explore ",o.jsx("span",{className:"arrow",children:"▾"})]}),o.jsxs("div",{className:"dropdown",children:[o.jsx(De,{to:"/faq",children:"FAQ"}),o.jsx(De,{to:"/contact",children:"Contact"})]})]}),o.jsxs("div",{className:`item ${u==="workshop"?"open":""}`,onMouseEnter:()=>f("workshop"),onMouseLeave:()=>f(null),children:[o.jsxs("div",{className:"trigger",children:["Workshop ",o.jsx("span",{className:"arrow",children:"▾"})]}),o.jsxs("div",{className:"dropdown",children:[o.jsx("a",{href:"https://workshop.freedomloader.acnolo.fr/",target:"_blank",rel:"noopener noreferrer",children:"Browse Themes"}),o.jsx("a",{href:"https://workshop.freedomloader.acnolo.fr/create.html",target:"_blank",rel:"noopener noreferrer",children:"Create Theme"})]})]}),o.jsxs("div",{className:`item ${u==="contribute"?"open":""}`,onMouseEnter:()=>f("contribute"),onMouseLeave:()=>f(null),children:[o.jsxs("div",{className:"trigger",children:["Contribute ",o.jsx("span",{className:"arrow",children:"▾"})]}),o.jsxs("div",{className:"dropdown",children:[o.jsx("a",{href:"https://github.com/MasterAcnolo/Freedom-Loader",children:"GitHub"}),o.jsx(De,{to:"/contributing",children:"Guide"})]})]}),o.jsx(De,{to:"/download",className:"header-btn",children:"Download"}),o.jsx(Um,{})]}),o.jsxs("div",{className:`hamburger ${m?"open":""}`,onClick:()=>c(!m),children:[o.jsx("span",{}),o.jsx("span",{}),o.jsx("span",{})]})]}),o.jsx(V0,{open:m,onClose:()=>c(!1)})]})}function J0(){const u=new Date().getFullYear();return o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
                footer {
                    background: var(--bg-tertiary);
                    color: var(--text-primary);
                    padding: 50px 10% 20px;
                    font-family: Poppins;
                    margin-top: 60px;
                    border-top: 1px solid var(--border-color);
                    transition: all 0.3s ease;
                }

                .footer-container {
                    display: flex;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 40px;
                    margin-bottom: 30px;
                    max-width: 1400px;
                    margin-left: auto;
                    margin-right: auto;
                }

                .footer-brand {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                    min-width: 200px;
                }

                .footer-brand img {
                    height: 60px;
                    width: auto;
                    transition: transform 0.3s ease, filter 0.3s ease;
                    filter: invert(0);
                }

                :root.light-theme .footer-brand img {
                    filter: invert(1);
                }

                .footer-brand p {
                    color: var(--text-secondary);
                    font-size: 0.95rem;
                    margin: 0;
                }

                .footer-column {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }

                .footer-column h4 {
                    margin: 0 0 10px 0;
                    font-size: 1rem;
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    color: var(--text-secondary);
                }

                .footer-column a {
                    color: var(--text-secondary);
                    text-decoration: none;
                    transition: all 0.2s ease;
                    font-size: 0.9rem;
                }

                .footer-column a:hover {
                    color: var(--text-primary);
                }

                .footer-socials {
                    display: flex;
                    gap: 15px;
                    flex-wrap: wrap;
                }

                .footer-socials a {
                    width: 40px;
                    height: 40px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--card-bg);
                    border: 1px solid var(--border-color);
                    border-radius: 6px;
                    color: var(--text-secondary);
                    transition: all 0.3s ease;
                    font-size: 1.2rem;
                }

                .footer-socials svg {
                    width: 20px;
                    height: 20px;
                    stroke: currentColor;
                    fill: none;
                }

                .footer-socials img {
                    width: 20px;
                    height: 20px;
                    filter: invert(0);
                    transition: all 0.3s ease;
                }

                :root.dark-theme .footer-socials img {
                    filter: invert(1);
                }

                @media (prefers-color-scheme: dark) {
                    :root:not(.light-theme) .footer-socials img {
                        filter: invert(1);
                    }
                }

                .footer-socials svg {
                    width: 20px;
                    height: 20px;
                    stroke: currentColor;
                    fill: none;
                }

                .footer-socials a:hover {
                    opacity: 1;
                    background: var(--accent-primary);
                    color: white;
                    transform: translateY(-3px);
                }

                .footer-socials a:hover img {
                    filter: brightness(0) invert(1);
                }

                .footer-socials a:hover svg {
                    stroke: white;
                    fill: white;
                }

                .footer-bottom {
                    border-top: 1px solid var(--border-color);
                    padding-top: 20px;
                    text-align: center;
                    font-size: 0.85rem;
                    opacity: 0.7;
                    max-width: 1400px;
                    margin-left: auto;
                    margin-right: auto;
                }

                /* Responsive */
                @media (max-width: 900px) {
                    .footer-container {
                        flex-direction: column;
                        align-items: center;
                        text-align: center;
                        gap: 30px;
                    }

                    .footer-brand {
                        align-items: center;
                    }

                    .footer-column {
                        align-items: center;
                    }

                    .footer-column a {
                        transition: all 0.2s ease;
                    }

                    .footer-column a:hover {
                        transform: none;
                        opacity: 1;
                    }

                    .footer-socials {
                        justify-content: center;
                    }
                }

                @media (max-width: 500px) {
                    footer {
                        padding: 30px 5% 15px;
                    }

                    .footer-container {
                        gap: 20px;
                    }

                    .footer-column h4 {
                        font-size: 0.9rem;
                    }

                    .footer-column a {
                        font-size: 0.85rem;
                    }

                    .footer-bottom {
                        font-size: 0.75rem;
                    }
                }
            `}),o.jsxs("footer",{children:[o.jsxs("div",{className:"footer-container",children:[o.jsxs("div",{className:"footer-brand",children:[o.jsx(De,{to:"/",children:o.jsx("img",{src:"./assets/icon/Freedom_Loader.png",alt:"Freedom Loader"})}),o.jsx("p",{children:"Put Freedom in your Downloads."})]}),o.jsxs("div",{className:"footer-column",children:[o.jsx("h4",{children:"Site"}),o.jsx(De,{to:"/",children:"Home"}),o.jsx(De,{to:"/about",children:"About"}),o.jsx(De,{to:"/download",children:"Download"})]}),o.jsxs("div",{className:"footer-column",children:[o.jsx("h4",{children:"Workshop"}),o.jsx("a",{href:"https://masteracnolo.github.io/Freedom-Loader-Workshop/",target:"_blank",rel:"noopener noreferrer",children:"Browse Themes"}),o.jsx("a",{href:"https://masteracnolo.github.io/Freedom-Loader-Workshop/create.html",target:"_blank",rel:"noopener noreferrer",children:"Create Theme"})]}),o.jsxs("div",{className:"footer-column",children:[o.jsx("h4",{children:"Legal"}),o.jsx(De,{to:"/contact",children:"Contact"}),o.jsx(De,{to:"/privacy",children:"Privacy"}),o.jsx(De,{to:"/terms",children:"Terms"})]}),o.jsxs("div",{className:"footer-column",children:[o.jsx("h4",{children:"Community"}),o.jsx(De,{to:"/faq",children:"FAQ"}),o.jsx("a",{href:"https://docs.freedomloader.acnolo.fr/",children:"Documentation"}),o.jsx(De,{to:"/contributing",children:"Contributing"}),o.jsx("a",{href:"https://github.com/MasterAcnolo/Freedom-Loader/discussions",target:"_blank",rel:"noopener noreferrer",children:"Discussions"})]}),o.jsxs("div",{className:"footer-column",children:[o.jsx("h4",{children:"Follow Us"}),o.jsxs("div",{className:"footer-socials",children:[o.jsx("a",{href:"https://acnolo.fr/",target:"_blank",rel:"noopener noreferrer",title:"Website",children:o.jsx("img",{src:"./assets/icon/globe-solid-full.svg",alt:"Website"})}),o.jsx("a",{href:"https://github.com/MasterAcnolo",target:"_blank",rel:"noopener noreferrer",title:"GitHub",children:o.jsx("img",{src:"./assets/icon/github-brands-solid-full.svg",alt:"GitHub"})})]})]})]}),o.jsx("div",{className:"footer-bottom",children:o.jsxs("p",{children:["© ",u," Freedom Loader — All rights reserved."]})})]})]})}function F0(){const{pathname:u}=Xt();return A.useEffect(()=>{window.scrollTo({top:0,left:0,behavior:"instant"})},[u]),null}var su={exports:{}},$0=su.exports,gm;function W0(){return gm||(gm=1,(function(u,f){(function(m,c){u.exports=c()})($0,function(){return(function(m){function c(h){if(d[h])return d[h].exports;var v=d[h]={exports:{},id:h,loaded:!1};return m[h].call(v.exports,v,v.exports,c),v.loaded=!0,v.exports}var d={};return c.m=m,c.c=d,c.p="dist/",c(0)})([function(m,c,d){function h(J){return J&&J.__esModule?J:{default:J}}var v=Object.assign||function(J){for(var se=1;se<arguments.length;se++){var _=arguments[se];for(var B in _)Object.prototype.hasOwnProperty.call(_,B)&&(J[B]=_[B])}return J},E=d(1),S=(h(E),d(6)),p=h(S),N=d(7),y=h(N),U=d(8),H=h(U),Y=d(9),X=h(Y),q=d(10),K=h(q),te=d(11),W=h(te),Se=d(14),xe=h(Se),ce=[],P=!1,ne={offset:120,delay:0,easing:"ease",duration:400,disable:!1,once:!1,startEvent:"DOMContentLoaded",throttleDelay:99,debounceDelay:50,disableMutationObserver:!1},Ne=function(){var J=arguments.length>0&&arguments[0]!==void 0&&arguments[0];if(J&&(P=!0),P)return ce=(0,W.default)(ce,ne),(0,K.default)(ce,ne.once),ce},Ke=function(){ce=(0,xe.default)(),Ne()},Z=function(){ce.forEach(function(J,se){J.node.removeAttribute("data-aos"),J.node.removeAttribute("data-aos-easing"),J.node.removeAttribute("data-aos-duration"),J.node.removeAttribute("data-aos-delay")})},G=function(J){return J===!0||J==="mobile"&&X.default.mobile()||J==="phone"&&X.default.phone()||J==="tablet"&&X.default.tablet()||typeof J=="function"&&J()===!0},re=function(J){ne=v(ne,J),ce=(0,xe.default)();var se=document.all&&!window.atob;return G(ne.disable)||se?Z():(ne.disableMutationObserver||H.default.isSupported()||(console.info(`
      aos: MutationObserver is not supported on this browser,
      code mutations observing has been disabled.
      You may have to call "refreshHard()" by yourself.
    `),ne.disableMutationObserver=!0),document.querySelector("body").setAttribute("data-aos-easing",ne.easing),document.querySelector("body").setAttribute("data-aos-duration",ne.duration),document.querySelector("body").setAttribute("data-aos-delay",ne.delay),ne.startEvent==="DOMContentLoaded"&&["complete","interactive"].indexOf(document.readyState)>-1?Ne(!0):ne.startEvent==="load"?window.addEventListener(ne.startEvent,function(){Ne(!0)}):document.addEventListener(ne.startEvent,function(){Ne(!0)}),window.addEventListener("resize",(0,y.default)(Ne,ne.debounceDelay,!0)),window.addEventListener("orientationchange",(0,y.default)(Ne,ne.debounceDelay,!0)),window.addEventListener("scroll",(0,p.default)(function(){(0,K.default)(ce,ne.once)},ne.throttleDelay)),ne.disableMutationObserver||H.default.ready("[data-aos]",Ke),ce)};m.exports={init:re,refresh:Ne,refreshHard:Ke}},function(m,c){},,,,,function(m,c){(function(d){function h(G,re,J){function se(he){var Fe=k,At=I;return k=I=void 0,it=he,le=G.apply(At,Fe)}function _(he){return it=he,ve=setTimeout(me,re),mt?se(he):le}function B(he){var Fe=he-ye,At=he-it,kn=re-Fe;return ht?Ke(kn,ae-At):kn}function F(he){var Fe=he-ye,At=he-it;return ye===void 0||Fe>=re||Fe<0||ht&&At>=ae}function me(){var he=Z();return F(he)?je(he):void(ve=setTimeout(me,B(he)))}function je(he){return ve=void 0,Ce&&k?se(he):(k=I=void 0,le)}function x(){ve!==void 0&&clearTimeout(ve),it=0,k=ye=I=ve=void 0}function D(){return ve===void 0?le:je(Z())}function L(){var he=Z(),Fe=F(he);if(k=arguments,I=this,ye=he,Fe){if(ve===void 0)return _(ye);if(ht)return ve=setTimeout(me,re),se(ye)}return ve===void 0&&(ve=setTimeout(me,re)),le}var k,I,ae,le,ve,ye,it=0,mt=!1,ht=!1,Ce=!0;if(typeof G!="function")throw new TypeError(U);return re=N(re)||0,E(J)&&(mt=!!J.leading,ht="maxWait"in J,ae=ht?Ne(N(J.maxWait)||0,re):ae,Ce="trailing"in J?!!J.trailing:Ce),L.cancel=x,L.flush=D,L}function v(G,re,J){var se=!0,_=!0;if(typeof G!="function")throw new TypeError(U);return E(J)&&(se="leading"in J?!!J.leading:se,_="trailing"in J?!!J.trailing:_),h(G,re,{leading:se,maxWait:re,trailing:_})}function E(G){var re=typeof G>"u"?"undefined":y(G);return!!G&&(re=="object"||re=="function")}function S(G){return!!G&&(typeof G>"u"?"undefined":y(G))=="object"}function p(G){return(typeof G>"u"?"undefined":y(G))=="symbol"||S(G)&&ne.call(G)==Y}function N(G){if(typeof G=="number")return G;if(p(G))return H;if(E(G)){var re=typeof G.valueOf=="function"?G.valueOf():G;G=E(re)?re+"":re}if(typeof G!="string")return G===0?G:+G;G=G.replace(X,"");var J=K.test(G);return J||te.test(G)?W(G.slice(2),J?2:8):q.test(G)?H:+G}var y=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(G){return typeof G}:function(G){return G&&typeof Symbol=="function"&&G.constructor===Symbol&&G!==Symbol.prototype?"symbol":typeof G},U="Expected a function",H=NaN,Y="[object Symbol]",X=/^\s+|\s+$/g,q=/^[-+]0x[0-9a-f]+$/i,K=/^0b[01]+$/i,te=/^0o[0-7]+$/i,W=parseInt,Se=(typeof d>"u"?"undefined":y(d))=="object"&&d&&d.Object===Object&&d,xe=(typeof self>"u"?"undefined":y(self))=="object"&&self&&self.Object===Object&&self,ce=Se||xe||Function("return this")(),P=Object.prototype,ne=P.toString,Ne=Math.max,Ke=Math.min,Z=function(){return ce.Date.now()};m.exports=v}).call(c,(function(){return this})())},function(m,c){(function(d){function h(Z,G,re){function J(Ce){var he=L,Fe=k;return L=k=void 0,ye=Ce,ae=Z.apply(Fe,he)}function se(Ce){return ye=Ce,le=setTimeout(F,G),it?J(Ce):ae}function _(Ce){var he=Ce-ve,Fe=Ce-ye,At=G-he;return mt?Ne(At,I-Fe):At}function B(Ce){var he=Ce-ve,Fe=Ce-ye;return ve===void 0||he>=G||he<0||mt&&Fe>=I}function F(){var Ce=Ke();return B(Ce)?me(Ce):void(le=setTimeout(F,_(Ce)))}function me(Ce){return le=void 0,ht&&L?J(Ce):(L=k=void 0,ae)}function je(){le!==void 0&&clearTimeout(le),ye=0,L=ve=k=le=void 0}function x(){return le===void 0?ae:me(Ke())}function D(){var Ce=Ke(),he=B(Ce);if(L=arguments,k=this,ve=Ce,he){if(le===void 0)return se(ve);if(mt)return le=setTimeout(F,G),J(ve)}return le===void 0&&(le=setTimeout(F,G)),ae}var L,k,I,ae,le,ve,ye=0,it=!1,mt=!1,ht=!0;if(typeof Z!="function")throw new TypeError(y);return G=p(G)||0,v(re)&&(it=!!re.leading,mt="maxWait"in re,I=mt?ne(p(re.maxWait)||0,G):I,ht="trailing"in re?!!re.trailing:ht),D.cancel=je,D.flush=x,D}function v(Z){var G=typeof Z>"u"?"undefined":N(Z);return!!Z&&(G=="object"||G=="function")}function E(Z){return!!Z&&(typeof Z>"u"?"undefined":N(Z))=="object"}function S(Z){return(typeof Z>"u"?"undefined":N(Z))=="symbol"||E(Z)&&P.call(Z)==H}function p(Z){if(typeof Z=="number")return Z;if(S(Z))return U;if(v(Z)){var G=typeof Z.valueOf=="function"?Z.valueOf():Z;Z=v(G)?G+"":G}if(typeof Z!="string")return Z===0?Z:+Z;Z=Z.replace(Y,"");var re=q.test(Z);return re||K.test(Z)?te(Z.slice(2),re?2:8):X.test(Z)?U:+Z}var N=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(Z){return typeof Z}:function(Z){return Z&&typeof Symbol=="function"&&Z.constructor===Symbol&&Z!==Symbol.prototype?"symbol":typeof Z},y="Expected a function",U=NaN,H="[object Symbol]",Y=/^\s+|\s+$/g,X=/^[-+]0x[0-9a-f]+$/i,q=/^0b[01]+$/i,K=/^0o[0-7]+$/i,te=parseInt,W=(typeof d>"u"?"undefined":N(d))=="object"&&d&&d.Object===Object&&d,Se=(typeof self>"u"?"undefined":N(self))=="object"&&self&&self.Object===Object&&self,xe=W||Se||Function("return this")(),ce=Object.prototype,P=ce.toString,ne=Math.max,Ne=Math.min,Ke=function(){return xe.Date.now()};m.exports=h}).call(c,(function(){return this})())},function(m,c){function d(N){var y=void 0,U=void 0;for(y=0;y<N.length;y+=1)if(U=N[y],U.dataset&&U.dataset.aos||U.children&&d(U.children))return!0;return!1}function h(){return window.MutationObserver||window.WebKitMutationObserver||window.MozMutationObserver}function v(){return!!h()}function E(N,y){var U=window.document,H=h(),Y=new H(S);p=y,Y.observe(U.documentElement,{childList:!0,subtree:!0,removedNodes:!0})}function S(N){N&&N.forEach(function(y){var U=Array.prototype.slice.call(y.addedNodes),H=Array.prototype.slice.call(y.removedNodes),Y=U.concat(H);if(d(Y))return p()})}Object.defineProperty(c,"__esModule",{value:!0});var p=function(){};c.default={isSupported:v,ready:E}},function(m,c){function d(U,H){if(!(U instanceof H))throw new TypeError("Cannot call a class as a function")}function h(){return navigator.userAgent||navigator.vendor||window.opera||""}Object.defineProperty(c,"__esModule",{value:!0});var v=(function(){function U(H,Y){for(var X=0;X<Y.length;X++){var q=Y[X];q.enumerable=q.enumerable||!1,q.configurable=!0,"value"in q&&(q.writable=!0),Object.defineProperty(H,q.key,q)}}return function(H,Y,X){return Y&&U(H.prototype,Y),X&&U(H,X),H}})(),E=/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i,S=/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i,p=/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i,N=/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i,y=(function(){function U(){d(this,U)}return v(U,[{key:"phone",value:function(){var H=h();return!(!E.test(H)&&!S.test(H.substr(0,4)))}},{key:"mobile",value:function(){var H=h();return!(!p.test(H)&&!N.test(H.substr(0,4)))}},{key:"tablet",value:function(){return this.mobile()&&!this.phone()}}]),U})();c.default=new y},function(m,c){Object.defineProperty(c,"__esModule",{value:!0});var d=function(v,E,S){var p=v.node.getAttribute("data-aos-once");E>v.position?v.node.classList.add("aos-animate"):typeof p<"u"&&(p==="false"||!S&&p!=="true")&&v.node.classList.remove("aos-animate")},h=function(v,E){var S=window.pageYOffset,p=window.innerHeight;v.forEach(function(N,y){d(N,p+S,E)})};c.default=h},function(m,c,d){function h(p){return p&&p.__esModule?p:{default:p}}Object.defineProperty(c,"__esModule",{value:!0});var v=d(12),E=h(v),S=function(p,N){return p.forEach(function(y,U){y.node.classList.add("aos-init"),y.position=(0,E.default)(y.node,N.offset)}),p};c.default=S},function(m,c,d){function h(p){return p&&p.__esModule?p:{default:p}}Object.defineProperty(c,"__esModule",{value:!0});var v=d(13),E=h(v),S=function(p,N){var y=0,U=0,H=window.innerHeight,Y={offset:p.getAttribute("data-aos-offset"),anchor:p.getAttribute("data-aos-anchor"),anchorPlacement:p.getAttribute("data-aos-anchor-placement")};switch(Y.offset&&!isNaN(Y.offset)&&(U=parseInt(Y.offset)),Y.anchor&&document.querySelectorAll(Y.anchor)&&(p=document.querySelectorAll(Y.anchor)[0]),y=(0,E.default)(p).top,Y.anchorPlacement){case"top-bottom":break;case"center-bottom":y+=p.offsetHeight/2;break;case"bottom-bottom":y+=p.offsetHeight;break;case"top-center":y+=H/2;break;case"bottom-center":y+=H/2+p.offsetHeight;break;case"center-center":y+=H/2+p.offsetHeight/2;break;case"top-top":y+=H;break;case"bottom-top":y+=p.offsetHeight+H;break;case"center-top":y+=p.offsetHeight/2+H}return Y.anchorPlacement||Y.offset||isNaN(N)||(U=N),y+U};c.default=S},function(m,c){Object.defineProperty(c,"__esModule",{value:!0});var d=function(h){for(var v=0,E=0;h&&!isNaN(h.offsetLeft)&&!isNaN(h.offsetTop);)v+=h.offsetLeft-(h.tagName!="BODY"?h.scrollLeft:0),E+=h.offsetTop-(h.tagName!="BODY"?h.scrollTop:0),h=h.offsetParent;return{top:E,left:v}};c.default=d},function(m,c){Object.defineProperty(c,"__esModule",{value:!0});var d=function(h){return h=h||document.querySelectorAll("[data-aos]"),Array.prototype.map.call(h,function(v){return{node:v}})};c.default=d}])})})(su)),su.exports}var I0=W0();const P0=ng(I0),ev=[{icon:"fa-sliders",title:"Choose what works for you",description:"Pick the format and quality you want before you download."},{icon:"fa-folder-open",title:"Save files where you want",description:"Set your download location and keep your media organized."},{icon:"fa-palette",title:"Make the app your own",description:"Adjust the look with themes from the app and the community workshop."}];function tv(){return A.useEffect(()=>{document.title="Freedom Loader"},[]),A.useEffect(()=>{P0.init({duration:650,easing:"ease-out-cubic",offset:70,once:!0,disable:()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches})},[]),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
                .home-page {
                    color: var(--text-primary);
                    background: var(--bg-primary);
                }

                .home-container {
                    width: min(1120px, calc(100% - 48px));
                    margin: 0 auto;
                }

                .home-hero {
                    padding: clamp(56px, 8vw, 100px) 0 84px;
                    background:
                        radial-gradient(ellipse at 82% 48%, color-mix(in srgb, var(--accent-primary) 12%, transparent), transparent 38%),
                        var(--bg-primary);
                }

                .home-hero-grid {
                    display: grid;
                    grid-template-columns: minmax(0, 1fr) minmax(260px, 0.8fr);
                    align-items: center;
                    gap: clamp(36px, 7vw, 84px);
                }

                @keyframes home-enter {
                    from {
                        opacity: 0;
                        transform: translateX(-28px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes home-preview-enter {
                    from {
                        opacity: 0;
                        transform: translateX(28px) scale(0.97);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0) scale(1);
                    }
                }

                .home-hero-copy {
                    animation: home-enter 700ms ease-out both;
                }

                .home-hero-copy h1 {
                    max-width: 640px;
                    margin: 0;
                    font-size: clamp(2.6rem, 5.4vw, 4.5rem);
                    font-weight: 700;
                    letter-spacing: 0;
                    line-height: 1.12;
                }

                .home-hero-copy h1 span {
                    color: var(--accent-primary);
                }

                .home-lead {
                    max-width: 570px;
                    margin: 22px 0 0;
                    color: var(--text-secondary);
                    font-size: 1.1rem;
                    line-height: 1.75;
                }

                .home-actions {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 12px;
                    margin-top: 30px;
                }

                .home-button {
                    display: inline-flex;
                    min-height: 46px;
                    align-items: center;
                    justify-content: center;
                    gap: 9px;
                    padding: 0 20px;
                    border: 1px solid var(--border-color);
                    border-radius: 8px;
                    color: var(--text-primary);
                    font-size: 0.95rem;
                    font-weight: 600;
                    text-decoration: none;
                    transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
                }

                .home-button:hover {
                    transform: translateY(-2px);
                }

                .home-button-primary {
                    border-color: var(--accent-primary);
                    background: var(--accent-primary);
                    color: #fff;
                }

                .home-button-primary:hover {
                    border-color: var(--accent-hover);
                    background: var(--accent-hover);
                }

                .home-button-secondary {
                    background: var(--card-bg);
                }

                .home-button-secondary:hover {
                    border-color: var(--text-secondary);
                    background: var(--card-hover-bg);
                }

                .home-platforms {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 18px;
                    margin-top: 24px;
                    color: var(--text-tertiary);
                    font-size: 0.86rem;
                }

                .home-platforms span {
                    display: inline-flex;
                    align-items: center;
                    gap: 7px;
                }

                .home-platforms i {
                    color: var(--text-secondary);
                }

                .home-preview {
                    width: fit-content;
                    max-width: 100%;
                    margin: 0 auto;
                    padding: 6px;
                    border: 1px solid var(--border-color);
                    border-radius: 12px;
                    background: var(--bg-secondary);
                    box-shadow: var(--shadow);
                    animation: home-preview-enter 750ms 120ms cubic-bezier(0.2, 0.75, 0.25, 1) both;
                }

                .home-preview img {
                    display: block;
                    width: auto;
                    max-width: 100%;
                    max-height: 490px;
                    border-radius: 6px;
                    object-fit: contain;
                }

                .home-highlights {
                    padding: 64px 0 78px;
                    border-top: 1px solid var(--border-color);
                    background: var(--bg-secondary);
                }

                .home-section-heading {
                    margin-bottom: 30px;
                }

                .home-section-heading h2,
                .home-about h2 {
                    margin: 0;
                    font-size: clamp(1.8rem, 3.5vw, 2.5rem);
                    font-weight: 600;
                    letter-spacing: 0;
                    line-height: 1.25;
                }

                .home-section-heading p,
                .home-about p {
                    max-width: 640px;
                    margin: 12px 0 0;
                    color: var(--text-secondary);
                    line-height: 1.75;
                }

                .home-highlight-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 16px;
                }

                .home-highlight {
                    padding: 22px;
                    border: 1px solid var(--border-color);
                    border-radius: 10px;
                    background: var(--card-bg);
                }

                .home-highlight-icon {
                    color: var(--accent-primary);
                    font-size: 1.25rem;
                }

                .home-highlight h3 {
                    margin: 16px 0 8px;
                    font-size: 1.05rem;
                    font-weight: 600;
                }

                .home-highlight p {
                    margin: 0;
                    color: var(--text-secondary);
                    font-size: 0.92rem;
                    line-height: 1.7;
                }

                .home-about {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 32px;
                    padding: 64px 0 76px;
                }

                .home-about-copy {
                    max-width: 700px;
                }

                .home-about .home-button {
                    flex: 0 0 auto;
                }

                .home-hero-copy h1 {
                    max-width: 620px;
                    font-size: clamp(3rem, 6vw, 5.15rem);
                    letter-spacing: -0.055em;
                    line-height: 1.04;
                }

                .home-hero-copy h1 span {
                    display: block;
                }

                .home-lead {
                    max-width: 510px;
                    font-size: 1.08rem;
                }

                .home-platforms {
                    gap: 21px;
                    margin-top: 28px;
                    font-size: 0.82rem;
                }

                .home-preview {
                    position: relative;
                    padding: 8px;
                    border-radius: 14px;
                    background: color-mix(in srgb, var(--bg-secondary) 90%, transparent);
                    box-shadow: 0 28px 80px color-mix(in srgb, var(--text-primary) 16%, transparent), var(--shadow);
                }

                .home-preview img {
                    border-radius: 8px;
                }

                .home-preview-note {
                    position: absolute;
                    right: -22px;
                    bottom: 32px;
                    display: flex;
                    align-items: center;
                    gap: 11px;
                    padding: 13px 16px;
                    border: 1px solid var(--border-color);
                    border-radius: 10px;
                    background: var(--bg-secondary);
                    box-shadow: var(--shadow);
                    color: var(--text-secondary);
                    font-size: 0.78rem;
                }

                .home-preview-note i {
                    color: var(--accent-primary);
                    font-size: 1.1rem;
                }

                .home-preview-note strong {
                    display: block;
                    color: var(--text-primary);
                    font-size: 0.85rem;
                }

                .home-section-heading h2,
                .home-about h2 {
                    letter-spacing: -0.035em;
                }

                .home-highlight {
                    min-height: 190px;
                    padding: 26px;
                    border-radius: 12px;
                    transition: transform 180ms ease, border-color 180ms ease, background-color 180ms ease;
                }

                .home-highlight:hover {
                    transform: translateY(-4px);
                    border-color: color-mix(in srgb, var(--accent-primary) 55%, var(--border-color));
                    background: var(--card-hover-bg);
                }

                .home-highlight-icon {
                    display: inline-flex;
                    width: 42px;
                    height: 42px;
                    align-items: center;
                    justify-content: center;
                    border: 1px solid color-mix(in srgb, var(--accent-primary) 25%, transparent);
                    border-radius: 10px;
                    background: color-mix(in srgb, var(--accent-primary) 10%, transparent);
                }

                .home-steps {
                    padding: 76px 0 84px;
                    border-top: 1px solid var(--border-color);
                }

                .home-steps-heading {
                    display: flex;
                    align-items: flex-end;
                    justify-content: space-between;
                    gap: 28px;
                    margin-bottom: 34px;
                }

                .home-steps-heading h2 {
                    max-width: 520px;
                    margin: 0;
                    font-size: clamp(1.8rem, 3.5vw, 2.5rem);
                    letter-spacing: -0.035em;
                    line-height: 1.2;
                }

                .home-steps-heading p {
                    max-width: 390px;
                    margin: 0;
                    color: var(--text-secondary);
                    font-size: 0.94rem;
                    line-height: 1.75;
                }

                .home-step-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 14px;
                }

                .home-step {
                    position: relative;
                    min-height: 180px;
                    padding: 24px;
                    border: 1px solid var(--border-color);
                    border-radius: 12px;
                    background: var(--card-bg);
                }

                .home-step-number {
                    color: var(--accent-primary);
                    font-size: 0.8rem;
                    font-weight: 700;
                    letter-spacing: 0.08em;
                }

                .home-step h3 {
                    margin: 30px 0 8px;
                    font-size: 1.08rem;
                }

                .home-step p {
                    margin: 0;
                    color: var(--text-secondary);
                    font-size: 0.9rem;
                    line-height: 1.7;
                }

                .home-about {
                    position: relative;
                    margin-bottom: 30px;
                    padding: 46px;
                    border: 1px solid var(--border-color);
                    border-radius: 14px;
                    background:
                        radial-gradient(ellipse at 100% 0%, color-mix(in srgb, var(--accent-primary) 10%, transparent), transparent 45%),
                        var(--bg-secondary);
                }

                @media (max-width: 780px) {
                    .home-preview-note {
                        right: -8px;
                    }

                    .home-step-grid {
                        grid-template-columns: 1fr;
                    }

                    .home-step {
                        min-height: 0;
                    }

                    .home-step h3 {
                        margin-top: 18px;
                    }

                    .home-steps-heading {
                        align-items: flex-start;
                        flex-direction: column;
                    }
                }

                @media (max-width: 780px) {
                    .home-hero-grid {
                        grid-template-columns: 1fr;
                    }

                    .home-hero-copy {
                        text-align: center;
                    }

                    .home-lead {
                        margin-right: auto;
                        margin-left: auto;
                    }

                    .home-actions,
                    .home-platforms {
                        justify-content: center;
                    }

                    .home-preview img {
                        max-height: 420px;
                    }

                    .home-highlight-grid {
                        grid-template-columns: 1fr;
                    }

                    .home-about {
                        align-items: flex-start;
                        flex-direction: column;
                    }
                }

                @media (max-width: 520px) {
                    .home-container {
                        width: min(100% - 32px, 480px);
                    }

                    .home-hero {
                        padding: 52px 0 64px;
                    }

                    .home-hero-copy h1 {
                        font-size: clamp(2.35rem, 11vw, 3.4rem);
                    }

                    .home-preview-note {
                        right: 5px;
                        bottom: 18px;
                        padding: 10px 12px;
                    }

                    .home-lead {
                        font-size: 1rem;
                    }

                    .home-actions {
                        flex-direction: column;
                    }

                    .home-preview {
                        padding: 7px;
                    }

                    .home-preview img {
                        max-height: 360px;
                    }

                    .home-highlights {
                        padding: 52px 0 60px;
                    }

                    .home-about {
                        margin-bottom: 18px;
                        padding: 28px 22px;
                    }

                    .home-steps {
                        padding: 54px 0;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .home-page *,
                    .home-page *::before,
                    .home-page *::after {
                        animation-duration: 0.01ms !important;
                        animation-delay: 0ms !important;
                        transition-duration: 0.01ms !important;
                    }
                }
            `}),o.jsxs("main",{className:"home-page",children:[o.jsx("section",{className:"home-hero",children:o.jsxs("div",{className:"home-container home-hero-grid",children:[o.jsxs("div",{className:"home-hero-copy",children:[o.jsxs("h1",{children:["Download video and audio. ",o.jsx("span",{children:"Keep it simple."})]}),o.jsx("p",{className:"home-lead",children:"Freedom Loader is a free desktop app for Windows and Linux. Paste a link, choose your format, and download."}),o.jsxs("div",{className:"home-actions",children:[o.jsxs(De,{to:"/download",className:"home-button home-button-primary",children:[o.jsx("i",{className:"fas fa-download","aria-hidden":"true"})," Download Freedom Loader"]}),o.jsx(De,{to:"/about",className:"home-button home-button-secondary",children:"About the project"})]}),o.jsxs("div",{className:"home-platforms","aria-label":"Available platforms",children:[o.jsxs("span",{children:[o.jsx("i",{className:"fab fa-windows","aria-hidden":"true"})," Windows"]}),o.jsxs("span",{children:[o.jsx("i",{className:"fab fa-linux","aria-hidden":"true"})," Linux"]}),o.jsxs("span",{children:[o.jsx("i",{className:"fas fa-code-branch","aria-hidden":"true"})," Open source"]})]})]}),o.jsxs("div",{className:"home-preview",children:[o.jsx("img",{src:"./assets/pictures/FreedomLoaderPreview.png",alt:"Freedom Loader showing a media download and its details"}),o.jsxs("div",{className:"home-preview-note",children:[o.jsx("i",{className:"fas fa-sliders","aria-hidden":"true"}),o.jsxs("span",{children:[o.jsx("strong",{children:"Your choice, every step"}),"Format, quality and location"]})]})]})]})}),o.jsx("section",{className:"home-highlights",children:o.jsxs("div",{className:"home-container",children:[o.jsxs("div",{className:"home-section-heading","data-aos":"fade-up",children:[o.jsx("h2",{children:"The essentials, without the clutter."}),o.jsx("p",{children:"Set up a download the way you want, then let Freedom Loader handle the rest."})]}),o.jsx("div",{className:"home-highlight-grid",children:ev.map((u,f)=>o.jsxs("article",{className:"home-highlight","data-aos":"fade-up","data-aos-delay":f*100,children:[o.jsx("i",{className:`fas ${u.icon} home-highlight-icon`,"aria-hidden":"true"}),o.jsx("h3",{children:u.title}),o.jsx("p",{children:u.description})]},u.title))})]})}),o.jsx("section",{className:"home-steps",children:o.jsxs("div",{className:"home-container",children:[o.jsxs("div",{className:"home-steps-heading","data-aos":"fade-up",children:[o.jsx("h2",{children:"From link to library in a few clicks."}),o.jsx("p",{children:"No account to create and no complicated setup. Just choose what you need and keep moving."})]}),o.jsxs("div",{className:"home-step-grid",children:[o.jsxs("article",{className:"home-step","data-aos":"fade-up",children:[o.jsx("span",{className:"home-step-number",children:"01 / ADD A LINK"}),o.jsx("h3",{children:"Paste what you want to save"}),o.jsx("p",{children:"Start with a media link and let the app find the available options."})]}),o.jsxs("article",{className:"home-step","data-aos":"fade-up","data-aos-delay":"100",children:[o.jsx("span",{className:"home-step-number",children:"02 / MAKE IT YOURS"}),o.jsx("h3",{children:"Pick format and quality"}),o.jsx("p",{children:"Choose the version that suits you, then set where the file should go."})]}),o.jsxs("article",{className:"home-step","data-aos":"fade-up","data-aos-delay":"200",children:[o.jsx("span",{className:"home-step-number",children:"03 / YOU'RE IN CONTROL"}),o.jsx("h3",{children:"Download to your device"}),o.jsx("p",{children:"Keep your files locally and organize them however you like."})]})]})]})}),o.jsxs("section",{className:"home-container home-about","data-aos":"fade-up",children:[o.jsxs("div",{className:"home-about-copy",children:[o.jsx("h2",{children:"Made to be useful — and Open Source."}),o.jsx("p",{children:"Freedom Loader is built as an independent project. Find out why it started, what it is made with, or take a look at the source code."})]}),o.jsxs(De,{to:"/about",className:"home-button home-button-secondary",children:["More about Freedom Loader ",o.jsx("i",{className:"fas fa-arrow-right","aria-hidden":"true"})]})]})]})]})}function av(){const u=navigator.userAgent;return/Windows/i.test(u)?"windows":/Linux/i.test(u)?"linux":"other"}const lv=[{id:"copr",label:"Fedora — via COPR",tag:"Recommended",tagColor:"#4CAF50",description:"Install via DNF — updates are handled automatically by your package manager.",type:"code",externalUrl:"https://copr.fedorainfracloud.org/coprs/masteracnolo/freedom-loader/",code:"sudo dnf copr enable masteracnolo/freedom-loader && sudo dnf install freedom-loader"},{id:"snap",label:"Snap",tag:"Any distro with snapd",tagColor:"#82BEA0",description:"Install via Snap Store — managed by snapd, updates automatically.",type:"code",code:"sudo snap install freedom-loader",externalUrl:"https://snapcraft.io/freedom-loader",externalLabel:"View on Snap Store"},{id:"rpm",label:"RPM",tag:"Fedora · RHEL · openSUSE",tagColor:"#294172",description:"Standard RPM package for Fedora-based distributions.",type:"download",assetSuffix:".x86_64.rpm",assetPattern:u=>`freedom-loader-${u.replace("v","")}.x86_64.rpm`},{id:"deb",label:"DEB",tag:"Debian · Ubuntu",tagColor:"#A81D33",description:"Standard DEB package for Debian-based distributions.",type:"download",assetSuffix:".deb",assetPattern:u=>`freedom-loader_${u.replace("v","")}_amd64.deb`},{id:"appimage",label:"AppImage",tag:"Universal",tagColor:"#1E88E5",description:"No installation needed. Download, chmod +x, and run.",type:"download",assetSuffix:".AppImage",assetPattern:u=>`Freedom-Loader-${u}.AppImage`}];function nv(){A.useEffect(()=>{document.title="Download - Freedom Loader"},[]);const[u,f]=A.useState(""),[m,c]=A.useState([]),[d,h]=A.useState(!0),[v,E]=A.useState("other"),[S,p]=A.useState("auto");A.useEffect(()=>{const y=av();E(y),p(y==="windows"?"windows":y==="linux"?"linux":"windows")},[]),A.useEffect(()=>{(async()=>{try{const U=await fetch("https://api.github.com/repos/MasterAcnolo/Freedom-Loader/releases/latest");if(!U.ok)throw new Error(`Status: ${U.status}`);const H=await U.json();f(H.tag_name),c(H.assets||[])}catch(U){console.error("Failed to fetch release:",U.message)}finally{h(!1)}})()},[]);function N(y){if(!u)return null;const U=y(u),H=m.find(Y=>Y.name===U);return H?H.browser_download_url:"https://github.com/MasterAcnolo/Freedom-Loader/releases/latest"}return o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
                .dl-page {
                    color: var(--text-primary);
                    background: var(--bg-primary);
                    padding: 80px 20%;
                    min-height: 80vh;
                }
                .dl-page .container {
                    max-width: 860px;
                    margin: 0 auto;
                }
                .dl-page h2 {
                    font-size: 2.5rem;
                    margin-bottom: 8px;
                    font-family: "Poppins", sans-serif;
                    color: var(--text-primary);
                }
                .dl-detected {
                    font-size: 1rem;
                    color: var(--text-secondary);
                    margin-bottom: 40px;
                }
                .dl-detected strong {
                    color: var(--accent-primary);
                }

                /* Tabs */
                .dl-tabs {
                    display: flex;
                    gap: 8px;
                    margin-bottom: 40px;
                    border-bottom: 1px solid var(--border-color);
                    padding-bottom: 0;
                }
                .dl-tab {
                    padding: 10px 24px;
                    border: none;
                    background: transparent;
                    color: var(--text-secondary);
                    font-size: 1rem;
                    font-family: "Poppins", sans-serif;
                    cursor: pointer;
                    border-bottom: 2px solid transparent;
                    margin-bottom: -1px;
                    transition: all 0.15s ease;
                }
                .dl-tab.active {
                    color: var(--accent-primary);
                    border-bottom-color: var(--accent-primary);
                    font-weight: 600;
                }
                .dl-tab:hover:not(.active) {
                    color: var(--text-primary);
                }

                /* Windows block */
                .dl-block {
                    margin-bottom: 50px;
                    padding-bottom: 40px;
                    border-bottom: 1px solid var(--border-color);
                }
                .dl-block:last-child { border-bottom: none; }
                .dl-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 15px;
                    margin-bottom: 10px;
                }
                .dl-header h3 {
                    font-size: 1.8rem;
                    margin: 0;
                    color: var(--text-primary);
                    font-family: "Poppins", sans-serif;
                }
                .dl-block p {
                    font-size: 1rem;
                    line-height: 1.6;
                    color: var(--text-secondary);
                    margin: 0;
                }
                .dl-version {
                    color: var(--text-primary);
                    font-weight: bold;
                }
                .dl-loading {
                    color: var(--text-secondary);
                    font-style: italic;
                }

                /* Buttons */
                .btn {
                    padding: 10px 25px;
                    border-radius: 15px;
                    font-weight: bold;
                    text-decoration: none;
                    transition: all 0.2s ease;
                    text-align: center;
                    border: none;
                    cursor: pointer;
                    display: inline-block;
                    font-size: 1rem;
                    white-space: nowrap;
                }
                .btn:disabled { opacity: 0.5; cursor: not-allowed; pointer-events: none; }
                .btn.primary { background-color: var(--accent-primary); color: white; }
                .btn.primary:hover:not(:disabled) { background-color: var(--accent-hover); transform: scale(1.03); }
                .btn.secondary { border: 2px solid var(--accent-primary); color: var(--text-primary); background-color: transparent; }
                .btn.secondary:hover:not(:disabled) { background-color: var(--card-bg); color: var(--accent-hover); border-color: var(--accent-hover); transform: scale(1.03); }

                /* Linux options */
                .linux-options {
                    display: flex;
                    flex-direction: column;
                    gap: 24px;
                }
                .linux-option {
                    border: 1px solid var(--border-color);
                    border-radius: 12px;
                    padding: 20px 24px;
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    gap: 20px;
                    transition: border-color 0.15s;
                }
                .linux-option:hover { border-color: var(--accent-primary); }
                .linux-option-left { flex: 1; min-width: 0; }
                .linux-option-title {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 6px;
                }
                .linux-option-title h4 {
                    font-size: 1.2rem;
                    margin: 0;
                    color: var(--text-primary);
                    font-family: "Poppins", sans-serif;
                }
                .linux-tag {
                    font-size: 0.72rem;
                    font-weight: 700;
                    padding: 3px 8px;
                    border-radius: 20px;
                    color: white;
                    letter-spacing: 0.03em;
                    white-space: nowrap;
                }
                .linux-option p {
                    font-size: 0.92rem;
                    color: var(--text-secondary);
                    margin: 0 0 12px 0;
                    line-height: 1.5;
                }
                .linux-code {
                    background: var(--card-bg, #1a1a2e);
                    border: 1px solid var(--border-color);
                    border-radius: 8px;
                    padding: 12px 16px;
                    font-family: "Courier New", monospace;
                    font-size: 0.88rem;
                    color: var(--text-primary);
                    overflow-x: auto;
                }
                .linux-option-right {
                    display: flex;
                    align-items: center;
                    flex-shrink: 0;
                    margin-top: 4px;
                }
                .linux-option-right .btn {
                    min-width: 130px;
                    font-size: 0.9rem;
                    padding: 9px 18px;
                }

                /* Other links at bottom */
                .dl-secondary-links {
                    display: flex;
                    flex-direction: column;
                    gap: 30px;
                    margin-top: 50px;
                }
                .dl-link-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 15px;
                }
                .dl-link-row h3 {
                    font-size: 1.4rem;
                    margin: 0 0 4px 0;
                    color: var(--text-primary);
                    font-family: "Poppins", sans-serif;
                }
                .dl-link-row p {
                    font-size: 0.95rem;
                    color: var(--text-secondary);
                    margin: 0;
                }
                .dl-link-left { flex: 1; }

                /* Responsive */
                @media (max-width: 900px) {
                    .dl-page { padding: 60px 5%; }
                    .dl-page h2 { font-size: 2rem; margin-bottom: 6px; }
                    .dl-header { flex-direction: column; align-items: flex-start; }
                    .linux-option { flex-direction: column; }
                    .linux-option-right { margin-top: 0; }
                    .linux-option-right .btn { width: 100%; }
                    .dl-link-row { flex-direction: column; align-items: flex-start; }
                }
                @media (max-width: 500px) {
                    .dl-tabs { gap: 0; }
                    .dl-tab { padding: 10px 14px; font-size: 0.9rem; }
                }
            `}),o.jsx("main",{children:o.jsx("section",{className:"dl-page",children:o.jsxs("div",{className:"container",children:[o.jsx("h2",{children:"Download"}),o.jsxs("div",{className:"dl-tabs",children:[o.jsx("button",{className:`dl-tab${S==="windows"?" active":""}`,onClick:()=>p("windows"),children:"Windows"}),o.jsx("button",{className:`dl-tab${S==="linux"?" active":""}`,onClick:()=>p("linux"),children:"Linux"})]}),S==="windows"&&o.jsxs("div",{className:"dl-block",children:[o.jsxs("div",{className:"dl-header",children:[o.jsx("h3",{children:"Windows Installer"}),o.jsx("a",{href:"https://github.com/MasterAcnolo/Freedom-Loader/releases/latest",className:"btn primary",target:"_blank",rel:"noopener noreferrer",children:"Download on GitHub"})]}),o.jsxs("p",{children:["Installer (.exe), latest stable version from the official GitHub Releases page.",o.jsx("br",{}),'If Windows Defender shows a warning, click "More info" > "Run anyway".']})]}),S==="linux"&&o.jsx("div",{className:"linux-options",children:lv.map(y=>o.jsxs("div",{className:"linux-option",children:[o.jsxs("div",{className:"linux-option-left",children:[o.jsxs("div",{className:"linux-option-title",children:[o.jsx("h4",{children:y.label}),o.jsx("span",{className:"linux-tag",style:{backgroundColor:y.tagColor},children:y.tag})]}),o.jsx("p",{children:y.description}),y.type==="code"&&o.jsx("div",{className:"linux-code",children:y.code})]}),o.jsxs("div",{className:"linux-option-right",children:[y.type==="download"&&o.jsx("a",{href:N(y.assetPattern)||"#",className:"btn secondary",target:"_blank",rel:"noopener noreferrer",children:d?"Loading...":`Download ${y.label}`}),y.type==="external"&&o.jsx("a",{href:y.url,className:"btn secondary",target:"_blank",rel:"noopener noreferrer",children:y.btnLabel}),y.type==="code"&&o.jsxs("a",{href:y.externalUrl,className:"btn secondary",target:"_blank",rel:"noopener noreferrer",children:["View on ",y.label]})]})]},y.id))}),o.jsxs("div",{className:"dl-secondary-links",children:[o.jsxs("div",{className:"dl-link-row",children:[o.jsxs("div",{className:"dl-link-left",children:[o.jsx("h3",{children:"Latest Changelog"}),o.jsx("p",{children:"Release notes for the latest updates, fixes and new features."})]}),o.jsx("a",{href:"https://github.com/MasterAcnolo/Freedom-Loader/releases/latest",className:"btn secondary",target:"_blank",rel:"noopener noreferrer",children:"View Changelog"})]}),o.jsxs("div",{className:"dl-link-row",children:[o.jsxs("div",{className:"dl-link-left",children:[o.jsx("h3",{children:"GitHub Repository"}),o.jsx("p",{children:"Source code, experimental builds, issues and contributions."})]}),o.jsx("a",{href:"https://github.com/MasterAcnolo/Freedom-Loader",className:"btn secondary",target:"_blank",rel:"noopener noreferrer",children:"Open Repository"})]}),o.jsxs("div",{className:"dl-link-row",children:[o.jsxs("div",{className:"dl-link-left",children:[o.jsx("h3",{children:"Old Releases"}),o.jsx("p",{children:"Browse older versions and archived builds."})]}),o.jsx("a",{href:"https://github.com/MasterAcnolo/Freedom-Loader/releases",className:"btn secondary",target:"_blank",rel:"noopener noreferrer",children:"View Old Releases"})]})]})]})})})]})}const iv=[{name:"Electron",img:"./assets/languages/electron.png",desc:"Desktop app foundation"},{name:"Node.js",img:"./assets/languages/nodejs.png",desc:"Runtime environment"},{name:"yt-dlp",img:"./assets/languages/ytDlp.png",desc:"Media extraction"},{name:"FFmpeg",img:"./assets/languages/ffmpeg.png",desc:"Media processing"},{name:"JavaScript",img:"./assets/languages/js.png",desc:"Application logic"},{name:"Express",img:"./assets/languages/express.svg",desc:"Internal API",invert:!0}],uv=[{title:"No ads or upsells",description:"The app should help you download media, not get in the way."},{title:"Open source",description:"The code is public on GitHub. You can inspect it, report a problem, or contribute."},{title:"User-first",description:"Freedom Loader is built around your feedback. Want a new feature? Just ask."}];function rv(){return A.useEffect(()=>{document.title="About — Freedom Loader"},[]),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
                
                    footer{
                        margin-top: 0px !important;
                    }
                    
                    .about-page {
                        --about-accent: var(--accent-primary);
                        color: var(--text-primary);
                        background: var(--bg-primary);
                    }
    
                    .about-container {
                        width: min(1080px, calc(100% - 48px));
                        margin: 0 auto;
                    }
    
                    .about-hero {
                        padding: clamp(72px, 10vw, 118px) 0 78px;
                        background: var(--bg-primary);
                        text-align: center;
                    }
    
                    .about-eyebrow {
                        margin: 0 0 16px;
                        color: var(--about-accent);
                        font-size: 0.98rem;
                        font-weight: 700;
                        letter-spacing: 0;
                    }
    
                    .about-hero h1 {
                        max-width: 800px;
                        margin: 0 auto;
                        font-size: clamp(2.8rem, 7vw, 5.4rem);
                        letter-spacing: 0;
                        line-height: 1.12;
                    }
    
                    .about-hero h1 span {
                        color: var(--about-accent);
                    }
    
                    .about-hero > .about-container > p:last-child {
                        max-width: 650px;
                        margin: 24px auto 0;
                        color: var(--text-secondary);
                        font-size: clamp(1.05rem, 2vw, 1.2rem);
                        line-height: 1.8;
                    }
    
                    .about-story {
                        padding: 76px 0 92px;
                        border-top: 1px solid var(--border-color);
                    }
    
                    .about-story-grid {
                        display: grid;
                        grid-template-columns: 0.8fr 1.2fr;
                        gap: clamp(36px, 8vw, 100px);
                    }
    
                    .about-story h2,
                    .about-values h2,
                    .about-tech h2,
                    .about-support h2 {
                        margin: 0;
                        font-size: clamp(2rem, 4vw, 3.2rem);
                        letter-spacing: 0;
                        line-height: 1.2;
                    }
    
                    .about-story-copy p {
                        margin: 0 0 18px;
                        color: var(--text-secondary);
                        line-height: 1.85;
                    }
    
                    .about-story-copy p:last-child {
                        margin-bottom: 0;
                    }
    
                    .about-inline-link {
                        color: var(--about-accent);
                        font-weight: 600;
                        text-decoration: none;
                    }
    
                    .about-inline-link:hover {
                        text-decoration: underline;
                        text-underline-offset: 4px;
                    }
    
                    .about-values {
                        padding: 84px 0 96px;
                        border-top: 1px solid var(--border-color);
                        background: var(--bg-secondary);
                    }
    
                    .about-section-heading {
                        max-width: 650px;
                        margin-bottom: 40px;
                    }
    
                    .about-section-heading .about-eyebrow {
                        margin-bottom: 14px;
                    }
    
                    .about-section-heading > p:last-child {
                        margin: 15px 0 0;
                        color: var(--text-secondary);
                        line-height: 1.8;
                    }
    
                    .about-value-grid {
                        display: grid;
                        grid-template-columns: repeat(3, minmax(0, 1fr));
                        gap: 16px;
                    }
    
                    .about-value-card {
                        padding: 26px;
                        border: 1px solid var(--border-color);
                        border-radius: 18px;
                        background: var(--card-bg);
                    }
    
                    .about-value-number {
                        color: var(--about-accent);
                        font-size: 0.82rem;
                        font-weight: 700;
                        letter-spacing: 0.04em;
                    }
    
                    .about-value-card h3 {
                        margin: 0 0 10px;
                        font-size: 1.12rem;
                    }
    
                    .about-value-card p {
                        margin: 0;
                        color: var(--text-secondary);
                        font-size: 0.92rem;
                        line-height: 1.75;
                    }
    
                    .about-tech {
                        padding: 84px 0 96px;
                        border-top: 1px solid var(--border-color);
                    }
    
                    .about-tech-grid {
                        display: grid;
                        grid-template-columns: repeat(3, minmax(0, 1fr));
                        gap: 12px;
                    }
    
                    .about-tech-card {
                        display: flex;
                        min-height: 88px;
                        align-items: center;
                        gap: 16px;
                        padding: 16px 18px;
                        border: 1px solid var(--border-color);
                        border-radius: 15px;
                        background: var(--card-bg);
                    }
    
                    .about-tech-card img {
                        width: 42px;
                        height: 42px;
                        flex: 0 0 42px;
                        object-fit: contain;
                    }
    
                    .about-tech-card img.invert-dark {
                        filter: invert(1);
                    }
    
                    :root.light-theme .about-tech-card img.invert-dark {
                        filter: none;
                    }
    
                    .about-tech-card strong,
                    .about-tech-card span {
                        display: block;
                    }
    
                    .about-tech-card strong {
                        font-size: 0.95rem;
                    }
    
                    .about-tech-card span {
                        margin-top: 4px;
                        color: var(--text-secondary);
                        font-size: 0.8rem;
                    }
    
                    .about-support {
                        padding: 76px 0;
                        border-top: 1px solid var(--border-color);
                        background: var(--bg-secondary);
                    }
    
                    .about-support-inner {
                        display: grid;
                        grid-template-columns: minmax(0, 1fr) auto;
                        align-items: center;
                        gap: 40px;
                        padding: clamp(28px, 5vw, 52px);
                        border: 1px solid var(--border-color);
                        border-radius: 12px;
                        background: var(--bg-primary);
                        box-shadow: var(--shadow);
                    }
    
                    .about-support-copy {
                        max-width: 650px;
                    }
    
                    .about-support-copy .about-eyebrow {
                        margin-bottom: 12px;
                    }
    
                    .about-support h2 {
                        font-size: clamp(2rem, 3.8vw, 2.8rem);
                    }
    
                    .about-support-copy > p:last-child {
                        margin: 12px 0 0;
                        color: var(--text-secondary);
                        line-height: 1.75;
                    }
    
                    .about-support-actions {
                        display: flex;
                        flex-direction: column;
                        gap: 10px;
                        flex-shrink: 0;
                    }
    
                    .about-button {
                        display: inline-flex;
                        min-height: 48px;
                        align-items: center;
                        justify-content: center;
                        gap: 9px;
                        padding: 0 20px;
                        border: 1px solid var(--border-color);
                        border-radius: 8px;
                        color: var(--text-primary);
                        font-size: 0.92rem;
                        font-weight: 600;
                        text-decoration: none;
                        transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
                    }
    
                    .about-button:hover {
                        transform: translateY(-2px);
                        border-color: var(--about-accent);
                    }
    
                    .about-button.primary {
                        border-color: var(--about-accent);
                        background: var(--about-accent);
                        color: #fff;
                    }
    
                    .about-button.primary:hover {
                        border-color: var(--accent-hover);
                        background: var(--accent-hover);
                    }
    
                    .about-hero {
                        position: relative;
                        overflow: hidden;
                        padding: clamp(76px, 10vw, 124px) 0 86px;
                        background:
                            radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--about-accent) 13%, transparent), transparent 54%),
                            var(--bg-primary);
                        text-align: center;
                    }
    
                    .about-hero-grid {
                        position: relative;
                        display: block;
                    }
    
                    .about-hero .about-eyebrow {
                        display: inline-flex;
                        align-items: center;
                        gap: 9px;
                        margin: 0 0 24px;
                        padding: 8px 13px;
                        border: 1px solid color-mix(in srgb, var(--about-accent) 30%, var(--border-color));
                        border-radius: 999px;
                        background: color-mix(in srgb, var(--about-accent) 8%, var(--bg-primary));
                        font-size: 0.78rem;
                        font-weight: 600;
                        letter-spacing: 0.06em;
                        text-transform: uppercase;
                    }
    
                    .about-hero .about-eyebrow::before {
                        width: 7px;
                        height: 7px;
                        border-radius: 50%;
                        background: var(--about-accent);
                        content: "";
                    }
    
                    .about-hero h1 {
                        max-width: 900px;
                        margin: 0 auto;
                        font-size: clamp(3.2rem, 8vw, 6.4rem);
                        letter-spacing: -0.065em;
                        line-height: 0.99;
                    }
    
                    .about-hero-grid > div:first-child > p:last-child {
                        max-width: 620px;
                        margin: 26px auto 0;
                        color: var(--text-secondary);
                        font-size: clamp(1rem, 2vw, 1.12rem);
                        line-height: 1.8;
                    }
    
                    .about-hero-art {
                        display: flex;
                        max-width: 690px;
                        align-items: center;
                        gap: 20px;
                        margin: 54px auto 0;
                        padding: 18px 22px;
                        border: 1px solid var(--border-color);
                        border-radius: 16px;
                        background: color-mix(in srgb, var(--bg-secondary) 88%, transparent);
                        box-shadow: var(--shadow);
                        text-align: left;
                    }
    
                    .about-hero-art img {
                        display: block;
                        width: 74px;
                        height: 74px;
                        flex: 0 0 74px;
                        border-radius: 18px;
                        object-fit: contain;
                    }
    
                    .about-art-caption {
                        flex: 1;
                        color: var(--text-secondary);
                        font-size: 0.86rem;
                    }
    
                    .about-art-caption span {
                        display: block;
                        margin-top: 3px;
                    }
    
                    .about-art-caption strong {
                        display: block;
                        color: var(--text-primary);
                        font-size: 1rem;
                    }
    
                    .about-art-details {
                        display: flex;
                        flex-direction: column;
                        gap: 7px;
                        padding-left: 20px;
                        border-left: 1px solid var(--border-color);
                        color: var(--text-secondary);
                        font-size: 0.78rem;
                    }
    
                    .about-story h2,
                    .about-values h2,
                    .about-tech h2,
                    .about-support h2 {
                        letter-spacing: -0.04em;
                    }
    
                    .about-story {
                        padding-top: 82px;
                        padding-bottom: 96px;
                        background: var(--bg-secondary);
                    }
    
                    .about-story-grid {
                        align-items: start;
                        gap: clamp(36px, 8vw, 110px);
                    }
    
                    .about-story-copy {
                        max-width: 680px;
                        padding: 4px 0 4px 26px;
                        border-left: 2px solid color-mix(in srgb, var(--about-accent) 65%, var(--border-color));
                    }
    
                    .about-value-card {
                        border-radius: 10px;
                    }
    
                    .about-tech-card {
                        border-radius: 10px;
                    }
    
                    .about-support-inner {
                        border-radius: 10px;
                    }
    
                    .about-support-actions .about-button {
                        white-space: nowrap;
                    }
    
                    @media (max-width: 760px) {
                        .about-hero-art {
                            margin-top: 38px;
                        }
                    }
    
                    @media (max-width: 760px) {
                        .about-story-grid {
                            grid-template-columns: 1fr;
                            gap: 28px;
                        }
    
                        .about-value-grid,
                        .about-tech-grid {
                            grid-template-columns: repeat(2, minmax(0, 1fr));
                        }
    
                        .about-support-inner {
                            align-items: flex-start;
                            grid-template-columns: 1fr;
                            gap: 24px;
                        }
    
                        .about-support-actions {
                            display: grid;
                            grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
                        }
                    }
    
                    @media (max-width: 520px) {
                        .about-container {
                            width: min(100% - 32px, 480px);
                        }
    
                        .about-hero {
                            padding: 68px 0 62px;
                        }
    
                        .about-hero h1 {
                            font-size: clamp(2.8rem, 12vw, 4rem);
                        }
    
                        .about-hero-art {
                            flex-wrap: wrap;
                            justify-content: center;
                            gap: 14px;
                            margin-top: 32px;
                            padding: 16px;
                            text-align: center;
                        }
    
                        .about-art-caption {
                            flex: 1 1 calc(100% - 100px);
                            text-align: left;
                        }
    
                        .about-art-details {
                            width: 100%;
                            flex-direction: row;
                            justify-content: center;
                            flex-wrap: wrap;
                            padding: 12px 0 0;
                            border-top: 1px solid var(--border-color);
                            border-left: 0;
                        }
    
                        .about-story-copy {
                            padding-left: 18px;
                        }
    
                        .about-art-caption {
                            font-size: 0.85rem;
                        }
    
                        .about-story,
                        .about-values,
                        .about-tech,
                        .about-support {
                            padding: 62px 0;
                        }
    
                        .about-value-grid,
                        .about-tech-grid {
                            grid-template-columns: 1fr;
                        }
    
                        .about-support-actions {
                            grid-template-columns: 1fr;
                        }
    
                        .about-button {
                            width: 100%;
                        }
                    }
                `}),o.jsxs("main",{className:"about-page",children:[o.jsx("section",{className:"about-hero",children:o.jsxs("div",{className:"about-container about-hero-grid",children:[o.jsxs("div",{children:[o.jsxs("h1",{children:["Media downloads, ",o.jsx("span",{children:"on your terms."})]}),o.jsx("p",{children:"Freedom Loader is a free, open-source desktop app for Windows and Linux, made to keep downloading media straightforward and in your hands."})]}),o.jsxs("div",{className:"about-hero-art",children:[o.jsx("img",{src:"./assets/icon/freedomLoader.png",alt:"Freedom Loader app icon"}),o.jsxs("div",{className:"about-art-caption",children:[o.jsx("strong",{children:"Freedom Loader"}),o.jsx("span",{children:"Independent desktop software"})]}),o.jsxs("div",{className:"about-art-details","aria-label":"Project details",children:[o.jsx("span",{children:"Windows & Linux"}),o.jsx("span",{children:"Free & open source"})]})]})]})}),o.jsx("section",{className:"about-story",id:"story",children:o.jsxs("div",{className:"about-container about-story-grid",children:[o.jsxs("div",{children:[o.jsx("p",{className:"about-eyebrow",children:"01 / The story"}),o.jsx("h2",{children:"A downloader I wanted to use."})]}),o.jsxs("div",{className:"about-story-copy",children:[o.jsx("p",{children:"I wanted a downloader that felt clear and useful, without ads or extra steps. So I started building one for myself and decided to share it."}),o.jsxs("p",{children:["The project has grown since then, but that goal hasn’t changed. Read the"," ",o.jsx("a",{className:"about-inline-link",href:"https://masteracnolo.github.io/Blog/pourquoi-freedom-loader/",target:"_blank",rel:"noopener noreferrer",children:"full story"}),"."]})]})]})}),o.jsx("section",{className:"about-values",children:o.jsxs("div",{className:"about-container",children:[o.jsxs("div",{className:"about-section-heading",children:[o.jsx("p",{className:"about-eyebrow",children:"What matters to me"}),o.jsx("h2",{children:"A few things I care about."}),o.jsx("p",{children:"These ideas guide the app and how I work on it."})]}),o.jsx("div",{className:"about-value-grid",children:uv.map(u=>o.jsxs("article",{className:"about-value-card",children:[o.jsx("h3",{children:u.title}),o.jsx("p",{children:u.description})]},u.title))})]})}),o.jsx("section",{className:"about-tech",children:o.jsxs("div",{className:"about-container",children:[o.jsxs("div",{className:"about-section-heading",children:[o.jsx("p",{className:"about-eyebrow",children:"Under the hood"}),o.jsx("h2",{children:"What it’s built with."}),o.jsx("p",{children:"These are the main tools behind the desktop app and its media workflow."})]}),o.jsx("div",{className:"about-tech-grid",children:iv.map(u=>o.jsxs("div",{className:"about-tech-card",children:[o.jsx("img",{src:u.img,alt:"","aria-hidden":"true",className:u.invert?"invert-dark":""}),o.jsxs("div",{children:[o.jsx("strong",{children:u.name}),o.jsx("span",{children:u.desc})]})]},u.name))})]})}),o.jsx("section",{className:"about-support",children:o.jsxs("div",{className:"about-container about-support-inner",children:[o.jsxs("div",{className:"about-support-copy",children:[o.jsx("p",{className:"about-eyebrow",children:"Get involved"}),o.jsx("h2",{children:"Found a bug or have an idea?"}),o.jsx("p",{children:"Open an issue or join the discussion on GitHub. Pull requests are welcome too."})]}),o.jsxs("div",{className:"about-support-actions",children:[o.jsxs(De,{to:"/download",className:"about-button primary",children:["Get Freedom Loader ",o.jsx("i",{className:"fas fa-download","aria-hidden":"true"})]}),o.jsxs("a",{href:"https://github.com/MasterAcnolo/Freedom-Loader/issues/new/choose",className:"about-button",target:"_blank",rel:"noopener noreferrer",children:["Open an issue ",o.jsx("i",{className:"fas fa-arrow-up-right-from-square","aria-hidden":"true"})]}),o.jsxs("a",{href:"https://github.com/MasterAcnolo/Freedom-Loader/discussions",className:"about-button",target:"_blank",rel:"noopener noreferrer",children:["Join the discussion ",o.jsx("i",{className:"fab fa-github","aria-hidden":"true"})]})]})]})})]})]})}const ov={"Installation & updates":[{q:"How do I install Freedom Loader?",a:"Download the Windows installer or choose a Linux package from the Download page. Installation notes and troubleshooting are available in the online documentation."},{q:"Which operating systems are supported?",a:"Freedom Loader currently provides builds for Windows 10/11 and Linux. Linux downloads include AppImage, DEB, RPM, Snap, and Fedora COPR options. There is no official macOS build at this time."},{q:"How do I update the application?",a:"Windows and AppImage builds can update through the app. Snap and Fedora COPR installations are updated by their package managers. For other Linux packages, check the Download page for the latest release."},{q:"Can I run Freedom Loader without opening the desktop app?",a:"Yes. In the installed application's resources/headless folder, run start-headless.cmd on Windows or ./start-headless on Linux. Keep the terminal open, then check http://127.0.0.1:8787/health or use the API at http://127.0.0.1:8787. Open the /api page for interactive API documentation. The desktop app uses port 8788 by default, so both modes can run at the same time.",link:{href:"https://docs.freedomloader.acnolo.fr/api",label:"Read the headless and API guide"}}],"Downloads & settings":[{q:"Where are my downloaded files saved?",a:"Downloads are saved to the location selected in the app. You can change the output folder in the app settings."},{q:"What can I download with Freedom Loader?",a:"Freedom Loader uses yt-dlp to retrieve online video and audio. Supported sites and available formats depend on yt-dlp and the source website, and can change over time."},{q:"Do I need Firefox to use the app?",a:"No. Firefox is only used for the optional local-cookie feature, which can help access content that requires an existing browser session. You can use the app without Firefox."},{q:"Can I customize downloads and the app?",a:"Yes. Options include output location, playlist handling, media format and codec choices, metadata, and custom themes. Some options depend on the source media."}],"Privacy & security":[{q:"Does Freedom Loader collect my personal data?",a:"The app does not include ads, analytics, or tracking. Download history, logs, settings, and media are stored locally. Network requests are still needed to retrieve media and check for releases; optional features such as Discord Rich Presence may share information when enabled."},{q:"Is Freedom Loader safe to use?",a:"Freedom Loader is open source and designed to process downloads on your device. As with any software, download it from the official site or GitHub releases, and only download media you have the right to access."},{q:"How do I report a security issue?",a:"Please follow the private reporting instructions in the Security policy on the Freedom Loader GitHub repository."}],"Help & community":[{q:"How do I report a bug or suggest an improvement?",a:"Report bugs through GitHub Issues, or share ideas and questions in GitHub Discussions."},{q:"Can I contribute to Freedom Loader?",a:"Yes. You can contribute code, documentation, bug reports, or ideas through the project repository on GitHub."},{q:"Where can I find more help?",a:"Visit the online documentation for setup and usage information, or use the Contact page to get in touch."}]};function cv(){const[u,f]=A.useState(null);A.useEffect(()=>{document.title="FAQ - Freedom Loader"},[]);const m=(c,d)=>{const h=`${c}-${d}`;f(v=>v===h?null:h)};return o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
                .faq-page {
                    min-height: 70vh;
                    padding: clamp(56px, 8vw, 88px) 24px;
                    color: var(--text-primary);
                    background: var(--bg-primary);
                }

                .faq-header {
                    max-width: 760px;
                    margin: 0 auto 52px;
                    text-align: center;
                }

                .faq-header h1 {
                    margin: 0;
                    font-size: clamp(2.2rem, 5vw, 3.5rem);
                    font-weight: 700;
                    letter-spacing: 0;
                    line-height: 1.15;
                }

                .faq-header p {
                    max-width: 600px;
                    margin: 16px auto 0;
                    color: var(--text-secondary);
                    font-size: 1.05rem;
                    line-height: 1.7;
                }

                .faq-container {
                    max-width: 860px;
                    margin: 0 auto;
                }

                .faq-category {
                    margin-bottom: 38px;
                }

                .faq-category:last-child {
                    margin-bottom: 0;
                }

                .faq-category-title {
                    margin: 0 0 14px;
                    padding-bottom: 10px;
                    border-bottom: 1px solid var(--border-color);
                    font-size: 1.35rem;
                    font-weight: 600;
                }

                .faq-item {
                    margin-bottom: 10px;
                    overflow: hidden;
                    border: 1px solid var(--border-color);
                    border-radius: 9px;
                    background: var(--card-bg);
                    transition: border-color 0.2s ease, background-color 0.2s ease;
                }

                .faq-item:hover,
                .faq-item.expanded {
                    border-color: var(--accent-primary);
                    background: var(--card-hover-bg);
                }

                .faq-question-btn {
                    display: flex;
                    width: 100%;
                    align-items: center;
                    justify-content: space-between;
                    gap: 18px;
                    padding: 18px 20px;
                    border: 0;
                    background: transparent;
                    color: var(--text-primary);
                    font: inherit;
                    font-size: 1rem;
                    font-weight: 600;
                    text-align: left;
                    cursor: pointer;
                }

                .faq-question-btn:hover,
                .faq-item.expanded .faq-question-btn {
                    color: var(--accent-primary);
                }

                .faq-question-btn:focus-visible {
                    outline: 2px solid var(--accent-primary);
                    outline-offset: -3px;
                }

                .faq-icon {
                    flex: 0 0 auto;
                    color: var(--text-tertiary);
                    font-size: 0.9rem;
                    transition: transform 0.2s ease, color 0.2s ease;
                }

                .faq-item.expanded .faq-icon {
                    transform: rotate(180deg);
                    color: var(--accent-primary);
                }

                .faq-answer {
                    display: grid;
                    grid-template-rows: 0fr;
                    transition: grid-template-rows 0.25s ease;
                }

                .faq-item.expanded .faq-answer {
                    grid-template-rows: 1fr;
                }

                .faq-answer-inner {
                    overflow: hidden;
                }

                .faq-answer-content {
                    margin: 0;
                    padding: 0 20px 20px;
                    color: var(--text-secondary);
                    font-size: 0.95rem;
                    line-height: 1.75;
                }

                .faq-answer-content a {
                    color: var(--accent-primary);
                    text-decoration: underline;
                    text-underline-offset: 3px;
                }

                @media (max-width: 600px) {
                    .faq-page {
                        padding: 48px 16px;
                    }

                    .faq-header {
                        margin-bottom: 40px;
                    }

                    .faq-category-title {
                        font-size: 1.2rem;
                    }

                    .faq-question-btn {
                        padding: 16px;
                        font-size: 0.95rem;
                    }

                    .faq-answer-content {
                        padding: 0 16px 16px;
                        font-size: 0.9rem;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .faq-page *,
                    .faq-page *::before,
                    .faq-page *::after {
                        transition-duration: 0.01ms !important;
                    }
                }
            `}),o.jsx("main",{children:o.jsxs("section",{className:"faq-page",children:[o.jsxs("header",{className:"faq-header",children:[o.jsx("h1",{children:"Frequently asked questions"}),o.jsx("p",{children:"Answers about installing, using, and getting help with Freedom Loader."})]}),o.jsx("div",{className:"faq-container",children:Object.entries(ov).map(([c,d],h)=>o.jsxs("section",{className:"faq-category","aria-labelledby":`faq-category-${h}`,children:[o.jsx("h2",{id:`faq-category-${h}`,className:"faq-category-title",children:c}),d.map((v,E)=>{const S=`${c}-${E}`,p=u===S,N=`faq-answer-${h}-${E}`;return o.jsxs("div",{className:`faq-item ${p?"expanded":""}`,children:[o.jsxs("button",{className:"faq-question-btn",id:`${N}-question`,type:"button","aria-expanded":p,"aria-controls":N,onClick:()=>m(c,E),children:[o.jsx("span",{children:v.q}),o.jsx("i",{className:"fas fa-chevron-down faq-icon","aria-hidden":"true"})]}),o.jsx("div",{className:"faq-answer",id:N,role:"region","aria-labelledby":`${N}-question`,"aria-hidden":!p,children:o.jsx("div",{className:"faq-answer-inner",children:o.jsxs("p",{className:"faq-answer-content",children:[v.a,v.link&&o.jsxs(o.Fragment,{children:[" ",o.jsx("a",{href:v.link.href,children:v.link.label})]})]})})})]},v.q)})]},c))})]})})]})}function sv(){return A.useEffect(()=>{document.title="Terms - Freedom Loader"},[]),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
                .terms {
                    color: var(--text-primary);
                    padding: 80px 20%;
                    margin-top: 30px;
                    background: var(--bg-primary);
                }

                .terms .container {
                    max-width: 900px;
                    margin: 0 auto;
                }

                .terms h1 {
                    font-size: 2.5rem;
                    margin-bottom: 40px;
                    font-family: "Poppins", sans-serif;
                    color: var(--text-primary);
                }

                .terms h2 {
                    font-size: 1.5rem;
                    margin-top: 40px;
                    margin-bottom: 15px;
                    font-weight: 600;
                    color: var(--text-primary);
                }

                .terms p {
                    font-size: 1rem;
                    line-height: 1.8;
                    opacity: 0.85;
                    margin-bottom: 15px;
                    color: var(--text-secondary);
                }

                .terms ul {
                    margin-left: 20px;
                    margin-bottom: 15px;
                }

                .terms li {
                    font-size: 1rem;
                    line-height: 1.8;
                    opacity: 0.85;
                    margin-bottom: 10px;
                    color: var(--text-secondary);
                }

                .terms strong {
                    color: var(--text-primary);
                }

                .last-updated {
                    font-size: 0.9rem;
                    opacity: 0.6;
                    margin-bottom: 30px;
                    font-style: italic;
                    color: var(--text-secondary);
                }

                @media (max-width: 900px) {
                    .terms {
                        padding: 60px 5%;
                    }

                    .terms h1 {
                        font-size: 2.2rem;
                    }

                    .terms h2 {
                        font-size: 1.3rem;
                    }
                }

                @media (max-width: 500px) {
                    .terms h1 {
                        font-size: 2rem;
                    }

                    .terms h2 {
                        font-size: 1.2rem;
                    }

                    .terms p,
                    .terms li {
                        font-size: 0.95rem;
                    }
                }

                .terms a {
                    color: var(--accent-primary);
                    text-decoration: none;
                    border-bottom: 2px solid transparent;
                    transition: all 0.2s ease;
                }

                .terms a:hover {
                    border-bottom: 2px solid var(--accent-primary);
                    color: var(--accent-secondary);
                }
            `}),o.jsx("main",{children:o.jsx("section",{className:"terms",children:o.jsxs("div",{className:"container",children:[o.jsx("h1",{children:"Terms of Use"}),o.jsx("p",{className:"last-updated",children:"Last updated: May 1, 2026"}),o.jsx("p",{children:"These terms govern your use of the Freedom Loader desktop application. By installing or using the app, you agree to these terms."}),o.jsx("h2",{children:"1. Purpose of the Application"}),o.jsxs("p",{children:["Freedom Loader is a ",o.jsx("strong",{children:"personal, offline media management tool"}),". It provides a graphical interface around"," ",o.jsx("a",{href:"https://github.com/yt-dlp/yt-dlp",target:"_blank",children:"yt-dlp"}),", allowing users to download publicly accessible media for",o.jsx("strong",{children:" strictly personal and offline use"}),"."]}),o.jsx("p",{children:"It is not a streaming platform, not a distribution service, and generates no revenue."}),o.jsx("h2",{children:"2. License & Open Source"}),o.jsxs("p",{children:["Freedom Loader is licensed under the"," ",o.jsx("a",{href:"https://www.gnu.org/licenses/gpl-3.0.en.html",target:"_blank",children:"GNU GPL v3"}),"."]}),o.jsx("p",{children:"You are allowed to:"}),o.jsxs("ul",{children:[o.jsx("li",{children:"Use the application for any purpose"}),o.jsx("li",{children:"Study and modify the code"}),o.jsx("li",{children:"Redistribute original or modified versions"})]}),o.jsx("p",{children:"Under these conditions:"}),o.jsxs("ul",{children:[o.jsx("li",{children:o.jsx("strong",{children:"Credit the original author (MasterAcnolo / Axel NICOLAS)"})}),o.jsx("li",{children:"Keep the GPLv3 license"}),o.jsx("li",{children:"Provide source code for modifications"})]}),o.jsx("h2",{children:"3. Acceptable Use"}),o.jsxs("p",{children:["Freedom Loader is intended for ",o.jsx("strong",{children:"personal, non-commercial use"}),"."]}),o.jsx("p",{children:"Allowed:"}),o.jsxs("ul",{children:[o.jsx("li",{children:"Downloading publicly accessible content for personal use"}),o.jsx("li",{children:"Archiving content you legitimately access"})]}),o.jsx("p",{children:"Forbidden:"}),o.jsxs("ul",{children:[o.jsx("li",{children:o.jsx("strong",{children:"Redistributing downloaded content"})}),o.jsx("li",{children:o.jsx("strong",{children:"Commercial use without rights"})}),o.jsx("li",{children:o.jsx("strong",{children:"Bypassing DRM or paywalls"})}),o.jsx("li",{children:o.jsx("strong",{children:"Downloading pirated content"})})]}),o.jsx("p",{children:"You are solely responsible for how you use the application."}),o.jsx("h2",{children:"4. Legal Framework"}),o.jsx("p",{children:"Freedom Loader does not grant rights over content. Downloaded media remains subject to copyright laws."}),o.jsx("p",{children:"Under French law (Article L122-5), private copies from a lawful source for personal use are permitted."}),o.jsx("p",{children:"Some platforms may forbid downloading in their Terms of Service. This is contractual (account risk), not criminal — but it's on you."}),o.jsx("h2",{children:"5. Privacy"}),o.jsx("p",{children:o.jsx("strong",{children:"No personal data is collected."})}),o.jsxs("ul",{children:[o.jsx("li",{children:"No tracking, no analytics"}),o.jsx("li",{children:"No account required"}),o.jsx("li",{children:"All data stays local"})]}),o.jsx("p",{children:"Network requests are only made to fetch media via yt-dlp."}),o.jsx("h2",{children:"6. Disclaimer"}),o.jsxs("p",{children:["Freedom Loader is provided ",o.jsx("strong",{children:"as-is"}),", without warranty."]}),o.jsxs("ul",{children:[o.jsx("li",{children:"No liability for data loss or system damage"}),o.jsx("li",{children:"No liability for legal misuse"}),o.jsx("li",{children:"No guarantee of functionality"})]}),o.jsx("h2",{children:"7. Third-Party Tools"}),o.jsx("p",{children:"Freedom Loader depends on:"}),o.jsxs("ul",{children:[o.jsxs("li",{children:[o.jsx("strong",{children:"yt-dlp"})," (media extraction)"]}),o.jsxs("li",{children:[o.jsx("strong",{children:"FFmpeg"})," (processing)"]}),o.jsxs("li",{children:[o.jsx("strong",{children:"Electron"})," (runtime)"]}),o.jsxs("li",{children:[o.jsx("strong",{children:"Deno"})," (scripting)"]})]}),o.jsx("p",{children:"Not affiliated with YouTube, Google, Twitch, or others."}),o.jsx("h2",{children:"8. Updates"}),o.jsx("p",{children:"The app may change at any time. Features can break depending on external platforms."}),o.jsx("p",{children:"Continued use means you accept updated terms."}),o.jsx("h2",{children:"9. Contact"}),o.jsx("p",{children:"Questions or legal concerns:"}),o.jsxs("ul",{children:[o.jsx("li",{children:o.jsx("a",{href:"https://github.com/MasterAcnolo/Freedom-Loader/discussions",target:"_blank",children:"GitHub Discussions"})}),o.jsx("li",{children:o.jsx("a",{href:"https://www.linkedin.com/in/axelnicolas25",target:"_blank",children:"LinkedIn"})})]})]})})})]})}function fv(){return A.useEffect(()=>{document.title="Privacy - Freedom Loader"},[]),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
                .privacy {
                    color: var(--text-primary);
                    padding: 80px 20%;
                    margin-top: 30px;
                    background: var(--bg-primary);
                }

                .privacy .container {
                    max-width: 900px;
                    margin: 0 auto;
                }

                .privacy h1 {
                    font-size: 2.5rem;
                    margin-bottom: 40px;
                    font-family: "Poppins", sans-serif;
                    color: var(--text-primary);
                }

                .privacy h2 {
                    font-size: 1.5rem;
                    margin-top: 40px;
                    margin-bottom: 15px;
                    font-weight: 600;
                    color: var(--text-primary);
                }

                .privacy p {
                    font-size: 1rem;
                    line-height: 1.8;
                    opacity: 0.85;
                    margin-bottom: 15px;
                    color: var(--text-secondary);
                }

                .privacy ul {
                    margin-left: 20px;
                    margin-bottom: 15px;
                }

                .privacy li {
                    font-size: 1rem;
                    line-height: 1.8;
                    opacity: 0.85;
                    margin-bottom: 10px;
                    color: var(--text-secondary);
                }

                .privacy strong {
                    color: var(--text-primary);
                }

                .last-updated {
                    font-size: 0.9rem;
                    opacity: 0.6;
                    margin-bottom: 30px;
                    font-style: italic;
                    color: var(--text-secondary);
                }

                @media (max-width: 900px) {
                    .privacy {
                        padding: 60px 5%;
                    }

                    .privacy h1 {
                        font-size: 2.2rem;
                    }

                    .privacy h2 {
                        font-size: 1.3rem;
                    }
                }

                @media (max-width: 500px) {
                    .privacy h1 {
                        font-size: 2rem;
                    }

                    .privacy h2 {
                        font-size: 1.2rem;
                    }

                    .privacy p,
                    .privacy li {
                        font-size: 0.95rem;
                    }
                }

                .privacy a {
                    color: var(--accent-primary);
                    text-decoration: none;
                    border-bottom: 2px solid transparent;
                    transition: all 0.2s ease;
                }

                .privacy a:hover {
                    border-bottom: 2px solid var(--accent-primary);
                    color: var(--accent-secondary);
                }
            `}),o.jsx("main",{children:o.jsx("section",{className:"privacy",children:o.jsxs("div",{className:"container",children:[o.jsx("h1",{children:"Privacy Policy"}),o.jsxs("p",{className:"last-updated",children:[o.jsx("strong",{children:"Last updated:"})," November 13, 2025"]}),o.jsx("p",{children:"Freedom Loader respects your privacy. This Privacy Policy explains how we handle any data you might use with the app and how we protect your privacy."}),o.jsx("h2",{children:"1. Information We Collect"}),o.jsxs("p",{children:["Freedom Loader is a desktop application. We do ",o.jsx("strong",{children:"not"})," collect personal information such as names, emails, or browsing history. The only data handled by the app is:"]}),o.jsxs("ul",{children:[o.jsxs("li",{children:[o.jsx("strong",{children:"Usage Data:"})," Logs or error reports generated locally on your machine to help the app function correctly."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"Optional metadata:"})," Information from downloaded media (titles, authors, duration) stored locally."]})]}),o.jsx("p",{children:"No data is sent to any server unless you explicitly choose to share it (for example, using Discord Rich Presence)."}),o.jsx("h2",{children:"2. Cookies & Tracking"}),o.jsx("p",{children:"Freedom Loader is a desktop app and does not use cookies or any web tracking technologies."}),o.jsx("h2",{children:"3. Use of Your Data"}),o.jsx("p",{children:"Any data processed by the app is used solely to ensure proper functionality, improve performance, and provide features like download logging and Rich Presence. No personal data is shared with third parties."}),o.jsx("h2",{children:"4. Retention"}),o.jsx("p",{children:"All usage data and metadata are stored locally on your device and remain there until you delete them. Freedom Loader does not store data remotely."}),o.jsx("h2",{children:"5. Security"}),o.jsx("p",{children:"We take reasonable measures to protect your data on your device, but no system is 100% secure. Please use your own discretion when handling downloaded media."}),o.jsx("h2",{children:"6. Children's Privacy"}),o.jsx("p",{children:"Freedom Loader is not intended for children under 13, and we do not knowingly collect any personal information from children."}),o.jsx("h2",{children:"7. Links to Other Websites"}),o.jsx("p",{children:"Any links to external websites in the app are for convenience. We are not responsible for the privacy practices of other sites."}),o.jsx("h2",{children:"8. Changes to This Privacy Policy"}),o.jsx("p",{children:'We may update this Privacy Policy from time to time. Changes will be posted on this page with the updated "Last updated" date.'}),o.jsx("h2",{children:"Contact"}),o.jsxs("p",{children:["For questions regarding this Privacy Policy, visit our ",o.jsx(De,{to:"/contact",children:"contact page "}),"."]})]})})})]})}function dv(){return A.useEffect(()=>{document.title="Contact - Freedom Loader"},[]),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
                .contact {
                    color: var(--text-primary);
                    padding: 50px 20px;
                    margin-top: 30px;
                    display: flex;
                    flex-direction: column;
                    background: var(--bg-primary);
                }

                .contact .container {
                    max-width: 900px;
                    margin: 0 auto;
                    width: 100%;
                }

                .contact h1 {
                    font-size: 2.5rem;
                    margin-bottom: 20px;
                    font-family: "Poppins", sans-serif;
                    text-align: center;
                    font-weight: 700;
                    color: var(--text-primary);
                }

                .contact > p {
                    font-size: 1.1rem;
                    line-height: 1.6;
                    opacity: 0.8;
                    margin-bottom: 40px;
                    text-align: center;
                    color: var(--text-secondary);
                }

                .contact-methods {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 20px;
                    justify-content: center;
                    margin-bottom: 50px;
                }

                .contact-card {
                    background-color: var(--card-bg);
                    border: 1px solid var(--border-color);
                    border-radius: 12px;
                    padding: 25px 20px;
                    width: 250px;
                    text-align: center;
                    transition: all 0.3s ease;
                }

                .contact-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 8px 20px var(--shadow-hover);
                    background: var(--card-hover-bg);
                }

                .contact-card i {
                    font-size: 40px;
                    color: var(--accent-primary);
                    margin-bottom: 15px;
                }

                .contact-card h3 {
                    font-size: 1.2rem;
                    margin-bottom: 10px;
                    color: var(--text-primary);
                }

                .contact-card p {
                    font-size: 0.95rem;
                    color: var(--text-secondary);
                    margin-bottom: 15px;
                }

                .contact-card a {
                    color: var(--accent-primary);
                    text-decoration: none;
                    font-weight: 500;
                    transition: all 0.2s ease;
                }

                .contact-card a:hover {
                    text-decoration: underline;
                    color: var(--accent-secondary);
                }

                .contact-form {
                    background-color: var(--bg-secondary);
                    border: 1px solid var(--border-color);
                    border-radius: 12px;
                    padding: 30px 25px;
                    max-width: 600px;
                    margin: 0 auto 50px auto;
                    display: flex;
                    flex-direction: column;
                }

                .contact-form label {
                    display: block;
                    margin-bottom: 5px;
                    font-weight: 500;
                    color: var(--text-primary);
                }

                .contact-form input,
                .contact-form textarea {
                    width: 100%;
                    padding: 12px 15px;
                    margin-bottom: 20px;
                    border-radius: 8px;
                    border: 1px solid var(--border-light);
                    background-color: var(--card-bg);
                    color: var(--text-primary);
                    font-size: 1rem;
                    outline: none;
                    transition: all 0.3s ease;
                    font-family: inherit;
                    box-sizing: border-box;
                }

                .contact-form input:focus,
                .contact-form textarea:focus {
                    border-color: var(--accent-primary);
                    box-shadow: 0 0 8px var(--accent-primary);
                    background-color: var(--card-hover-bg);
                }

                .contact-form textarea {
                    min-height: 120px;
                    resize: vertical;
                }

                .contact-form button {
                    display: inline-block;
                    padding: 12px 25px;
                    background-color: var(--accent-primary);
                    color: white;
                    font-weight: 600;
                    font-size: 1rem;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    align-self: center;
                    min-width: 150px;
                }

                .contact-form button:hover {
                    background-color: var(--accent-hover);
                    box-shadow: 0 5px 15px var(--shadow-hover);
                }

                @media (max-width: 768px) {
                    .contact-methods {
                        flex-direction: column;
                        align-items: center;
                    }

                    .contact-card {
                        width: 80%;
                    }

                    .contact-form {
                        width: 90%;
                        padding: 25px 15px;
                    }
                }

                @media (max-width: 500px) {
                    .contact h1 {
                        font-size: 2rem;
                    }

                    .contact > p {
                        font-size: 1rem;
                    }

                    .contact-card {
                        width: 100%;
                    }
                }

                .contact a:not(.contact-card a) {
                    color: var(--accent-primary);
                    text-decoration: none;
                    transition: all 0.2s ease;
                }

                .contact a:not(.contact-card a):hover {
                    text-decoration: underline;
                    color: var(--accent-secondary);
                }
            `}),o.jsx("main",{children:o.jsx("section",{className:"contact",children:o.jsxs("div",{className:"container",children:[o.jsx("h1",{children:"Contact Me"}),o.jsx("p",{children:"If you have any questions, suggestions, or need support, reach out using the methods below or fill out the form."}),o.jsxs("div",{className:"contact-methods",children:[o.jsxs("div",{className:"contact-card",children:[o.jsx("i",{className:"fab fa-github"}),o.jsx("h3",{children:"GitHub"}),o.jsx("p",{children:"Join the discussions, report bugs, and contribute to the project:"}),o.jsx("a",{href:"https://github.com/MasterAcnolo/Freedom-Loader/discussions",target:"_blank",rel:"noopener noreferrer",children:"GitHub Discussions"})]}),o.jsxs("div",{className:"contact-card",children:[o.jsx("i",{className:"fab fa-linkedin-in"}),o.jsx("h3",{children:"LinkedIn"}),o.jsx("p",{children:"Connect for updates, networking, and professional inquiries:"}),o.jsx("a",{href:"https://www.linkedin.com/in/axelnicolas25",target:"_blank",rel:"noopener noreferrer",children:"@axelnicolas25"})]})]}),o.jsxs("form",{className:"contact-form",action:"https://api.web3forms.com/submit",method:"POST",children:[o.jsx("input",{type:"hidden",name:"apikey",value:"cd8edfb2-7b53-4db9-a545-8a055f04612c"}),o.jsxs("div",{children:[o.jsx("label",{htmlFor:"name",children:"Name"}),o.jsx("input",{type:"text",id:"name",name:"name",placeholder:"Your name",required:!0})]}),o.jsxs("div",{children:[o.jsx("label",{htmlFor:"email",children:"Email"}),o.jsx("input",{type:"email",id:"email",name:"email",placeholder:"Your email",required:!0})]}),o.jsxs("div",{children:[o.jsx("label",{htmlFor:"message",children:"Message"}),o.jsx("textarea",{id:"message",name:"message",placeholder:"Your message...",required:!0})]}),o.jsx("button",{type:"submit",children:"Send Message"})]})]})})})]})}function mv(){return A.useEffect(()=>{window.location.replace("https://docs.freedomloader.acnolo.fr/")},[]),o.jsxs("p",{children:["Documentation moved to ",o.jsx("a",{href:"https://docs.freedomloader.acnolo.fr/",children:"docs.freedomloader.acnolo.fr"}),"."]})}function hv(){A.useEffect(()=>{window.location.replace("https://docs.freedomloader.acnolo.fr/contributing/")},[])}function pv(){return o.jsxs(o.Fragment,{children:[o.jsx(F0,{}),o.jsx(K0,{}),o.jsxs(f0,{children:[o.jsx(wt,{path:"*",element:o.jsx(Bo,{to:"/",replace:!0})}),o.jsx(wt,{path:"/",element:o.jsx(tv,{})}),o.jsx(wt,{path:"/about",element:o.jsx(rv,{})}),o.jsx(wt,{path:"/faq",element:o.jsx(cv,{})}),o.jsx(wt,{path:"/features",element:o.jsx(Bo,{to:"/about",replace:!0})}),o.jsx(wt,{path:"/wiki",element:o.jsx(mv,{})}),o.jsx(wt,{path:"/contributing",element:o.jsx(hv,{})}),o.jsx(wt,{path:"/roadmap",element:o.jsx(Bo,{to:"/about",replace:!0})}),o.jsx(wt,{path:"/download",element:o.jsx(nv,{})}),o.jsx(wt,{path:"/terms",element:o.jsx(sv,{})}),o.jsx(wt,{path:"/privacy",element:o.jsx(fv,{})}),o.jsx(wt,{path:"/contact",element:o.jsx(dv,{})})]}),o.jsx(J0,{})]})}const gv=["/dashboard","/projets","/profil"];function vv(u,f="/"){return"/"+(u.startsWith(f)?u.slice(f.length):u).replace(/^\/+/,"")}function yv(u){return gv.some(f=>u===f||u.startsWith(`${f}/`))}function bv(){const{pathname:u,search:f,hash:m}=window.location;if(m){sessionStorage.removeItem("redirect");return}const c=sessionStorage.getItem("redirect");sessionStorage.removeItem("redirect"),sessionStorage.removeItem("redirected");const d=vv(c||u,"/");d!=="/"&&yv(d)&&window.location.replace(`/#${d}${f}`)}bv();hg.createRoot(document.getElementById("root")).render(o.jsxs(U0,{children:[o.jsx(Z0,{}),o.jsx(pv,{})]}));
