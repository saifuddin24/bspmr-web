import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import { createHead as createHead$1 } from 'unhead/server';
import { u as unref } from '../_/vue.mjs';
import { DeprecationsPlugin } from 'unhead/legacy';
import { PromisesPlugin, TemplateParamsPlugin, AliasSortingPlugin } from 'unhead/plugins';
import http, { Server as Server$1 } from 'node:http';
import https, { Server } from 'node:https';
import { EventEmitter } from 'node:events';
import { Buffer as Buffer$1 } from 'node:buffer';
import { promises, existsSync } from 'node:fs';
import { resolve as resolve$1, dirname as dirname$1, join } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const suspectProtoRx = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
const suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
const JsonSigRx = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
function jsonParseTransform(key, value) {
  if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
    warnKeyDropped(key);
    return;
  }
  return value;
}
function warnKeyDropped(key) {
  console.warn(`[destr] Dropping "${key}" key to prevent prototype pollution.`);
}
function destr(value, options = {}) {
  if (typeof value !== "string") {
    return value;
  }
  if (value[0] === '"' && value[value.length - 1] === '"' && value.indexOf("\\") === -1) {
    return value.slice(1, -1);
  }
  const _value = value.trim();
  if (_value.length <= 9) {
    switch (_value.toLowerCase()) {
      case "true": {
        return true;
      }
      case "false": {
        return false;
      }
      case "undefined": {
        return void 0;
      }
      case "null": {
        return null;
      }
      case "nan": {
        return Number.NaN;
      }
      case "infinity": {
        return Number.POSITIVE_INFINITY;
      }
      case "-infinity": {
        return Number.NEGATIVE_INFINITY;
      }
    }
  }
  if (!JsonSigRx.test(value)) {
    if (options.strict) {
      throw new SyntaxError("[destr] Invalid JSON");
    }
    return value;
  }
  try {
    if (suspectProtoRx.test(value) || suspectConstructorRx.test(value)) {
      if (options.strict) {
        throw new Error("[destr] Possible prototype pollution");
      }
      return JSON.parse(value, jsonParseTransform);
    }
    return JSON.parse(value);
  } catch (error) {
    if (options.strict) {
      throw error;
    }
    return value;
  }
}

const HASH_RE$1 = /#/g;
const AMPERSAND_RE = /&/g;
const SLASH_RE = /\//g;
const EQUAL_RE = /=/g;
const PLUS_RE = /\+/g;
const ENC_CARET_RE = /%5e/gi;
const ENC_BACKTICK_RE = /%60/gi;
const ENC_PIPE_RE$1 = /%7c/gi;
const ENC_SPACE_RE = /%20/gi;
const ENC_SLASH_RE = /%2f/gi;
function encode(text) {
  return encodeURI("" + text).replace(ENC_PIPE_RE$1, "|");
}
function encodeQueryValue(input) {
  return encode(typeof input === "string" ? input : JSON.stringify(input)).replace(PLUS_RE, "%2B").replace(ENC_SPACE_RE, "+").replace(HASH_RE$1, "%23").replace(AMPERSAND_RE, "%26").replace(ENC_BACKTICK_RE, "`").replace(ENC_CARET_RE, "^").replace(SLASH_RE, "%2F");
}
function encodeQueryKey(text) {
  return encodeQueryValue(text).replace(EQUAL_RE, "%3D");
}
function decode$2(text = "") {
  try {
    return decodeURIComponent("" + text);
  } catch {
    return "" + text;
  }
}
function decodePath(text) {
  return decode$2(text.replace(ENC_SLASH_RE, "%252F"));
}
function decodeQueryKey(text) {
  return decode$2(text.replace(PLUS_RE, " "));
}
function decodeQueryValue(text) {
  return decode$2(text.replace(PLUS_RE, " "));
}

function parseQuery(parametersString = "") {
  const object = /* @__PURE__ */ Object.create(null);
  if (parametersString[0] === "?") {
    parametersString = parametersString.slice(1);
  }
  for (const parameter of parametersString.split("&")) {
    const s = parameter.match(/([^=]+)=?(.*)/) || [];
    if (s.length < 2) {
      continue;
    }
    const key = decodeQueryKey(s[1]);
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = decodeQueryValue(s[2] || "");
    if (object[key] === void 0) {
      object[key] = value;
    } else if (Array.isArray(object[key])) {
      object[key].push(value);
    } else {
      object[key] = [object[key], value];
    }
  }
  return object;
}
function encodeQueryItem(key, value) {
  if (typeof value === "number" || typeof value === "boolean") {
    value = String(value);
  }
  if (!value) {
    return encodeQueryKey(key);
  }
  if (Array.isArray(value)) {
    return value.map(
      (_value) => `${encodeQueryKey(key)}=${encodeQueryValue(_value)}`
    ).join("&");
  }
  return `${encodeQueryKey(key)}=${encodeQueryValue(value)}`;
}
function stringifyQuery(query) {
  return Object.keys(query).filter((k) => query[k] !== void 0).map((k) => encodeQueryItem(k, query[k])).filter(Boolean).join("&");
}

const PROTOCOL_STRICT_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/;
const PROTOCOL_REGEX = /^[\s\w\0+.-]{2,}:([/\\]{2})?/;
const PROTOCOL_RELATIVE_REGEX = /^([/\\]\s*){2,}[^/\\]/;
const PROTOCOL_SCRIPT_RE = /^[\s\0]*(blob|data|javascript|vbscript):$/i;
const TRAILING_SLASH_RE = /\/$|\/\?|\/#/;
const JOIN_LEADING_SLASH_RE = /^\.?\//;
function hasProtocol(inputString, opts = {}) {
  if (typeof opts === "boolean") {
    opts = { acceptRelative: opts };
  }
  if (opts.strict) {
    return PROTOCOL_STRICT_REGEX.test(inputString);
  }
  return PROTOCOL_REGEX.test(inputString) || (opts.acceptRelative ? PROTOCOL_RELATIVE_REGEX.test(inputString) : false);
}
function isScriptProtocol(protocol) {
  return !!protocol && PROTOCOL_SCRIPT_RE.test(protocol);
}
function hasTrailingSlash(input = "", respectQueryAndFragment) {
  if (!respectQueryAndFragment) {
    return input.endsWith("/");
  }
  return TRAILING_SLASH_RE.test(input);
}
function withoutTrailingSlash(input = "", respectQueryAndFragment) {
  if (!respectQueryAndFragment) {
    return (hasTrailingSlash(input) ? input.slice(0, -1) : input) || "/";
  }
  if (!hasTrailingSlash(input, true)) {
    return input || "/";
  }
  let path = input;
  let fragment = "";
  const fragmentIndex = input.indexOf("#");
  if (fragmentIndex !== -1) {
    path = input.slice(0, fragmentIndex);
    fragment = input.slice(fragmentIndex);
  }
  const [s0, ...s] = path.split("?");
  const cleanPath = s0.endsWith("/") ? s0.slice(0, -1) : s0;
  return (cleanPath || "/") + (s.length > 0 ? `?${s.join("?")}` : "") + fragment;
}
function withTrailingSlash(input = "", respectQueryAndFragment) {
  if (!respectQueryAndFragment) {
    return input.endsWith("/") ? input : input + "/";
  }
  if (hasTrailingSlash(input, true)) {
    return input || "/";
  }
  let path = input;
  let fragment = "";
  const fragmentIndex = input.indexOf("#");
  if (fragmentIndex !== -1) {
    path = input.slice(0, fragmentIndex);
    fragment = input.slice(fragmentIndex);
    if (!path) {
      return fragment;
    }
  }
  const [s0, ...s] = path.split("?");
  return s0 + "/" + (s.length > 0 ? `?${s.join("?")}` : "") + fragment;
}
function hasLeadingSlash(input = "") {
  return input.startsWith("/");
}
function withLeadingSlash(input = "") {
  return hasLeadingSlash(input) ? input : "/" + input;
}
function withBase(input, base) {
  if (isEmptyURL(base) || hasProtocol(input)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (input.startsWith(_base)) {
    const nextChar = input[_base.length];
    if (!nextChar || nextChar === "/" || nextChar === "?") {
      return input;
    }
  }
  return joinURL(_base, input);
}
function withoutBase(input, base) {
  if (isEmptyURL(base)) {
    return input;
  }
  const _base = withoutTrailingSlash(base);
  if (!input.startsWith(_base)) {
    return input;
  }
  const nextChar = input[_base.length];
  if (nextChar && nextChar !== "/" && nextChar !== "?") {
    return input;
  }
  const trimmed = input.slice(_base.length).replace(/^\/+/, "");
  return "/" + trimmed;
}
function withQuery(input, query) {
  const parsed = parseURL(input);
  const mergedQuery = { ...parseQuery(parsed.search), ...query };
  parsed.search = stringifyQuery(mergedQuery);
  return stringifyParsedURL(parsed);
}
function getQuery(input) {
  return parseQuery(parseURL(input).search);
}
function isEmptyURL(url) {
  return !url || url === "/";
}
function isNonEmptyURL(url) {
  return url && url !== "/";
}
function joinURL(base, ...input) {
  let url = base || "";
  for (const segment of input.filter((url2) => isNonEmptyURL(url2))) {
    if (url) {
      const _segment = segment.replace(JOIN_LEADING_SLASH_RE, "");
      url = withTrailingSlash(url) + _segment;
    } else {
      url = segment;
    }
  }
  return url;
}
function joinRelativeURL(..._input) {
  const JOIN_SEGMENT_SPLIT_RE = /\/(?!\/)/;
  const input = _input.filter(Boolean);
  const segments = [];
  let segmentsDepth = 0;
  for (const i of input) {
    if (!i || i === "/") {
      continue;
    }
    for (const [sindex, s] of i.split(JOIN_SEGMENT_SPLIT_RE).entries()) {
      if (!s || s === ".") {
        continue;
      }
      if (s === "..") {
        if (segments.length === 1 && hasProtocol(segments[0])) {
          continue;
        }
        segments.pop();
        segmentsDepth--;
        continue;
      }
      if (sindex === 1 && segments[segments.length - 1]?.endsWith(":/")) {
        segments[segments.length - 1] += "/" + s;
        continue;
      }
      segments.push(s);
      segmentsDepth++;
    }
  }
  let url = segments.join("/");
  if (segmentsDepth >= 0) {
    if (input[0]?.startsWith("/") && !url.startsWith("/")) {
      url = "/" + url;
    } else if (input[0]?.startsWith("./") && !url.startsWith("./")) {
      url = "./" + url;
    }
  } else {
    url = "../".repeat(-1 * segmentsDepth) + url;
  }
  if (input[input.length - 1]?.endsWith("/") && !url.endsWith("/")) {
    url += "/";
  }
  return url;
}

const protocolRelative = Symbol.for("ufo:protocolRelative");
function parseURL(input = "", defaultProto) {
  const _specialProtoMatch = input.match(
    /^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i
  );
  if (_specialProtoMatch) {
    const [, _proto, _pathname = ""] = _specialProtoMatch;
    return {
      protocol: _proto.toLowerCase(),
      pathname: _pathname,
      href: _proto + _pathname,
      auth: "",
      host: "",
      search: "",
      hash: ""
    };
  }
  if (!hasProtocol(input, { acceptRelative: true })) {
    return defaultProto ? parseURL(defaultProto + input) : parsePath(input);
  }
  const [, protocol = "", auth, hostAndPath = ""] = input.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
  let [, host = "", path = ""] = hostAndPath.match(/([^#/?]*)(.*)?/) || [];
  if (protocol === "file:") {
    path = path.replace(/\/(?=[A-Za-z]:)/, "");
  }
  const { pathname, search, hash } = parsePath(path);
  return {
    protocol: protocol.toLowerCase(),
    auth: auth ? auth.slice(0, Math.max(0, auth.length - 1)) : "",
    host,
    pathname,
    search,
    hash,
    [protocolRelative]: !protocol
  };
}
function parsePath(input = "") {
  const [pathname = "", search = "", hash = ""] = (input.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
  return {
    pathname,
    search,
    hash
  };
}
function stringifyParsedURL(parsed) {
  const pathname = parsed.pathname || "";
  const search = parsed.search ? (parsed.search.startsWith("?") ? "" : "?") + parsed.search : "";
  const hash = parsed.hash || "";
  const auth = parsed.auth ? parsed.auth + "@" : "";
  const host = parsed.host || "";
  const proto = parsed.protocol || parsed[protocolRelative] ? (parsed.protocol || "") + "//" : "";
  return proto + auth + host + pathname + search + hash;
}

const NullObject$1 = /* @__PURE__ */ (() => {
  const C = function() {
  };
  C.prototype = /* @__PURE__ */ Object.create(null);
  return C;
})();
function parse$1(str, options) {
  if (typeof str !== "string") {
    throw new TypeError("argument str must be a string");
  }
  const obj = new NullObject$1();
  const opt = {};
  const dec = opt.decode || decode$1;
  let index = 0;
  while (index < str.length) {
    const eqIdx = str.indexOf("=", index);
    if (eqIdx === -1) {
      break;
    }
    let endIdx = str.indexOf(";", index);
    if (endIdx === -1) {
      endIdx = str.length;
    } else if (endIdx < eqIdx) {
      index = str.lastIndexOf(";", eqIdx - 1) + 1;
      continue;
    }
    const key = str.slice(index, eqIdx).trim();
    if (opt?.filter && !opt?.filter(key)) {
      index = endIdx + 1;
      continue;
    }
    if (void 0 === obj[key]) {
      let val = str.slice(eqIdx + 1, endIdx).trim();
      if (val.codePointAt(0) === 34) {
        val = val.slice(1, -1);
      }
      obj[key] = tryDecode(val, dec);
    }
    index = endIdx + 1;
  }
  return obj;
}
function decode$1(str) {
  return str.includes("%") ? decodeURIComponent(str) : str;
}
function tryDecode(str, decode2) {
  try {
    return decode2(str);
  } catch {
    return str;
  }
}

const fieldContentRegExp = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;
function serialize$3(name, value, options) {
  const opt = options || {};
  const enc = opt.encode || encodeURIComponent;
  if (typeof enc !== "function") {
    throw new TypeError("option encode is invalid");
  }
  if (!fieldContentRegExp.test(name)) {
    throw new TypeError("argument name is invalid");
  }
  const encodedValue = enc(value);
  if (encodedValue && !fieldContentRegExp.test(encodedValue)) {
    throw new TypeError("argument val is invalid");
  }
  let str = name + "=" + encodedValue;
  if (void 0 !== opt.maxAge && opt.maxAge !== null) {
    const maxAge = opt.maxAge - 0;
    if (Number.isNaN(maxAge) || !Number.isFinite(maxAge)) {
      throw new TypeError("option maxAge is invalid");
    }
    str += "; Max-Age=" + Math.floor(maxAge);
  }
  if (opt.domain) {
    if (!fieldContentRegExp.test(opt.domain)) {
      throw new TypeError("option domain is invalid");
    }
    str += "; Domain=" + opt.domain;
  }
  if (opt.path) {
    if (!fieldContentRegExp.test(opt.path)) {
      throw new TypeError("option path is invalid");
    }
    str += "; Path=" + opt.path;
  }
  if (opt.expires) {
    if (!isDate$1(opt.expires) || Number.isNaN(opt.expires.valueOf())) {
      throw new TypeError("option expires is invalid");
    }
    str += "; Expires=" + opt.expires.toUTCString();
  }
  if (opt.httpOnly) {
    str += "; HttpOnly";
  }
  if (opt.secure) {
    str += "; Secure";
  }
  if (opt.priority) {
    const priority = typeof opt.priority === "string" ? opt.priority.toLowerCase() : opt.priority;
    switch (priority) {
      case "low": {
        str += "; Priority=Low";
        break;
      }
      case "medium": {
        str += "; Priority=Medium";
        break;
      }
      case "high": {
        str += "; Priority=High";
        break;
      }
      default: {
        throw new TypeError("option priority is invalid");
      }
    }
  }
  if (opt.sameSite) {
    const sameSite = typeof opt.sameSite === "string" ? opt.sameSite.toLowerCase() : opt.sameSite;
    switch (sameSite) {
      case true: {
        str += "; SameSite=Strict";
        break;
      }
      case "lax": {
        str += "; SameSite=Lax";
        break;
      }
      case "strict": {
        str += "; SameSite=Strict";
        break;
      }
      case "none": {
        str += "; SameSite=None";
        break;
      }
      default: {
        throw new TypeError("option sameSite is invalid");
      }
    }
  }
  if (opt.partitioned) {
    str += "; Partitioned";
  }
  return str;
}
function isDate$1(val) {
  return Object.prototype.toString.call(val) === "[object Date]" || val instanceof Date;
}

function parseSetCookie$1(setCookieValue, options) {
  const parts = (setCookieValue || "").split(";").filter((str) => typeof str === "string" && !!str.trim());
  const nameValuePairStr = parts.shift() || "";
  const parsed = _parseNameValuePair(nameValuePairStr);
  const name = parsed.name;
  let value = parsed.value;
  try {
    value = options?.decode === false ? value : (options?.decode || decodeURIComponent)(value);
  } catch {
  }
  const cookie = {
    name,
    value
  };
  for (const part of parts) {
    const sides = part.split("=");
    const partKey = (sides.shift() || "").trimStart().toLowerCase();
    const partValue = sides.join("=");
    switch (partKey) {
      case "expires": {
        cookie.expires = new Date(partValue);
        break;
      }
      case "max-age": {
        cookie.maxAge = Number.parseInt(partValue, 10);
        break;
      }
      case "secure": {
        cookie.secure = true;
        break;
      }
      case "httponly": {
        cookie.httpOnly = true;
        break;
      }
      case "samesite": {
        cookie.sameSite = partValue;
        break;
      }
      default: {
        cookie[partKey] = partValue;
      }
    }
  }
  return cookie;
}
function _parseNameValuePair(nameValuePairStr) {
  let name = "";
  let value = "";
  const nameValueArr = nameValuePairStr.split("=");
  if (nameValueArr.length > 1) {
    name = nameValueArr.shift();
    value = nameValueArr.join("=");
  } else {
    value = nameValuePairStr;
  }
  return { name, value };
}

const NODE_TYPES = {
  NORMAL: 0,
  WILDCARD: 1,
  PLACEHOLDER: 2
};

function createRouter$1(options = {}) {
  const ctx = {
    options,
    rootNode: createRadixNode(),
    staticRoutesMap: {}
  };
  const normalizeTrailingSlash = (p) => options.strictTrailingSlash ? p : p.replace(/\/$/, "") || "/";
  if (options.routes) {
    for (const path in options.routes) {
      insert(ctx, normalizeTrailingSlash(path), options.routes[path]);
    }
  }
  return {
    ctx,
    lookup: (path) => lookup(ctx, normalizeTrailingSlash(path)),
    insert: (path, data) => insert(ctx, normalizeTrailingSlash(path), data),
    remove: (path) => remove(ctx, normalizeTrailingSlash(path))
  };
}
function lookup(ctx, path) {
  const staticPathNode = ctx.staticRoutesMap[path];
  if (staticPathNode) {
    return staticPathNode.data;
  }
  const sections = path.split("/");
  const params = {};
  let paramsFound = false;
  let wildcardNode = null;
  let node = ctx.rootNode;
  let wildCardParam = null;
  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    if (node.wildcardChildNode !== null) {
      wildcardNode = node.wildcardChildNode;
      wildCardParam = sections.slice(i).join("/");
    }
    const nextNode = node.children.get(section);
    if (nextNode === void 0) {
      if (node && node.placeholderChildren.length > 1) {
        const remaining = sections.length - i;
        node = node.placeholderChildren.find((c) => c.maxDepth === remaining) || null;
      } else {
        node = node.placeholderChildren[0] || null;
      }
      if (!node) {
        break;
      }
      if (node.paramName) {
        params[node.paramName] = section;
      }
      paramsFound = true;
    } else {
      node = nextNode;
    }
  }
  if ((node === null || node.data === null) && wildcardNode !== null) {
    node = wildcardNode;
    params[node.paramName || "_"] = wildCardParam;
    paramsFound = true;
  }
  if (!node) {
    return null;
  }
  if (paramsFound) {
    return {
      ...node.data,
      params: paramsFound ? params : void 0
    };
  }
  return node.data;
}
function insert(ctx, path, data) {
  let isStaticRoute = true;
  const sections = path.split("/");
  let node = ctx.rootNode;
  let _unnamedPlaceholderCtr = 0;
  const matchedNodes = [node];
  for (const section of sections) {
    let childNode;
    if (childNode = node.children.get(section)) {
      node = childNode;
    } else {
      const type = getNodeType(section);
      childNode = createRadixNode({ type, parent: node });
      node.children.set(section, childNode);
      if (type === NODE_TYPES.PLACEHOLDER) {
        childNode.paramName = section === "*" ? `_${_unnamedPlaceholderCtr++}` : section.slice(1);
        node.placeholderChildren.push(childNode);
        isStaticRoute = false;
      } else if (type === NODE_TYPES.WILDCARD) {
        node.wildcardChildNode = childNode;
        childNode.paramName = section.slice(
          3
          /* "**:" */
        ) || "_";
        isStaticRoute = false;
      }
      matchedNodes.push(childNode);
      node = childNode;
    }
  }
  for (const [depth, node2] of matchedNodes.entries()) {
    node2.maxDepth = Math.max(matchedNodes.length - depth, node2.maxDepth || 0);
  }
  node.data = data;
  if (isStaticRoute === true) {
    ctx.staticRoutesMap[path] = node;
  }
  return node;
}
function remove(ctx, path) {
  let success = false;
  const sections = path.split("/");
  let node = ctx.rootNode;
  for (const section of sections) {
    node = node.children.get(section);
    if (!node) {
      return success;
    }
  }
  if (node.data) {
    const lastSection = sections.at(-1) || "";
    node.data = null;
    if (Object.keys(node.children).length === 0 && node.parent) {
      node.parent.children.delete(lastSection);
      node.parent.wildcardChildNode = null;
      node.parent.placeholderChildren = [];
    }
    success = true;
  }
  return success;
}
function createRadixNode(options = {}) {
  return {
    type: options.type || NODE_TYPES.NORMAL,
    maxDepth: 0,
    parent: options.parent || null,
    children: /* @__PURE__ */ new Map(),
    data: options.data || null,
    paramName: options.paramName || null,
    wildcardChildNode: null,
    placeholderChildren: []
  };
}
function getNodeType(str) {
  if (str.startsWith("**")) {
    return NODE_TYPES.WILDCARD;
  }
  if (str[0] === ":" || str === "*") {
    return NODE_TYPES.PLACEHOLDER;
  }
  return NODE_TYPES.NORMAL;
}

function toRouteMatcher(router) {
  const table = _routerNodeToTable("", router.ctx.rootNode);
  return _createMatcher(table, router.ctx.options.strictTrailingSlash);
}
function _createMatcher(table, strictTrailingSlash) {
  return {
    ctx: { table },
    matchAll: (path) => _matchRoutes(path, table, strictTrailingSlash)
  };
}
function _createRouteTable() {
  return {
    static: /* @__PURE__ */ new Map(),
    wildcard: /* @__PURE__ */ new Map(),
    dynamic: /* @__PURE__ */ new Map()
  };
}
function _matchRoutes(path, table, strictTrailingSlash) {
  if (strictTrailingSlash !== true && path.endsWith("/")) {
    path = path.slice(0, -1) || "/";
  }
  const matches = [];
  for (const [key, value] of _sortRoutesMap(table.wildcard)) {
    if (path === key || path.startsWith(key + "/")) {
      matches.push(value);
    }
  }
  for (const [key, value] of _sortRoutesMap(table.dynamic)) {
    if (path.startsWith(key + "/")) {
      const subPath = "/" + path.slice(key.length).split("/").splice(2).join("/");
      matches.push(..._matchRoutes(subPath, value));
    }
  }
  const staticMatch = table.static.get(path);
  if (staticMatch) {
    matches.push(staticMatch);
  }
  return matches.filter(Boolean);
}
function _sortRoutesMap(m) {
  return [...m.entries()].sort((a, b) => a[0].length - b[0].length);
}
function _routerNodeToTable(initialPath, initialNode) {
  const table = _createRouteTable();
  function _addNode(path, node) {
    if (path) {
      if (node.type === NODE_TYPES.NORMAL && !(path.includes("*") || path.includes(":"))) {
        if (node.data) {
          table.static.set(path, node.data);
        }
      } else if (node.type === NODE_TYPES.WILDCARD) {
        table.wildcard.set(path.replace("/**", ""), node.data);
      } else if (node.type === NODE_TYPES.PLACEHOLDER) {
        const subTable = _routerNodeToTable("", node);
        if (node.data) {
          subTable.static.set("/", node.data);
        }
        table.dynamic.set(path.replace(/\/\*|\/:\w+/, ""), subTable);
        return;
      }
    }
    for (const [childPath, child] of node.children.entries()) {
      _addNode(`${path}/${childPath}`.replace("//", "/"), child);
    }
  }
  _addNode(initialPath, initialNode);
  return table;
}

function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== null && prototype !== Object.prototype && Object.getPrototypeOf(prototype) !== null) {
    return false;
  }
  if (Symbol.iterator in value) {
    return false;
  }
  if (Symbol.toStringTag in value) {
    return Object.prototype.toString.call(value) === "[object Module]";
  }
  return true;
}

function _defu(baseObject, defaults, namespace = ".", merger) {
  if (!isPlainObject(defaults)) {
    return _defu(baseObject, {}, namespace, merger);
  }
  const object = { ...defaults };
  for (const key of Object.keys(baseObject)) {
    if (key === "__proto__" || key === "constructor") {
      continue;
    }
    const value = baseObject[key];
    if (value === null || value === void 0) {
      continue;
    }
    if (merger && merger(object, key, value, namespace)) {
      continue;
    }
    if (Array.isArray(value) && Array.isArray(object[key])) {
      object[key] = [...value, ...object[key]];
    } else if (isPlainObject(value) && isPlainObject(object[key])) {
      object[key] = _defu(
        value,
        object[key],
        (namespace ? `${namespace}.` : "") + key.toString(),
        merger
      );
    } else {
      object[key] = value;
    }
  }
  return object;
}
function createDefu(merger) {
  return (...arguments_) => (
    // eslint-disable-next-line unicorn/no-array-reduce
    arguments_.reduce((p, c) => _defu(p, c, "", merger), {})
  );
}
const defu = createDefu();
const defuFn = createDefu((object, key, currentValue) => {
  if (object[key] !== void 0 && typeof currentValue === "function") {
    object[key] = currentValue(object[key]);
    return true;
  }
});

function o(n){throw new Error(`${n} is not implemented yet!`)}let i$1 = class i extends EventEmitter{__unenv__={};readableEncoding=null;readableEnded=true;readableFlowing=false;readableHighWaterMark=0;readableLength=0;readableObjectMode=false;readableAborted=false;readableDidRead=false;closed=false;errored=null;readable=false;destroyed=false;static from(e,t){return new i(t)}constructor(e){super();}_read(e){}read(e){}setEncoding(e){return this}pause(){return this}resume(){return this}isPaused(){return  true}unpipe(e){return this}unshift(e,t){}wrap(e){return this}push(e,t){return  false}_destroy(e,t){this.removeAllListeners();}destroy(e){return this.destroyed=true,this._destroy(e),this}pipe(e,t){return {}}compose(e,t){throw new Error("Method not implemented.")}[Symbol.asyncDispose](){return this.destroy(),Promise.resolve()}async*[Symbol.asyncIterator](){throw o("Readable.asyncIterator")}iterator(e){throw o("Readable.iterator")}map(e,t){throw o("Readable.map")}filter(e,t){throw o("Readable.filter")}forEach(e,t){throw o("Readable.forEach")}reduce(e,t,r){throw o("Readable.reduce")}find(e,t){throw o("Readable.find")}findIndex(e,t){throw o("Readable.findIndex")}some(e,t){throw o("Readable.some")}toArray(e){throw o("Readable.toArray")}every(e,t){throw o("Readable.every")}flatMap(e,t){throw o("Readable.flatMap")}drop(e,t){throw o("Readable.drop")}take(e,t){throw o("Readable.take")}asIndexedPairs(e){throw o("Readable.asIndexedPairs")}};let l$1 = class l extends EventEmitter{__unenv__={};writable=true;writableEnded=false;writableFinished=false;writableHighWaterMark=0;writableLength=0;writableObjectMode=false;writableCorked=0;closed=false;errored=null;writableNeedDrain=false;writableAborted=false;destroyed=false;_data;_encoding="utf8";constructor(e){super();}pipe(e,t){return {}}_write(e,t,r){if(this.writableEnded){r&&r();return}if(this._data===void 0)this._data=e;else {const s=typeof this._data=="string"?Buffer$1.from(this._data,this._encoding||t||"utf8"):this._data,a=typeof e=="string"?Buffer$1.from(e,t||this._encoding||"utf8"):e;this._data=Buffer$1.concat([s,a]);}this._encoding=t,r&&r();}_writev(e,t){}_destroy(e,t){}_final(e){}write(e,t,r){const s=typeof t=="string"?this._encoding:"utf8",a=typeof t=="function"?t:typeof r=="function"?r:void 0;return this._write(e,s,a),true}setDefaultEncoding(e){return this}end(e,t,r){const s=typeof e=="function"?e:typeof t=="function"?t:typeof r=="function"?r:void 0;if(this.writableEnded)return s&&s(),this;const a=e===s?void 0:e;if(a){const u=t===s?void 0:t;this.write(a,u);}return this.writableEnded=true,this.writableFinished=true,this.emit("close"),this.emit("finish"),s&&s(),this}cork(){}uncork(){}destroy(e){return this.destroyed=true,delete this._data,this.removeAllListeners(),this}compose(e,t){throw new Error("Method not implemented.")}[Symbol.asyncDispose](){return Promise.resolve()}};const c=class{allowHalfOpen=true;_destroy;constructor(e=new i$1,t=new l$1){Object.assign(this,e),Object.assign(this,t),this._destroy=m(e._destroy,t._destroy);}};function _(){return Object.assign(c.prototype,i$1.prototype),Object.assign(c.prototype,l$1.prototype),c}function m(...n){return function(...e){for(const t of n)t(...e);}}const g=_();class A extends g{__unenv__={};bufferSize=0;bytesRead=0;bytesWritten=0;connecting=false;destroyed=false;pending=false;localAddress="";localPort=0;remoteAddress="";remoteFamily="";remotePort=0;autoSelectFamilyAttemptedAddresses=[];readyState="readOnly";constructor(e){super();}write(e,t,r){return  false}connect(e,t,r){return this}end(e,t,r){return this}setEncoding(e){return this}pause(){return this}resume(){return this}setTimeout(e,t){return this}setNoDelay(e){return this}setKeepAlive(e,t){return this}address(){return {}}unref(){return this}ref(){return this}destroySoon(){this.destroy();}resetAndDestroy(){const e=new Error("ERR_SOCKET_CLOSED");return e.code="ERR_SOCKET_CLOSED",this.destroy(e),this}}class y extends i$1{aborted=false;httpVersion="1.1";httpVersionMajor=1;httpVersionMinor=1;complete=true;connection;socket;headers={};trailers={};method="GET";url="/";statusCode=200;statusMessage="";closed=false;errored=null;readable=false;constructor(e){super(),this.socket=this.connection=e||new A;}get rawHeaders(){const e=this.headers,t=[];for(const r in e)if(Array.isArray(e[r]))for(const s of e[r])t.push(r,s);else t.push(r,e[r]);return t}get rawTrailers(){return []}setTimeout(e,t){return this}get headersDistinct(){return p(this.headers)}get trailersDistinct(){return p(this.trailers)}}function p(n){const e={};for(const[t,r]of Object.entries(n))t&&(e[t]=(Array.isArray(r)?r:[r]).filter(Boolean));return e}class w extends l$1{statusCode=200;statusMessage="";upgrading=false;chunkedEncoding=false;shouldKeepAlive=false;useChunkedEncodingByDefault=false;sendDate=false;finished=false;headersSent=false;strictContentLength=false;connection=null;socket=null;req;_headers={};constructor(e){super(),this.req=e;}assignSocket(e){e._httpMessage=this,this.socket=e,this.connection=e,this.emit("socket",e),this._flush();}_flush(){this.flushHeaders();}detachSocket(e){}writeContinue(e){}writeHead(e,t,r){e&&(this.statusCode=e),typeof t=="string"&&(this.statusMessage=t,t=void 0);const s=r||t;if(s&&!Array.isArray(s))for(const a in s)this.setHeader(a,s[a]);return this.headersSent=true,this}writeProcessing(){}setTimeout(e,t){return this}appendHeader(e,t){e=e.toLowerCase();const r=this._headers[e],s=[...Array.isArray(r)?r:[r],...Array.isArray(t)?t:[t]].filter(Boolean);return this._headers[e]=s.length>1?s:s[0],this}setHeader(e,t){return this._headers[e.toLowerCase()]=t,this}setHeaders(e){for(const[t,r]of Object.entries(e))this.setHeader(t,r);return this}getHeader(e){return this._headers[e.toLowerCase()]}getHeaders(){return this._headers}getHeaderNames(){return Object.keys(this._headers)}hasHeader(e){return e.toLowerCase()in this._headers}removeHeader(e){delete this._headers[e.toLowerCase()];}addTrailers(e){}flushHeaders(){}writeEarlyHints(e,t){typeof t=="function"&&t();}}const E=(()=>{const n=function(){};return n.prototype=Object.create(null),n})();function R(n={}){const e=new E,t=Array.isArray(n)||H(n)?n:Object.entries(n);for(const[r,s]of t)if(s){if(e[r]===void 0){e[r]=s;continue}e[r]=[...Array.isArray(e[r])?e[r]:[e[r]],...Array.isArray(s)?s:[s]];}return e}function H(n){return typeof n?.entries=="function"}function v(n={}){if(n instanceof Headers)return n;const e=new Headers;for(const[t,r]of Object.entries(n))if(r!==void 0){if(Array.isArray(r)){for(const s of r)e.append(t,String(s));continue}e.set(t,String(r));}return e}const S=new Set([101,204,205,304]);async function b(n,e){const t=new y,r=new w(t);t.url=e.url?.toString()||"/";let s;if(!t.url.startsWith("/")){const d=new URL(t.url);s=d.host,t.url=d.pathname+d.search+d.hash;}t.method=e.method||"GET",t.headers=R(e.headers||{}),t.headers.host||(t.headers.host=e.host||s||"localhost"),t.connection.encrypted=t.connection.encrypted||e.protocol==="https",t.body=e.body||null,t.__unenv__=e.context,await n(t,r);let a=r._data;(S.has(r.statusCode)||t.method.toUpperCase()==="HEAD")&&(a=null,delete r._headers["content-length"]);const u={status:r.statusCode,statusText:r.statusMessage,headers:r._headers,body:a};return t.destroy(),r.destroy(),u}async function C(n,e,t={}){try{const r=await b(n,{url:e,...t});return new Response(r.body,{status:r.status,statusText:r.statusText,headers:v(r.headers)})}catch(r){return new Response(r.toString(),{status:Number.parseInt(r.statusCode||r.code)||500,statusText:r.statusText})}}

function hasProp(obj, prop) {
  try {
    return prop in obj;
  } catch {
    return false;
  }
}

class H3Error extends Error {
  static __h3_error__ = true;
  statusCode = 500;
  fatal = false;
  unhandled = false;
  statusMessage;
  data;
  cause;
  constructor(message, opts = {}) {
    super(message, opts);
    if (opts.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
  toJSON() {
    const obj = {
      message: this.message,
      statusCode: sanitizeStatusCode(this.statusCode, 500)
    };
    if (this.statusMessage) {
      obj.statusMessage = sanitizeStatusMessage(this.statusMessage);
    }
    if (this.data !== void 0) {
      obj.data = this.data;
    }
    return obj;
  }
}
function createError$1(input) {
  if (typeof input === "string") {
    return new H3Error(input);
  }
  if (isError(input)) {
    return input;
  }
  const err = new H3Error(input.message ?? input.statusMessage ?? "", {
    cause: input.cause || input
  });
  if (hasProp(input, "stack")) {
    try {
      Object.defineProperty(err, "stack", {
        get() {
          return input.stack;
        }
      });
    } catch {
      try {
        err.stack = input.stack;
      } catch {
      }
    }
  }
  if (input.data) {
    err.data = input.data;
  }
  if (input.statusCode) {
    err.statusCode = sanitizeStatusCode(input.statusCode, err.statusCode);
  } else if (input.status) {
    err.statusCode = sanitizeStatusCode(input.status, err.statusCode);
  }
  if (input.statusMessage) {
    err.statusMessage = input.statusMessage;
  } else if (input.statusText) {
    err.statusMessage = input.statusText;
  }
  if (err.statusMessage) {
    const originalMessage = err.statusMessage;
    const sanitizedMessage = sanitizeStatusMessage(err.statusMessage);
    if (sanitizedMessage !== originalMessage) {
      console.warn(
        "[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default."
      );
    }
  }
  if (input.fatal !== void 0) {
    err.fatal = input.fatal;
  }
  if (input.unhandled !== void 0) {
    err.unhandled = input.unhandled;
  }
  return err;
}
function sendError(event, error, debug) {
  if (event.handled) {
    return;
  }
  const h3Error = isError(error) ? error : createError$1(error);
  const responseBody = {
    statusCode: h3Error.statusCode,
    statusMessage: h3Error.statusMessage,
    stack: [],
    data: h3Error.data
  };
  if (debug) {
    responseBody.stack = (h3Error.stack || "").split("\n").map((l) => l.trim());
  }
  if (event.handled) {
    return;
  }
  const _code = Number.parseInt(h3Error.statusCode);
  setResponseStatus(event, _code, h3Error.statusMessage);
  event.node.res.setHeader("content-type", MIMES.json);
  event.node.res.end(JSON.stringify(responseBody, void 0, 2));
}
function isError(input) {
  return input?.constructor?.__h3_error__ === true;
}
function isMethod(event, expected, allowHead) {
  if (typeof expected === "string") {
    if (event.method === expected) {
      return true;
    }
  } else if (expected.includes(event.method)) {
    return true;
  }
  return false;
}
function assertMethod(event, expected, allowHead) {
  if (!isMethod(event, expected)) {
    throw createError$1({
      statusCode: 405,
      statusMessage: "HTTP method is not allowed."
    });
  }
}
function getRequestHeaders(event) {
  const _headers = {};
  for (const key in event.node.req.headers) {
    const val = event.node.req.headers[key];
    _headers[key] = Array.isArray(val) ? val.filter(Boolean).join(", ") : val;
  }
  return _headers;
}
function getRequestHeader(event, name) {
  const headers = getRequestHeaders(event);
  const value = headers[name.toLowerCase()];
  return value;
}
function getRequestHost(event, opts = {}) {
  if (opts.xForwardedHost) {
    const _header = event.node.req.headers["x-forwarded-host"];
    const xForwardedHost = (_header || "").split(",").shift()?.trim();
    if (xForwardedHost) {
      return xForwardedHost;
    }
  }
  return event.node.req.headers.host || "localhost";
}
function getRequestProtocol(event, opts = {}) {
  if (opts.xForwardedProto !== false && event.node.req.headers["x-forwarded-proto"] === "https") {
    return "https";
  }
  return event.node.req.connection?.encrypted ? "https" : "http";
}
function getRequestURL(event, opts = {}) {
  const host = getRequestHost(event, opts);
  const protocol = getRequestProtocol(event, opts);
  const path = (event.node.req.originalUrl || event.path).replace(
    /^[/\\]+/g,
    "/"
  );
  return new URL(path, `${protocol}://${host}`);
}

const RawBodySymbol = Symbol.for("h3RawBody");
const PayloadMethods$1 = ["PATCH", "POST", "PUT", "DELETE"];
function readRawBody(event, encoding = "utf8") {
  assertMethod(event, PayloadMethods$1);
  const _rawBody = event._requestBody || event.web?.request?.body || event.node.req[RawBodySymbol] || event.node.req.rawBody || event.node.req.body;
  if (_rawBody) {
    const promise2 = Promise.resolve(_rawBody).then((_resolved) => {
      if (Buffer.isBuffer(_resolved)) {
        return _resolved;
      }
      if (typeof _resolved.pipeTo === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.pipeTo(
            new WritableStream({
              write(chunk) {
                chunks.push(chunk);
              },
              close() {
                resolve(Buffer.concat(chunks));
              },
              abort(reason) {
                reject(reason);
              }
            })
          ).catch(reject);
        });
      } else if (typeof _resolved.pipe === "function") {
        return new Promise((resolve, reject) => {
          const chunks = [];
          _resolved.on("data", (chunk) => {
            chunks.push(chunk);
          }).on("end", () => {
            resolve(Buffer.concat(chunks));
          }).on("error", reject);
        });
      }
      if (_resolved.constructor === Object) {
        return Buffer.from(JSON.stringify(_resolved));
      }
      if (_resolved instanceof URLSearchParams) {
        return Buffer.from(_resolved.toString());
      }
      if (_resolved instanceof FormData) {
        return new Response(_resolved).bytes().then((uint8arr) => Buffer.from(uint8arr));
      }
      return Buffer.from(_resolved);
    });
    return encoding ? promise2.then((buff) => buff.toString(encoding)) : promise2;
  }
  if (!Number.parseInt(event.node.req.headers["content-length"] || "") && !/\bchunked\b/i.test(
    String(event.node.req.headers["transfer-encoding"] ?? "")
  )) {
    return Promise.resolve(void 0);
  }
  const promise = event.node.req[RawBodySymbol] = new Promise(
    (resolve, reject) => {
      const bodyData = [];
      event.node.req.on("error", (err) => {
        reject(err);
      }).on("data", (chunk) => {
        bodyData.push(chunk);
      }).on("end", () => {
        resolve(Buffer.concat(bodyData));
      });
    }
  );
  const result = encoding ? promise.then((buff) => buff.toString(encoding)) : promise;
  return result;
}
function getRequestWebStream(event) {
  if (!PayloadMethods$1.includes(event.method)) {
    return;
  }
  const bodyStream = event.web?.request?.body || event._requestBody;
  if (bodyStream) {
    return bodyStream;
  }
  const _hasRawBody = RawBodySymbol in event.node.req || "rawBody" in event.node.req || "body" in event.node.req || "__unenv__" in event.node.req;
  if (_hasRawBody) {
    return new ReadableStream({
      async start(controller) {
        const _rawBody = await readRawBody(event, false);
        if (_rawBody) {
          controller.enqueue(_rawBody);
        }
        controller.close();
      }
    });
  }
  return new ReadableStream({
    start: (controller) => {
      event.node.req.on("data", (chunk) => {
        controller.enqueue(chunk);
      });
      event.node.req.on("end", () => {
        controller.close();
      });
      event.node.req.on("error", (err) => {
        controller.error(err);
      });
    }
  });
}

function handleCacheHeaders(event, opts) {
  const cacheControls = ["public", ...opts.cacheControls || []];
  let cacheMatched = false;
  if (opts.maxAge !== void 0) {
    cacheControls.push(`max-age=${+opts.maxAge}`, `s-maxage=${+opts.maxAge}`);
  }
  if (opts.modifiedTime) {
    const modifiedTime = new Date(opts.modifiedTime);
    const ifModifiedSince = event.node.req.headers["if-modified-since"];
    event.node.res.setHeader("last-modified", modifiedTime.toUTCString());
    if (ifModifiedSince && new Date(ifModifiedSince) >= modifiedTime) {
      cacheMatched = true;
    }
  }
  if (opts.etag) {
    event.node.res.setHeader("etag", opts.etag);
    const ifNonMatch = event.node.req.headers["if-none-match"];
    if (ifNonMatch === opts.etag) {
      cacheMatched = true;
    }
  }
  event.node.res.setHeader("cache-control", cacheControls.join(", "));
  if (cacheMatched) {
    event.node.res.statusCode = 304;
    if (!event.handled) {
      event.node.res.end();
    }
    return true;
  }
  return false;
}

const MIMES = {
  html: "text/html",
  json: "application/json"
};

const DISALLOWED_STATUS_CHARS = /[^\u0009\u0020-\u007E]/g;
function sanitizeStatusMessage(statusMessage = "") {
  return statusMessage.replace(DISALLOWED_STATUS_CHARS, "");
}
function sanitizeStatusCode(statusCode, defaultStatusCode = 200) {
  if (!statusCode) {
    return defaultStatusCode;
  }
  if (typeof statusCode === "string") {
    statusCode = Number.parseInt(statusCode, 10);
  }
  if (statusCode < 100 || statusCode > 999) {
    return defaultStatusCode;
  }
  return statusCode;
}

function getDistinctCookieKey(name, opts) {
  return [name, opts.domain || "", opts.path || "/"].join(";");
}

function parseCookies(event) {
  return parse$1(event.node.req.headers.cookie || "");
}
function getCookie(event, name) {
  return parseCookies(event)[name];
}
function setCookie(event, name, value, serializeOptions = {}) {
  if (!serializeOptions.path) {
    serializeOptions = { path: "/", ...serializeOptions };
  }
  const newCookie = serialize$3(name, value, serializeOptions);
  const currentCookies = splitCookiesString(
    event.node.res.getHeader("set-cookie")
  );
  if (currentCookies.length === 0) {
    event.node.res.setHeader("set-cookie", newCookie);
    return;
  }
  const newCookieKey = getDistinctCookieKey(name, serializeOptions);
  event.node.res.removeHeader("set-cookie");
  for (const cookie of currentCookies) {
    const parsed = parseSetCookie$1(cookie);
    const key = getDistinctCookieKey(parsed.name, parsed);
    if (key === newCookieKey) {
      continue;
    }
    event.node.res.appendHeader("set-cookie", cookie);
  }
  event.node.res.appendHeader("set-cookie", newCookie);
}
function deleteCookie(event, name, serializeOptions) {
  setCookie(event, name, "", {
    ...serializeOptions,
    maxAge: 0
  });
}
function splitCookiesString(cookiesString) {
  if (Array.isArray(cookiesString)) {
    return cookiesString.flatMap((c) => splitCookiesString(c));
  }
  if (typeof cookiesString !== "string") {
    return [];
  }
  const cookiesStrings = [];
  let pos = 0;
  let start;
  let ch;
  let lastComma;
  let nextStart;
  let cookiesSeparatorFound;
  const skipWhitespace = () => {
    while (pos < cookiesString.length && /\s/.test(cookiesString.charAt(pos))) {
      pos += 1;
    }
    return pos < cookiesString.length;
  };
  const notSpecialChar = () => {
    ch = cookiesString.charAt(pos);
    return ch !== "=" && ch !== ";" && ch !== ",";
  };
  while (pos < cookiesString.length) {
    start = pos;
    cookiesSeparatorFound = false;
    while (skipWhitespace()) {
      ch = cookiesString.charAt(pos);
      if (ch === ",") {
        lastComma = pos;
        pos += 1;
        skipWhitespace();
        nextStart = pos;
        while (pos < cookiesString.length && notSpecialChar()) {
          pos += 1;
        }
        if (pos < cookiesString.length && cookiesString.charAt(pos) === "=") {
          cookiesSeparatorFound = true;
          pos = nextStart;
          cookiesStrings.push(cookiesString.slice(start, lastComma));
          start = pos;
        } else {
          pos = lastComma + 1;
        }
      } else {
        pos += 1;
      }
    }
    if (!cookiesSeparatorFound || pos >= cookiesString.length) {
      cookiesStrings.push(cookiesString.slice(start));
    }
  }
  return cookiesStrings;
}

const defer = typeof setImmediate === "undefined" ? (fn) => fn() : setImmediate;
function send(event, data, type) {
  if (type) {
    defaultContentType(event, type);
  }
  return new Promise((resolve) => {
    defer(() => {
      if (!event.handled) {
        event.node.res.end(data);
      }
      resolve();
    });
  });
}
function sendNoContent(event, code) {
  if (event.handled) {
    return;
  }
  if (!code && event.node.res.statusCode !== 200) {
    code = event.node.res.statusCode;
  }
  const _code = sanitizeStatusCode(code, 204);
  if (_code === 204) {
    event.node.res.removeHeader("content-length");
  }
  event.node.res.writeHead(_code);
  event.node.res.end();
}
function setResponseStatus(event, code, text) {
  if (code) {
    event.node.res.statusCode = sanitizeStatusCode(
      code,
      event.node.res.statusCode
    );
  }
  if (text) {
    event.node.res.statusMessage = sanitizeStatusMessage(text);
  }
}
function getResponseStatus(event) {
  return event.node.res.statusCode;
}
function defaultContentType(event, type) {
  if (type && event.node.res.statusCode !== 304 && !event.node.res.getHeader("content-type")) {
    event.node.res.setHeader("content-type", type);
  }
}
function sendRedirect(event, location, code = 302) {
  event.node.res.statusCode = sanitizeStatusCode(
    code,
    event.node.res.statusCode
  );
  event.node.res.setHeader("location", location);
  const encodedLoc = location.replace(/"/g, "%22");
  const html = `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`;
  return send(event, html, MIMES.html);
}
function getResponseHeader(event, name) {
  return event.node.res.getHeader(name);
}
function setResponseHeaders(event, headers) {
  for (const [name, value] of Object.entries(headers)) {
    event.node.res.setHeader(
      name,
      value
    );
  }
}
const setHeaders = setResponseHeaders;
function setResponseHeader(event, name, value) {
  event.node.res.setHeader(name, value);
}
function appendResponseHeader(event, name, value) {
  let current = event.node.res.getHeader(name);
  if (!current) {
    event.node.res.setHeader(name, value);
    return;
  }
  if (!Array.isArray(current)) {
    current = [current.toString()];
  }
  event.node.res.setHeader(name, [...current, value]);
}
function removeResponseHeader(event, name) {
  return event.node.res.removeHeader(name);
}
function isStream(data) {
  if (!data || typeof data !== "object") {
    return false;
  }
  if (typeof data.pipe === "function") {
    if (typeof data._read === "function") {
      return true;
    }
    if (typeof data.abort === "function") {
      return true;
    }
  }
  if (typeof data.pipeTo === "function") {
    return true;
  }
  return false;
}
function isWebResponse(data) {
  return typeof Response !== "undefined" && data instanceof Response;
}
function sendStream(event, stream) {
  if (!stream || typeof stream !== "object") {
    throw new Error("[h3] Invalid stream provided.");
  }
  event.node.res._data = stream;
  if (!event.node.res.socket) {
    event._handled = true;
    return Promise.resolve();
  }
  if (hasProp(stream, "pipeTo") && typeof stream.pipeTo === "function") {
    return stream.pipeTo(
      new WritableStream({
        write(chunk) {
          event.node.res.write(chunk);
        }
      })
    ).then(() => {
      event.node.res.end();
    });
  }
  if (hasProp(stream, "pipe") && typeof stream.pipe === "function") {
    return new Promise((resolve, reject) => {
      stream.pipe(event.node.res);
      if (stream.on) {
        stream.on("end", () => {
          event.node.res.end();
          resolve();
        });
        stream.on("error", (error) => {
          reject(error);
        });
      }
      event.node.res.on("close", () => {
        if (stream.abort) {
          stream.abort();
        }
      });
    });
  }
  throw new Error("[h3] Invalid or incompatible stream provided.");
}
const noop = () => {
};
function writeEarlyHints(event, hints, cb = noop) {
  if (!event.node.res.socket) {
    cb();
    return;
  }
  if (typeof hints === "string" || Array.isArray(hints)) {
    hints = { link: hints };
  }
  if (hints.link) {
    hints.link = Array.isArray(hints.link) ? hints.link : hints.link.split(",");
  }
  const headers = Object.entries(hints).map(
    (e) => [e[0].toLowerCase(), e[1]]
  );
  if (headers.length === 0) {
    cb();
    return;
  }
  let hint = "HTTP/1.1 103 Early Hints";
  if (hints.link) {
    hint += `\r
Link: ${hints.link.join(", ")}`;
  }
  for (const [header, value] of headers) {
    if (header === "link") {
      continue;
    }
    hint += `\r
${header}: ${value}`;
  }
  if (event.node.res.socket) {
    event.node.res.socket.write(
      `${hint}\r
\r
`,
      "utf8",
      cb
    );
  } else {
    cb();
  }
}
function sendWebResponse(event, response) {
  for (const [key, value] of response.headers) {
    if (key === "set-cookie") {
      event.node.res.appendHeader(key, splitCookiesString(value));
    } else {
      event.node.res.setHeader(key, value);
    }
  }
  if (response.status) {
    event.node.res.statusCode = sanitizeStatusCode(
      response.status,
      event.node.res.statusCode
    );
  }
  if (response.statusText) {
    event.node.res.statusMessage = sanitizeStatusMessage(response.statusText);
  }
  if (response.redirected) {
    event.node.res.setHeader("location", response.url);
  }
  if (!response.body) {
    event.node.res.end();
    return;
  }
  return sendStream(event, response.body);
}

const PayloadMethods = /* @__PURE__ */ new Set(["PATCH", "POST", "PUT", "DELETE"]);
const ignoredHeaders = /* @__PURE__ */ new Set([
  "transfer-encoding",
  "accept-encoding",
  "connection",
  "keep-alive",
  "upgrade",
  "expect",
  "host",
  "accept"
]);
async function proxyRequest(event, target, opts = {}) {
  let body;
  let duplex;
  if (PayloadMethods.has(event.method)) {
    if (opts.streamRequest) {
      body = getRequestWebStream(event);
      duplex = "half";
    } else {
      body = await readRawBody(event, false).catch(() => void 0);
    }
  }
  const method = opts.fetchOptions?.method || event.method;
  const fetchHeaders = mergeHeaders$1(
    getProxyRequestHeaders(event, { host: target.startsWith("/") }),
    opts.fetchOptions?.headers,
    opts.headers
  );
  return sendProxy(event, target, {
    ...opts,
    fetchOptions: {
      method,
      body,
      duplex,
      ...opts.fetchOptions,
      headers: fetchHeaders
    }
  });
}
async function sendProxy(event, target, opts = {}) {
  let response;
  try {
    response = await _getFetch(opts.fetch)(target, {
      headers: opts.headers,
      ignoreResponseError: true,
      // make $ofetch.raw transparent
      ...opts.fetchOptions
    });
  } catch (error) {
    throw createError$1({
      status: 502,
      statusMessage: "Bad Gateway",
      cause: error
    });
  }
  event.node.res.statusCode = sanitizeStatusCode(
    response.status,
    event.node.res.statusCode
  );
  event.node.res.statusMessage = sanitizeStatusMessage(response.statusText);
  const cookies = [];
  for (const [key, value] of response.headers.entries()) {
    if (key === "content-encoding") {
      continue;
    }
    if (key === "content-length") {
      continue;
    }
    if (key === "set-cookie") {
      cookies.push(...splitCookiesString(value));
      continue;
    }
    event.node.res.setHeader(key, value);
  }
  if (cookies.length > 0) {
    event.node.res.setHeader(
      "set-cookie",
      cookies.map((cookie) => {
        if (opts.cookieDomainRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookieDomainRewrite,
            "domain"
          );
        }
        if (opts.cookiePathRewrite) {
          cookie = rewriteCookieProperty(
            cookie,
            opts.cookiePathRewrite,
            "path"
          );
        }
        return cookie;
      })
    );
  }
  if (opts.onResponse) {
    await opts.onResponse(event, response);
  }
  if (response._data !== void 0) {
    return response._data;
  }
  if (event.handled) {
    return;
  }
  if (opts.sendStream === false) {
    const data = new Uint8Array(await response.arrayBuffer());
    return event.node.res.end(data);
  }
  if (response.body) {
    for await (const chunk of response.body) {
      event.node.res.write(chunk);
    }
  }
  return event.node.res.end();
}
function getProxyRequestHeaders(event, opts) {
  const headers = /* @__PURE__ */ Object.create(null);
  const reqHeaders = getRequestHeaders(event);
  for (const name in reqHeaders) {
    if (!ignoredHeaders.has(name) || name === "host" && opts?.host) {
      headers[name] = reqHeaders[name];
    }
  }
  return headers;
}
function fetchWithEvent(event, req, init, options) {
  return _getFetch(options?.fetch)(req, {
    ...init,
    context: init?.context || event.context,
    headers: {
      ...getProxyRequestHeaders(event, {
        host: typeof req === "string" && req.startsWith("/")
      }),
      ...init?.headers
    }
  });
}
function _getFetch(_fetch) {
  if (_fetch) {
    return _fetch;
  }
  if (globalThis.fetch) {
    return globalThis.fetch;
  }
  throw new Error(
    "fetch is not available. Try importing `node-fetch-native/polyfill` for Node.js."
  );
}
function rewriteCookieProperty(header, map, property) {
  const _map = typeof map === "string" ? { "*": map } : map;
  return header.replace(
    new RegExp(`(;\\s*${property}=)([^;]+)`, "gi"),
    (match, prefix, previousValue) => {
      let newValue;
      if (previousValue in _map) {
        newValue = _map[previousValue];
      } else if ("*" in _map) {
        newValue = _map["*"];
      } else {
        return match;
      }
      return newValue ? prefix + newValue : "";
    }
  );
}
function mergeHeaders$1(defaults, ...inputs) {
  const _inputs = inputs.filter(Boolean);
  if (_inputs.length === 0) {
    return defaults;
  }
  const merged = new Headers(defaults);
  for (const input of _inputs) {
    const entries = Array.isArray(input) ? input : typeof input.entries === "function" ? input.entries() : Object.entries(input);
    for (const [key, value] of entries) {
      if (value !== void 0) {
        merged.set(key, value);
      }
    }
  }
  return merged;
}

class H3Event {
  "__is_event__" = true;
  // Context
  node;
  // Node
  web;
  // Web
  context = {};
  // Shared
  // Request
  _method;
  _path;
  _headers;
  _requestBody;
  // Response
  _handled = false;
  // Hooks
  _onBeforeResponseCalled;
  _onAfterResponseCalled;
  constructor(req, res) {
    this.node = { req, res };
  }
  // --- Request ---
  get method() {
    if (!this._method) {
      this._method = (this.node.req.method || "GET").toUpperCase();
    }
    return this._method;
  }
  get path() {
    return this._path || this.node.req.url || "/";
  }
  get headers() {
    if (!this._headers) {
      this._headers = _normalizeNodeHeaders(this.node.req.headers);
    }
    return this._headers;
  }
  // --- Respoonse ---
  get handled() {
    return this._handled || this.node.res.writableEnded || this.node.res.headersSent;
  }
  respondWith(response) {
    return Promise.resolve(response).then(
      (_response) => sendWebResponse(this, _response)
    );
  }
  // --- Utils ---
  toString() {
    return `[${this.method}] ${this.path}`;
  }
  toJSON() {
    return this.toString();
  }
  // --- Deprecated ---
  /** @deprecated Please use `event.node.req` instead. */
  get req() {
    return this.node.req;
  }
  /** @deprecated Please use `event.node.res` instead. */
  get res() {
    return this.node.res;
  }
}
function isEvent(input) {
  return hasProp(input, "__is_event__");
}
function createEvent(req, res) {
  return new H3Event(req, res);
}
function _normalizeNodeHeaders(nodeHeaders) {
  const headers = new Headers();
  for (const [name, value] of Object.entries(nodeHeaders)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        headers.append(name, item);
      }
    } else if (value) {
      headers.set(name, value);
    }
  }
  return headers;
}

