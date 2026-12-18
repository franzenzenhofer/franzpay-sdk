#!/usr/bin/env node
import { createRequire as __createRequire } from "node:module";
const require = __createRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/es-errors/type.js
var require_type = __commonJS({
  "node_modules/es-errors/type.js"(exports, module) {
    "use strict";
    module.exports = TypeError;
  }
});

// node_modules/object-inspect/util.inspect.js
var require_util_inspect = __commonJS({
  "node_modules/object-inspect/util.inspect.js"(exports, module) {
    module.exports = __require("util").inspect;
  }
});

// node_modules/object-inspect/stringWidthRanges.js
var require_stringWidthRanges = __commonJS({
  "node_modules/object-inspect/stringWidthRanges.js"(exports, module) {
    var $join = Array.prototype.join;
    module.exports = $join.call([
      "00.v,02n.w,0gw.33,07n.6,07b.18,01.0,01.1,01.1,01.0,01k.5,0a.a,01.0,01a.k,0g.0,02t.7,01.5,02.1,01.3,",
      "0x.0,01.0,0u.q,02j.a,01m.8,09.0,0o.3,01.8,01.2,01.4,017.2,01g.1,05.8,016.1k,01j.0,01.0,04.7,04.0,",
      "03.6,0a.1,0t.0,01m.0,04.3,08.0,0k.1,0q.0,02.1,01l.0,04.1,04.1,02.2,03.0,0u.1,03.0,0b.1,01l.0,04.4,",
      "01.1,04.0,0k.1,0m.5,01.0,01m.0,02.0,01.3,08.0,07.1,0b.1,0u.0,01p.0,0c.0,01e.0,03.0,01j.0,01.2,05.2,",
      "01.3,07.1,0b.1,0t.0,01m.0,02.0,06.0,05.1,0k.1,0s.1,01l.1,04.3,08.0,0k.1,0t.0,020.0,07.2,01.0,02i.0,",
      "02.6,0c.7,02q.0,02.8,0b.6,021.1,0r.0,01.0,01.0,01j.d,01.4,01.1,05.a,01.z,09.0,02u.3,01.5,01.1,02.1,",
      "0p.1,04.2,0g.3,0d.0,02.1,06.0,0f.0,22q.2n,0e5.2,0qa.2,0t.1,0u.1,0u.1,01s.1,01.6,08.0,02.a,09.0,",
      "019.4,039.1,0y.0,03a.2,04.1,09.0,06.2,063.1,02.0,01m.0,01.6,01.0,01.0,02.7,06.9,02.0,01c.19,02.b,",
      "0k.3,01c.0,01.4,01.0,05.0,014.8,0c.1,0w.3,02.1,01.2,01k.0,01.1,03.0,01.2,01m.7,02.1,048.2,01.c,01.6,",
      "04.0,06.0,03.1,05i.1r,0ej.4,0q.4,01d.4,01.9,02o.w,2fd.1,2d.1,25a.3,23.0,22.0,2eh.1,2l.1,2q.7,2g.b,",
      "217.0,2a.5,23.0,2d.0,28.1,2h.1,25.1,28.0,25.0,2l.0,27.1,21.0,24.0,22.0,27.0,24.1,2s.0,2z.0,21.0,",
      "24.2,21.0,21p.2,2o.0,2e.0,2nv.1,21f.0,24.0,0bd.2,03x.0,02o.v,23k.p,21.2g,2c.5x,2q.26,22.2d,22.2u,",
      "25.16,21.2l,21.2d,29.1b,21.13,28.mkc,23.1i,0bs.3,01.9,0w.1,028.1,07k.0,03.0,04.0,0p.1,05.0,047.1,",
      "0q.h,0d.0,012.7,0p.a,2e.s,03.2,01c.0,02.3,02.1,013.0,01v.5,02.1,02.1,0c.0,08.0,01b.0,01f.0,01.2,",
      "02.1,05.1,01.0,016.1,08.0,06m.0,02.0,04.0,2i.8mb,26l8.e7,0u.0,0kh.f,20.9,06.f,20.y,21.i,21.3,043.0,",
      "21.2n,23j.6,0i.2,0e9.0,06a.0,045.4,01ae.2,01.1,05.3,014.2,04.0,04l.1,0fx.3,01t.4,08t.1,025.5,01y.a,",
      "01d.3,03f.0,01i.e,015.0,02.1,0a.2,01d.3,02.1,02.0,04.0,0a.0,01e.2,010.4,01.7,01q.0,0c.1,01g.8,0a.3,",
      "02.0,02n.2,02.0,01.1,06.0,02.0,04d.0,03.7,0l.1,01l.1,03.0,011.6,03.4,01y.5,0d.0,01.0,01.0,0e.1,",
      "02d.7,02.2,01.0,0n.0,02c.5,01.0,04.1,01.1,06m.3,06.1,01.1,0r.1,02d.7,02.0,01.1,02y.0,01.0,02.5,01.0,",
      "02t.0,01.0,02.3,01.4,077.8,01.1,074.1,01.0,04.0,040.3,02.1,04.0,0w.9,014.5,02.3,08.0,09.5,02.2,",
      "01a.c,01.1,05i.0,01.2,01.0,05l.6,01.5,01.0,02a.l,02.6,01.1,01.1,03e.5,03.0,01.1,01.6,01.0,020.1,",
      "03.0,01.0,09n.1,0b.1,01g.4,05.0,01.0,0n.0,0445.g,06.e,08ug.b,03.2,01xc.4,01n.6,0t4.0,01r.3,225.4,",
      "2b.6,29.5p1,215.v,22p.36,26pp.3,21.6,21.1,21.82,2f.0,2t.2,22.0,2e.3,28.az,01wh.1,01.3,03mk.19,02.m,",
      "2ev.1,30.4,02.2,09.f,02.6,0u.3,2d.1,30.3,03l.2,257.2e,29.m,01ah.1i,04.1d,08.0,0e.0,0m.4,01.e,011s.6,",
      "01.g,02.6,01.1,01.4,02s.0,04g.6,0af.0,01p.3,0e4.3,072.1,06r.0,02.0,07.1,05.0,0d6.6,031.6,21bt.0,",
      "25m.0,25a.0,22.9,223.s,2d.17,24.8,27.1,2e.5,24a.w,2c.8,21.1x,21.l,2c.16,24.4,2c.g,23.0,23.1y,21.0,",
      "21.56,22.1q,2d.3,21.n,2i.0,2q.1,2d.0,22e.2c,21c.1x,26.0,23.2,22.3,23.3,2b.1,27.8,26b.b,24.0,27v.1a,",
      "21.9,21.54,234.c,23.a,23.1k,21.0,24.f,22.b,24.9,2zr.1ekd,22.1ekd,0e1oj.0,0u.2n,03k.6n"
    ], "");
  }
});

// node_modules/object-inspect/stringWidth.js
var require_stringWidth = __commonJS({
  "node_modules/object-inspect/stringWidth.js"(exports, module) {
    var $charCodeAt = String.prototype.charCodeAt;
    var $indexOf = String.prototype.indexOf;
    var $normalize = String.prototype.normalize;
    var $slice = String.prototype.slice;
    var $split = String.prototype.split;
    var $floor = Math.floor;
    var $parseInt = parseInt;
    var ranges = require_stringWidthRanges();
    var starts = [];
    var ends = [];
    var widths = [];
    var tokens = $split.call(ranges, ",");
    var previousEnd = -1;
    for (t = 0; t < tokens.length; t++) {
      dot = $indexOf.call(tokens[t], ".");
      starts[t] = previousEnd + 1 + $parseInt($slice.call(tokens[t], 1, dot), 36);
      previousEnd = starts[t] + $parseInt($slice.call(tokens[t], dot + 1), 36);
      ends[t] = previousEnd;
      widths[t] = Number($slice.call(tokens[t], 0, 1));
    }
    var dot;
    var t;
    function codePointWidth(code) {
      var low = 0;
      var high = starts.length - 1;
      while (low <= high) {
        var mid = $floor((low + high) / 2);
        if (code < starts[mid]) {
          high = mid - 1;
        } else if (code > ends[mid]) {
          low = mid + 1;
        } else {
          return widths[mid];
        }
      }
      return 1;
    }
    function unicodeWidth(str) {
      var width = 0;
      for (var i = 0; i < str.length; i++) {
        var code = $charCodeAt.call(str, i);
        if (code >= 55296 && code <= 56319 && i + 1 < str.length) {
          var next = $charCodeAt.call(str, i + 1);
          if (next >= 56320 && next <= 57343) {
            code = (code - 55296) * 1024 + (next - 56320) + 65536;
            i += 1;
          }
        }
        width += codePointWidth(code);
      }
      return width;
    }
    module.exports = function getStringWidth(str) {
      var width = 0;
      for (var i = 0; i < str.length; i++) {
        var code = $charCodeAt.call(str, i);
        if (code >= 127) {
          var rest = $slice.call(str, i);
          return width + unicodeWidth($normalize ? $normalize.call(rest, "NFC") : rest);
        }
        width += code >= 32 ? 1 : 0;
      }
      return width;
    };
  }
});

