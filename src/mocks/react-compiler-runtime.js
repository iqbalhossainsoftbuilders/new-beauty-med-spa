'use strict'
// Stub for react/compiler-runtime (React 19+ API) required by @portabletext/editor
// Allows Sanity Studio to build with React 18 by providing a no-op memoization cache
exports.c = function (size) {
  return new Array(size).fill(undefined)
}