function defineEventHandler(handler) {
  if (typeof handler === "function") {
    handler.__is_handler__ = true;
    return handler;
  }
  const _hooks = {
    onRequest: _normalizeArray(handler.onRequest),
    onBeforeResponse: _normalizeArray(handler.onBeforeResponse)
  };
  const _handler = (event) => {
    return _callHandler(event, handler.handler, _hooks);
  };
  _handler.__is_handler__ = true;
  _handler.__resolve__ = handler.handler.__resolve__;
  _handler.__websocket__ = handler.websocket;
  return _handler;
}
function _normalizeArray(input) {
  return input ? Array.isArray(input) ? input : [input] : void 0;
}
async function _callHandler(event, handler, hooks) {
  if (hooks.onRequest) {
    for (const hook of hooks.onRequest) {
      await hook(event);
      if (event.handled) {
        return;
      }
    }
  }
  const body = await handler(event);
  const response = { body };
  if (hooks.onBeforeResponse) {
    for (const hook of hooks.onBeforeResponse) {
      await hook(event, response);
    }
  }
  return response.body;
}
const eventHandler = defineEventHandler;
function isEventHandler(input) {
  return hasProp(input, "__is_handler__");
}
function toEventHandler(input, _, _route) {
  return input;
}
function defineLazyEventHandler(factory) {
  let _promise;
  let _resolved;
  const resolveHandler = () => {
    if (_resolved) {
      return Promise.resolve(_resolved);
    }
    if (!_promise) {
      _promise = Promise.resolve(factory()).then((r) => {
        const handler2 = r.default || r;
        if (typeof handler2 !== "function") {
          throw new TypeError(
            "Invalid lazy handler result. It should be a function:",
            handler2
          );
        }
        _resolved = { handler: toEventHandler(r.default || r) };
        return _resolved;
      });
    }
    return _promise;
  };
  const handler = eventHandler((event) => {
    if (_resolved) {
      return _resolved.handler(event);
    }
    return resolveHandler().then((r) => r.handler(event));
  });
  handler.__resolve__ = resolveHandler;
  return handler;
}
const lazyEventHandler = defineLazyEventHandler;

function createApp(options = {}) {
  const stack = [];
  const handler = createAppEventHandler(stack, options);
  const resolve = createResolver(stack);
  handler.__resolve__ = resolve;
  const getWebsocket = cachedFn(() => websocketOptions(resolve, options));
  const app = {
    // @ts-expect-error
    use: (arg1, arg2, arg3) => use(app, arg1, arg2, arg3),
    resolve,
    handler,
    stack,
    options,
    get websocket() {
      return getWebsocket();
    }
  };
  return app;
}
function use(app, arg1, arg2, arg3) {
  if (Array.isArray(arg1)) {
    for (const i of arg1) {
      use(app, i, arg2, arg3);
    }
  } else if (Array.isArray(arg2)) {
    for (const i of arg2) {
      use(app, arg1, i, arg3);
    }
  } else if (typeof arg1 === "string") {
    app.stack.push(
      normalizeLayer({ ...arg3, route: arg1, handler: arg2 })
    );
  } else if (typeof arg1 === "function") {
    app.stack.push(normalizeLayer({ ...arg2, handler: arg1 }));
  } else {
    app.stack.push(normalizeLayer({ ...arg1 }));
  }
  return app;
}
function createAppEventHandler(stack, options) {
  const spacing = options.debug ? 2 : void 0;
  return eventHandler(async (event) => {
    event.node.req.originalUrl = event.node.req.originalUrl || event.node.req.url || "/";
    const _rawReqUrl = event.node.req.url || "/";
    const _reqPath = _decodePath(event._path || _rawReqUrl);
    event._path = _reqPath;
    const _needsRawUrl = _reqPath !== _rawReqUrl;
    let _layerPath;
    if (options.onRequest) {
      await options.onRequest(event);
    }
    for (const layer of stack) {
      if (layer.route.length > 1) {
        if (!_reqPath.startsWith(layer.route)) {
          continue;
        }
        _layerPath = _reqPath.slice(layer.route.length) || "/";
      } else {
        _layerPath = _reqPath;
      }
      if (layer.match && !layer.match(_layerPath, event)) {
        continue;
      }
      event._path = _layerPath;
      event.node.req.url = _needsRawUrl ? layer.route.length > 1 ? _rawReqUrl.slice(layer.route.length) || "/" : _rawReqUrl : _layerPath;
      const val = await layer.handler(event);
      const _body = val === void 0 ? void 0 : await val;
      if (_body !== void 0) {
        const _response = { body: _body };
        if (options.onBeforeResponse) {
          event._onBeforeResponseCalled = true;
          await options.onBeforeResponse(event, _response);
        }
        await handleHandlerResponse(event, _response.body, spacing);
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, _response);
        }
        return;
      }
      if (event.handled) {
        if (options.onAfterResponse) {
          event._onAfterResponseCalled = true;
          await options.onAfterResponse(event, void 0);
        }
        return;
      }
    }
    if (!event.handled) {
      throw createError$1({
        statusCode: 404,
        statusMessage: `Cannot find any path matching ${event.path || "/"}.`
      });
    }
    if (options.onAfterResponse) {
      event._onAfterResponseCalled = true;
      await options.onAfterResponse(event, void 0);
    }
  });
}
function createResolver(stack) {
  return async (path) => {
    let _layerPath;
    for (const layer of stack) {
      if (layer.route === "/" && !layer.handler.__resolve__) {
        continue;
      }
      if (!path.startsWith(layer.route)) {
        continue;
      }
      _layerPath = path.slice(layer.route.length) || "/";
      if (layer.match && !layer.match(_layerPath, void 0)) {
        continue;
      }
      let res = { route: layer.route, handler: layer.handler };
      if (res.handler.__resolve__) {
        const _res = await res.handler.__resolve__(_layerPath);
        if (!_res) {
          continue;
        }
        res = {
          ...res,
          ..._res,
          route: joinURL(res.route || "/", _res.route || "/")
        };
      }
      return res;
    }
  };
}
function normalizeLayer(input) {
  let handler = input.handler;
  if (handler.handler) {
    handler = handler.handler;
  }
  if (input.lazy) {
    handler = lazyEventHandler(handler);
  } else if (!isEventHandler(handler)) {
    handler = toEventHandler(handler, void 0, input.route);
  }
  return {
    route: withoutTrailingSlash(input.route),
    match: input.match,
    handler
  };
}
function handleHandlerResponse(event, val, jsonSpace) {
  if (val === null) {
    return sendNoContent(event);
  }
  if (val) {
    if (isWebResponse(val)) {
      return sendWebResponse(event, val);
    }
    if (isStream(val)) {
      return sendStream(event, val);
    }
    if (val.buffer) {
      return send(event, val);
    }
    if (val.arrayBuffer && typeof val.arrayBuffer === "function") {
      return val.arrayBuffer().then((arrayBuffer) => {
        return send(event, Buffer.from(arrayBuffer), val.type);
      });
    }
    if (val instanceof Error) {
      throw createError$1(val);
    }
    if (typeof val.end === "function") {
      return true;
    }
  }
  const valType = typeof val;
  if (valType === "string") {
    return send(event, val, MIMES.html);
  }
  if (valType === "object" || valType === "boolean" || valType === "number") {
    return send(event, JSON.stringify(val, void 0, jsonSpace), MIMES.json);
  }
  if (valType === "bigint") {
    return send(event, val.toString(), MIMES.json);
  }
  throw createError$1({
    statusCode: 500,
    statusMessage: `[h3] Cannot send ${valType} as response.`
  });
}
function cachedFn(fn) {
  let cache;
  return () => {
    if (!cache) {
      cache = fn();
    }
    return cache;
  };
}
function _decodePath(url) {
  const qIndex = url.indexOf("?");
  const path = qIndex === -1 ? url : url.slice(0, qIndex);
  const query = qIndex === -1 ? "" : url.slice(qIndex);
  const decodedPath = path.includes("%25") ? decodePath(path.replace(/%25/g, "%2525")) : decodePath(path);
  return decodedPath + query;
}
function websocketOptions(evResolver, appOptions) {
  return {
    ...appOptions.websocket,
    async resolve(info) {
      const url = info.request?.url || info.url || "/";
      const { pathname } = typeof url === "string" ? parseURL(url) : url;
      const resolved = await evResolver(pathname);
      return resolved?.handler?.__websocket__ || {};
    }
  };
}

const RouterMethods = [
  "connect",
  "delete",
  "get",
  "head",
  "options",
  "post",
  "put",
  "trace",
  "patch"
];
function createRouter(opts = {}) {
  const _router = createRouter$1({});
  const routes = {};
  let _matcher;
  const router = {};
  const addRoute = (path, handler, method) => {
    let route = routes[path];
    if (!route) {
      routes[path] = route = { path, handlers: {} };
      _router.insert(path, route);
    }
    if (Array.isArray(method)) {
      for (const m of method) {
        addRoute(path, handler, m);
      }
    } else {
      route.handlers[method] = toEventHandler(handler);
    }
    return router;
  };
  router.use = router.add = (path, handler, method) => addRoute(path, handler, method || "all");
  for (const method of RouterMethods) {
    router[method] = (path, handle) => router.add(path, handle, method);
  }
  const matchHandler = (path = "/", method = "get") => {
    const qIndex = path.indexOf("?");
    if (qIndex !== -1) {
      path = path.slice(0, Math.max(0, qIndex));
    }
    const matched = _router.lookup(path);
    if (!matched || !matched.handlers) {
      return {
        error: createError$1({
          statusCode: 404,
          name: "Not Found",
          statusMessage: `Cannot find any route matching ${path || "/"}.`
        })
      };
    }
    let handler = matched.handlers[method] || matched.handlers.all;
    if (!handler) {
      if (!_matcher) {
        _matcher = toRouteMatcher(_router);
      }
      const _matches = _matcher.matchAll(path).reverse();
      for (const _match of _matches) {
        if (_match.handlers[method]) {
          handler = _match.handlers[method];
          matched.handlers[method] = matched.handlers[method] || handler;
          break;
        }
        if (_match.handlers.all) {
          handler = _match.handlers.all;
          matched.handlers.all = matched.handlers.all || handler;
          break;
        }
      }
    }
    if (!handler) {
      return {
        error: createError$1({
          statusCode: 405,
          name: "Method Not Allowed",
          statusMessage: `Method ${method} is not allowed on this route.`
        })
      };
    }
    return { matched, handler };
  };
  const isPreemptive = opts.preemptive || opts.preemtive;
  router.handler = eventHandler((event) => {
    const match = matchHandler(
      event.path,
      event.method.toLowerCase()
    );
    if ("error" in match) {
      if (isPreemptive) {
        throw match.error;
      } else {
        return;
      }
    }
    event.context.matchedRoute = match.matched;
    const params = match.matched.params || {};
    event.context.params = params;
    return Promise.resolve(match.handler(event)).then((res) => {
      if (res === void 0 && isPreemptive) {
        return null;
      }
      return res;
    });
  });
  router.handler.__resolve__ = async (path) => {
    path = withLeadingSlash(path);
    const match = matchHandler(path);
    if ("error" in match) {
      return;
    }
    let res = {
      route: match.matched.path,
      handler: match.handler
    };
    if (match.handler.__resolve__) {
      const _res = await match.handler.__resolve__(path);
      if (!_res) {
        return;
      }
      res = { ...res, ..._res };
    }
    return res;
  };
  return router;
}
function toNodeListener(app) {
  const toNodeHandle = async function(req, res) {
    const event = createEvent(req, res);
    try {
      await app.handler(event);
    } catch (_error) {
      const error = createError$1(_error);
      if (!isError(_error)) {
        error.unhandled = true;
      }
      setResponseStatus(event, error.statusCode, error.statusMessage);
      if (app.options.onError) {
        await app.options.onError(error, event);
      }
      if (event.handled) {
        return;
      }
      if (error.unhandled || error.fatal) {
        console.error("[h3]", error.fatal ? "[fatal]" : "[unhandled]", error);
      }
      if (app.options.onBeforeResponse && !event._onBeforeResponseCalled) {
        await app.options.onBeforeResponse(event, { body: error });
      }
      await sendError(event, error, !!app.options.debug);
      if (app.options.onAfterResponse && !event._onAfterResponseCalled) {
        await app.options.onAfterResponse(event, { body: error });
      }
    }
  };
  return toNodeHandle;
}