// node_modules/object-inspect/index.js
var require_object_inspect = __commonJS({
  "node_modules/object-inspect/index.js"(exports, module) {
    var hasMap = typeof Map === "function" && Map.prototype;
    var mapSizeDescriptor = Object.getOwnPropertyDescriptor && hasMap ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null;
    var mapSize = hasMap && mapSizeDescriptor && typeof mapSizeDescriptor.get === "function" ? mapSizeDescriptor.get : null;
    var mapForEach = hasMap && Map.prototype.forEach;
    var mapEntries = hasMap && Map.prototype.entries;
    var hasSet = typeof Set === "function" && Set.prototype;
    var setSizeDescriptor = Object.getOwnPropertyDescriptor && hasSet ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null;
    var setSize = hasSet && setSizeDescriptor && typeof setSizeDescriptor.get === "function" ? setSizeDescriptor.get : null;
    var setForEach = hasSet && Set.prototype.forEach;
    var setValues = hasSet && Set.prototype.values;
    var hasWeakMap = typeof WeakMap === "function" && WeakMap.prototype;
    var weakMapHas = hasWeakMap ? WeakMap.prototype.has : null;
    var hasWeakSet = typeof WeakSet === "function" && WeakSet.prototype;
    var weakSetHas = hasWeakSet ? WeakSet.prototype.has : null;
    var hasWeakRef = typeof WeakRef === "function" && WeakRef.prototype;
    var weakRefDeref = hasWeakRef ? WeakRef.prototype.deref : null;
    var booleanValueOf = Boolean.prototype.valueOf;
    var objectToString = Object.prototype.toString;
    var functionToString = Function.prototype.toString;
    var $match = String.prototype.match;
    var $slice = String.prototype.slice;
    var $replace = String.prototype.replace;
    var $toUpperCase = String.prototype.toUpperCase;
    var $toLowerCase = String.prototype.toLowerCase;
    var $test = RegExp.prototype.test;
    var $concat = Array.prototype.concat;
    var $join = Array.prototype.join;
    var $arrSlice = Array.prototype.slice;
    var $floor = Math.floor;
    var $max = Math.max;
    var $min = Math.min;
    var $round = Math.round;
    var $sqrt = Math.sqrt;
    var bigIntValueOf = typeof BigInt === "function" ? BigInt.prototype.valueOf : null;
    var gOPS = Object.getOwnPropertySymbols;
    var symToString = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? Symbol.prototype.toString : null;
    var hasShammedSymbols = typeof Symbol === "function" && typeof Symbol.iterator === "object";
    var toStringTag = typeof Symbol === "function" && Symbol.toStringTag && (hasShammedSymbols ? typeof Symbol.toStringTag === "object" : typeof Symbol.toStringTag === "symbol") ? Symbol.toStringTag : null;
    var isEnumerable = Object.prototype.propertyIsEnumerable;
    var gPO = (typeof Reflect === "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(O) {
      return O.__proto__;
    } : null);
    var mapIteratorNext = mapEntries && gPO ? gPO(mapEntries.call(/* @__PURE__ */ new Map())).next : null;
    var setIteratorNext = setValues && gPO ? gPO(setValues.call(/* @__PURE__ */ new Set())).next : null;
    var typedArrayProto = typeof Uint8Array === "function" && gPO ? gPO(Uint8Array.prototype) : null;
    var typedArrayTag = typedArrayProto && toStringTag ? getterOf(typedArrayProto, toStringTag) : null;
    var typedArrayLength = typedArrayProto ? getterOf(typedArrayProto, "length") : null;
    var typedArrayToString = /^\[object (?:Int8|Uint8|Uint8Clamped|Int16|Uint16|Int32|Uint32|Float16|Float32|Float64|BigInt64|BigUint64)Array\]$/;
    var typedArrayLengths = { __proto__: null };
    if (!typedArrayLength) {
      TypedArrays = [
        typeof Int8Array === "function" && Int8Array,
        typeof Uint8Array === "function" && Uint8Array,
        typeof Uint8ClampedArray === "function" && Uint8ClampedArray,
        typeof Int16Array === "function" && Int16Array,
        typeof Uint16Array === "function" && Uint16Array,
        typeof Int32Array === "function" && Int32Array,
        typeof Uint32Array === "function" && Uint32Array,
        typeof Float32Array === "function" && Float32Array,
        typeof Float64Array === "function" && Float64Array
      ];
      for (ta = 0; ta < TypedArrays.length; ta++) {
        TypedArray = TypedArrays[ta];
        lengthGetter = TypedArray && getterOf(TypedArray.prototype, "length");
        if (lengthGetter) {
          typedArrayLengths[toStr(new TypedArray(0))] = lengthGetter;
        }
      }
    }
    var TypedArrays;
    var TypedArray;
    var lengthGetter;
    var ta;
    function addNumericSeparator(num, str) {
      if (num === Infinity || num === -Infinity || num !== num || num && num > -1e3 && num < 1e3 || $test.call(/e/, str)) {
        return str;
      }
      var sepRegex = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
      if (typeof num === "number") {
        var int = num < 0 ? -$floor(-num) : $floor(num);
        if (int !== num) {
          var intStr = String(int);
          var dec = $slice.call(str, intStr.length + 1);
          return $replace.call(intStr, sepRegex, "$&_") + "." + $replace.call($replace.call(dec, /([0-9]{3})/g, "$&_"), /_$/, "");
        }
      }
      return $replace.call(str, sepRegex, "$&_");
    }
    var utilInspect = require_util_inspect();
    var getStringWidth = require_stringWidth();
    var inspectCustom = utilInspect.custom;
    var inspectSymbol = isSymbol(inspectCustom) ? inspectCustom : null;
    var quotes = {
      __proto__: null,
      "double": '"',
      single: "'"
    };
    var quoteREs = {
      __proto__: null,
      "double": /(["\\])/g,
      single: /(['\\])/g
    };
    module.exports = function inspect_(obj, options, depth, seen, breakState) {
      var opts = options || {};
      if (has(opts, "quoteStyle") && !has(quotes, opts.quoteStyle)) {
        throw new TypeError('option "quoteStyle" must be "single" or "double"');
      }
      if (has(opts, "maxStringLength") && (typeof opts.maxStringLength === "number" ? opts.maxStringLength < 0 && opts.maxStringLength !== Infinity : opts.maxStringLength !== null)) {
        throw new TypeError('option "maxStringLength", if provided, must be a non-negative integer, Infinity, or `null`');
      }
      if (has(opts, "maxCollectionLength") && opts.maxCollectionLength !== null && opts.maxCollectionLength !== Infinity && !(typeof opts.maxCollectionLength === "number" && opts.maxCollectionLength >= 0 && $floor(opts.maxCollectionLength) === opts.maxCollectionLength)) {
        throw new TypeError('option "maxCollectionLength", if provided, must be a non-negative integer, Infinity, or `null`');
      }
      var maxCollectionLength = typeof opts.maxCollectionLength === "number" ? opts.maxCollectionLength : Infinity;
      var customInspect = has(opts, "customInspect") ? opts.customInspect : true;
      if (typeof customInspect !== "boolean" && customInspect !== "symbol") {
        throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
      }
      if (has(opts, "indent") && opts.indent !== null && opts.indent !== "	" && !(parseInt(opts.indent, 10) === opts.indent && opts.indent > 0)) {
        throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
      }
      if (has(opts, "numericSeparator") && typeof opts.numericSeparator !== "boolean") {
        throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');
      }
      var numericSeparator = opts.numericSeparator;
      if (has(opts, "multilineStrings") && typeof opts.multilineStrings !== "boolean") {
        throw new TypeError('option "multilineStrings", if provided, must be `true` or `false`');
      }
      var hasBreakLength = has(opts, "breakLength");
      if (hasBreakLength && opts.breakLength !== Infinity && (typeof opts.breakLength !== "number" || opts.breakLength < 0 || parseInt(opts.breakLength, 10) !== opts.breakLength)) {
        throw new TypeError('option "breakLength", if provided, must be a non-negative integer or `Infinity`');
      }
      if (typeof obj === "undefined") {
        return "undefined";
      }
      if (obj === null) {
        return "null";
      }
      if (typeof obj === "boolean") {
        return obj ? "true" : "false";
      }
      if (typeof obj === "string") {
        return inspectString(obj, opts);
      }
      if (typeof obj === "number") {
        if (obj === 0) {
          return Infinity / obj > 0 ? "0" : "-0";
        }
        var str = String(obj);
        return numericSeparator ? addNumericSeparator(obj, str) : str;
      }
      if (typeof obj === "bigint") {
        var bigIntStr = String(obj) + "n";
        return numericSeparator ? addNumericSeparator(obj, bigIntStr) : bigIntStr;
      }
      var maxDepth = typeof opts.depth === "undefined" ? 5 : opts.depth;
      if (typeof depth === "undefined") {
        depth = 0;
      }
      if (depth >= maxDepth && maxDepth > 0 && typeof obj === "object") {
        return isArray(obj) ? "[Array]" : "[Object]";
      }
      var indent = getIndent(hasBreakLength && (typeof opts.indent === "undefined" || opts.indent === null) ? { indent: 2 } : opts, depth);
      var layout = hasBreakLength ? {
        breakLength: opts.breakLength,
        depth,
        indent,
        maxCollectionLength,
        state: breakState || { currentDepth: depth }
      } : null;
      if (typeof seen === "undefined") {
        seen = [];
      } else if (indexOf(seen, obj) >= 0) {
        return "[Circular]";
      }
      function inspect(value, from, noIndent) {
        var nextSeen = seen;
        if (from) {
          nextSeen = $arrSlice.call(seen);
          nextSeen.push(from);
        }
        if (noIndent && !layout) {
          var newOpts = {
            depth: opts.depth
          };
          if (has(opts, "quoteStyle")) {
            newOpts.quoteStyle = opts.quoteStyle;
          }
          if (has(opts, "maxCollectionLength")) {
            newOpts.maxCollectionLength = opts.maxCollectionLength;
          }
          return inspect_(value, newOpts, depth + 1, nextSeen);
        }
        return inspect_(value, opts, depth + 1, nextSeen, layout ? layout.state : breakState);
      }
      function enter() {
        if (layout) {
          var previousDepth = layout.state.currentDepth;
          layout.state.currentDepth = depth;
          return previousDepth;
        }
        return null;
      }
      function leaveIfEmpty(entries, previousDepth) {
        if (layout && entries.length === 0) {
          layout.state.currentDepth = previousDepth;
        }
      }
      if (typeof obj === "function" && !isRegExp(obj)) {
        var name = nameOf(obj);
        var fnDepth = enter();
        var keys = arrObjKeys(obj, inspect);
        leaveIfEmpty(keys, fnDepth);
        if (layout && keys.length > 0) {
          return breakLines(keys, bracesOf("{", "}", "[Function" + (name ? ": " + name : " (anonymous)") + "]", " "), layout);
        }
        return "[Function" + (name ? ": " + name : " (anonymous)") + "]" + (keys.length > 0 ? " { " + $join.call(keys, ", ") + " }" : "");
      }
      if (isSymbol(obj)) {
        var symString = hasShammedSymbols ? $replace.call(String(obj), /^(Symbol\(.*\))_[^)]*$/, "$1") : symToString.call(obj);
        return typeof obj === "object" && !hasShammedSymbols ? markBoxed(symString) : symString;
      }
      if (isElement(obj)) {
        var s = "<" + $toLowerCase.call(String(obj.nodeName));
        var attrs = obj.attributes || [];
        for (var i = 0; i < attrs.length; i++) {
          s += " " + attrs[i].name + "=" + wrapQuotes(quote(attrs[i].value), "double", opts);
        }
        s += ">";
        if (obj.childNodes && obj.childNodes.length) {
          s += "...";
        }
        s += "</" + $toLowerCase.call(String(obj.nodeName)) + ">";
        return s;
      }
      if (isArray(obj)) {
        if (obj.length === 0) {
          return "[]";
        }
        enter();
        var xs = arrObjKeys(obj, inspect, maxCollectionLength);
        if (layout) {
          return breakLines(xs, bracesOf("[", "]", "", " "), layout, obj);
        }
        if (indent && !singleLineValues(xs)) {
          return "[" + indentedJoin(xs, indent) + "]";
        }
        return "[ " + $join.call(xs, ", ") + " ]";
      }
      if (isError(obj)) {
        var errorDepth = enter();
        var parts = arrObjKeys(obj, inspect);
        if (!("cause" in Error.prototype) && "cause" in obj && !isEnumerable.call(obj, "cause")) {
          parts = $concat.call(["[cause]: " + inspect(obj.cause)], parts);
        }
        leaveIfEmpty(parts, errorDepth);
        if (parts.length === 0) {
          return "[" + String(obj) + "]";
        }
        if (layout) {
          return breakLines(parts, bracesOf("{ [" + String(obj) + "]", "}", "", " "), layout);
        }
        return "{ [" + String(obj) + "] " + $join.call(parts, ", ") + " }";
      }
      if (typeof obj === "object" && customInspect) {
        if (inspectSymbol && typeof obj[inspectSymbol] === "function" && utilInspect) {
          return utilInspect(obj, { depth: maxDepth - depth });
        } else if (customInspect !== "symbol" && typeof obj.inspect === "function") {
          return obj.inspect();
        }
      }
      if (isMap(obj)) {
        var mapParts = [];
        var mapDepth = enter();
        if (mapIteratorNext && maxCollectionLength < mapSize.call(obj)) {
          var mapIterator = mapEntries.call(obj);
          var mapStep;
          while (mapParts.length < maxCollectionLength && !(mapStep = mapIteratorNext.call(mapIterator)).done) {
            mapParts.push(inspect(mapStep.value[0], obj, true) + " => " + inspect(mapStep.value[1], obj));
          }
        } else if (mapForEach) {
          mapForEach.call(obj, function(value, key) {
            if (mapParts.length < maxCollectionLength) {
              mapParts.push(inspect(key, obj, true) + " => " + inspect(value, obj));
            }
          });
        }
        var mapLength = mapSize.call(obj);
        if (maxCollectionLength !== Infinity && mapLength > mapParts.length) {
          mapParts.push(moreItems(mapLength - mapParts.length));
        }
        leaveIfEmpty(mapParts, mapDepth);
        if (layout) {
          return breakLines(mapParts, bracesOf("Map (" + mapLength + ") {", "}", "", ""), layout);
        }
        return collectionOf("Map", mapLength, mapParts, indent);
      }
      if (isSet(obj)) {
        var setParts = [];
        var setDepth = enter();
        if (setIteratorNext && maxCollectionLength < setSize.call(obj)) {
          var setIterator = setValues.call(obj);
          var setStep;
          while (setParts.length < maxCollectionLength && !(setStep = setIteratorNext.call(setIterator)).done) {
            setParts.push(inspect(setStep.value, obj));
          }
        } else if (setForEach) {
          setForEach.call(obj, function(value) {
            if (setParts.length < maxCollectionLength) {
              setParts.push(inspect(value, obj));
            }
          });
        }
        var setLength = setSize.call(obj);
        if (maxCollectionLength !== Infinity && setLength > setParts.length) {
          setParts.push(moreItems(setLength - setParts.length));
        }
        leaveIfEmpty(setParts, setDepth);
        if (layout) {
          return breakLines(setParts, bracesOf("Set (" + setLength + ") {", "}", "", ""), layout);
        }
        return collectionOf("Set", setLength, setParts, indent);
      }
      if (isWeakMap(obj)) {
        return weakCollectionOf("WeakMap");
      }
      if (isWeakSet(obj)) {
        return weakCollectionOf("WeakSet");
      }
      if (isWeakRef(obj)) {
        return weakCollectionOf("WeakRef");
      }
      if (isNumber(obj)) {
        return markBoxed(inspect(Number(obj)));
      }
      if (isBigInt(obj)) {
        return markBoxed(inspect(bigIntValueOf.call(obj)));
      }
      if (isBoolean(obj)) {
        return markBoxed(booleanValueOf.call(obj));
      }
      if (isString(obj)) {
        return markBoxed(inspect(String(obj)));
      }
      if (typeof window !== "undefined" && obj === window) {
        return "{ [object Window] }";
      }
      if (typeof globalThis !== "undefined" && obj === globalThis || typeof global !== "undefined" && obj === global) {
        return "{ [object globalThis] }";
      }
      if (!isDate(obj) && !isRegExp(obj)) {
        var objectDepth = enter();
        var ys = arrObjKeys(obj, inspect, maxCollectionLength);
        leaveIfEmpty(ys, objectDepth);
        var isPlainObject2 = gPO ? gPO(obj) === Object.prototype : obj instanceof Object || obj.constructor === Object;
        var protoTag = (gPO ? gPO(obj) === null : !(obj instanceof Object)) ? "null prototype" : "";
        var stringTag = !isPlainObject2 && toStringTag && Object(obj) === obj && toStringTag in obj ? $slice.call(toStr(obj), 8, -1) : protoTag ? "Object" : "";
        var constructorTag = isPlainObject2 || typeof obj.constructor !== "function" ? "" : obj.constructor.name ? obj.constructor.name + " " : "";
        var tag = constructorTag + (stringTag || protoTag ? "[" + $join.call($concat.call([], stringTag || [], protoTag || []), ": ") + "] " : "");
        if (ys.length === 0) {
          return tag + "{}";
        }
        if (layout) {
          return breakLines(ys, bracesOf(tag + "{", "}", "", " "), layout);
        }
        if (indent) {
          return tag + "{" + indentedJoin(ys, indent) + "}";
        }
        return tag + "{ " + $join.call(ys, ", ") + " }";
      }
      return String(obj);
    };
    function wrapQuotes(s, defaultStyle, opts) {
      var style = opts.quoteStyle || defaultStyle;
      var quoteChar = quotes[style];
      return quoteChar + s + quoteChar;
    }
    function quote(s) {
      return $replace.call(String(s), /"/g, "&quot;");
    }
    function canTrustToString(obj) {
      return !toStringTag || !(typeof obj === "object" && (toStringTag in obj || typeof obj[toStringTag] !== "undefined"));
    }
    function isArray(obj) {
      return toStr(obj) === "[object Array]" && canTrustToString(obj);
    }
    function isDate(obj) {
      return toStr(obj) === "[object Date]" && canTrustToString(obj);
    }
    function isRegExp(obj) {
      return toStr(obj) === "[object RegExp]" && canTrustToString(obj);
    }
    function isError(obj) {
      return toStr(obj) === "[object Error]" && canTrustToString(obj);
    }
    function isString(obj) {
      return toStr(obj) === "[object String]" && canTrustToString(obj);
    }
    function isNumber(obj) {
      return toStr(obj) === "[object Number]" && canTrustToString(obj);
    }
    function isBoolean(obj) {
      return toStr(obj) === "[object Boolean]" && canTrustToString(obj);
    }
    function isSymbol(obj) {
      if (hasShammedSymbols) {
        return obj && typeof obj === "object" && obj instanceof Symbol;
      }
      if (typeof obj === "symbol") {
        return true;
      }
      if (!obj || typeof obj !== "object" || !symToString) {
        return false;
      }
      try {
        symToString.call(obj);
        return true;
      } catch (e) {
      }
      return false;
    }
    function isBigInt(obj) {
      if (!obj || typeof obj !== "object" || !bigIntValueOf) {
        return false;
      }
      try {
        bigIntValueOf.call(obj);
        return true;
      } catch (e) {
      }
      return false;
    }
    var hasOwn = Object.prototype.hasOwnProperty || function(key) {
      return key in this;
    };
    function has(obj, key) {
      return hasOwn.call(obj, key);
    }
    function toStr(obj) {
      return objectToString.call(obj);
    }
    function isTypedArray(obj) {
      if (typedArrayTag) {
        return !!typedArrayTag.call(obj);
      }
      return !toStringTag && $test.call(typedArrayToString, toStr(obj));
    }
    function getTypedArrayLength(obj) {
      if (typedArrayLength) {
        return typedArrayLength.call(obj);
      }
      var getter = typedArrayLengths[toStr(obj)];
      return getter ? getter.call(obj) : obj.length;
    }
    function getterOf(obj, key) {
      var descriptor = Object.getOwnPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
      return descriptor && typeof descriptor.get === "function" ? descriptor.get : null;
    }
    function moreItems(count) {
      return "... " + count + " more item" + (count > 1 ? "s" : "");
    }
    function nameOf(f) {
      if (f.name) {
        return f.name;
      }
      var m = $match.call(functionToString.call(f), /^function\s*([\w$]+)/);
      if (m) {
        return m[1];
      }
      return null;
    }
    function indexOf(xs, x) {
      if (xs.indexOf) {
        return xs.indexOf(x);
      }
      for (var i = 0, l = xs.length; i < l; i++) {
        if (xs[i] === x) {
          return i;
        }
      }
      return -1;
    }
    function isMap(x) {
      if (!mapSize || !x || typeof x !== "object") {
        return false;
      }
      try {
        mapSize.call(x);
        try {
          setSize.call(x);
        } catch (s) {
          return true;
        }
        return x instanceof Map;
      } catch (e) {
      }
      return false;
    }
    function isWeakMap(x) {
      if (!weakMapHas || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakMapHas.call(x, weakMapHas);
        try {
          weakSetHas.call(x, weakSetHas);
        } catch (s) {
          return true;
        }
        return x instanceof WeakMap;
      } catch (e) {
      }
      return false;
    }
    function isWeakRef(x) {
      if (!weakRefDeref || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakRefDeref.call(x);
        return true;
      } catch (e) {
      }
      return false;
    }
    function isSet(x) {
      if (!setSize || !x || typeof x !== "object") {
        return false;
      }
      try {
        setSize.call(x);
        try {
          mapSize.call(x);
        } catch (m) {
          return true;
        }
        return x instanceof Set;
      } catch (e) {
      }
      return false;
    }
    function isWeakSet(x) {
      if (!weakSetHas || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakSetHas.call(x, weakSetHas);
        try {
          weakMapHas.call(x, weakMapHas);
        } catch (s) {
          return true;
        }
        return x instanceof WeakSet;
      } catch (e) {
      }
      return false;
    }
    function isElement(x) {
      if (!x || typeof x !== "object") {
        return false;
      }
      if (typeof HTMLElement !== "undefined" && x instanceof HTMLElement) {
        return true;
      }
      return typeof x.nodeName === "string" && typeof x.getAttribute === "function";
    }
    function inspectString(str, opts) {
      if (str.length > opts.maxStringLength) {
        var remaining = str.length - opts.maxStringLength;
        var trailer = "... " + remaining + " more character" + (remaining > 1 ? "s" : "");
        return inspectString($slice.call(str, 0, opts.maxStringLength), opts) + trailer;
      }
      var quoteRE = quoteREs[opts.quoteStyle || "single"];
      quoteRE.lastIndex = 0;
      var s = $replace.call($replace.call(str, quoteRE, "\\$1"), opts.multilineStrings ? /[\x00-\x09\x0b-\x1f]/g : /[\x00-\x1f]/g, lowbyte);
      return wrapQuotes(s, "single", opts);
    }
    function lowbyte(c) {
      var n = c.charCodeAt(0);
      var x = {
        8: "b",
        9: "t",
        10: "n",
        12: "f",
        13: "r"
      }[n];
      if (x) {
        return "\\" + x;
      }
      return "\\x" + (n < 16 ? "0" : "") + $toUpperCase.call(n.toString(16));
    }
    function markBoxed(str) {
      return "Object(" + str + ")";
    }
    function weakCollectionOf(type) {
      return type + " { ? }";
    }
    function collectionOf(type, size, entries, indent) {
      var joinedEntries = indent ? indentedJoin(entries, indent) : $join.call(entries, ", ");
      return type + " (" + size + ") {" + joinedEntries + "}";
    }
    function isBelowBreakLength(entries, start, breakLength) {
      if (breakLength === Infinity) {
        return singleLineValues(entries);
      }
      var totalLength = entries.length + start;
      if (totalLength + entries.length > breakLength) {
        return false;
      }
      for (var i = 0; i < entries.length; i++) {
        totalLength += entries[i].length;
        if (totalLength > breakLength) {
          return false;
        }
      }
      return true;
    }
    function padTo(str, width, atStart) {
      var fill = width > str.length ? $join.call(Array(width - str.length + 1), " ") : "";
      return atStart ? fill + str : str + fill;
    }
    function groupArrayElements(entries, layout, value) {
      var separatorSpace = 2;
      var totalLength = 0;
      var maxLength = 0;
      var outputLength = entries.length;
      if (layout.maxCollectionLength < entries.length) {
        outputLength -= 1;
      }
      var dataLen = [];
      for (var i = 0; i < outputLength; i++) {
        dataLen[i] = getStringWidth(entries[i]);
        totalLength += dataLen[i] + separatorSpace;
        if (maxLength < dataLen[i]) {
          maxLength = dataLen[i];
        }
      }
      var actualMax = maxLength + separatorSpace;
      var indentationLvl = layout.indent.prev.length;
      if (actualMax * 3 + indentationLvl >= layout.breakLength || totalLength / actualMax <= 5 && maxLength > 6) {
        return entries;
      }
      var averageBias = $sqrt(actualMax - totalLength / entries.length);
      var biasedMax = $max(actualMax - 3 - averageBias, 1);
      var columns = $min(
        $round($sqrt(2.5 * biasedMax * outputLength) / biasedMax),
        $floor((layout.breakLength - indentationLvl) / actualMax),
        12,
        // `compact` * 4
        15
      );
      if (columns <= 1) {
        return entries;
      }
      var maxLineLength = [];
      for (var c = 0; c < columns; c++) {
        var lineMaxLength = 0;
        for (var j = c; j < entries.length; j += columns) {
          if (dataLen[j] > lineMaxLength) {
            lineMaxLength = dataLen[j];
          }
        }
        maxLineLength[c] = lineMaxLength + separatorSpace;
      }
      var numeric = true;
      for (var k = 0; k < entries.length && numeric; k++) {
        numeric = typeof value[k] === "number" || typeof value[k] === "bigint";
      }
      var grouped = [];
      for (var row = 0; row < outputLength; row += columns) {
        var max = $min(row + columns, outputLength);
        var str = "";
        var col = row;
        for (; col < max - 1; col++) {
          str += padTo(entries[col] + ", ", maxLineLength[col - row] + (entries[col].length - dataLen[col]), numeric);
        }
        var lastPadding = maxLineLength[col - row] + (entries[col].length - dataLen[col]) - separatorSpace;
        str += numeric ? padTo(entries[col], lastPadding, true) : entries[col];
        grouped.push(str);
      }
      if (outputLength < entries.length) {
        grouped.push(entries[outputLength]);
      }
      return grouped;
    }
    function bracesOf(opening, closing, base, padding) {
      return [
        opening,
        closing,
        base,
        padding
      ];
    }
    function breakLines(entries, braces, layout, arrayValue) {
      var output = arrayValue && entries.length > 6 ? groupArrayElements(entries, layout, arrayValue) : entries;
      var base = braces[2] ? braces[2] + " " : "";
      if (layout.state.currentDepth - layout.depth < 3 && output.length === entries.length) {
        var start = output.length + layout.indent.prev.length + braces[0].length + braces[2].length + 10;
        if (isBelowBreakLength(output, start, layout.breakLength)) {
          var joined = $join.call(output, ", ");
          if (indexOf(joined, "\n") < 0) {
            return base + braces[0] + braces[3] + joined + braces[3] + braces[1];
          }
        }
      }
      return base + braces[0] + indentedJoin(output, layout.indent) + braces[1];
    }
    function singleLineValues(xs) {
      for (var i = 0; i < xs.length; i++) {
        if (indexOf(xs[i], "\n") >= 0) {
          return false;
        }
      }
      return true;
    }
    function getIndent(opts, depth) {
      var baseIndent;
      if (opts.indent === "	") {
        baseIndent = "	";
      } else if (typeof opts.indent === "number" && opts.indent > 0) {
        baseIndent = $join.call(Array(opts.indent + 1), " ");
      } else {
        return null;
      }
      return {
        base: baseIndent,
        prev: $join.call(Array(depth + 1), baseIndent)
      };
    }
    function indentedJoin(xs, indent) {
      if (xs.length === 0) {
        return "";
      }
      var lineJoiner = "\n" + indent.prev + indent.base;
      return lineJoiner + $join.call(xs, "," + lineJoiner) + "\n" + indent.prev;
    }
    function arrObjKeys(obj, inspect, maxLength) {
      var isArr = isArray(obj);
      var limit = typeof maxLength === "number" ? maxLength : Infinity;
      var typedLength = !isArr && limit !== Infinity && isTypedArray(obj) ? getTypedArrayLength(obj) : null;
      if (typeof typedLength !== "number" || typedLength <= limit) {
        typedLength = null;
      }
      var xs = [];
      if (isArr) {
        xs.length = obj.length < limit ? obj.length : limit;
        for (var i = 0; i < obj.length && i < limit; i++) {
          xs[i] = has(obj, i) ? inspect(obj[i], obj) : "";
        }
        if (obj.length > limit) {
          xs.push(moreItems(obj.length - limit));
        }
      } else if (typedLength !== null) {
        for (var t = 0; t < limit; t++) {
          xs.push(t + ": " + inspect(obj[t], obj));
        }
        xs.push(moreItems(typedLength - limit));
      }
      var syms = typeof gOPS === "function" ? gOPS(obj) : [];
      var symMap;
      if (hasShammedSymbols) {
        symMap = {};
        for (var k = 0; k < syms.length; k++) {
          symMap["$" + syms[k]] = syms[k];
        }
      }
      for (var key in obj) {
        if (!has(obj, key)) {
          continue;
        }
        if (isArr && String(Number(key)) === key && key < obj.length) {
          continue;
        }
        if (typedLength !== null && String(Number(key)) === key && key < typedLength) {
          continue;
        }
        if (hasShammedSymbols && symMap["$" + key] instanceof Symbol) {
          continue;
        } else if ($test.call(/[^\w$]/, key)) {
          xs.push(inspect(key, obj) + ": " + inspect(obj[key], obj));
        } else {
          xs.push(key + ": " + inspect(obj[key], obj));
        }
      }
      if (typeof gOPS === "function") {
        for (var j = 0; j < syms.length; j++) {
          if (isEnumerable.call(obj, syms[j])) {
            xs.push("[" + inspect(syms[j]) + "]: " + inspect(obj[syms[j]], obj));
          }
        }
      }
      return xs;
    }
  }
});

// node_modules/side-channel-list/index.js
var require_side_channel_list = __commonJS({
  "node_modules/side-channel-list/index.js"(exports, module) {
    "use strict";
    var inspect = require_object_inspect();
    var $TypeError = require_type();
    var listGetNode = function(list, key, isDelete) {
      var prev = list;
      var curr;
      for (; (curr = prev.next) != null; prev = curr) {
        if (curr.key === key) {
          prev.next = curr.next;
          if (!isDelete) {
            curr.next = /** @type {NonNullable<typeof list.next>} */
            list.next;
            list.next = curr;
          }
          return curr;
        }
      }
    };
    var listGet = function(objects, key) {
      if (!objects) {
        return void 0;
      }
      var node = listGetNode(objects, key);
      return node && node.value;
    };
    var listSet = function(objects, key, value) {
      var node = listGetNode(objects, key);
      if (node) {
        node.value = value;
      } else {
        objects.next = /** @type {import('./list.d.ts').ListNode<typeof value, typeof key>} */
        {
          // eslint-disable-line no-param-reassign, no-extra-parens
          key,
          next: objects.next,
          value
        };
      }
    };
    var listHas = function(objects, key) {
      if (!objects) {
        return false;
      }
      return !!listGetNode(objects, key);
    };
    var listDelete = function(objects, key) {
      if (objects) {
        return listGetNode(objects, key, true);
      }
    };
    module.exports = function getSideChannelList() {
      var $o;
      var channel = {
        assert: function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        },
        "delete": function(key) {
          var deletedNode = listDelete($o, key);
          if (deletedNode && $o && !$o.next) {
            $o = void 0;
          }
          return !!deletedNode;
        },
        get: function(key) {
          return listGet($o, key);
        },
        has: function(key) {
          return listHas($o, key);
        },
        set: function(key, value) {
          if (!$o) {
            $o = {
              next: void 0
            };
          }
          listSet(
            /** @type {NonNullable<typeof $o>} */
            $o,
            key,
            value
          );
        }
      };
      return channel;
    };
  }
});

// node_modules/es-object-atoms/index.js
var require_es_object_atoms = __commonJS({
  "node_modules/es-object-atoms/index.js"(exports, module) {
    "use strict";
    module.exports = Object;
  }
});

// node_modules/es-errors/index.js
var require_es_errors = __commonJS({
  "node_modules/es-errors/index.js"(exports, module) {
    "use strict";
    module.exports = Error;
  }
});

// node_modules/es-errors/eval.js
var require_eval = __commonJS({
  "node_modules/es-errors/eval.js"(exports, module) {
    "use strict";
    module.exports = EvalError;
  }
});

// node_modules/es-errors/range.js
var require_range = __commonJS({
  "node_modules/es-errors/range.js"(exports, module) {
    "use strict";
    module.exports = RangeError;
  }
});

// node_modules/es-errors/ref.js
var require_ref = __commonJS({
  "node_modules/es-errors/ref.js"(exports, module) {
    "use strict";
    module.exports = ReferenceError;
  }
});

// node_modules/es-errors/syntax.js
var require_syntax = __commonJS({
  "node_modules/es-errors/syntax.js"(exports, module) {
    "use strict";
    module.exports = SyntaxError;
  }
});

// node_modules/es-errors/uri.js
var require_uri = __commonJS({
  "node_modules/es-errors/uri.js"(exports, module) {
    "use strict";
    module.exports = URIError;
  }
});

// node_modules/math-intrinsics/abs.js
var require_abs = __commonJS({
  "node_modules/math-intrinsics/abs.js"(exports, module) {
    "use strict";
    module.exports = Math.abs;
  }
});

// node_modules/math-intrinsics/floor.js
var require_floor = __commonJS({
  "node_modules/math-intrinsics/floor.js"(exports, module) {
    "use strict";
    module.exports = Math.floor;
  }
});

// node_modules/math-intrinsics/max.js
var require_max = __commonJS({
  "node_modules/math-intrinsics/max.js"(exports, module) {
    "use strict";
    module.exports = Math.max;
  }
});

// node_modules/math-intrinsics/min.js
var require_min = __commonJS({
  "node_modules/math-intrinsics/min.js"(exports, module) {
    "use strict";
    module.exports = Math.min;
  }
});

// node_modules/math-intrinsics/pow.js
var require_pow = __commonJS({
  "node_modules/math-intrinsics/pow.js"(exports, module) {
    "use strict";
    module.exports = Math.pow;
  }
});

// node_modules/math-intrinsics/round.js
var require_round = __commonJS({
  "node_modules/math-intrinsics/round.js"(exports, module) {
    "use strict";
    module.exports = Math.round;
  }
});

// node_modules/math-intrinsics/isNaN.js
var require_isNaN = __commonJS({
  "node_modules/math-intrinsics/isNaN.js"(exports, module) {
    "use strict";
    module.exports = Number.isNaN || function isNaN2(a) {
      return a !== a;
    };
  }
});

// node_modules/math-intrinsics/sign.js
var require_sign = __commonJS({
  "node_modules/math-intrinsics/sign.js"(exports, module) {
    "use strict";
    var $isNaN = require_isNaN();
    module.exports = function sign(number) {
      if ($isNaN(number) || number === 0) {
        return number;
      }
      return number < 0 ? -1 : 1;
    };
  }
});

// node_modules/gopd/gOPD.js
var require_gOPD = __commonJS({
  "node_modules/gopd/gOPD.js"(exports, module) {
    "use strict";
    module.exports = Object.getOwnPropertyDescriptor;
  }
});

// node_modules/gopd/index.js
var require_gopd = __commonJS({
  "node_modules/gopd/index.js"(exports, module) {
    "use strict";
    var $gOPD = require_gOPD();
    if ($gOPD) {
      try {
        $gOPD([], "length");
      } catch (e) {
        $gOPD = null;
      }
    }
    module.exports = $gOPD;
  }
});

// node_modules/es-define-property/index.js
var require_es_define_property = __commonJS({
  "node_modules/es-define-property/index.js"(exports, module) {
    "use strict";
    var $defineProperty = Object.defineProperty || false;
    if ($defineProperty) {
      try {
        $defineProperty({}, "a", { value: 1 });
      } catch (e) {
        $defineProperty = false;
      }
    }
    module.exports = $defineProperty;
  }
});

// node_modules/has-symbols/shams.js
var require_shams = __commonJS({
  "node_modules/has-symbols/shams.js"(exports, module) {
    "use strict";
    module.exports = function hasSymbols() {
      if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") {
        return false;
      }
      if (typeof Symbol.iterator === "symbol") {
        return true;
      }
      var obj = {};
      var sym = /* @__PURE__ */ Symbol("test");
      var symObj = Object(sym);
      if (typeof sym === "string") {
        return false;
      }
      if (Object.prototype.toString.call(sym) !== "[object Symbol]") {
        return false;
      }
      if (Object.prototype.toString.call(symObj) !== "[object Symbol]") {
        return false;
      }
      var symVal = 42;
      obj[sym] = symVal;
      for (var _ in obj) {
        return false;
      }
      if (typeof Object.keys === "function" && Object.keys(obj).length !== 0) {
        return false;
      }
      if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(obj).length !== 0) {
        return false;
      }
      var syms = Object.getOwnPropertySymbols(obj);
      if (syms.length !== 1 || syms[0] !== sym) {
        return false;
      }
      if (!Object.prototype.propertyIsEnumerable.call(obj, sym)) {
        return false;
      }
      if (typeof Object.getOwnPropertyDescriptor === "function") {
        var descriptor = (
          /** @type {PropertyDescriptor} */
          Object.getOwnPropertyDescriptor(obj, sym)
        );
        if (descriptor.value !== symVal || descriptor.enumerable !== true) {
          return false;
        }
      }
      return true;
    };
  }
});

// node_modules/has-symbols/index.js
var require_has_symbols = __commonJS({
  "node_modules/has-symbols/index.js"(exports, module) {
    "use strict";
    var origSymbol = typeof Symbol !== "undefined" && Symbol;
    var hasSymbolSham = require_shams();
    module.exports = function hasNativeSymbols() {
      if (typeof origSymbol !== "function") {
        return false;
      }
      if (typeof Symbol !== "function") {
        return false;
      }
      if (typeof origSymbol("foo") !== "symbol") {
        return false;
      }
      if (typeof /* @__PURE__ */ Symbol("bar") !== "symbol") {
        return false;
      }
      return hasSymbolSham();
    };
  }
});

// node_modules/get-proto/Reflect.getPrototypeOf.js
var require_Reflect_getPrototypeOf = __commonJS({
  "node_modules/get-proto/Reflect.getPrototypeOf.js"(exports, module) {
    "use strict";
    module.exports = typeof Reflect !== "undefined" && Reflect.getPrototypeOf || null;
  }
});

// node_modules/get-proto/Object.getPrototypeOf.js
var require_Object_getPrototypeOf = __commonJS({
  "node_modules/get-proto/Object.getPrototypeOf.js"(exports, module) {
    "use strict";
    var $Object = require_es_object_atoms();
    module.exports = $Object.getPrototypeOf || null;
  }
});

