<!--

@license Apache-2.0

Copyright (c) 2026 The Stdlib Authors.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

   http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

-->


<details>
  <summary>
    About stdlib...
  </summary>
  <p>We believe in a future in which the web is a preferred environment for numerical computation. To help realize this future, we've built stdlib. stdlib is a standard library, with an emphasis on numerical and scientific computation, written in JavaScript (and C) for execution in browsers and in Node.js.</p>
  <p>The library is fully decomposable, being architected in such a way that you can swap out and mix and match APIs and functionality to cater to your exact preferences and use cases.</p>
  <p>When you use stdlib, you can be absolutely certain that you are using the most thorough, rigorous, well-written, studied, documented, tested, measured, and high-quality code out there.</p>
  <p>To join us in bringing numerical computing to the web, get started by checking us out on <a href="https://github.com/stdlib-js/stdlib">GitHub</a>, and please consider <a href="https://opencollective.com/stdlib">financially supporting stdlib</a>. We greatly appreciate your continued support!</p>
</details>

# isEqual

[![NPM version][npm-image]][npm-url] [![Build Status][test-image]][test-url] [![Coverage Status][coverage-image]][coverage-url] <!-- [![dependencies][dependencies-image]][dependencies-url] -->

> Test whether two 64-bit unsigned integers are equal.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->



<section class="usage">

## Usage

To use in Observable,

```javascript
isEqual = require( 'https://cdn.jsdelivr.net/gh/stdlib-js/number-uint64-base-assert-is-equal@umd/browser.js' )
```

To vendor stdlib functionality and avoid installing dependency trees for Node.js, you can use the UMD server build:

```javascript
var isEqual = require( 'path/to/vendor/umd/number-uint64-base-assert-is-equal/index.js' )
```

To include the bundle in a webpage,

```html
<script type="text/javascript" src="https://cdn.jsdelivr.net/gh/stdlib-js/number-uint64-base-assert-is-equal@umd/browser.js"></script>
```

If no recognized module system is present, access bundle contents via the global scope:

```html
<script type="text/javascript">
(function () {
    window.isEqual;
})();
</script>
```

#### isEqual( a, b )

Tests whether two 64-bit unsigned integers are equal.

```javascript
var Uint64 = require( '@stdlib/number-uint64-ctor' );

var a = new Uint64( 1234 );
var b = Uint64.of( 0, 1234 );

var out = isEqual( a, b );
// returns true
```

#### isEqual.words( ah, al, bh, bl )

Tests whether two 64-bit unsigned integers are equal using word comparison.

```javascript
var bool = isEqual.words( 0, 5, 0, 5 );
// returns true

bool = isEqual.words( 0, 5, 0, 10 );
// returns false
```

The function supports the following parameters:

-   **ah**: high 32-bit word of the first 64-bit unsigned integer.
-   **al**: low 32-bit word of the first 64-bit unsigned integer.
-   **bh**: high 32-bit word of the second 64-bit unsigned integer.
-   **bl**: low 32-bit word of the second 64-bit unsigned integer.

#### isEqual.strided( a, strideA, offsetA, b, strideB, offsetB )

Tests whether two 64-bit unsigned integers stored in integer-valued strided array views are equal.

```javascript
var Uint32Array = require( '@stdlib/array-uint32' );

var a = new Uint32Array( [ 0, 5 ] );
var b = new Uint32Array( [ 0, 5 ] );

var bool = isEqual.strided( a, 1, 0, b, 1, 0 );
// returns true

b = new Uint32Array( [ 0, 10 ] );

bool = isEqual.strided( a, 1, 0, b, 1, 0 );
// returns false
```

The function supports the following parameters:

-   **a**: first 64-bit unsigned integer strided array view containing interleaved 32-bit unsigned integer high and low order words.
-   **strideA**: stride length for `a`.
-   **offsetA**: starting index for `a`.
-   **b**: second 64-bit unsigned integer strided array view containing interleaved 32-bit unsigned integer high and low order words.
-   **strideB**: stride length for `b`.
-   **offsetB**: starting index for `b`.

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```html
<!DOCTYPE html>
<html lang="en">
<body>
<script type="text/javascript" src="https://cdn.jsdelivr.net/gh/stdlib-js/number-uint64-ctor@umd/browser.js"></script>
<script type="text/javascript" src="https://cdn.jsdelivr.net/gh/stdlib-js/array-uint32@umd/browser.js"></script>
<script type="text/javascript" src="https://cdn.jsdelivr.net/gh/stdlib-js/number-uint64-base-assert-is-equal@umd/browser.js"></script>
<script type="text/javascript">
(function () {

var a = new Uint64( 1234 );
var b = Uint64.of( 0, 1234 );
var out = isEqual( a, b );
// returns true

a = new Uint64( 1234 );
b = new Uint64( 5678 );
out = isEqual( a, b );
// returns false

out = isEqual.words( 0, 1234, 0, 1234 );
// returns true

out = isEqual.words( 0, 1234, 0, 5678 );
// returns false

var x = new Uint32Array( [ 0, 1234 ] );
var y = new Uint32Array( [ 0, 1234 ] );
out = isEqual.strided( x, 1, 0, y, 1, 0 );
// returns true

y = new Uint32Array( [ 0, 5678 ] );
out = isEqual.strided( x, 1, 0, y, 1, 0 );
// returns false

})();
</script>
</body>
</html>
```

</section>

<!-- /.examples -->

<!-- Section to include cited references. If references are included, add a horizontal rule *before* the section. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="references">

</section>

<!-- /.references -->

<!-- Section for related `stdlib` packages. Do not manually edit this section, as it is automatically populated. -->

<section class="related">

</section>

<!-- /.related -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->


<section class="main-repo" >

* * *

## Notice

This package is part of [stdlib][stdlib], a standard library for JavaScript and Node.js, with an emphasis on numerical and scientific computing. The library provides a collection of robust, high performance libraries for mathematics, statistics, streams, utilities, and more.

For more information on the project, filing bug reports and feature requests, and guidance on how to develop [stdlib][stdlib], see the main project [repository][stdlib].

#### Community

[![Chat][chat-image]][chat-url]

---

## License

See [LICENSE][stdlib-license].


## Copyright

Copyright &copy; 2016-2026. The Stdlib [Authors][stdlib-authors].

</section>

<!-- /.stdlib -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[npm-image]: http://img.shields.io/npm/v/@stdlib/number-uint64-base-assert-is-equal.svg
[npm-url]: https://npmjs.org/package/@stdlib/number-uint64-base-assert-is-equal

[test-image]: https://github.com/stdlib-js/number-uint64-base-assert-is-equal/actions/workflows/test.yml/badge.svg?branch=main
[test-url]: https://github.com/stdlib-js/number-uint64-base-assert-is-equal/actions/workflows/test.yml?query=branch:main

[coverage-image]: https://img.shields.io/codecov/c/github/stdlib-js/number-uint64-base-assert-is-equal/main.svg
[coverage-url]: https://codecov.io/github/stdlib-js/number-uint64-base-assert-is-equal?branch=main

<!--

[dependencies-image]: https://img.shields.io/david/stdlib-js/number-uint64-base-assert-is-equal.svg
[dependencies-url]: https://david-dm.org/stdlib-js/number-uint64-base-assert-is-equal/main

-->

[chat-image]: https://img.shields.io/badge/zulip-join_chat-brightgreen.svg
[chat-url]: https://stdlib.zulipchat.com

[stdlib]: https://github.com/stdlib-js/stdlib

[stdlib-authors]: https://github.com/stdlib-js/stdlib/graphs/contributors

[umd]: https://github.com/umdjs/umd
[es-module]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules

[deno-url]: https://github.com/stdlib-js/number-uint64-base-assert-is-equal/tree/deno
[deno-readme]: https://github.com/stdlib-js/number-uint64-base-assert-is-equal/blob/deno/README.md
[umd-url]: https://github.com/stdlib-js/number-uint64-base-assert-is-equal/tree/umd
[umd-readme]: https://github.com/stdlib-js/number-uint64-base-assert-is-equal/blob/umd/README.md
[esm-url]: https://github.com/stdlib-js/number-uint64-base-assert-is-equal/tree/esm
[esm-readme]: https://github.com/stdlib-js/number-uint64-base-assert-is-equal/blob/esm/README.md
[branches-url]: https://github.com/stdlib-js/number-uint64-base-assert-is-equal/blob/main/branches.md

[stdlib-license]: https://raw.githubusercontent.com/stdlib-js/number-uint64-base-assert-is-equal/main/LICENSE

</section>

<!-- /.links -->