function flatHooks(configHooks, hooks = {}, parentName) {
  for (const key in configHooks) {
    const subHook = configHooks[key];
    const name = parentName ? `${parentName}:${key}` : key;
    if (typeof subHook === "object" && subHook !== null) {
      flatHooks(subHook, hooks, name);
    } else if (typeof subHook === "function") {
      hooks[name] = subHook;
    }
  }
  return hooks;
}
const defaultTask = { run: (function_) => function_() };
const _createTask = () => defaultTask;
const createTask = typeof console.createTask !== "undefined" ? console.createTask : _createTask;
function serialTaskCaller(hooks, args) {
  const name = args.shift();
  const task = createTask(name);
  return hooks.reduce(
    (promise, hookFunction) => promise.then(() => task.run(() => hookFunction(...args))),
    Promise.resolve()
  );
}
function parallelTaskCaller(hooks, args) {
  const name = args.shift();
  const task = createTask(name);
  return Promise.all(hooks.map((hook) => task.run(() => hook(...args))));
}
function callEachWith(callbacks, arg0) {
  for (const callback of [...callbacks]) {
    callback(arg0);
  }
}

class Hookable {
  constructor() {
    this._hooks = {};
    this._before = void 0;
    this._after = void 0;
    this._deprecatedMessages = void 0;
    this._deprecatedHooks = {};
    this.hook = this.hook.bind(this);
    this.callHook = this.callHook.bind(this);
    this.callHookWith = this.callHookWith.bind(this);
  }
  hook(name, function_, options = {}) {
    if (!name || typeof function_ !== "function") {
      return () => {
      };
    }
    const originalName = name;
    let dep;
    while (this._deprecatedHooks[name]) {
      dep = this._deprecatedHooks[name];
      name = dep.to;
    }
    if (dep && !options.allowDeprecated) {
      let message = dep.message;
      if (!message) {
        message = `${originalName} hook has been deprecated` + (dep.to ? `, please use ${dep.to}` : "");
      }
      if (!this._deprecatedMessages) {
        this._deprecatedMessages = /* @__PURE__ */ new Set();
      }
      if (!this._deprecatedMessages.has(message)) {
        console.warn(message);
        this._deprecatedMessages.add(message);
      }
    }
    if (!function_.name) {
      try {
        Object.defineProperty(function_, "name", {
          get: () => "_" + name.replace(/\W+/g, "_") + "_hook_cb",
          configurable: true
        });
      } catch {
      }
    }
    this._hooks[name] = this._hooks[name] || [];
    this._hooks[name].push(function_);
    return () => {
      if (function_) {
        this.removeHook(name, function_);
        function_ = void 0;
      }
    };
  }
  hookOnce(name, function_) {
    let _unreg;
    let _function = (...arguments_) => {
      if (typeof _unreg === "function") {
        _unreg();
      }
      _unreg = void 0;
      _function = void 0;
      return function_(...arguments_);
    };
    _unreg = this.hook(name, _function);
    return _unreg;
  }
  removeHook(name, function_) {
    if (this._hooks[name]) {
      const index = this._hooks[name].indexOf(function_);
      if (index !== -1) {
        this._hooks[name].splice(index, 1);
      }
      if (this._hooks[name].length === 0) {
        delete this._hooks[name];
      }
    }
  }
  deprecateHook(name, deprecated) {
    this._deprecatedHooks[name] = typeof deprecated === "string" ? { to: deprecated } : deprecated;
    const _hooks = this._hooks[name] || [];
    delete this._hooks[name];
    for (const hook of _hooks) {
      this.hook(name, hook);
    }
  }
  deprecateHooks(deprecatedHooks) {
    Object.assign(this._deprecatedHooks, deprecatedHooks);
    for (const name in deprecatedHooks) {
      this.deprecateHook(name, deprecatedHooks[name]);
    }
  }
  addHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    const removeFns = Object.keys(hooks).map(
      (key) => this.hook(key, hooks[key])
    );
    return () => {
      for (const unreg of removeFns.splice(0, removeFns.length)) {
        unreg();
      }
    };
  }
  removeHooks(configHooks) {
    const hooks = flatHooks(configHooks);
    for (const key in hooks) {
      this.removeHook(key, hooks[key]);
    }
  }
  removeAllHooks() {
    for (const key in this._hooks) {
      delete this._hooks[key];
    }
  }
  callHook(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(serialTaskCaller, name, ...arguments_);
  }
  callHookParallel(name, ...arguments_) {
    arguments_.unshift(name);
    return this.callHookWith(parallelTaskCaller, name, ...arguments_);
  }
  callHookWith(caller, name, ...arguments_) {
    const event = this._before || this._after ? { name, args: arguments_, context: {} } : void 0;
    if (this._before) {
      callEachWith(this._before, event);
    }
    const result = caller(
      name in this._hooks ? [...this._hooks[name]] : [],
      arguments_
    );
    if (result instanceof Promise) {
      return result.finally(() => {
        if (this._after && event) {
          callEachWith(this._after, event);
        }
      });
    }
    if (this._after && event) {
      callEachWith(this._after, event);
    }
    return result;
  }
  beforeEach(function_) {
    this._before = this._before || [];
    this._before.push(function_);
    return () => {
      if (this._before !== void 0) {
        const index = this._before.indexOf(function_);
        if (index !== -1) {
          this._before.splice(index, 1);
        }
      }
    };
  }
  afterEach(function_) {
    this._after = this._after || [];
    this._after.push(function_);
    return () => {
      if (this._after !== void 0) {
        const index = this._after.indexOf(function_);
        if (index !== -1) {
          this._after.splice(index, 1);
        }
      }
    };
  }
}
function createHooks() {
  return new Hookable();
}

const s=globalThis.Headers,i=globalThis.AbortController,l=globalThis.fetch||(()=>{throw new Error("[node-fetch-native] Failed to fetch: `globalThis.fetch` is not available!")});

class FetchError extends Error {
  constructor(message, opts) {
    super(message, opts);
    this.name = "FetchError";
    if (opts?.cause && !this.cause) {
      this.cause = opts.cause;
    }
  }
}
function createFetchError(ctx) {
  const errorMessage = ctx.error?.message || ctx.error?.toString() || "";
  const method = ctx.request?.method || ctx.options?.method || "GET";
  const url = ctx.request?.url || String(ctx.request) || "/";
  const requestStr = `[${method}] ${JSON.stringify(url)}`;
  const statusStr = ctx.response ? `${ctx.response.status} ${ctx.response.statusText}` : "<no response>";
  const message = `${requestStr}: ${statusStr}${errorMessage ? ` ${errorMessage}` : ""}`;
  const fetchError = new FetchError(
    message,
    ctx.error ? { cause: ctx.error } : void 0
  );
  for (const key of ["request", "options", "response"]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx[key];
      }
    });
  }
  for (const [key, refKey] of [
    ["data", "_data"],
    ["status", "status"],
    ["statusCode", "status"],
    ["statusText", "statusText"],
    ["statusMessage", "statusText"]
  ]) {
    Object.defineProperty(fetchError, key, {
      get() {
        return ctx.response && ctx.response[refKey];
      }
    });
  }
  return fetchError;
}

const payloadMethods = new Set(
  Object.freeze(["PATCH", "POST", "PUT", "DELETE"])
);
function isPayloadMethod(method = "GET") {
  return payloadMethods.has(method.toUpperCase());
}
function isJSONSerializable(value) {
  if (value === void 0) {
    return false;
  }
  const t = typeof value;
  if (t === "string" || t === "number" || t === "boolean" || t === null) {
    return true;
  }
  if (t !== "object") {
    return false;
  }
  if (Array.isArray(value)) {
    return true;
  }
  if (value.buffer) {
    return false;
  }
  if (value instanceof FormData || value instanceof URLSearchParams) {
    return false;
  }
  return value.constructor && value.constructor.name === "Object" || typeof value.toJSON === "function";
}
const textTypes = /* @__PURE__ */ new Set([
  "image/svg",
  "application/xml",
  "application/xhtml",
  "application/html"
]);
const JSON_RE = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
function detectResponseType(_contentType = "") {
  if (!_contentType) {
    return "json";
  }
  const contentType = _contentType.split(";").shift() || "";
  if (JSON_RE.test(contentType)) {
    return "json";
  }
  if (contentType === "text/event-stream") {
    return "stream";
  }
  if (textTypes.has(contentType) || contentType.startsWith("text/")) {
    return "text";
  }
  return "blob";
}
function resolveFetchOptions(request, input, defaults, Headers) {
  const headers = mergeHeaders(
    input?.headers ?? request?.headers,
    defaults?.headers,
    Headers
  );
  let query;
  if (defaults?.query || defaults?.params || input?.params || input?.query) {
    query = {
      ...defaults?.params,
      ...defaults?.query,
      ...input?.params,
      ...input?.query
    };
  }
  return {
    ...defaults,
    ...input,
    query,
    params: query,
    headers
  };
}
function mergeHeaders(input, defaults, Headers) {
  if (!defaults) {
    return new Headers(input);
  }
  const headers = new Headers(defaults);
  if (input) {
    for (const [key, value] of Symbol.iterator in input || Array.isArray(input) ? input : new Headers(input)) {
      headers.set(key, value);
    }
  }
  return headers;
}
async function callHooks(context, hooks) {
  if (hooks) {
    if (Array.isArray(hooks)) {
      for (const hook of hooks) {
        await hook(context);
      }
    } else {
      await hooks(context);
    }
  }
}

const retryStatusCodes = /* @__PURE__ */ new Set([
  408,
  // Request Timeout
  409,
  // Conflict
  425,
  // Too Early (Experimental)
  429,
  // Too Many Requests
  500,
  // Internal Server Error
  502,
  // Bad Gateway
  503,
  // Service Unavailable
  504
  // Gateway Timeout
]);
const nullBodyResponses = /* @__PURE__ */ new Set([101, 204, 205, 304]);
function createFetch(globalOptions = {}) {
  const {
    fetch = globalThis.fetch,
    Headers = globalThis.Headers,
    AbortController = globalThis.AbortController
  } = globalOptions;
  async function onError(context) {
    const isAbort = context.error && context.error.name === "AbortError" && !context.options.timeout || false;
    if (context.options.retry !== false && !isAbort) {
      let retries;
      if (typeof context.options.retry === "number") {
        retries = context.options.retry;
      } else {
        retries = isPayloadMethod(context.options.method) ? 0 : 1;
      }
      const responseCode = context.response && context.response.status || 500;
      if (retries > 0 && (Array.isArray(context.options.retryStatusCodes) ? context.options.retryStatusCodes.includes(responseCode) : retryStatusCodes.has(responseCode))) {
        const retryDelay = typeof context.options.retryDelay === "function" ? context.options.retryDelay(context) : context.options.retryDelay || 0;
        if (retryDelay > 0) {
          await new Promise((resolve) => setTimeout(resolve, retryDelay));
        }
        return $fetchRaw(context.request, {
          ...context.options,
          retry: retries - 1
        });
      }
    }
    const error = createFetchError(context);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(error, $fetchRaw);
    }
    throw error;
  }
  const $fetchRaw = async function $fetchRaw2(_request, _options = {}) {
    const context = {
      request: _request,
      options: resolveFetchOptions(
        _request,
        _options,
        globalOptions.defaults,
        Headers
      ),
      response: void 0,
      error: void 0
    };
    if (context.options.method) {
      context.options.method = context.options.method.toUpperCase();
    }
    if (context.options.onRequest) {
      await callHooks(context, context.options.onRequest);
      if (!(context.options.headers instanceof Headers)) {
        context.options.headers = new Headers(
          context.options.headers || {}
          /* compat */
        );
      }
    }
    if (typeof context.request === "string") {
      if (context.options.baseURL) {
        context.request = withBase(context.request, context.options.baseURL);
      }
      if (context.options.query) {
        context.request = withQuery(context.request, context.options.query);
        delete context.options.query;
      }
      if ("query" in context.options) {
        delete context.options.query;
      }
      if ("params" in context.options) {
        delete context.options.params;
      }
    }
    if (context.options.body && isPayloadMethod(context.options.method)) {
      if (isJSONSerializable(context.options.body)) {
        const contentType = context.options.headers.get("content-type");
        if (typeof context.options.body !== "string") {
          context.options.body = contentType === "application/x-www-form-urlencoded" ? new URLSearchParams(
            context.options.body
          ).toString() : JSON.stringify(context.options.body);
        }
        if (!contentType) {
          context.options.headers.set("content-type", "application/json");
        }
        if (!context.options.headers.has("accept")) {
          context.options.headers.set("accept", "application/json");
        }
      } else if (
        // ReadableStream Body
        "pipeTo" in context.options.body && typeof context.options.body.pipeTo === "function" || // Node.js Stream Body
        typeof context.options.body.pipe === "function"
      ) {
        if (!("duplex" in context.options)) {
          context.options.duplex = "half";
        }
      }
    }
    let abortTimeout;
    if (!context.options.signal && context.options.timeout) {
      const controller = new AbortController();
      abortTimeout = setTimeout(() => {
        const error = new Error(
          "[TimeoutError]: The operation was aborted due to timeout"
        );
        error.name = "TimeoutError";
        error.code = 23;
        controller.abort(error);
      }, context.options.timeout);
      context.options.signal = controller.signal;
    }
    try {
      context.response = await fetch(
        context.request,
        context.options
      );
    } catch (error) {
      context.error = error;
      if (context.options.onRequestError) {
        await callHooks(
          context,
          context.options.onRequestError
        );
      }
      return await onError(context);
    } finally {
      if (abortTimeout) {
        clearTimeout(abortTimeout);
      }
    }
    const hasBody = (context.response.body || // https://github.com/unjs/ofetch/issues/324
    // https://github.com/unjs/ofetch/issues/294
    // https://github.com/JakeChampion/fetch/issues/1454
    context.response._bodyInit) && !nullBodyResponses.has(context.response.status) && context.options.method !== "HEAD";
    if (hasBody) {
      const responseType = (context.options.parseResponse ? "json" : context.options.responseType) || detectResponseType(context.response.headers.get("content-type") || "");
      switch (responseType) {
        case "json": {
          const data = await context.response.text();
          const parseFunction = context.options.parseResponse || destr;
          context.response._data = parseFunction(data);
          break;
        }
        case "stream": {
          context.response._data = context.response.body || context.response._bodyInit;
          break;
        }
        default: {
          context.response._data = await context.response[responseType]();
        }
      }
    }
    if (context.options.onResponse) {
      await callHooks(
        context,
        context.options.onResponse
      );
    }
    if (!context.options.ignoreResponseError && context.response.status >= 400 && context.response.status < 600) {
      if (context.options.onResponseError) {
        await callHooks(
          context,
          context.options.onResponseError
        );
      }
      return await onError(context);
    }
    return context.response;
  };
  const $fetch = async function $fetch2(request, options) {
    const r = await $fetchRaw(request, options);
    return r._data;
  };
  $fetch.raw = $fetchRaw;
  $fetch.native = (...args) => fetch(...args);
  $fetch.create = (defaultOptions = {}, customGlobalOptions = {}) => createFetch({
    ...globalOptions,
    ...customGlobalOptions,
    defaults: {
      ...globalOptions.defaults,
      ...customGlobalOptions.defaults,
      ...defaultOptions
    }
  });
  return $fetch;
}

function createNodeFetch() {
  const useKeepAlive = JSON.parse(process.env.FETCH_KEEP_ALIVE || "false");
  if (!useKeepAlive) {
    return l;
  }
  const agentOptions = { keepAlive: true };
  const httpAgent = new http.Agent(agentOptions);
  const httpsAgent = new https.Agent(agentOptions);
  const nodeFetchOptions = {
    agent(parsedURL) {
      return parsedURL.protocol === "http:" ? httpAgent : httpsAgent;
    }
  };
  return function nodeFetchWithKeepAlive(input, init) {
    return l(input, { ...nodeFetchOptions, ...init });
  };
}
const fetch = globalThis.fetch ? (...args) => globalThis.fetch(...args) : createNodeFetch();
const Headers$1 = globalThis.Headers || s;
const AbortController$1 = globalThis.AbortController || i;
const ofetch = createFetch({ fetch, Headers: Headers$1, AbortController: AbortController$1 });
const $fetch = ofetch;

function wrapToPromise(value) {
  if (!value || typeof value.then !== "function") {
    return Promise.resolve(value);
  }
  return value;
}
function asyncCall(function_, ...arguments_) {
  try {
    return wrapToPromise(function_(...arguments_));
  } catch (error) {
    return Promise.reject(error);
  }
}
function isPrimitive(value) {
  const type = typeof value;
  return value === null || type !== "object" && type !== "function";
}
function isPureObject(value) {
  const proto = Object.getPrototypeOf(value);
  return !proto || proto.isPrototypeOf(Object);
}
function stringify(value) {
  if (isPrimitive(value)) {
    return String(value);
  }
  if (isPureObject(value) || Array.isArray(value)) {
    return JSON.stringify(value);
  }
  if (typeof value.toJSON === "function") {
    return stringify(value.toJSON());
  }
  throw new Error("[unstorage] Cannot stringify value!");
}
const BASE64_PREFIX = "base64:";
function serializeRaw(value) {
  if (typeof value === "string") {
    return value;
  }
  return BASE64_PREFIX + base64Encode(value);
}
function deserializeRaw(value) {
  if (typeof value !== "string") {
    return value;
  }
  if (!value.startsWith(BASE64_PREFIX)) {
    return value;
  }
  return base64Decode(value.slice(BASE64_PREFIX.length));
}
function base64Decode(input) {
  if (globalThis.Buffer) {
    return Buffer.from(input, "base64");
  }
  return Uint8Array.from(
    globalThis.atob(input),
    (c) => c.codePointAt(0)
  );
}
function base64Encode(input) {
  if (globalThis.Buffer) {
    return Buffer.from(input).toString("base64");
  }
  return globalThis.btoa(String.fromCodePoint(...input));
}

const storageKeyProperties = [
  "has",
  "hasItem",
  "get",
  "getItem",
  "getItemRaw",
  "set",
  "setItem",
  "setItemRaw",
  "del",
  "remove",
  "removeItem",
  "getMeta",
  "setMeta",
  "removeMeta",
  "getKeys",
  "clear",
  "mount",
  "unmount"
];
const nonItemKeyProperties = /* @__PURE__ */ new Set([
  "getKeys",
  "clear",
  "mount",
  "unmount"
]);
function prefixStorage(storage, base) {
  if (base?.includes("?")) {
    throw new Error(`[unstorage] Invalid base: ${JSON.stringify(base)}`);
  }
  base = normalizeBaseKey(base);
  if (!base) {
    return storage;
  }
  const itemKey = (key) => {
    if (!normalizeKey$1(key)) {
      throw new Error(`[unstorage] Invalid key: ${JSON.stringify(key)}`);
    }
    return base + key;
  };
  const nsStorage = { ...storage };
  for (const property of storageKeyProperties) {
    nsStorage[property] = nonItemKeyProperties.has(property) ? (key = "", ...args) => (
      // @ts-ignore
      storage[property](base + key, ...args)
    ) : async (key = "", ...args) => (
      // @ts-ignore
      storage[property](itemKey(key), ...args)
    );
  }
  nsStorage.getKeys = (key = "", ...arguments_) => storage.getKeys(base + key, ...arguments_).then((keys) => keys.map((key2) => key2.slice(base.length)));
  nsStorage.keys = nsStorage.getKeys;
  nsStorage.getItems = async (items, commonOptions) => {
    const prefixedItems = items.map(
      (item) => typeof item === "string" ? itemKey(item) : { ...item, key: itemKey(item.key) }
    );
    const results = await storage.getItems(prefixedItems, commonOptions);
    return results.map((entry) => ({
      key: entry.key.slice(base.length),
      value: entry.value
    }));
  };
  nsStorage.setItems = async (items, commonOptions) => {
    const prefixedItems = items.map((item) => ({
      key: itemKey(item.key),
      value: item.value,
      options: item.options
    }));
    return storage.setItems(prefixedItems, commonOptions);
  };
  return nsStorage;
}
function normalizeKey$1(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
}
function hasDotSegment(key) {
  return key.split(":").some((segment) => segment === "." || segment === "..");
}
function joinKeys(...keys) {
  return normalizeKey$1(keys.join(":"));
}
function normalizeBaseKey(base) {
  base = normalizeKey$1(base);
  return base ? base + ":" : "";
}
function filterKeyByDepth(key, depth) {
  if (depth === void 0) {
    return true;
  }
  let substrCount = 0;
  let index = key.indexOf(":");
  while (index > -1) {
    substrCount++;
    index = key.indexOf(":", index + 1);
  }
  return substrCount <= depth;
}
function filterKeyByBase(key, base) {
  if (base) {
    return key.startsWith(base) && key[key.length - 1] !== "$";
  }
  return key[key.length - 1] !== "$";
}

function defineDriver$1(factory) {
  return factory;
}

const DRIVER_NAME$1 = "memory";
const memory = defineDriver$1(() => {
  const data = /* @__PURE__ */ new Map();
  return {
    name: DRIVER_NAME$1,
    getInstance: () => data,
    hasItem(key) {
      return data.has(key);
    },
    getItem(key) {
      return data.get(key) ?? null;
    },
    getItemRaw(key) {
      return data.get(key) ?? null;
    },
    setItem(key, value) {
      data.set(key, value);
    },
    setItemRaw(key, value) {
      data.set(key, value);
    },
    removeItem(key) {
      data.delete(key);
    },
    getKeys() {
      return [...data.keys()];
    },
    clear() {
      data.clear();
    },
    dispose() {
      data.clear();
    }
  };
});

function createStorage(options = {}) {
  const context = {
    mounts: { "": options.driver || memory() },
    mountpoints: [""],
    watching: false,
    watchListeners: [],
    unwatch: {}
  };
  const normalizeItemKey = (key) => {
    const normalizedKey = normalizeKey$1(key);
    if (!normalizedKey || hasDotSegment(normalizedKey)) {
      throw new Error(`[unstorage] Invalid key: ${JSON.stringify(key)}`);
    }
    return normalizedKey;
  };
  const normalizeBase = (base) => {
    const normalizedBase = normalizeBaseKey(base);
    if (hasDotSegment(normalizedBase)) {
      throw new Error(`[unstorage] Invalid base: ${JSON.stringify(base)}`);
    }
    return normalizedBase;
  };
  const getMount = (key) => {
    for (const base of context.mountpoints) {
      if (key.startsWith(base)) {
        return {
          base,
          relativeKey: key.slice(base.length),
          driver: context.mounts[base]
        };
      }
    }
    return {
      base: "",
      relativeKey: key,
      driver: context.mounts[""]
    };
  };
  const getMounts = (base, includeParent) => {
    return context.mountpoints.filter(
      (mountpoint) => mountpoint.startsWith(base) || includeParent && base.startsWith(mountpoint)
    ).map((mountpoint) => ({
      relativeBase: base.length > mountpoint.length ? base.slice(mountpoint.length) : void 0,
      mountpoint,
      driver: context.mounts[mountpoint]
    }));
  };
  const onChange = (event, key) => {
    if (!context.watching) {
      return;
    }
    key = normalizeKey$1(key);
    for (const listener of context.watchListeners) {
      listener(event, key);
    }
  };
  const startWatch = async () => {
    if (context.watching) {
      return;
    }
    context.watching = true;
    for (const mountpoint in context.mounts) {
      context.unwatch[mountpoint] = await watch(
        context.mounts[mountpoint],
        onChange,
        mountpoint
      );
    }
  };
  const stopWatch = async () => {
    if (!context.watching) {
      return;
    }
    for (const mountpoint in context.unwatch) {
      await context.unwatch[mountpoint]();
    }
    context.unwatch = {};
    context.watching = false;
  };
  const runBatch = (items, commonOptions, cb) => {
    const batches = /* @__PURE__ */ new Map();
    const getBatch = (mount) => {
      let batch = batches.get(mount.base);
      if (!batch) {
        batch = {
          driver: mount.driver,
          base: mount.base,
          items: []
        };
        batches.set(mount.base, batch);
      }
      return batch;
    };
    for (const item of items) {
      const isStringItem = typeof item === "string";
      const key = normalizeItemKey(isStringItem ? item : item.key);
      const value = isStringItem ? void 0 : item.value;
      const options2 = isStringItem || !item.options ? commonOptions : { ...commonOptions, ...item.options };
      const mount = getMount(key);
      getBatch(mount).items.push({
        key,
        value,
        relativeKey: mount.relativeKey,
        options: options2
      });
    }
    return Promise.all([...batches.values()].map((batch) => cb(batch))).then(
      (r) => r.flat()
    );
  };
  const storage = {
    // Item
    async hasItem(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.hasItem, relativeKey, opts);
    },
    async getItem(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => destr(value)
      );
    },
    async getItems(items, commonOptions = {}) {
      return runBatch(items, commonOptions, (batch) => {
        if (batch.driver.getItems) {
          return asyncCall(
            batch.driver.getItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              options: item.options
            })),
            commonOptions
          ).then(
            (r) => r.map((item) => ({
              key: joinKeys(batch.base, item.key),
              value: destr(item.value)
            }))
          );
        }
        return Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.getItem,
              item.relativeKey,
              item.options
            ).then((value) => ({
              key: item.key,
              value: destr(value)
            }));
          })
        );
      });
    },
    async getItemRaw(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.getItemRaw) {
        return asyncCall(driver.getItemRaw, relativeKey, opts);
      }
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => deserializeRaw(value)
      );
    },
    async setItem(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key);
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.setItem) {
        return;
      }
      await asyncCall(driver.setItem, relativeKey, stringify(value), opts);
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async setItems(items, commonOptions) {
      await runBatch(items, commonOptions, async (batch) => {
        if (batch.driver.setItems) {
          return asyncCall(
            batch.driver.setItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              value: stringify(item.value),
              options: item.options
            })),
            commonOptions
          );
        }
        if (!batch.driver.setItem) {
          return;
        }
        await Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.setItem,
              item.relativeKey,
              stringify(item.value),
              item.options
            );
          })
        );
      });
    },
    async setItemRaw(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key, opts);
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.setItemRaw) {
        await asyncCall(driver.setItemRaw, relativeKey, value, opts);
      } else if (driver.setItem) {
        await asyncCall(driver.setItem, relativeKey, serializeRaw(value), opts);
      } else {
        return;
      }
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async removeItem(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { removeMeta: opts };
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.removeItem) {
        return;
      }
      await asyncCall(driver.removeItem, relativeKey, opts);
      if (opts.removeMeta || opts.removeMata) {
        await asyncCall(driver.removeItem, relativeKey + "$", opts);
      }
      if (!driver.watch) {
        onChange("remove", key);
      }
    },
    // Meta
    async getMeta(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { nativeOnly: opts };
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      const meta = /* @__PURE__ */ Object.create(null);
      if (driver.getMeta) {
        Object.assign(meta, await asyncCall(driver.getMeta, relativeKey, opts));
      }
      if (!opts.nativeOnly) {
        const value = await asyncCall(
          driver.getItem,
          relativeKey + "$",
          opts
        ).then((value_) => destr(value_));
        if (value && typeof value === "object") {
          if (typeof value.atime === "string") {
            value.atime = new Date(value.atime);
          }
          if (typeof value.mtime === "string") {
            value.mtime = new Date(value.mtime);
          }
          Object.assign(meta, value);
        }
      }
      return meta;
    },
    async setMeta(key, value, opts = {}) {
      return this.setItem(normalizeItemKey(key) + "$", value, opts);
    },
    async removeMeta(key, opts = {}) {
      return this.removeItem(normalizeItemKey(key) + "$", opts);
    },
    // Keys
    async getKeys(base, opts = {}) {
      base = normalizeBase(base);
      const mounts = getMounts(base, true);
      let maskedMounts = [];
      const allKeys = [];
      let allMountsSupportMaxDepth = true;
      for (const mount of mounts) {
        if (!mount.driver.flags?.maxDepth) {
          allMountsSupportMaxDepth = false;
        }
        const rawKeys = await asyncCall(
          mount.driver.getKeys,
          mount.relativeBase,
          opts
        );
        for (const key of rawKeys) {
          const fullKey = mount.mountpoint + normalizeKey$1(key);
          if (!maskedMounts.some((p) => fullKey.startsWith(p))) {
            allKeys.push(fullKey);
          }
        }
        maskedMounts = [
          mount.mountpoint,
          ...maskedMounts.filter((p) => !p.startsWith(mount.mountpoint))
        ];
      }
      const shouldFilterByDepth = opts.maxDepth !== void 0 && !allMountsSupportMaxDepth;
      return allKeys.filter(
        (key) => (!shouldFilterByDepth || filterKeyByDepth(key, opts.maxDepth)) && filterKeyByBase(key, base)
      );
    },
    // Utils
    async clear(base, opts = {}) {
      base = normalizeBase(base);
      await Promise.all(
        getMounts(base, false).map(async (m) => {
          if (m.driver.clear) {
            return asyncCall(m.driver.clear, m.relativeBase, opts);
          }
          if (m.driver.removeItem) {
            const keys = await m.driver.getKeys(m.relativeBase || "", opts);
            return Promise.all(
              keys.map((key) => m.driver.removeItem(key, opts))
            );
          }
        })
      );
    },
    async dispose() {
      await Promise.all(
        Object.values(context.mounts).map((driver) => dispose(driver))
      );
    },
    async watch(callback) {
      await startWatch();
      context.watchListeners.push(callback);
      return async () => {
        context.watchListeners = context.watchListeners.filter(
          (listener) => listener !== callback
        );
        if (context.watchListeners.length === 0) {
          await stopWatch();
        }
      };
    },
    async unwatch() {
      context.watchListeners = [];
      await stopWatch();
    },
    // Mount
    mount(base, driver) {
      base = normalizeBase(base);
      if (base && context.mounts[base]) {
        throw new Error(`already mounted at ${base}`);
      }
      if (base) {
        context.mountpoints.push(base);
        context.mountpoints.sort((a, b) => b.length - a.length);
      }
      context.mounts[base] = driver;
      if (context.watching) {
        Promise.resolve(watch(driver, onChange, base)).then((unwatcher) => {
          context.unwatch[base] = unwatcher;
        }).catch(console.error);
      }
      return storage;
    },
    async unmount(base, _dispose = true) {
      base = normalizeBaseKey(base);
      if (!base || !context.mounts[base]) {
        return;
      }
      if (context.watching && base in context.unwatch) {
        context.unwatch[base]?.();
        delete context.unwatch[base];
      }
      if (_dispose) {
        await dispose(context.mounts[base]);
      }
      context.mountpoints = context.mountpoints.filter((key) => key !== base);
      delete context.mounts[base];
    },
    getMount(key = "") {
      key = normalizeKey$1(key) + ":";
      const m = getMount(key);
      return {
        driver: m.driver,
        base: m.base
      };
    },
    getMounts(base = "", opts = {}) {
      base = normalizeKey$1(base);
      const mounts = getMounts(base, opts.parents);
      return mounts.map((m) => ({
        driver: m.driver,
        base: m.mountpoint
      }));
    },
    // Aliases
    keys: (base, opts = {}) => storage.getKeys(base, opts),
    get: (key, opts = {}) => storage.getItem(key, opts),
    set: (key, value, opts = {}) => storage.setItem(key, value, opts),
    has: (key, opts = {}) => storage.hasItem(key, opts),
    del: (key, opts = {}) => storage.removeItem(key, opts),
    remove: (key, opts = {}) => storage.removeItem(key, opts)
  };
  return storage;
}
function watch(driver, onChange, base) {
  return driver.watch ? driver.watch((event, key) => onChange(event, base + key)) : () => {
  };
}
async function dispose(driver) {
  if (typeof driver.dispose === "function") {
    await asyncCall(driver.dispose);
  }
}

const _assets = {

};

const normalizeKey = function normalizeKey(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
};

const assets$1 = {
  getKeys() {
    return Promise.resolve(Object.keys(_assets))
  },
  hasItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(id in _assets)
  },
  getItem (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].import() : null)
  },
  getMeta (id) {
    id = normalizeKey(id);
    return Promise.resolve(_assets[id] ? _assets[id].meta : {})
  }
};

function defineDriver(factory) {
  return factory;
}
function createError(driver, message, opts) {
  const err = new Error(`[unstorage] [${driver}] ${message}`, opts);
  if (Error.captureStackTrace) {
    Error.captureStackTrace(err, createError);
  }
  return err;
}
function createRequiredError(driver, name) {
  if (Array.isArray(name)) {
    return createError(
      driver,
      `Missing some of the required options ${name.map((n) => "`" + n + "`").join(", ")}`
    );
  }
  return createError(driver, `Missing required option \`${name}\`.`);
}

function ignoreNotfound(err) {
  return err.code === "ENOENT" || err.code === "EISDIR" ? null : err;
}
function ignoreExists(err) {
  return err.code === "EEXIST" ? null : err;
}
async function writeFile(path, data, encoding) {
  await ensuredir(dirname$1(path));
  return promises.writeFile(path, data, encoding);
}
function readFile(path, encoding) {
  return promises.readFile(path, encoding ?? null).catch(ignoreNotfound);
}
function unlink(path) {
  return promises.unlink(path).catch(ignoreNotfound);
}
function readdir(dir) {
  return promises.readdir(dir, { withFileTypes: true }).catch(ignoreNotfound).then((r) => r || []);
}
async function ensuredir(dir) {
  if (existsSync(dir)) {
    return;
  }
  await ensuredir(dirname$1(dir)).catch(ignoreExists);
  await promises.mkdir(dir).catch(ignoreExists);
}
async function readdirRecursive(dir, ignore, maxDepth) {
  if (ignore && ignore(dir)) {
    return [];
  }
  const entries = await readdir(dir);
  const files = [];
  await Promise.all(
    entries.map(async (entry) => {
      const entryPath = resolve$1(dir, entry.name);
      if (entry.isDirectory()) {
        if (maxDepth === void 0 || maxDepth > 0) {
          const dirFiles = await readdirRecursive(
            entryPath,
            ignore,
            maxDepth === void 0 ? void 0 : maxDepth - 1
          );
          files.push(...dirFiles.map((f) => entry.name + "/" + f));
        }
      } else {
        if (!(ignore && ignore(entry.name))) {
          files.push(entry.name);
        }
      }
    })
  );
  return files;
}
async function rmRecursive(dir) {
  const entries = await readdir(dir);
  await Promise.all(
    entries.map((entry) => {
      const entryPath = resolve$1(dir, entry.name);
      if (entry.isDirectory()) {
        return rmRecursive(entryPath).then(() => promises.rmdir(entryPath));
      } else {
        return promises.unlink(entryPath);
      }
    })
  );
}