// node_modules/function-bind/implementation.js
var require_implementation = __commonJS({
  "node_modules/function-bind/implementation.js"(exports, module) {
    "use strict";
    var ERROR_MESSAGE = "Function.prototype.bind called on incompatible ";
    var toStr = Object.prototype.toString;
    var max = Math.max;
    var funcType = "[object Function]";
    var concatty = function concatty2(a, b) {
      var arr = [];
      for (var i = 0; i < a.length; i += 1) {
        arr[i] = a[i];
      }
      for (var j = 0; j < b.length; j += 1) {
        arr[j + a.length] = b[j];
      }
      return arr;
    };
    var slicy = function slicy2(arrLike, offset) {
      var arr = [];
      for (var i = offset || 0, j = 0; i < arrLike.length; i += 1, j += 1) {
        arr[j] = arrLike[i];
      }
      return arr;
    };
    var joiny = function(arr, joiner) {
      var str = "";
      for (var i = 0; i < arr.length; i += 1) {
        str += arr[i];
        if (i + 1 < arr.length) {
          str += joiner;
        }
      }
      return str;
    };
    module.exports = function bind(that) {
      var target = this;
      if (typeof target !== "function" || toStr.apply(target) !== funcType) {
        throw new TypeError(ERROR_MESSAGE + target);
      }
      var args = slicy(arguments, 1);
      var bound;
      var binder = function() {
        if (this instanceof bound) {
          var result = target.apply(
            this,
            concatty(args, arguments)
          );
          if (Object(result) === result) {
            return result;
          }
          return this;
        }
        return target.apply(
          that,
          concatty(args, arguments)
        );
      };
      var boundLength = max(0, target.length - args.length);
      var boundArgs = [];
      for (var i = 0; i < boundLength; i++) {
        boundArgs[i] = "$" + i;
      }
      bound = Function("binder", "return function (" + joiny(boundArgs, ",") + "){ return binder.apply(this,arguments); }")(binder);
      if (target.prototype) {
        var Empty = function Empty2() {
        };
        Empty.prototype = target.prototype;
        bound.prototype = new Empty();
        Empty.prototype = null;
      }
      return bound;
    };
  }
});

// node_modules/function-bind/index.js
var require_function_bind = __commonJS({
  "node_modules/function-bind/index.js"(exports, module) {
    "use strict";
    var implementation = require_implementation();
    module.exports = Function.prototype.bind || implementation;
  }
});

// node_modules/call-bind-apply-helpers/functionCall.js
var require_functionCall = __commonJS({
  "node_modules/call-bind-apply-helpers/functionCall.js"(exports, module) {
    "use strict";
    module.exports = Function.prototype.call;
  }
});

// node_modules/call-bind-apply-helpers/functionApply.js
var require_functionApply = __commonJS({
  "node_modules/call-bind-apply-helpers/functionApply.js"(exports, module) {
    "use strict";
    module.exports = Function.prototype.apply;
  }
});

// node_modules/call-bind-apply-helpers/reflectApply.js
var require_reflectApply = __commonJS({
  "node_modules/call-bind-apply-helpers/reflectApply.js"(exports, module) {
    "use strict";
    module.exports = typeof Reflect !== "undefined" && Reflect && Reflect.apply;
  }
});

// node_modules/call-bind-apply-helpers/actualApply.js
var require_actualApply = __commonJS({
  "node_modules/call-bind-apply-helpers/actualApply.js"(exports, module) {
    "use strict";
    var bind = require_function_bind();
    var $apply = require_functionApply();
    var $call = require_functionCall();
    var $reflectApply = require_reflectApply();
    module.exports = $reflectApply || bind.call($call, $apply);
  }
});

// node_modules/call-bind-apply-helpers/index.js
var require_call_bind_apply_helpers = __commonJS({
  "node_modules/call-bind-apply-helpers/index.js"(exports, module) {
    "use strict";
    var bind = require_function_bind();
    var $TypeError = require_type();
    var $call = require_functionCall();
    var $actualApply = require_actualApply();
    module.exports = function callBindBasic(args) {
      if (args.length < 1 || typeof args[0] !== "function") {
        throw new $TypeError("a function is required");
      }
      return $actualApply(bind, $call, args);
    };
  }
});

// node_modules/dunder-proto/get.js
var require_get = __commonJS({
  "node_modules/dunder-proto/get.js"(exports, module) {
    "use strict";
    var callBind = require_call_bind_apply_helpers();
    var gOPD = require_gopd();
    var hasProtoAccessor;
    try {
      hasProtoAccessor = /** @type {{ __proto__?: typeof Array.prototype }} */
      [].__proto__ === Array.prototype;
    } catch (e) {
      if (!e || typeof e !== "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") {
        throw e;
      }
    }
    var desc = !!hasProtoAccessor && gOPD && gOPD(
      Object.prototype,
      /** @type {keyof typeof Object.prototype} */
      "__proto__"
    );
    var $Object = Object;
    var $getPrototypeOf = $Object.getPrototypeOf;
    module.exports = desc && typeof desc.get === "function" ? callBind([desc.get]) : typeof $getPrototypeOf === "function" ? (
      /** @type {import('./get')} */
      function getDunder(value) {
        return $getPrototypeOf(value == null ? value : $Object(value));
      }
    ) : false;
  }
});

// node_modules/get-proto/index.js
var require_get_proto = __commonJS({
  "node_modules/get-proto/index.js"(exports, module) {
    "use strict";
    var reflectGetProto = require_Reflect_getPrototypeOf();
    var originalGetProto = require_Object_getPrototypeOf();
    var getDunderProto = require_get();
    module.exports = reflectGetProto ? function getProto(O) {
      return reflectGetProto(O);
    } : originalGetProto ? function getProto(O) {
      if (!O || typeof O !== "object" && typeof O !== "function") {
        throw new TypeError("getProto: not an object");
      }
      return originalGetProto(O);
    } : getDunderProto ? function getProto(O) {
      return getDunderProto(O);
    } : null;
  }
});

// node_modules/hasown/index.js
var require_hasown = __commonJS({
  "node_modules/hasown/index.js"(exports, module) {
    "use strict";
    var call = Function.prototype.call;
    var $hasOwn = Object.prototype.hasOwnProperty;
    var bind = require_function_bind();
    module.exports = bind.call(call, $hasOwn);
  }
});

// node_modules/get-intrinsic/index.js
var require_get_intrinsic = __commonJS({
  "node_modules/get-intrinsic/index.js"(exports, module) {
    "use strict";
    var undefined2;
    var $Object = require_es_object_atoms();
    var $Error = require_es_errors();
    var $EvalError = require_eval();
    var $RangeError = require_range();
    var $ReferenceError = require_ref();
    var $SyntaxError = require_syntax();
    var $TypeError = require_type();
    var $URIError = require_uri();
    var abs = require_abs();
    var floor = require_floor();
    var max = require_max();
    var min = require_min();
    var pow = require_pow();
    var round = require_round();
    var sign = require_sign();
    var $Function = Function;
    var getEvalledConstructor = function(expressionSyntax) {
      try {
        return $Function('"use strict"; return (' + expressionSyntax + ").constructor;")();
      } catch (e) {
      }
    };
    var $gOPD = require_gopd();
    var $defineProperty = require_es_define_property();
    var throwTypeError = function() {
      throw new $TypeError();
    };
    var ThrowTypeError = $gOPD ? (function() {
      try {
        arguments.callee;
        return throwTypeError;
      } catch (calleeThrows) {
        try {
          return $gOPD(arguments, "callee").get;
        } catch (gOPDthrows) {
          return throwTypeError;
        }
      }
    })() : throwTypeError;
    var hasSymbols = require_has_symbols()();
    var getProto = require_get_proto();
    var $ObjectGPO = require_Object_getPrototypeOf();
    var $ReflectGPO = require_Reflect_getPrototypeOf();
    var $apply = require_functionApply();
    var $call = require_functionCall();
    var needsEval = {};
    var TypedArray = typeof Uint8Array === "undefined" || !getProto ? undefined2 : getProto(Uint8Array);
    var INTRINSICS = {
      __proto__: null,
      "%AggregateError%": typeof AggregateError === "undefined" ? undefined2 : AggregateError,
      "%Array%": Array,
      "%ArrayBuffer%": typeof ArrayBuffer === "undefined" ? undefined2 : ArrayBuffer,
      "%ArrayIteratorPrototype%": hasSymbols && getProto ? getProto([][Symbol.iterator]()) : undefined2,
      "%AsyncFromSyncIteratorPrototype%": undefined2,
      "%AsyncFunction%": needsEval,
      "%AsyncGenerator%": needsEval,
      "%AsyncGeneratorFunction%": needsEval,
      "%AsyncIteratorPrototype%": needsEval,
      "%Atomics%": typeof Atomics === "undefined" ? undefined2 : Atomics,
      "%BigInt%": typeof BigInt === "undefined" ? undefined2 : BigInt,
      "%BigInt64Array%": typeof BigInt64Array === "undefined" ? undefined2 : BigInt64Array,
      "%BigUint64Array%": typeof BigUint64Array === "undefined" ? undefined2 : BigUint64Array,
      "%Boolean%": Boolean,
      "%DataView%": typeof DataView === "undefined" ? undefined2 : DataView,
      "%Date%": Date,
      "%decodeURI%": decodeURI,
      "%decodeURIComponent%": decodeURIComponent,
      "%encodeURI%": encodeURI,
      "%encodeURIComponent%": encodeURIComponent,
      "%Error%": $Error,
      "%eval%": eval,
      // eslint-disable-line no-eval
      "%EvalError%": $EvalError,
      "%Float16Array%": typeof Float16Array === "undefined" ? undefined2 : Float16Array,
      "%Float32Array%": typeof Float32Array === "undefined" ? undefined2 : Float32Array,
      "%Float64Array%": typeof Float64Array === "undefined" ? undefined2 : Float64Array,
      "%FinalizationRegistry%": typeof FinalizationRegistry === "undefined" ? undefined2 : FinalizationRegistry,
      "%Function%": $Function,
      "%GeneratorFunction%": needsEval,
      "%Int8Array%": typeof Int8Array === "undefined" ? undefined2 : Int8Array,
      "%Int16Array%": typeof Int16Array === "undefined" ? undefined2 : Int16Array,
      "%Int32Array%": typeof Int32Array === "undefined" ? undefined2 : Int32Array,
      "%isFinite%": isFinite,
      "%isNaN%": isNaN,
      "%IteratorPrototype%": hasSymbols && getProto ? getProto(getProto([][Symbol.iterator]())) : undefined2,
      "%JSON%": typeof JSON === "object" ? JSON : undefined2,
      "%Map%": typeof Map === "undefined" ? undefined2 : Map,
      "%MapIteratorPrototype%": typeof Map === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Map())[Symbol.iterator]()),
      "%Math%": Math,
      "%Number%": Number,
      "%Object%": $Object,
      "%Object.getOwnPropertyDescriptor%": $gOPD,
      "%parseFloat%": parseFloat,
      "%parseInt%": parseInt,
      "%Promise%": typeof Promise === "undefined" ? undefined2 : Promise,
      "%Proxy%": typeof Proxy === "undefined" ? undefined2 : Proxy,
      "%RangeError%": $RangeError,
      "%ReferenceError%": $ReferenceError,
      "%Reflect%": typeof Reflect === "undefined" ? undefined2 : Reflect,
      "%RegExp%": RegExp,
      "%Set%": typeof Set === "undefined" ? undefined2 : Set,
      "%SetIteratorPrototype%": typeof Set === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Set())[Symbol.iterator]()),
      "%SharedArrayBuffer%": typeof SharedArrayBuffer === "undefined" ? undefined2 : SharedArrayBuffer,
      "%String%": String,
      "%StringIteratorPrototype%": hasSymbols && getProto ? getProto(""[Symbol.iterator]()) : undefined2,
      "%Symbol%": hasSymbols ? Symbol : undefined2,
      "%SyntaxError%": $SyntaxError,
      "%ThrowTypeError%": ThrowTypeError,
      "%TypedArray%": TypedArray,
      "%TypeError%": $TypeError,
      "%Uint8Array%": typeof Uint8Array === "undefined" ? undefined2 : Uint8Array,
      "%Uint8ClampedArray%": typeof Uint8ClampedArray === "undefined" ? undefined2 : Uint8ClampedArray,
      "%Uint16Array%": typeof Uint16Array === "undefined" ? undefined2 : Uint16Array,
      "%Uint32Array%": typeof Uint32Array === "undefined" ? undefined2 : Uint32Array,
      "%URIError%": $URIError,
      "%WeakMap%": typeof WeakMap === "undefined" ? undefined2 : WeakMap,
      "%WeakRef%": typeof WeakRef === "undefined" ? undefined2 : WeakRef,
      "%WeakSet%": typeof WeakSet === "undefined" ? undefined2 : WeakSet,
      "%Function.prototype.call%": $call,
      "%Function.prototype.apply%": $apply,
      "%Object.defineProperty%": $defineProperty,
      "%Object.getPrototypeOf%": $ObjectGPO,
      "%Math.abs%": abs,
      "%Math.floor%": floor,
      "%Math.max%": max,
      "%Math.min%": min,
      "%Math.pow%": pow,
      "%Math.round%": round,
      "%Math.sign%": sign,
      "%Reflect.getPrototypeOf%": $ReflectGPO
    };
    if (getProto) {
      try {
        null.error;
      } catch (e) {
        errorProto = getProto(getProto(e));
        INTRINSICS["%Error.prototype%"] = errorProto;
      }
    }
    var errorProto;
    var doEval = function doEval2(name) {
      var value;
      if (name === "%AsyncFunction%") {
        value = getEvalledConstructor("async function () {}");
      } else if (name === "%GeneratorFunction%") {
        value = getEvalledConstructor("function* () {}");
      } else if (name === "%AsyncGeneratorFunction%") {
        value = getEvalledConstructor("async function* () {}");
      } else if (name === "%AsyncGenerator%") {
        var fn = doEval2("%AsyncGeneratorFunction%");
        if (fn) {
          value = fn.prototype;
        }
      } else if (name === "%AsyncIteratorPrototype%") {
        var gen = doEval2("%AsyncGenerator%");
        if (gen && getProto) {
          value = getProto(gen.prototype);
        }
      }
      INTRINSICS[name] = value;
      return value;
    };
    var LEGACY_ALIASES = {
      __proto__: null,
      "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
      "%ArrayPrototype%": ["Array", "prototype"],
      "%ArrayProto_entries%": ["Array", "prototype", "entries"],
      "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
      "%ArrayProto_keys%": ["Array", "prototype", "keys"],
      "%ArrayProto_values%": ["Array", "prototype", "values"],
      "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
      "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
      "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
      "%BooleanPrototype%": ["Boolean", "prototype"],
      "%DataViewPrototype%": ["DataView", "prototype"],
      "%DatePrototype%": ["Date", "prototype"],
      "%ErrorPrototype%": ["Error", "prototype"],
      "%EvalErrorPrototype%": ["EvalError", "prototype"],
      "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
      "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
      "%FunctionPrototype%": ["Function", "prototype"],
      "%Generator%": ["GeneratorFunction", "prototype"],
      "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
      "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
      "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
      "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
      "%JSONParse%": ["JSON", "parse"],
      "%JSONStringify%": ["JSON", "stringify"],
      "%MapPrototype%": ["Map", "prototype"],
      "%NumberPrototype%": ["Number", "prototype"],
      "%ObjectPrototype%": ["Object", "prototype"],
      "%ObjProto_toString%": ["Object", "prototype", "toString"],
      "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
      "%PromisePrototype%": ["Promise", "prototype"],
      "%PromiseProto_then%": ["Promise", "prototype", "then"],
      "%Promise_all%": ["Promise", "all"],
      "%Promise_reject%": ["Promise", "reject"],
      "%Promise_resolve%": ["Promise", "resolve"],
      "%RangeErrorPrototype%": ["RangeError", "prototype"],
      "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
      "%RegExpPrototype%": ["RegExp", "prototype"],
      "%SetPrototype%": ["Set", "prototype"],
      "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
      "%StringPrototype%": ["String", "prototype"],
      "%SymbolPrototype%": ["Symbol", "prototype"],
      "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
      "%TypedArrayPrototype%": ["TypedArray", "prototype"],
      "%TypeErrorPrototype%": ["TypeError", "prototype"],
      "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
      "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
      "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
      "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
      "%URIErrorPrototype%": ["URIError", "prototype"],
      "%WeakMapPrototype%": ["WeakMap", "prototype"],
      "%WeakSetPrototype%": ["WeakSet", "prototype"]
    };
    var bind = require_function_bind();
    var hasOwn = require_hasown();
    var $concat = bind.call($call, Array.prototype.concat);
    var $spliceApply = bind.call($apply, Array.prototype.splice);
    var $replace = bind.call($call, String.prototype.replace);
    var $strSlice = bind.call($call, String.prototype.slice);
    var $exec = bind.call($call, RegExp.prototype.exec);
    var rePropName = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g;
    var reEscapeChar = /\\(\\)?/g;
    var stringToPath = function stringToPath2(string) {
      var first = $strSlice(string, 0, 1);
      var last = $strSlice(string, -1);
      if (first === "%" && last !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected closing `%`");
      } else if (last === "%" && first !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected opening `%`");
      }
      var result = [];
      $replace(string, rePropName, function(match, number, quote, subString) {
        result[result.length] = quote ? $replace(subString, reEscapeChar, "$1") : number || match;
      });
      return result;
    };
    var getBaseIntrinsic = function getBaseIntrinsic2(name, allowMissing) {
      var intrinsicName = name;
      var alias;
      if (hasOwn(LEGACY_ALIASES, intrinsicName)) {
        alias = LEGACY_ALIASES[intrinsicName];
        intrinsicName = "%" + alias[0] + "%";
      }
      if (hasOwn(INTRINSICS, intrinsicName)) {
        var value = INTRINSICS[intrinsicName];
        if (value === needsEval) {
          value = doEval(intrinsicName);
        }
        if (typeof value === "undefined" && !allowMissing) {
          throw new $TypeError("intrinsic " + name + " exists, but is not available. Please file an issue!");
        }
        return {
          alias,
          name: intrinsicName,
          value
        };
      }
      throw new $SyntaxError("intrinsic " + name + " does not exist!");
    };
    module.exports = function GetIntrinsic(name, allowMissing) {
      if (typeof name !== "string" || name.length === 0) {
        throw new $TypeError("intrinsic name must be a non-empty string");
      }
      if (arguments.length > 1 && typeof allowMissing !== "boolean") {
        throw new $TypeError('"allowMissing" argument must be a boolean');
      }
      if ($exec(/^%?[^%]*%?$/, name) === null) {
        throw new $SyntaxError("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
      }
      var parts = stringToPath(name);
      var intrinsicBaseName = parts.length > 0 ? parts[0] : "";
      var intrinsic = getBaseIntrinsic("%" + intrinsicBaseName + "%", allowMissing);
      var intrinsicRealName = intrinsic.name;
      var value = intrinsic.value;
      var skipFurtherCaching = false;
      var alias = intrinsic.alias;
      if (alias) {
        intrinsicBaseName = alias[0];
        $spliceApply(parts, $concat([0, 1], alias));
      }
      for (var i = 1, isOwn = true; i < parts.length; i += 1) {
        var part = parts[i];
        var first = $strSlice(part, 0, 1);
        var last = $strSlice(part, -1);
        if ((first === '"' || first === "'" || first === "`" || (last === '"' || last === "'" || last === "`")) && first !== last) {
          throw new $SyntaxError("property names with quotes must have matching quotes");
        }
        if (part === "constructor" || !isOwn) {
          skipFurtherCaching = true;
        }
        intrinsicBaseName += "." + part;
        intrinsicRealName = "%" + intrinsicBaseName + "%";
        if (hasOwn(INTRINSICS, intrinsicRealName)) {
          value = INTRINSICS[intrinsicRealName];
        } else if (value != null) {
          if (!(part in value)) {
            if (!allowMissing) {
              throw new $TypeError("base intrinsic for " + name + " exists, but the property is not available.");
            }
            return void undefined2;
          }
          if ($gOPD && i + 1 >= parts.length) {
            var desc = $gOPD(value, part);
            isOwn = !!desc;
            if (isOwn && "get" in desc && !("originalValue" in desc.get)) {
              value = desc.get;
            } else {
              value = value[part];
            }
          } else {
            isOwn = hasOwn(value, part);
            value = value[part];
          }
          if (isOwn && !skipFurtherCaching) {
            INTRINSICS[intrinsicRealName] = value;
          }
        }
      }
      return value;
    };
  }
});

// node_modules/call-bound/index.js
var require_call_bound = __commonJS({
  "node_modules/call-bound/index.js"(exports, module) {
    "use strict";
    var GetIntrinsic = require_get_intrinsic();
    var callBindBasic = require_call_bind_apply_helpers();
    var $indexOf = callBindBasic([GetIntrinsic("%String.prototype.indexOf%")]);
    module.exports = function callBoundIntrinsic(name, allowMissing) {
      var intrinsic = (
        /** @type {(this: unknown, ...args: unknown[]) => unknown} */
        GetIntrinsic(name, !!allowMissing)
      );
      if (typeof intrinsic === "function" && $indexOf(name, ".prototype.") > -1) {
        return callBindBasic(
          /** @type {const} */
          [intrinsic]
        );
      }
      return intrinsic;
    };
  }
});

// node_modules/side-channel-map/index.js
var require_side_channel_map = __commonJS({
  "node_modules/side-channel-map/index.js"(exports, module) {
    "use strict";
    var GetIntrinsic = require_get_intrinsic();
    var callBound = require_call_bound();
    var inspect = require_object_inspect();
    var $TypeError = require_type();
    var $Map = GetIntrinsic("%Map%", true);
    var $mapGet = callBound("Map.prototype.get", true);
    var $mapSet = callBound("Map.prototype.set", true);
    var $mapHas = callBound("Map.prototype.has", true);
    var $mapDelete = callBound("Map.prototype.delete", true);
    var $mapSize = callBound("Map.prototype.size", true);
    module.exports = !!$Map && /** @type {Exclude<import('.'), false>} */
    function getSideChannelMap() {
      var $m;
      var channel = {
        assert: function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        },
        "delete": function(key) {
          if ($m) {
            var result = $mapDelete($m, key);
            if ($mapSize($m) === 0) {
              $m = void 0;
            }
            return result;
          }
          return false;
        },
        get: function(key) {
          if ($m) {
            return $mapGet($m, key);
          }
        },
        has: function(key) {
          if ($m) {
            return $mapHas($m, key);
          }
          return false;
        },
        set: function(key, value) {
          if (!$m) {
            $m = new $Map();
          }
          $mapSet($m, key, value);
        }
      };
      return channel;
    };
  }
});

// node_modules/side-channel-weakmap/index.js
var require_side_channel_weakmap = __commonJS({
  "node_modules/side-channel-weakmap/index.js"(exports, module) {
    "use strict";
    var GetIntrinsic = require_get_intrinsic();
    var callBound = require_call_bound();
    var inspect = require_object_inspect();
    var getSideChannelMap = require_side_channel_map();
    var $TypeError = require_type();
    var $WeakMap = GetIntrinsic("%WeakMap%", true);
    var $weakMapGet = callBound("WeakMap.prototype.get", true);
    var $weakMapSet = callBound("WeakMap.prototype.set", true);
    var $weakMapHas = callBound("WeakMap.prototype.has", true);
    var $weakMapDelete = callBound("WeakMap.prototype.delete", true);
    module.exports = $WeakMap ? (
      /** @type {Exclude<import('.'), false>} */
      function getSideChannelWeakMap() {
        var $wm;
        var $m;
        var channel = {
          assert: function(key) {
            if (!channel.has(key)) {
              throw new $TypeError("Side channel does not contain " + inspect(key));
            }
          },
          "delete": function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapDelete($wm, key);
              }
            } else if (getSideChannelMap) {
              if ($m) {
                return $m["delete"](key);
              }
            }
            return false;
          },
          get: function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapGet($wm, key);
              }
            }
            return $m && $m.get(key);
          },
          has: function(key) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if ($wm) {
                return $weakMapHas($wm, key);
              }
            }
            return !!$m && $m.has(key);
          },
          set: function(key, value) {
            if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
              if (!$wm) {
                $wm = new $WeakMap();
              }
              $weakMapSet($wm, key, value);
            } else if (getSideChannelMap) {
              if (!$m) {
                $m = getSideChannelMap();
              }
              $m.set(key, value);
            }
          }
        };
        return channel;
      }
    ) : getSideChannelMap;
  }
});

// node_modules/side-channel/index.js
var require_side_channel = __commonJS({
  "node_modules/side-channel/index.js"(exports, module) {
    "use strict";
    var $TypeError = require_type();
    var inspect = require_object_inspect();
    var getSideChannelList = require_side_channel_list();
    var getSideChannelMap = require_side_channel_map();
    var getSideChannelWeakMap = require_side_channel_weakmap();
    var makeChannel = getSideChannelWeakMap || getSideChannelMap || getSideChannelList;
    module.exports = function getSideChannel() {
      var $channelData;
      var channel = {
        assert: function(key) {
          if (!channel.has(key)) {
            var keyDesc = key && Object(key) === key ? "the given object key" : inspect(key);
            throw new $TypeError("Side channel does not contain " + keyDesc);
          }
        },
        "delete": function(key) {
          return !!$channelData && $channelData["delete"](key);
        },
        get: function(key) {
          return $channelData && $channelData.get(key);
        },
        has: function(key) {
          return !!$channelData && $channelData.has(key);
        },
        set: function(key, value) {
          if (!$channelData) {
            $channelData = makeChannel();
          }
          $channelData.set(key, value);
        }
      };
      return channel;
    };
  }
});

