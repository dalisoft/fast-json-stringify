'use strict'

// V8 13.8 (Node 25+) introduced the side-effect-free JSON.stringify fast path
// (https://v8.dev/blog/json-stringify). Two things depend on it: the
// projection behind objectMechanism: 'native' and the native string escape in
// the serializer. Detecting it from the V8 version rather than the Node major
// follows the feature across runtimes. Where process.versions.v8 is missing,
// String(undefined) parses to NaN and the comparison is false, i.e. "no fast
// path", with no branch to cover. Bun is not such a runtime: it runs
// JavaScriptCore but reports a V8 version for compatibility (14.6 on Bun 1.4),
// so it takes the native paths too.
const [v8Major, v8Minor] = String(process.versions.v8).split('.').map(Number)

module.exports = {
  HAS_FAST_JSON_STRINGIFY: v8Major * 100 + v8Minor >= 1308
}