const PATH_TRAVERSE_RE = /\.\.:|\.\.$/;
const DRIVER_NAME = "fs-lite";
const unstorage_47drivers_47fs_45lite = defineDriver((opts = {}) => {
  if (!opts.base) {
    throw createRequiredError(DRIVER_NAME, "base");
  }
  opts.base = resolve$1(opts.base);
  const r = (key) => {
    if (PATH_TRAVERSE_RE.test(key)) {
      throw createError(
        DRIVER_NAME,
        `Invalid key: ${JSON.stringify(key)}. It should not contain .. segments`
      );
    }
    const resolved = join(opts.base, key.replace(/:/g, "/"));
    return resolved;
  };
  return {
    name: DRIVER_NAME,
    options: opts,
    flags: {
      maxDepth: true
    },
    hasItem(key) {
      return existsSync(r(key));
    },
    getItem(key) {
      return readFile(r(key), "utf8");
    },
    getItemRaw(key) {
      return readFile(r(key));
    },
    async getMeta(key) {
      const { atime, mtime, size, birthtime, ctime } = await promises.stat(r(key)).catch(() => ({}));
      return { atime, mtime, size, birthtime, ctime };
    },
    setItem(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value, "utf8");
    },
    setItemRaw(key, value) {
      if (opts.readOnly) {
        return;
      }
      return writeFile(r(key), value);
    },
    removeItem(key) {
      if (opts.readOnly) {
        return;
      }
      return unlink(r(key));
    },
    getKeys(_base, topts) {
      return readdirRecursive(r("."), opts.ignore, topts?.maxDepth);
    },
    async clear() {
      if (opts.readOnly || opts.noClear) {
        return;
      }
      await rmRecursive(r("."));
    }
  };
});

const storage = createStorage({});

storage.mount('/assets', assets$1);

storage.mount('data', unstorage_47drivers_47fs_45lite({"driver":"fsLite","base":"./.data/kv"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage, base) : storage;
}

function serialize$2(input) {
	if (typeof input === "string") return `'${input}'`;
	return new Serializer().serialize(input);
}
const asciiOrder = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz";
const asciiWeights = /*@__PURE__*/ (function() {
	const weights = /* @__PURE__ */ new Uint8Array(128);
	for (let i = 0; i < 69; i++) weights[asciiOrder.charCodeAt(i)] = i + 1;
	for (let code = 65; code <= 90; code++) weights[code] = weights[code + 32];
	return weights;
})();
function compareStrings(a, b) {
	if (a === b) return 0;
	const length = Math.min(a.length, b.length);
	let tieBreaker = 0;
	for (let i = 0; i < length; i++) {
		const codeA = a.charCodeAt(i);
		const codeB = b.charCodeAt(i);
		if (codeA === codeB) continue;
		const weightA = codeA < 128 && asciiWeights[codeA] ? asciiWeights[codeA] : codeA + 128;
		const weightB = codeB < 128 && asciiWeights[codeB] ? asciiWeights[codeB] : codeB + 128;
		if (weightA !== weightB) return weightA < weightB ? -1 : 1;
		if (tieBreaker === 0) tieBreaker = codeA > codeB ? -1 : 1;
	}
	if (a.length !== b.length) return a.length < b.length ? -1 : 1;
	return tieBreaker;
}
const Serializer = /*@__PURE__*/ (function() {
	class Serializer {
		#context = /* @__PURE__ */ new Map();
		compare(a, b) {
			const typeA = typeof a;
			const typeB = typeof b;
			if (typeA === "string" && typeB === "string") return compareStrings(a, b);
			if (typeA === "number" && typeB === "number") return a - b;
			return compareStrings(this.serialize(a, true), this.serialize(b, true));
		}
		serialize(value, noQuotes) {
			if (value === null) return "null";
			switch (typeof value) {
				case "string": return noQuotes ? value : `'${value}'`;
				case "bigint": return `${value}n`;
				case "object": return this.$object(value);
				case "function": return this.$function(value);
			}
			return String(value);
		}
		serializeObject(object) {
			const objString = Object.prototype.toString.call(object);
			if (objString !== "[object Object]") return this.serializeBuiltInType(objString.length < 10 ? `unknown:${objString}` : objString.slice(8, -1), object);
			const constructor = object.constructor;
			const objName = constructor === Object || constructor === void 0 ? "" : constructor.name;
			if (objName !== "" && globalThis[objName] === constructor) return this.serializeBuiltInType(objName, object);
			if ("toJSON" in object && typeof object.toJSON === "function") {
				const json = object.toJSON();
				return objName + (json !== null && typeof json === "object" ? this.$object(json) : `(${this.serialize(json)})`);
			}
			const keys = Object.keys(object).sort(compareStrings);
			let content = `${objName}{`;
			for (let i = 0; i < keys.length; i++) {
				const key = keys[i];
				content += `${key}:${this.serialize(object[key])}`;
				if (i < keys.length - 1) content += ",";
			}
			return content + "}";
		}
		serializeBuiltInType(type, object) {
			const handler = this["$" + type];
			if (handler) return handler.call(this, object);
			if (typeof object.entries === "function") return this.serializeObjectEntries(type, object.entries());
			throw new Error(`Cannot serialize ${type}`);
		}
		serializeObjectEntries(type, entries) {
			const sortedEntries = Array.from(entries).sort((a, b) => this.compare(a[0], b[0]));
			let content = `${type}{`;
			for (let i = 0; i < sortedEntries.length; i++) {
				const [key, value] = sortedEntries[i];
				content += `${this.serialize(key, true)}:${this.serialize(value)}`;
				if (i < sortedEntries.length - 1) content += ",";
			}
			return content + "}";
		}
		$object(object) {
			let content = this.#context.get(object);
			if (content === void 0) {
				this.#context.set(object, `#${this.#context.size}`);
				content = this.serializeObject(object);
				this.#context.set(object, content);
			}
			return content;
		}
		$function(fn) {
			const fnStr = Function.prototype.toString.call(fn);
			if (fnStr.slice(-15) === "[native code] }") return `${fn.name || ""}()[native]`;
			return `${fn.name}(${fn.length})${fnStr.replace(/\s*\n\s*/g, "")}`;
		}
		$Array(arr) {
			let content = "[";
			for (let i = 0; i < arr.length; i++) {
				content += this.serialize(arr[i]);
				if (i < arr.length - 1) content += ",";
			}
			return content + "]";
		}
		$Date(date) {
			try {
				return `Date(${date.toISOString()})`;
			} catch {
				return `Date(null)`;
			}
		}
		$ArrayBuffer(arr) {
			return `ArrayBuffer[${new Uint8Array(arr).join(",")}]`;
		}
		$Set(set) {
			return `Set${this.$Array(Array.from(set).sort((a, b) => this.compare(a, b)))}`;
		}
		$Map(map) {
			return this.serializeObjectEntries("Map", map.entries());
		}
	}
	for (const type of [
		"Error",
		"RegExp",
		"URL"
	]) Serializer.prototype["$" + type] = function(val) {
		return `${type}(${val})`;
	};
	for (const type of [
		"Int8Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Int16Array",
		"Uint16Array",
		"Int32Array",
		"Uint32Array",
		"Float32Array",
		"Float64Array"
	]) Serializer.prototype["$" + type] = function(arr) {
		return `${type}[${arr.join(",")}]`;
	};
	for (const type of ["BigInt64Array", "BigUint64Array"]) Serializer.prototype["$" + type] = function(arr) {
		return `${type}[${arr.join("n,")}${arr.length > 0 ? "n" : ""}]`;
	};
	return Serializer;
})();
function isEqual(object1, object2) {
	if (object1 === object2) return true;
	if (serialize$2(object1) === serialize$2(object2)) return true;
	return false;
}

const fastHash = /*@__PURE__*/ (() => globalThis.process?.getBuiltinModule?.("crypto")?.hash)();
const algorithm = "sha256";
const encoding = "base64url";
function digest(data) {
	if (fastHash) return fastHash(algorithm, data, encoding);
	const h = createHash(algorithm).update(data);
	return globalThis.process?.versions?.webcontainer ? h.digest().toString(encoding) : h.digest(encoding);
}

const Hasher = /* @__PURE__ */ (() => {
  class Hasher2 {
    buff = "";
    #context = /* @__PURE__ */ new Map();
    write(str) {
      this.buff += str;
    }
    dispatch(value) {
      const type = value === null ? "null" : typeof value;
      return this[type](value);
    }
    object(object) {
      if (object && typeof object.toJSON === "function") {
        return this.object(object.toJSON());
      }
      const objString = Object.prototype.toString.call(object);
      let objType = "";
      const objectLength = objString.length;
      objType = objectLength < 10 ? "unknown:[" + objString + "]" : objString.slice(8, objectLength - 1);
      objType = objType.toLowerCase();
      let objectNumber = null;
      if ((objectNumber = this.#context.get(object)) === void 0) {
        this.#context.set(object, this.#context.size);
      } else {
        return this.dispatch("[CIRCULAR:" + objectNumber + "]");
      }
      if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(object)) {
        this.write("buffer:");
        return this.write(object.toString("utf8"));
      }
      if (objType !== "object" && objType !== "function" && objType !== "asyncfunction") {
        if (this[objType]) {
          this[objType](object);
        } else {
          this.unknown(object, objType);
        }
      } else {
        const keys = Object.keys(object).sort();
        const extraKeys = [];
        this.write("object:" + (keys.length + extraKeys.length) + ":");
        const dispatchForKey = (key) => {
          this.dispatch(key);
          this.write(":");
          this.dispatch(object[key]);
          this.write(",");
        };
        for (const key of keys) {
          dispatchForKey(key);
        }
        for (const key of extraKeys) {
          dispatchForKey(key);
        }
      }
    }
    array(arr, unordered) {
      unordered = unordered === void 0 ? false : unordered;
      this.write("array:" + arr.length + ":");
      if (!unordered || arr.length <= 1) {
        for (const entry of arr) {
          this.dispatch(entry);
        }
        return;
      }
      const contextAdditions = /* @__PURE__ */ new Map();
      const entries = arr.map((entry) => {
        const hasher = new Hasher2();
        hasher.dispatch(entry);
        for (const [key, value] of hasher.#context) {
          contextAdditions.set(key, value);
        }
        return hasher.toString();
      });
      this.#context = contextAdditions;
      entries.sort();
      return this.array(entries, false);
    }
    date(date) {
      return this.write("date:" + date.toJSON());
    }
    symbol(sym) {
      return this.write("symbol:" + sym.toString());
    }
    unknown(value, type) {
      this.write(type);
      if (!value) {
        return;
      }
      this.write(":");
      if (value && typeof value.entries === "function") {
        return this.array(
          [...value.entries()],
          true
          /* ordered */
        );
      }
    }
    error(err) {
      return this.write("error:" + err.toString());
    }
    boolean(bool) {
      return this.write("bool:" + bool);
    }
    string(string) {
      this.write("string:" + string.length + ":");
      this.write(string);
    }
    function(fn) {
      this.write("fn:");
      if (isNativeFunction(fn)) {
        this.dispatch("[native]");
      } else {
        this.dispatch(fn.toString());
      }
    }
    number(number) {
      return this.write("number:" + number);
    }
    null() {
      return this.write("Null");
    }
    undefined() {
      return this.write("Undefined");
    }
    regexp(regex) {
      return this.write("regex:" + regex.toString());
    }
    arraybuffer(arr) {
      this.write("arraybuffer:");
      return this.dispatch(new Uint8Array(arr));
    }
    url(url) {
      return this.write("url:" + url.toString());
    }
    map(map) {
      this.write("map:");
      const arr = [...map];
      return this.array(arr, false);
    }
    set(set) {
      this.write("set:");
      const arr = [...set];
      return this.array(arr, false);
    }
    bigint(number) {
      return this.write("bigint:" + number.toString());
    }
  }
  for (const type of [
    "uint8array",
    "uint8clampedarray",
    "unt8array",
    "uint16array",
    "unt16array",
    "uint32array",
    "unt32array",
    "float32array",
    "float64array"
  ]) {
    Hasher2.prototype[type] = function(arr) {
      this.write(type + ":");
      return this.array([...arr], false);
    };
  }
  function isNativeFunction(f) {
    if (typeof f !== "function") {
      return false;
    }
    return Function.prototype.toString.call(f).slice(
      -15
      /* "[native code] }".length */
    ) === "[native code] }";
  }
  return Hasher2;
})();
function serialize$1(object) {
  const hasher = new Hasher();
  hasher.dispatch(object);
  return hasher.buff;
}
function hash(value) {
  return digest(typeof value === "string" ? value : serialize$1(value)).replace(/[-_]/g, "").slice(0, 10);
}

function defaultCacheOptions() {
  return {
    name: "_",
    base: "/cache",
    swr: true,
    maxAge: 1
  };
}
const MAX_WRITE_HOLD_MS = 3e4;
function defineCachedFunction(fn, opts = {}) {
  opts = { ...defaultCacheOptions(), ...opts };
  const pending = {};
  const heldUntil = /* @__PURE__ */ new WeakMap();
  const group = opts.group || "nitro/functions";
  const name = opts.name || fn.name || "_";
  const integrity = opts.integrity || hash([fn, opts]);
  const validate = opts.validate || ((entry) => entry.value !== void 0);
  async function get(key, resolver, shouldInvalidateCache, event) {
    const cacheKey = [opts.base, group, name, key + ".json"].filter(Boolean).join(":").replace(/:\/$/, ":index");
    let entry = await useStorage().getItem(cacheKey).catch((error) => {
      console.error(`[cache] Cache read error.`, error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }) || {};
    if (typeof entry !== "object") {
      entry = {};
      const error = new Error("Malformed data read from cache.");
      console.error("[cache]", error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }
    const ttl = (opts.maxAge ?? 0) * 1e3;
    if (ttl) {
      entry.expires = Date.now() + ttl;
    }
    const expired = shouldInvalidateCache || entry.integrity !== integrity || ttl && Date.now() - (entry.mtime || 0) > ttl || validate(entry) === false;
    const _resolve = async () => {
      let isPending = pending[key];
      if (isPending && heldUntil.has(isPending) && (shouldInvalidateCache || Date.now() > heldUntil.get(isPending))) {
        delete pending[key];
        isPending = void 0;
      }
      if (!isPending) {
        if (entry.value !== void 0 && (opts.staleMaxAge || 0) >= 0 && opts.swr === false) {
          entry.value = void 0;
          entry.integrity = void 0;
          entry.mtime = void 0;
          entry.expires = void 0;
        }
        pending[key] = (async () => resolver())();
      }
      const current = pending[key];
      const release = () => {
        if (pending[key] === current) {
          delete pending[key];
        }
      };
      try {
        entry.value = await current;
      } catch (error) {
        if (!isPending) {
          release();
        }
        throw error;
      }
      if (!isPending) {
        let isWriting = false;
        try {
          entry.mtime = Date.now();
          entry.integrity = integrity;
          if (validate(entry) === false) {
            if (opts._removeStaleOnInvalid?.(entry)) {
              const promise = useStorage().removeItem(cacheKey).catch((error) => {
                console.error(`[cache] Cache remove error.`, error);
                useNitroApp().captureError(error, {
                  event,
                  tags: ["cache"]
                });
              });
              if (event?.waitUntil) {
                event.waitUntil(promise);
              }
            }
          } else {
            heldUntil.set(
              current,
              entry.mtime + Math.min(MAX_WRITE_HOLD_MS, ttl || Infinity)
            );
            let setOpts;
            if (opts.maxAge && !opts.swr) {
              setOpts = { ttl: opts.maxAge };
            }
            const promise = useStorage().setItem(cacheKey, entry, setOpts).catch((error) => {
              console.error(`[cache] Cache write error.`, error);
              useNitroApp().captureError(error, { event, tags: ["cache"] });
            }).finally(release);
            isWriting = true;
            if (event?.waitUntil) {
              event.waitUntil(promise);
            }
          }
        } finally {
          if (!isWriting) {
            release();
          }
        }
      }
    };
    const _resolvePromise = expired ? _resolve() : Promise.resolve();
    if (entry.value === void 0) {
      await _resolvePromise;
    } else if (expired && event && event.waitUntil) {
      event.waitUntil(_resolvePromise);
    }
    if (opts.swr && validate(entry) !== false) {
      _resolvePromise.catch((error) => {
        console.error(`[cache] SWR handler error.`, error);
        useNitroApp().captureError(error, { event, tags: ["cache"] });
      });
      return entry;
    }
    return _resolvePromise.then(() => entry);
  }
  return async (...args) => {
    const shouldBypassCache = await opts.shouldBypassCache?.(...args);
    if (shouldBypassCache) {
      return fn(...args);
    }
    const key = await (opts.getKey || getKey)(...args);
    const shouldInvalidateCache = await opts.shouldInvalidateCache?.(...args);
    const entry = await get(
      key,
      () => fn(...args),
      shouldInvalidateCache,
      args[0] && isEvent(args[0]) ? args[0] : void 0
    );
    let value = entry.value;
    if (opts.transform) {
      value = await opts.transform(entry, ...args) || value;
    }
    return value;
  };
}
function cachedFunction(fn, opts = {}) {
  return defineCachedFunction(fn, opts);
}
function getKey(...args) {
  return args.length > 0 ? hash(args) : "";
}
function escapeKey(key) {
  return String(key).replace(/\W/g, "");
}
function defineCachedEventHandler(handler, opts = defaultCacheOptions()) {
  const variableHeaderNames = (opts.varies || []).filter(Boolean).map((h) => h.toLowerCase()).sort();
  const _opts = {
    ...opts,
    getKey: async (event) => {
      const _methodSuffix = event.method === "HEAD" ? ":HEAD" : "";
      const customKey = await opts.getKey?.(event);
      if (customKey) {
        return escapeKey(customKey) + _methodSuffix;
      }
      const _path = event.node.req.originalUrl || event.node.req.url || event.path;
      let _pathname;
      try {
        _pathname = escapeKey(decodeURI(parseURL(_path).pathname)).slice(0, 16) || "index";
      } catch {
        _pathname = "-";
      }
      const _hashedPath = `${_pathname}.${hash(_path)}`;
      const _headers = variableHeaderNames.map((header) => [header, event.node.req.headers[header]]).map(([name, value]) => `${escapeKey(name)}.${hash(value)}`);
      return [_hashedPath, ..._headers].join(":") + _methodSuffix;
    },
    validate: (entry) => {
      if (!entry.value) {
        return false;
      }
      if (entry.value.code >= 400) {
        return false;
      }
      if (entry.value.body === void 0) {
        return false;
      }
      if (entry.value.headers.etag === "undefined" || entry.value.headers["last-modified"] === "undefined") {
        return false;
      }
      if (!isCacheableResponse(entry.value.headers, variableHeaderNames)) {
        return false;
      }
      return true;
    },
    _removeStaleOnInvalid: (entry) => !!entry.value && !isCacheableResponse(entry.value.headers, variableHeaderNames),
    group: opts.group || "nitro/handlers",
    integrity: opts.integrity || hash([handler, opts])
  };
  const _resolveResponse = async (incomingEvent) => {
    const variableHeaders = {};
    for (const header of variableHeaderNames) {
      const value = incomingEvent.node.req.headers[header];
      if (value !== void 0) {
        variableHeaders[header] = value;
      }
    }
    const reqProxy = cloneWithProxy(incomingEvent.node.req, {
      headers: variableHeaders
    });
    const resHeaders = {};
    let _resSendBody;
    const resProxy = cloneWithProxy(incomingEvent.node.res, {
      statusCode: 200,
      writableEnded: false,
      writableFinished: false,
      headersSent: false,
      closed: false,
      getHeader(name) {
        return resHeaders[name];
      },
      setHeader(name, value) {
        resHeaders[name] = value;
        return this;
      },
      getHeaderNames() {
        return Object.keys(resHeaders);
      },
      hasHeader(name) {
        return name in resHeaders;
      },
      removeHeader(name) {
        delete resHeaders[name];
      },
      appendHeader(name, value) {
        const values = [resHeaders[name], value].flat().filter((v) => v !== void 0).map(String);
        resHeaders[name] = values.length === 1 ? values[0] : values;
        return this;
      },
      getHeaders() {
        return resHeaders;
      },
      end(chunk, arg2, arg3) {
        if (typeof chunk === "string") {
          _resSendBody = chunk;
        }
        if (typeof arg2 === "function") {
          arg2();
        }
        if (typeof arg3 === "function") {
          arg3();
        }
        return this;
      },
      write(chunk, arg2, arg3) {
        if (typeof chunk === "string") {
          _resSendBody = chunk;
        }
        if (typeof arg2 === "function") {
          arg2(void 0);
        }
        if (typeof arg3 === "function") {
          arg3();
        }
        return true;
      },
      writeHead(statusCode, headers2) {
        this.statusCode = statusCode;
        if (headers2) {
          if (Array.isArray(headers2) || typeof headers2 === "string") {
            throw new TypeError("Raw headers  is not supported.");
          }
          for (const header in headers2) {
            const value = headers2[header];
            if (value !== void 0) {
              this.setHeader(header, value);
            }
          }
        }
        return this;
      }
    });
    const event = createEvent(reqProxy, resProxy);
    event._path = incomingEvent._path;
    event.fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
      fetch: useNitroApp().localFetch
    });
    event.$fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
      fetch: globalThis.$fetch
    });
    event.waitUntil = incomingEvent.waitUntil;
    event.context = incomingEvent.context;
    event.context.cache = {
      options: _opts
    };
    const body = await handler(event) || _resSendBody;
    const headers = event.node.res.getHeaders();
    headers.etag = String(headers.Etag || headers.etag || `W/"${hash(body)}"`);
    headers["last-modified"] = String(
      headers["Last-Modified"] || headers["last-modified"] || (/* @__PURE__ */ new Date()).toUTCString()
    );
    const cacheControl = [];
    if (!isCacheableResponse(headers, variableHeaderNames)) ; else if (opts.swr) {
      if (opts.maxAge) {
        cacheControl.push(`s-maxage=${opts.maxAge}`);
      }
      if (opts.staleMaxAge) {
        cacheControl.push(`stale-while-revalidate=${opts.staleMaxAge}`);
      } else {
        cacheControl.push("stale-while-revalidate");
      }
    } else if (opts.maxAge) {
      cacheControl.push(`max-age=${opts.maxAge}`);
    }
    if (cacheControl.length > 0) {
      headers["cache-control"] = cacheControl.join(", ");
    }
    const cacheEntry = {
      code: event.node.res.statusCode,
      headers,
      body
    };
    responseOrigins.set(cacheEntry, incomingEvent);
    return cacheEntry;
  };
  const _cachedHandler = cachedFunction(
    // Anonymous wrapper keeps the default cache name (`fn.name` fallback) unchanged
    (event) => _resolveResponse(event),
    _opts
  );
  return defineEventHandler(async (event) => {
    if (event.method !== "GET" && event.method !== "HEAD" || event.node.req.headers.range !== void 0) {
      return handler(event);
    }
    if (opts.headersOnly) {
      if (handleCacheHeaders(event, { maxAge: opts.maxAge })) {
        return;
      }
      return handler(event);
    }
    let response = await _cachedHandler(
      event
    );
    let isCacheable = isCacheableResponse(
      response.headers,
      variableHeaderNames
    );
    if (!isCacheable && responseOrigins.get(response) !== event) {
      response = await _resolveResponse(event);
      isCacheable = isCacheableResponse(response.headers, variableHeaderNames);
    }
    if (event.node.res.headersSent || event.node.res.writableEnded) {
      return response.body;
    }
    const isOrigin = responseOrigins.get(response) === event;
    if (isCacheable && handleCacheHeaders(event, {
      modifiedTime: new Date(response.headers["last-modified"]),
      etag: response.headers.etag,
      maxAge: opts.maxAge
    })) {
      return;
    }
    event.node.res.statusCode = response.code;
    for (const name in response.headers) {
      const value = response.headers[name];
      if (name.toLowerCase() === "set-cookie") {
        if (isOrigin && value !== void 0) {
          event.node.res.appendHeader(
            name,
            splitCookiesString(value)
          );
        }
      } else {
        if (value !== void 0) {
          event.node.res.setHeader(name, value);
        }
      }
    }
    return response.body;
  });
}
const responseOrigins = /* @__PURE__ */ new WeakMap();
function getHeaderValue(headers, name) {
  const values = [];
  for (const key in headers) {
    if (key.toLowerCase() === name) {
      const value = headers[key];
      if (value !== void 0) {
        values.push(Array.isArray(value) ? value.join(", ") : String(value));
      }
    }
  }
  return values.length > 0 ? values.join(", ") : void 0;
}
const VARY_IGNORED_HEADERS = /* @__PURE__ */ new Set(["accept-encoding"]);
function isCacheableResponse(headers, variableHeaderNames) {
  if (getHeaderValue(headers, "set-cookie") !== void 0) {
    return false;
  }
  const cacheControl = getHeaderValue(headers, "cache-control");
  if (cacheControl && /(?:^|[\s,])(?:private|no-store|no-cache)(?:$|[\s,=])/i.test(cacheControl)) {
    return false;
  }
  const vary = getHeaderValue(headers, "vary");
  if (vary) {
    for (const _name of vary.split(",")) {
      const name = _name.trim().toLowerCase();
      if (!name || VARY_IGNORED_HEADERS.has(name)) {
        continue;
      }
      if (name === "*" || !variableHeaderNames.includes(name)) {
        return false;
      }
    }
  }
  return true;
}
function cloneWithProxy(obj, overrides) {
  return new Proxy(obj, {
    get(target, property, receiver) {
      if (property in overrides) {
        return overrides[property];
      }
      return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
      if (property in overrides) {
        overrides[property] = value;
        return true;
      }
      return Reflect.set(target, property, value, receiver);
    }
  });
}
const cachedEventHandler = defineCachedEventHandler;

function klona(x) {
	if (typeof x !== 'object') return x;

	var k, tmp, str=Object.prototype.toString.call(x);

	if (str === '[object Object]') {
		if (x.constructor !== Object && typeof x.constructor === 'function') {
			tmp = new x.constructor();
			for (k in x) {
				if (x.hasOwnProperty(k) && tmp[k] !== x[k]) {
					tmp[k] = klona(x[k]);
				}
			}
		} else {
			tmp = {}; // null
			for (k in x) {
				if (k === '__proto__') {
					Object.defineProperty(tmp, k, {
						value: klona(x[k]),
						configurable: true,
						enumerable: true,
						writable: true,
					});
				} else {
					tmp[k] = klona(x[k]);
				}
			}
		}
		return tmp;
	}

	if (str === '[object Array]') {
		k = x.length;
		for (tmp=Array(k); k--;) {
			tmp[k] = klona(x[k]);
		}
		return tmp;
	}

	if (str === '[object Set]') {
		tmp = new Set;
		x.forEach(function (val) {
			tmp.add(klona(val));
		});
		return tmp;
	}

	if (str === '[object Map]') {
		tmp = new Map;
		x.forEach(function (val, key) {
			tmp.set(klona(key), klona(val));
		});
		return tmp;
	}

	if (str === '[object Date]') {
		return new Date(+x);
	}

	if (str === '[object RegExp]') {
		tmp = new RegExp(x.source, x.flags);
		tmp.lastIndex = x.lastIndex;
		return tmp;
	}

	if (str === '[object DataView]') {
		return new x.constructor( klona(x.buffer) );
	}

	if (str === '[object ArrayBuffer]') {
		return x.slice(0);
	}

	// ArrayBuffer.isView(x)
	// ~> `new` bcuz `Buffer.slice` => ref
	if (str.slice(-6) === 'Array]') {
		return new x.constructor(x);
	}

	return x;
}

const inlineAppConfig = {};



const appConfig = defuFn(inlineAppConfig);

const NUMBER_CHAR_RE = /\d/;
const STR_SPLITTERS = ["-", "_", "/", "."];
function isUppercase(char = "") {
  if (NUMBER_CHAR_RE.test(char)) {
    return void 0;
  }
  return char !== char.toLowerCase();
}
function splitByCase(str, separators) {
  const splitters = STR_SPLITTERS;
  const parts = [];
  if (!str || typeof str !== "string") {
    return parts;
  }
  let buff = "";
  let previousUpper;
  let previousSplitter;
  for (const char of str) {
    const isSplitter = splitters.includes(char);
    if (isSplitter === true) {
      parts.push(buff);
      buff = "";
      previousUpper = void 0;
      continue;
    }
    const isUpper = isUppercase(char);
    if (previousSplitter === false) {
      if (previousUpper === false && isUpper === true) {
        parts.push(buff);
        buff = char;
        previousUpper = isUpper;
        continue;
      }
      if (previousUpper === true && isUpper === false && buff.length > 1) {
        const lastChar = buff.at(-1);
        parts.push(buff.slice(0, Math.max(0, buff.length - 1)));
        buff = lastChar + char;
        previousUpper = isUpper;
        continue;
      }
    }
    buff += char;
    previousUpper = isUpper;
    previousSplitter = isSplitter;
  }
  parts.push(buff);
  return parts;
}
function kebabCase(str, joiner) {
  return str ? (Array.isArray(str) ? str : splitByCase(str)).map((p) => p.toLowerCase()).join(joiner) : "";
}
function snakeCase(str) {
  return kebabCase(str || "", "_");
}

const envKeys = /* @__PURE__ */ new Map();
const MAX_ENV_KEYS = 5e3;
function toEnvKey(key) {
  let envKey = envKeys.get(key);
  if (envKey === void 0) {
    envKey = snakeCase(key).toUpperCase();
    if (envKeys.size < MAX_ENV_KEYS) {
      envKeys.set(key, envKey);
    }
  }
  return envKey;
}
function getEnv(key, opts) {
  const envKey = toEnvKey(key);
  return destr(
    process.env[opts.prefix + envKey] ?? process.env[opts.altPrefix + envKey]
  );
}
function _isObject(input) {
  return typeof input === "object" && !Array.isArray(input);
}
function applyEnv(obj, opts, parentKey = "") {
  for (const key in obj) {
    const subKey = parentKey ? `${parentKey}_${key}` : key;
    const envValue = getEnv(subKey, opts);
    if (_isObject(obj[key])) {
      if (_isObject(envValue)) {
        obj[key] = { ...obj[key], ...envValue };
        applyEnv(obj[key], opts, subKey);
      } else if (envValue === void 0) {
        applyEnv(obj[key], opts, subKey);
      } else {
        obj[key] = envValue ?? obj[key];
      }
    } else {
      obj[key] = envValue ?? obj[key];
    }
    if (opts.envExpansion && typeof obj[key] === "string") {
      obj[key] = _expandFromEnv(obj[key]);
    }
  }
  return obj;
}
const envExpandRx = /\{\{([^{}]*)\}\}/g;
function _expandFromEnv(value) {
  return value.replace(envExpandRx, (match, key) => {
    return process.env[key] || match;
  });
}

const _inlineRuntimeConfig = {
  "app": {
    "baseURL": "/",
    "buildId": "66604d11-7998-4271-9941-721454f57760",
    "buildAssetsDir": "/_nuxt/",
    "cdnURL": ""
  },
  "nitro": {
    "envPrefix": "NUXT_",
    "routeRules": {
      "/__nuxt_error": {
        "cache": false
      },
      "/_nuxt/builds/meta/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable"
        }
      },
      "/_nuxt/builds/**": {
        "headers": {
          "cache-control": "public, max-age=1, immutable"
        }
      },
      "/_nuxt/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable"
        }
      }
    }
  },
  "appSecret": "",
  "public": {
    "siteUrl": "https://bspmr.org",
    "NUXT_API_BASE_URL": "",
    "conferenceUrl": "https://conference.bspmr.org",
    "conferenceEventId": "32"
  }
};
const envOptions = {
  prefix: "NITRO_",
  altPrefix: _inlineRuntimeConfig.nitro.envPrefix ?? process.env.NITRO_ENV_PREFIX ?? "_",
  envExpansion: _inlineRuntimeConfig.nitro.envExpansion ?? process.env.NITRO_ENV_EXPANSION ?? false
};
const _sharedRuntimeConfig = _deepFreeze(
  applyEnv(klona(_inlineRuntimeConfig), envOptions)
);
function useRuntimeConfig(event) {
  if (!event) {
    return _sharedRuntimeConfig;
  }
  if (event.context.nitro.runtimeConfig) {
    return event.context.nitro.runtimeConfig;
  }
  const runtimeConfig = klona(_inlineRuntimeConfig);
  applyEnv(runtimeConfig, envOptions);
  event.context.nitro.runtimeConfig = runtimeConfig;
  return runtimeConfig;
}
_deepFreeze(klona(appConfig));
function _deepFreeze(object) {
  const propNames = Object.getOwnPropertyNames(object);
  for (const name of propNames) {
    const value = object[name];
    if (value && typeof value === "object") {
      _deepFreeze(value);
    }
  }
  return Object.freeze(object);
}
new Proxy(/* @__PURE__ */ Object.create(null), {
  get: (_, prop) => {
    console.warn(
      "Please use `useRuntimeConfig()` instead of accessing config directly."
    );
    const runtimeConfig = useRuntimeConfig();
    if (prop in runtimeConfig) {
      return runtimeConfig[prop];
    }
    return void 0;
  }
});

function createContext(opts = {}) {
  let currentInstance;
  let isSingleton = false;
  const checkConflict = (instance) => {
    if (currentInstance && currentInstance !== instance) {
      throw new Error("Context conflict");
    }
  };
  let als;
  if (opts.asyncContext) {
    const _AsyncLocalStorage = opts.AsyncLocalStorage || globalThis.AsyncLocalStorage;
    if (_AsyncLocalStorage) {
      als = new _AsyncLocalStorage();
    } else {
      console.warn("[unctx] `AsyncLocalStorage` is not provided.");
    }
  }
  const _getCurrentInstance = () => {
    if (als) {
      const instance = als.getStore();
      if (instance !== void 0) {
        return instance;
      }
    }
    return currentInstance;
  };
  return {
    use: () => {
      const _instance = _getCurrentInstance();
      if (_instance === void 0) {
        throw new Error("Context is not available");
      }
      return _instance;
    },
    tryUse: () => {
      return _getCurrentInstance();
    },
    set: (instance, replace) => {
      if (!replace) {
        checkConflict(instance);
      }
      currentInstance = instance;
      isSingleton = true;
    },
    unset: () => {
      currentInstance = void 0;
      isSingleton = false;
    },
    call: (instance, callback) => {
      checkConflict(instance);
      currentInstance = instance;
      try {
        return als ? als.run(instance, callback) : callback();
      } finally {
        if (!isSingleton) {
          currentInstance = void 0;
        }
      }
    },
    async callAsync(instance, callback) {
      currentInstance = instance;
      const onRestore = () => {
        currentInstance = instance;
      };
      const onLeave = () => currentInstance === instance ? onRestore : void 0;
      asyncHandlers.add(onLeave);
      try {
        const r = als ? als.run(instance, callback) : callback();
        if (!isSingleton) {
          currentInstance = void 0;
        }
        return await r;
      } finally {
        asyncHandlers.delete(onLeave);
      }
    }
  };
}
function createNamespace(defaultOpts = {}) {
  const contexts = {};
  return {
    get(key, opts = {}) {
      if (!contexts[key]) {
        contexts[key] = createContext({ ...defaultOpts, ...opts });
      }
      return contexts[key];
    }
  };
}
const _globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : {};
const globalKey = "__unctx__";
const defaultNamespace = _globalThis[globalKey] || (_globalThis[globalKey] = createNamespace());
const getContext = (key, opts = {}) => defaultNamespace.get(key, opts);
const asyncHandlersKey = "__unctx_async_handlers__";
const asyncHandlers = _globalThis[asyncHandlersKey] || (_globalThis[asyncHandlersKey] = /* @__PURE__ */ new Set());