// node_modules/qs/lib/formats.js
var require_formats = __commonJS({
  "node_modules/qs/lib/formats.js"(exports, module) {
    "use strict";
    var replace = String.prototype.replace;
    var percentTwenties = /%20/g;
    var Format = {
      RFC1738: "RFC1738",
      RFC3986: "RFC3986",
      WHATWG: "WHATWG"
    };
    module.exports = {
      "default": Format.RFC3986,
      formatters: {
        RFC1738: function(value) {
          return replace.call(value, percentTwenties, "+");
        },
        RFC3986: function(value) {
          return String(value);
        },
        WHATWG: function(value) {
          return replace.call(value, percentTwenties, "+");
        }
      },
      RFC1738: Format.RFC1738,
      RFC3986: Format.RFC3986,
      WHATWG: Format.WHATWG
    };
  }
});

// node_modules/qs/lib/utils.js
var require_utils = __commonJS({
  "node_modules/qs/lib/utils.js"(exports, module) {
    "use strict";
    var formats = require_formats();
    var getSideChannel = require_side_channel();
    var defineProperty = require_es_define_property();
    var has = Object.prototype.hasOwnProperty;
    var isArray = Array.isArray;
    var objectToString = Object.prototype.toString;
    var overflowChannel = getSideChannel();
    var markOverflow = function markOverflow2(obj, maxIndex) {
      overflowChannel.set(obj, maxIndex);
      return obj;
    };
    var isOverflow = function isOverflow2(obj) {
      return overflowChannel.has(obj);
    };
    var getMaxIndex = function getMaxIndex2(obj) {
      return overflowChannel.get(obj);
    };
    var setMaxIndex = function setMaxIndex2(obj, maxIndex) {
      overflowChannel.set(obj, maxIndex);
    };
    var conflictChannel = getSideChannel();
    var markConflict = function markConflict2(obj, maxIndex) {
      conflictChannel.set(obj, maxIndex);
      return obj;
    };
    var isConflict = function isConflict2(obj) {
      return conflictChannel.has(obj);
    };
    var getConflictIndex = function getConflictIndex2(obj) {
      return conflictChannel.get(obj);
    };
    var namedOverflowChannel = getSideChannel();
    var markNamedOverflow = function markNamedOverflow2(obj) {
      namedOverflowChannel.set(obj, true);
    };
    var isIndexKey = function isIndexKey2(key) {
      var index = parseInt(key, 10);
      return String(index) === key && index >= 0;
    };
    var hexTable = (function() {
      var array = [];
      for (var i = 0; i < 256; ++i) {
        array[array.length] = "%" + ((i < 16 ? "0" : "") + i.toString(16)).toUpperCase();
      }
      return array;
    })();
    var arrayIndices = function arrayIndices2(arr) {
      var keys = Object.keys(arr);
      var indices = [];
      for (var i = 0; i < keys.length; ++i) {
        var index = parseInt(keys[i], 10);
        if (String(index) === keys[i] && index >= 0 && index < arr.length) {
          indices[indices.length] = index;
        }
      }
      return indices;
    };
    var compactQueue = function compactQueue2(queue) {
      while (queue.length > 1) {
        var item = queue.pop();
        var obj = item.obj[item.prop];
        if (isArray(obj)) {
          var compacted = [];
          var indices = arrayIndices(obj);
          for (var j = 0; j < indices.length; ++j) {
            if (typeof obj[indices[j]] !== "undefined") {
              compacted[compacted.length] = obj[indices[j]];
            }
          }
          item.obj[item.prop] = compacted;
        }
      }
    };
    var arrayToObject = function arrayToObject2(source, options) {
      var obj = options && options.plainObjects ? { __proto__: null } : {};
      var indices = arrayIndices(source);
      for (var i = 0; i < indices.length; ++i) {
        if (typeof source[indices[i]] !== "undefined") {
          obj[indices[i]] = source[indices[i]];
        }
      }
      return obj;
    };
    var setProperty = function setProperty2(obj, key, value) {
      if (key === "__proto__" && defineProperty) {
        defineProperty(obj, key, {
          configurable: true,
          enumerable: true,
          value,
          writable: true
        });
      } else {
        obj[key] = value;
      }
    };
    var maxNumericIndex = function maxNumericIndex2(obj, min) {
      var max = min;
      var keys = Object.keys(obj);
      for (var i = 0; i < keys.length; ++i) {
        var num = parseInt(keys[i], 10);
        if (String(num) === keys[i] && num > max) {
          max = num;
        }
      }
      return max;
    };
    var countElements = function countElements2(arr) {
      var count = 0;
      for (var i = 0; i < arr.length; ++i) {
        if (has.call(arr, i)) {
          count += 1;
        }
      }
      return count;
    };
    var limitedPair = function limitedPair2(first, second, options) {
      var pair = [first, second];
      if (options && typeof options.arrayLimit === "number" && pair.length > options.arrayLimit) {
        if (options.throwOnLimitExceeded) {
          throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
        }
        return markOverflow(arrayToObject(pair, options), 1);
      }
      return pair;
    };
    var isOpaqueObject = function isOpaqueObject2(value) {
      return !!value && typeof value === "object" && !isArray(value) && objectToString.call(value) !== "[object Object]";
    };
    var mergeIntoOverflow = function mergeIntoOverflow2(merge3, target, source, options, merging) {
      var keys = Object.keys(source);
      for (var i = 0; i < keys.length; i++) {
        var key = keys[i];
        var item = source[key];
        if (has.call(target, key)) {
          var targetItem = target[key];
          if (targetItem && typeof targetItem === "object" && item && typeof item === "object") {
            setProperty(target, key, merge3(targetItem, item, options, merging));
          } else {
            var next = getMaxIndex(target) + 1;
            target[next] = item;
            setMaxIndex(target, next);
          }
        } else {
          setProperty(target, key, item);
          if (!isIndexKey(key)) {
            markNamedOverflow(target);
          } else if (parseInt(key, 10) > getMaxIndex(target)) {
            setMaxIndex(target, parseInt(key, 10));
          }
        }
      }
      return target;
    };
    var arrayLikeOverflowTarget = function arrayLikeOverflowTarget2(target, source, options) {
      if (!isArray(source)) {
        if (!isOverflow(source) || isConflict(target)) {
          return void 0;
        }
        if (isArray(target)) {
          return markOverflow(arrayToObject(target, options), target.length - 1);
        }
      }
      return isOverflow(target) && !namedOverflowChannel.has(target) ? target : void 0;
    };
    var mergeOnce = function mergeOnce2(merge3, target, source, options, merging) {
      var inProgress = merging.get(target) || [];
      for (var i = 0; i < inProgress.length; i++) {
        if (inProgress[i] === source) {
          return target;
        }
      }
      inProgress[inProgress.length] = source;
      merging.set(target, inProgress);
      var merged = merge3(target, source, options, merging, true);
      inProgress.length -= 1;
      return merged;
    };
    var merge2 = function merge3(target, source, options, merging, entered) {
      if (typeof source === "undefined") {
        return target;
      }
      if (source === null || typeof source !== "object" && typeof source !== "function" || isOpaqueObject(source)) {
        if (isArray(target)) {
          var nextIndex = target.length;
          if (options && typeof options.arrayLimit === "number" && target.length >= options.arrayLimit && countElements(target) >= options.arrayLimit) {
            if (options.throwOnLimitExceeded) {
              throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
            }
            return markOverflow(arrayToObject(target.concat(source), options), nextIndex);
          }
          target[nextIndex] = source;
        } else if (target && typeof target === "object" && !isOpaqueObject(target)) {
          if (isOverflow(target)) {
            var newIndex = getMaxIndex(target) + 1;
            target[newIndex] = source;
            setMaxIndex(target, newIndex);
          } else if (options && options.strictMerge && isConflict(target)) {
            var nextConflict = getConflictIndex(target) + 1;
            if (options.throwOnLimitExceeded && typeof options.arrayLimit === "number" && nextConflict >= options.arrayLimit) {
              throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
            }
            target[nextConflict] = source;
            markConflict(target, nextConflict);
          } else if (options && options.strictMerge) {
            var conflict = limitedPair(target, source, options);
            return isArray(conflict) ? markConflict(conflict, 1) : conflict;
          } else if (isOpaqueObject(source)) {
            return limitedPair(target, source, options);
          } else if (source !== null && source !== "" && (options && (options.plainObjects || options.allowPrototypes) || !has.call(Object.prototype, source))) {
            target[source] = true;
          }
        } else {
          return limitedPair(target, source, options);
        }
        return target;
      }
      if (!target || typeof target !== "object" || isOpaqueObject(target)) {
        if (isOverflow(source)) {
          var shift = has.call(source, 0) ? 1 : 0;
          var sourceKeys = Object.keys(source);
          var result = options && options.plainObjects ? { __proto__: null, 0: target } : { 0: target };
          for (var m = 0; m < sourceKeys.length; m++) {
            var oldKey = parseInt(sourceKeys[m], 10);
            result[oldKey + shift] = source[sourceKeys[m]];
          }
          return markOverflow(result, getMaxIndex(source) + shift);
        }
        var combined = [target].concat(source);
        if (options && typeof options.arrayLimit === "number" && countElements(combined) > options.arrayLimit) {
          if (options.throwOnLimitExceeded) {
            throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
          }
          return markOverflow(arrayToObject(combined, options), combined.length - 1);
        }
        if (options && options.strictMerge && !isArray(source)) {
          markConflict(combined, combined.length - 1);
        }
        return combined;
      }
      if (merging && !entered) {
        return mergeOnce(merge3, target, source, options, merging);
      }
      var overflowTarget = arrayLikeOverflowTarget(target, source, options);
      if (overflowTarget) {
        return mergeIntoOverflow(merge3, overflowTarget, source, options, merging);
      }
      var mergeTarget = isArray(target) && !isArray(source) ? arrayToObject(target, options) : target;
      if (mergeTarget !== target && isConflict(target)) {
        markConflict(mergeTarget, target.length - 1);
      }
      if (isArray(target) && isArray(source)) {
        Object.keys(source).forEach(function(i) {
          var item = source[i];
          if (has.call(target, i)) {
            var targetItem = target[i];
            if (targetItem && typeof targetItem === "object" && item && typeof item === "object") {
              target[i] = merge3(targetItem, item, options, merging);
            } else {
              target[target.length] = item;
            }
          } else {
            target[i] = item;
          }
        });
        if (options && typeof options.arrayLimit === "number" && target.length > options.arrayLimit && countElements(target) > options.arrayLimit) {
          if (options.throwOnLimitExceeded) {
            throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
          }
          return markOverflow(arrayToObject(target, options), target.length - 1);
        }
        return target;
      }
      return Object.keys(source).reduce(function(acc, key) {
        var value = source[key];
        if (has.call(acc, key)) {
          setProperty(acc, key, merge3(acc[key], value, options, merging));
        } else {
          setProperty(acc, key, value);
        }
        if (isOverflow(source) && !isOverflow(acc)) {
          markOverflow(acc, maxNumericIndex(acc, getMaxIndex(source)));
        }
        if (isOverflow(acc)) {
          markNamedOverflow(acc);
          if (isIndexKey(key) && parseInt(key, 10) > getMaxIndex(acc)) {
            setMaxIndex(acc, parseInt(key, 10));
          }
        }
        if (isConflict(acc)) {
          var conflictKey = parseInt(key, 10);
          if (String(conflictKey) === key && conflictKey > getConflictIndex(acc)) {
            markConflict(acc, conflictKey);
          }
        }
        return acc;
      }, mergeTarget);
    };
    var assign = function assignSingleSource(target, source) {
      return Object.keys(source).reduce(function(acc, key) {
        setProperty(acc, key, source[key]);
        return acc;
      }, target);
    };
    var decode = function(str, defaultDecoder, charset) {
      if (typeof str === "string" && str.indexOf("%") === -1) {
        return str.indexOf("+") === -1 ? str : str.replace(/\+/g, " ");
      }
      var strWithoutPlus = str.replace(/\+/g, " ");
      if (charset === "iso-8859-1") {
        return strWithoutPlus.replace(/%[0-9a-f]{2}/gi, unescape);
      }
      try {
        return decodeURIComponent(strWithoutPlus);
      } catch (e) {
        return strWithoutPlus;
      }
    };
    var hasToPrimitive = typeof Symbol === "function" && typeof Symbol.toPrimitive === "symbol";
    var arrayJoin = Array.prototype.join;
    var arrayToString = Array.prototype.toString;
    var toCoercible = function toCoercible2(value, joining) {
      if (typeof value === "symbol") {
        return Symbol.prototype.toString.call(value);
      }
      if (!value || typeof value !== "object" && typeof value !== "function") {
        return value;
      }
      if (hasToPrimitive && value[Symbol.toPrimitive] != null) {
        return value;
      }
      if (isArray(value) && value.toString === arrayToString && value.join === arrayJoin) {
        var ancestors = joining || getSideChannel();
        if (ancestors.has(value)) {
          return "";
        }
        ancestors.set(value, true);
        var copy;
        for (var i = 0; i < value.length; i += 1) {
          var item = value[i];
          var coerced = toCoercible2(item, ancestors);
          if (!copy && coerced !== item) {
            copy = [];
            for (var j = 0; j < i; j += 1) {
              copy[j] = value[j];
            }
          }
          if (copy) {
            copy[i] = coerced;
          }
        }
        ancestors["delete"](value);
        return copy || value;
      }
      if (typeof value.toString === "function") {
        return value;
      }
      var valueOf = value.valueOf;
      if (typeof valueOf === "function") {
        var primitive = valueOf.call(value);
        if (!primitive || typeof primitive !== "object" && typeof primitive !== "function") {
          return String(primitive);
        }
      }
      return objectToString.call(value);
    };
    var limit = 1024;
    var reservedChar = /[^\w.-]/;
    var isUnreserved = function isUnreserved2(c) {
      return c >= 97 && c <= 122 || c >= 65 && c <= 90 || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 95;
    };
    var encode = function encode2(str, defaultEncoder, charset, kind, format) {
      if (str.length === 0 && (typeof str === "string" || isArray(str))) {
        return str;
      }
      var string = str;
      if (typeof str === "symbol") {
        string = Symbol.prototype.toString.call(str);
      } else if (typeof str !== "string") {
        string = String(toCoercible(str));
      }
      if (charset === "iso-8859-1") {
        return escape(string).replace(/%u(D[89AB][0-9A-F]{2})%u(D[C-F][0-9A-F]{2})|%u([0-9A-F]{4})/gi, function($0, high, low, unit) {
          var codePoint;
          if (high) {
            codePoint = 65536 + (parseInt(high, 16) - 55296 << 10) + (parseInt(low, 16) - 56320);
          } else {
            codePoint = parseInt(unit, 16);
            if (codePoint >= 55296 && codePoint <= 57343) {
              codePoint = 65533;
            }
          }
          return "%26%23" + codePoint + "%3B";
        }).replace(/\+/g, "%2B");
      }
      var start = 0;
      if (string.length > 16) {
        start = string.search(reservedChar);
        if (start === -1) {
          start = string.length;
        }
      } else {
        while (start < string.length && isUnreserved(string.charCodeAt(start))) {
          start += 1;
        }
      }
      if (start === string.length) {
        return string;
      }
      var out = string.slice(0, start);
      for (var j = start; j < string.length; j += limit) {
        var segment = string.slice(j, j + limit);
        if (j + limit < string.length) {
          var last = segment.charCodeAt(segment.length - 1);
          if (last >= 55296 && last <= 56319) {
            segment = segment.slice(0, -1);
            j -= 1;
          }
        }
        var arr = string.length >= limit ? [] : null;
        for (var i = 0; i < segment.length; ++i) {
          var c = segment.charCodeAt(i);
          var piece;
          if (c === 45 || c === 46 || c === 95 || c === 126 && format !== formats.WHATWG || c >= 48 && c <= 57 || c >= 65 && c <= 90 || c >= 97 && c <= 122 || format === formats.RFC1738 && (c === 40 || c === 41) || format === formats.WHATWG && c === 42) {
            piece = segment.charAt(i);
          } else if (c < 128) {
            piece = hexTable[c];
          } else if (c < 2048) {
            piece = hexTable[192 | c >> 6] + hexTable[128 | c & 63];
          } else if (c < 55296 || c >= 57344) {
            piece = hexTable[224 | c >> 12] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63];
          } else {
            var next = segment.charCodeAt(i + 1);
            if (c <= 56319 && next >= 56320 && next <= 57343) {
              i += 1;
              c = 65536 + ((c & 1023) << 10 | next & 1023);
              piece = hexTable[240 | c >> 18] + hexTable[128 | c >> 12 & 63] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63];
            } else {
              piece = "%EF%BF%BD";
            }
          }
          if (arr) {
            arr[arr.length] = piece;
          } else {
            out += piece;
          }
        }
        if (arr) {
          out += arr.join("");
        }
      }
      return out;
    };
    var compact = function compact2(value) {
      var queue = [{ obj: { o: value }, prop: "o" }];
      var refs = getSideChannel();
      for (var i = 0; i < queue.length; ++i) {
        var item = queue[i];
        var obj = item.obj[item.prop];
        var keys = Object.keys(obj);
        for (var j = 0; j < keys.length; ++j) {
          var key = keys[j];
          var val = obj[key];
          if (typeof val === "object" && val !== null && !refs.has(val)) {
            queue[queue.length] = { obj, prop: key };
            refs.set(val, true);
          }
        }
      }
      compactQueue(queue);
      return value;
    };
    var isRegExp = function isRegExp2(obj) {
      return Object.prototype.toString.call(obj) === "[object RegExp]";
    };
    var isBuffer = function isBuffer2(obj) {
      if (!obj || typeof obj !== "object") {
        return false;
      }
      return !!(obj.constructor && typeof obj.constructor.isBuffer === "function" && obj.constructor.isBuffer(obj));
    };
    var isPrimitive = function isPrimitive2(value) {
      return value === null || typeof value !== "object" && typeof value !== "function";
    };
    var appendOverflow = function appendOverflow2(target, offset, source) {
      var keys = Object.keys(source);
      for (var i = 0; i < keys.length; ++i) {
        target[offset + parseInt(keys[i], 10)] = source[keys[i]];
      }
      return markOverflow(target, offset + getMaxIndex(source));
    };
    var combine = function combine2(a, b, arrayLimit, plainObjects, throwOnLimitExceeded) {
      if (isOverflow(a)) {
        if (throwOnLimitExceeded) {
          throw new RangeError("Array limit exceeded. Only " + arrayLimit + " element" + (arrayLimit === 1 ? "" : "s") + " allowed in an array.");
        }
        if (isOverflow(b)) {
          return appendOverflow(a, getMaxIndex(a) + 1, b);
        }
        var bValues = isArray(b) ? b : [b];
        var newIndex = getMaxIndex(a);
        for (var i = 0; i < bValues.length; ++i) {
          newIndex += 1;
          a[newIndex] = bValues[i];
        }
        setMaxIndex(a, newIndex);
        return a;
      }
      if (isOverflow(b)) {
        var head = [].concat(a);
        return appendOverflow(arrayToObject(head, { plainObjects }), head.length, b);
      }
      var result = isPrimitive(a) && isPrimitive(b) ? [a, b] : [].concat(a, b);
      if (result.length > arrayLimit) {
        if (throwOnLimitExceeded) {
          throw new RangeError("Array limit exceeded. Only " + arrayLimit + " element" + (arrayLimit === 1 ? "" : "s") + " allowed in an array.");
        }
        return markOverflow(arrayToObject(result, { plainObjects }), result.length - 1);
      }
      return result;
    };
    var maybeMap = function maybeMap2(val, fn) {
      if (isArray(val)) {
        var mapped = [];
        for (var i = 0; i < val.length; i += 1) {
          mapped[mapped.length] = fn(val[i]);
        }
        return mapped;
      }
      return fn(val);
    };
    module.exports = {
      arrayToObject,
      assign,
      combine,
      compact,
      decode,
      encode,
      isBuffer,
      isOverflow,
      isPrimitive,
      isRegExp,
      markOverflow,
      maybeMap,
      merge: merge2,
      setProperty,
      toCoercible
    };
  }
});

