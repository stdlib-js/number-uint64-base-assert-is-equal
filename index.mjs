// Copyright (c) 2026 The Stdlib Authors. License is Apache-2.0: http://www.apache.org/licenses/LICENSE-2.0
/// <reference types="./index.d.ts" />
import e from"https://cdn.jsdelivr.net/gh/stdlib-js/utils-define-nonenumerable-read-only-property@v0.2.3-esm/index.mjs";import t from"https://cdn.jsdelivr.net/gh/stdlib-js/number-uint64-base-get-high-word@v0.0.0-esm/index.mjs";import n from"https://cdn.jsdelivr.net/gh/stdlib-js/number-uint64-base-get-low-word@esm/index.mjs";function r(e,t,n,r){return 0==(e^n|t^r)}function s(e,s){return r(t(e),n(e),t(s),n(s))}function i(e,t,n,s,i,d){return r(e[n],e[n+t],s[d],s[d+i])}e(s,"words",r),e(s,"strided",i);export{s as default,i as strided,r as words};
//# sourceMappingURL=index.mjs.map