getContext("nitro-app", {
  asyncContext: false,
  AsyncLocalStorage: void 0
});

const MAX_DECODE_PASSES = 8;
const PERCENT_ESCAPE_RE = /%([\da-f]{2})/gi;
const HAS_PERCENT_ESCAPE_RE = /%[\da-f]{2}/i;
function canonicalizePath(pathname) {
  let path = pathname;
  for (let pass = 0; HAS_PERCENT_ESCAPE_RE.test(path); pass++) {
    if (pass >= MAX_DECODE_PASSES) {
      return void 0;
    }
    path = path.replace(
      PERCENT_ESCAPE_RE,
      (_, hex) => String.fromCharCode(Number.parseInt(hex, 16))
    );
  }
  const segments = [];
  for (const segment of path.replace(/\\/g, "/").split("/")) {
    if (segment === "" || segment === ".") {
      continue;
    }
    if (segment === "..") {
      segments.pop();
      continue;
    }
    segments.push(segment);
  }
  return "/" + segments.join("/");
}
function whatwgPathname(pathname) {
  try {
    return new URL(pathname, "http://_").pathname;
  } catch {
    return void 0;
  }
}
const READINGS = [
  (p) => canonicalizePath(p),
  (p) => {
    const whatwg = whatwgPathname(p);
    return whatwg === void 0 ? void 0 : canonicalizePath(whatwg);
  }
];
function getPathReadings(pathname) {
  return [.../* @__PURE__ */ new Set([pathname, ...READINGS.map((read) => read(pathname))])];
}
function isPathInScope(pathname, base) {
  if (!base || base === "/") {
    return true;
  }
  for (const read of READINGS) {
    const canonicalBase = read(base);
    const canonical = read(pathname);
    if (canonicalBase === void 0 || canonical === void 0) {
      return false;
    }
    if (canonicalBase === "/") {
      continue;
    }
    if (canonical !== canonicalBase && !canonical.startsWith(canonicalBase + "/")) {
      return false;
    }
  }
  return true;
}
function isTargetInScope(target, targetBase) {
  return isPathInScope(
    parseURL(target).pathname || "/",
    parseURL(targetBase).pathname || ""
  );
}
const LEADING_SEPARATORS_RE = (
  // eslint-disable-next-line no-control-regex
  /^(?:[\u0000-\u0020/\\]|%(?:2f|5c|[01][\da-f]|20))+/i
);
function normalizeRedirectPath(path) {
  return path.replace(LEADING_SEPARATORS_RE, "/");
}
function resolveRedirectTarget(path, to, stripBase) {
  if (!to.endsWith("/**")) {
    return path.includes("?") ? withQuery(to, getQuery(path)) : to;
  }
  let targetPath = path;
  if (stripBase) {
    if (!isPathInScope(path.split("?")[0], stripBase)) {
      return void 0;
    }
    targetPath = withoutBase(targetPath, stripBase);
  }
  targetPath = normalizeRedirectPath(targetPath);
  const targetBase = to.slice(0, -3);
  if (targetBase && targetBase !== "/" && !isPathInScope(joinURL("/_", targetPath.split("?")[0]), "/_")) {
    return void 0;
  }
  let target = joinURL(targetBase, targetPath);
  if (!targetBase || targetBase === "/") {
    target = normalizeRedirectPath(target);
    if (!target.startsWith("/")) {
      target = "/" + target;
    }
  }
  if (!isTargetInScope(target, targetBase)) {
    return void 0;
  }
  return target;
}

const config = useRuntimeConfig();
const _routeRulesMatcher = toRouteMatcher(
  createRouter$1({ routes: config.nitro.routeRules })
);
const _caseInsensitiveMatcher = toRouteMatcher(
  createRouter$1({
    routes: createCaseInsensitiveRoutes(config.nitro.routeRules)
  })
);
function createCaseInsensitiveRoutes(routeRules = {}) {
  const routes = {};
  for (const [key, rules] of Object.entries(routeRules)) {
    const route = routes[key.toLowerCase()] ||= {};
    for (const rule of ["cache", "isr"]) {
      if (rules[rule] !== void 0 && route[rule] !== false) {
        route[rule] = rules[rule];
      }
    }
  }
  return routes;
}
function createRouteRulesHandler(ctx) {
  return eventHandler((event) => {
    const routeRules = getRouteRules$1(event);
    if (routeRules.headers) {
      setHeaders(event, routeRules.headers);
      if (Object.keys(routeRules.headers).some(
        (name) => name.toLowerCase() === "cache-control"
      )) {
        event.context._nitro.routeRulesCacheControl = getResponseHeader(
          event,
          "cache-control"
        );
      }
    }
    if (routeRules.redirect) {
      const target = resolveRedirectTarget(
        event.path,
        routeRules.redirect.to,
        routeRules.redirect._redirectStripBase
      );
      if (target === void 0) {
        throw createError$1({ statusCode: 400 });
      }
      return sendRedirect(event, target, routeRules.redirect.statusCode);
    }
    if (routeRules.proxy) {
      const target = resolveRuleTarget(
        event,
        routeRules.proxy.to,
        routeRules.proxy._proxyStripBase
      );
      return proxyRequest(event, target, {
        fetch: ctx.localFetch,
        ...routeRules.proxy
      });
    }
  });
}
function resolveRuleTarget(event, to, stripBase) {
  if (!to.endsWith("/**")) {
    if (event.path.includes("?")) {
      return withQuery(to, getQuery(event.path));
    }
    return to;
  }
  const targetBase = to.slice(0, -3);
  let targetPath = event.path;
  if (stripBase) {
    if (!isPathInScope(event.path.split("?")[0], stripBase)) {
      throw createError$1({ statusCode: 400 });
    }
    targetPath = withoutBase(targetPath, stripBase);
  } else if (targetPath.startsWith("//")) {
    targetPath = targetPath.replace(/^\/+/, "/");
  }
  const target = joinURL(targetBase, targetPath);
  if (!isTargetInScope(target, targetBase)) {
    throw createError$1({ statusCode: 400 });
  }
  return target;
}
function getRouteRulesPath(event) {
  event.context._nitro = event.context._nitro || {};
  if (event.context._nitro.routeRulesPath === void 0) {
    event.context._nitro.routeRulesPath = withoutBase(
      event.path.split("?")[0],
      useRuntimeConfig().app.baseURL
    );
  }
  return event.context._nitro.routeRulesPath;
}
function getRouteRules$1(event) {
  event.context._nitro = event.context._nitro || {};
  if (!event.context._nitro.routeRules) {
    event.context._nitro.routeRules = getRouteRulesForPath(
      getRouteRulesPath(event)
    );
  }
  return event.context._nitro.routeRules;
}
function getRouteCacheRule(event) {
  const cache = getRouteRules$1(event).cache;
  if (!cache || isRouteRuleDisabled(getRouteRulesPath(event), "cache")) {
    return void 0;
  }
  return cache;
}
function isRouteRuleDisabled(path, rule) {
  for (const reading of getPathReadings(path)) {
    if (reading === void 0 || getRouteRulesForPath(reading)[rule] === false || _getCaseInsensitiveRules(reading)[rule] === false) {
      return true;
    }
  }
  return false;
}
function _getCaseInsensitiveRules(path) {
  return defu(
    {},
    ..._caseInsensitiveMatcher.matchAll(path.toLowerCase()).reverse()
  );
}
function getRouteRulesForPath(path) {
  return defu({}, ..._routeRulesMatcher.matchAll(path).reverse());
}

function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError(error, { tags: [type] });
}
function trapUnhandledNodeErrors() {
  process.on(
    "unhandledRejection",
    (error) => _captureError(error, "unhandledRejection")
  );
  process.on(
    "uncaughtException",
    (error) => _captureError(error, "uncaughtException")
  );
}
function joinHeaders(value) {
  return Array.isArray(value) ? value.join(", ") : String(value);
}
function normalizeFetchResponse(response) {
  if (!response.headers.has("set-cookie")) {
    return response;
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: normalizeCookieHeaders(response.headers)
  });
}
function normalizeCookieHeader(header = "") {
  return splitCookiesString(joinHeaders(header));
}
function normalizeCookieHeaders(headers) {
  const outgoingHeaders = new Headers();
  for (const [name, header] of headers) {
    if (name === "set-cookie") {
      for (const cookie of normalizeCookieHeader(header)) {
        outgoingHeaders.append("set-cookie", cookie);
      }
    } else {
      outgoingHeaders.set(name, joinHeaders(header));
    }
  }
  return outgoingHeaders;
}

const headSymbol = "usehead";
function installHead(app, head) {
  app.config.globalProperties.$unhead = app.config.globalProperties.$head = head;
  app.provide(headSymbol, head);
}
// @__NO_SIDE_EFFECTS__
function vueInstall(head) {
  return (app) => installHead(app, head);
}

const VueResolver = /* @__PURE__ */ Object.assign(
  // unref reads a ref and returns anything else as it is, functions included;
  // Vue refs are always non-null objects, so skip unref for primitives and functions
  (_, value) => typeof value === "object" && value !== null ? unref(value) : value,
  // identity for plain non-reactive values, so SSR init entries keep
  // their precomputed fast path (see unhead/server createHead)
  { _static: true }
);

// @__NO_SIDE_EFFECTS__
function createHead(options = {}) {
  const head = createHead$1({
    ...options,
    propResolvers: [VueResolver]
  });
  head.install = vueInstall(head);
  return head;
}

const legacyPlugins = [DeprecationsPlugin, PromisesPlugin, TemplateParamsPlugin, AliasSortingPlugin];

const unheadOptions = {
  disableDefaults: true,
  plugins: legacyPlugins,
};

const renderSSRHeadOptions = {"omitLineBreaks":true};
const appComponentHead = [];

const NUXT_PRERENDER_NO_SSR_ROUTES = ["/index.html","/200.html","/404.html"];
const NUXT_NO_SCRIPTS_PATTERNS = [];
const NUXT_PAGE_PATTERNS = ["/my-activities/academic-activity/add{/}?","/my-activities/applications/add{/}?","/my-activities/news/add{/}?","/my-activities/researches/add{/}?","/settings/academic-activity/add{/}?","/settings/ec-committees/add{/}?","/settings/news/add{/}?","/settings/notices/add{/}?","/settings/publications/add{/}?","/my-activities/academic-activity/:id/edit{/}?","/my-activities/applications/:id/edit{/}?","/my-activities/applications/:id/show{/}?","/my-activities/news/:id/edit{/}?","/my-activities/researches/:id/edit{/}?","/my-activities/researches/:id/show{/}?","/settings/academic-activity/:id/edit{/}?","/settings/ec-committees/:id/edit{/}?","/settings/news/:id/edit{/}?","/settings/notices/:id/edit{/}?","/settings/notices/:id/show{/}?","/settings/publications/:id/edit{/}?","/settings/publications/:id/orders{/}?","/settings/publications/:id/payment{/}?","/print/event-response/:id/:regId{/}?","/print/event-response/:id{/}?","/print/member-list/:id{/}?","/settings/institutes/:id{/}?","/settings/journals/:id{/}?","/settings/user-list/:id{/}?","/articles/published{/}?","/articles/submit{/}?","/conference-admin/new{/}?","/event-list/add{/}?","/members/create{/}?","/my-activities/academic-activity{/}?","/my-activities/applications{/}?","/my-activities/news{/}?","/my-activities/researches{/}?","/my-activities/videos{/}?","/my-articles/add{/}?","/my-membership/attachments{/}?","/my-membership/edit{/}?","/my-membership/payment{/}?","/my-membership/payment-for-life-member{/}?","/my-membership/payment-renew{/}?","/my-membership/register{/}?","/my-profile/change-password{/}?","/my-profile/update{/}?","/print/event-response{/}?","/print/member-list{/}?","/print/payments{/}?","/researches/published{/}?","/researches/submit{/}?","/settings/academic-activity{/}?","/settings/ec-committees{/}?","/settings/gallery{/}?","/settings/institutes{/}?","/settings/journals{/}?","/settings/membership-fees{/}?","/settings/news{/}?","/settings/notices{/}?","/settings/publications{/}?","/settings/site-content{/}?","/settings/user-list{/}?","/settings/videos{/}?","/events/:eventId/abstracts/form{/}?","/events/:eventId/abstracts/submission-success{/}?","/events/:eventId/registrations/form{/}?","/event-list/:id/registrations/:editId/edit{/}?","/events/:eventId/registrations/:registrationId/payment{/}?","/event-list/:id/registrations/:regId{/}?","/event-list/:id/submitted-abstracts/:abstractId{/}?","/applications/:id/show{/}?","/articles/:id/public-show{/}?","/articles/:id/show{/}?","/event-list/:id/certificate-template{/}?","/event-list/:id/duplicate{/}?","/event-list/:id/edit{/}?","/event-list/:id/edit-properties{/}?","/event-list/:id/form{/}?","/event-list/:id/publish-on-date{/}?","/event-list/:id/response{/}?","/event-list/:id/show{/}?","/event-list/:id/submitted-abstracts{/}?","/events/:eventId/show{/}?","/members/:id/attachments{/}?","/members/:id/edit{/}?","/members/:id/payment{/}?","/members/:id/show{/}?","/my-articles/:id/edit{/}?","/my-articles/:id/show{/}?","/my-registrations/:regId/edit{/}?","/my-registrations/:regId/show{/}?","/notices/:id/show{/}?","/researches/:id/public-show{/}?","/researches/:id/show{/}?","/academic-activities/:id{/}?","/certificates/:code{/}?","/conference-admin/:id{/}?","/conference-admin/:id/registrations/:regId{/}?","/conference-admin/:id/abstracts{/}?","/conference-admin/:id/award-applications{/}?","/conference-admin/:id/awards{/}?","/conference-admin/:id/categories{/}?","/conference-admin/:id/certificates{/}?","/conference-admin/:id/committee{/}?","/conference-admin/:id/content{/}?","/conference-admin/:id/diary{/}?","/conference-admin/:id/donations{/}?","/conference-admin/:id/gallery{/}?","/conference-admin/:id/guests{/}?","/conference-admin/:id/home-highlights{/}?","/conference-admin/:id/journal{/}?","/conference-admin/:id/program{/}?","/conference-admin/:id/registrations{/}?","/conference-admin/:id/settings{/}?","/conference-admin/:id/speakers{/}?","/conference-admin/:id/sponsors{/}?","/conference-admin/:id/video-gallery{/}?","/journal/:id{/}?","/news/:id{/}?","/publications/:id{/}?","/about{/}?","/academic-activities{/}?","/admin{/}?","/applications{/}?","/articles{/}?","/conference-admin{/}?","/contact{/}?","/dashboard{/}?","/ec-committee{/}?","/event-list{/}?","/events{/}?","/find-physiatrist{/}?","/general-members{/}?","/join{/}?","/journal{/}?","/life-members{/}?","/members{/}?","/membership{/}?","/my-activities{/}?","/my-articles{/}?","/my-membership{/}?","/my-payments{/}?","/my-profile{/}?","/my-publication{/}?","/my-registrations{/}?","/news{/}?","/notices{/}?","/print{/}?","/privacy{/}?","/publications{/}?","/researches{/}?","/return-refund-policy{/}?","/settings{/}?","/terms{/}?","/videos{/}?","/"];
const NUXT_SSR_STREAMING = false;
const appHead = {"meta":[{"name":"viewport","content":"width=device-width, initial-scale=1"},{"charset":"utf-8"}],"link":[],"style":[],"script":[],"noscript":[],"charset":"utf-8","viewport":"width=device-width, initial-scale=1"};
const appRootTag = "div";
const appRootAttrs = {"id":"__nuxt"};
const appTeleportTag = "div";
const appTeleportAttrs = {"id":"teleports"};
const appSpaLoaderTag = "div";
const appSpaLoaderAttrs = {"id":"__nuxt-loader"};
const appId = "nuxt-app";

// src/runtime/utils/error.ts
/**
* Nitro internal functions extracted from https://github.com/nitrojs/nitro/blob/v2/src/runtime/internal/utils.ts
*/
function isJsonRequest(event) {
	if (hasReqHeader(event, "accept", "text/html")) return false;
	return hasReqHeader(event, "accept", "application/json") || hasReqHeader(event, "user-agent", "curl/") || hasReqHeader(event, "user-agent", "httpie/") || hasReqHeader(event, "sec-fetch-mode", "cors") || event.path.startsWith("/api/") || event.path.endsWith(".json");
}
function hasReqHeader(event, name, includes) {
	const value = getRequestHeader(event, name);
	return !!(value && typeof value === "string" && value.toLowerCase().includes(includes));
}

// src/runtime/utils/event.ts
const ENC_PIPE_RE = /%7C/g;
const ENC_BRACKET_OPEN_RE = /%5B/g;
const ENC_BRACKET_CLOSE_RE = /%5D/g;
const ENC_ENC_SLASH_RE = /%252F/gi;
const HASH_RE = /#/g;
const QUESTION_MARK_RE = /\?/g;
const DOT_SEGMENT_RE = /(?:^|\/)\.{1,2}(?:\/|$)/;
function encodeEventPath(path) {
	const queryIndex = path.indexOf("?");
	if (queryIndex === -1) return encodeVueRouterPath(path);
	return encodeVueRouterPath(path.slice(0, queryIndex)) + path.slice(queryIndex);
}
function encodeVueRouterPath(path) {
	return encodeURI(path).replace(ENC_PIPE_RE, "|").replace(ENC_BRACKET_OPEN_RE, "[").replace(ENC_BRACKET_CLOSE_RE, "]").replace(HASH_RE, "%23").replace(QUESTION_MARK_RE, "%3F").replace(ENC_ENC_SLASH_RE, "%2F");
}
/**
* The response headers of an h3 v1 event, in the shape the renderer writes them in.
*
* Backed by the node response rather than a copy of it, so a header the app sets through
* h3 and a header the renderer sets are the same header, and both are sent.
*/
var NodeResponseHeaders = class {
	res;
	constructor(res) {
		this.res = res;
	}
	get(name) {
		const value = this.res.getHeader(name);
		if (value === void 0) return null;
		return Array.isArray(value) ? value.join(", ") : String(value);
	}
	has(name) {
		return this.res.hasHeader(name);
	}
	set(name, value) {
		this.res.setHeader(name, value);
	}
	append(name, value) {
		const existing = this.res.getHeader(name);
		if (existing === void 0) {
			this.res.setHeader(name, value);
			return;
		}
		this.res.setHeader(name, Array.isArray(existing) ? [...existing, value] : [String(existing), value]);
	}
	delete(name) {
		this.res.removeHeader(name);
	}
	getSetCookie() {
		const value = this.res.getHeader("set-cookie");
		if (value === void 0) return [];
		return Array.isArray(value) ? value.map(String) : [String(value)];
	}
	*entries() {
		const headers = this.res.getHeaders();
		for (const name of Object.keys(headers).sort()) {
			const value = headers[name];
			if (value === void 0) continue;
			if (name === "set-cookie" && Array.isArray(value)) for (const entry of value) yield [name, entry];
			else yield [name, Array.isArray(value) ? value.join(", ") : String(value)];
		}
	}
	*keys() {
		for (const [name] of this.entries()) yield name;
	}
	*values() {
		for (const [, value] of this.entries()) yield value;
	}
	forEach(callback, thisArg) {
		for (const [name, value] of this.entries()) callback.call(thisArg, value, name, this);
	}
	[Symbol.iterator]() {
		return this.entries();
	}
};
const WEB_PROPERTIES = /* @__PURE__ */ new Set([
	"req",
	"res",
	"url",
	"~app"
]);
const PAYLOAD_METHODS = /* @__PURE__ */ new Set([
	"PATCH",
	"POST",
	"PUT",
	"DELETE"
]);
const BODY_READ_METHODS = /* @__PURE__ */ new Set([
	"arrayBuffer",
	"blob",
	"bytes",
	"formData",
	"json",
	"text"
]);
const RAW_BODY = Symbol.for("h3RawBody");
const requestBodies = /* @__PURE__ */ new WeakMap();
/**
* The request in the web-standard shape, with every read of its body served from the bytes
* h3 v1 caches on the node request.
*
* A body read here and a `readBody(event)` elsewhere in the same request therefore resolve
* to the same bytes whichever happens first, and reading the request twice - directly, from
* a clone, or as a stream - resolves the same bytes each time rather than the second read
* finding a stream the first has drained.
*/
function toWebRequest(event) {
	const existing = event.web?.request;
	if (existing) return existing;
	const method = event.method;
	const url = getRequestURL(event, { xForwardedProto: false });
	if (!PAYLOAD_METHODS.has(method)) return new Request(url, {
		method,
		headers: event.headers,
		signal: toRequestSignal(event)
	});
	const request = new Request(url, {
		method,
		headers: event.headers,
		body: getRequestBody(event).stream(),
		signal: toRequestSignal(event),
		duplex: "half"
	});
	const copy = () => getRequestBody(event).read().then((body) => new Response(body, { headers: request.headers }));
	const buffered = new Proxy(request, { get(target, property) {
		if (property === "bodyUsed") return false;
		if (property === "body") return getRequestBody(event).stream();
		if (property === "clone") return () => buffered;
		if (typeof property === "string" && BODY_READ_METHODS.has(property)) return () => copy().then((response) => response[property]());
		const value = Reflect.get(target, property, target);
		return typeof value === "function" ? value.bind(target) : value;
	} });
	return buffered;
}
/**
* Aborts when the client disconnects before the response is finished, the same moment an h3 v1
* handler would catch with `event.node.req.on('close')`.
*/
function toRequestSignal(event) {
	const controller = new AbortController();
	const res = event.node?.res;
	if (typeof res?.once === "function") res.once("close", () => {
		if (!res.writableFinished) controller.abort();
	});
	return controller.signal;
}
/**
* The body of the request, shared by every view of it and by h3's own body helpers.
*
* An unread node request is read incrementally, only as far as a read of the body has
* requested, and the chunks are kept so that later reads resolve the same bytes. A body h3
* has already read, or one the request carries in memory, is served from h3.
*/
function getRequestBody(event) {
	const req = event.node.req;
	let body = requestBodies.get(req);
	if (!body) {
		const hasBody = Number.parseInt(req.headers["content-length"] || "") || /\bchunked\b/i.test(String(req.headers["transfer-encoding"] ?? ""));
		const readByH3 = event._requestBody || req[RAW_BODY] || req.rawBody || req.body;
		body = hasBody && !readByH3 ? toIncrementalBody(req) : toRawBody(event);
		requestBodies.set(req, body);
	}
	return body;
}
function toRawBody(event) {
	const read = () => readRawBody(event, false).then((body) => body ? new Uint8Array(body) : /* @__PURE__ */ new Uint8Array());
	return {
		read,
		stream: () => new ReadableStream({ async pull(controller) {
			const body = await read();
			if (body.byteLength) controller.enqueue(body);
			controller.close();
		} }, { highWaterMark: 0 })
	};
}
function toIncrementalBody(req) {
	const chunks = [];
	let source;
	let done = false;
	let pending;
	const readChunk = () => pending ??= (source ??= req[Symbol.asyncIterator]()).next().then((result) => {
		if (result.done) done = true;
		else chunks.push(result.value);
	}).finally(() => {
		pending = void 0;
	});
	const readAll = async () => {
		while (!done) await readChunk();
		return Buffer.concat(chunks);
	};
	Object.defineProperty(req, RAW_BODY, {
		configurable: true,
		get: readAll
	});
	return {
		read: () => readAll().then((body) => new Uint8Array(body)),
		stream: () => {
			let index = 0;
			return new ReadableStream({ async pull(controller) {
				while (index >= chunks.length && !done) await readChunk();
				if (index < chunks.length) controller.enqueue(new Uint8Array(chunks[index++]));
				else controller.close();
			} }, { highWaterMark: 0 });
		}
	};
}
const portableEvents = /* @__PURE__ */ new WeakMap();
/**
* The event a `nuxt/server` handler is given, in the web-standard shape.
*
* Both shapes are served from one object: `req`, `res`, `url` and `~app` resolve to the web
* view, everything else to the h3 v1 event, so h3's own helpers work on it too (they read
* `event.node`, not its deprecated `req`/`res` aliases). Cached per event, with the web view
* built on first access. `resolveURL` replaces how `url` is derived from the event's path.
*/
function toPortableEvent(event, resolveURL) {
	const cached = portableEvents.get(event);
	if (cached) return cached;
	let web;
	const portable = new Proxy(event, {
		get(target, property) {
			if (property === "~portable") return true;
			return WEB_PROPERTIES.has(property) ? (web ??= toWebView(event, resolveURL))[property] : Reflect.get(target, property, target);
		},
		set(target, property, value) {
			if (property === "url") {
				(web ??= toWebView(event, resolveURL)).url = value;
				return true;
			}
			return Reflect.set(target, property, value, target);
		},
		has(target, property) {
			return WEB_PROPERTIES.has(property) || Reflect.has(target, property);
		}
	});
	portableEvents.set(event, portable);
	return portable;
}
/**
* The Nuxt context a request nitro made to itself was fetched with: `node-mock-http` carries
* it on the mock request rather than in the h3 event's own context. A request that arrives
* over the network has none, whoever sent it.
*/
function getFetchedRequestContext(event) {
	return event.node.req.__unenv__?.nuxt;
}
/**
* The event the SSR renderer reads, which reaches the h3 v1 event itself through `~app`.
* Of the Nuxt context a request nitro made to itself was fetched with, only the error render
* flag carries over.
*
* Paths with `.` or `..` segments 404, as `url` would resolve them to a page other than the
* one `event.path` names.
*/
function toRequestEvent(event) {
	const queryIndex = event.path.indexOf("?");
	if (DOT_SEGMENT_RE.test(queryIndex === -1 ? event.path : event.path.slice(0, queryIndex))) throw createError$1({
		statusCode: 404,
		statusMessage: "Page Not Found"
	});
	const requestEvent = toWebView(event);
	if (getFetchedRequestContext(event)?.["~rendering-error"]) event.context.nuxt = {
		"~rendering-error": true,
		...event.context.nuxt
	};
	return requestEvent;
}
function resolveEventURL(event) {
	const url = new URL(`${getRequestProtocol(event, { xForwardedProto: false })}://${getRequestHost(event)}`);
	const path = encodeEventPath(event.path);
	const queryIndex = path.indexOf("?");
	url.pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	url.search = queryIndex === -1 ? "" : path.slice(queryIndex);
	url.hash = "";
	return url;
}
/**
* Describe an h3 v1 event in the web-standard shape, rather than adapting it in place:
* `event.req` and `event.res` already name the node request and response, and that is the
* shape `useRequestEvent()` and the render hooks must keep seeing.
*
* Everything is resolved on access, and the response is backed by the node response rather
* than a copy of it, so a header the application sets through h3 and a header the renderer
* sets are the same header.
*/
function toWebView(event, resolveURL = () => resolveEventURL(event)) {
	const node = event.node;
	let request;
	let url;
	const res = {
		get status() {
			return node.res.statusCode;
		},
		set status(status) {
			node.res.statusCode = status;
		},
		get statusText() {
			return node.res.statusMessage;
		},
		set statusText(statusText) {
			node.res.statusMessage = statusText;
		},
		headers: new NodeResponseHeaders(node.res)
	};
	const requestEvent = {
		context: event.context,
		res,
		get req() {
			return request ??= toWebRequest(event);
		},
		get url() {
			return url ??= resolveURL();
		},
		set url(value) {
			url = value;
			event._path = node.req.url = value.pathname + value.search;
		}
	};
	requestEvent["~app"] = event;
	return requestEvent;
}

// src/runtime/handlers/error.ts
var error_default = async function errorhandler(error, event, { defaultHandler }) {
	if (event.handled) return;
	const isRenderingError = !!(event.context.nuxt?.["~rendering-error"] || getFetchedRequestContext(event)?.["~rendering-error"]);
	let errorCause;
	if (isJsonRequest(event)) {
		return;
	}
	const defaultRes = await defaultHandler(error, event, {
		json: true,
		silent: false
	});
	if ((error.status || error.statusCode || 500) === 404 && defaultRes.status === 302) {
		setResponseHeaders(event, defaultRes.headers);
		appendVary(event, "accept, sec-fetch-mode");
		setResponseStatus(event, defaultRes.status, defaultRes.statusText);
		return send(event, JSON.stringify(defaultRes.body, null, 2));
	}
	const errorObject = defaultRes.body;
	const url = new URL(errorObject.url);
	errorObject.url = withoutBase(url.pathname, useRuntimeConfig(event).app.baseURL) + url.search + url.hash;
	errorObject.message = error.unhandled ? errorObject.message || "Server Error" : error.message || errorObject.message || "Server Error";
	if (!error.unhandled) errorObject.data ||= error.data;
	errorObject.statusText ||= error.statusText || error.statusMessage;
	delete defaultRes.headers["content-type"];
	delete defaultRes.headers["content-security-policy"];
	setResponseHeaders(event, defaultRes.headers);
	appendVary(event, "accept, sec-fetch-mode");
	if (!isRenderingError) event.context.nuxt = {
		...event.context.nuxt,
		"~rendering-error": true
	};
	const res = isRenderingError ? null : await useNitroApp().localFetch(withQuery(joinURL(useRuntimeConfig(event).app.baseURL, "/__nuxt_error"), {
		...errorObject,
		...errorCause !== void 0
	}), {
		headers: event.headers,
		redirect: "manual",
		context: { nuxt: { "~rendering-error": true } }
	}).catch(() => null);
	if (event.handled) return;
	if (!res) {
		setResponseHeader(event, "Content-Type", "text/html;charset=UTF-8");
		const { template } = await import('../_/error-template.mjs');
		return send(event, template(errorObject));
	}
	let html = await res.text();
	for (const [header, value] of res.headers.entries()) {
		if (header === ERROR_PAGE_HEADER) continue;
		if (header === "set-cookie" || header === "x-nitro-prerender") {
			appendResponseHeader(event, header, value);
			continue;
		}
		setResponseHeader(event, header, value);
	}
	setResponseStatus(event, res.status && res.status !== 200 ? res.status : defaultRes.status, res.statusText || defaultRes.statusText);
	return send(event, html);
};
/** Set when the app's own error page could not render. */
const ERROR_PAGE_HEADER = "x-nuxt-error-page";
/**
* Add `value`'s tokens to the response `vary` header, keeping any already
* present. `*` absorbs everything else, since it means the response varies on
* all headers.
*/
function appendVary(event, value) {
	const incoming = parseVary(value);
	if (!incoming.length) return;
	const existing = parseVary(getResponseHeader(event, "vary"));
	if (existing.includes("*")) return;
	if (incoming.includes("*")) {
		setResponseHeader(event, "vary", "*");
		return;
	}
	const merged = existing.slice();
	for (const token of incoming) if (!merged.includes(token)) merged.push(token);
	setResponseHeader(event, "vary", merged.join(", "));
}
function parseVary(value) {
	return (Array.isArray(value) ? value : typeof value === "string" ? value.split(",") : []).map((token) => token.trim().toLowerCase()).filter(Boolean);
}

function defineNitroErrorHandler(handler) {
  return handler;
}
function shouldDisableErrorCache(event, statusCode) {
  if (statusCode === 404) {
    return true;
  }
  const cacheControl = getResponseHeader(event, "cache-control");
  return !cacheControl || cacheControl === event.context._nitro?.routeRulesCacheControl;
}

const errorHandler$1 = defineNitroErrorHandler(
  function defaultNitroErrorHandler(error, event) {
    const res = defaultHandler(error, event);
    setResponseHeaders(event, res.headers);
    setResponseStatus(event, res.status, res.statusText);
    return send(event, JSON.stringify(res.body, null, 2));
  }
);
function defaultHandler(error, event, opts) {
  const isSensitive = error.unhandled || error.fatal;
  const statusCode = error.statusCode || 500;
  const statusMessage = error.statusMessage || "Server Error";
  const url = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true });
  if (statusCode === 404) {
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      const redirectTo = `${baseURL}${url.pathname.slice(1)}${url.search}`;
      return {
        status: 302,
        statusText: "Found",
        headers: { location: redirectTo },
        body: `Redirecting...`
      };
    }
  }
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]", error.fatal && "[fatal]"].filter(Boolean).join(" ");
    console.error(`[request error] ${tags} [${event.method}] ${url}
`, error);
  }
  const headers = {
    "content-type": "application/json",
    // Prevent browser from guessing the MIME types of resources.
    "x-content-type-options": "nosniff",
    // Prevent error page from being embedded in an iframe
    "x-frame-options": "DENY",
    // Prevent browsers from sending the Referer header
    "referrer-policy": "no-referrer",
    // Disable the execution of any js
    "content-security-policy": "script-src 'none'; frame-ancestors 'none';"
  };
  setResponseStatus(event, statusCode, statusMessage);
  if (shouldDisableErrorCache(event, statusCode)) {
    headers["cache-control"] = "no-cache";
  }
  const body = {
    error: true,
    url: url.href,
    statusCode,
    statusMessage,
    message: isSensitive ? "Server Error" : error.message,
    data: isSensitive ? void 0 : error.data
  };
  return {
    status: statusCode,
    statusText: statusMessage,
    headers,
    body
  };
}

const errorHandlers = [error_default, errorHandler$1];

async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      await handler(error, event, { defaultHandler });
      if (event.handled) {
        return; // Response handled
      }
    } catch(error) {
      // Handler itself thrown, log and continue
      console.error(error);
    }
  }
  // H3 will handle fallback
}

const decodeRoutePath = function decodeRoutePath(path) {
	if (!path.includes("%")) return path;
	const queryIndex = path.indexOf("?");
	const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	try {
		return queryIndex === -1 ? decodeURI(pathname) : decodeURI(pathname) + path.slice(queryIndex);
	} catch {
		return path;
	}
};
const resolveRoutePathDotSegments = function resolveRoutePathDotSegments(path) {
	const queryIndex = path.indexOf("?");
	const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	if (!/(?:^|\/)(?:\.|%2e)/i.test(pathname)) return path;
	const input = pathname.split("/");
	const output = [];
	const root = pathname.startsWith("/") ? 1 : 0;
	for (const [i, segment] of input.entries()) {
		const dots = /^(?:\.|%2e)(\.|%2e)?$/i.exec(segment);
		if (!dots) {
			output.push(segment);
			continue;
		}
		if (dots[1] && output.length > root) output.pop();
		if (i === input.length - 1) output.push("");
	}
	const resolved = output.join("/");
	return queryIndex === -1 ? resolved : resolved + path.slice(queryIndex);
};
const foldRouteCase = function foldRouteCase(path) {
	return path.replace(/[A-Z]+|[^\0-\x7F]/g, (char) => {
		if (char.charCodeAt(0) < 128) return char.toLowerCase();
		const upper = char.toUpperCase();
		if (upper.length !== 1 || upper.charCodeAt(0) < 128) return char;
		const lower = upper.toLowerCase();
		return lower.length === 1 && lower.toUpperCase() === upper ? lower : upper;
	});
};
const matchAllRouteRules = function matchAllRouteRules(match, path) {
	const matches = match(path);
	if (typeof path !== "string") return matches;
	const collapse = (reading) => reading.replace(/^[^?]*/, (pathname) => pathname.replace(/\/{2,}/g, "/"));
	const split = path.replace(/^[^?]*/, (pathname) => pathname.replace(/%2f/gi, "/"));
	for (const reading of /* @__PURE__ */ new Set([
		collapse(path),
		split,
		collapse(split)
	])) {
		if (reading === path) continue;
		for (const rules of match(reading)) if (!matches.includes(rules)) matches.push(rules);
	}
	return matches;
};
const normalizePath = (path, fold) => {
  if (typeof path !== 'string') { return path }
  const decoded = decodeRoutePath(resolveRoutePathDotSegments(path));
  return fold ? foldRouteCase(decoded) : decoded
};
const normalizeRouteRulePath = path => normalizePath(path, true);