// node_modules/qs/lib/stringify.js
var require_stringify = __commonJS({
  "node_modules/qs/lib/stringify.js"(exports, module) {
    "use strict";
    var getSideChannel = require_side_channel();
    var utils = require_utils();
    var formats = require_formats();
    var has = Object.prototype.hasOwnProperty;
    var arrayPrefixGenerators = {
      brackets: function brackets(prefix) {
        return prefix + "[]";
      },
      comma: "comma",
      indices: function indices(prefix, key) {
        return prefix + "[" + key + "]";
      },
      repeat: function repeat(prefix) {
        return prefix;
      }
    };
    var isArray = Array.isArray;
    var push = Array.prototype.push;
    var pushToArray = function(arr, valueOrArray) {
      push.apply(arr, isArray(valueOrArray) ? valueOrArray : [valueOrArray]);
    };
    var toISO = Date.prototype.toISOString;
    var arrayJoin = Array.prototype.join;
    var arrayToString = Array.prototype.toString;
    var serializeJoinedDates = function serializeJoinedDates2(value, serializeDate, ancestors) {
      if (value instanceof Date) {
        return serializeDate(value);
      }
      if (!isArray(value) || value.toString !== arrayToString || value.join !== arrayJoin) {
        return value;
      }
      var joining = ancestors || getSideChannel();
      if (joining.has(value)) {
        return "";
      }
      joining.set(value, true);
      var copy;
      for (var i = 0; i < value.length; i += 1) {
        var serialized = serializeJoinedDates2(value[i], serializeDate, joining);
        if (!copy && serialized !== value[i]) {
          copy = [];
          for (var j = 0; j < i; j += 1) {
            copy[j] = value[j];
          }
        }
        if (copy) {
          copy[i] = serialized;
        }
      }
      joining["delete"](value);
      return copy || value;
    };
    var defaultFormat = formats["default"];
    var defaults = {
      addQueryPrefix: false,
      allowDots: false,
      allowEmptyArrays: false,
      arrayFormat: "indices",
      charset: "utf-8",
      charsetSentinel: false,
      commaRoundTrip: false,
      delimiter: "&",
      depth: Infinity,
      encode: true,
      encodeDotInKeys: false,
      encoder: utils.encode,
      encodeValuesOnly: false,
      filter: void 0,
      format: defaultFormat,
      formatter: formats.formatters[defaultFormat],
      // deprecated
      indices: false,
      serializeDate: function serializeDate(date) {
        return toISO.call(date);
      },
      skipNulls: false,
      strictNullHandling: false
    };
    var isNonNullishPrimitive = function isNonNullishPrimitive2(v) {
      return typeof v === "string" || typeof v === "number" || typeof v === "boolean" || typeof v === "symbol" || typeof v === "bigint";
    };
    var cannotCycle = function cannotCycle2(value, filter) {
      return typeof filter !== "function" && (!value || typeof value !== "object" && typeof value !== "function");
    };
    var encodeKeysOnly = function encodeKeysOnly2(encoder, encodedValue) {
      return function(str, defaultEncoder, charset, type, format) {
        return type === "value" && str === encodedValue ? str : encoder(str, defaultEncoder, charset, type, format);
      };
    };
    var stringify = function stringify2(object, prefix, generateArrayPrefix, commaRoundTrip, allowEmptyArrays, strictNullHandling, skipNulls, encodeDotInKeys, encoder, filter, sort, allowDots, serializeDate, format, formatter, encodeValuesOnly, charset, sideChannel, depth, currentDepth) {
      var obj = object;
      if (currentDepth > depth) {
        throw new RangeError("Input depth exceeded depth option of " + depth);
      }
      var ancestor = cannotCycle(object, filter) ? void 0 : sideChannel.get(object);
      var step = 0;
      if (ancestor && ancestor.depth > 0) {
        step = currentDepth - ancestor.depth;
        if (ancestor.step === step) {
          throw new RangeError("Cyclic object value");
        }
      }
      obj = typeof filter === "function" ? filter(prefix, obj) : obj;
      if (obj instanceof Date) {
        obj = serializeDate(obj);
      } else if (generateArrayPrefix === "comma" && isArray(obj)) {
        obj = utils.maybeMap(obj, function(value2) {
          return serializeJoinedDates(value2, serializeDate);
        });
      }
      if (obj === null) {
        if (strictNullHandling) {
          return formatter(encoder && !encodeValuesOnly ? encoder(prefix, defaults.encoder, charset, "key", format) : prefix);
        }
        obj = "";
      }
      if (isNonNullishPrimitive(obj) || utils.isBuffer(obj)) {
        if (encoder) {
          var keyValue = encodeValuesOnly ? prefix : encoder(prefix, defaults.encoder, charset, "key", format);
          return [formatter(keyValue) + "=" + formatter(encoder(obj, defaults.encoder, charset, "value", format))];
        }
        return [formatter(prefix) + "=" + formatter(String(obj))];
      }
      var values = [];
      if (typeof obj === "undefined") {
        return values;
      }
      var objKeys;
      if (generateArrayPrefix === "comma" && isArray(obj)) {
        if (encoder) {
          obj = utils.maybeMap(obj, function(v) {
            return v == null ? v : encoder(v, defaults.encoder, charset, "value", format);
          });
        }
        objKeys = [{ value: obj.length > 0 ? obj.length === 1 && obj[0] == null ? null : utils.toCoercible(obj).join(",") : void 0 }];
      } else if (isArray(filter)) {
        objKeys = filter;
      } else {
        var keys = Object.keys(obj);
        objKeys = sort ? keys.sort(sort) : keys;
      }
      var encodedPrefix = String(prefix);
      var adjustedPrefix = commaRoundTrip && isArray(obj) && obj.length === 1 ? encodedPrefix + "[]" : encodedPrefix;
      if (allowEmptyArrays && isArray(obj) && obj.length === 0 && Object.keys(obj).length === 0) {
        return formatter(encoder && !encodeValuesOnly ? encoder(adjustedPrefix, defaults.encoder, charset, "key", format) : adjustedPrefix) + "[]";
      }
      sideChannel.set(object, { depth: currentDepth, step });
      for (var j = 0; j < objKeys.length; ++j) {
        var key = objKeys[j];
        var value = typeof key === "object" && key && typeof key.value !== "undefined" ? key.value : obj[key];
        if (key == null || skipNulls && value === null) {
          continue;
        }
        var encodedKey = allowDots && encodeDotInKeys ? String(key).replace(/\./g, "%2E") : String(key);
        var keyPrefix = isArray(obj) ? typeof generateArrayPrefix === "function" ? generateArrayPrefix(adjustedPrefix, encodedKey) : adjustedPrefix : adjustedPrefix + (allowDots ? "." + encodedKey : "[" + encodedKey + "]");
        pushToArray(values, stringify2(
          value,
          keyPrefix,
          generateArrayPrefix,
          commaRoundTrip,
          allowEmptyArrays,
          strictNullHandling,
          skipNulls,
          encodeDotInKeys,
          generateArrayPrefix === "comma" && encoder && isArray(obj) ? !encodeValuesOnly && encodeKeysOnly(encoder, value) || null : encoder,
          filter,
          sort,
          allowDots,
          serializeDate,
          format,
          formatter,
          encodeValuesOnly,
          charset,
          sideChannel,
          depth,
          currentDepth + 1
        ));
      }
      if (ancestor) {
        sideChannel.set(object, ancestor);
      } else {
        sideChannel["delete"](object);
      }
      return values;
    };
    var normalizeStringifyOptions = function normalizeStringifyOptions2(opts) {
      if (!opts) {
        return defaults;
      }
      if (typeof opts.allowEmptyArrays !== "undefined" && typeof opts.allowEmptyArrays !== "boolean") {
        throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
      }
      if (typeof opts.encodeDotInKeys !== "undefined" && typeof opts.encodeDotInKeys !== "boolean") {
        throw new TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
      }
      if (opts.encoder !== null && typeof opts.encoder !== "undefined" && typeof opts.encoder !== "function") {
        throw new TypeError("Encoder has to be a function.");
      }
      var charset = opts.charset || defaults.charset;
      if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
        throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      }
      var format = formats["default"];
      if (typeof opts.format !== "undefined") {
        if (!has.call(formats.formatters, opts.format)) {
          throw new TypeError("Unknown format option provided.");
        }
        format = opts.format;
      }
      var formatter = formats.formatters[format];
      var filter = defaults.filter;
      if (typeof opts.filter === "function" || isArray(opts.filter)) {
        filter = opts.filter;
      }
      var arrayFormat;
      if (has.call(arrayPrefixGenerators, opts.arrayFormat)) {
        arrayFormat = opts.arrayFormat;
      } else if ("indices" in opts) {
        arrayFormat = opts.indices ? "indices" : "repeat";
      } else {
        arrayFormat = defaults.arrayFormat;
      }
      if (typeof opts.commaRoundTrip !== "undefined" && typeof opts.commaRoundTrip !== "boolean") {
        throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
      }
      var allowDots = typeof opts.allowDots === "undefined" ? opts.encodeDotInKeys === true ? true : defaults.allowDots : !!opts.allowDots;
      return {
        addQueryPrefix: typeof opts.addQueryPrefix === "boolean" ? opts.addQueryPrefix : defaults.addQueryPrefix,
        allowDots,
        allowEmptyArrays: typeof opts.allowEmptyArrays === "boolean" ? !!opts.allowEmptyArrays : defaults.allowEmptyArrays,
        arrayFormat,
        charset,
        charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
        commaRoundTrip: !!opts.commaRoundTrip,
        delimiter: typeof opts.delimiter === "undefined" ? defaults.delimiter : opts.delimiter,
        depth: typeof opts.depth === "number" ? opts.depth : defaults.depth,
        encode: typeof opts.encode === "boolean" ? opts.encode : defaults.encode,
        encodeDotInKeys: typeof opts.encodeDotInKeys === "boolean" ? opts.encodeDotInKeys : defaults.encodeDotInKeys,
        encoder: typeof opts.encoder === "function" ? opts.encoder : defaults.encoder,
        encodeValuesOnly: typeof opts.encodeValuesOnly === "boolean" ? opts.encodeValuesOnly : defaults.encodeValuesOnly,
        filter,
        format,
        formatter,
        serializeDate: typeof opts.serializeDate === "function" ? opts.serializeDate : defaults.serializeDate,
        skipNulls: typeof opts.skipNulls === "boolean" ? opts.skipNulls : defaults.skipNulls,
        sort: typeof opts.sort === "function" ? opts.sort : null,
        strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults.strictNullHandling
      };
    };
    module.exports = function(object, opts) {
      var obj = object;
      var options = normalizeStringifyOptions(opts);
      var objKeys;
      var filter;
      if (typeof options.filter === "function") {
        filter = options.filter;
        obj = filter("", obj);
      } else if (isArray(options.filter)) {
        filter = options.filter.slice();
        objKeys = filter;
      }
      var keys = [];
      if (typeof obj !== "object" || obj === null) {
        return "";
      }
      var generateArrayPrefix = arrayPrefixGenerators[options.arrayFormat];
      var commaRoundTrip = generateArrayPrefix === "comma" && options.commaRoundTrip;
      if (!objKeys) {
        objKeys = Object.keys(obj);
      }
      if (options.sort) {
        objKeys.sort(options.sort);
      }
      var sideChannel = getSideChannel();
      for (var i = 0; i < objKeys.length; ++i) {
        var key = objKeys[i];
        if (typeof key === "undefined" || key === null) {
          continue;
        }
        var value = obj[key];
        if (options.skipNulls && value === null) {
          continue;
        }
        var encodedKey = options.encodeDotInKeys ? String(key).replace(/\./g, "%2E") : String(key);
        pushToArray(keys, stringify(
          value,
          encodedKey,
          generateArrayPrefix,
          commaRoundTrip,
          options.allowEmptyArrays,
          options.strictNullHandling,
          options.skipNulls,
          options.encodeDotInKeys,
          options.encode ? options.encoder : null,
          filter,
          options.sort,
          options.allowDots,
          options.serializeDate,
          options.format,
          options.formatter,
          options.encodeValuesOnly,
          options.charset,
          sideChannel,
          options.depth,
          0
        ));
      }
      var joined = keys.join(options.delimiter);
      var prefix = options.addQueryPrefix === true ? "?" : "";
      if (options.charsetSentinel) {
        if (options.charset === "iso-8859-1") {
          prefix += "utf8=%26%2310003%3B" + options.delimiter;
        } else {
          prefix += "utf8=%E2%9C%93" + options.delimiter;
        }
      }
      return joined.length > 0 ? prefix + joined : "";
    };
  }
});

// node_modules/qs/lib/parse.js
var require_parse = __commonJS({
  "node_modules/qs/lib/parse.js"(exports, module) {
    "use strict";
    var getSideChannel = require_side_channel();
    var utils = require_utils();
    var has = Object.prototype.hasOwnProperty;
    var isArray = Array.isArray;
    var getPrototypeOf = Object.getPrototypeOf;
    var fromCharCode = String.fromCharCode;
    var isPlainContainer = function isPlainContainer2(value) {
      if (!value || typeof value !== "object") {
        return false;
      }
      if (isArray(value)) {
        return true;
      }
      var proto = getPrototypeOf(value);
      return proto === Object.prototype || proto === null;
    };
    var emptyCopyOf = function emptyCopyOf2(value, options) {
      if (isArray(value)) {
        var arr = [];
        arr.length = value.length;
        return arr;
      }
      return options.plainObjects || getPrototypeOf(value) === null ? { __proto__: null } : {};
    };
    var copyInput = function copyInput2(input, options) {
      var copies = getSideChannel();
      var result = {};
      var queue = [{ source: input, target: result }];
      for (var i = 0; i < queue.length; ++i) {
        var source = queue[i].source;
        var target = queue[i].target;
        var keys = Object.keys(source);
        for (var j = 0; j < keys.length; ++j) {
          var value = source[keys[j]];
          if (isPlainContainer(value)) {
            if (!copies.has(value)) {
              var copy = emptyCopyOf(value, options);
              copies.set(value, copy);
              queue[queue.length] = { source: value, target: copy };
            }
            utils.setProperty(target, keys[j], copies.get(value));
          } else {
            utils.setProperty(target, keys[j], value);
          }
        }
      }
      return result;
    };
    var defaults = {
      allowDots: false,
      allowEmptyArrays: false,
      allowPrototypes: false,
      allowSparse: false,
      arrayLimit: 20,
      charset: "utf-8",
      charsetSentinel: false,
      comma: false,
      decodeDotInKeys: false,
      decoder: utils.decode,
      delimiter: "&",
      depth: 5,
      duplicates: "combine",
      ignoreQueryPrefix: false,
      interpretNumericEntities: false,
      parameterLimit: 1e3,
      parseArrays: true,
      plainObjects: false,
      strictDepth: false,
      strictMerge: true,
      strictNullHandling: false,
      throwOnLimitExceeded: false
    };
    var interpretNumericEntities = function(str) {
      var skipLowSurrogate = false;
      return str.replace(/&#(\d+);(?=(?:&#(\d+);)?)/g, function($0, numberStr, nextStr) {
        if (skipLowSurrogate) {
          skipLowSurrogate = false;
          return "";
        }
        var c = parseInt(numberStr, 10);
        if (c > 1114111) {
          return "\uFFFD";
        }
        if (c > 65535) {
          c -= 65536;
          return fromCharCode(55296 | c >> 10, 56320 | c & 1023);
        }
        if (c >= 55296 && c <= 57343) {
          var next = nextStr ? parseInt(nextStr, 10) : 0;
          if (c <= 56319 && next >= 56320 && next <= 57343) {
            skipLowSurrogate = true;
            return fromCharCode(c, next);
          }
          return "\uFFFD";
        }
        return fromCharCode(c);
      });
    };
    var parseArrayValue = function(val, options, currentArrayLength) {
      if (val && typeof val === "string" && options.comma && val.indexOf(",") > -1) {
        if (options.throwOnLimitExceeded) {
          var commaCount = 0;
          var commaIndex = val.indexOf(",");
          while (commaIndex > -1) {
            commaCount += 1;
            if (commaCount >= options.arrayLimit) {
              throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
            }
            commaIndex = val.indexOf(",", commaIndex + 1);
          }
        }
        return val.split(",");
      }
      if (options.throwOnLimitExceeded && currentArrayLength >= options.arrayLimit && currentArrayLength > 0) {
        throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
      }
      return val;
    };
    var combineDuplicate = function combineDuplicate2(existing, val, own, options) {
      var values = isArray(val) ? val : [val];
      if (own && isArray(existing) && !utils.isOverflow(val) && existing.length + values.length <= options.arrayLimit) {
        var offset = existing.length;
        for (var i = 0; i < values.length; ++i) {
          if (has.call(values, i)) {
            existing[offset + i] = values[i];
          }
        }
        existing.length = offset + values.length;
        return existing;
      }
      return utils.combine(existing, val, options.arrayLimit, options.plainObjects, options.throwOnLimitExceeded);
    };
    var isoSentinel = "utf8=%26%2310003%3b";
    var charsetSentinel = "utf8=%e2%9c%93";
    var topLevelDotsToBrackets = function topLevelDotsToBrackets2(key) {
      var result = "";
      var depth = 0;
      for (var i = 0; i < key.length; i += 1) {
        var cu = key.charCodeAt(i);
        if (cu === 91) {
          depth += 1;
          result += "[";
        } else if (cu === 93) {
          if (depth > 0) {
            depth -= 1;
          }
          result += "]";
        } else if (cu === 46 && depth === 0 && i + 1 < key.length && key.charCodeAt(i + 1) !== 46 && key.charCodeAt(i + 1) !== 91) {
          var start = i + 1;
          var j = start;
          while (j < key.length && key.charCodeAt(j) !== 46 && key.charCodeAt(j) !== 91) {
            j += 1;
          }
          result += "[" + key.slice(start, j) + "]";
          i = j - 1;
        } else {
          result += key.charAt(i);
        }
      }
      return result;
    };
    var parseValues = function parseQueryStringValues(str, options) {
      var obj = { __proto__: null };
      var combined = { __proto__: null };
      var cleanStr = options.ignoreQueryPrefix ? str.replace(/^\?/, "") : str;
      var rawStr = cleanStr;
      cleanStr = cleanStr.replace(/%5B/gi, "[").replace(/%5D/gi, "]");
      var limit = options.parameterLimit === Infinity ? void 0 : options.parameterLimit;
      var splitLimit = options.throwOnLimitExceeded && typeof limit !== "undefined" ? limit + 1 : limit;
      var parts = cleanStr.split(options.delimiter, splitLimit);
      var rawParts;
      var hasLiteralBracketEquals = function(index) {
        if (!rawParts) {
          rawParts = rawStr.split(options.delimiter, splitLimit);
        }
        return rawParts.length !== parts.length || rawParts[index].indexOf("]=") !== -1;
      };
      if (options.throwOnLimitExceeded && typeof limit !== "undefined" && parts.length > limit) {
        throw new RangeError("Parameter limit exceeded. Only " + limit + " parameter" + (limit === 1 ? "" : "s") + " allowed.");
      }
      var skipIndex = -1;
      var i;
      var charset = options.charset;
      if (options.charsetSentinel) {
        for (i = 0; i < parts.length; ++i) {
          if (parts[i].indexOf("utf8=") === 0) {
            var sentinel = parts[i].toLowerCase();
            if (sentinel === charsetSentinel) {
              charset = "utf-8";
            } else if (sentinel === isoSentinel) {
              charset = "iso-8859-1";
            }
            skipIndex = i;
            i = parts.length;
          }
        }
      }
      for (i = 0; i < parts.length; ++i) {
        if (i === skipIndex) {
          continue;
        }
        var part = parts[i];
        var equalsPos = part.indexOf("=");
        var bracketEqualsPos = part.indexOf("]=");
        var pos = bracketEqualsPos === -1 || bracketEqualsPos + 1 === equalsPos || part.lastIndexOf("[", equalsPos) === -1 && !hasLiteralBracketEquals(i) ? equalsPos : bracketEqualsPos + 1;
        var keyEnd = pos === -1 ? part.length : pos;
        var isEmptyBracketKey = keyEnd > 1 && part.slice(keyEnd - 2, keyEnd) === "[]";
        var key;
        var val;
        if (pos === -1) {
          key = options.decoder(part, defaults.decoder, charset, "key");
          if (key === null) {
            continue;
          }
          val = options.strictNullHandling ? null : "";
        } else {
          key = options.decoder(part.slice(0, pos), defaults.decoder, charset, "key");
          if (key === null) {
            continue;
          }
        }
        if (typeof key === "string" && options.decodeDotInKeys) {
          key = key.replace(/%2e/g, "%2E");
        }
        if (pos !== -1) {
          val = utils.maybeMap(
            parseArrayValue(
              part.slice(pos + 1),
              options,
              isArray(obj[key]) && (options.duplicates === "combine" || isEmptyBracketKey) ? obj[key].length : 0
            ),
            function(encodedVal) {
              return options.decoder(encodedVal, defaults.decoder, charset, "value");
            }
          );
        }
        if (val && options.interpretNumericEntities && charset === "iso-8859-1") {
          val = utils.maybeMap(val, function(value) {
            return value ? interpretNumericEntities(String(value)) : value;
          });
        }
        if (isEmptyBracketKey) {
          val = isArray(val) ? [val] : val;
        }
        if (options.comma && isArray(val) && val.length > options.arrayLimit) {
          val = utils.combine([], val, options.arrayLimit, options.plainObjects, options.throwOnLimitExceeded);
        }
        var existing = has.call(obj, key);
        if (existing && (options.duplicates === "combine" || isEmptyBracketKey)) {
          obj[key] = combineDuplicate(obj[key], val, obj[key] === combined[key], options);
          combined[key] = obj[key];
        } else if (!existing || options.duplicates === "last") {
          obj[key] = val;
        }
      }
      return obj;
    };
    var stripWrappingBrackets = function stripWrappingBrackets2(key) {
      return key.charAt(0) === "[" && key.charAt(key.length - 1) === "]" ? key.slice(1, -1) : key;
    };
    var parseObject = function(chain, val, options, valuesParsed) {
      var currentArrayLength = 0;
      if (chain.length > 0 && chain[chain.length - 1] === "[]") {
        var parentKey = chain.slice(0, -1).join("");
        currentArrayLength = Array.isArray(val) && val[parentKey] ? val[parentKey].length : 0;
      }
      var leaf = valuesParsed ? val : parseArrayValue(val, options, currentArrayLength);
      if (leaf !== val && isArray(leaf) && leaf.length > options.arrayLimit) {
        leaf = utils.combine([], leaf, options.arrayLimit, options.plainObjects, options.throwOnLimitExceeded);
      }
      for (var i = chain.length - 1; i >= 0; --i) {
        var obj;
        var root = chain[i];
        if (root === "[]" && options.parseArrays) {
          if (utils.isOverflow(leaf)) {
            obj = leaf;
          } else {
            obj = options.allowEmptyArrays && (leaf === "" || options.strictNullHandling && leaf === null) ? [] : utils.isPrimitive(leaf) && options.arrayLimit >= 1 ? [leaf] : utils.combine(
              [],
              leaf,
              options.arrayLimit,
              options.plainObjects,
              options.throwOnLimitExceeded
            );
          }
        } else {
          obj = options.plainObjects ? { __proto__: null } : {};
          var cleanRoot = stripWrappingBrackets(root);
          var decodedRoot = options.decodeDotInKeys ? cleanRoot.replace(/%2E/gi, ".") : cleanRoot;
          var index = parseInt(decodedRoot, 10);
          var isValidArrayIndex = !isNaN(index) && root !== decodedRoot && String(index) === decodedRoot && index >= 0 && options.parseArrays;
          if (!options.parseArrays && decodedRoot === "") {
            obj[0] = leaf;
          } else if (isValidArrayIndex && index < options.arrayLimit) {
            obj = [];
            obj[index] = leaf;
          } else if (isValidArrayIndex && options.throwOnLimitExceeded) {
            throw new RangeError("Array limit exceeded. Only " + options.arrayLimit + " element" + (options.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
          } else if (isValidArrayIndex) {
            obj[index] = leaf;
            utils.markOverflow(obj, index);
          } else if (decodedRoot !== "__proto__") {
            obj[decodedRoot] = leaf;
          }
        }
        leaf = obj;
      }
      return leaf;
    };
    var splitKeyIntoSegments = function splitKeyIntoSegments2(originalKey, options) {
      var key = options.allowDots ? topLevelDotsToBrackets(originalKey) : originalKey;
      if (options.depth <= 0) {
        if (!options.plainObjects && has.call(Object.prototype, stripWrappingBrackets(key))) {
          if (!options.allowPrototypes) {
            return;
          }
        }
        return [key];
      }
      var segments = [];
      var first = key.indexOf("[");
      var parent = first >= 0 ? key.slice(0, first) : key;
      if (parent) {
        if (!options.plainObjects && has.call(Object.prototype, parent)) {
          if (!options.allowPrototypes) {
            return;
          }
        }
        segments[segments.length] = parent;
      }
      var n = key.length;
      var open = first;
      var collected = 0;
      while (open >= 0 && collected < options.depth) {
        var level = 1;
        var i = open + 1;
        var close = -1;
        while (i < n && close < 0) {
          var cu = key.charCodeAt(i);
          if (cu === 91) {
            level += 1;
          } else if (cu === 93) {
            level -= 1;
            if (level === 0) {
              close = i;
            }
          }
          i += 1;
        }
        if (close < 0) {
          segments[segments.length] = "[" + key.slice(open) + "]";
          return segments;
        }
        var seg = key.slice(open, close + 1);
        var content = seg.slice(1, -1);
        if (!options.plainObjects && has.call(Object.prototype, content) && !options.allowPrototypes) {
          return;
        }
        segments[segments.length] = seg;
        collected += 1;
        open = key.indexOf("[", close + 1);
      }
      if (open >= 0) {
        if (options.strictDepth === true) {
          throw new RangeError("Input depth exceeded depth option of " + options.depth + " and strictDepth is true");
        }
        segments[segments.length] = "[" + key.slice(open) + "]";
      }
      return segments;
    };
    var isFlatKey = function isFlatKey2(key, options) {
      return key !== "" && key !== "__proto__" && key.indexOf("[") === -1 && (!options.allowDots || key.indexOf(".") === -1) && (!options.decodeDotInKeys || key.indexOf("%") === -1) && (options.plainObjects || options.allowPrototypes || !has.call(Object.prototype, key));
    };
    var parseKeys = function parseQueryStringKeys(givenKey, val, options, valuesParsed) {
      if (!givenKey) {
        return;
      }
      var keys = splitKeyIntoSegments(givenKey, options);
      if (!keys) {
        return;
      }
      return parseObject(keys, val, options, valuesParsed);
    };
    var normalizeParseOptions = function normalizeParseOptions2(opts) {
      if (!opts) {
        return defaults;
      }
      if (typeof opts.allowEmptyArrays !== "undefined" && typeof opts.allowEmptyArrays !== "boolean") {
        throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
      }
      if (typeof opts.decodeDotInKeys !== "undefined" && typeof opts.decodeDotInKeys !== "boolean") {
        throw new TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
      }
      if (opts.decoder !== null && typeof opts.decoder !== "undefined" && typeof opts.decoder !== "function") {
        throw new TypeError("Decoder has to be a function.");
      }
      if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
        throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      }
      if (typeof opts.throwOnLimitExceeded !== "undefined" && typeof opts.throwOnLimitExceeded !== "boolean") {
        throw new TypeError("`throwOnLimitExceeded` option must be a boolean");
      }
      var charset = typeof opts.charset === "undefined" ? defaults.charset : opts.charset;
      var duplicates = typeof opts.duplicates === "undefined" ? defaults.duplicates : opts.duplicates;
      if (duplicates !== "combine" && duplicates !== "first" && duplicates !== "last") {
        throw new TypeError("The duplicates option must be either combine, first, or last");
      }
      var allowDots = typeof opts.allowDots === "undefined" ? opts.decodeDotInKeys === true ? true : defaults.allowDots : !!opts.allowDots;
      return {
        allowDots,
        allowEmptyArrays: typeof opts.allowEmptyArrays === "boolean" ? !!opts.allowEmptyArrays : defaults.allowEmptyArrays,
        allowPrototypes: typeof opts.allowPrototypes === "boolean" ? opts.allowPrototypes : defaults.allowPrototypes,
        allowSparse: typeof opts.allowSparse === "boolean" ? opts.allowSparse : defaults.allowSparse,
        arrayLimit: typeof opts.arrayLimit === "number" ? opts.arrayLimit : defaults.arrayLimit,
        charset,
        charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
        comma: typeof opts.comma === "boolean" ? opts.comma : defaults.comma,
        decodeDotInKeys: typeof opts.decodeDotInKeys === "boolean" ? opts.decodeDotInKeys : defaults.decodeDotInKeys,
        decoder: typeof opts.decoder === "function" ? opts.decoder : defaults.decoder,
        delimiter: typeof opts.delimiter === "string" || utils.isRegExp(opts.delimiter) ? opts.delimiter : defaults.delimiter,
        // eslint-disable-next-line no-implicit-coercion, no-extra-parens
        depth: typeof opts.depth === "number" || opts.depth === false ? +opts.depth : defaults.depth,
        duplicates,
        ignoreQueryPrefix: opts.ignoreQueryPrefix === true,
        interpretNumericEntities: typeof opts.interpretNumericEntities === "boolean" ? opts.interpretNumericEntities : defaults.interpretNumericEntities,
        parameterLimit: typeof opts.parameterLimit === "number" ? opts.parameterLimit : defaults.parameterLimit,
        parseArrays: opts.parseArrays !== false,
        plainObjects: typeof opts.plainObjects === "boolean" ? opts.plainObjects : defaults.plainObjects,
        strictDepth: typeof opts.strictDepth === "boolean" ? !!opts.strictDepth : defaults.strictDepth,
        strictMerge: typeof opts.strictMerge === "boolean" ? !!opts.strictMerge : defaults.strictMerge,
        strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults.strictNullHandling,
        throwOnLimitExceeded: typeof opts.throwOnLimitExceeded === "boolean" ? opts.throwOnLimitExceeded : false
      };
    };
    module.exports = function(str, opts) {
      var options = normalizeParseOptions(opts);
      if (str === "" || str === null || typeof str === "undefined") {
        return options.plainObjects ? { __proto__: null } : {};
      }
      var isString = typeof str === "string";
      var tempObj = isString ? parseValues(str, options) : copyInput(str, options);
      var obj = options.plainObjects ? { __proto__: null } : {};
      var merging = isString ? null : getSideChannel();
      var keys = Object.keys(tempObj);
      for (var i = 0; i < keys.length; ++i) {
        var key = keys[i];
        if (isString && isFlatKey(key, options)) {
          obj[key] = has.call(obj, key) ? utils.merge(obj[key], tempObj[key], options) : tempObj[key];
        } else {
          obj = utils.merge(obj, parseKeys(key, tempObj[key], options, isString), options, merging);
        }
      }
      if (options.allowSparse === true) {
        return obj;
      }
      return utils.compact(obj);
    };
  }
});

