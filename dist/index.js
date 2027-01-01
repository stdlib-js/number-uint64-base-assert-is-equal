"use strict";var u=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(t){throw (r=0, t)}};};var s=u(function(O,n){
function l(e,r,t,i){return(e^t|r^i)===0}n.exports=l
});var c=u(function(R,v){
var a=require('@stdlib/number-uint64-base-get-high-word/dist'),q=require('@stdlib/number-uint64-base-get-low-word/dist'),W=s();function h(e,r){return W(a(e),q(e),a(r),q(r))}v.exports=h
});var p=u(function(j,w){
var m=s();function y(e,r,t,i,g,o){return m(e[t],e[t+r],i[o],i[o+g])}w.exports=y
});var x=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),d=c(),E=s(),H=p();x(d,"words",E);x(d,"strided",H);module.exports=d;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