// src/runtime/utils/route-rules.ts
let matcher;
function getMatcher() {
	if (!matcher) {
		const routes = {};
		for (const [route, rules] of Object.entries(useRuntimeConfig().nitro?.routeRules || {})) routes[normalizeRouteRulePath(route)] = rules;
		matcher = toRouteMatcher(createRouter$1({ routes }));
	}
	return matcher;
}
/**
* Resolve the route rules for a path without the base URL. Keys and path are decoded,
* and case-folded unless routing is `sensitive`.
*/
function matchRouteRules(path) {
	return defu({}, ...matchAllRouteRules((path) => getMatcher().matchAll(normalizeRouteRulePath(path)), path).reverse());
}
const STRIP_BASE_KEYS = {
	redirect: "_redirectStripBase",
	proxy: "_proxyStripBase"
};
function withRequestStripBases(rules, path, baseURL) {
	for (const [name, key] of Object.entries(STRIP_BASE_KEYS)) {
		const options = rules[name];
		const stripBase = options?.[key];
		if (typeof stripBase !== "string") continue;
		const base = baseURL.replace(/\/$/, "") + stripBase;
		const rest = base.split("/").slice(1).reduce((remaining) => remaining.replace(/^(?:\/|%2f)+(?:(?!%2f)[^/])*/i, ""), path);
		const prefix = path.slice(0, path.length - rest.length);
		if (prefix !== stripBase && normalizeRouteRulePath(prefix.replace(/%2f/gi, "/").replace(/\/{2,}/g, "/")) === normalizeRouteRulePath(base)) rules[name] = {
			...options,
			[key]: prefix
		};
	}
	return rules;
}
/**
* Resolve the route rules for a request, as {@link matchRouteRules} does for its path. The
* strip base of a wildcard `redirect` or `proxy` rule is taken from the request path.
*/
function resolveRequestRouteRules(event) {
	const path = event.path.split("?")[0];
	const baseURL = useRuntimeConfig().app.baseURL;
	return withRequestStripBases(matchRouteRules(withoutBase(path, baseURL)), path, baseURL);
}
/** The route rules for a request, reusing those already resolved for it. */
function getRouteRules(event) {
	const context = event.context._nitro ||= {};
	return context.routeRules ||= resolveRequestRouteRules(event);
}

// src/runtime/plugins/route-rules.ts
var route_rules_default = (nitroApp) => {
	nitroApp.hooks.hook("request", (event) => {
		event.context._nitro ||= {};
		event.context._nitro.routeRules = resolveRequestRouteRules(event);
	});
};

const plugins = [
  route_rules_default
];