// node_modules/qs/lib/index.js
var require_lib = __commonJS({
  "node_modules/qs/lib/index.js"(exports, module) {
    "use strict";
    var stringify = require_stringify();
    var parse2 = require_parse();
    var formats = require_formats();
    module.exports = {
      formats,
      parse: parse2,
      stringify
    };
  }
});

// cli/account.ts
import { spawnSync } from "node:child_process";

// packages/franzpay/src/generated/ops.ts
var OPS = [
  { id: "customers.create", method: "POST", path: "/v1/customers", auth: "sk", namespace: ["customers"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "customers.retrieve", method: "GET", path: "/v1/customers/{id}", auth: "sk", namespace: ["customers"], verb: "retrieve", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "customers.update", method: "POST", path: "/v1/customers/{id}", auth: "sk", namespace: ["customers"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "customers.list", method: "GET", path: "/v1/customers", auth: "sk", namespace: ["customers"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "customers.del", method: "DELETE", path: "/v1/customers/{id}", auth: "sk", namespace: ["customers"], verb: "del", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "issuing.cardholders.create", method: "POST", path: "/v1/issuing/cardholders", auth: "sk", namespace: ["issuing", "cardholders"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "issuing.cardholders.retrieve", method: "GET", path: "/v1/issuing/cardholders/{id}", auth: "sk", namespace: ["issuing", "cardholders"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "issuing.cardholders.update", method: "POST", path: "/v1/issuing/cardholders/{id}", auth: "sk", namespace: ["issuing", "cardholders"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "issuing.cardholders.list", method: "GET", path: "/v1/issuing/cardholders", auth: "sk", namespace: ["issuing", "cardholders"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "issuing.cards.create", method: "POST", path: "/v1/issuing/cards", auth: "sk", namespace: ["issuing", "cards"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "issuing.cards.retrieve", method: "GET", path: "/v1/issuing/cards/{id}", auth: "sk", namespace: ["issuing", "cards"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "issuing.cards.update", method: "POST", path: "/v1/issuing/cards/{id}", auth: "sk", namespace: ["issuing", "cards"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "issuing.cards.list", method: "GET", path: "/v1/issuing/cards", auth: "sk", namespace: ["issuing", "cards"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "products.create", method: "POST", path: "/v1/products", auth: "sk", namespace: ["products"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "products.retrieve", method: "GET", path: "/v1/products/{id}", auth: "pk", namespace: ["products"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "products.update", method: "POST", path: "/v1/products/{id}", auth: "sk", namespace: ["products"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "products.list", method: "GET", path: "/v1/products", auth: "pk", namespace: ["products"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "products.del", method: "DELETE", path: "/v1/products/{id}", auth: "sk", namespace: ["products"], verb: "del", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "prices.create", method: "POST", path: "/v1/prices", auth: "sk", namespace: ["prices"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "prices.retrieve", method: "GET", path: "/v1/prices/{id}", auth: "pk", namespace: ["prices"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "prices.update", method: "POST", path: "/v1/prices/{id}", auth: "sk", namespace: ["prices"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "prices.list", method: "GET", path: "/v1/prices", auth: "pk", namespace: ["prices"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "payment_links.create", method: "POST", path: "/v1/payment_links", auth: "sk", namespace: ["paymentLinks"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "payment_links.retrieve", method: "GET", path: "/v1/payment_links/{id}", auth: "sk", namespace: ["paymentLinks"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_links.update", method: "POST", path: "/v1/payment_links/{id}", auth: "sk", namespace: ["paymentLinks"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_links.list", method: "GET", path: "/v1/payment_links", auth: "sk", namespace: ["paymentLinks"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "checkout.sessions.create", method: "POST", path: "/v1/checkout/sessions", auth: "pk", namespace: ["checkout", "sessions"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "checkout.sessions.retrieve", method: "GET", path: "/v1/checkout/sessions/{id}", auth: "pk", namespace: ["checkout", "sessions"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "checkout.sessions.list", method: "GET", path: "/v1/checkout/sessions", auth: "sk", namespace: ["checkout", "sessions"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "checkout.sessions.expire", method: "POST", path: "/v1/checkout/sessions/{id}/expire", auth: "sk", namespace: ["checkout", "sessions"], verb: "expire", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "checkout.sessions.list_line_items", method: "GET", path: "/v1/checkout/sessions/{id}/line_items", auth: "pk", namespace: ["checkout", "sessions"], verb: "list_line_items", pathParams: ["id"], hasParams: true, paginated: true },
  { id: "checkout.sessions.pay", method: "POST", path: "/v1/checkout/sessions/{id}/pay", auth: "sk", namespace: ["checkout", "sessions"], verb: "pay", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "checkout.sessions.pay_with_card", method: "POST", path: "/v1/checkout/sessions/{id}/pay_with_card", auth: "none", namespace: ["checkout", "sessions"], verb: "pay_with_card", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_intents.create", method: "POST", path: "/v1/payment_intents", auth: "sk", namespace: ["paymentIntents"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "payment_intents.retrieve", method: "GET", path: "/v1/payment_intents/{id}", auth: "pk", namespace: ["paymentIntents"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_intents.update", method: "POST", path: "/v1/payment_intents/{id}", auth: "sk", namespace: ["paymentIntents"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_intents.confirm", method: "POST", path: "/v1/payment_intents/{id}/confirm", auth: "pk", namespace: ["paymentIntents"], verb: "confirm", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_intents.cancel", method: "POST", path: "/v1/payment_intents/{id}/cancel", auth: "sk", namespace: ["paymentIntents"], verb: "cancel", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "payment_intents.list", method: "GET", path: "/v1/payment_intents", auth: "sk", namespace: ["paymentIntents"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "transfers.create", method: "POST", path: "/v1/transfers", auth: "sk", namespace: ["transfers"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "transfers.retrieve", method: "GET", path: "/v1/transfers/{id}", auth: "sk", namespace: ["transfers"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "transfers.list", method: "GET", path: "/v1/transfers", auth: "sk", namespace: ["transfers"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "refunds.create", method: "POST", path: "/v1/refunds", auth: "sk", namespace: ["refunds"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "refunds.retrieve", method: "GET", path: "/v1/refunds/{id}", auth: "sk", namespace: ["refunds"], verb: "retrieve", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "refunds.list", method: "GET", path: "/v1/refunds", auth: "sk", namespace: ["refunds"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "accounts.create", method: "POST", path: "/v1/accounts", auth: "none", namespace: ["accounts"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "account.retrieve", method: "GET", path: "/v1/account", auth: "sk", namespace: ["account"], verb: "retrieve", pathParams: [], hasParams: false, paginated: false },
  { id: "balance.retrieve", method: "GET", path: "/v1/balance", auth: "sk", namespace: ["balance"], verb: "retrieve", pathParams: [], hasParams: false, paginated: false },
  { id: "balance.summary", method: "GET", path: "/v1/balance/summary", auth: "sk", namespace: ["balance"], verb: "summary", pathParams: [], hasParams: false, paginated: false },
  { id: "balance_transactions.list", method: "GET", path: "/v1/balance_transactions", auth: "sk", namespace: ["balanceTransactions"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "balance_transactions.retrieve", method: "GET", path: "/v1/balance_transactions/{id}", auth: "sk", namespace: ["balanceTransactions"], verb: "retrieve", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "events.list", method: "GET", path: "/v1/events", auth: "sk", namespace: ["events"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "events.retrieve", method: "GET", path: "/v1/events/{id}", auth: "sk", namespace: ["events"], verb: "retrieve", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "events.resend", method: "POST", path: "/v1/events/{id}/resend", auth: "sk", namespace: ["events"], verb: "resend", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "webhook_endpoints.create", method: "POST", path: "/v1/webhook_endpoints", auth: "sk", namespace: ["webhookEndpoints"], verb: "create", pathParams: [], hasParams: true, paginated: false },
  { id: "webhook_endpoints.retrieve", method: "GET", path: "/v1/webhook_endpoints/{id}", auth: "sk", namespace: ["webhookEndpoints"], verb: "retrieve", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "webhook_endpoints.update", method: "POST", path: "/v1/webhook_endpoints/{id}", auth: "sk", namespace: ["webhookEndpoints"], verb: "update", pathParams: ["id"], hasParams: true, paginated: false },
  { id: "webhook_endpoints.list", method: "GET", path: "/v1/webhook_endpoints", auth: "sk", namespace: ["webhookEndpoints"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "webhook_endpoints.del", method: "DELETE", path: "/v1/webhook_endpoints/{id}", auth: "sk", namespace: ["webhookEndpoints"], verb: "del", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "webhook_deliveries.list", method: "GET", path: "/v1/webhook_deliveries", auth: "sk", namespace: ["webhookDeliveries"], verb: "list", pathParams: [], hasParams: true, paginated: true },
  { id: "webhook_bins.create", method: "POST", path: "/v1/webhook_bins", auth: "sk", namespace: ["webhookBins"], verb: "create", pathParams: [], hasParams: false, paginated: false },
  { id: "webhook_bins.retrieve", method: "GET", path: "/v1/webhook_bins/{id}", auth: "sk", namespace: ["webhookBins"], verb: "retrieve", pathParams: ["id"], hasParams: false, paginated: false },
  { id: "room.retrieve", method: "GET", path: "/v1/room", auth: "none", namespace: ["room"], verb: "retrieve", pathParams: [], hasParams: false, paginated: false },
  { id: "wallet.receive_link", method: "POST", path: "/v1/receive_link", auth: "sk", namespace: ["wallet"], verb: "receive_link", pathParams: [], hasParams: false, paginated: false },
  { id: "wallet_links.create", method: "POST", path: "/v1/wallet_links", auth: "sk", namespace: ["walletLinks"], verb: "create", pathParams: [], hasParams: false, paginated: false }
];

// packages/franzpay/src/errors.ts
var FranzPayError = class extends Error {
  type;
  code;
  param;
  fix;
  doc_url;
  /** HTTP status, 0 when the server was never reached. */
  status;
  /** The parsed response body (or the raw text when it was not JSON). */
  raw;
  constructor(init) {
    super(init.message);
    this.name = "FranzPayError";
    this.type = init.type ?? "api_error";
    this.code = init.code;
    this.param = init.param;
    this.fix = init.fix;
    this.doc_url = init.doc_url;
    this.status = init.status;
    this.raw = init.raw;
  }
};
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var optionalString = (value) => typeof value === "string" ? value : void 0;
var errorFromResponse = (status, text) => {
  let raw = text;
  try {
    raw = JSON.parse(text);
  } catch {
    return new FranzPayError({ message: `HTTP ${status}: ${text.slice(0, 300)}`, status, code: "invalid_response", raw });
  }
  const body = isRecord(raw) && isRecord(raw["error"]) ? raw["error"] : {};
  return new FranzPayError({
    message: optionalString(body["message"]) ?? `HTTP ${status}`,
    status,
    type: optionalString(body["type"]),
    code: optionalString(body["code"]),
    param: optionalString(body["param"]),
    fix: optionalString(body["fix"]),
    doc_url: optionalString(body["doc_url"]),
    raw
  });
};
var networkError = (base, cause) => new FranzPayError({
  message: `Could not reach ${base}: ${cause instanceof Error ? cause.message : String(cause)}`,
  status: 0,
  type: "api_connection_error",
  code: "network_error",
  fix: "Check your internet connection and the baseUrl / FRANZPAY_API_BASE setting, then retry."
});

// packages/franzpay/src/paging.ts
var lastId = (item) => {
  const id = item?.id;
  if (typeof id === "string") return id;
  throw new FranzPayError({ message: "Cannot page: a list item has no string id.", status: 0, code: "paging_failed" });
};
async function* walk(first, fetchPage, params) {
  let page = await first;
  for (; ; ) {
    yield* page.data;
    const last = page.data.at(-1);
    if (!page.has_more || last === void 0) return;
    page = await fetchPage({ ...params, starting_after: lastId(last) });
  }
}
var toArray = async (iterator, limit) => {
  const items = [];
  for await (const item of iterator) {
    items.push(item);
    if (items.length >= limit) break;
  }
  return items;
};
var listPromise = (fetchPage, params) => {
  const first = fetchPage(params);
  const iterate = () => walk(first, fetchPage, params);
  return Object.assign(first, {
    [Symbol.asyncIterator]: iterate,
    autoPagingIterate: iterate,
    autoPagingToArray: (options) => toArray(iterate(), options.limit)
  });
};

// packages/franzpay/src/resources.ts
var fillPath = (op, ids) => op.pathParams.reduce((path, name, index) => {
  const value = ids[index];
  if (typeof value !== "string" || value === "") {
    throw new FranzPayError({
      message: `${op.id} needs the ${name} as argument ${index + 1} (a non-empty string).`,
      status: 0,
      type: "invalid_request_error",
      code: "parameter_missing",
      param: name,
      fix: `Call it as ${op.namespace.join(".")}.${op.verb}(${op.pathParams.map((p) => `<${p}>`).join(", ")}, params?).`
    });
  }
  return path.replace(`{${name}}`, encodeURIComponent(value));
}, op.path);
var methodFor = (op, transport) => (...args) => {
  try {
    return callOp(op, transport, args);
  } catch (error) {
    return Promise.reject(error);
  }
};
var callOp = (op, transport, args) => {
  const skip = op.pathParams.length;
  const path = fillPath(op, args.slice(0, skip));
  const paramsAt = op.hasParams ? skip : -1;
  const params = args[paramsAt] ?? {};
  const given = args[op.hasParams ? skip + 1 : skip];
  const options = op.auth === "none" ? { ...given, anonymous: true } : given;
  if (op.paginated) return listPromise((page) => transport.request(op.method, path, page, options), params);
  return transport.request(op.method, path, params, options);
};
var branch = (tree, name, opId) => {
  const existing = tree[name];
  if (existing === void 0) return tree[name] = {};
  if (typeof existing === "function") throw new Error(`SDK namespace clash at ${name} (${opId})`);
  return existing;
};
var buildResources = (ops, transport) => {
  const root = {};
  ops.forEach((op) => {
    const node = op.namespace.reduce((tree, name) => branch(tree, name, op.id), root);
    if (node[op.verb] !== void 0) throw new Error(`SDK method clash: ${op.id}`);
    node[op.verb] = methodFor(op, transport);
  });
  return root;
};

// packages/franzpay/src/encode.ts
var isPlainObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var collect = (key, value, out) => {
  if (value === void 0 || value === null) return;
  if (Array.isArray(value)) {
    value.forEach((item, index) => collect(isPlainObject(item) ? `${key}[${index}]` : `${key}[]`, item, out));
    return;
  }
  if (isPlainObject(value)) {
    Object.entries(value).forEach(([name, inner]) => collect(`${key}[${name}]`, inner, out));
    return;
  }
  out.push([key, String(value)]);
};
var encodeQuery = (params) => {
  const pairs = [];
  Object.entries(params).forEach(([key, value]) => collect(key, value, pairs));
  return pairs.map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`).join("&");
};

// packages/franzpay/src/transport.ts
var DEFAULT_BASE_URL = "https://franzpay.franzai.com";
var DEFAULT_RETRIES = 2;
var RETRY_BASE_MS = 250;
var envBase = () => {
  const proc = globalThis.process;
  return proc?.env?.["FRANZPAY_API_BASE"];
};
var sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
var Transport = class {
  constructor(apiKey, options = {}) {
    this.apiKey = apiKey;
    this.base = (options.baseUrl ?? envBase() ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
    const custom = options.fetch;
    this.fetchImpl = custom ?? ((input, init) => globalThis.fetch(input, init));
    this.retries = options.maxNetworkRetries ?? DEFAULT_RETRIES;
  }
  apiKey;
  base;
  fetchImpl;
  retries;
  get baseUrl() {
    return this.base;
  }
  async request(method, path, params, options = {}) {
    const query = method === "POST" || params === void 0 ? "" : encodeQuery(params);
    const url = `${this.base}${path}${query === "" ? "" : `?${query}`}`;
    const init = this.buildInit(method, params, options);
    const response = await this.send(url, init);
    const text = await response.text();
    if (!response.ok) throw errorFromResponse(response.status, text);
    return this.parse(text, response.status);
  }
  buildInit(method, params, options) {
    const headers = { accept: "application/json", ...options.headers };
    if (this.apiKey !== void 0 && options.anonymous !== true) headers["authorization"] = `Bearer ${this.apiKey}`;
    const hasBody = method === "POST";
    if (hasBody) headers["content-type"] = "application/json";
    if (hasBody) headers["idempotency-key"] = options.idempotencyKey ?? crypto.randomUUID();
    return {
      method,
      headers,
      ...hasBody ? { body: JSON.stringify(params ?? {}) } : {},
      ...options.signal === void 0 ? {} : { signal: options.signal }
    };
  }
  async send(url, init) {
    let lastError;
    for (let attempt = 0; attempt <= this.retries; attempt += 1) {
      try {
        return await this.fetchImpl(url, init);
      } catch (error) {
        lastError = error;
        if (init.signal?.aborted === true) break;
        if (attempt < this.retries) await sleep(RETRY_BASE_MS * 2 ** attempt);
      }
    }
    throw networkError(this.base, lastError);
  }
  parse(text, status) {
    try {
      return JSON.parse(text);
    } catch {
      throw new FranzPayError({ message: `Response is not JSON: ${text.slice(0, 200)}`, status, code: "invalid_response" });
    }
  }
};

// packages/franzpay/src/client.ts
var ANONYMOUS = /* @__PURE__ */ Symbol("franzpay.anonymous");
var FranzPayClient = class _FranzPayClient {
  transport;
  constructor(apiKey, options = {}) {
    if (apiKey !== ANONYMOUS && (typeof apiKey !== "string" || apiKey === "")) {
      throw new TypeError('FranzPay needs an API key: new FranzPay("sk_fes_..."). Get one with FranzPay.signup({ name }).');
    }
    this.transport = new Transport(apiKey === ANONYMOUS ? void 0 : apiKey, options);
    Object.assign(this, buildResources(OPS, this.transport));
  }
  /** The API origin this client talks to. */
  get baseUrl() {
    return this.transport.baseUrl;
  }
  /** Any endpoint, also ones the SDK has no method for: `fp.request("GET", "/v1/balance")`. */
  request(method, path, params, options) {
    return this.transport.request(method, path, params, options);
  }
  /** A client without a key, for public endpoints (sign-up, the public room). */
  static anonymous(options = {}) {
    return new _FranzPayClient(ANONYMOUS, options);
  }
  /** Creates an account with 2.000,00 FES play money and a client for it. No key needed. */
  static async signup(params, options = {}) {
    const created = await _FranzPayClient.anonymous(options).accounts.create(params);
    return { ...created, client: new _FranzPayClient(created.secret_key, options) };
  }
};
var FranzPay = FranzPayClient;

// packages/franzpay/src/generated/money.ts
var FES_PLAIN = /^(\d+)(?:[.,](\d{1,2}))?$/;
var FES_GROUPED = /^(\d{1,3}(?:\.\d{3})+)(?:,(\d{1,2}))?$/;
var tryParseFes = (text) => {
  const trimmed = text.trim();
  const match = FES_GROUPED.exec(trimmed) ?? FES_PLAIN.exec(trimmed);
  if (match === null) return void 0;
  const whole = (match[1] ?? "").replace(/\./g, "");
  return Number(whole) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
};
var parseFes = (text) => {
  const cents = tryParseFes(text);
  if (cents === void 0) throw new RangeError(`Not a FES amount: "${text}" (examples: 50, 12,50, 1.000,00).`);
  return cents;
};

// packages/franzpay/src/fes.ts
var CENTS_PER_FES = 100;
var FLOAT_TOLERANCE = 1e-6;
var fes = (amount) => {
  if (typeof amount === "string") return parseFes(amount);
  const cents = amount * CENTS_PER_FES;
  const rounded = Math.round(cents);
  if (!Number.isFinite(amount) || amount < 0 || Math.abs(cents - rounded) > FLOAT_TOLERANCE) {
    throw new RangeError(`Not a FES amount: ${String(amount)} (use a non-negative number with at most 2 decimals).`);
  }
  return rounded;
};

// cli/errors.ts
var UsageError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "UsageError";
  }
};

// cli/argv.ts
var VALUE_FLAGS = /* @__PURE__ */ new Set(["key", "idempotency_key", "d", "data", "fes"]);
var SWITCH_FLAGS = /* @__PURE__ */ new Set(["help", "h", "json", "compact", "all", "no_key"]);
var normalizeFlag = (name) => name.replace(/^-+/, "").replaceAll("-", "_");
var add = (flags, name, value) => {
  flags.set(name, [...flags.get(name) ?? [], value]);
};
var tokenize = (argv, booleans) => {
  const positionals = [];
  const flags = /* @__PURE__ */ new Map();
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i] ?? "";
    if (!token.startsWith("-") || token === "-") {
      positionals.push(token);
      continue;
    }
    const equals = token.indexOf("=");
    const name = normalizeFlag(equals < 0 ? token : token.slice(0, equals));
    if (equals >= 0) add(flags, name, token.slice(equals + 1));
    else if (SWITCH_FLAGS.has(name)) add(flags, name, "true");
    else if (booleans.has(name)) {
      const next = argv[i + 1];
      const explicit = next === "true" || next === "false";
      add(flags, name, explicit ? next : "true");
      if (explicit) i += 1;
    } else {
      const next = argv[i + 1];
      if (next === void 0) throw new UsageError(`Flag ${token} needs a value.`);
      add(flags, name, next);
      i += 1;
    }
  }
  return { positionals, flags };
};
var flagValue = (tokens, name) => tokens.flags.get(name)?.at(-1);
var hasFlag = (tokens, name) => tokens.flags.has(name);

// cli/config.ts
import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
var DEFAULT_BASE = "https://franzpay.franzai.com";
var configDir = () => join(homedir(), ".franzpay");
var configPath = () => join(configDir(), "config.json");
var readConfig = () => {
  if (!existsSync(configPath())) return void 0;
  try {
    return JSON.parse(readFileSync(configPath(), "utf8"));
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new UsageError(`${configPath()} is broken (${reason}). Move it away and run "franzpay signup" again.`);
  }
};
var writeConfig = (config) => {
  mkdirSync(configDir(), { recursive: true, mode: 448 });
  chmodSync(configDir(), 448);
  writeFileSync(configPath(), `${JSON.stringify(config, null, 2)}
`, { mode: 384 });
  chmodSync(configPath(), 384);
  return configPath();
};
var resolveBase = () => {
  const base = process.env["FRANZPAY_API_BASE"] ?? readConfig()?.api_base ?? DEFAULT_BASE;
  return base.replace(/\/+$/, "");
};
var resolveKey = (flagKey) => {
  const key = flagKey ?? process.env["FRANZPAY_SECRET_KEY"] ?? process.env["FRANZPAY_KEY"] ?? readConfig()?.secret_key;
  if (key === void 0 || key === "") {
    throw new UsageError('No API key. Run: franzpay signup --name "My Shop"   (or pass --key / set FRANZPAY_SECRET_KEY).');
  }
  return key;
};
var maskKey = (key) => `${key.slice(0, 10)}...${key.slice(-4)}`;

// cli/client.ts
var clientFor = (tokens, anonymous) => {
  const options = { baseUrl: resolveBase() };
  if (anonymous || tokens.flags.has("no_key")) return FranzPay.anonymous(options);
  return new FranzPay(resolveKey(flagValue(tokens, "key")), options);
};
var idempotencyOptions = (tokens) => {
  const idempotencyKey = flagValue(tokens, "idempotency_key");
  return idempotencyKey === void 0 ? {} : { idempotencyKey };
};
var printJson = (data, tokens) => {
  console.log(JSON.stringify(data, null, tokens.flags.has("compact") ? 0 : 2));
};

// cli/account.ts
var parse = (argv) => tokenize(argv, /* @__PURE__ */ new Set());
var optional = (tokens, name) => {
  const value = flagValue(tokens, name);
  return value === void 0 ? {} : { [name]: value };
};
var signup = async (argv) => {
  const tokens = parse(argv);
  const name = flagValue(tokens, "name");
  if (name === void 0) throw new UsageError('Usage: franzpay signup --name "My Shop" [--email E] [--website URL]');
  const base = resolveBase();
  const result = await FranzPay.signup({ name, ...optional(tokens, "email"), ...optional(tokens, "website") }, { baseUrl: base });
  const configPath2 = writeConfig({
    secret_key: result.secret_key,
    publishable_key: result.publishable_key,
    account_id: result.account.id,
    name,
    api_base: base
  });
  const body = Object.fromEntries(Object.entries(result).filter(([key]) => key !== "client"));
  printJson({ ...body, config_path: configPath2, note: "The keys are shown only now and are saved in the config file (mode 0600). FES is play money." }, tokens);
};
var whoami = async (argv) => {
  const tokens = parse(argv);
  const account = await clientFor(tokens, false).account.retrieve();
  printJson({ account, api_base: resolveBase(), key: maskKey(resolveKey(flagValue(tokens, "key"))) }, tokens);
};
var env = async (argv) => {
  const tokens = parse(argv);
  const publishable = readConfig()?.publishable_key;
  if (publishable === void 0) throw new UsageError("No publishable key stored: it is only available on the machine where you ran signup.");
  const account = await clientFor(tokens, false).account.retrieve();
  console.log([
    `FRANZPAY_SECRET_KEY=${resolveKey(flagValue(tokens, "key"))}`,
    `FRANZPAY_PUBLISHABLE_KEY=${publishable}`,
    `FRANZPAY_ACCOUNT_ID=${account.id}`,
    `FRANZPAY_API_BASE=${resolveBase()}`
  ].join("\n"));
};
var mcpAdd = (argv) => {
  const tokens = parse(argv);
  const base = resolveBase();
  const key = resolveKey(flagValue(tokens, "key"));
  const shown = `claude mcp add --transport http franzpay ${base}/mcp --header "Authorization: Bearer ${maskKey(key)}"`;
  if (spawnSync("claude", ["--version"], { stdio: "ignore" }).error !== void 0) {
    return printJson({ command: shown, ran: false, note: "claude is not in PATH: install Claude Code, or run this command with your full key (franzpay env prints it)." }, tokens);
  }
  const result = spawnSync("claude", ["mcp", "add", "--transport", "http", "franzpay", `${base}/mcp`, "--header", `Authorization: Bearer ${key}`], { stdio: "inherit" });
  if (result.status !== 0) throw new UsageError(`claude mcp add failed (exit ${String(result.status)}). Run manually with your full key (franzpay env prints it): ${shown}`);
  printJson({ command: shown, ran: true }, tokens);
};

// packages/franzpay/package.json
var package_default = {
  name: "franzpay",
  version: "0.1.0",
  description: "TypeScript SDK for FranzPay: Stripe-shaped PLAY MONEY payments in FES (no real money). Typed, zero dependencies, runs on Node 20+, Bun, Cloudflare Workers and browsers.",
  type: "module",
  license: "MIT",
  keywords: ["payments", "play-money", "stripe", "fes", "sdk", "franzpay"],
  homepage: "https://franzpay.franzai.com/docs",
  sideEffects: false,
  main: "./dist/index.js",
  module: "./dist/index.js",
  types: "./dist/index.d.ts",
  exports: {
    ".": { types: "./dist/index.d.ts", import: "./dist/index.js", default: "./dist/index.js" },
    "./package.json": "./package.json"
  },
  files: ["dist", "README.md", "LICENSE"],
  engines: { node: ">=20" }
};

// packages/franzpay/src/generated/fields.ts
var OP_DOCS = [
  {
    "id": "customers.create",
    "summary": "Create a customer",
    "fields": [
      {
        "name": "name",
        "type": "string",
        "required": false,
        "description": "Full name or business name",
        "cents": false
      },
      {
        "name": "email",
        "type": "string",
        "required": false,
        "description": "Email address",
        "cents": false
      },
      {
        "name": "phone",
        "type": "string",
        "required": false,
        "description": "Phone number",
        "cents": false
      },
      {
        "name": "description",
        "type": "string",
        "required": false,
        "description": "Free text for your own use",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      }
    ]
  },
  {
    "id": "customers.retrieve",
    "summary": "Retrieve a customer",
    "fields": []
  },
  {
    "id": "customers.update",
    "summary": "Update a customer",
    "fields": [
      {
        "name": "name",
        "type": "string",
        "required": false,
        "description": "Full name or business name",
        "cents": false
      },
      {
        "name": "email",
        "type": "string",
        "required": false,
        "description": "Email address",
        "cents": false
      },
      {
        "name": "phone",
        "type": "string",
        "required": false,
        "description": "Phone number",
        "cents": false
      },
      {
        "name": "description",
        "type": "string",
        "required": false,
        "description": "Free text for your own use",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      }
    ]
  },
  {
    "id": "customers.list",
    "summary": "List customers, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      },
      {
        "name": "email",
        "type": "string",
        "required": false,
        "description": "Only customers with exactly this email",
        "cents": false
      }
    ]
  },
  {
    "id": "customers.del",
    "summary": "Delete a customer",
    "fields": []
  },
  {
    "id": "issuing.cardholders.create",
    "summary": "Create a cardholder",
    "fields": [
      {
        "name": "name",
        "type": "string",
        "required": false,
        "description": "Name on the cards",
        "cents": false
      },
      {
        "name": "type",
        "type": "string",
        "required": false,
        "description": "Default individual",
        "cents": false
      },
      {
        "name": "email",
        "type": "string",
        "required": false,
        "description": "Email address",
        "cents": false
      },
      {
        "name": "phone_number",
        "type": "string",
        "required": false,
        "description": "Phone number",
        "cents": false
      },
      {
        "name": "billing",
        "type": "json",
        "required": false,
        "description": "Billing address. Optional in FranzPay (Stripe requires it)",
        "cents": false
      },
      {
        "name": "status",
        "type": "string",
        "required": false,
        "description": "inactive = every card of this cardholder declines payments",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "preferred_locales",
        "type": "json",
        "required": false,
        "description": 'Languages of the cardholder, e.g. ["de"]',
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "issuing.cardholders.retrieve",
    "summary": "Retrieve a cardholder",
    "fields": [
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "issuing.cardholders.update",
    "summary": "Update a cardholder",
    "fields": [
      {
        "name": "email",
        "type": "string",
        "required": false,
        "description": "Email address",
        "cents": false
      },
      {
        "name": "phone_number",
        "type": "string",
        "required": false,
        "description": "Phone number",
        "cents": false
      },
      {
        "name": "billing",
        "type": "json",
        "required": false,
        "description": "Billing address. Optional in FranzPay (Stripe requires it)",
        "cents": false
      },
      {
        "name": "status",
        "type": "string",
        "required": false,
        "description": "inactive = every card of this cardholder declines payments",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "preferred_locales",
        "type": "json",
        "required": false,
        "description": 'Languages of the cardholder, e.g. ["de"]',
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "issuing.cardholders.list",
    "summary": "List cardholders, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      },
      {
        "name": "email",
        "type": "string",
        "required": false,
        "description": "Only cardholders with exactly this email",
        "cents": false
      },
      {
        "name": "phone_number",
        "type": "string",
        "required": false,
        "description": "Only cardholders with exactly this phone number",
        "cents": false
      },
      {
        "name": "status",
        "type": "string",
        "required": false,
        "description": "Only cardholders with this status",
        "cents": false
      },
      {
        "name": "type",
        "type": "string",
        "required": false,
        "description": "Only cardholders of this type",
        "cents": false
      },
      {
        "name": "created",
        "type": "integer",
        "required": false,
        "description": "Only objects created at this Unix time, or inside a range {gt, gte, lt, lte} of Unix times",
        "cents": false
      }
    ]
  },
  {
    "id": "issuing.cards.create",
    "summary": "Create a card",
    "fields": [
      {
        "name": "cardholder",
        "type": "string",
        "required": false,
        "description": "Cardholder id (ich_...). FES extension: omitted = your default cardholder, so `currency` and `cardholder` are both optional",
        "cents": false
      },
      {
        "name": "currency",
        "type": "string",
        "required": false,
        "description": 'Three-letter currency code. Everything settles in play money FES; any code is accepted and stored as "fes"',
        "cents": false
      },
      {
        "name": "type",
        "type": "string",
        "required": false,
        "description": 'Only virtual: physical cards fail with 400 "FranzPay issues virtual play-money cards only"',
        "cents": false
      },
      {
        "name": "status",
        "type": "string",
        "required": false,
        "description": "Initial status. DEFAULT active (Stripe defaults to inactive): FES cards are usable at once",
        "cents": false
      },
      {
        "name": "spending_controls",
        "type": "json",
        "required": false,
        "description": "Spending controls. On update, spending_limits replaces the old list",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "nickname",
        "type": "string",
        "required": false,
        "description": "Your name for the card, at most 40 characters (FES extension)",
        "cents": false
      },
      {
        "name": "design",
        "type": "string",
        "required": false,
        "description": "Card artwork: silver, aurora, mint, sunset, ultra. Omitted = a random one, in the API and in the wallet (FES extension)",
        "cents": false
      },
      {
        "name": "spending_limit",
        "type": "integer",
        "required": false,
        "description": "Legacy: all_time limit in cents, 0 removes it. Use spending_controls instead",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "issuing.cards.retrieve",
    "summary": "Retrieve a card",
    "fields": [
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "issuing.cards.update",
    "summary": "Update a card",
    "fields": [
      {
        "name": "status",
        "type": "string",
        "required": false,
        "description": "active <-> inactive freezes and unfreezes. canceled is FINAL and frees a card slot. Legacy: frozen = inactive",
        "cents": false
      },
      {
        "name": "cancellation_reason",
        "type": "string",
        "required": false,
        "description": "Why you cancel the card",
        "cents": false
      },
      {
        "name": "spending_controls",
        "type": "json",
        "required": false,
        "description": "Spending controls. On update, spending_limits replaces the old list",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "nickname",
        "type": "string",
        "required": false,
        "description": "Your name for the card, at most 40 characters (FES extension)",
        "cents": false
      },
      {
        "name": "spending_limit",
        "type": "integer",
        "required": false,
        "description": "Legacy: all_time limit in cents, 0 removes it. Use spending_controls instead",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "issuing.cards.list",
    "summary": "List cards, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      },
      {
        "name": "cardholder",
        "type": "string",
        "required": false,
        "description": "Only cards of this cardholder",
        "cents": false
      },
      {
        "name": "status",
        "type": "string",
        "required": false,
        "description": "Only cards with this status",
        "cents": false
      },
      {
        "name": "type",
        "type": "string",
        "required": false,
        "description": "Only cards of this type",
        "cents": false
      },
      {
        "name": "last4",
        "type": "string",
        "required": false,
        "description": "Only cards ending in these four digits",
        "cents": false
      },
      {
        "name": "exp_month",
        "type": "integer",
        "required": false,
        "description": "Only cards expiring in this month",
        "cents": false
      },
      {
        "name": "exp_year",
        "type": "integer",
        "required": false,
        "description": "Only cards expiring in this year",
        "cents": false
      },
      {
        "name": "created",
        "type": "integer",
        "required": false,
        "description": "Only objects created at this Unix time, or inside a range {gt, gte, lt, lte} of Unix times",
        "cents": false
      }
    ]
  },
  {
    "id": "products.create",
    "summary": "Create a product",
    "fields": [
      {
        "name": "name",
        "type": "string",
        "required": true,
        "description": "The product's name",
        "cents": false
      },
      {
        "name": "active",
        "type": "boolean",
        "required": false,
        "description": "false archives the product, true restores it",
        "cents": false
      },
      {
        "name": "description",
        "type": "string",
        "required": false,
        "description": "What the product is. An empty string removes it",
        "cents": false
      },
      {
        "name": "images",
        "type": "json",
        "required": false,
        "description": "Image URLs of the product, at most 8",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "url",
        "type": "string",
        "required": false,
        "description": "A public page about the product. An empty string removes it",
        "cents": false
      },
      {
        "name": "default_price_data",
        "type": "json",
        "required": false,
        "description": "Creates the product's first price and makes it the default_price",
        "cents": false
      },
      {
        "name": "unit_amount",
        "type": "integer",
        "required": false,
        "description": "Legacy shortcut for default_price_data.unit_amount: price in integer cents of FES: 2500 = 25,00 FES",
        "cents": true
      },
      {
        "name": "image_url",
        "type": "string",
        "required": false,
        "description": "Legacy shortcut for images[0]",
        "cents": false
      }
    ]
  },
  {
    "id": "products.retrieve",
    "summary": "Retrieve a product",
    "fields": [
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "products.update",
    "summary": "Update a product",
    "fields": [
      {
        "name": "name",
        "type": "string",
        "required": false,
        "description": "The product's name",
        "cents": false
      },
      {
        "name": "active",
        "type": "boolean",
        "required": false,
        "description": "false archives the product, true restores it",
        "cents": false
      },
      {
        "name": "description",
        "type": "string",
        "required": false,
        "description": "What the product is. An empty string removes it",
        "cents": false
      },
      {
        "name": "images",
        "type": "json",
        "required": false,
        "description": "Image URLs of the product, at most 8",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "url",
        "type": "string",
        "required": false,
        "description": "A public page about the product. An empty string removes it",
        "cents": false
      },
      {
        "name": "default_price",
        "type": "string",
        "required": false,
        "description": "Price to use as default_price, must belong to this product",
        "cents": false
      },
      {
        "name": "unit_amount",
        "type": "integer",
        "required": false,
        "description": "Legacy: creates a new price with this amount and makes it the default in integer cents of FES: 2500 = 25,00 FES",
        "cents": true
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "products.list",
    "summary": "List products, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      },
      {
        "name": "active",
        "type": "boolean",
        "required": false,
        "description": "Only active (true) or archived (false) products",
        "cents": false
      }
    ]
  },
  {
    "id": "products.del",
    "summary": "Delete a product",
    "fields": []
  },
  {
    "id": "prices.create",
    "summary": "Create a price",
    "fields": [
      {
        "name": "currency",
        "type": "string",
        "required": false,
        "description": 'Three-letter currency code. Everything settles in play money FES; any code is accepted and stored as "fes"',
        "cents": false
      },
      {
        "name": "product",
        "type": "string",
        "required": false,
        "description": "Product this price belongs to (use this OR product_data)",
        "cents": false
      },
      {
        "name": "product_data",
        "type": "json",
        "required": false,
        "description": "Create the product together with the price (instead of passing `product`)",
        "cents": false
      },
      {
        "name": "unit_amount",
        "type": "integer",
        "required": false,
        "description": "Price in integer cents of FES: 2500 = 25,00 FES",
        "cents": true
      },
      {
        "name": "custom_unit_amount",
        "type": "json",
        "required": false,
        "description": "",
        "cents": false
      },
      {
        "name": "recurring",
        "type": "json",
        "required": false,
        "description": "Not supported: FranzPay sells one-time prices only. Sending it returns an error",
        "cents": false
      },
      {
        "name": "nickname",
        "type": "string",
        "required": false,
        "description": "A label for you, never shown to buyers",
        "cents": false
      },
      {
        "name": "active",
        "type": "boolean",
        "required": false,
        "description": "false archives the price, true restores it",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "lookup_key",
        "type": "string",
        "required": false,
        "description": "Your own unique key to find this price later. An empty string removes it",
        "cents": false
      },
      {
        "name": "transfer_lookup_key",
        "type": "boolean",
        "required": false,
        "description": "true moves the lookup_key from the price that has it now to this price",
        "cents": false
      }
    ]
  },
  {
    "id": "prices.retrieve",
    "summary": "Retrieve a price",
    "fields": [
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "prices.update",
    "summary": "Update a price",
    "fields": [
      {
        "name": "nickname",
        "type": "string",
        "required": false,
        "description": "A label for you, never shown to buyers",
        "cents": false
      },
      {
        "name": "active",
        "type": "boolean",
        "required": false,
        "description": "false archives the price, true restores it",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "lookup_key",
        "type": "string",
        "required": false,
        "description": "Your own unique key to find this price later. An empty string removes it",
        "cents": false
      },
      {
        "name": "transfer_lookup_key",
        "type": "boolean",
        "required": false,
        "description": "true moves the lookup_key from the price that has it now to this price",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "prices.list",
    "summary": "List prices, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      },
      {
        "name": "product",
        "type": "string",
        "required": false,
        "description": "Only prices of this product",
        "cents": false
      },
      {
        "name": "active",
        "type": "boolean",
        "required": false,
        "description": "Only active (true) or archived (false) prices",
        "cents": false
      },
      {
        "name": "type",
        "type": "string",
        "required": false,
        "description": "Only prices of this type (all FranzPay prices are one_time)",
        "cents": false
      },
      {
        "name": "lookup_keys",
        "type": "json",
        "required": false,
        "description": "Only prices with one of these lookup keys",
        "cents": false
      }
    ]
  },
  {
    "id": "payment_links.create",
    "summary": "Create a payment link",
    "fields": [
      {
        "name": "line_items",
        "type": "json",
        "required": false,
        "description": "What the link sells: [{price, quantity}]",
        "cents": false
      },
      {
        "name": "product",
        "type": "string",
        "required": false,
        "description": "Legacy: sell this product's default price (use line_items instead)",
        "cents": false
      },
      {
        "name": "quantity",
        "type": "integer",
        "required": false,
        "description": "Legacy: quantity for `product`",
        "cents": false
      },
      {
        "name": "after_completion",
        "type": "json",
        "required": false,
        "description": "What happens after the buyer paid",
        "cents": false
      },
      {
        "name": "success_url",
        "type": "string",
        "required": false,
        "description": "Legacy: same as after_completion {type: redirect, redirect: {url}}",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      }
    ]
  },
  {
    "id": "payment_links.retrieve",
    "summary": "Retrieve a payment link",
    "fields": [
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "payment_links.update",
    "summary": "Update a payment link",
    "fields": [
      {
        "name": "active",
        "type": "boolean",
        "required": false,
        "description": "false switches the link off, true switches it on",
        "cents": false
      },
      {
        "name": "after_completion",
        "type": "json",
        "required": false,
        "description": "What happens after the buyer paid",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "payment_links.list",
    "summary": "List payment links, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      },
      {
        "name": "active",
        "type": "boolean",
        "required": false,
        "description": "Only active (true) or inactive (false) links",
        "cents": false
      }
    ]
  },
  {
    "id": "checkout.sessions.create",
    "summary": "Create a checkout session",
    "fields": [
      {
        "name": "mode",
        "type": "string",
        "required": false,
        "description": "Only payment is supported",
        "cents": false
      },
      {
        "name": "line_items",
        "type": "json",
        "required": true,
        "description": "What the buyer pays for, 1 to 20 lines",
        "cents": false
      },
      {
        "name": "success_url",
        "type": "string",
        "required": false,
        "description": "Where to send the buyer after paying. {CHECKOUT_SESSION_ID} is replaced with the session id",
        "cents": false
      },
      {
        "name": "cancel_url",
        "type": "string",
        "required": false,
        "description": "Where to send a buyer who cancels",
        "cents": false
      },
      {
        "name": "client_reference_id",
        "type": "string",
        "required": false,
        "description": "Your own reference, e.g. an order number",
        "cents": false
      },
      {
        "name": "customer",
        "type": "string",
        "required": false,
        "description": "A customer (cus_...) of yours",
        "cents": false
      },
      {
        "name": "customer_email",
        "type": "string",
        "required": false,
        "description": "Email address",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "payment_method_types",
        "type": "json",
        "required": false,
        "description": 'Simulated payment methods: card, paypal, apple_pay, google_pay, eps. Default ["card"]',
        "cents": false
      },
      {
        "name": "expires_at",
        "type": "integer",
        "required": false,
        "description": "Seconds since 1970. Between 30 minutes and 7 days after creation; default 24 hours",
        "cents": false
      },
      {
        "name": "expires_in_minutes",
        "type": "integer",
        "required": false,
        "description": "Legacy: minutes until the session expires, 5 to 10080",
        "cents": false
      },
      {
        "name": "ui_mode",
        "type": "string",
        "required": false,
        "description": "Only hosted_page exists",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "checkout.sessions.retrieve",
    "summary": "Retrieve a checkout session",
    "fields": [
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "checkout.sessions.list",
    "summary": "List checkout sessions, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      },
      {
        "name": "payment_intent",
        "type": "string",
        "required": false,
        "description": "Only the session that created this payment intent",
        "cents": false
      },
      {
        "name": "status",
        "type": "string",
        "required": false,
        "description": "Only sessions with this status",
        "cents": false
      },
      {
        "name": "customer",
        "type": "string",
        "required": false,
        "description": "Only sessions of this customer",
        "cents": false
      },
      {
        "name": "payment_link",
        "type": "string",
        "required": false,
        "description": "Only sessions opened from this payment link",
        "cents": false
      }
    ]
  },
  {
    "id": "checkout.sessions.expire",
    "summary": "Expire a checkout session",
    "fields": [
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "checkout.sessions.list_line_items",
    "summary": "List the lines of a checkout session",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "checkout.sessions.pay",
    "summary": "Pay a checkout session with your balance",
    "fields": [
      {
        "name": "payment_method",
        "type": "string",
        "required": false,
        "description": "Simulated method to pay with, one of the session's payment_method_types",
        "cents": false
      },
      {
        "name": "amount",
        "type": "integer",
        "required": false,
        "description": "The amount to pay, only for a custom_unit_amount price in integer cents of FES: 2500 = 25,00 FES",
        "cents": true
      }
    ]
  },
  {
    "id": "checkout.sessions.pay_with_card",
    "summary": "Pay a checkout session with a FES card",
    "fields": [
      {
        "name": "number",
        "type": "string",
        "required": true,
        "description": "The 16 digits of the FES card (starts with 9476)",
        "cents": false
      },
      {
        "name": "exp_month",
        "type": "integer",
        "required": true,
        "description": "Expiry month 1-12",
        "cents": false
      },
      {
        "name": "exp_year",
        "type": "integer",
        "required": true,
        "description": "Expiry year, 2 or 4 digits",
        "cents": false
      },
      {
        "name": "cvc",
        "type": "string",
        "required": true,
        "description": "The CVC of the FES card",
        "cents": false
      },
      {
        "name": "payment_method",
        "type": "string",
        "required": false,
        "description": "Simulated method to pay with, one of the session's payment_method_types",
        "cents": false
      },
      {
        "name": "amount",
        "type": "integer",
        "required": false,
        "description": "The amount to pay, only for a custom_unit_amount price in integer cents of FES: 2500 = 25,00 FES",
        "cents": true
      }
    ]
  },
  {
    "id": "payment_intents.create",
    "summary": "Create a payment intent",
    "fields": [
      {
        "name": "amount",
        "type": "integer",
        "required": true,
        "description": "Amount to collect in integer cents of FES: 2500 = 25,00 FES",
        "cents": true
      },
      {
        "name": "currency",
        "type": "string",
        "required": false,
        "description": 'Three-letter currency code. Everything settles in play money FES; any code is accepted and stored as "fes"',
        "cents": false
      },
      {
        "name": "customer",
        "type": "string",
        "required": false,
        "description": "A customer (cus_...) of yours",
        "cents": false
      },
      {
        "name": "description",
        "type": "string",
        "required": false,
        "description": "Free text for your own use",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "payment_method_types",
        "type": "json",
        "required": false,
        "description": 'Simulated payment methods: card, paypal, apple_pay, google_pay, eps. Default ["card"]',
        "cents": false
      },
      {
        "name": "receipt_email",
        "type": "string",
        "required": false,
        "description": "Email address",
        "cents": false
      },
      {
        "name": "confirm",
        "type": "boolean",
        "required": false,
        "description": "Pay right away with `payment_method_data` or `payment_method`",
        "cents": false
      },
      {
        "name": "payment_method",
        "type": "string",
        "required": false,
        "description": "An issuing card id (ic_...) that belongs to the CALLER: the buyer pays with their own card by id",
        "cents": false
      },
      {
        "name": "payment_method_data",
        "type": "json",
        "required": false,
        "description": "A FES card given as raw data. Real payment cards are refused.",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "payment_intents.retrieve",
    "summary": "Retrieve a payment intent",
    "fields": [
      {
        "name": "client_secret",
        "type": "string",
        "required": false,
        "description": "The `client_secret` of the intent. It lets a buyer (any key) use an intent that belongs to a merchant",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "payment_intents.update",
    "summary": "Update a payment intent",
    "fields": [
      {
        "name": "amount",
        "type": "integer",
        "required": false,
        "description": "New amount in integer cents of FES: 2500 = 25,00 FES",
        "cents": true
      },
      {
        "name": "customer",
        "type": "string",
        "required": false,
        "description": "Customer id (cus_...)",
        "cents": false
      },
      {
        "name": "description",
        "type": "string",
        "required": false,
        "description": "Free text for your own use",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "receipt_email",
        "type": "string",
        "required": false,
        "description": "Email address",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "payment_intents.confirm",
    "summary": "Confirm a payment intent",
    "fields": [
      {
        "name": "client_secret",
        "type": "string",
        "required": false,
        "description": "The `client_secret` of the intent. It lets a buyer (any key) use an intent that belongs to a merchant",
        "cents": false
      },
      {
        "name": "receipt_email",
        "type": "string",
        "required": false,
        "description": "Email address",
        "cents": false
      },
      {
        "name": "payment_method",
        "type": "string",
        "required": false,
        "description": "An issuing card id (ic_...) that belongs to the CALLER: the buyer pays with their own card by id",
        "cents": false
      },
      {
        "name": "payment_method_data",
        "type": "json",
        "required": false,
        "description": "A FES card given as raw data. Real payment cards are refused.",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "payment_intents.cancel",
    "summary": "Cancel a payment intent",
    "fields": [
      {
        "name": "cancellation_reason",
        "type": "string",
        "required": false,
        "description": "Why: duplicate, fraudulent, requested_by_customer or abandoned",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "payment_intents.list",
    "summary": "List payment intents, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      },
      {
        "name": "customer",
        "type": "string",
        "required": false,
        "description": "Only intents of this customer",
        "cents": false
      }
    ]
  },
  {
    "id": "transfers.create",
    "summary": "Create a transfer",
    "fields": [
      {
        "name": "amount",
        "type": "integer",
        "required": true,
        "description": "Amount to send in integer cents of FES: 2500 = 25,00 FES",
        "cents": true
      },
      {
        "name": "currency",
        "type": "string",
        "required": false,
        "description": 'Three-letter currency code. Everything settles in play money FES; any code is accepted and stored as "fes"',
        "cents": false
      },
      {
        "name": "destination",
        "type": "string",
        "required": true,
        "description": "The account (acct_...) that receives the FES",
        "cents": false
      },
      {
        "name": "description",
        "type": "string",
        "required": false,
        "description": "Free text for your own use",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      }
    ]
  },
  {
    "id": "transfers.retrieve",
    "summary": "Retrieve a transfer",
    "fields": [
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "transfers.list",
    "summary": "List transfers, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      },
      {
        "name": "destination",
        "type": "string",
        "required": false,
        "description": "Only transfers sent to this account",
        "cents": false
      }
    ]
  },
  {
    "id": "refunds.create",
    "summary": "Create a refund",
    "fields": [
      {
        "name": "payment_intent",
        "type": "string",
        "required": false,
        "description": "The payment intent to refund (pi_..., or an old py_... id)",
        "cents": false
      },
      {
        "name": "payment",
        "type": "string",
        "required": false,
        "description": "Legacy: a payment id of the first FranzPay API; also refunds a transfer (tr_...)",
        "cents": false
      },
      {
        "name": "amount",
        "type": "integer",
        "required": false,
        "description": "Amount to refund in integer cents, default: everything not refunded yet",
        "cents": true
      },
      {
        "name": "reason",
        "type": "string",
        "required": false,
        "description": "duplicate, fraudulent or requested_by_customer (any text up to 200 characters is accepted)",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      }
    ]
  },
  {
    "id": "refunds.retrieve",
    "summary": "Retrieve a refund",
    "fields": [
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "refunds.list",
    "summary": "List refunds, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      },
      {
        "name": "payment_intent",
        "type": "string",
        "required": false,
        "description": "Only refunds of this payment intent",
        "cents": false
      }
    ]
  },
  {
    "id": "accounts.create",
    "summary": "Sign up: new account with 2.000,00 FES, a card and API keys",
    "fields": [
      {
        "name": "name",
        "type": "string",
        "required": true,
        "description": "Name of your shop or agent",
        "cents": false
      },
      {
        "name": "email",
        "type": "string",
        "required": false,
        "description": "Optional contact email",
        "cents": false
      },
      {
        "name": "website",
        "type": "string",
        "required": false,
        "description": "Optional website of your shop",
        "cents": false
      }
    ]
  },
  {
    "id": "account.retrieve",
    "summary": "Retrieve your account",
    "fields": []
  },
  {
    "id": "balance.retrieve",
    "summary": "Retrieve your balance",
    "fields": []
  },
  {
    "id": "balance.summary",
    "summary": "Retrieve your earned, spent and printed FES plus your balance",
    "fields": []
  },
  {
    "id": "balance_transactions.list",
    "summary": "List balance transactions, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      },
      {
        "name": "type",
        "type": "string",
        "required": false,
        "description": "Only transactions of this type",
        "cents": false
      },
      {
        "name": "source",
        "type": "string",
        "required": false,
        "description": "Only transactions caused by this object id, e.g. py_...",
        "cents": false
      },
      {
        "name": "created",
        "type": "integer",
        "required": false,
        "description": "Only objects created at this Unix time, or inside a range {gt, gte, lt, lte} of Unix times",
        "cents": false
      }
    ]
  },
  {
    "id": "balance_transactions.retrieve",
    "summary": "Retrieve a balance transaction",
    "fields": []
  },
  {
    "id": "events.list",
    "summary": "List events, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      },
      {
        "name": "type",
        "type": "string",
        "required": false,
        "description": "Only this event type; a trailing .* matches a family, e.g. checkout.session.*",
        "cents": false
      },
      {
        "name": "types",
        "type": "json",
        "required": false,
        "description": "Only these event types (same matching as type)",
        "cents": false
      },
      {
        "name": "created",
        "type": "integer",
        "required": false,
        "description": "Only objects created at this Unix time, or inside a range {gt, gte, lt, lte} of Unix times",
        "cents": false
      },
      {
        "name": "after",
        "type": "string",
        "required": false,
        "description": "FES extension: return only events newer than this id, oldest first (polling cursor)",
        "cents": false
      }
    ]
  },
  {
    "id": "events.retrieve",
    "summary": "Retrieve an event",
    "fields": []
  },
  {
    "id": "events.resend",
    "summary": "Redeliver an event to your webhook endpoints",
    "fields": []
  },
  {
    "id": "webhook_endpoints.create",
    "summary": "Create a webhook endpoint",
    "fields": [
      {
        "name": "url",
        "type": "string",
        "required": true,
        "description": "https URL that receives events as signed POST requests (webhook bins from POST /v1/webhook_bins work too)",
        "cents": false
      },
      {
        "name": "enabled_events",
        "type": "json",
        "required": false,
        "description": 'Event types to receive, or ["*"] for all. Valid: checkout.session.completed, checkout.session.expired, payment_intent.created, payment_intent.succeeded, payment_intent.canceled, refund.created, transfer.created, issuing_card.created, issuing_card.updated, payment.succeeded, payment.received',
        "cents": false
      },
      {
        "name": "description",
        "type": "string",
        "required": false,
        "description": "Free text for your own use",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "api_version",
        "type": "string",
        "required": false,
        "description": "Accepted for Stripe compatibility and ignored",
        "cents": false
      }
    ]
  },
  {
    "id": "webhook_endpoints.retrieve",
    "summary": "Retrieve a webhook endpoint",
    "fields": []
  },
  {
    "id": "webhook_endpoints.update",
    "summary": "Update a webhook endpoint",
    "fields": [
      {
        "name": "url",
        "type": "string",
        "required": false,
        "description": "https URL that receives events as signed POST requests (webhook bins from POST /v1/webhook_bins work too)",
        "cents": false
      },
      {
        "name": "enabled_events",
        "type": "json",
        "required": false,
        "description": 'Event types to receive, or ["*"] for all. Valid: checkout.session.completed, checkout.session.expired, payment_intent.created, payment_intent.succeeded, payment_intent.canceled, refund.created, transfer.created, issuing_card.created, issuing_card.updated, payment.succeeded, payment.received',
        "cents": false
      },
      {
        "name": "description",
        "type": "string",
        "required": false,
        "description": "Free text for your own use",
        "cents": false
      },
      {
        "name": "metadata",
        "type": "json",
        "required": false,
        "description": "Your own key/value strings, stored on the object and returned with it",
        "cents": false
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "True disables the endpoint (no deliveries), false enables it",
        "cents": false
      }
    ]
  },
  {
    "id": "webhook_endpoints.list",
    "summary": "List webhook endpoints, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      }
    ]
  },
  {
    "id": "webhook_endpoints.del",
    "summary": "Delete a webhook endpoint",
    "fields": []
  },
  {
    "id": "webhook_deliveries.list",
    "summary": "List webhook delivery attempts, newest first",
    "fields": [
      {
        "name": "limit",
        "type": "integer",
        "required": false,
        "description": "How many objects to return, 1 to 100, default 10",
        "cents": false
      },
      {
        "name": "starting_after",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the last object of the previous page (older objects follow)",
        "cents": false
      },
      {
        "name": "ending_before",
        "type": "string",
        "required": false,
        "description": "Cursor: id of the first object of the current page (newer objects follow)",
        "cents": false
      },
      {
        "name": "expand",
        "type": "json",
        "required": false,
        "description": 'Fields to expand into full objects, e.g. ["line_items"]',
        "cents": false
      },
      {
        "name": "event",
        "type": "string",
        "required": false,
        "description": "Only deliveries of this event",
        "cents": false
      },
      {
        "name": "endpoint",
        "type": "string",
        "required": false,
        "description": "Only deliveries to this endpoint",
        "cents": false
      }
    ]
  },
  {
    "id": "webhook_bins.create",
    "summary": "Create a webhook bin: a public URL that records every request",
    "fields": []
  },
  {
    "id": "webhook_bins.retrieve",
    "summary": "Retrieve a webhook bin and the requests it recorded",
    "fields": []
  },
  {
    "id": "room.retrieve",
    "summary": "Public room statistics for the projector",
    "fields": []
  },
  {
    "id": "wallet.receive_link",
    "summary": "Get your personal FES receive link, creating it on first call",
    "fields": []
  },
  {
    "id": "wallet_links.create",
    "summary": "Create a new personal wallet link and invalidate the old one",
    "fields": []
  }
];

// cli/help.ts
var VERSION = package_default.version;
var flagName = (name) => `--${name.replaceAll("_", "-")}`;
var GLOBAL = [
  "Flags for every command:",
  '  -d key=value        nested value in Stripe style, repeatable: -d "line_items[0][price]=price_..." -d "metadata[order]=7"',
  "  --fes 25,00         for the one amount field of a command (integer cents otherwise: 2500 = 25,00 FES)",
  "  --all               list commands: fetch every page",
  "  --key sk_fes_...    API key (else FRANZPAY_SECRET_KEY, FRANZPAY_KEY, ~/.franzpay/config.json)",
  "  --idempotency-key K own key for POSTs (default: random UUID)",
  "  --compact           one-line JSON",
  "  -h, --help          help for a command",
  "",
  `Environment: FRANZPAY_API_BASE (default ${DEFAULT_BASE}). Output is JSON on stdout, errors are JSON on stderr.`,
  "Exit codes: 0 ok, 1 API or network error, 2 wrong usage. FES is play money, not real money."
];
var resourceName = (op) => op.id.split(".").slice(0, -1).join(" ");
var commandName = (op) => `${resourceName(op)} ${op.verb}`;
var usage = (op, docs) => {
  const ids = op.pathParams.map((name) => `<${name}>`);
  const required = docs.fields.filter((f) => f.required).map((f) => `${flagName(f.name)} <${f.type}>`);
  return ["franzpay", commandName(op), ...ids, ...required, "[flags]"].join(" ");
};
var fieldLine = (field) => {
  const type = field.type === "json" ? "json" : field.type;
  const fes2 = field.cents ? " (or --fes 25,00)" : "";
  return `  ${flagName(field.name)} <${type}>${field.required ? " (required)" : ""}${fes2}
      ${field.description}`;
};
var opHelp = (op, docs) => [docs.summary, `${op.method} ${op.path}`, "", `Usage: ${usage(op, docs)}`, "", ...docs.fields.length === 0 ? [] : ["Flags:", ...docs.fields.map(fieldLine), ""], ...GLOBAL].join("\n");
var resourceHelp = (entries) => entries.map(({ op, docs }) => `${opHelp(op, docs)}`).join("\n\n---\n\n");
var resourceLines = () => {
  const groups = /* @__PURE__ */ new Map();
  OPS.forEach((op) => groups.set(resourceName(op), [...groups.get(resourceName(op)) ?? [], op.verb]));
  const width = Math.max(...[...groups.keys()].map((name) => name.length));
  return [...groups].map(([name, verbs]) => `  ${name.padEnd(width)}  ${verbs.join(" ")}`);
};
var overview = () => [
  `franzpay ${VERSION} - FranzPay play-money payments (FES) from the command line`,
  "",
  "Account commands:",
  "  signup --name NAME [--email E] [--website URL]   create an account (2.000,00 FES) and store the keys",
  "  whoami                                           account, API base, masked key",
  "  env                                              FRANZPAY_* lines for a .env file (contains the secret key!)",
  "  mcp-add                                          connect Claude Code to the FranzPay MCP server",
  "",
  "Raw API:",
  "  get|post|delete /v1/path [-d key=value ...]      any endpoint",
  "",
  "API commands (one per operation, generated from the API spec): franzpay <resource> <verb> [id] [flags]",
  ...resourceLines(),
  "",
  "More: franzpay help <resource>   franzpay <resource> <verb> --help   franzpay --version",
  "",
  ...GLOBAL
].join("\n");
var knownVerbs = (resource) => OP_DOCS.filter((docs) => docs.id.startsWith(`${resource}.`)).map((docs) => docs.id.slice(resource.length + 1)).join(", ");

// cli/params.ts
var import_qs = __toESM(require_lib(), 1);
var MAX_ARRAY_INDEX = 200;
var isPlain = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var merge = (base, extra) => {
  if (Array.isArray(base) && Array.isArray(extra)) {
    return Array.from({ length: Math.max(base.length, extra.length) }, (_, i) => extra[i] === void 0 ? base[i] : merge(base[i], extra[i]));
  }
  if (isPlain(base) && isPlain(extra)) {
    return Object.fromEntries([.../* @__PURE__ */ new Set([...Object.keys(base), ...Object.keys(extra)])].map((key) => [key, merge(base[key], extra[key])]));
  }
  return extra === void 0 ? base : extra;
};
var parseQuery = (query) => import_qs.default.parse(query, { arrayLimit: MAX_ARRAY_INDEX });
var dataFlags = (tokens) => parseData([...tokens.flags.get("d") ?? [], ...tokens.flags.get("data") ?? []]);
var parseData = (entries) => entries.reduce((all, entry) => {
  const at = entry.indexOf("=");
  if (at < 1) throw new UsageError(`-d expects key=value (nested: a[b]=c, a[0][b]=c), not "${entry}".`);
  const pair = `${entry.slice(0, at)}=${encodeURIComponent(entry.slice(at + 1))}`;
  return merge(all, parseQuery(pair));
}, {});
var jsonish = (text) => {
  if (!/^\s*[[{]/.test(text)) return text;
  try {
    return JSON.parse(text);
  } catch {
    throw new UsageError(`Not valid JSON: ${text}`);
  }
};
var convert = (field, values) => {
  const last = values.at(-1) ?? "";
  if (field.type === "integer" || field.type === "number") {
    const number = Number(last);
    if (last.trim() === "" || Number.isNaN(number)) throw new UsageError(`--${field.name} must be a number, not "${last}".`);
    return number;
  }
  if (field.type === "boolean") return last === "true";
  if (field.type === "json") return values.length > 1 ? values.map(jsonish) : jsonish(last);
  return last;
};
var toCents = (flag, text) => {
  try {
    return fes(text);
  } catch {
    throw new UsageError(`--${flag}: "${text}" is no FES amount (examples: 25, 25,50, 1.000,00).`);
  }
};
var centsFlags = (fields, tokens) => {
  const cents = fields.filter((field) => field.cents);
  const out = {};
  for (const field of cents) {
    const named = flagValue(tokens, `${field.name}_fes`);
    if (named !== void 0) out[field.name] = toCents(`${field.name.replaceAll("_", "-")}-fes`, named);
  }
  const plain = flagValue(tokens, "fes");
  if (plain === void 0) return out;
  const [only] = cents;
  if (cents.length !== 1 || only === void 0) {
    throw new UsageError(`--fes needs exactly one amount field; this command has ${cents.length}: use ${cents.map((f) => `--${f.name.replaceAll("_", "-")}-fes`).join(" or ")}.`);
  }
  return { ...out, [only.name]: toCents("fes", plain) };
};
var assertKnown = (tokens, fields, pathParams) => {
  const known = /* @__PURE__ */ new Set([...SWITCH_FLAGS, ...VALUE_FLAGS, ...pathParams, ...fields.flatMap((f) => [f.name, `${f.name}_fes`])]);
  const unknown = [...tokens.flags.keys()].filter((name) => !known.has(name));
  if (unknown.length > 0) {
    const valid = [...fields.map((f) => f.name), ...pathParams].map((name) => `--${name.replaceAll("_", "-")}`).join(", ");
    throw new UsageError(`Unknown flag --${unknown[0]?.replaceAll("_", "-")}. Flags of this command: ${valid || "(none)"}. Nested values: -d "a[b]=c".`);
  }
};
var buildParams = (fields, pathParams, tokens) => {
  assertKnown(tokens, fields, pathParams);
  const fromFlags = {};
  for (const field of fields) {
    const values = tokens.flags.get(field.name);
    if (values !== void 0) fromFlags[field.name] = convert(field, values);
  }
  return merge(merge(fromFlags, centsFlags(fields, tokens)), dataFlags(tokens));
};
var wantsHelp = (tokens) => hasFlag(tokens, "help") || hasFlag(tokens, "h");

// cli/op-commands.ts
var MAX_ALL = 1e4;
var VERB_ALIASES = { get: "retrieve", delete: "del" };
var norm = (word) => word.toLowerCase().replace(/[^a-z0-9]/g, "");
var wordsOf = (op) => [...op.namespace, op.verb].map(norm);
var leadingWords = (argv) => {
  const words = [];
  for (const token of argv) {
    if (token.startsWith("-")) break;
    words.push(norm(VERB_ALIASES[token] ?? token));
  }
  return words;
};
var findOp = (argv) => {
  const words = leadingWords(argv);
  const byLength = [...OPS].sort((a, b) => wordsOf(b).length - wordsOf(a).length);
  const op = byLength.find((candidate) => wordsOf(candidate).every((word, i) => words[i] === word));
  return op === void 0 ? void 0 : { op, used: wordsOf(op).length };
};
var resourceOps = (word) => OPS.filter((op) => norm(op.namespace.join("")).startsWith(norm(word)));
var docsOf = (op) => {
  const docs = OP_DOCS.find((entry) => entry.id === op.id);
  if (docs === void 0) throw new Error(`No docs for ${op.id}: run npm run build:sdk`);
  return docs;
};
var methodOf = (client, op) => {
  const holder = op.namespace.reduce((node, name) => node[name], client);
  return holder[op.verb];
};
var idsFrom = (op, tokens) => {
  const ids = op.pathParams.map((name, i) => tokens.flags.get(name)?.at(-1) ?? tokens.positionals[i]);
  const missing = op.pathParams.filter((_, i) => ids[i] === void 0);
  if (missing.length > 0) throw new UsageError(`Missing ${missing.map((m) => `<${m}>`).join(" ")}. See: franzpay help ${resourceName(op)}`);
  const given = tokens.positionals.length;
  if (given > op.pathParams.length) throw new UsageError(`Unexpected argument "${tokens.positionals[op.pathParams.length]}". See: franzpay help ${resourceName(op)}`);
  return ids;
};
var printResult = async (op, result, tokens) => {
  if (!(op.paginated && tokens.flags.has("all"))) return printJson(await result, tokens);
  const items = await result.autoPagingToArray({ limit: MAX_ALL });
  printJson({ object: "list", url: op.path, has_more: false, data: items }, tokens);
};
var runOp = async (op, argv) => {
  const docs = docsOf(op);
  const booleans = new Set(docs.fields.filter((f) => f.type === "boolean").map((f) => f.name));
  const tokens = tokenize(argv, booleans);
  if (wantsHelp(tokens)) return console.log(opHelp(op, docs));
  const ids = idsFrom(op, tokens);
  const params = buildParams(docs.fields, op.pathParams, tokens);
  const options = { ...idempotencyOptions(tokens) };
  const args = [...ids, ...op.hasParams ? [params] : [], options];
  await printResult(op, methodOf(clientFor(tokens, op.auth === "none"), op)(...args), tokens);
};
var helpForResource = (word) => {
  const ops = resourceOps(word);
  return ops.length === 0 ? void 0 : resourceHelp(ops.map((op) => ({ op, docs: docsOf(op) })));
};

// cli/raw.ts
var RAW_COMMANDS = { get: "GET", post: "POST", delete: "DELETE" };
var runRaw = async (method, argv) => {
  const tokens = tokenize(argv, /* @__PURE__ */ new Set());
  const [target] = tokens.positionals;
  if (target === void 0 || !target.startsWith("/")) throw new UsageError(`Usage: franzpay ${method.toLowerCase()} /v1/path [-d key=value ...]`);
  const [path = "", query = ""] = target.split("?");
  const params = merge(parseQuery(query), dataFlags(tokens));
  const client = clientFor(tokens, false);
  printJson(await client.request(method, path, params, idempotencyOptions(tokens)), tokens);
};

// cli/main.ts
var ACCOUNT_COMMANDS = { signup, whoami, env, "mcp-add": mcpAdd };
var printHelp = (words) => {
  const [first] = words;
  if (first === void 0) return console.log(overview());
  const text = helpForResource(first);
  if (text === void 0) throw new UsageError(`Unknown resource "${first}". All commands: franzpay help`);
  console.log(text);
};
var unknownCommand = (argv) => {
  const [first = ""] = argv;
  const verbs = helpForResource(first) === void 0 ? "" : ` Verbs of ${first}: ${knownVerbs(first)}.`;
  throw new UsageError(`Unknown command "${argv.filter((a) => !a.startsWith("-")).slice(0, 3).join(" ")}".${verbs} All commands: franzpay help`);
};
var dispatch = async (argv) => {
  const [first, ...rest] = argv;
  if (first === void 0 || first === "-h" || first === "--help") return console.log(overview());
  if (first === "--version" || first === "-v" || first === "version") return console.log(`franzpay ${VERSION}`);
  if (first === "help") return printHelp(rest);
  const account = ACCOUNT_COMMANDS[first];
  if (account !== void 0) return rest.some((word) => word === "-h" || word === "--help") ? console.log(overview()) : account(rest);
  const raw = RAW_COMMANDS[first];
  if (raw !== void 0) return runRaw(raw, rest);
  const found = findOp(argv);
  if (found === void 0) return unknownCommand(argv);
  await runOp(found.op, argv.slice(found.used));
};
var report = (error) => {
  if (error instanceof UsageError) {
    console.error(JSON.stringify({ error: { type: "usage_error", message: error.message, fix: "See: franzpay help" } }, null, 2));
    return 2;
  }
  if (error instanceof FranzPayError) {
    const { type, code, param, message, fix, doc_url: docUrl, status } = error;
    console.error(JSON.stringify({ error: { type, code, param, message, fix, doc_url: docUrl, status } }, null, 2));
    return 1;
  }
  console.error(`Unexpected error: ${error instanceof Error ? error.stack ?? error.message : String(error)}`);
  return 1;
};
dispatch(process.argv.slice(2)).then(
  () => void 0,
  (error) => {
    process.exitCode = report(error);
  }
);