const assets = {
  "/favicon.ico": {
    "type": "image/vnd.microsoft.icon",
    "etag": "\"10be-OJ3g1MRWXFpS4vdlnLttNH5aFpQ\"",
    "mtime": "2026-12-26T06:40:29.314Z",
    "size": 4286,
    "path": "../public/favicon.ico"
  },
  "/logo-80.svg": {
    "type": "image/svg+xml",
    "etag": "\"63e6-VrZv/KOBK6lw3U7uZ3+E0NjReow\"",
    "mtime": "2026-12-26T06:40:29.314Z",
    "size": 25574,
    "path": "../public/logo-80.svg"
  },
  "/logo.jpg": {
    "type": "image/jpeg",
    "etag": "\"32f19-V38tl82M8jkbHUF3X/HBY0r1UOA\"",
    "mtime": "2026-12-26T06:40:29.314Z",
    "size": 208665,
    "path": "../public/logo.jpg"
  },
  "/logo.svg": {
    "type": "image/svg+xml",
    "etag": "\"6385-my+UYKOSM5C0vJlgxD7vRHfbXVw\"",
    "mtime": "2026-12-26T06:40:29.314Z",
    "size": 25477,
    "path": "../public/logo.svg"
  },
  "/robots.txt": {
    "type": "text/plain; charset=utf-8",
    "etag": "\"18-j8OIsL9qGDmNZ+lHhp2tyH4XtaE\"",
    "mtime": "2026-12-26T06:40:29.314Z",
    "size": 24,
    "path": "../public/robots.txt"
  },
  "/fonts/ElegantIcons.eot": {
    "type": "application/vnd.ms-fontobject",
    "etag": "\"e8b4-OdUTGp/+H8+tKBZTwUlaIq88bko\"",
    "mtime": "2026-12-26T06:40:29.196Z",
    "size": 59572,
    "path": "../public/fonts/ElegantIcons.eot"
  },
  "/fonts/ElegantIcons.svg": {
    "type": "image/svg+xml",
    "etag": "\"43b31-9NJPC/YwaV+ebFZFAN2kvEVTUFA\"",
    "mtime": "2026-12-26T06:40:29.196Z",
    "size": 277297,
    "path": "../public/fonts/ElegantIcons.svg"
  },
  "/fonts/ElegantIcons.ttf": {
    "type": "font/ttf",
    "etag": "\"e7fc-64dpqVAQGdpLvwQqdlrUF3g7SSI\"",
    "mtime": "2026-12-26T06:40:29.196Z",
    "size": 59388,
    "path": "../public/fonts/ElegantIcons.ttf"
  },
  "/fonts/ElegantIcons.woff": {
    "type": "font/woff",
    "etag": "\"f8b0-+b6H+i0dSpXoMFr7UXeNtLx1n7w\"",
    "mtime": "2026-12-26T06:40:29.196Z",
    "size": 63664,
    "path": "../public/fonts/ElegantIcons.woff"
  },
  "/fonts/fa-brands-400.eot": {
    "type": "application/vnd.ms-fontobject",
    "etag": "\"20dde-qZoD8cLTPIXHs8yMs2x3oaBRSsI\"",
    "mtime": "2026-12-26T06:40:29.311Z",
    "size": 134622,
    "path": "../public/fonts/fa-brands-400.eot"
  },
  "/fonts/fa-brands-400.woff": {
    "type": "font/woff",
    "etag": "\"16230-HtuN7g3uMZ9QOFdklkZVSPsPORw\"",
    "mtime": "2026-12-26T06:40:29.311Z",
    "size": 90672,
    "path": "../public/fonts/fa-brands-400.woff"
  },
  "/fonts/fa-brands-400.woff2": {
    "type": "font/woff2",
    "etag": "\"12e40-2rrD6nKClaUMiCQEp3FtPg4kwEI\"",
    "mtime": "2026-12-26T06:40:29.311Z",
    "size": 77376,
    "path": "../public/fonts/fa-brands-400.woff2"
  },
  "/fonts/fa-duotone-900.woff": {
    "type": "font/woff",
    "etag": "\"40ae4-Ji5To+I4wC6qWVrIt/0JbGtvXBw\"",
    "mtime": "2026-12-26T06:40:29.312Z",
    "size": 264932,
    "path": "../public/fonts/fa-duotone-900.woff"
  },
  "/fonts/fa-duotone-900.woff2": {
    "type": "font/woff2",
    "etag": "\"2da54-/xgoTAPOxU9RSAI3RWaLjOc7fgw\"",
    "mtime": "2026-12-26T06:40:29.312Z",
    "size": 186964,
    "path": "../public/fonts/fa-duotone-900.woff2"
  },
  "/fonts/fa-light-300.eot": {
    "type": "application/vnd.ms-fontobject",
    "etag": "\"7867e-Cs8ACKSCQY9oUY5T+jNp2eKsazQ\"",
    "mtime": "2026-12-26T06:40:29.312Z",
    "size": 493182,
    "path": "../public/fonts/fa-light-300.eot"
  },
  "/fonts/fa-light-300.woff": {
    "type": "font/woff",
    "etag": "\"3d67c-HQhcW/eTRR0B2kzeLI9bMsHVJdM\"",
    "mtime": "2026-12-26T06:40:29.312Z",
    "size": 251516,
    "path": "../public/fonts/fa-light-300.woff"
  },
  "/fonts/fa-light-300.woff2": {
    "type": "font/woff2",
    "etag": "\"2e40c-PyZtSLp6UZ4NoUQj6nUNcIULQW0\"",
    "mtime": "2026-12-26T06:40:29.312Z",
    "size": 189452,
    "path": "../public/fonts/fa-light-300.woff2"
  },
  "/fonts/fa-light-300.ttf": {
    "type": "font/ttf",
    "etag": "\"78564-8LTpl4t7BCJ3Hwiro4vHOmT7zIY\"",
    "mtime": "2026-12-26T06:40:29.312Z",
    "size": 492900,
    "path": "../public/fonts/fa-light-300.ttf"
  },
  "/fonts/fa-brands-400.ttf": {
    "type": "font/ttf",
    "etag": "\"20cac-YQboJBHdz3Cl5BZz8gLKpsRTObA\"",
    "mtime": "2026-12-26T06:40:29.311Z",
    "size": 134316,
    "path": "../public/fonts/fa-brands-400.ttf"
  },
  "/logo.png": {
    "type": "image/png",
    "etag": "\"b37ca-M0+EiyY5iMq8h5X8Q/dgeuMMNzM\"",
    "mtime": "2026-12-26T06:40:29.314Z",
    "size": 735178,
    "path": "../public/logo.png"
  },
  "/fonts/fa-duotone-900.eot": {
    "type": "application/vnd.ms-fontobject",
    "etag": "\"8a3ee-6I8bVz1/wieEUxGuTy8eAOF7m20\"",
    "mtime": "2026-12-26T06:40:29.311Z",
    "size": 566254,
    "path": "../public/fonts/fa-duotone-900.eot"
  },
  "/fonts/fa-brands-400.svg": {
    "type": "image/svg+xml",
    "etag": "\"b2493-L+NgjkGW+xF3PUuMXOtZ6UDyugk\"",
    "mtime": "2026-12-26T06:40:29.311Z",
    "size": 730259,
    "path": "../public/fonts/fa-brands-400.svg"
  },
  "/fonts/fa-duotone-900.ttf": {
    "type": "font/ttf",
    "etag": "\"8a2c4-Q8nkXNTLJU3mLovJML/hjm2XP4I\"",
    "mtime": "2026-12-26T06:40:29.311Z",
    "size": 565956,
    "path": "../public/fonts/fa-duotone-900.ttf"
  },
  "/fonts/fa-regular-400.eot": {
    "type": "application/vnd.ms-fontobject",
    "etag": "\"6ec66-5fi5tkxjp9UVPH8jjyN+4enhAFI\"",
    "mtime": "2026-12-26T06:40:29.312Z",
    "size": 453734,
    "path": "../public/fonts/fa-regular-400.eot"
  },
  "/fonts/fa-regular-400.woff": {
    "type": "font/woff",
    "etag": "\"382b8-R77BeehuZP1wCeE6AEahbLtUk8I\"",
    "mtime": "2026-12-26T06:40:29.313Z",
    "size": 230072,
    "path": "../public/fonts/fa-regular-400.woff"
  },
  "/fonts/fa-regular-400.woff2": {
    "type": "font/woff2",
    "etag": "\"2a4a4-pMZBO7f3VJtPo38igp5NCfneaBc\"",
    "mtime": "2026-12-26T06:40:29.313Z",
    "size": 173220,
    "path": "../public/fonts/fa-regular-400.woff2"
  },
  "/fonts/fa-regular-400.ttf": {
    "type": "font/ttf",
    "etag": "\"6eb40-JHMocsegEHqZ+qNx46eXM/xv9qk\"",
    "mtime": "2026-12-26T06:40:29.312Z",
    "size": 453440,
    "path": "../public/fonts/fa-regular-400.ttf"
  },
  "/fonts/fa-solid-900.eot": {
    "type": "application/vnd.ms-fontobject",
    "etag": "\"5e866-iKIhPf6IFeKS0deQB06UgEAve7o\"",
    "mtime": "2026-12-26T06:40:29.313Z",
    "size": 387174,
    "path": "../public/fonts/fa-solid-900.eot"
  },
  "/fonts/fa-solid-900.woff": {
    "type": "font/woff",
    "etag": "\"2de7c-NRBU6FFnLIuGiRUc/qzJIwGZFf4\"",
    "mtime": "2026-12-26T06:40:29.313Z",
    "size": 188028,
    "path": "../public/fonts/fa-solid-900.woff"
  },
  "/fonts/fa-solid-900.woff2": {
    "type": "font/woff2",
    "etag": "\"225a0-y7wD0P3C2h/kdPJaC8EMcCBJdZ8\"",
    "mtime": "2026-12-26T06:40:29.313Z",
    "size": 140704,
    "path": "../public/fonts/fa-solid-900.woff2"
  },
  "/_nuxt/--9PQ1eP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3b1-U+sJPnbq2x3QNLRd//r4oDns/NE\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 945,
    "path": "../public/_nuxt/--9PQ1eP.js"
  },
  "/_nuxt/-J6GAOXd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"646-jq2DGHmeoITyjCW7MZdEp3oMux8\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 1606,
    "path": "../public/_nuxt/-J6GAOXd.js"
  },
  "/_nuxt/29vlxK2l.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"abe-yVyzDfoY8H0PnJ839uejA7dn5LM\"",
    "mtime": "2026-12-26T06:40:29.073Z",
    "size": 2750,
    "path": "../public/_nuxt/29vlxK2l.js"
  },
  "/_nuxt/5ZxK_5F5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1730-umpG/de5NEyOVMuTP+Fc9MMGxbI\"",
    "mtime": "2026-12-26T06:40:29.073Z",
    "size": 5936,
    "path": "../public/_nuxt/5ZxK_5F5.js"
  },
  "/_nuxt/6gad5PDA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3fe-X16xTTEidvcEYslJ7PkdMYqyMdk\"",
    "mtime": "2026-12-26T06:40:29.073Z",
    "size": 1022,
    "path": "../public/_nuxt/6gad5PDA.js"
  },
  "/_nuxt/3pnQLWTA.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"297-F669x9EKoW5kYTX9J8/OMClCf8Y\"",
    "mtime": "2026-12-26T06:40:29.073Z",
    "size": 663,
    "path": "../public/_nuxt/3pnQLWTA.js"
  },
  "/_nuxt/9CpYlLf2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"29b1-ZQR5GYYf56GbpHnVVGjnt67oGNQ\"",
    "mtime": "2026-12-26T06:40:29.073Z",
    "size": 10673,
    "path": "../public/_nuxt/9CpYlLf2.js"
  },
  "/_nuxt/9OsPLNqv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b67-idu3zhdbGO7pxkiPbZ+HPncaT4Y\"",
    "mtime": "2026-12-26T06:40:29.073Z",
    "size": 2919,
    "path": "../public/_nuxt/9OsPLNqv.js"
  },
  "/fonts/fa-solid-900.ttf": {
    "type": "font/ttf",
    "etag": "\"5e74c-Y8BWEn/dmR0wjgBAoZpNfUly3Rg\"",
    "mtime": "2026-12-26T06:40:29.313Z",
    "size": 386892,
    "path": "../public/fonts/fa-solid-900.ttf"
  },
  "/fonts/fa-light-300.svg": {
    "type": "image/svg+xml",
    "etag": "\"2534db-k/ki4gvWydkIMZdCDKTstA8Bs6k\"",
    "mtime": "2026-12-26T06:40:29.313Z",
    "size": 2438363,
    "path": "../public/fonts/fa-light-300.svg"
  },
  "/_nuxt/A4.BG4lir3z.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"1b5-d27zjxtzI1eJ20KcKPtGZHh44DU\"",
    "mtime": "2026-12-26T06:40:29.073Z",
    "size": 437,
    "path": "../public/_nuxt/A4.BG4lir3z.css"
  },
  "/_nuxt/B-nzNpby.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"15dc-EZ/JMuKX/55fE+nCEJ/2FSapL9o\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 5596,
    "path": "../public/_nuxt/B-nzNpby.js"
  },
  "/_nuxt/B1Dc91Rj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8ea-4FjGlhrt31ZsVct2oyDM7Q26gkE\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 2282,
    "path": "../public/_nuxt/B1Dc91Rj.js"
  },
  "/_nuxt/B1ZdJonH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8db-BHJPP9jPqp44Q83usWNcBYSkC/Y\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 2267,
    "path": "../public/_nuxt/B1ZdJonH.js"
  },
  "/_nuxt/B1i9xTw8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"133-fyzqbCTiDpd/BIZ/k8uO+YgVbWE\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 307,
    "path": "../public/_nuxt/B1i9xTw8.js"
  },
  "/fonts/fa-duotone-900.svg": {
    "type": "image/svg+xml",
    "etag": "\"287c4f-pdZEzkD7AGglnRoIMNa8AMmKsyw\"",
    "mtime": "2026-12-26T06:40:29.312Z",
    "size": 2653263,
    "path": "../public/fonts/fa-duotone-900.svg"
  },
  "/fonts/fa-solid-900.svg": {
    "type": "image/svg+xml",
    "etag": "\"1b294c-SErbjShYwNUmCjnvYnB3iEyvVFk\"",
    "mtime": "2026-12-26T06:40:29.313Z",
    "size": 1780044,
    "path": "../public/fonts/fa-solid-900.svg"
  },
  "/_nuxt/B2r54rR2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5a2-mdik9fnWp/nkPmWxbMxw8x2pIPU\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 1442,
    "path": "../public/_nuxt/B2r54rR2.js"
  },
  "/_nuxt/B3fbz37T.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"afc-+CrrfH5GkJFLaKeJ/aCl9vzXY7I\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 2812,
    "path": "../public/_nuxt/B3fbz37T.js"
  },
  "/_nuxt/B3z6_oE0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9d9-13wjtoMvTXLHDeE+yzimXlPioH8\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 2521,
    "path": "../public/_nuxt/B3z6_oE0.js"
  },
  "/_nuxt/B4Kuf4ut.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2c4-JsCf14t3yP9GtDL0kECmBR00mCE\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 708,
    "path": "../public/_nuxt/B4Kuf4ut.js"
  },
  "/_nuxt/B5HmTRPY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2cc-vpnJqQtM0LlPwhD0x5lUHZ3OQPw\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 716,
    "path": "../public/_nuxt/B5HmTRPY.js"
  },
  "/_nuxt/B5X4Uk4A.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"971-LEAHjjzzr/SIXJ02hbvGbWfe0Wk\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 2417,
    "path": "../public/_nuxt/B5X4Uk4A.js"
  },
  "/_nuxt/B4RM5j4U.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1248-Yloxqufgz8jENcOkIn0q+ySe1CM\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 4680,
    "path": "../public/_nuxt/B4RM5j4U.js"
  },
  "/_nuxt/B79VG3d5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d31-/hqT3ScrmQ3yXvMEuKIs22WLuPc\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 3377,
    "path": "../public/_nuxt/B79VG3d5.js"
  },
  "/_nuxt/B8RzZVWr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"742e-t2HCJIcntQj4JvtdN8gxCcVQu/Q\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 29742,
    "path": "../public/_nuxt/B8RzZVWr.js"
  },
  "/_nuxt/B9-VJcxj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"356-0kON3v2RNUH5zcQhMPYeWRJboSA\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 854,
    "path": "../public/_nuxt/B9-VJcxj.js"
  },
  "/_nuxt/B93nEqOs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"438-XCpeaN5OFvIHV3+lehrb/djWNA8\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 1080,
    "path": "../public/_nuxt/B93nEqOs.js"
  },
  "/_nuxt/BD841ZqX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2d5f-kNmKCiabb66pej/5hev5mYGzz1Q\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 11615,
    "path": "../public/_nuxt/BD841ZqX.js"
  },
  "/_nuxt/BAlthKdr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2f3-hm60KdopPjH16O9RLKhohcEaD+M\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 755,
    "path": "../public/_nuxt/BAlthKdr.js"
  },
  "/_nuxt/BDbkJXlY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"59b-MSdAjQqbLpHZXWk9LWfffsqqcjg\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 1435,
    "path": "../public/_nuxt/BDbkJXlY.js"
  },
  "/_nuxt/BFhT_-H2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"320-vPHS0sehHwepUaZGhVBxn8MUQaU\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 800,
    "path": "../public/_nuxt/BFhT_-H2.js"
  },
  "/_nuxt/BH2qNaOw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1556-4bgxJOgxepHbqKWzTLlevaR/O6k\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 5462,
    "path": "../public/_nuxt/BH2qNaOw.js"
  },
  "/fonts/fa-regular-400.svg": {
    "type": "image/svg+xml",
    "etag": "\"213641-q3RCrWvpUEcLs+cwr0J8nC+2LVI\"",
    "mtime": "2026-12-26T06:40:29.313Z",
    "size": 2176577,
    "path": "../public/fonts/fa-regular-400.svg"
  },
  "/_nuxt/BHF0zq_y.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"398-cIDqoTv8PQGr1LZmBQDTjjYMuqs\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 920,
    "path": "../public/_nuxt/BHF0zq_y.js"
  },
  "/_nuxt/BHPsvU05.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1a2e-4Hu55Tof2x/sf7DnMd0prKokwlA\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 6702,
    "path": "../public/_nuxt/BHPsvU05.js"
  },
  "/_nuxt/BIIpUUdO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9f1-ULdfy8NUnfu68qcx4xASKQ2n8AA\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 2545,
    "path": "../public/_nuxt/BIIpUUdO.js"
  },
  "/_nuxt/BInzPHoU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1620-LgTl/IgAfChYC60PLGWEBXtIxbA\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 5664,
    "path": "../public/_nuxt/BInzPHoU.js"
  },
  "/_nuxt/BJrKrCzx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"298-Yz3o+SKZddwM9zbvkS7V3Ioaq64\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 664,
    "path": "../public/_nuxt/BJrKrCzx.js"
  },
  "/_nuxt/BKwzhxNi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"146-AcohgLX3I0x9IC3Iw6tM+yN41r0\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 326,
    "path": "../public/_nuxt/BKwzhxNi.js"
  },
  "/_nuxt/BODF2F75.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"53d-uJqar7nFvkKPp/dz1BctqLCg9y8\"",
    "mtime": "2026-12-26T06:40:29.074Z",
    "size": 1341,
    "path": "../public/_nuxt/BODF2F75.js"
  },
  "/_nuxt/BQPu4uFE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"916-GCGAD7/5aC8yacrGlLicyw36xfk\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 2326,
    "path": "../public/_nuxt/BQPu4uFE.js"
  },
  "/_nuxt/BQmq2XfQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1945-R7QhnwQWzEk3WyCJfnMayT0yC6U\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 6469,
    "path": "../public/_nuxt/BQmq2XfQ.js"
  },
  "/_nuxt/BR45YAiJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"33d-020R466Q9zcfKV+E7EbGAUkBNL8\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 829,
    "path": "../public/_nuxt/BR45YAiJ.js"
  },
  "/_nuxt/BRGEMnbP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"58f-Ur6dzHgqKMGvRUDKMrnXARNW0BY\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 1423,
    "path": "../public/_nuxt/BRGEMnbP.js"
  },
  "/_nuxt/BSV--85X.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d66-psdXSjdQoewfaRisOPqVpz25LO0\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 3430,
    "path": "../public/_nuxt/BSV--85X.js"
  },
  "/_nuxt/BTyqgtZU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"f6a-T2Y4J+x6hqbw2drDVF3isZP0cyQ\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 3946,
    "path": "../public/_nuxt/BTyqgtZU.js"
  },
  "/_nuxt/BTUUD816.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"249a-tSZ2AGKd/2yRkkY+v8Gi5LyLo6c\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 9370,
    "path": "../public/_nuxt/BTUUD816.js"
  },
  "/_nuxt/BW1m_6J9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2279-ycfdkRnd2iENFiTh0itkEtgTlNs\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 8825,
    "path": "../public/_nuxt/BW1m_6J9.js"
  },
  "/_nuxt/BWOuoXBz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a1f-PzxQIGFLqr3Xup7xrau9mueM45M\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 2591,
    "path": "../public/_nuxt/BWOuoXBz.js"
  },
  "/_nuxt/BWr73oUd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"23e5-mWnxlijCD7Cb+CpjsxyrOuznNS0\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 9189,
    "path": "../public/_nuxt/BWr73oUd.js"
  },
  "/_nuxt/BZu22yv5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"423c-WB1jS8mBCADg0BszSNIk95xfYao\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 16956,
    "path": "../public/_nuxt/BZu22yv5.js"
  },
  "/_nuxt/B_Q3bAV3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1f5-Q7xZ22uwqMo2MtfUMkWjKg2I0u8\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 501,
    "path": "../public/_nuxt/B_Q3bAV3.js"
  },
  "/_nuxt/B_vu95Kj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d21-vHboaMruMYce+UHB4DvbnQIq+ME\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 3361,
    "path": "../public/_nuxt/B_vu95Kj.js"
  },
  "/_nuxt/Baychkb3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"232d-GJf51XgsBTRLrVWFvnMYlLQ1p4E\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 9005,
    "path": "../public/_nuxt/Baychkb3.js"
  },
  "/_nuxt/BbhVWplZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1a2f-v+OGZTiPxT8if3b2NU5Z6zheYPA\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 6703,
    "path": "../public/_nuxt/BbhVWplZ.js"
  },
  "/_nuxt/Bc2218nu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"75a-sZqfhIsL9uiMoo/q0FgiOL0IUCE\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 1882,
    "path": "../public/_nuxt/Bc2218nu.js"
  },
  "/_nuxt/BcISXKva.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"103c-XCci18hfzNs0cqIiVBwwl9Pfowk\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 4156,
    "path": "../public/_nuxt/BcISXKva.js"
  },
  "/_nuxt/Bcf7nbFO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1368-EljiSVh5pmFVa64s/u9jLFycXmI\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 4968,
    "path": "../public/_nuxt/Bcf7nbFO.js"
  },
  "/_nuxt/Bd-8dk2-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b07-Y7R/kA4U97vbon5myzybkbpN5pQ\"",
    "mtime": "2026-12-26T06:40:29.080Z",
    "size": 2823,
    "path": "../public/_nuxt/Bd-8dk2-.js"
  },
  "/_nuxt/Bd2saccw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"630-kpfdMNmY536JnkAZubp54XCuBdM\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 1584,
    "path": "../public/_nuxt/Bd2saccw.js"
  },
  "/_nuxt/BfB5U2q7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"523-s83OjTuyIdvhPvmRfzDb2J8ro2U\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 1315,
    "path": "../public/_nuxt/BfB5U2q7.js"
  },
  "/_nuxt/BgTWIEjz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2228-/CLh9UF4XP4syUJC00F1KIeRv9I\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 8744,
    "path": "../public/_nuxt/BgTWIEjz.js"
  },
  "/_nuxt/BgfVMw2A.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a5a-Jx4poMgo61zEkpDzU/wUqCE8Ows\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 2650,
    "path": "../public/_nuxt/BgfVMw2A.js"
  },
  "/_nuxt/BhHBZgSG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18e9-xda1SM4L6bO/5z2yFi6DsbCd42c\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 6377,
    "path": "../public/_nuxt/BhHBZgSG.js"
  },
  "/_nuxt/Bk7wHT2r.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"24b-yjT5dnT5biqkIEDeZeiTLS1BwyM\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 587,
    "path": "../public/_nuxt/Bk7wHT2r.js"
  },
  "/_nuxt/BkErcmGd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"41f-tZszdIzGjd8wB6931sEJqfsSaJo\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 1055,
    "path": "../public/_nuxt/BkErcmGd.js"
  },
  "/_nuxt/BkXx2o5O.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"180d-+95EuQdwsoYrgzeMQvW/AuD1bUY\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 6157,
    "path": "../public/_nuxt/BkXx2o5O.js"
  },
  "/_nuxt/BkkQJxQm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4ba-rbTeBfT4aRrFEpZc/V8Yanj+H0w\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 1210,
    "path": "../public/_nuxt/BkkQJxQm.js"
  },
  "/_nuxt/BmaBv43g.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"81a6-TClsrp0uhNJCrnRUd1rnmfG1t1E\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 33190,
    "path": "../public/_nuxt/BmaBv43g.js"
  },
  "/_nuxt/Bl-mXaAN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1bc0-yG1MtG6nv6JB9vumAmL138aix6g\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 7104,
    "path": "../public/_nuxt/Bl-mXaAN.js"
  },
  "/_nuxt/BoIGozAS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2c-GyZNdWKHLRqgn0wj0KqwoWqM4A4\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 44,
    "path": "../public/_nuxt/BoIGozAS.js"
  },
  "/_nuxt/BogEK8NW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1244-7Gtd+qUtS88SxUmGjs37fUs30WY\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 4676,
    "path": "../public/_nuxt/BogEK8NW.js"
  },
  "/_nuxt/Bqu7xFcp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5cd2-6PXW5kwnRupbmdGibBfssDTOdc0\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 23762,
    "path": "../public/_nuxt/Bqu7xFcp.js"
  },
  "/_nuxt/BsZwDb9p.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2563-mirFxtvFSpOiHJBy4CPiNF/427o\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 9571,
    "path": "../public/_nuxt/BsZwDb9p.js"
  },
  "/_nuxt/BtI4puw-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2973-A6TZJamNQeZzrXZdGzkNjxxpOMQ\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 10611,
    "path": "../public/_nuxt/BtI4puw-.js"
  },
  "/_nuxt/BtUlL5bP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"556-RGwt01SWGT53d5Y+syORCQDoEaI\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 1366,
    "path": "../public/_nuxt/BtUlL5bP.js"
  },
  "/_nuxt/BuCLE7FJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d7e-BLWiOwF4w6HPRODHhAcHr6Cji9o\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 3454,
    "path": "../public/_nuxt/BuCLE7FJ.js"
  },
  "/_nuxt/BuNTgJok.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8b1-OUYaP4wwjhndzxK8J9+f/1P6ECs\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 2225,
    "path": "../public/_nuxt/BuNTgJok.js"
  },
  "/_nuxt/BvPhVTQs.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"52f-7+HcLaNUERJACOWsHb/oX5sCfmw\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 1327,
    "path": "../public/_nuxt/BvPhVTQs.js"
  },
  "/_nuxt/Bu_Xwi__.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3cad-CrCGXC+kyfbeVdWyRqcU3/EwQVY\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 15533,
    "path": "../public/_nuxt/Bu_Xwi__.js"
  },
  "/_nuxt/BvZjcwQf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a7-eSq3RRbYsqv+mV6CFSYe6+Cnt3g\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 167,
    "path": "../public/_nuxt/BvZjcwQf.js"
  },
  "/_nuxt/BvzBOlZd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1ed8-NVzvoc9jKybN/UkA5nHWCyzeenI\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 7896,
    "path": "../public/_nuxt/BvzBOlZd.js"
  },
  "/_nuxt/ByVNPtGG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"378f-m+V5HHRwBUiFT6c3XMwTqCe/E7c\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 14223,
    "path": "../public/_nuxt/ByVNPtGG.js"
  },
  "/_nuxt/C-qgdDWp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"105f-tPii/6gTA7dHZPY8LL6qgo3Z/vc\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 4191,
    "path": "../public/_nuxt/C-qgdDWp.js"
  },
  "/_nuxt/C0nYhlIV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"64f-rTiv8BY4Mfn9TavC21F7af5PYDw\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 1615,
    "path": "../public/_nuxt/C0nYhlIV.js"
  },
  "/_nuxt/C11zmMlt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"27a-MbY176YI0rpNQ+iJcTHEXaM/mv4\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 634,
    "path": "../public/_nuxt/C11zmMlt.js"
  },
  "/_nuxt/C2Dk2Y_J.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1eb-oNfjMSSLHWW6QptElw4+rd2j7lo\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 491,
    "path": "../public/_nuxt/C2Dk2Y_J.js"
  },
  "/_nuxt/C2HWz3VV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6d4-edhq7K8IgoDHCytw2xpXEdtjja4\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 1748,
    "path": "../public/_nuxt/C2HWz3VV.js"
  },
  "/_nuxt/C2Ot7XWx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3da-Hb1dK5P+GwIgw20D53rhGWDWdbI\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 986,
    "path": "../public/_nuxt/C2Ot7XWx.js"
  },
  "/_nuxt/C3E5xE5_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4ff-rc4D5+BLTsKN+CiPZ3oQ2uUoRJk\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 1279,
    "path": "../public/_nuxt/C3E5xE5_.js"
  },
  "/_nuxt/C3LfarSc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"448-u90PSI4NJ2tj3Ba04xjJdWEayns\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 1096,
    "path": "../public/_nuxt/C3LfarSc.js"
  },
  "/_nuxt/C3Lr-hQL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a03-Ur2JxCd+HBbdsQHRqzo3BICtpOA\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 2563,
    "path": "../public/_nuxt/C3Lr-hQL.js"
  },
  "/_nuxt/C7S5gqcK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3a1-lJPn7QlV3NZRMCph7xcD3cB8ATw\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 929,
    "path": "../public/_nuxt/C7S5gqcK.js"
  },
  "/_nuxt/C85qMp8I.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d72-EydkZcJicI/MWRGPEME3i5XaWdg\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 3442,
    "path": "../public/_nuxt/C85qMp8I.js"
  },
  "/_nuxt/C9AmqGHV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2a49-upNRCobMN9z77qrjEEngsRDFnIs\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 10825,
    "path": "../public/_nuxt/C9AmqGHV.js"
  },
  "/_nuxt/CA3LOKFz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"33a-YC9vs69s0je1HY+sx23hku19HlI\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 826,
    "path": "../public/_nuxt/CA3LOKFz.js"
  },
  "/_nuxt/CAntWbW2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ddb-5hEbm8Fp8Kp3GjpMreJQL0VhNnQ\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 3547,
    "path": "../public/_nuxt/CAntWbW2.js"
  },
  "/_nuxt/CAz-ggNr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"15be-kP/I9Q1AUulIiqtuFLBiGH7OO/Y\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 5566,
    "path": "../public/_nuxt/CAz-ggNr.js"
  },
  "/_nuxt/CBafaBNK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"322-HulnkslRoQ4+lVzmAaN2UHuXf6I\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 802,
    "path": "../public/_nuxt/CBafaBNK.js"
  },
  "/_nuxt/CBkHGLXE.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a3-9h8se8IgpUnse8vGIQw+T7Gv0cM\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 163,
    "path": "../public/_nuxt/CBkHGLXE.js"
  },
  "/_nuxt/CCIG8rFL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1a1-niow/q9bURgmOW9uuKqFrut3dww\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 417,
    "path": "../public/_nuxt/CCIG8rFL.js"
  },
  "/_nuxt/CDCiqg47.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2a27-NjBJkTvP5+65o349WyGQ3MzcSGU\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 10791,
    "path": "../public/_nuxt/CDCiqg47.js"
  },
  "/_nuxt/CEQXQ_ZW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4be-HVDKAON31NiSZHjgv5zUg+03NAg\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 1214,
    "path": "../public/_nuxt/CEQXQ_ZW.js"
  },
  "/_nuxt/CDw8GATI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6e3-VEIOHkl9JbEcBsUglEWeiSwDmDw\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 1763,
    "path": "../public/_nuxt/CDw8GATI.js"
  },
  "/_nuxt/CGLv8bYc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4561-vjoF6h5zjb+UKb3uoSLDh+rBwZE\"",
    "mtime": "2026-12-26T06:40:29.081Z",
    "size": 17761,
    "path": "../public/_nuxt/CGLv8bYc.js"
  },
  "/_nuxt/CHTpchxG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ea6-EZy2lkehM0uhVa7PqBkv5Ywx/iA\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 3750,
    "path": "../public/_nuxt/CHTpchxG.js"
  },
  "/_nuxt/CJY9cBgC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"47e-6h6sZ23VS/IvGQ8vrtnWgj1QL2k\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 1150,
    "path": "../public/_nuxt/CJY9cBgC.js"
  },
  "/_nuxt/CO9H25me.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"57-Ss/54s4sis827/cnoR/2phkVDTQ\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 87,
    "path": "../public/_nuxt/CO9H25me.js"
  },
  "/_nuxt/CQXqin1O.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"74b-x0yfB6hSVo7xLJC/DBFKwoLr94U\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 1867,
    "path": "../public/_nuxt/CQXqin1O.js"
  },
  "/_nuxt/CRk-ZbUZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b2f-qidEE2dgkbxa8m5hn6LR6PUgRek\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 2863,
    "path": "../public/_nuxt/CRk-ZbUZ.js"
  },
  "/_nuxt/CVy4aLSQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"106-q4dwka/1CBgaAzMUVRWk2CqR8EY\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 262,
    "path": "../public/_nuxt/CVy4aLSQ.js"
  },
  "/_nuxt/CWPO9BRX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1c0b-quUWzxq6EgU21GYvnrj63w4ffu4\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 7179,
    "path": "../public/_nuxt/CWPO9BRX.js"
  },
  "/_nuxt/CXG-cvxo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4c9-DLvOuXHJ+Spdp5c20X8cOFV85Oc\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 1225,
    "path": "../public/_nuxt/CXG-cvxo.js"
  },
  "/_nuxt/CXPtiTB8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"cb8-mRzHSblDJyAvRfGOgikUYESA4/Q\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 3256,
    "path": "../public/_nuxt/CXPtiTB8.js"
  },
  "/_nuxt/CXmnkaTX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"14bc-qNdDDxCFXXTR+f1O0ShU+0iN5iQ\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 5308,
    "path": "../public/_nuxt/CXmnkaTX.js"
  },
  "/_nuxt/CZ6hBGxO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1068-DMuqkI0oNviy8QUFcEwZAzdr8ts\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 4200,
    "path": "../public/_nuxt/CZ6hBGxO.js"
  },
  "/_nuxt/CZvydMct.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"456-m5oEN6UNhDJJdmnSp8LEUpHejbs\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 1110,
    "path": "../public/_nuxt/CZvydMct.js"
  },
  "/_nuxt/CcZDvsTm.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"182e-r+XjeCWX/Tj1yHpNQVaVsXkQIIw\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 6190,
    "path": "../public/_nuxt/CcZDvsTm.js"
  },
  "/_nuxt/Cf-n4LbG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"538-3GUugc722QkwzmDv5OSTJGl5dKA\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 1336,
    "path": "../public/_nuxt/Cf-n4LbG.js"
  },
  "/_nuxt/CfPEaIox.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"47e1-4pwUVsI5kjEOrlh7gEDOweIPEIM\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 18401,
    "path": "../public/_nuxt/CfPEaIox.js"
  },
  "/_nuxt/CgDPS4jS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2ba8-d0fYYoXH69jm0XK0OIp4hEDnT0A\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 11176,
    "path": "../public/_nuxt/CgDPS4jS.js"
  },
  "/_nuxt/Ch8AmRrb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"134d-Un3jKwfZnBR613bGpwRww8m9KKQ\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 4941,
    "path": "../public/_nuxt/Ch8AmRrb.js"
  },
  "/_nuxt/CjZZFkkW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"375-ZR/ZL8VkgHl1PuEy11gnBRE1AJI\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 885,
    "path": "../public/_nuxt/CjZZFkkW.js"
  },
  "/_nuxt/CilI41aC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10da-0y1ZB09d3Qs8ex4yycOjs81nwEQ\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 4314,
    "path": "../public/_nuxt/CilI41aC.js"
  },
  "/_nuxt/Cj_vGxyc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6e3-lUpGi30VCMmLvvtCfjIso1O7xSI\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 1763,
    "path": "../public/_nuxt/Cj_vGxyc.js"
  },
  "/_nuxt/CjcWy9zz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"fec-DSlL306TuM6l79ZJWutbM9ZJFVA\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 4076,
    "path": "../public/_nuxt/CjcWy9zz.js"
  },
  "/_nuxt/Ck7F-3WK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2bea-3uIXq2+z4sqyrl/wPhOmExFfq7g\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 11242,
    "path": "../public/_nuxt/Ck7F-3WK.js"
  },
  "/_nuxt/ClRy_ENr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"151f-xezMSDs5hNXNi3XAN5rikvJaklY\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 5407,
    "path": "../public/_nuxt/ClRy_ENr.js"
  },
  "/_nuxt/ClaYPkVW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1750-NksK4WQliEuCRbUKi7apRMOyECA\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 5968,
    "path": "../public/_nuxt/ClaYPkVW.js"
  },
  "/_nuxt/Clx7n4eO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"f0b-CzMTLdxCBgmq5JTQHI5a5jQG7/8\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 3851,
    "path": "../public/_nuxt/Clx7n4eO.js"
  },
  "/_nuxt/Clzx6beB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"321-19SQRnGYziFlMh8tt9/j8m0/eJc\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 801,
    "path": "../public/_nuxt/Clzx6beB.js"
  },
  "/_nuxt/Cm04azXR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"daa-RLI3W4tPFqBlNSQXBXDZ9OrMZ3A\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 3498,
    "path": "../public/_nuxt/Cm04azXR.js"
  },
  "/_nuxt/CmuvcPTz.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"50d-GxBB2sZuAGCWPvsPtypQCiCZovE\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 1293,
    "path": "../public/_nuxt/CmuvcPTz.js"
  },
  "/_nuxt/CnB8DFZv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1ccc-XIAfBugA20bky2SqLCR6OqoLszs\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 7372,
    "path": "../public/_nuxt/CnB8DFZv.js"
  },
  "/_nuxt/CnDE4By8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"146c-mJ/mfSUU34OU8/U5K3pb9/2Vxb4\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 5228,
    "path": "../public/_nuxt/CnDE4By8.js"
  },
  "/_nuxt/CnNez_Fn.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"13d7-IcBLfGgrVPi0H77QzKZohqzCc2M\"",
    "mtime": "2026-12-26T06:40:29.082Z",
    "size": 5079,
    "path": "../public/_nuxt/CnNez_Fn.js"
  },
  "/_nuxt/CnebTmCV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"8a9-1UyZnalbdNdPVBkVofvymLskcxY\"",
    "mtime": "2026-12-26T06:40:29.090Z",
    "size": 2217,
    "path": "../public/_nuxt/CnebTmCV.js"
  },
  "/_nuxt/CoOhg5MM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d58-w763gOiO6HrlTSM+khNUVw5ASkc\"",
    "mtime": "2026-12-26T06:40:29.090Z",
    "size": 3416,
    "path": "../public/_nuxt/CoOhg5MM.js"
  },
  "/_nuxt/CoSVTsxf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1317-pPOeLDI1Pfon0JW9TmBdzZuXTLY\"",
    "mtime": "2026-12-26T06:40:29.090Z",
    "size": 4887,
    "path": "../public/_nuxt/CoSVTsxf.js"
  },
  "/_nuxt/Cp1HNR-b.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"15d5-ecMdL2zMr8wOmHpQU3G98e14lJU\"",
    "mtime": "2026-12-26T06:40:29.090Z",
    "size": 5589,
    "path": "../public/_nuxt/Cp1HNR-b.js"
  },
  "/_nuxt/CpQoqp8j.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"603-Xj439Cx47Vj+ADyY+i9h+Tl/MN0\"",
    "mtime": "2026-12-26T06:40:29.090Z",
    "size": 1539,
    "path": "../public/_nuxt/CpQoqp8j.js"
  },
  "/_nuxt/Cq5pGJyZ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"359-cIHsifGIO7oFCNF7378mWGg6qng\"",
    "mtime": "2026-12-26T06:40:29.090Z",
    "size": 857,
    "path": "../public/_nuxt/Cq5pGJyZ.js"
  },
  "/_nuxt/CrTdSA28.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5ab-T7iIYaNUi36DNcNEmfWVWP8C5jk\"",
    "mtime": "2026-12-26T06:40:29.090Z",
    "size": 1451,
    "path": "../public/_nuxt/CrTdSA28.js"
  },
  "/_nuxt/CtBnyeHU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4fe-HmECgHocsLDSnsWxcL4k8yedlZE\"",
    "mtime": "2026-12-26T06:40:29.090Z",
    "size": 1278,
    "path": "../public/_nuxt/CtBnyeHU.js"
  },
  "/_nuxt/CtGaDB6d.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1bce-9sHaCMWuq7hfANsjH4ew4gRiTeo\"",
    "mtime": "2026-12-26T06:40:29.090Z",
    "size": 7118,
    "path": "../public/_nuxt/CtGaDB6d.js"
  },
  "/_nuxt/CutBtuPP.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"32eb-ihvhj2eB+XtIJs+xHI2DgRBnih8\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 13035,
    "path": "../public/_nuxt/CutBtuPP.js"
  },
  "/_nuxt/CvAYgaVd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"612-g1YDozLlQsax4XqmhPl7ZfzG6FI\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 1554,
    "path": "../public/_nuxt/CvAYgaVd.js"
  },
  "/_nuxt/CvVbNyqT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"15e4-0Se5VmWGJia5jns29BdZo5/cKDE\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 5604,
    "path": "../public/_nuxt/CvVbNyqT.js"
  },
  "/_nuxt/CvYC70Hb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"81-e2ebWA7haIxTTRjsZADbwD+8ccc\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 129,
    "path": "../public/_nuxt/CvYC70Hb.js"
  },
  "/_nuxt/Cx_A3_4p.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d7e-eugi5MyyvWBpHOVkYEOPboXMTKo\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 3454,
    "path": "../public/_nuxt/Cx_A3_4p.js"
  },
  "/_nuxt/CwIDtEDH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"13b9-fcBePYqd+ORSEsqHIT8/qpV/A4M\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 5049,
    "path": "../public/_nuxt/CwIDtEDH.js"
  },
  "/_nuxt/Cz5_kQgU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18ac-jXTQA5/HEwOjDlTm/JrPrzqzkOI\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 6316,
    "path": "../public/_nuxt/Cz5_kQgU.js"
  },
  "/_nuxt/D1Dtgtfy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"461-uMG+y1ncqAihPaD7vYk0V2UZ07g\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 1121,
    "path": "../public/_nuxt/D1Dtgtfy.js"
  },
  "/_nuxt/D1uwaZdi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"25f-+VS+ggdFa6yo37L4lMDtbgoc0mU\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 607,
    "path": "../public/_nuxt/D1uwaZdi.js"
  },
  "/_nuxt/D1nZFqX4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4c5-krxJ5TP4iKo20tlMvwIvohAlngU\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 1221,
    "path": "../public/_nuxt/D1nZFqX4.js"
  },
  "/_nuxt/D21WbHUc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7c4-bb0t/6677OoiWdLUbnRr6jV8aU0\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 1988,
    "path": "../public/_nuxt/D21WbHUc.js"
  },
  "/_nuxt/D4Twt5HX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1032-lImSfnxB6tgdlQ3vKRWnAgfPEwo\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 4146,
    "path": "../public/_nuxt/D4Twt5HX.js"
  },
  "/_nuxt/D5-RBEi9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"908-Lq97w/IvZ6zIougsR/Yg2YIANNs\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 2312,
    "path": "../public/_nuxt/D5-RBEi9.js"
  },
  "/_nuxt/D5RrtfaJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6c0-9t/MnxWRhrRvA3SzIaTOguvxb78\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 1728,
    "path": "../public/_nuxt/D5RrtfaJ.js"
  },
  "/_nuxt/D5i4G_c3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"281a-3MoaqV3dGJ0jAQPRXsW++XpOv+0\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 10266,
    "path": "../public/_nuxt/D5i4G_c3.js"
  },
  "/_nuxt/D6zCtBlX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ed4-g0gdSa9q+fjqfNYl+O+Vtec78x0\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 3796,
    "path": "../public/_nuxt/D6zCtBlX.js"
  },
  "/_nuxt/D766jUWL.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"fa3-Y7LbkiURhC688wCT/RdtmBkawHk\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 4003,
    "path": "../public/_nuxt/D766jUWL.js"
  },
  "/_nuxt/D7v4OCUq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"35a-Q0qJaIu8YojJ7RrxSeimcLR4s7g\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 858,
    "path": "../public/_nuxt/D7v4OCUq.js"
  },
  "/_nuxt/D8C6ybmB.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"20f7-fCTOzB3sMiQSQpTAjhYSRGdJnak\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 8439,
    "path": "../public/_nuxt/D8C6ybmB.js"
  },
  "/_nuxt/D8q0u7Ls.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5a1-vDw06fu8mp6ANvHvrBZZr33xKcg\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 1441,
    "path": "../public/_nuxt/D8q0u7Ls.js"
  },
  "/_nuxt/D9YgykKK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c11-e6c0scQUVJKHWZvEO1ZySlHk2eA\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 3089,
    "path": "../public/_nuxt/D9YgykKK.js"
  },
  "/_nuxt/D9_y89__.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"52d-S0O6CtmWGxHj6y+zVb10ObMFvD4\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 1325,
    "path": "../public/_nuxt/D9_y89__.js"
  },
  "/_nuxt/D9zISP8a.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"769-JV85rLXAL+MIlKShLoqJt2vKlWM\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 1897,
    "path": "../public/_nuxt/D9zISP8a.js"
  },
  "/_nuxt/DAnMkvgw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1825-O/fqAKAwZf2R7bNtNfkDm8VDHpY\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 6181,
    "path": "../public/_nuxt/DAnMkvgw.js"
  },
  "/_nuxt/DBlwoDP9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10de-R2R23PHmqMCGyMZR/BIpdQreiTE\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 4318,
    "path": "../public/_nuxt/DBlwoDP9.js"
  },
  "/_nuxt/DCgNmypJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a8d-OYJo8DZfUrvAwbBGStzz6hSQAw8\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 2701,
    "path": "../public/_nuxt/DCgNmypJ.js"
  },
  "/_nuxt/DDPH1Sn_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"75c-dacgEQVBdzY28U759dDdw9Sv8nc\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 1884,
    "path": "../public/_nuxt/DDPH1Sn_.js"
  },
  "/_nuxt/DDr_7au5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"328-LcZcApxU8E/7ERAdeYCLfaJgFt0\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 808,
    "path": "../public/_nuxt/DDr_7au5.js"
  },
  "/_nuxt/DDyyheoi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"423-rHoawnYgJ5anbR39y8nVY9ZNp8o\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 1059,
    "path": "../public/_nuxt/DDyyheoi.js"
  },
  "/_nuxt/DEMVHS7Z.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"16a8-f10aYuh2labz1N/Zu4f7bkA+hXU\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 5800,
    "path": "../public/_nuxt/DEMVHS7Z.js"
  },
  "/_nuxt/DH3IBihI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4ef-mRq8rCOqYrXTMYVk5StFJ1dAm6w\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 1263,
    "path": "../public/_nuxt/DH3IBihI.js"
  },
  "/_nuxt/DG8b5PEl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3089d-QNhRIvHx2Vta9BiXQNeEpktZoDc\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 198813,
    "path": "../public/_nuxt/DG8b5PEl.js"
  },
  "/_nuxt/DHBX0S-7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5b25-TMpZuqN11aUxUn+RZAtfgR3kPRo\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 23333,
    "path": "../public/_nuxt/DHBX0S-7.js"
  },
  "/_nuxt/DJf7guKI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"560-sXf1DqNkDlIdESqufpupQh7R60k\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 1376,
    "path": "../public/_nuxt/DJf7guKI.js"
  },
  "/_nuxt/DK7mnLC7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"9ed-QD60ohc27nQLQbGOzs3BY/yKQxY\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 2541,
    "path": "../public/_nuxt/DK7mnLC7.js"
  },
  "/_nuxt/DLUdC_xt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1593-hGWlnXNKxDxhKTS4THesIkQKy+0\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 5523,
    "path": "../public/_nuxt/DLUdC_xt.js"
  },
  "/_nuxt/DNhemmW1.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1864-AjtZVIJapFYMiyQFVxzfJKYY5+0\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 6244,
    "path": "../public/_nuxt/DNhemmW1.js"
  },
  "/_nuxt/DNjN9TwK.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"c41-icREGSuCTIIbws8F7+c10/DExnY\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 3137,
    "path": "../public/_nuxt/DNjN9TwK.js"
  },
  "/_nuxt/DObGFH5x.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2120-6ygLVuuQ0XGldS/y0oGckQdyGaQ\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 8480,
    "path": "../public/_nuxt/DObGFH5x.js"
  },
  "/_nuxt/DOdJEq8y.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"f00-AMBmjhnpytrCpsQugrn4aPX0lxk\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 3840,
    "path": "../public/_nuxt/DOdJEq8y.js"
  },
  "/_nuxt/DQCzPlfx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1075-kJN4P32A1nVsjdqGNwkrl0SrP6w\"",
    "mtime": "2026-12-26T06:40:29.091Z",
    "size": 4213,
    "path": "../public/_nuxt/DQCzPlfx.js"
  },
  "/_nuxt/DVOeIsfl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e74-XmqpV98lIf9SwD99t7Yj5m7V0mg\"",
    "mtime": "2026-12-26T06:40:29.092Z",
    "size": 3700,
    "path": "../public/_nuxt/DVOeIsfl.js"
  },
  "/_nuxt/DWupUpx2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1147-Rg6dJw4YBLSzaDg56g7u/4NB3rE\"",
    "mtime": "2026-12-26T06:40:29.092Z",
    "size": 4423,
    "path": "../public/_nuxt/DWupUpx2.js"
  },
  "/_nuxt/DX1xUkXw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"34c-gbAU94GLTx0+4X8zgJZEWZiK/ns\"",
    "mtime": "2026-12-26T06:40:29.092Z",
    "size": 844,
    "path": "../public/_nuxt/DX1xUkXw.js"
  },
  "/_nuxt/DYRj1_2s.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"13b2-I9V3cQIFq+tDAO4+LfRLsNM/vVM\"",
    "mtime": "2026-12-26T06:40:29.092Z",
    "size": 5042,
    "path": "../public/_nuxt/DYRj1_2s.js"
  },
  "/_nuxt/DaKMfrw8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"218-Oab3hA7cqTvrcXEGUu6xSfO/7js\"",
    "mtime": "2026-12-26T06:40:29.092Z",
    "size": 536,
    "path": "../public/_nuxt/DaKMfrw8.js"
  },
  "/_nuxt/Db6jE3NU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"680-tjAsjRNjucHkmeKo3OUukuU+MDU\"",
    "mtime": "2026-12-26T06:40:29.092Z",
    "size": 1664,
    "path": "../public/_nuxt/Db6jE3NU.js"
  },
  "/_nuxt/De8rZOAY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"670-kSKbJ1xNumVpo+omO0hdGFdlHAs\"",
    "mtime": "2026-12-26T06:40:29.092Z",
    "size": 1648,
    "path": "../public/_nuxt/De8rZOAY.js"
  },
  "/_nuxt/Df2n5rK0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"765-G0P2rsDfpKBfMmgJhTfhUuTemdc\"",
    "mtime": "2026-12-26T06:40:29.092Z",
    "size": 1893,
    "path": "../public/_nuxt/Df2n5rK0.js"
  },
  "/_nuxt/DiZDgC1S.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"70e-JHX1KQQlQMEMcbdttNiSFf2z228\"",
    "mtime": "2026-12-26T06:40:29.092Z",
    "size": 1806,
    "path": "../public/_nuxt/DiZDgC1S.js"
  },
  "/_nuxt/DgMArACp.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1f77-P5fsUWkVzdQVXTK4qdnk3ueQik4\"",
    "mtime": "2026-12-26T06:40:29.092Z",
    "size": 8055,
    "path": "../public/_nuxt/DgMArACp.js"
  },
  "/_nuxt/DiaXwI6X.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2f36-Ad5HYDVQDlrPA2SLG0SeAqFmf1M\"",
    "mtime": "2026-12-26T06:40:29.092Z",
    "size": 12086,
    "path": "../public/_nuxt/DiaXwI6X.js"
  },
  "/_nuxt/DkGV8Yp9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3258-cY2SWBdAsWKizfiQ6GypChXmyy4\"",
    "mtime": "2026-12-26T06:40:29.092Z",
    "size": 12888,
    "path": "../public/_nuxt/DkGV8Yp9.js"
  },
  "/_nuxt/DknMQbmq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e41-gXxYpXCRX8SpZbfsxHs65yMD7c8\"",
    "mtime": "2026-12-26T06:40:29.092Z",
    "size": 3649,
    "path": "../public/_nuxt/DknMQbmq.js"
  },
  "/_nuxt/Dlp-kVnX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"27b-OwI1p6/nF4zZkoRrolU0ULGUSO4\"",
    "mtime": "2026-12-26T06:40:29.097Z",
    "size": 635,
    "path": "../public/_nuxt/Dlp-kVnX.js"
  },
  "/_nuxt/Dm6qvXbw.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"10ff-Q3unrhFa/i07S8ivjDOHXZcCf1g\"",
    "mtime": "2026-12-26T06:40:29.097Z",
    "size": 4351,
    "path": "../public/_nuxt/Dm6qvXbw.js"
  },
  "/_nuxt/Dm7PUlF0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"132e-xk4/AEehmUWp4uA47RWXAVxrut0\"",
    "mtime": "2026-12-26T06:40:29.100Z",
    "size": 4910,
    "path": "../public/_nuxt/Dm7PUlF0.js"
  },
  "/_nuxt/DnkrdHi0.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2d5-zdRcMj2tWlQnic90Byhd3jkpyXk\"",
    "mtime": "2026-12-26T06:40:29.100Z",
    "size": 725,
    "path": "../public/_nuxt/DnkrdHi0.js"
  },
  "/_nuxt/DpKgf51d.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"192c-veeypg0hysPPRt5w9MhMv8VsHWw\"",
    "mtime": "2026-12-26T06:40:29.100Z",
    "size": 6444,
    "path": "../public/_nuxt/DpKgf51d.js"
  },
  "/_nuxt/DpMkE0MX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1361-1vmzktthR+nwqa4oa/43/RZOzOU\"",
    "mtime": "2026-12-26T06:40:29.100Z",
    "size": 4961,
    "path": "../public/_nuxt/DpMkE0MX.js"
  },
  "/_nuxt/DpOpKPcD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"87a-B+6GZqA7IVCAmWV3PvIChRSobY4\"",
    "mtime": "2026-12-26T06:40:29.100Z",
    "size": 2170,
    "path": "../public/_nuxt/DpOpKPcD.js"
  },
  "/_nuxt/Dqbid0Cb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6dd-ahMt13y3Dw5pTQ1wRAPzJW9pbSQ\"",
    "mtime": "2026-12-26T06:40:29.100Z",
    "size": 1757,
    "path": "../public/_nuxt/Dqbid0Cb.js"
  },
  "/_nuxt/DrhxXv_T.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"255c-TWPB9MNULpCs8i6t2CzZ96I1XIs\"",
    "mtime": "2026-12-26T06:40:29.100Z",
    "size": 9564,
    "path": "../public/_nuxt/DrhxXv_T.js"
  },
  "/_nuxt/DsTjEJ1q.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6c8-AaCfA4OQxtOoAXm0iyN0u5QIkqI\"",
    "mtime": "2026-12-26T06:40:29.100Z",
    "size": 1736,
    "path": "../public/_nuxt/DsTjEJ1q.js"
  },
  "/_nuxt/DsuY9BK7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1a80-c4sJLtphucnCZSBTgItwDb/VI7E\"",
    "mtime": "2026-12-26T06:40:29.100Z",
    "size": 6784,
    "path": "../public/_nuxt/DsuY9BK7.js"
  },
  "/_nuxt/DttQuJF2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"97b-geZ4HzqlVDFo7HR3AvR3lTy0oi8\"",
    "mtime": "2026-12-26T06:40:29.100Z",
    "size": 2427,
    "path": "../public/_nuxt/DttQuJF2.js"
  },
  "/_nuxt/Dut33Lli.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"39b-PTmSjHZ8RoTj6GonhD/++GCmcDc\"",
    "mtime": "2026-12-26T06:40:29.100Z",
    "size": 923,
    "path": "../public/_nuxt/Dut33Lli.js"
  },
  "/_nuxt/Dw59g1NN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"814-PIYAaXbtaNf8MMavUqiOn2h/ONo\"",
    "mtime": "2026-12-26T06:40:29.100Z",
    "size": 2068,
    "path": "../public/_nuxt/Dw59g1NN.js"
  },
  "/_nuxt/DwrKTYWr.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1305-Ut73NcyZWkR1RBDelqs8NwXKIc4\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 4869,
    "path": "../public/_nuxt/DwrKTYWr.js"
  },
  "/_nuxt/Dx_HTkr2.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2854-3jfCCDOkxUQh+mu384oaYLHBw3c\"",
    "mtime": "2026-12-26T06:40:29.100Z",
    "size": 10324,
    "path": "../public/_nuxt/Dx_HTkr2.js"
  },
  "/_nuxt/Ek-dN0vU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1e80-ZhhkWZzLBz72K5x2Pxqp6EkeEsk\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 7808,
    "path": "../public/_nuxt/Ek-dN0vU.js"
  },
  "/_nuxt/GXLY5Zkf.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1225-Qv5fPQ2JpOpHXRX32XhQ9aUA/+E\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 4645,
    "path": "../public/_nuxt/GXLY5Zkf.js"
  },
  "/_nuxt/Gw8TjMTM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"18c9-Iy1QdeKGB0u1QkpUTI4PGWAtpfk\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 6345,
    "path": "../public/_nuxt/Gw8TjMTM.js"
  },
  "/_nuxt/I6bIOFkH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"72d-/n9FKUN2zJTbmDJ6HcPuXThBmIE\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 1837,
    "path": "../public/_nuxt/I6bIOFkH.js"
  },
  "/_nuxt/JYyLIGXj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"615-eSy1iCFHtcSSYtcW4Q6jGcjMJyo\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 1557,
    "path": "../public/_nuxt/JYyLIGXj.js"
  },
  "/_nuxt/KZzIXncd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"133a-JEgu2XlXeXaV7P0jjXuxiqevVYc\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 4922,
    "path": "../public/_nuxt/KZzIXncd.js"
  },
  "/_nuxt/LoS-UP2s.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"25e8-2tk+WoKdGcjlDDBw5p17CK0D3Hg\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 9704,
    "path": "../public/_nuxt/LoS-UP2s.js"
  },
  "/_nuxt/KvjTKBUR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"fa1-O0L2MgLR33c1clDap+Irf8KNty4\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 4001,
    "path": "../public/_nuxt/KvjTKBUR.js"
  },
  "/_nuxt/MzNkUsHi.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"817-mnbvWoO6s2uLK/9dXHolHY8wPXU\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 2071,
    "path": "../public/_nuxt/MzNkUsHi.js"
  },
  "/_nuxt/O1JHE65z.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2f75-T5DNiCHZQQhZ+nAdmvao6iQZrkU\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 12149,
    "path": "../public/_nuxt/O1JHE65z.js"
  },
  "/_nuxt/OmOXCgyc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"e8b-y5IW1dW3jxFguYZzk9rxNS0kUT0\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 3723,
    "path": "../public/_nuxt/OmOXCgyc.js"
  },
  "/_nuxt/O_UpI2uY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"cf6-YEg2dff4OC4zb+TFXEJUjCjH95s\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 3318,
    "path": "../public/_nuxt/O_UpI2uY.js"
  },
  "/_nuxt/RZC7Fmyq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"eff-QoPKViDolci/dH5FWqbfut2aC88\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 3839,
    "path": "../public/_nuxt/RZC7Fmyq.js"
  },
  "/_nuxt/Rdn_aNSQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b2b-dWqxhI+uwE3z8B1LG+z0GwSLKVg\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 2859,
    "path": "../public/_nuxt/Rdn_aNSQ.js"
  },
  "/_nuxt/Rzn1HeYS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"3a8-5LWfXjoObeNmjCq50lnqwaQktxY\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 936,
    "path": "../public/_nuxt/Rzn1HeYS.js"
  },
  "/_nuxt/S5HOxxEd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1139-mYl/2aWdA2zkbLoB8y1BRFvmyRg\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 4409,
    "path": "../public/_nuxt/S5HOxxEd.js"
  },
  "/_nuxt/Shell.CneLrWZy.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"17a-MCa6u94y3SihC71ehYW57d/lFTY\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 378,
    "path": "../public/_nuxt/Shell.CneLrWZy.css"
  },
  "/_nuxt/Table.sdzyoMXz.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"280-P6okjzvjkXVAujXXdDLsNpirAq4\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 640,
    "path": "../public/_nuxt/Table.sdzyoMXz.css"
  },
  "/_nuxt/TextEditor.DHaR_end.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a8-CWldVo20+OhxHQdBO1beMVJeN7c\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 168,
    "path": "../public/_nuxt/TextEditor.DHaR_end.css"
  },
  "/_nuxt/Ug0FcBdD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"6a1-2rdHgy+aXbH2TMKGshFaCi0URIY\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 1697,
    "path": "../public/_nuxt/Ug0FcBdD.js"
  },
  "/_nuxt/Vb6j3ffd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"48b-twdjuaVKJBaQ5F7G0zeGoi/ABoM\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 1163,
    "path": "../public/_nuxt/Vb6j3ffd.js"
  },
  "/_nuxt/WWaPc1q5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"df3-nfWoEqkju5XsA5qn/tOE9+Pkr6o\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 3571,
    "path": "../public/_nuxt/WWaPc1q5.js"
  },
  "/_nuxt/Wz0ddEvM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1e2-7ftOQ/1lB1KBp/txXhSljYj+AlM\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 482,
    "path": "../public/_nuxt/Wz0ddEvM.js"
  },
  "/_nuxt/XttYS6XH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"58c-CVPl6VRuT1JeQ5b+HwvJeNMNLhg\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 1420,
    "path": "../public/_nuxt/XttYS6XH.js"
  },
  "/_nuxt/Yg05F0Ho.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"7a6-JH7xZWVKaPXrh55zwsQN6N1nJok\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 1958,
    "path": "../public/_nuxt/Yg05F0Ho.js"
  },
  "/_nuxt/_Xc8Sb-D.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"16e0-z74cdVMH7GqL3vrsgUFvE7NUsw4\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 5856,
    "path": "../public/_nuxt/_Xc8Sb-D.js"
  },
  "/_nuxt/_regId_.DAwJHMK3.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"d5-Z4iuHT+i7+aKGBCb6kMLcpov9h4\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 213,
    "path": "../public/_nuxt/_regId_.DAwJHMK3.css"
  },
  "/_nuxt/_id_.BjzoDYU5.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"112-ibWxFXbtD3YDuJk16KiD/3sX/zg\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 274,
    "path": "../public/_nuxt/_id_.BjzoDYU5.css"
  },
  "/_nuxt/aqRampbk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"277-zrsILhvgU6rXgZSswZgMIRM43VY\"",
    "mtime": "2026-12-26T06:40:29.101Z",
    "size": 631,
    "path": "../public/_nuxt/aqRampbk.js"
  },
  "/_nuxt/b8842PHV.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5759-fneRYzhfcujk9Lk6f0mNrqZ27t4\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 22361,
    "path": "../public/_nuxt/b8842PHV.js"
  },
  "/_nuxt/certificates.CLd7tNJ9.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"5c6-xhMVsZ3GsE1pfXK6RIod4nd52OA\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 1478,
    "path": "../public/_nuxt/certificates.CLd7tNJ9.css"
  },
  "/_nuxt/dNIWURYo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1332-Zuon1Gg8msxzFl+lM5icXiwUNUs\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 4914,
    "path": "../public/_nuxt/dNIWURYo.js"
  },
  "/_nuxt/dUHZLl32.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"134-uP0zwSkvr32d93Q8fuhc28aXlOU\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 308,
    "path": "../public/_nuxt/dUHZLl32.js"
  },
  "/_nuxt/eF0EoO3N.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"73d-cshv8hpK1hB/G7vWq6UrM2Rfwas\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 1853,
    "path": "../public/_nuxt/eF0EoO3N.js"
  },
  "/_nuxt/error-500.CmR4p1fc.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"79f-oUFNPOuVEcj5aJV0yQGGzo21VAE\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 1951,
    "path": "../public/_nuxt/error-500.CmR4p1fc.css"
  },
  "/_nuxt/error-404.DpKY_dMl.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"a8d-ikaaK5LbtZuaZygnIu5mAjYDRiQ\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 2701,
    "path": "../public/_nuxt/error-404.DpKY_dMl.css"
  },
  "/_nuxt/entry.DsEKBp3X.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"44698-I6QsBah6w2OwQkBCOaNPnGcIxos\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 280216,
    "path": "../public/_nuxt/entry.DsEKBp3X.css"
  },
  "/_nuxt/ex5r-cI9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4ee-m8Ox1a+5t+iP/7x2pwg/wv7b47k\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 1262,
    "path": "../public/_nuxt/ex5r-cI9.js"
  },
  "/_nuxt/fSkzY4jo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1d8-e5R65huunSLZq7TAs9WeYb0ZWMM\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 472,
    "path": "../public/_nuxt/fSkzY4jo.js"
  },
  "/_nuxt/fkaqUC21.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"422-caJzU98OxRd9hd6rNKkcaMlor1A\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 1058,
    "path": "../public/_nuxt/fkaqUC21.js"
  },
  "/_nuxt/hCDx23e4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"24db-BtEL+knlTKkp9WSMZyxrR4l48Tg\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 9435,
    "path": "../public/_nuxt/hCDx23e4.js"
  },
  "/_nuxt/home.Bjz37CNe.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"268-OnTGHGVxsyEWVG3ubPYJ8VCunCg\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 616,
    "path": "../public/_nuxt/home.Bjz37CNe.css"
  },
  "/_nuxt/i1AMa4a7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a86-lvU6oW/BP+t6d4Tz8nLTW7v11lo\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 2694,
    "path": "../public/_nuxt/i1AMa4a7.js"
  },
  "/_nuxt/ipyDHiYt.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5a-Rg24DqzVibYX944iXEXj9PP7LN4\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 90,
    "path": "../public/_nuxt/ipyDHiYt.js"
  },
  "/_nuxt/jYUlgfda.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1eb4-CCuynodUHsVbQ9KhzwtilmKij9w\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 7860,
    "path": "../public/_nuxt/jYUlgfda.js"
  },
  "/_nuxt/l3sobaiX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1337-Dt3kJAwoR/OkaaIQeDjsWeeDGHs\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 4919,
    "path": "../public/_nuxt/l3sobaiX.js"
  },
  "/_nuxt/l9zSknxy.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"343e-zT3HTOZXGEjYCUyGn1ddCbpMDfg\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 13374,
    "path": "../public/_nuxt/l9zSknxy.js"
  },
  "/_nuxt/lVdidJe4.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4158-KchScBQKNZuyBRQl8NmuBPAfidU\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 16728,
    "path": "../public/_nuxt/lVdidJe4.js"
  },
  "/_nuxt/lXA1DKSF.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"559-PzobBsi5CnGnJe08211NOkIoEJQ\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 1369,
    "path": "../public/_nuxt/lXA1DKSF.js"
  },
  "/_nuxt/mD8uLl4u.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"500-6P73QTLMwsqntuNih6U3dhKeq2o\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 1280,
    "path": "../public/_nuxt/mD8uLl4u.js"
  },
  "/_nuxt/pages.C6RS8eGF.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"13e-lvOhB5weF6NOSnXhYNR7es/sJhg\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 318,
    "path": "../public/_nuxt/pages.C6RS8eGF.css"
  },
  "/_nuxt/q-uKY9wC.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"fee-axwxGfZOJtLtI8Vnj0DJiaNfVYQ\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 4078,
    "path": "../public/_nuxt/q-uKY9wC.js"
  },
  "/_nuxt/qAIe8c5t.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"323-X5+AlUkbWnPtqhBk3TpJRt/Phg0\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 803,
    "path": "../public/_nuxt/qAIe8c5t.js"
  },
  "/_nuxt/qXqs3PCQ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a65-9HRQjxmQzh/H90PMGXI6fwVXgiI\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 2661,
    "path": "../public/_nuxt/qXqs3PCQ.js"
  },
  "/_nuxt/v_swTQd-.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1492-VJVSFTTv94Rv7N3yd7miNh78fhE\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 5266,
    "path": "../public/_nuxt/v_swTQd-.js"
  },
  "/_nuxt/xX2sPx-h.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a98-E2Tw1oJL3Sesl3aott5lwaYLQwc\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 2712,
    "path": "../public/_nuxt/xX2sPx-h.js"
  },
  "/_nuxt/yq2INEAa.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"1b22-BWjH6HjeVEkmdB/aw1a8sag6p2Q\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 6946,
    "path": "../public/_nuxt/yq2INEAa.js"
  },
  "/_nuxt/zsFVh9hM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5db-dDKrNNyeDIxYMVPrKOXX3bWq2OQ\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 1499,
    "path": "../public/_nuxt/zsFVh9hM.js"
  },
  "/_nuxt/builds/latest.json": {
    "type": "application/json",
    "etag": "\"47-ml4WRetH8fNgxtzw6SPdbEHOzpg\"",
    "mtime": "2026-12-26T06:40:29.014Z",
    "size": 71,
    "path": "../public/_nuxt/builds/latest.json"
  },
  "/_nuxt/pxf44889.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"56ca8-zsWG9sZ7zcg2YXxCDpC4+UC8e/E\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 355496,
    "path": "../public/_nuxt/pxf44889.js"
  },
  "/_nuxt/builds/meta/66604d11-7998-4271-9941-721454f57760.json": {
    "type": "application/json",
    "etag": "\"58-kBGn+++aI69N/ncCR64tKPmvvZg\"",
    "mtime": "2026-12-26T06:40:29.006Z",
    "size": 88,
    "path": "../public/_nuxt/builds/meta/66604d11-7998-4271-9941-721454f57760.json"
  },
  "/_nuxt/y51OpoIe.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"b3342-CWx24U3pMZdOqRUuxkM42papMfs\"",
    "mtime": "2026-12-26T06:40:29.102Z",
    "size": 734018,
    "path": "../public/_nuxt/y51OpoIe.js"
  }
};

const _DRIVE_LETTER_START_RE = /^[A-Za-z]:\//;
function normalizeWindowsPath(input = "") {
  if (!input) {
    return input;
  }
  return input.replace(/\\/g, "/").replace(_DRIVE_LETTER_START_RE, (r) => r.toUpperCase());
}
const _IS_ABSOLUTE_RE = /^[/\\](?![/\\])|^[/\\]{2}(?!\.)|^[A-Za-z]:[/\\]/;
const _DRIVE_LETTER_RE = /^[A-Za-z]:$/;
const _ROOT_FOLDER_RE = /^\/([A-Za-z]:)?$/;
function cwd() {
  if (typeof process !== "undefined" && typeof process.cwd === "function") {
    return process.cwd().replace(/\\/g, "/");
  }
  return "/";
}
const resolve = function(...arguments_) {
  arguments_ = arguments_.map((argument) => normalizeWindowsPath(argument));
  let resolvedPath = "";
  let resolvedAbsolute = false;
  for (let index = arguments_.length - 1; index >= -1 && !resolvedAbsolute; index--) {
    const path = index >= 0 ? arguments_[index] : cwd();
    if (!path || path.length === 0) {
      continue;
    }
    resolvedPath = `${path}/${resolvedPath}`;
    resolvedAbsolute = isAbsolute(path);
  }
  resolvedPath = normalizeString(resolvedPath, !resolvedAbsolute);
  if (resolvedAbsolute && !isAbsolute(resolvedPath)) {
    return `/${resolvedPath}`;
  }
  return resolvedPath.length > 0 ? resolvedPath : ".";
};
function normalizeString(path, allowAboveRoot) {
  let res = "";
  let lastSegmentLength = 0;
  let lastSlash = -1;
  let dots = 0;
  let char = null;
  for (let index = 0; index <= path.length; ++index) {
    if (index < path.length) {
      char = path[index];
    } else if (char === "/") {
      break;
    } else {
      char = "/";
    }
    if (char === "/") {
      if (lastSlash === index - 1 || dots === 1) ; else if (dots === 2) {
        if (res.length < 2 || lastSegmentLength !== 2 || res[res.length - 1] !== "." || res[res.length - 2] !== ".") {
          if (res.length > 2) {
            const lastSlashIndex = res.lastIndexOf("/");
            if (lastSlashIndex === -1) {
              res = "";
              lastSegmentLength = 0;
            } else {
              res = res.slice(0, lastSlashIndex);
              lastSegmentLength = res.length - 1 - res.lastIndexOf("/");
            }
            lastSlash = index;
            dots = 0;
            continue;
          } else if (res.length > 0) {
            res = "";
            lastSegmentLength = 0;
            lastSlash = index;
            dots = 0;
            continue;
          }
        }
        if (allowAboveRoot) {
          res += res.length > 0 ? "/.." : "..";
          lastSegmentLength = 2;
        }
      } else {
        if (res.length > 0) {
          res += `/${path.slice(lastSlash + 1, index)}`;
        } else {
          res = path.slice(lastSlash + 1, index);
        }
        lastSegmentLength = index - lastSlash - 1;
      }
      lastSlash = index;
      dots = 0;
    } else if (char === "." && dots !== -1) {
      ++dots;
    } else {
      dots = -1;
    }
  }
  return res;
}
const isAbsolute = function(p) {
  return _IS_ABSOLUTE_RE.test(p);
};
const relative = function(from, to) {
  const _from = resolve(from).replace(_ROOT_FOLDER_RE, "$1").split("/");
  const _to = resolve(to).replace(_ROOT_FOLDER_RE, "$1").split("/");
  if (_to[0][1] === ":" && _from[0][1] === ":" && _from[0] !== _to[0]) {
    return _to.join("/");
  }
  const _fromCopy = [..._from];
  for (const segment of _fromCopy) {
    if (_to[0] !== segment) {
      break;
    }
    _from.shift();
    _to.shift();
  }
  return [..._from.map(() => ".."), ..._to].join("/");
};
const dirname = function(p) {
  const segments = normalizeWindowsPath(p).replace(/\/$/, "").split("/").slice(0, -1);
  if (segments.length === 1 && _DRIVE_LETTER_RE.test(segments[0])) {
    segments[0] += "/";
  }
  return segments.join("/") || (isAbsolute(p) ? "/" : ".");
};

function readAsset (id) {
  const serverDir = dirname(fileURLToPath(globalThis._importMeta_.url));
  // Public dirs might be pruned after the build (uploaded to a CDN, sourcemaps
  // stripped), so a manifest entry with no file behind it reads as absent, not broken.
  return promises.readFile(resolve(serverDir, assets[id].path)).catch((error) => {
    if (error?.code !== 'ENOENT') { throw error }
  })
}

const publicAssetBases = {"/_nuxt/builds/meta/":{"maxAge":31536000},"/_nuxt/builds/":{"maxAge":1},"/_nuxt/":{"maxAge":31536000}};

function isPublicAssetURL(id = '') {
  if (assets[id]) {
    return true
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) { return true }
  }
  return false
}

function getAsset (id) {
  return assets[id]
}

const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = { gzip: ".gz", br: ".br" };
const _oDG5ja = eventHandler((event) => {
  if (event.method && !METHODS.has(event.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(parseURL(event.path).pathname))
  );
  let asset;
  const encodingHeader = String(
    getRequestHeader(event, "accept-encoding") || ""
  );
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      removeResponseHeader(event, "Cache-Control");
      throw createError$1({ statusCode: 404 });
    }
    return;
  }
  if (asset.encoding !== void 0) {
    appendResponseHeader(event, "Vary", "Accept-Encoding");
  }
  const ifNotMatch = getRequestHeader(event, "if-none-match") === asset.etag;
  if (ifNotMatch) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  const ifModifiedSinceH = getRequestHeader(event, "if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  if (asset.type && !getResponseHeader(event, "Content-Type")) {
    setResponseHeader(event, "Content-Type", asset.type);
  }
  if (asset.etag && !getResponseHeader(event, "ETag")) {
    setResponseHeader(event, "ETag", asset.etag);
  }
  if (asset.mtime && !getResponseHeader(event, "Last-Modified")) {
    setResponseHeader(event, "Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !getResponseHeader(event, "Content-Encoding")) {
    setResponseHeader(event, "Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !getResponseHeader(event, "Content-Length")) {
    setResponseHeader(event, "Content-Length", asset.size);
  }
  const data = readAsset(id);
  return typeof data?.then === "function" ? data.then(
    (resolved) => assertAssetData(event, resolved)
  ) : assertAssetData(event, data);
});
function assertAssetData(event, data) {
  if (data === null || data === void 0) {
    removeResponseHeader(event, "Cache-Control");
    throw createError$1({ statusCode: 404 });
  }
  return data;
}

const _SxA8c9 = defineEventHandler(() => {});

const _lazy_Jj54Bs = () => import('../routes/renderer.mjs').then(function (n) { return n.r; });

const handlers = [
  { route: '', handler: _oDG5ja, lazy: false, middleware: true, method: undefined },
  { route: '/__nuxt_error', handler: _lazy_Jj54Bs, lazy: true, middleware: false, method: undefined },
  { route: '/__nuxt_island/**', handler: _SxA8c9, lazy: false, middleware: false, method: undefined },
  { route: '/**', handler: _lazy_Jj54Bs, lazy: true, middleware: false, method: undefined }
];

function createNitroApp() {
  const config = useRuntimeConfig();
  const hooks = createHooks();
  const captureError = (error, context = {}) => {
    const promise = hooks.callHookParallel("error", error, context).catch((error_) => {
      console.error("Error while capturing another error", error_);
    });
    if (context.event && isEvent(context.event)) {
      const errors = context.event.context.nitro?.errors;
      if (errors) {
        errors.push({ error, context });
      }
      if (context.event.waitUntil) {
        context.event.waitUntil(promise);
      }
    }
  };
  const h3App = createApp({
    debug: destr(false),
    onError: (error, event) => {
      captureError(error, { event, tags: ["request"] });
      return errorHandler(error, event);
    },
    onRequest: async (event) => {
      event.context.nitro = event.context.nitro || { errors: [] };
      const fetchContext = event.node.req?.__unenv__;
      if (fetchContext?._platform) {
        event.context = {
          _platform: fetchContext?._platform,
          // #3335
          ...fetchContext._platform,
          ...event.context
        };
      }
      if (!event.context.waitUntil && fetchContext?.waitUntil) {
        event.context.waitUntil = fetchContext.waitUntil;
      }
      event.fetch = (req, init) => fetchWithEvent(event, req, init, { fetch: localFetch });
      event.$fetch = (req, init) => fetchWithEvent(event, req, init, {
        fetch: $fetch
      });
      event.waitUntil = (promise) => {
        if (!event.context.nitro._waitUntilPromises) {
          event.context.nitro._waitUntilPromises = [];
        }
        event.context.nitro._waitUntilPromises.push(promise);
        if (event.context.waitUntil) {
          event.context.waitUntil(promise);
        }
      };
      event.captureError = (error, context) => {
        captureError(error, { event, ...context });
      };
      await nitroApp$1.hooks.callHook("request", event).catch((error) => {
        captureError(error, { event, tags: ["request"] });
      });
    },
    onBeforeResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("beforeResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    },
    onAfterResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("afterResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    }
  });
  const router = createRouter({
    preemptive: true
  });
  const nodeHandler = toNodeListener(h3App);
  const localCall = (aRequest) => b(
    nodeHandler,
    aRequest
  );
  const localFetch = (input, init) => {
    if (!input.toString().startsWith("/")) {
      return globalThis.fetch(input, init);
    }
    return C(
      nodeHandler,
      input,
      init
    ).then((response) => normalizeFetchResponse(response));
  };
  const $fetch = createFetch({
    fetch: localFetch,
    Headers: Headers$1,
    defaults: { baseURL: config.app.baseURL }
  });
  globalThis.$fetch = $fetch;
  h3App.use(createRouteRulesHandler({ localFetch }));
  const hasCacheRules = Object.values(config.nitro.routeRules || {}).some(
    (rule) => rule.cache
  );
  for (const h of handlers) {
    let handler = h.lazy ? lazyEventHandler(h.handler) : h.handler;
    if (h.middleware || !h.route) {
      const middlewareBase = (config.app.baseURL + (h.route || "/")).replace(
        /\/+/g,
        "/"
      );
      h3App.use(middlewareBase, handler);
    } else {
      if (hasCacheRules) {
        handler = withRouteRulesCache(handler);
      }
      router.use(h.route, handler, h.method);
    }
  }
  h3App.use(config.app.baseURL, router.handler);
  const app = {
    hooks,
    h3App,
    router,
    localCall,
    localFetch,
    captureError
  };
  return app;
}
function withRouteRulesCache(handler) {
  const cachedHandlers = /* @__PURE__ */ new Map();
  const _handler = eventHandler((event) => {
    const cacheRule = getRouteCacheRule(event);
    if (!cacheRule) {
      return handler(event);
    }
    const key = JSON.stringify(cacheRule);
    let cachedHandler = cachedHandlers.get(key);
    if (!cachedHandler) {
      cachedHandler = cachedEventHandler(handler, {
        group: "nitro/routes",
        ...cacheRule
      });
      cachedHandlers.set(key, cachedHandler);
    }
    return cachedHandler(event);
  });
  if (handler.__resolve__) {
    _handler.__resolve__ = handler.__resolve__;
  }
  if (handler.__websocket__) {
    _handler.__websocket__ = handler.__websocket__;
  }
  return _handler;
}
function runNitroPlugins(nitroApp2) {
  for (const plugin of plugins) {
    try {
      plugin(nitroApp2);
    } catch (error) {
      nitroApp2.captureError(error, { tags: ["plugin"] });
      throw error;
    }
  }
}
const nitroApp$1 = createNitroApp();
function useNitroApp() {
  return nitroApp$1;
}
runNitroPlugins(nitroApp$1);

function defineRenderHandler(render) {
  const runtimeConfig = useRuntimeConfig();
  return eventHandler(async (event) => {
    const nitroApp = useNitroApp();
    const ctx = { event, render, response: void 0 };
    await nitroApp.hooks.callHook("render:before", ctx);
    if (!ctx.response) {
      if (event.path === `${runtimeConfig.app.baseURL}favicon.ico`) {
        setResponseHeader(event, "Content-Type", "image/x-icon");
        return send(
          event,
          "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
        );
      }
      ctx.response = await ctx.render(event);
      if (!ctx.response) {
        const _currentStatus = getResponseStatus(event);
        setResponseStatus(event, _currentStatus === 200 ? 500 : _currentStatus);
        return send(
          event,
          "No response returned from render handler: " + event.path
        );
      }
    }
    await nitroApp.hooks.callHook("render:response", ctx.response, ctx);
    if (ctx.response.headers) {
      setResponseHeaders(event, ctx.response.headers);
    }
    if (ctx.response.statusCode || ctx.response.statusMessage) {
      setResponseStatus(
        event,
        ctx.response.statusCode,
        ctx.response.statusMessage
      );
    }
    return ctx.response.body;
  });
}

const COOKIE_MAX_AGE_LIMIT = 3456e4;
function endIndex(str, min, len) {
	const index = str.indexOf(";", min);
	return index === -1 ? len : index;
}
function eqIndex(str, min, max) {
	const index = str.indexOf("=", min);
	return index < max ? index : -1;
}
function valueSlice(str, min, max) {
	if (min === max) return "";
	let start = min;
	let end = max;
	do {
		const code = str.charCodeAt(start);
		if (code !== 32 && code !== 9) break;
	} while (++start < end);
	while (end > start) {
		const code = str.charCodeAt(end - 1);
		if (code !== 32 && code !== 9) break;
		end--;
	}
	return str.slice(start, end);
}
const NullObject = /* @__PURE__ */ (() => {
	const C = function() {};
	C.prototype = Object.create(null);
	return C;
})();
function parse(str, options) {
	const obj = new NullObject();
	const len = str.length;
	if (len < 2) return obj;
	const dec = options?.decode || decode;
	const allowMultiple = options?.allowMultiple || false;
	let index = 0;
	do {
		const eqIdx = eqIndex(str, index, len);
		if (eqIdx === -1) break;
		const endIdx = endIndex(str, index, len);
		if (eqIdx > endIdx) {
			index = str.lastIndexOf(";", eqIdx - 1) + 1;
			continue;
		}
		const key = valueSlice(str, index, eqIdx);
		if (options?.filter && !options.filter(key)) {
			index = endIdx + 1;
			continue;
		}
		const val = dec(valueSlice(str, eqIdx + 1, endIdx));
		if (allowMultiple) {
			const existing = obj[key];
			if (existing === void 0) obj[key] = val;
			else if (Array.isArray(existing)) existing.push(val);
			else obj[key] = [existing, val];
		} else if (obj[key] === void 0) obj[key] = val;
		index = endIdx + 1;
	} while (index < len);
	return obj;
}
function decode(str) {
	if (!str.includes("%")) return str;
	try {
		return decodeURIComponent(str);
	} catch {
		return str;
	}
}
const cookieNameRegExp = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/;
const cookieValueRegExp = /^[\u0021-\u003A\u003C-\u007E]*$/;
const domainValueRegExp = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i;
const pathValueRegExp = /^[\u0020-\u003A\u003C-\u007E]*$/;
const __toString = Object.prototype.toString;
function serialize(_a0, _a1, _a2) {
	const options = _a2;
	const stringify = options?.stringify || JSON.stringify;
	const cookie = {
		..._a2,
		name: _a0,
		value: _a1 == void 0 ? "" : typeof _a1 === "string" ? _a1 : stringify(_a1)
	};
	const enc = options?.encode || encodeURIComponent;
	if (!cookieNameRegExp.test(cookie.name)) throw new TypeError(`argument name is invalid: ${cookie.name}`);
	const value = cookie.value ? enc(cookie.value) : "";
	if (!cookieValueRegExp.test(value)) throw new TypeError(`argument val is invalid: ${cookie.value}`);
	if (!cookie.secure) {
		if (cookie.partitioned) throw new TypeError(`Partitioned cookies must have the Secure attribute`);
		if (cookie.sameSite && String(cookie.sameSite).toLowerCase() === "none") throw new TypeError(`SameSite=None cookies must have the Secure attribute`);
		if (cookie.name.length > 9 && cookie.name.charCodeAt(0) === 95 && cookie.name.charCodeAt(1) === 95) {
			const nameLower = cookie.name.toLowerCase();
			if (nameLower.startsWith("__secure-") || nameLower.startsWith("__host-")) throw new TypeError(`${cookie.name} cookies must have the Secure attribute`);
		}
	}
	if (cookie.name.length > 7 && cookie.name.charCodeAt(0) === 95 && cookie.name.charCodeAt(1) === 95 && cookie.name.toLowerCase().startsWith("__host-")) {
		if (cookie.path !== "/") throw new TypeError(`__Host- cookies must have Path=/`);
		if (cookie.domain) throw new TypeError(`__Host- cookies must not have a Domain attribute`);
	}
	let str = cookie.name + "=" + value;
	if (cookie.maxAge !== void 0) {
		if (!Number.isInteger(cookie.maxAge)) throw new TypeError(`option maxAge is invalid: ${cookie.maxAge}`);
		str += "; Max-Age=" + Math.max(0, Math.min(cookie.maxAge, COOKIE_MAX_AGE_LIMIT));
	}
	if (cookie.domain) {
		if (!domainValueRegExp.test(cookie.domain)) throw new TypeError(`option domain is invalid: ${cookie.domain}`);
		str += "; Domain=" + cookie.domain;
	}
	if (cookie.path) {
		if (!pathValueRegExp.test(cookie.path)) throw new TypeError(`option path is invalid: ${cookie.path}`);
		str += "; Path=" + cookie.path;
	}
	if (cookie.expires) {
		if (!isDate(cookie.expires) || !Number.isFinite(cookie.expires.valueOf())) throw new TypeError(`option expires is invalid: ${cookie.expires}`);
		str += "; Expires=" + cookie.expires.toUTCString();
	}
	if (cookie.httpOnly) str += "; HttpOnly";
	if (cookie.secure) str += "; Secure";
	if (cookie.partitioned) str += "; Partitioned";
	if (cookie.priority) switch (typeof cookie.priority === "string" ? cookie.priority.toLowerCase() : void 0) {
		case "low":
			str += "; Priority=Low";
			break;
		case "medium":
			str += "; Priority=Medium";
			break;
		case "high":
			str += "; Priority=High";
			break;
		default: throw new TypeError(`option priority is invalid: ${cookie.priority}`);
	}
	if (cookie.sameSite) switch (typeof cookie.sameSite === "string" ? cookie.sameSite.toLowerCase() : cookie.sameSite) {
		case true:
		case "strict":
			str += "; SameSite=Strict";
			break;
		case "lax":
			str += "; SameSite=Lax";
			break;
		case "none":
			str += "; SameSite=None";
			break;
		default: throw new TypeError(`option sameSite is invalid: ${cookie.sameSite}`);
	}
	return str;
}
function isDate(val) {
	return __toString.call(val) === "[object Date]";
}
const maxAgeRegExp = /^-?\d+$/;
const _nullProto = /* @__PURE__ */ Object.getPrototypeOf({});
function parseSetCookie(str, options) {
	const len = str.length;
	let _endIdx = len;
	let eqIdx = -1;
	for (let i = 0; i < len; i++) {
		const c = str.charCodeAt(i);
		if (c === 59) {
			_endIdx = i;
			break;
		}
		if (c === 61 && eqIdx === -1) eqIdx = i;
	}
	if (eqIdx >= _endIdx) eqIdx = -1;
	const name = eqIdx === -1 ? "" : _trim(str, 0, eqIdx);
	if (name && name in _nullProto) return void 0;
	let value = eqIdx === -1 ? _trim(str, 0, _endIdx) : _trim(str, eqIdx + 1, _endIdx);
	if (!name && !value) return void 0;
	if (name.length + value.length > 4096) return void 0;
	if (options?.decode !== false) value = _decode(value, options?.decode);
	const setCookie = {
		name,
		value
	};
	let index = _endIdx + 1;
	while (index < len) {
		let endIdx = len;
		let attrEqIdx = -1;
		for (let i = index; i < len; i++) {
			const c = str.charCodeAt(i);
			if (c === 59) {
				endIdx = i;
				break;
			}
			if (c === 61 && attrEqIdx === -1) attrEqIdx = i;
		}
		if (attrEqIdx >= endIdx) attrEqIdx = -1;
		const attr = attrEqIdx === -1 ? _trim(str, index, endIdx) : _trim(str, index, attrEqIdx);
		const val = attrEqIdx === -1 ? void 0 : _trim(str, attrEqIdx + 1, endIdx);
		if (val === void 0 || val.length <= 1024) switch (attr.toLowerCase()) {
			case "httponly":
				setCookie.httpOnly = true;
				break;
			case "secure":
				setCookie.secure = true;
				break;
			case "partitioned":
				setCookie.partitioned = true;
				break;
			case "domain":
				if (val) setCookie.domain = (val.charCodeAt(0) === 46 ? val.slice(1) : val).toLowerCase();
				break;
			case "path":
				setCookie.path = val;
				break;
			case "max-age":
				if (val && maxAgeRegExp.test(val)) setCookie.maxAge = Math.min(Number(val), COOKIE_MAX_AGE_LIMIT);
				break;
			case "expires": {
				if (!val) break;
				const date = new Date(val);
				if (Number.isFinite(date.valueOf())) {
					const maxDate = new Date(Date.now() + COOKIE_MAX_AGE_LIMIT * 1e3);
					setCookie.expires = date > maxDate ? maxDate : date;
				}
				break;
			}
			case "priority": {
				if (!val) break;
				const priority = val.toLowerCase();
				if (priority === "low" || priority === "medium" || priority === "high") setCookie.priority = priority;
				break;
			}
			case "samesite": {
				if (!val) break;
				const sameSite = val.toLowerCase();
				if (sameSite === "lax" || sameSite === "strict" || sameSite === "none") setCookie.sameSite = sameSite;
				else setCookie.sameSite = "lax";
				break;
			}
			default: {
				const attrLower = attr.toLowerCase();
				if (attrLower && !(attrLower in _nullProto)) setCookie[attrLower] = val;
			}
		}
		index = endIdx + 1;
	}
	return setCookie;
}
function _trim(str, start, end) {
	if (start === end) return "";
	let s = start;
	let e = end;
	while (s < e && (str.charCodeAt(s) === 32 || str.charCodeAt(s) === 9)) s++;
	while (e > s && (str.charCodeAt(e - 1) === 32 || str.charCodeAt(e - 1) === 9)) e--;
	return str.slice(s, e);
}
function _decode(value, decode) {
	if (!decode && !value.includes("%")) return value;
	try {
		return (decode || decodeURIComponent)(value);
	} catch {
		return value;
	}
}

const debug = (...args) => {
};
function GracefulShutdown(server, opts) {
  opts = opts || {};
  const options = Object.assign(
    {
      signals: "SIGINT SIGTERM",
      timeout: 3e4,
      development: false,
      forceExit: true,
      onShutdown: (signal) => Promise.resolve(signal),
      preShutdown: (signal) => Promise.resolve(signal)
    },
    opts
  );
  let isShuttingDown = false;
  const connections = {};
  let connectionCounter = 0;
  const secureConnections = {};
  let secureConnectionCounter = 0;
  let failed = false;
  let finalRun = false;
  function onceFactory() {
    let called = false;
    return (emitter, events, callback) => {
      function call() {
        if (!called) {
          called = true;
          return Reflect.apply(callback, this, arguments);
        }
      }
      for (const e of events) {
        emitter.on(e, call);
      }
    };
  }
  const signals = options.signals.split(" ").map((s) => s.trim()).filter((s) => s.length > 0);
  const once = onceFactory();
  once(process, signals, (signal) => {
    debug("received shut down signal", signal);
    shutdown(signal).then(() => {
      if (options.forceExit) {
        process.exit(failed ? 1 : 0);
      }
    }).catch((error) => {
      debug("server shut down error occurred", error);
      process.exit(1);
    });
  });
  function isFunction(functionToCheck) {
    const getType = Object.prototype.toString.call(functionToCheck);
    return /^\[object\s([A-Za-z]+)?Function]$/.test(getType);
  }
  function destroy(socket, force = false) {
    if (socket._isIdle && isShuttingDown || force) {
      socket.destroy();
      if (socket.server instanceof http.Server) {
        delete connections[socket._connectionId];
      } else {
        delete secureConnections[socket._connectionId];
      }
    }
  }
  function destroyAllConnections(force = false) {
    debug("Destroy Connections : " + (force ? "forced close" : "close"));
    let counter = 0;
    let secureCounter = 0;
    for (const key of Object.keys(connections)) {
      const socket = connections[key];
      const serverResponse = socket._httpMessage;
      if (serverResponse && !force) {
        if (!serverResponse.headersSent) {
          serverResponse.setHeader("connection", "close");
        }
      } else {
        counter++;
        destroy(socket);
      }
    }
    debug("Connections destroyed : " + counter);
    debug("Connection Counter    : " + connectionCounter);
    for (const key of Object.keys(secureConnections)) {
      const socket = secureConnections[key];
      const serverResponse = socket._httpMessage;
      if (serverResponse && !force) {
        if (!serverResponse.headersSent) {
          serverResponse.setHeader("connection", "close");
        }
      } else {
        secureCounter++;
        destroy(socket);
      }
    }
    debug("Secure Connections destroyed : " + secureCounter);
    debug("Secure Connection Counter    : " + secureConnectionCounter);
  }
  server.on("request", (req, res) => {
    req.socket._isIdle = false;
    if (isShuttingDown && !res.headersSent) {
      res.setHeader("connection", "close");
    }
    res.on("finish", () => {
      req.socket._isIdle = true;
      destroy(req.socket);
    });
  });
  server.on("connection", (socket) => {
    if (isShuttingDown) {
      socket.destroy();
    } else {
      const id = connectionCounter++;
      socket._isIdle = true;
      socket._connectionId = id;
      connections[id] = socket;
      socket.once("close", () => {
        delete connections[socket._connectionId];
      });
    }
  });
  server.on("secureConnection", (socket) => {
    if (isShuttingDown) {
      socket.destroy();
    } else {
      const id = secureConnectionCounter++;
      socket._isIdle = true;
      socket._connectionId = id;
      secureConnections[id] = socket;
      socket.once("close", () => {
        delete secureConnections[socket._connectionId];
      });
    }
  });
  process.on("close", () => {
    debug("closed");
  });
  function shutdown(sig) {
    function cleanupHttp() {
      destroyAllConnections();
      debug("Close http server");
      return new Promise((resolve, reject) => {
        server.close((err) => {
          if (err) {
            return reject(err);
          }
          return resolve(true);
        });
      });
    }
    debug("shutdown signal - " + sig);
    if (options.development) {
      debug("DEV-Mode - immediate forceful shutdown");
      return process.exit(0);
    }
    function finalHandler() {
      if (!finalRun) {
        finalRun = true;
        if (options.finally && isFunction(options.finally)) {
          debug("executing finally()");
          options.finally();
        }
      }
      return Promise.resolve();
    }
    function waitForReadyToShutDown(totalNumInterval) {
      debug(`waitForReadyToShutDown... ${totalNumInterval}`);
      if (totalNumInterval === 0) {
        debug(
          `Could not close connections in time (${options.timeout}ms), will forcefully shut down`
        );
        return Promise.resolve(true);
      }
      const allConnectionsClosed = Object.keys(connections).length === 0 && Object.keys(secureConnections).length === 0;
      if (allConnectionsClosed) {
        debug("All connections closed. Continue to shutting down");
        return Promise.resolve(false);
      }
      debug("Schedule the next waitForReadyToShutdown");
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(waitForReadyToShutDown(totalNumInterval - 1));
        }, 250);
      });
    }
    if (isShuttingDown) {
      return Promise.resolve();
    }
    debug("shutting down");
    return options.preShutdown(sig).then(() => {
      isShuttingDown = true;
      cleanupHttp();
    }).then(() => {
      const pollIterations = options.timeout ? Math.round(options.timeout / 250) : 0;
      return waitForReadyToShutDown(pollIterations);
    }).then((force) => {
      debug("Do onShutdown now");
      if (force) {
        destroyAllConnections(force);
      }
      return options.onShutdown(sig);
    }).then(finalHandler).catch((error) => {
      const errString = typeof error === "string" ? error : JSON.stringify(error);
      debug(errString);
      failed = true;
      throw errString;
    });
  }
  function shutdownManual() {
    return shutdown("manual");
  }
  return shutdownManual;
}

function getGracefulShutdownConfig() {
  return {
    disabled: !!process.env.NITRO_SHUTDOWN_DISABLED,
    signals: (process.env.NITRO_SHUTDOWN_SIGNALS || "SIGTERM SIGINT").split(" ").map((s) => s.trim()),
    timeout: Number.parseInt(process.env.NITRO_SHUTDOWN_TIMEOUT || "", 10) || 3e4,
    forceExit: !process.env.NITRO_SHUTDOWN_NO_FORCE_EXIT
  };
}
function setupGracefulShutdown(listener, nitroApp) {
  const shutdownConfig = getGracefulShutdownConfig();
  if (shutdownConfig.disabled) {
    return;
  }
  GracefulShutdown(listener, {
    signals: shutdownConfig.signals.join(" "),
    timeout: shutdownConfig.timeout,
    forceExit: shutdownConfig.forceExit,
    onShutdown: async () => {
      await new Promise((resolve) => {
        const timeout = setTimeout(() => {
          console.warn("Graceful shutdown timeout, force exiting...");
          resolve();
        }, shutdownConfig.timeout);
        nitroApp.hooks.callHook("close").catch((error) => {
          console.error(error);
        }).finally(() => {
          clearTimeout(timeout);
          resolve();
        });
      });
    }
  });
}

const cert = process.env.NITRO_SSL_CERT;
const key = process.env.NITRO_SSL_KEY;
const nitroApp = useNitroApp();
const server = cert && key ? new Server({ key, cert }, toNodeListener(nitroApp.h3App)) : new Server$1(toNodeListener(nitroApp.h3App));
const _port = destr(process.env.NITRO_PORT || process.env.PORT);
const port = _port === 0 ? 0 : _port || 3e3;
const host = process.env.NITRO_HOST || process.env.HOST;
const path = process.env.NITRO_UNIX_SOCKET;
const listener = server.listen(path ? { path } : { port, host }, (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  const protocol = cert && key ? "https" : "http";
  const addressInfo = listener.address();
  if (typeof addressInfo === "string") {
    console.log(`Listening on unix socket ${addressInfo}`);
    return;
  }
  const baseURL = (useRuntimeConfig().app.baseURL || "").replace(/\/$/, "");
  const url = `${protocol}://${addressInfo.family === "IPv6" ? `[${addressInfo.address}]` : addressInfo.address}:${addressInfo.port}${baseURL}`;
  console.log(`Listening on ${url}`);
});
trapUnhandledNodeErrors();
setupGracefulShutdown(listener, nitroApp);
const nodeServer = {};

export { $fetch as $, defineRenderHandler as A, toRequestEvent as B, setResponseHeader as C, defu as D, parseURL as E, decodePath as F, isScriptProtocol as G, hasProtocol as H, stringifyParsedURL as I, sanitizeStatusCode as J, klona as K, withTrailingSlash as L, withoutTrailingSlash as M, NUXT_PRERENDER_NO_SSR_ROUTES as N, parse as O, parseSetCookie as P, isEqual as Q, getRequestHeader as R, splitCookiesString as S, getResponseHeader as T, getCookie as U, serialize as V, setCookie as W, deleteCookie as X, setResponseStatus as Y, nodeServer as Z, appId as a, appHead as b, createHead as c, appSpaLoaderTag as d, appSpaLoaderAttrs as e, appRootTag as f, appRootAttrs as g, appTeleportTag as h, appTeleportAttrs as i, NUXT_PAGE_PATTERNS as j, NUXT_NO_SCRIPTS_PATTERNS as k, joinURL as l, getQuery as m, destr as n, appComponentHead as o, NUXT_SSR_STREAMING as p, renderSSRHeadOptions as q, relative as r, useRuntimeConfig as s, joinRelativeURL as t, unheadOptions as u, createError$1 as v, writeEarlyHints as w, toPortableEvent as x, useNitroApp as y, getRouteRules as z };
//# sourceMappingURL=nitro.mjs.map
